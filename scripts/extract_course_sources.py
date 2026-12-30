#!/usr/bin/env python3
"""
extract_course_sources.py — Ders klasöründeki kaynak dosyaları salt okunur olarak
tarar, SHA-256 hash manifesti üretir ve PDF/PPTX/DOCX metinlerini sayfa/slayt
numaralarını koruyarak çıkarır (gerekirse düşük metinli sayfalara 200 DPI RapidOCR uygular).

Kullanım:
  python scripts/extract_course_sources.py --course-dir "CSE317_Numerical_Analysis" --manifest-out "site/kaynaklar/cse317.json" --course-code "cse317" --exclude "CSE317 - Nümerik Analiz _Arasınav.pdf" --context "1-CSE317-Syllabus_2026.pdf"
  python scripts/extract_course_sources.py --course-dir "CSE317_Numerical_Analysis" --extract-out ".tmp/cse317_text" --exclude "CSE317 - Nümerik Analiz _Arasınav.pdf" --context "1-CSE317-Syllabus_2026.pdf"
  python scripts/extract_course_sources.py --read ".tmp/cse317_text/01_Preliminaries.pdf.txt" --start-page 1 --end-page 15
"""
import argparse
import collections
import datetime
import hashlib
import io
import json
import os
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

try:
    import pymupdf
except ImportError:
    pymupdf = None

try:
    from pptx import Presentation
except ImportError:
    Presentation = None

try:
    from docx import Document as DocxDocument
except ImportError:
    DocxDocument = None

SUPPORTED_EXTS = {".pdf", ".pptx", ".docx", ".txt", ".csv"}

_ocr_engine = None


def get_ocr_engine():
    global _ocr_engine
    if _ocr_engine is None:
        from rapidocr_onnxruntime import RapidOCR
        _ocr_engine = RapidOCR()
    return _ocr_engine


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def count_units(path: Path):
    ext = path.suffix.lower()
    if ext == ".pdf" and pymupdf is not None:
        doc = pymupdf.open(str(path))
        n = len(doc)
        doc.close()
        return n, "pages"
    if ext == ".pptx" and Presentation is not None:
        prs = Presentation(str(path))
        return len(prs.slides), "slides"
    if ext == ".docx" and DocxDocument is not None:
        d = DocxDocument(str(path))
        return len(d.paragraphs), "paragraphs"
    if ext in {".txt", ".csv"}:
        with path.open("r", encoding="utf-8", errors="replace") as f:
            return sum(1 for _ in f), "lines"
    return None, "unknown"


def ocr_image_bytes(img_bytes: bytes) -> str:
    engine = get_ocr_engine()
    result, _ = engine(img_bytes)
    if not result:
        return ""
    lines = [item[1] for item in result if len(item) >= 2 and item[1].strip()]
    return "\n".join(lines)


def ocr_pdf_page(page, dpi: int = 200) -> str:
    pix = page.get_pixmap(dpi=dpi)
    return ocr_image_bytes(pix.tobytes("png"))


def upscale_image_bytes_if_needed(img_bytes: bytes, min_width: int = 900) -> bytes:
    """Küçük gömülü PPTX görsellerini OCR öncesi yaklaşık 200 DPI eşdeğerine büyütür; WMF/EMF için Pillow yedeği kullanır."""
    if pymupdf is not None:
        try:
            pix = pymupdf.Pixmap(img_bytes)
            if pix.alpha:
                pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
            if pix.width < min_width and pix.width > 0:
                scale = min(4.0, max(2.0, min_width / float(pix.width)))
                doc = pymupdf.open()
                page = doc.new_page(width=pix.width, height=pix.height)
                page.insert_image(page.rect, stream=img_bytes)
                hi = page.get_pixmap(matrix=pymupdf.Matrix(scale, scale))
                out = hi.tobytes("png")
                doc.close()
                return out
            return pix.tobytes("png")
        except Exception:
            pass
    try:
        from PIL import Image
        im = Image.open(io.BytesIO(img_bytes))
        im.load()
        if im.mode in ("RGBA", "LA", "P"):
            rgba = im.convert("RGBA")
            bg = Image.new("RGB", rgba.size, (255, 255, 255))
            bg.paste(rgba, mask=rgba.split()[-1])
            im = bg
        elif im.mode != "RGB":
            im = im.convert("RGB")
        if 0 < im.width < min_width:
            scale = min(4.0, max(2.0, min_width / float(im.width)))
            im = im.resize((int(im.width * scale), int(im.height * scale)), Image.LANCZOS)
        buf = io.BytesIO()
        im.save(buf, format="PNG")
        return buf.getvalue()
    except Exception:
        return img_bytes


def extract_pdf_to_text(path: Path, out_file: Path, low_text_threshold: int = 35, ocr_images: bool = False):
    doc = pymupdf.open(str(path))
    total = len(doc)
    # 5 veya daha fazla sayfada tekrarlanan şablon görsellerini (logo/altbilgi) tespit et
    xref_counts = collections.Counter()
    page_xrefs = []
    for page in doc:
        xrefs = {img[0] for img in page.get_images(full=True)}
        page_xrefs.append(xrefs)
        for xr in xrefs:
            xref_counts[xr] += 1
    template_xrefs = {xr for xr, cnt in xref_counts.items() if cnt >= 5}

    ocr_pages = []
    empty_pages = []
    chunks = [f"# FILE: {path.name} ({total} pages)\n"]
    for idx, page in enumerate(doc, start=1):
        txt = page.get_text("text").strip()
        xrefs = page_xrefs[idx - 1]
        n_imgs = len(xrefs)
        non_tpl_imgs = xrefs - template_xrefs
        chunks.append(f"\n=== Sayfa {idx} (chars={len(txt)}, imgs={n_imgs}, content_imgs={len(non_tpl_imgs)}) ===\n")
        if txt:
            chunks.append(txt + "\n")
        need_ocr = len(txt) < low_text_threshold or (ocr_images and len(non_tpl_imgs) > 0)
        if need_ocr:
            try:
                ocr_txt = ocr_pdf_page(page, dpi=200)
                if ocr_txt.strip():
                    ocr_pages.append(idx)
                    chunks.append(f"[OCR Sayfa {idx}]\n{ocr_txt}\n")
                elif len(txt) < low_text_threshold:
                    empty_pages.append(idx)
                    chunks.append(f"[BOŞ/METİNSİZ Sayfa {idx}: OCR metin bulamadı]\n")
            except Exception as exc:
                empty_pages.append(idx)
                chunks.append(f"[OCR HATA Sayfa {idx}: {exc}]\n")
    doc.close()
    out_file.parent.mkdir(parents=True, exist_ok=True)
    out_file.write_text("".join(chunks), encoding="utf-8")
    return {"pages": total, "ocrPages": ocr_pages, "emptyPages": empty_pages, "templateImagesSkipped": len(template_xrefs)}


def _collect_pptx_shapes(shapes, texts: list, pic_blobs: list):
    for sh in shapes:
        # Gömülü görsel: hem Picture (13) hem Placeholder (14) içindeki görselleri yakala
        try:
            blob = sh.image.blob
            digest = hashlib.sha256(blob).hexdigest()
            pic_blobs.append((digest, blob))
        except Exception:
            pass
        if getattr(sh, "has_text_frame", False):
            tf_txt = sh.text_frame.text.strip()
            if tf_txt:
                texts.append(tf_txt)
        if getattr(sh, "has_table", False):
            for row in sh.table.rows:
                row_txt = " | ".join(c.text.strip().replace("\n", " ") for c in row.cells)
                if row_txt.strip(" |"):
                    texts.append("[Tablo] " + row_txt)
        if hasattr(sh, "shapes"):
            _collect_pptx_shapes(sh.shapes, texts, pic_blobs)


def _extract_smartart_texts(slide) -> list:
    parts = []
    for rel in slide.part.rels.values():
        if "diagramData" in getattr(rel, "reltype", ""):
            try:
                root = ET.fromstring(rel.target_part.blob)
                nodes = [
                    el.text.strip()
                    for el in root.iter()
                    if el.tag.endswith("}t") and el.text and el.text.strip()
                ]
                if nodes:
                    parts.append(" | ".join(nodes))
            except Exception:
                pass
    return parts


def extract_pptx_to_text(path: Path, out_file: Path, low_text_threshold: int = 35, ocr_images: bool = False):
    prs = Presentation(str(path))
    total = len(prs.slides)
    slides_data = []
    blob_counts = collections.Counter()

    for slide in prs.slides:
        texts = []
        pic_blobs = []
        _collect_pptx_shapes(slide.shapes, texts, pic_blobs)
        for dgm_txt in _extract_smartart_texts(slide):
            texts.append("[SmartArt] " + dgm_txt)
        notes = ""
        if slide.has_notes_slide and slide.notes_slide.notes_text_frame is not None:
            notes = slide.notes_slide.notes_text_frame.text.strip()
        unique_digests = {d for d, _ in pic_blobs}
        for d in unique_digests:
            blob_counts[d] += 1
        slides_data.append((texts, pic_blobs, notes))

    template_blobs = {d for d, cnt in blob_counts.items() if cnt >= 5}
    ocr_slides = []
    empty_slides = []
    notes_count = 0
    chunks = [f"# FILE: {path.name} ({total} slides)\n"]

    for idx, (texts, pic_blobs, notes) in enumerate(slides_data, start=1):
        body_txt = "\n".join(texts).strip()
        non_tpl_blobs = [(d, b) for d, b in pic_blobs if d not in template_blobs]
        if notes:
            notes_count += 1
        chunks.append(
            f"\n=== Slayt {idx} (chars={len(body_txt)}, pics={len(pic_blobs)}, "
            f"content_pics={len(non_tpl_blobs)}, notes={len(notes)}) ===\n"
        )
        if body_txt:
            chunks.append(body_txt + "\n")
        if notes:
            chunks.append(f"[Konuşmacı Notu Slayt {idx}]\n{notes}\n")

        combined_len = len(body_txt) + len(notes)
        need_ocr = (combined_len < low_text_threshold and len(pic_blobs) > 0) or (ocr_images and len(non_tpl_blobs) > 0)
        if need_ocr:
            ocr_parts = []
            seen_d = set()
            targets = non_tpl_blobs if non_tpl_blobs else pic_blobs
            for d, blob in targets:
                if d in seen_d:
                    continue
                seen_d.add(d)
                try:
                    up = upscale_image_bytes_if_needed(blob, min_width=900)
                    txt_o = ocr_image_bytes(up).strip()
                    if txt_o:
                        ocr_parts.append(txt_o)
                except Exception as exc:
                    ocr_parts.append(f"[OCR HATA: {exc}]")
            if ocr_parts:
                ocr_slides.append(idx)
                chunks.append(f"[OCR Slayt {idx}]\n" + "\n---\n".join(ocr_parts) + "\n")
            elif combined_len < low_text_threshold:
                empty_slides.append(idx)
                chunks.append(f"[BOŞ/METİNSİZ Slayt {idx}: OCR metin bulamadı]\n")
        elif combined_len == 0:
            empty_slides.append(idx)
            chunks.append(f"[BOŞ/METİNSİZ Slayt {idx}]\n")

    out_file.parent.mkdir(parents=True, exist_ok=True)
    out_file.write_text("".join(chunks), encoding="utf-8")
    return {
        "slides": total,
        "notesSlides": notes_count,
        "ocrSlides": ocr_slides,
        "emptySlides": empty_slides,
        "templateImagesSkipped": len(template_blobs),
    }


def _serialize_omml(elem) -> str:
    tag = elem.tag.split("}")[-1]
    if tag == "t":
        return elem.text or ""
    if tag == "f":
        num = ""
        den = ""
        for ch in elem:
            ct = ch.tag.split("}")[-1]
            if ct == "num":
                num = "".join(_serialize_omml(c) for c in ch)
            elif ct == "den":
                den = "".join(_serialize_omml(c) for c in ch)
        return f"({num})/({den})"
    if tag == "sSup":
        base = ""
        sup = ""
        for ch in elem:
            ct = ch.tag.split("}")[-1]
            if ct == "e":
                base = "".join(_serialize_omml(c) for c in ch)
            elif ct == "sup":
                sup = "".join(_serialize_omml(c) for c in ch)
        return f"{base}^({sup})"
    if tag == "sSub":
        base = ""
        sub = ""
        for ch in elem:
            ct = ch.tag.split("}")[-1]
            if ct == "e":
                base = "".join(_serialize_omml(c) for c in ch)
            elif ct == "sub":
                sub = "".join(_serialize_omml(c) for c in ch)
        return f"{base}_({sub})"
    if tag == "sSubSup":
        base = ""
        sub = ""
        sup = ""
        for ch in elem:
            ct = ch.tag.split("}")[-1]
            if ct == "e":
                base = "".join(_serialize_omml(c) for c in ch)
            elif ct == "sub":
                sub = "".join(_serialize_omml(c) for c in ch)
            elif ct == "sup":
                sup = "".join(_serialize_omml(c) for c in ch)
        return f"{base}_({sub})^({sup})"
    if tag == "rad":
        deg = ""
        body = ""
        for ch in elem:
            ct = ch.tag.split("}")[-1]
            if ct == "deg":
                deg = "".join(_serialize_omml(c) for c in ch)
            elif ct == "e":
                body = "".join(_serialize_omml(c) for c in ch)
        return f"root[{deg}]({body})" if deg.strip() else f"sqrt({body})"
    return "".join(_serialize_omml(c) for c in elem)


def _extract_docx_paragraph_with_math(paragraph) -> str:
    parts = []
    for ch in paragraph._element:
        tag = ch.tag.split("}")[-1]
        if tag in ("oMath", "oMathPara"):
            math_txt = _serialize_omml(ch).strip()
            if math_txt:
                parts.append(f" [MATH: {math_txt}] ")
        elif tag == "r":
            for sub in ch:
                st = sub.tag.split("}")[-1]
                if st == "t" and sub.text:
                    parts.append(sub.text)
                elif st == "tab":
                    parts.append("\t")
                elif st == "br":
                    parts.append("\n")
        else:
            # hyperlink vb. konteynerlar içindeki w:t / m:oMath öğelerini yakala
            for sub in ch.iter():
                st = sub.tag.split("}")[-1]
                if st == "oMath":
                    math_txt = _serialize_omml(sub).strip()
                    if math_txt:
                        parts.append(f" [MATH: {math_txt}] ")
                elif st == "t" and sub.text and sub.tag.startswith("{http://schemas.openxmlformats.org/wordprocessingml/"):
                    parts.append(sub.text)
                elif st == "tab":
                    parts.append("\t")
    res = "".join(parts).strip()
    return res if res else paragraph.text.strip()


def extract_docx_to_text(path: Path, out_file: Path):
    doc = DocxDocument(str(path))
    total_paras = len(doc.paragraphs)
    total_tables = len(doc.tables)
    chunks = [f"# FILE: {path.name} ({total_paras} paragraphs, {total_tables} tables)\n"]
    non_empty = 0
    for idx, p in enumerate(doc.paragraphs, start=1):
        txt = _extract_docx_paragraph_with_math(p)
        if not txt:
            continue
        non_empty += 1
        chunks.append(f"\n=== Paragraf {idx} ===\n{txt}\n")
    for t_idx, table in enumerate(doc.tables, start=1):
        chunks.append(f"\n=== Tablo {t_idx} (rows={len(table.rows)}) ===\n")
        for r_idx, row in enumerate(table.rows, start=1):
            row_txt = " | ".join(c.text.strip().replace("\n", " ") for c in row.cells)
            chunks.append(f"Satır {r_idx}: {row_txt}\n")
    out_file.parent.mkdir(parents=True, exist_ok=True)
    out_file.write_text("".join(chunks), encoding="utf-8")
    return {"paragraphs": total_paras, "nonEmptyParagraphs": non_empty, "tables": total_tables}


def extract_text_lines(path: Path, out_file: Path):
    lines = path.read_text(encoding="utf-8", errors="replace").splitlines()
    chunks = [f"# FILE: {path.name} ({len(lines)} lines)\n"]
    for idx, line in enumerate(lines, start=1):
        chunks.append(f"\n=== Satır {idx} ===\n{line}\n")
    out_file.parent.mkdir(parents=True, exist_ok=True)
    out_file.write_text("".join(chunks), encoding="utf-8")
    return {"lines": len(lines)}


def preserve_classifications(course_dir: Path, excludes: set, contexts: set, duplicates: set):
    """Mevcut dersin özel durumlarını hem manifest hem metin çıkarımı için koru."""
    records = Path(__file__).resolve().parents[1] / "site" / "kaynaklar"
    folder = course_dir.resolve().name
    path = records / (folder.split("_", 1)[0].lower() + ".json")
    if not path.is_file():
        return
    manifest = json.loads(path.read_text(encoding="utf-8"))
    if manifest["courseFolder"].casefold() != folder.casefold():
        return
    groups = {"excluded": excludes, "context": contexts, "duplicate": duplicates}
    explicit = excludes | contexts | duplicates
    for entry in manifest["files"]:
        status = entry["status"]
        if status in groups and entry["path"] not in explicit and entry["fileName"] not in explicit:
            groups[status].add(entry["path"])


def build_manifest(course_dir: Path, course_code: str, excludes: set, contexts: set, duplicates: set):
    files = []
    for root, dirs, filenames in os.walk(course_dir):
        dirs[:] = [d for d in dirs if d != "videoları"]
        for fn in sorted(filenames):
            fp = Path(root) / fn
            if fp.suffix.lower() not in SUPPORTED_EXTS:
                continue
            rel = fp.relative_to(course_dir).as_posix()
            size = fp.stat().st_size
            digest = sha256_file(fp)
            count, unit = count_units(fp)
            if fn in excludes or rel in excludes:
                status = "excluded"
                summarized = False
                note = "Hariç tutuldu (not listesi / yoklama / sınav yer listesi)."
            elif fn in contexts or rel in contexts:
                status = "context"
                summarized = False
                note = "Bağlam dosyası (Syllabus / Organizational Issues); özet ve soru üretilmez."
            elif fn in duplicates or rel in duplicates:
                status = "duplicate"
                summarized = False
                note = "Mükerrer kopya; tekrar özetlenmez."
            else:
                status = "included"
                summarized = True
                note = ""
            entry = {
                "path": rel,
                "fileName": fn,
                "sha256": digest,
                "sizeBytes": size,
                "status": status,
                "summarized": summarized,
            }
            if unit == "pages":
                entry["pages"] = count
            elif unit == "slides":
                entry["slides"] = count
            else:
                entry[unit] = count
            if note:
                entry["notes"] = note
            files.append(entry)

    files.sort(key=lambda x: x["path"].lower())
    now_iso = datetime.datetime.now(datetime.timezone.utc).astimezone().isoformat(timespec="seconds")
    return {
        "course": course_code,
        "courseFolder": course_dir.name,
        "updatedAt": now_iso,
        "fileCount": len(files),
        "includedCount": sum(1 for f in files if f["status"] == "included"),
        "contextCount": sum(1 for f in files if f["status"] == "context"),
        "excludedCount": sum(1 for f in files if f["status"] == "excluded"),
        "duplicateCount": sum(1 for f in files if f["status"] == "duplicate"),
        "files": files,
    }


def read_page_range(extracted_file: Path, start_page: int, end_page: int):
    content = extracted_file.read_text(encoding="utf-8")
    unit_re = r"(?:Sayfa|Slayt|Paragraf|Tablo|Satır)"
    parts = re.split(rf"(?=\n=== {unit_re} \d+ )", content)
    header = parts[0] if parts and not re.match(rf"\s*=== {unit_re} ", parts[0]) else ""
    out = []
    if header.strip():
        out.append(header.strip())
    for p in parts:
        m = re.match(rf"\s*=== {unit_re} (\d+) ", p)
        if not m:
            continue
        pnum = int(m.group(1))
        if start_page <= pnum <= end_page:
            out.append(p.strip())
    print("\n\n".join(out))


def main():
    parser = argparse.ArgumentParser(description="Ders kaynak çıkarıcı ve SHA-256 manifest aracı.")
    parser.add_argument("--course-dir", type=str, help="Salt okunur ders klasörü yolu")
    parser.add_argument("--course-code", type=str, default="", help="Ders kodu (ör. cse317)")
    parser.add_argument("--manifest-out", type=str, help="Manifest JSON çıktı yolu")
    parser.add_argument("--extract-out", type=str, help="Çıkarılan metin dosyaları klasörü (.tmp altında olmalı)")
    parser.add_argument("--exclude", action="append", default=[], help="Hariç tutulacak dosya adı veya göreli yol")
    parser.add_argument("--context", action="append", default=[], help="Bağlam dosyası adı veya göreli yol")
    parser.add_argument("--duplicate", action="append", default=[], help="Mükerrer dosya adı veya göreli yol")
    parser.add_argument("--low-text-threshold", type=int, default=35, help="Düşük metinli sayfa/slayt OCR eşiği (karakter)")
    parser.add_argument("--ocr-images", action="store_true", help="Görsel içeren tüm sayfalara da OCR uygula")
    parser.add_argument("--read", type=str, help="Çıkarılmış metin dosyasından sayfa aralığı oku")
    parser.add_argument("--start-page", type=int, default=1)
    parser.add_argument("--end-page", type=int, default=9999)
    args = parser.parse_args()

    if args.read:
        read_page_range(Path(args.read), args.start_page, args.end_page)
        return

    if not args.course_dir:
        parser.error("--course-dir veya --read verilmelidir.")

    course_dir = Path(args.course_dir)
    if not course_dir.is_dir():
        print(f"HATA: Klasör bulunamadı: {course_dir}", file=sys.stderr)
        sys.exit(1)

    excludes = set(args.exclude)
    contexts = set(args.context)
    duplicates = set(args.duplicate)
    preserve_classifications(course_dir, excludes, contexts, duplicates)

    if args.manifest_out:
        manifest = build_manifest(course_dir, args.course_code or course_dir.name.lower(), excludes, contexts, duplicates)
        out_path = Path(args.manifest_out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(
            f"Manifest kaydedildi: {out_path} "
            f"(toplam={manifest['fileCount']}, included={manifest['includedCount']}, "
            f"context={manifest['contextCount']}, excluded={manifest['excludedCount']}, "
            f"duplicate={manifest['duplicateCount']})"
        )

    if args.extract_out:
        out_dir = Path(args.extract_out)
        out_dir.mkdir(parents=True, exist_ok=True)
        report = []
        for root, dirs, filenames in os.walk(course_dir):
            dirs[:] = [d for d in dirs if d != "videoları"]
            for fn in sorted(filenames):
                fp = Path(root) / fn
                ext = fp.suffix.lower()
                if ext not in SUPPORTED_EXTS:
                    continue
                rel = fp.relative_to(course_dir).as_posix()
                if fn in excludes or rel in excludes or fn in contexts or rel in contexts or fn in duplicates or rel in duplicates:
                    continue
                safe_name = fn + ".txt"
                out_file = out_dir / safe_name
                if ext == ".pdf":
                    res = extract_pdf_to_text(fp, out_file, low_text_threshold=args.low_text_threshold, ocr_images=args.ocr_images)
                    print(
                        f"Extracted PDF: {rel} -> {res['pages']}p | "
                        f"ocrPages={res['ocrPages']} | emptyPages={res['emptyPages']} | "
                        f"tplSkipped={res['templateImagesSkipped']}"
                    )
                elif ext == ".pptx":
                    res = extract_pptx_to_text(fp, out_file, low_text_threshold=args.low_text_threshold, ocr_images=args.ocr_images)
                    print(
                        f"Extracted PPTX: {rel} -> {res['slides']}s (notes={res['notesSlides']}) | "
                        f"ocrSlides={res['ocrSlides']} | emptySlides={res['emptySlides']} | "
                        f"tplSkipped={res['templateImagesSkipped']}"
                    )
                elif ext == ".docx":
                    res = extract_docx_to_text(fp, out_file)
                    print(
                        f"Extracted DOCX: {rel} -> {res['paragraphs']}p ({res['nonEmptyParagraphs']} non-empty) | "
                        f"tables={res['tables']}"
                    )
                else:
                    res = extract_text_lines(fp, out_file)
                    print(f"Extracted TXT/CSV: {rel} -> {res['lines']} lines")
                report.append((rel, res))
        (out_dir / "_extract_report.json").write_text(
            json.dumps({r[0]: r[1] for r in report}, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )


if __name__ == "__main__":
    main()
