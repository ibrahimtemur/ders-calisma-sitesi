#!/usr/bin/env python3
"""
verify_course.py — Bir dersin site/data/<ders>.js ve site/kaynaklar/<ders>.json
dosyalarını AGENTS.md ve dogrulama kurallarına göre kapsamlı biçimde denetler.

Kullanım:
  python scripts/verify_course.py --course cse317
  python scripts/verify_course.py --course cse317 --check-clean
"""
import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path

import pymupdf

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
TR_CHARS = re.compile(r"[ğĞıİşŞçÇöÖüÜ]")
PAGE_RANGE_RE = re.compile(r"(?:Sayfa|Slayt)\s+(\d+)(?:\s*[–-]\s*(\d+))?", re.IGNORECASE)
EXT_URL_RE = re.compile(r"(https?://|\bfetch\s*\()", re.IGNORECASE)


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def load_course_data(course_code: str):
    js_path = SITE / "data" / f"{course_code}.js"
    node_code = (
        "const fs=require('fs'),vm=require('vm');"
        "const sb={window:{}};"
        f"vm.runInNewContext(fs.readFileSync({json.dumps(str(js_path))},'utf8'),sb);"
        f"console.log(JSON.stringify(sb.window.COURSE_DATA[{json.dumps(course_code)}]));"
    )
    proc = subprocess.run(["node", "-e", node_code], capture_output=True, text=True, encoding="utf-8", check=True)
    return json.loads(proc.stdout), js_path.read_text(encoding="utf-8")


def parse_locations(loc_str: str):
    nums = []
    for part in re.split(r"[,;]+", loc_str):
        m = re.search(r"(\d+)\s*(?:[–-]\s*(\d+))?", part)
        if m:
            start = int(m.group(1))
            end = int(m.group(2)) if m.group(2) else start
            nums.append((start, end))
    return nums


def extract_excluded_names(course_dir: Path, manifest: dict):
    """Extract sample student names/tokens from excluded PDFs to confirm zero leakage."""
    names = set()
    for f in manifest.get("files", []):
        if f.get("status") != "excluded":
            continue
        fp = course_dir / f["path"]
        if not fp.exists() or fp.suffix.lower() != ".pdf":
            continue
        doc = pymupdf.open(str(fp))
        for page in doc:
            txt = page.get_text("text")
            # Match full lines like "First Middle LAST" or "12 First LAST 213" or tabular names with Turkish ALL-CAPS surname
            for line in txt.splitlines():
                line = line.strip()
                cleaned = re.sub(r"^\d+\s+", "", line)
                cleaned = re.sub(r"\s+\d+$", "", cleaned).strip()
                # Require at least two words where the last word is ALL-CAPS (len>=3) and first word starts uppercase
                parts = cleaned.split()
                if len(parts) >= 2 and parts[-1].isupper() and len(parts[-1]) >= 3 and parts[0][0].isupper():
                    if all(re.match(r"^[A-Za-zÇĞİÖŞÜçğıöşü]+$", p) for p in parts):
                        candidate = " ".join(parts)
                        if candidate.upper() not in {"NAME SURNAME", "EXAM PLACE"} and len(candidate) >= 6:
                            names.add(candidate)
        doc.close()
    return names


def check_katex_string(text: str, ctx: str, errors: list):
    if not text or not isinstance(text, str):
        return
    # Strip $$...$$ blocks first and check balance
    display_count = text.count("$$")
    if display_count % 2 != 0:
        errors.append(f"KaTeX dengesiz $$ ({ctx}): {text[:80]}")
        return
    stripped = re.sub(r"\$\$[\s\S]*?\$\$", " [DM] ", text)
    # Check remaining single $ balance
    single_dollars = [m.start() for m in re.finditer(r"(?<!\\)\$", stripped)]
    if len(single_dollars) % 2 != 0:
        errors.append(f"KaTeX dengesiz $ ({ctx}): {text[:80]}")
        return
    # Check core.js rule: no whitespace right after opening $ or before closing $
    for i in range(0, len(single_dollars), 2):
        inner = stripped[single_dollars[i] + 1 : single_dollars[i + 1]]
        if inner != inner.strip() or not inner:
            errors.append(f"KaTeX $ içinde baş/son boşluk ({ctx}): '${inner}$'")
    # Check \begin{...} / \end{...} balance
    begins = re.findall(r"\\begin\{([^}]+)\}", text)
    ends = re.findall(r"\\end\{([^}]+)\}", text)
    if sorted(begins) != sorted(ends):
        errors.append(f"KaTeX dengesiz begin/end ({ctx}): begins={begins} ends={ends}")


def walk_strings(obj, path_ctx, fn):
    if isinstance(obj, str):
        fn(obj, path_ctx)
    elif isinstance(obj, list):
        for i, item in enumerate(obj):
            walk_strings(item, f"{path_ctx}[{i}]", fn)
    elif isinstance(obj, dict):
        for k, v in obj.items():
            walk_strings(v, f"{path_ctx}.{k}", fn)


def verify_course(course_code: str, check_clean: bool = False) -> int:
    errors = []
    warnings = []

    manifest_path = SITE / "kaynaklar" / f"{course_code}.json"
    if not manifest_path.exists():
        print(f"[HATA] Manifest bulunamadı: {manifest_path}")
        return 1
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    course_dir = ROOT / manifest["courseFolder"]
    if not course_dir.is_dir():
        print(f"[HATA] Ders klasörü bulunamadı: {course_dir}")
        return 1

    data, raw_js = load_course_data(course_code)

    # 1. Disk & SHA-256 hash integrity
    disk_files = {}
    for r, _, fns in os.walk(course_dir):
        for fn in fns:
            fp = Path(r) / fn
            if fp.suffix.lower() in {".pdf", ".pptx", ".docx", ".txt", ".csv"}:
                disk_files[fp.relative_to(course_dir).as_posix()] = fp

    manifest_map = {f["path"]: f for f in manifest.get("files", [])}
    if set(disk_files.keys()) != set(manifest_map.keys()):
        missing = sorted(set(disk_files.keys()) - set(manifest_map.keys()))
        extra = sorted(set(manifest_map.keys()) - set(disk_files.keys()))
        if missing:
            errors.append(f"Manifestte eksik dosya(lar): {missing}")
        if extra:
            errors.append(f"Diskte bulunmayan manifest dosyaları: {extra}")

    pdf_page_counts = {}
    file_name_to_path = {}
    for rel, fp in disk_files.items():
        file_name_to_path[fp.name] = fp
        mf = manifest_map.get(rel)
        if mf:
            actual_hash = sha256_file(fp)
            if actual_hash != mf.get("sha256"):
                errors.append(f"SHA-256 uyuşmazlığı: {rel}")
        if fp.suffix.lower() == ".pdf":
            doc = pymupdf.open(str(fp))
            pdf_page_counts[fp.name] = len(doc)
            doc.close()

    # 2. Summary coverage & exclusion checks
    included_rels = {f["path"] for f in manifest["files"] if f["status"] == "included"}
    summarized_rels = {s.get("file") for s in data.get("summaries", [])}
    missing_sum = sorted(included_rels - summarized_rels)
    if missing_sum:
        errors.append(f"Özetlenmemiş geçerli kaynak(lar): {missing_sum}")

    for f in manifest["files"]:
        if f["status"] in {"excluded", "context"}:
            if f["fileName"] in raw_js or f["path"] in raw_js:
                errors.append(f"Hariç/bağlam dosyası site verisinde geçiyor: {f['fileName']}")

    # Check zero student name leaks from excluded PDFs
    excluded_names = extract_excluded_names(course_dir, manifest)
    leaked_names = [nm for nm in sorted(excluded_names) if nm in raw_js]
    if leaked_names:
        errors.append(f"Hariç tutulan listeden öğrenci adı sızıntısı ({len(leaked_names)}): {leaked_names[:5]}")

    # 3. Validate every source citation (file exists + page inside 1..N)
    src_checked = 0

    def check_source(src, ctx):
        nonlocal src_checked
        if not src:
            errors.append(f"Eksik source: {ctx}")
            return
        lst = src if isinstance(src, list) else [src]
        for s_item in lst:
            src_checked += 1
            fn = s_item.get("file", "")
            loc = s_item.get("location", "")
            if fn not in file_name_to_path:
                errors.append(f"Kaynak dosya bulunamadı ({ctx}): {fn}")
                continue
            mf_status = next((f["status"] for f in manifest["files"] if f["fileName"] == fn), None)
            if mf_status in {"excluded", "context"}:
                errors.append(f"Hariç/bağlam dosyasına kaynak verilmiş ({ctx}): {fn}")
            if fn in pdf_page_counts:
                total_p = pdf_page_counts[fn]
                ranges = parse_locations(loc)
                if not ranges:
                    errors.append(f"Sayfa numarası okunamadı ({ctx}): {fn} -> {loc}")
                for a, b in ranges:
                    if a < 1 or b < a or b > total_p:
                        errors.append(f"Geçersiz sayfa aralığı ({ctx}): {fn} {loc} (1..{total_p})")

    # 4. Walk summaries, exercises, exams for ID uniqueness, sources, language
    seen_ids = set()
    seen_stems = set()

    def check_id(val, ctx):
        if not val or not isinstance(val, str):
            errors.append(f"Geçersiz id: {ctx}")
        elif val in seen_ids:
            errors.append(f"Mükerrer id ({val}): {ctx}")
        else:
            seen_ids.add(val)

    def check_en_field(txt, ctx):
        if TR_CHARS.search(txt or ""):
            errors.append(f"İngilizce alanda Türkçe karakter ({ctx}): {txt[:80]}")

    def check_tr_field(txt, ctx):
        if not txt or len(txt.strip()) < 3:
            errors.append(f"Boş/çok kısa Türkçe açıklama ({ctx})")

    for sm in data.get("summaries", []):
        check_id(sm.get("id"), "summary")
        for grp in ("topics", "definitions", "formulas", "highlights"):
            for i, item in enumerate(sm.get(grp, [])):
                check_source(item.get("source"), f"{sm['id']}.{grp}[{i}]")
        for i, d in enumerate(sm.get("definitions", [])):
            check_tr_field(d.get("textTr"), f"{sm['id']}.definitions[{i}].textTr")
        for i, h in enumerate(sm.get("highlights", [])):
            check_tr_field(h.get("textTr"), f"{sm['id']}.highlights[{i}].textTr")

    for ex in data.get("exercises", []):
        check_id(ex.get("id"), "exercise")
        check_source(ex.get("source"), ex.get("id", "exercise"))
        check_en_field(ex.get("question", ""), f"{ex['id']}.question")
        stem_key = re.sub(r"\s+", " ", ex.get("question", "").strip().lower())
        if stem_key in seen_stems:
            errors.append(f"Tekrar alıştırma sorusu: {ex['id']}")
        seen_stems.add(stem_key)
        check_tr_field(ex.get("explanationTr"), f"{ex['id']}.explanationTr")
        if ex.get("type") == "mcq":
            for oi, opt in enumerate(ex.get("options", [])):
                check_en_field(opt, f"{ex['id']}.options[{oi}]")
            oex = ex.get("optionExplanationsTr", [])
            if len(oex) != len(ex.get("options", [])):
                errors.append(f"{ex['id']}: optionExplanationsTr uzunluk hatası")
            else:
                for oi, oe in enumerate(oex):
                    if oi != ex.get("correctAnswer") and not (isinstance(oe, str) and len(oe.strip()) >= 5):
                        errors.append(f"{ex['id']}: yanlış şık açıklaması eksik (index {oi})")

    exams = data.get("exams", [])
    if course_code == "cse317":
        if len(exams) != 5:
            errors.append(f"CSE317 tam olarak 5 deneme olmalı, bulunan: {len(exams)}")
    total_parts = 0
    for exam in exams:
        check_id(exam.get("id"), "exam")
        qs = exam.get("questions", [])
        if course_code == "cse317":
            if len(qs) != 5:
                errors.append(f"{exam['id']}: 5 ana soru olmalı, bulunan: {len(qs)}")
            if exam.get("totalPoints") != 100:
                errors.append(f"{exam['id']}: totalPoints 100 olmalı")
        for q in qs:
            check_id(q.get("id"), exam["id"])
            check_source(q.get("source"), q["id"])
            if course_code == "cse317":
                if q.get("type") != "multipart":
                    errors.append(f"{q['id']}: type 'multipart' olmalı")
                parts = q.get("parts", [])
                labels = [p.get("label") for p in parts]
                if labels != ["a", "b", "c"]:
                    errors.append(f"{q['id']}: alt şık etiketleri ['a','b','c'] olmalı, bulunan: {labels}")
                check_en_field(q.get("stem", ""), f"{q['id']}.stem")
                skey = re.sub(r"\s+", " ", q.get("stem", "").strip().lower())
                if skey in seen_stems:
                    errors.append(f"Tekrar sınav sorusu stem'i: {q['id']}")
                seen_stems.add(skey)
                for p in parts:
                    total_parts += 1
                    check_source(p.get("source"), f"{q['id']}({p['label']})")
                    check_en_field(p.get("question", ""), f"{q['id']}({p['label']}).question")
                    check_tr_field(p.get("solutionTr"), f"{q['id']}({p['label']}).solutionTr")

    # 5. KaTeX & offline hygiene
    walk_strings(data, course_code, lambda txt, ctx: check_katex_string(txt, ctx, errors))
    if EXT_URL_RE.search(raw_js):
        errors.append("Harici URL (http/https) veya fetch() çağrısı tespit edildi!")

    # 6. .tmp/ hygiene check
    tmp_dir = ROOT / ".tmp"
    if check_clean and tmp_dir.exists():
        leftover = list(tmp_dir.rglob("*"))
        if leftover:
            errors.append(f".tmp/ temiz değil ({len(leftover)} öğe kaldı)")

    # Print summary report
    print(f"=== VERIFY REPORT: {course_code.upper()} ===")
    print(f"Manifest dosyaları : {manifest['fileCount']} (included={manifest['includedCount']}, context={manifest['contextCount']}, excluded={manifest['excludedCount']})")
    print(f"Özet kartları      : {len(data.get('summaries', []))} / {len(included_rels)}")
    print(f"Alıştırma soruları : {len(data.get('exercises', []))}")
    print(f"Deneme sınavları   : {len(exams)} (toplam {sum(len(e.get('questions', [])) for e in exams)} ana soru, {total_parts} alt şık)")
    print(f"Doğrulanan kaynak  : {src_checked} referans (tümü diskte ve sayfa aralığında)")
    print(f"İsim sızıntı testi : {len(excluded_names)} hariç listedeki ad tarandı, sızıntı={len(leaked_names)}")
    print(f"Benzersiz id sayısı: {len(seen_ids)}")
    for w in warnings:
        print("[UYARI]", w)
    for e in errors:
        print("[HATA]", e, file=sys.stderr)
    if errors:
        print(f"SONUÇ: BAŞARISIZ ({len(errors)} hata)")
        return 1
    print("SONUÇ: GEÇTİ (0 hata)")
    return 0


def main():
    parser = argparse.ArgumentParser(description="Ders veri doğrulama scripti (dogrulama)")
    parser.add_argument("--course", required=True, help="Ders kodu (ör. cse317)")
    parser.add_argument("--check-clean", action="store_true", help=".tmp/ klasörünün boş/silinmiş olduğunu kontrol et")
    args = parser.parse_args()
    sys.exit(verify_course(args.course.lower(), check_clean=args.check_clean))


if __name__ == "__main__":
    main()
