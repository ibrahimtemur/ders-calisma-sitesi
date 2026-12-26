#!/usr/bin/env python3
"""
extract_course_sources.py — Ders klasöründeki kaynak dosyaları salt okunur olarak
tarar, SHA-256 hash manifesti üretir ve PDF/PPTX/DOCX metinlerini sayfa/slayt
numaralarını koruyarak çıkarır (gerekirse düşük metinli sayfalara 200 DPI RapidOCR uygular).

Kullanım:
  python scripts/extract_course_sources.py --course-dir "CSE317_Numerical_Analysis" --manifest-out "site/kaynaklar/cse317.json" --course-code "cse317" --exclude "CSE317_MT+HW1_Grades.pdf" --exclude "CSE317 - Nümerik Analiz _Arasınav.pdf" --context "1-CSE317-Syllabus_2026.pptx"
  python scripts/extract_course_sources.py --course-dir "CSE317_Numerical_Analysis" --extract-out ".tmp/cse317_text" --exclude "CSE317_MT+HW1_Grades.pdf" --exclude "CSE317 - Nümerik Analiz _Arasınav.pdf" --context "1-CSE317-Syllabus_2026.pptx"
  python scripts/extract_course_sources.py --read ".tmp/cse317_text/01_Preliminaries.pdf.txt" --start-page 1 --end-page 15
"""
import argparse
import datetime
import hashlib
import json
import os
import re
import sys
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


def ocr_pdf_page(page, dpi: int = 200) -> str:
    engine = get_ocr_engine()
    pix = page.get_pixmap(dpi=dpi)
    img_bytes = pix.tobytes("png")
    result, _ = engine(img_bytes)
    if not result:
        return ""
    lines = [item[1] for item in result if len(item) >= 2 and item[1].strip()]
    return "\n".join(lines)


def extract_pdf_to_text(path: Path, out_file: Path, low_text_threshold: int = 35, ocr_images: bool = False):
    doc = pymupdf.open(str(path))
    total = len(doc)
    ocr_pages = []
    empty_pages = []
    chunks = [f"# FILE: {path.name} ({total} pages)\n"]
    for idx, page in enumerate(doc, start=1):
        txt = page.get_text("text").strip()
        n_imgs = len(page.get_images())
        chunks.append(f"\n=== Sayfa {idx} (chars={len(txt)}, imgs={n_imgs}) ===\n")
        if txt:
            chunks.append(txt + "\n")
        need_ocr = len(txt) < low_text_threshold or (ocr_images and n_imgs > 0)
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
    return {"pages": total, "ocrPages": ocr_pages, "emptyPages": empty_pages}


def build_manifest(course_dir: Path, course_code: str, excludes: set, contexts: set, duplicates: set):
    files = []
    for root, _, filenames in os.walk(course_dir):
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
        "files": files,
    }


def read_page_range(extracted_file: Path, start_page: int, end_page: int):
    content = extracted_file.read_text(encoding="utf-8")
    parts = re.split(r"(?=\n=== Sayfa \d+ )", content)
    header = parts[0] if parts and not parts[0].lstrip().startswith("=== Sayfa ") else ""
    out = []
    if header.strip():
        out.append(header.strip())
    for p in parts:
        m = re.match(r"\s*=== Sayfa (\d+) ", p)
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

    if args.manifest_out:
        manifest = build_manifest(course_dir, args.course_code or course_dir.name.lower(), excludes, contexts, duplicates)
        out_path = Path(args.manifest_out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(
            f"Manifest kaydedildi: {out_path} "
            f"(toplam={manifest['fileCount']}, included={manifest['includedCount']}, "
            f"context={manifest['contextCount']}, excluded={manifest['excludedCount']})"
        )

    if args.extract_out:
        out_dir = Path(args.extract_out)
        out_dir.mkdir(parents=True, exist_ok=True)
        report = []
        for root, _, filenames in os.walk(course_dir):
            for fn in sorted(filenames):
                fp = Path(root) / fn
                if fp.suffix.lower() != ".pdf":
                    continue
                rel = fp.relative_to(course_dir).as_posix()
                if fn in excludes or rel in excludes or fn in contexts or rel in contexts or fn in duplicates or rel in duplicates:
                    continue
                safe_name = fn + ".txt"
                res = extract_pdf_to_text(fp, out_dir / safe_name, ocr_images=args.ocr_images)
                report.append((rel, res))
                print(
                    f"Extracted: {rel} -> {res['pages']}p | "
                    f"ocrPages={res['ocrPages']} | emptyPages={res['emptyPages']}"
                )
        (out_dir / "_extract_report.json").write_text(
            json.dumps({r[0]: r[1] for r in report}, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )


if __name__ == "__main__":
    main()
