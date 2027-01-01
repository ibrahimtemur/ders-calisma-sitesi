#!/usr/bin/env node
/**
 * validate_data.js — Ders veri dosyalarının şema, kimlik tekilliği, kaynak alanı
 * ve puan tutarlılığını kontrol eder.
 * Kullanım:
 *   node scripts/validate_data.js            (site/data/<ders>.js dosyalarını denetler)
 *   node scripts/validate_data.js --fixture  (site/data/_fixture.js şemasını denetler)
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SITE = path.join(ROOT, "site");
const useFixture = process.argv.includes("--fixture");

function loadScriptInSandbox(filePath, sandbox) {
  const code = fs.readFileSync(filePath, "utf8");
  vm.runInNewContext(code, sandbox, { filename: filePath });
}

function hasValidSource(src) {
  if (!src) return false;
  const list = Array.isArray(src) ? src : [src];
  return list.length > 0 && list.every((s) => s && typeof s.file === "string" && s.file.trim() && typeof s.location === "string" && s.location.trim());
}

function validateCourseDataset(code, data, errors, warnings, isFixtureMode) {
  if (!data || typeof data !== "object") {
    errors.push(`${code}: veri nesnesi yok`);
    return;
  }
  const seenIds = new Set();
  const checkId = (id, ctx) => {
    if (!id || typeof id !== "string") errors.push(`${code} ${ctx}: eksik/geçersiz id`);
    else if (seenIds.has(id)) errors.push(`${code} ${ctx}: mükerrer id (${id})`);
    else seenIds.add(id);
  };

  const totalItems =
    (data.summaries || []).length +
    (data.exercises || []).length +
    (data.exams || []).length +
    (data.cheatSheet || []).length;

  if (totalItems === 0) {
    warnings.push(`${code}: henüz içerik yok (boş iskelet)`);
    return;
  }

  /* Özetler */
  for (const s of data.summaries || []) {
    checkId(s.id, "summary");
    if (code === "cse309" && !["midterm", "final", "both"].includes(s.period)) {
      errors.push(`${code} ${s.id}: geçersiz/eksik period`);
    }
    for (const group of ["topics", "definitions", "formulas", "highlights"]) {
      for (const item of s[group] || []) {
        if (!hasValidSource(item.source)) errors.push(`${code} ${s.id}.${group}: eksik source`);
      }
    }
  }

  /* Alıştırmalar */
  for (const ex of data.exercises || []) {
    checkId(ex.id, "exercise");
    if (!hasValidSource(ex.source)) errors.push(`${code} ${ex.id}: eksik source`);
    if (!ex.question || !ex.explanationTr) errors.push(`${code} ${ex.id}: question veya explanationTr eksik`);
    if (ex.type === "mcq" && (!Array.isArray(ex.options) || typeof ex.correctAnswer !== "number")) {
      errors.push(`${code} ${ex.id}: MCQ options/correctAnswer geçersiz`);
    }
  }

  /* Sınavlar */
  const exams = data.exams || [];
  if (!isFixtureMode && exams.length > 0) {
    const numbers = exams.map((e) => e.number);
    const expected = [1, 2, 3, 4, 5];
    if (numbers.length !== expected.length || numbers.some((n, idx) => n !== expected[idx])) {
      errors.push(`${code}: exams dizisi 1..5 artan sırada olmalı (bulunan: ${numbers.join(", ")})`);
    }
  }
  for (const exam of exams) {
    checkId(exam.id, "exam");
    let sumPoints = 0;
    let hwCount = 0;
    for (const q of exam.questions || []) {
      checkId(q.id, `exam ${exam.id}`);
      if (!hasValidSource(q.source)) errors.push(`${code} ${q.id}: eksik source`);
      if (code === "cse309" && !["midterm", "final", "both"].includes(q.period)) {
        errors.push(`${code} ${q.id}: geçersiz/eksik period`);
      }
      if (q.homeworkDerived) hwCount++;
      sumPoints += q.points || 0;

      if (q.type === "mcq") {
        if (!Array.isArray(q.options) || typeof q.correctIndex !== "number" || !q.explanationTr) {
          errors.push(`${code} ${q.id}: MCQ alanları eksik`);
        }
        if (!Array.isArray(q.optionExplanationsTr) || q.optionExplanationsTr.length !== (q.options || []).length) {
          errors.push(`${code} ${q.id}: optionExplanationsTr şık sayısıyla eşleşmiyor`);
        }
      } else if (q.type === "classic" || q.type === "problem") {
        const rSum = (q.rubric || []).reduce((acc, r) => acc + (r.points || 0), 0);
        if (q.rubric && q.rubric.length && rSum !== q.points) {
          errors.push(`${code} ${q.id}: rubrik toplamı (${rSum}) != soru puanı (${q.points})`);
        }
        for (const r of q.rubric || []) {
          if (!hasValidSource(r.source)) errors.push(`${code} ${q.id} rubric ${r.id}: eksik source`);
        }
      } else if (q.type === "multipart") {
        const pSum = (q.parts || []).reduce((acc, p) => acc + (p.points || 0), 0);
        if (pSum !== q.points) errors.push(`${code} ${q.id}: alt şık toplamı (${pSum}) != soru puanı (${q.points})`);
        for (const p of q.parts || []) {
          if (!hasValidSource(p.source)) errors.push(`${code} ${q.id}(${p.label}): eksik source`);
        }
      } else {
        errors.push(`${code} ${q.id}: bilinmeyen soru tipi (${q.type})`);
      }
    }

    if (typeof exam.totalPoints === "number" && sumPoints !== exam.totalPoints) {
      errors.push(`${code} ${exam.id}: soru puanları toplamı (${sumPoints}) != totalPoints (${exam.totalPoints})`);
    }
    if (!isFixtureMode && code === "cse309") {
      if ((exam.questions || []).length !== 15) errors.push(`${code} ${exam.id}: 15 soru olmalı`);
      if (hwCount < 3) errors.push(`${code} ${exam.id}: en az 3 homeworkDerived soru olmalı`);
    }
  }

  /* A4 Kopya Kağıdı */
  for (const cs of data.cheatSheet || []) {
    checkId(cs.id, "cheatSheet");
    if (!["front", "back"].includes(cs.side)) errors.push(`${code} ${cs.id}: geçersiz side`);
    if (![1, 2, 3].includes(cs.priority)) errors.push(`${code} ${cs.id}: geçersiz priority`);
    if (code === "cse309" && !["midterm", "final", "both"].includes(cs.period)) {
      errors.push(`${code} ${cs.id}: geçersiz period`);
    }
    if (!hasValidSource(cs.source)) errors.push(`${code} ${cs.id}: eksik source`);
  }
}

function validateCse317Final(data, groups, errors) {
  const weeks = [9, 10, 11, 12, 13, 14];
  const splitFile = "07_Interpolation_Approximation_2026.pdf";
  const final = items => items.filter(item => item.period === "final");
  const checkOrder = (values, label) => {
    if (values.join() !== weeks.join()) errors.push("cse317 " + label + ": 9–14. haftalar sırasıyla yer almalı");
  };
  const summaries = final(data.summaries);
  const files = summaries.map(s => path.basename(s.file));
  const weekOf = item => weeks[files.indexOf(item.source?.file)];
  checkOrder(files.map(name => name === splitFile ? 9 : Number(name.split("_")[0])), "özetler");
  // Aynı sunumun ilk bölümü vizede, en küçük kareler bölümü finalde.
  function checkSplit(item, period) {
    if (item.source?.file !== splitFile) return;
    const pages = (item.source.location?.match(/\d+/g) || []).map(Number);
    if (!pages.length || pages.some(p => period === "final" ? p < 56 || p > 72 : p >= 56)) {
      errors.push("cse317: yanlış dönemde 07 sunumu, " + item.source.location);
    }
  }
  for (const s of data.summaries) {
    for (const key of ["topics", "definitions", "formulas", "highlights"]) {
      for (const item of s[key] || []) checkSplit(item, s.period);
    }
  }
  for (const q of data.exercises) checkSplit(q, q.period);
  for (const s of summaries) {
    if (!s.highlights?.length) errors.push(s.id + ": sınav notları görünmüyor");
  }
  const exercises = final(data.exercises).map(weekOf);
  checkOrder(exercises.filter((w, i) => !w || w !== exercises[i - 1]), "alıştırmalar");
  const covered = new Set();
  for (const exam of data.exams) {
    const selected = exam.questions.map(weekOf);
    if (selected.length !== 5 || selected.some((w, i) => !w || (i && w <= selected[i - 1]))) {
      errors.push(exam.id + ": finalden beş farklı hafta sırayla yer almalı");
    }
    for (const q of exam.questions) {
      covered.add(weekOf(q));
      checkSplit(q, "final");
      for (const part of q.parts || []) checkSplit(part, "final");
      if (q.parts?.some(p => weekOf(p) !== weekOf(q))) errors.push(q.id + ": alt soru farklı haftadan");
    }
  }
  checkOrder([...covered].sort((a, b) => a - b), "deneme kapsamı");
  checkOrder(final(groups).map(g => g.week), "videolar");
  const ids = new Set();
  for (const group of final(groups)) {
    const index = weeks.indexOf(group.week);
    const summary = summaries[index];
    if (!group.sources?.[0]?.startsWith(files[index] + ",") || !group.videos.length) {
      errors.push("cse317: eksik video veya hatalı sunum, hafta " + group.week);
    }
    const lastPage = Number(summary?.topics.at(-1)?.range.match(/\d+$/)?.[0]);
    let previous = group.week === 9 ? 56 : 1;
    for (const v of group.videos) {
      const [first, last = first] = (v.pages || "").split("–").map(Number);
      if (!(first >= previous && last >= first && last <= lastPage)) errors.push(v.id + ": PDF sayfa sırası veya aralığı hatalı");
      if (!/^[\w-]{11}$/.test(v.id) || ids.has(v.id) || !(v.seconds > 0)) errors.push(v.id + ": geçersiz veya tekrarlı video");
      const cue = v.cue?.match(/^(\d+):([0-5]\d)/);
      if (!cue || Number(cue[1]) * 60 + Number(cue[2]) >= v.seconds) {
        errors.push(v.id + ": final videosunda eksik veya geçersiz zaman damgası");
      }
      previous = first;
      ids.add(v.id);
    }
  }
}

function main() {
  const sandbox = { window: {} };
  loadScriptInSandbox(path.join(SITE, "data", "courses.js"), sandbox);
  const courses = sandbox.window.COURSES || [];
  const errors = [];
  const warnings = [];

  if (courses.length !== 5) errors.push(`courses.js: 5 ders bekleniyor, bulunan ${courses.length}`);

  if (useFixture) {
    loadScriptInSandbox(path.join(SITE, "data", "_fixture.js"), sandbox);
    const fx = sandbox.window.FIXTURE_DATA || {};
    for (const [code, data] of Object.entries(fx)) {
      validateCourseDataset(code, data, errors, warnings, true);
    }
  } else {
    sandbox.window.App = {};
    loadScriptInSandbox(path.join(SITE, "data", "videos.js"), sandbox);
    for (const c of courses) {
      loadScriptInSandbox(path.join(SITE, c.dataFile), sandbox);
      const data = (sandbox.window.COURSE_DATA || {})[c.code];
      validateCourseDataset(c.code, data, errors, warnings, false);
      if (data) {
        if (c.code === "cse317") validateCse317Final(data, sandbox.window.App.videoWeeks.cse317, errors);
        const expected = {
          summaries: (data.summaries || []).length,
          exercises: (data.exercises || []).length,
          exams: (data.exams || []).length
        };
        if (
          !c.counts ||
          c.counts.summaries !== expected.summaries ||
          c.counts.exercises !== expected.exercises ||
          c.counts.exams !== expected.exams
        ) {
          errors.push(
            `${c.code}: courses.js counts (${JSON.stringify(c.counts || null)}) != gerçek veri (${JSON.stringify(expected)})`
          );
        }
      }
    }
  }

  for (const w of warnings) console.log("[UYARI]", w);
  for (const e of errors) console.error("[HATA]", e);

  if (errors.length > 0) {
    console.error(`SONUÇ: BAŞARISIZ (${errors.length} hata)`);
    process.exit(1);
  }
  console.log(`SONUÇ: GEÇTİ (${useFixture ? "fixture" : "ders verileri"}, ${warnings.length} uyarı)`);
}

main();
