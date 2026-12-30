#!/usr/bin/env python3
"""
verify_course.py — Bir dersin site/data/<ders>.js ve site/kaynaklar/<ders>.json
dosyalarını AGENTS.md ve dogrulama kurallarına göre kapsamlı biçimde denetler.

Kullanım:
  python scripts/verify_course.py --course cse317
  python scripts/verify_course.py --course cse317 --check-clean
"""
import argparse
import collections
import hashlib
import json
import math
import os
import re
import subprocess
import sys
from pathlib import Path

import pymupdf
try:
    from pptx import Presentation
except ImportError:
    Presentation = None
try:
    from docx import Document as DocxDocument
except ImportError:
    DocxDocument = None

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
TR_CHARS = re.compile(r"[ğĞıİşŞçÇöÖüÜ]")
PAGE_RANGE_RE = re.compile(r"(?:Sayfa|Slayt|Satır)\s+(\d+)(?:\s*[–-]\s*(\d+))?", re.IGNORECASE)
EXT_URL_RE = re.compile(r"(https?://|\bfetch\s*\()", re.IGNORECASE)
MATH_TOKEN_RE = re.compile(r"(\$\$[\s\S]+?\$\$|\$(?!\s)[^$\n]+?(?<!\s)\$)")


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
    if not loc_str or not re.search(r"\b(?:Sayfa|Slayt|Satır)\b", loc_str, re.IGNORECASE):
        return nums
    for m in re.finditer(r"(\d+)(?:\s*[–-]\s*(\d+))?", loc_str):
        start = int(m.group(1))
        end = int(m.group(2)) if m.group(2) else start
        nums.append((start, end))
    return nums


def verify_katex_render(course_code: str, data: dict, errors: list):
    """Validate every math expression using local site/vendor/katex/katex.min.js."""
    katex_path = SITE / "vendor" / "katex" / "katex.min.js"
    if not katex_path.exists():
        errors.append("Yerel katex.min.js bulunamadı")
        return 0
    tokens = []

    def collect(txt, ctx):
        if not txt or not isinstance(txt, str):
            return
        for m in MATH_TOKEN_RE.finditer(txt):
            tok = m.group(0)
            is_display = tok.startswith("$$")
            expr = tok[2:-2].strip() if is_display else tok[1:-1].strip()
            tokens.append({"ctx": ctx, "expr": expr, "display": is_display})

    walk_strings(data, course_code, collect)
    if not tokens:
        return 0
    node_script = (
        "const fs=require('fs');"
        f"const katex=require({json.dumps(str(katex_path))});"
        "const items=JSON.parse(fs.readFileSync(0,'utf8'));"
        "const errs=[];"
        "for(const it of items){"
        "  try{katex.renderToString(it.expr,{displayMode:it.display,throwOnError:true});}"
        "  catch(e){errs.push(it.ctx+': '+e.message);}"
        "}"
        "console.log(JSON.stringify(errs));"
    )
    proc = subprocess.run(
        ["node", "-e", node_script],
        input=json.dumps(tokens),
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    render_errs = json.loads(proc.stdout)
    for re_err in render_errs:
        errors.append(f"KaTeX render hatası: {re_err}")
    return len(tokens)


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
    for r, dirs, fns in os.walk(course_dir):
        dirs[:] = [d for d in dirs if d != "videoları"]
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
    pptx_slide_counts = {}
    docx_info = {}
    txt_line_counts = {}
    file_name_to_path = {}
    for rel, fp in disk_files.items():
        file_name_to_path[fp.name] = fp
        mf = manifest_map.get(rel)
        if mf:
            actual_hash = sha256_file(fp)
            if actual_hash != mf.get("sha256"):
                errors.append(f"SHA-256 uyuşmazlığı: {rel}")
        ext = fp.suffix.lower()
        if ext == ".pdf":
            doc = pymupdf.open(str(fp))
            pdf_page_counts[fp.name] = len(doc)
            doc.close()
        elif ext == ".pptx" and Presentation is not None:
            prs = Presentation(str(fp))
            pptx_slide_counts[fp.name] = len(prs.slides)
        elif ext == ".docx" and DocxDocument is not None:
            d = DocxDocument(str(fp))
            docx_info[fp.name] = (len(d.paragraphs), [len(t.rows) for t in d.tables])
        elif ext in {".txt", ".csv"}:
            with fp.open("r", encoding="utf-8", errors="replace") as fh:
                txt_line_counts[fp.name] = sum(1 for _ in fh)

    # 2. Summary coverage & exclusion checks
    included_rels = {f["path"] for f in manifest["files"] if f["status"] == "included"}
    summarized_rels = {s.get("file") for s in data.get("summaries", [])}
    missing_sum = sorted(included_rels - summarized_rels)
    if missing_sum:
        errors.append(f"Özetlenmemiş geçerli kaynak(lar): {missing_sum}")

    for f in manifest["files"]:
        if f["status"] in {"excluded", "context", "duplicate"}:
            if f["fileName"] in raw_js or f["path"] in raw_js:
                errors.append(f"Hariç/bağlam/mükerrer dosyası site verisinde geçiyor: {f['fileName']}")

    # Check zero student/presenter name leaks from excluded PDFs and duplicate CSE321 file
    excluded_names = extract_excluded_names(course_dir, manifest)
    leaked_names = [nm for nm in sorted(excluded_names) if nm in raw_js]
    if course_code == "cse321":
        for bad_name in ("salih", "aydoğdu", "aydogdu"):
            if bad_name in raw_js.lower():
                leaked_names.append(bad_name)
    if leaked_names:
        errors.append(f"Hariç/mükerrer listeden kişi adı sızıntısı ({len(leaked_names)}): {leaked_names[:5]}")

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
            if mf_status in {"excluded", "context", "duplicate"}:
                errors.append(f"Hariç/bağlam/mükerrer dosyasına kaynak verilmiş ({ctx}): {fn}")
            if fn in pdf_page_counts:
                total_p = pdf_page_counts[fn]
                ranges = parse_locations(loc)
                if not ranges:
                    errors.append(f"Sayfa numarası okunamadı ({ctx}): {fn} -> {loc}")
                for a, b in ranges:
                    if a < 1 or b < a or b > total_p:
                        errors.append(f"Geçersiz sayfa aralığı ({ctx}): {fn} {loc} (1..{total_p})")
            elif fn in pptx_slide_counts:
                total_s = pptx_slide_counts[fn]
                ranges = parse_locations(loc)
                if not ranges:
                    errors.append(f"Slayt numarası okunamadı ({ctx}): {fn} -> {loc}")
                for a, b in ranges:
                    if a < 1 or b < a or b > total_s:
                        errors.append(f"Geçersiz slayt aralığı ({ctx}): {fn} {loc} (1..{total_s})")
            elif fn in docx_info:
                n_paras, table_rows = docx_info[fn]
                matched_any = False
                pm = re.search(r"Paragraf\s+(\d+)(?:\s*[–-]\s*(\d+))?", loc, re.IGNORECASE)
                if pm:
                    matched_any = True
                    a = int(pm.group(1))
                    b = int(pm.group(2)) if pm.group(2) else a
                    if a < 1 or b < a or b > n_paras:
                        errors.append(f"Geçersiz paragraf aralığı ({ctx}): {fn} {loc} (1..{n_paras})")
                tm = re.search(r"Tablo\s+(\d+)", loc, re.IGNORECASE)
                if tm:
                    matched_any = True
                    t_idx = int(tm.group(1))
                    if t_idx < 1 or t_idx > len(table_rows):
                        errors.append(f"Geçersiz tablo numarası ({ctx}): {fn} {loc} (1..{len(table_rows)})")
                    else:
                        rm = re.search(r"Satır\s+(\d+)(?:\s*[–-]\s*(\d+))?", loc, re.IGNORECASE)
                        if rm:
                            ra = int(rm.group(1))
                            rb = int(rm.group(2)) if rm.group(2) else ra
                            if ra < 1 or rb < ra or rb > table_rows[t_idx - 1]:
                                errors.append(f"Geçersiz tablo satır aralığı ({ctx}): {fn} {loc} (1..{table_rows[t_idx - 1]})")
                if not matched_any:
                    errors.append(f"DOCX konumu okunamadı ({ctx}): {fn} -> {loc}")
            elif fn in txt_line_counts:
                total_l = txt_line_counts[fn]
                ranges = parse_locations(loc)
                if not ranges:
                    errors.append(f"Satır numarası okunamadı ({ctx}): {fn} -> {loc}")
                for a, b in ranges:
                    if a < 1 or b < a or b > total_l:
                        errors.append(f"Geçersiz satır aralığı ({ctx}): {fn} {loc} (1..{total_l})")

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
        if course_code == "cse309" and sm.get("period") not in {"midterm", "final", "both"}:
            errors.append(f"{sm.get('id')}: geçersiz/eksik period ({sm.get('period')})")
        if course_code in {"cse305", "cse414", "cse309", "cse321"}:
            if not sm.get("topics"):
                errors.append(f"{sm.get('id')}: topics boş")
            if not sm.get("definitions"):
                errors.append(f"{sm.get('id')}: definitions boş")
            if not sm.get("highlights"):
                errors.append(f"{sm.get('id')}: highlights boş")
            if not sm.get("formulas") and not sm.get("noFormulas"):
                errors.append(f"{sm.get('id')}: formulas boş ve noFormulas işaretli değil")
        for grp in ("topics", "definitions", "formulas", "highlights"):
            for i, item in enumerate(sm.get(grp, [])):
                check_source(item.get("source"), f"{sm['id']}.{grp}[{i}]")
                if course_code == "cse309" and item.get("period") not in {"midterm", "final", "both"}:
                    errors.append(f"{sm['id']}.{grp}[{i}]: geçersiz/eksik period ({item.get('period')})")
        for i, d in enumerate(sm.get("definitions", [])):
            if course_code in {"cse414", "cse309", "cse321"}:
                check_en_field(d.get("termEn", ""), f"{sm['id']}.definitions[{i}].termEn")
            check_tr_field(d.get("textTr"), f"{sm['id']}.definitions[{i}].textTr")
            if course_code in {"cse305", "cse414", "cse309", "cse321"} and not TR_CHARS.search(d.get("textTr", "")):
                warnings.append(f"{sm['id']}.definitions[{i}].textTr Türkçe karakter içermiyor")
        for i, h in enumerate(sm.get("highlights", [])):
            check_tr_field(h.get("textTr"), f"{sm['id']}.highlights[{i}].textTr")

    def check_mcq_balance(counts_by_k: dict, label: str):
        """Ensure MCQ correct answers are balanced across options when N >= 8."""
        summary_parts = []
        for k, counter in sorted(counts_by_k.items()):
            total = sum(counter.values())
            if total == 0:
                continue
            dist = {i: counter.get(i, 0) for i in range(k)}
            letters = "ABCDE"
            dist_str = ", ".join(f"{letters[i] if i < len(letters) else i}:{dist[i]}" for i in range(k))
            summary_parts.append(dist_str)
            if total >= 8 and k > 1:
                hi_limit = math.ceil(total / k) + 1
                lo_limit = max(0, math.floor(total / k) - 1)
                if max(dist.values()) > hi_limit or min(dist.values()) < lo_limit:
                    errors.append(
                        f"Dengesiz MCQ şık dağılımı ({label}, N={total}, sınır {lo_limit}..{hi_limit}): {dist_str}"
                    )
        return " | ".join(summary_parts)

    ex_mcq_counts = collections.defaultdict(collections.Counter)
    exam_mcq_counts = collections.defaultdict(collections.Counter)
    per_exam_mcq_summary = []
    all_question_tokens = []

    for ex in data.get("exercises", []):
        check_id(ex.get("id"), "exercise")
        if course_code == "cse309" and ex.get("period") not in {"midterm", "final", "both"}:
            errors.append(f"{ex.get('id')}: geçersiz/eksik period ({ex.get('period')})")
        check_source(ex.get("source"), ex.get("id", "exercise"))
        check_en_field(ex.get("question", ""), f"{ex['id']}.question")
        stem_key = re.sub(r"\s+", " ", ex.get("question", "").strip().lower())
        if stem_key in seen_stems:
            errors.append(f"Tekrar alıştırma sorusu: {ex['id']}")
        seen_stems.add(stem_key)
        all_question_tokens.append((ex["id"], set(re.findall(r"[a-z0-9]+", stem_key))))
        check_tr_field(ex.get("explanationTr"), f"{ex['id']}.explanationTr")
        if ex.get("type") == "mcq":
            opts = ex.get("options", [])
            corr = ex.get("correctAnswer")
            for oi, opt in enumerate(opts):
                check_en_field(opt, f"{ex['id']}.options[{oi}]")
            if isinstance(corr, int) and 0 <= corr < len(opts):
                ex_mcq_counts[len(opts)][corr] += 1
            else:
                errors.append(f"{ex['id']}: geçersiz correctAnswer ({corr})")
            if "optionExplanationsTr" in ex and ex.get("optionExplanationsTr") is not None:
                oex = ex.get("optionExplanationsTr")
                if not isinstance(oex, list) or len(oex) != len(opts):
                    errors.append(f"{ex['id']}: optionExplanationsTr uzunluk hatası")
                else:
                    for oi, oe in enumerate(oex):
                        if oi == corr:
                            if oe is not None and (not isinstance(oe, str) or oe.strip() != ""):
                                errors.append(f"{ex['id']}: doğru şık ({oi}) için optionExplanationsTr null/boş olmalı")
                        elif not (isinstance(oe, str) and len(oe.strip()) >= 5):
                            errors.append(f"{ex['id']}: yanlış şık açıklaması eksik (index {oi})")
        else:
            check_en_field(str(ex.get("correctAnswer", "")), f"{ex['id']}.correctAnswer")

    exams = data.get("exams", [])
    if course_code in {"cse317", "cse305", "cse414", "cse309", "cse321"}:
        if len(exams) != 5:
            errors.append(f"{course_code.upper()} tam olarak 5 deneme olmalı, bulunan: {len(exams)}")
    if course_code in {"cse305", "cse414", "cse309", "cse321"}:
        exp_nums = [1, 2, 3, 4, 5]
        exp_ids = [f"{course_code}-e{i}" for i in exp_nums]
        if [e.get("number") for e in exams] != exp_nums:
            errors.append(f"{course_code.upper()} exams number dizisi [1,2,3,4,5] olmalı")
        if [e.get("id") for e in exams] != exp_ids:
            errors.append(f"{course_code.upper()} exams id dizisi {exp_ids} olmalı")
    total_parts = 0
    total_rubric_items = 0
    cse309_exam_stats = []
    for exam in exams:
        check_id(exam.get("id"), "exam")
        qs = exam.get("questions", [])
        if course_code in {"cse317", "cse305"}:
            if len(qs) != 5:
                errors.append(f"{exam['id']}: 5 ana soru olmalı, bulunan: {len(qs)}")
            if exam.get("totalPoints") != 100:
                errors.append(f"{exam['id']}: totalPoints 100 olmalı")
            q_sum = sum(q.get("points", 0) for q in qs)
            if q_sum != 100:
                errors.append(f"{exam['id']}: soru puanları toplamı ({q_sum}) != 100")
        elif course_code in {"cse414", "cse321"}:
            if len(qs) != 25:
                errors.append(f"{exam['id']}: 25 çoktan seçmeli soru olmalı, bulunan: {len(qs)}")
            if exam.get("totalPoints") != 100:
                errors.append(f"{exam['id']}: totalPoints 100 olmalı")
            q_sum = sum(q.get("points", 0) for q in qs)
            if q_sum != 100:
                errors.append(f"{exam['id']}: soru puanları toplamı ({q_sum}) != 100")
        elif course_code == "cse309":
            if len(qs) != 15:
                errors.append(f"{exam['id']}: 15 soru olmalı, bulunan: {len(qs)}")
            if exam.get("totalPoints") != 100:
                errors.append(f"{exam['id']}: totalPoints 100 olmalı")
            q_sum = sum(q.get("points", 0) for q in qs)
            if q_sum != 100:
                errors.append(f"{exam['id']}: soru puanları toplamı ({q_sum}) != 100")
            q_types = collections.Counter(q.get("type") for q in qs)
            if q_types.get("mcq", 0) != 8 or q_types.get("classic", 0) != 4 or q_types.get("problem", 0) != 3:
                errors.append(f"{exam['id']}: dağılım 8 mcq + 4 classic + 3 problem olmalı, bulunan: {dict(q_types)}")
            hw_cnt = sum(1 for q in qs if q.get("homeworkDerived"))
            if hw_cnt < 3:
                errors.append(f"{exam['id']}: en az 3 homeworkDerived soru olmalı, bulunan: {hw_cnt}")
            cse309_exam_stats.append((exam["id"], dict(q_types), hw_cnt))
        this_exam_counts = collections.defaultdict(collections.Counter)
        for q in qs:
            check_id(q.get("id"), exam["id"])
            check_source(q.get("source"), q["id"])
            if course_code == "cse309":
                if q.get("period") not in {"midterm", "final", "both"}:
                    errors.append(f"{q['id']}: geçersiz/eksik period ({q.get('period')})")
                if q.get("homeworkDerived"):
                    srcs = q["source"] if isinstance(q["source"], list) else [q["source"]]
                    s_files = [s.get("file", "") for s in srcs]
                    if not any("Homework" in sf and sf.lower().endswith(".pdf") for sf in s_files):
                        errors.append(f"{q['id']}: homeworkDerived soruda Homework PDF kaynağı eksik")
                    if not any("Lecture" in sf and sf.lower().endswith(".pptx") for sf in s_files):
                        errors.append(f"{q['id']}: homeworkDerived soruda Lecture PPTX kaynağı eksik")
            if q.get("type") == "mcq":
                opts = q.get("options", [])
                corr = q.get("correctIndex")
                if isinstance(corr, int) and 0 <= corr < len(opts):
                    exam_mcq_counts[len(opts)][corr] += 1
                    this_exam_counts[len(opts)][corr] += 1
                else:
                    errors.append(f"{q['id']}: geçersiz correctIndex ({corr})")
                oex = q.get("optionExplanationsTr")
                if not isinstance(oex, list) or len(oex) != len(opts):
                    errors.append(f"{q['id']}: sınav MCQ optionExplanationsTr zorunlu ve şık sayısıyla eşleşmeli")
                else:
                    for oi, oe in enumerate(oex):
                        if oi == corr:
                            if oe is not None and (not isinstance(oe, str) or oe.strip() != ""):
                                errors.append(f"{q['id']}: doğru şık ({oi}) için optionExplanationsTr null/boş olmalı")
                        elif not (isinstance(oe, str) and len(oe.strip()) >= 5):
                            errors.append(f"{q['id']}: yanlış şık açıklaması eksik (index {oi})")
                        elif course_code in {"cse414", "cse309", "cse321"} and (len(oe.strip()) < 12 or not TR_CHARS.search(oe)):
                            errors.append(f"{q['id']}: yanlış şık açıklaması çok kısa veya Türkçe karakter eksik (index {oi})")
                if course_code in {"cse414", "cse309", "cse321"}:
                    if q.get("points") != 4:
                        errors.append(f"{q['id']}: points 4 olmalı, bulunan: {q.get('points')}")
                    if len(opts) != 4:
                        errors.append(f"{q['id']}: tam olarak 4 şık olmalı, bulunan: {len(opts)}")
                    q_txt = q.get("question", "")
                    check_en_field(q_txt, f"{q['id']}.question")
                    for oi, opt in enumerate(opts):
                        check_en_field(opt, f"{q['id']}.options[{oi}]")
                    check_tr_field(q.get("explanationTr"), f"{q['id']}.explanationTr")
                    if not TR_CHARS.search(q.get("explanationTr", "")):
                        errors.append(f"{q['id']}.explanationTr Türkçe karakter içermiyor")
                    skey = re.sub(r"\s+", " ", q_txt.strip().lower())
                    if skey in seen_stems:
                        errors.append(f"Tekrar sınav sorusu: {q['id']}")
                    seen_stems.add(skey)
                    all_question_tokens.append((q["id"], set(re.findall(r"[a-z0-9]+", skey))))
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
            elif course_code == "cse305":
                if q.get("type") != "classic":
                    errors.append(f"{q['id']}: type 'classic' olmalı")
                if q.get("points") != 20:
                    errors.append(f"{q['id']}: points 20 olmalı, bulunan: {q.get('points')}")
                scen = q.get("scenario", "")
                ques = q.get("question", "")
                m_ans = q.get("modelAnswerEn", "")
                if len(scen.strip()) < 40:
                    errors.append(f"{q['id']}: scenario çok kısa/eksik")
                if len(ques.strip()) < 20:
                    errors.append(f"{q['id']}: question çok kısa/eksik")
                if len(m_ans.strip()) < 50:
                    errors.append(f"{q['id']}: modelAnswerEn çok kısa/eksik")
                check_en_field(scen, f"{q['id']}.scenario")
                check_en_field(ques, f"{q['id']}.question")
                check_en_field(m_ans, f"{q['id']}.modelAnswerEn")
                check_tr_field(q.get("explanationTr"), f"{q['id']}.explanationTr")
                if not TR_CHARS.search(q.get("explanationTr", "")):
                    errors.append(f"{q['id']}.explanationTr Türkçe karakter içermiyor")
                skey = re.sub(r"\s+", " ", (scen + " " + ques).strip().lower())
                if skey in seen_stems:
                    errors.append(f"Tekrar sınav senaryosu/sorusu: {q['id']}")
                seen_stems.add(skey)
                rubric = q.get("rubric", [])
                if len(rubric) < 3:
                    errors.append(f"{q['id']}: en az 3 rubrik maddesi olmalı")
                r_sum = sum(r.get("points", 0) for r in rubric)
                if r_sum != q.get("points"):
                    errors.append(f"{q['id']}: rubrik toplamı ({r_sum}) != soru puanı ({q.get('points')})")
                for r in rubric:
                    total_rubric_items += 1
                    check_id(r.get("id"), f"{q['id']}.rubric")
                    if not isinstance(r.get("points"), int) or r.get("points") <= 0:
                        errors.append(f"{q['id']} rubrik {r.get('id')}: geçersiz puan")
                    check_tr_field(r.get("textTr"), f"{q['id']} rubrik {r.get('id')}.textTr")
                    terms = r.get("termsEn", [])
                    if not isinstance(terms, list) or len(terms) == 0:
                        errors.append(f"{q['id']} rubrik {r.get('id')}: termsEn boş")
                    else:
                        for ti, term in enumerate(terms):
                            check_en_field(term, f"{q['id']} rubrik {r.get('id')}.termsEn[{ti}]")
                    check_source(r.get("source"), f"{q['id']} rubrik {r.get('id')}")
            elif course_code in {"cse414", "cse321"}:
                if q.get("type") != "mcq":
                    errors.append(f"{q['id']}: type 'mcq' olmalı")
            elif course_code == "cse309":
                if q.get("type") in {"classic", "problem"}:
                    q_txt = q.get("question", "")
                    check_en_field(q_txt, f"{q['id']}.question")
                    check_tr_field(q.get("explanationTr"), f"{q['id']}.explanationTr")
                    if not TR_CHARS.search(q.get("explanationTr", "")):
                        errors.append(f"{q['id']}.explanationTr Türkçe karakter içermiyor")
                    if q.get("type") == "classic":
                        if q.get("scenario"):
                            check_en_field(q.get("scenario", ""), f"{q['id']}.scenario")
                        check_en_field(q.get("modelAnswerEn", ""), f"{q['id']}.modelAnswerEn")
                        skey = re.sub(r"\s+", " ", (q.get("scenario", "") + " " + q_txt).strip().lower())
                    else:
                        check_en_field(q.get("finalAnswer", ""), f"{q['id']}.finalAnswer")
                        steps = q.get("solutionStepsTr", [])
                        if not isinstance(steps, list) or len(steps) == 0:
                            errors.append(f"{q['id']}: solutionStepsTr boş")
                        skey = re.sub(r"\s+", " ", q_txt.strip().lower())
                    if skey in seen_stems:
                        errors.append(f"Tekrar sınav sorusu: {q['id']}")
                    seen_stems.add(skey)
                    all_question_tokens.append((q["id"], set(re.findall(r"[a-z0-9]+", skey))))
                    rubric = q.get("rubric", [])
                    if len(rubric) < 2:
                        errors.append(f"{q['id']}: en az 2 rubrik maddesi olmalı")
                    r_sum = sum(r.get("points", 0) for r in rubric)
                    if r_sum != q.get("points"):
                        errors.append(f"{q['id']}: rubrik toplamı ({r_sum}) != soru puanı ({q.get('points')})")
                    for r in rubric:
                        total_rubric_items += 1
                        check_id(r.get("id"), f"{q['id']}.rubric")
                        if not isinstance(r.get("points"), int) or r.get("points") <= 0:
                            errors.append(f"{q['id']} rubrik {r.get('id')}: geçersiz puan")
                        check_tr_field(r.get("textTr"), f"{q['id']} rubrik {r.get('id')}.textTr")
                        terms = r.get("termsEn", [])
                        if not isinstance(terms, list) or len(terms) == 0:
                            errors.append(f"{q['id']} rubrik {r.get('id')}: termsEn boş")
                        else:
                            for ti, term in enumerate(terms):
                                check_en_field(term, f"{q['id']} rubrik {r.get('id')}.termsEn[{ti}]")
                        check_source(r.get("source"), f"{q['id']} rubrik {r.get('id')}")
                elif q.get("type") != "mcq":
                    errors.append(f"{q['id']}: bilinmeyen soru tipi ({q.get('type')})")
        if course_code in {"cse414", "cse309", "cse321"} and this_exam_counts:
            p_str = check_mcq_balance(this_exam_counts, f"{exam['id']} MCQ")
            per_exam_mcq_summary.append(f"{exam['id']}: [{p_str}]")
            cnt4 = this_exam_counts.get(4, {})
            if course_code in {"cse414", "cse321"} and len(qs) == 25 and any(cnt4.get(i, 0) not in {6, 7} for i in range(4)):
                errors.append(f"{exam['id']}: 25 soruluk MCQ denemede her şık 6 veya 7 olmalı, bulunan: {dict(cnt4)}")
            if course_code == "cse309" and sum(cnt4.values()) == 8 and any(cnt4.get(i, 0) not in {1, 2, 3} for i in range(4)):
                errors.append(f"{exam['id']}: 8 MCQ soruluk denemede her şık 1..3 aralığında olmalı, bulunan: {dict(cnt4)}")

    # CSE309 CheatSheet verification
    cs_front_cnt = 0
    cs_back_cnt = 0
    cs_back_prios = collections.Counter()
    if course_code == "cse309":
        cs_items = data.get("cheatSheet", [])
        if not cs_items:
            errors.append("CSE309 cheatSheet boş olamaz")
        for cs in cs_items:
            check_id(cs.get("id"), "cheatSheet")
            check_source(cs.get("source"), cs.get("id", "cheatSheet"))
            if cs.get("period") not in {"midterm", "final", "both"}:
                errors.append(f"{cs.get('id')}: geçersiz/eksik period ({cs.get('period')})")
            side = cs.get("side")
            prio = cs.get("priority")
            ctype = cs.get("type")
            if side == "front":
                cs_front_cnt += 1
                if prio != 1:
                    errors.append(f"{cs.get('id')}: front yüzünde yalnızca priority 1 olmalı (bulunan: {prio})")
            elif side == "back":
                cs_back_cnt += 1
                cs_back_prios[prio] += 1
                if prio not in {2, 3}:
                    errors.append(f"{cs.get('id')}: back yüzünde yalnızca priority 2 veya 3 olmalı (bulunan: {prio})")
            else:
                errors.append(f"{cs.get('id')}: geçersiz side ({side})")
            if ctype == "table":
                tbl = cs.get("table") or {}
                if not tbl.get("head") or not tbl.get("rows"):
                    errors.append(f"{cs.get('id')}: table head/rows boş")
                else:
                    for hi, h in enumerate(tbl.get("head", [])):
                        check_en_field(str(h), f"{cs.get('id')}.table.head[{hi}]")
                    for ri, row in enumerate(tbl.get("rows", [])):
                        for ci, cell in enumerate(row):
                            check_en_field(str(cell), f"{cs.get('id')}.table.rows[{ri}][{ci}]")
            elif ctype in {"formula", "note"}:
                if not cs.get("content") or not str(cs.get("content")).strip():
                    errors.append(f"{cs.get('id')}: content boş")
                else:
                    check_en_field(str(cs.get("content")), f"{cs.get('id')}.content")
            else:
                errors.append(f"{cs.get('id')}: geçersiz type ({ctype})")
            check_en_field(str(cs.get("category", "")), f"{cs.get('id')}.category")
        if cs_front_cnt == 0 or cs_back_cnt == 0:
            errors.append(f"CSE309 cheatSheet ön ve arka yüz dolu olmalı (front={cs_front_cnt}, back={cs_back_cnt})")
        if cs_back_prios.get(2, 0) == 0 or cs_back_prios.get(3, 0) == 0:
            warnings.append(f"CSE309 cheatSheet arka yüzde P2 ve P3 dengesi eksik: {dict(cs_back_prios)}")

    if course_code in {"cse414", "cse309", "cse321"}:
        for i in range(len(all_question_tokens)):
            id1, t1 = all_question_tokens[i]
            if not t1:
                continue
            for j in range(i + 1, len(all_question_tokens)):
                id2, t2 = all_question_tokens[j]
                if not t2:
                    continue
                inter = len(t1 & t2)
                union = len(t1 | t2)
                if union and (inter / union) > 0.82:
                    errors.append(f"Yakın kopya soru tespit edildi ({inter/union:.2f}): {id1} <-> {id2}")

    ex_dist_str = check_mcq_balance(ex_mcq_counts, "alıştırma MCQ")
    exam_dist_str = check_mcq_balance(exam_mcq_counts, "sınav MCQ")

    # 5. KaTeX & offline hygiene
    walk_strings(data, course_code, lambda txt, ctx: check_katex_string(txt, ctx, errors))
    katex_count = verify_katex_render(course_code, data, errors)
    if EXT_URL_RE.search(raw_js):
        errors.append("Harici URL (http/https) veya fetch() çağrısı tespit edildi!")

    # 6. .tmp/ hygiene check
    tmp_dir = ROOT / ".tmp"
    if check_clean and tmp_dir.exists():
        leftover = list(tmp_dir.rglob("*"))
        if leftover:
            errors.append(f".tmp/ temiz değil ({len(leftover)} öğe kaldı)")

    # Print summary report
    dup_cnt = manifest.get("duplicateCount", sum(1 for f in manifest.get("files", []) if f.get("status") == "duplicate"))
    print(f"=== VERIFY REPORT: {course_code.upper()} ===")
    print(f"Manifest dosyaları : {manifest['fileCount']} (included={manifest['includedCount']}, context={manifest['contextCount']}, excluded={manifest['excludedCount']}, duplicate={dup_cnt})")
    print(f"Özet kartları      : {len(data.get('summaries', []))} / {len(included_rels)}")
    print(f"Alıştırma soruları : {len(data.get('exercises', []))}")
    if course_code == "cse305":
        print(f"Deneme sınavları   : {len(exams)} (toplam {sum(len(e.get('questions', [])) for e in exams)} senaryo sorusu, {total_rubric_items} rubrik maddesi)")
    elif course_code in {"cse414", "cse321"}:
        print(f"Deneme sınavları   : {len(exams)} (toplam {sum(len(e.get('questions', [])) for e in exams)} çoktan seçmeli soru)")
    elif course_code == "cse309":
        print(f"Deneme sınavları   : {len(exams)} (toplam {sum(len(e.get('questions', [])) for e in exams)} soru = 5×[8 MCQ + 4 classic + 3 problem], {total_rubric_items} rubrik maddesi)")
        for eid, qt, hwc in cse309_exam_stats:
            print(f"  - {eid}: mcq={qt.get('mcq',0)}, classic={qt.get('classic',0)}, problem={qt.get('problem',0)}, hwDerived={hwc}")
        print(f"A4 Kopya Kağıdı    : front={cs_front_cnt} (P1), back={cs_back_cnt} (P2={cs_back_prios.get(2,0)}, P3={cs_back_prios.get(3,0)})")
    else:
        print(f"Deneme sınavları   : {len(exams)} (toplam {sum(len(e.get('questions', [])) for e in exams)} ana soru, {total_parts} alt şık)")
    if ex_dist_str:
        print(f"Alıştırma MCQ dağıt.: {ex_dist_str}")
    if exam_dist_str:
        print(f"Sınav MCQ dağıt.   : {exam_dist_str}")
    for line in per_exam_mcq_summary:
        print(f"  - {line}")
    print(f"Doğrulanan kaynak  : {src_checked} referans (tümü diskte ve sayfa/satır aralığında)")
    print(f"KaTeX render testi : {katex_count} ifade yerel katex.min.js ile sınandı")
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
