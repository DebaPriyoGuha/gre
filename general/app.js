/* GRE General Test Practice: local app. All progress is saved in this browser (localStorage). */
"use strict";
function setExam(on) { try { document.body.classList.toggle("exam", !!on); } catch (e) {} }
const D = window.GRE_DATA;
const AWA = window.GRE_AWA;
const KEY = "gre_practice_app_v1";
const BY = {};
D.quant.concat(D.verbal).forEach(q => (BY[q.id] = q));
const LET = "ABCDEFGHI";
const ROMAN = ["i", "ii", "iii"];
const NAME = { quant: "Quantitative Reasoning", verbal: "Verbal Reasoning" };
const TIMES = { quant: [21 * 60, 26 * 60], verbal: [18 * 60, 23 * 60] };
const SIZES = [12, 15];

/* ---------------- storage ---------------- */
function blank() { return { practice: {}, history: [], current: null, seen: { quant: [], verbal: [] }, awa: {} }; }
let S;
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = blank(); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { alert("Could not save progress: " + e.message); } }

/* ---------------- helpers ---------------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = t => { t = Math.max(0, Math.round(t)); return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"); };
const DIFF = { 1: "Easy", 2: "Medium", 3: "Hard" };
const KINDNAME = { qc: "Quantitative Comparison", mc: "Multiple Choice (one answer)", ma: "Multiple Choice (one or more)", ne: "Numeric Entry", frac: "Numeric Entry (fraction)",
  tc: "Text Completion", se: "Sentence Equivalence", rc: "Reading Comprehension", rcma: "Reading Comprehension (one or more)", sel: "Reading Comprehension (select sentence)" };
function stamp(d) { d = d || new Date(); const p = n => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; }

function directions(q) {
  switch (q.kind) {
    case "qc": return "Compare Quantity A and Quantity B, using any additional information given above the two quantities. Select one of the four answer choices.";
    case "mc": return "Select one answer choice.";
    case "ma": return "Select all the answer choices that apply. The correct answer may be one, some, or all of the choices.";
    case "ne": return "Enter your answer as an integer or a decimal in the answer box.";
    case "frac": return "Enter your answer as a fraction. Fractions do not need to be reduced to lowest terms.";
    case "tc": return q.blanks.length === 1 ? "For the blank, select the entry from the column of choices that best completes the text."
      : "For each blank, select one entry from the corresponding column of choices. Fill all blanks in the way that best completes the text.";
    case "se": return "Select the two answer choices that, when used to complete the sentence, fit the meaning of the sentence as a whole and produce completed sentences that are alike in meaning.";
    case "rc": return "Select one answer choice.";
    case "rcma": return "Consider each of the choices separately and select all that apply.";
    case "sel": return "Click on a sentence in the passage to select it.";
  }
  return "";
}

/* ---------------- grading ---------------- */
function parseNum(s) { if (s == null) return NaN; s = String(s).replace(/,/g, "").trim(); if (s === "" || !/^[-+]?(\d+\.?\d*|\.\d+)$/.test(s)) return NaN; return parseFloat(s); }
function close(a, b) { return Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b)); }
function answered(q, a) {
  if (a == null) return false;
  switch (q.kind) {
    case "mc": case "qc": case "rc": case "sel": return Array.isArray(a) && a.length === 1;
    case "ma": case "rcma": return Array.isArray(a) && a.length > 0;
    case "se": return Array.isArray(a) && a.length === 2;
    case "tc": return Array.isArray(a) && a.length === q.blanks.length && a.every(x => x != null);
    case "ne": return !isNaN(parseNum(a));
    case "frac": return a && !isNaN(parseNum(a.n)) && !isNaN(parseNum(a.d)) && parseNum(a.d) !== 0;
  }
  return false;
}
function partial(q, a) {
  if (answered(q, a)) return false;
  if (q.kind === "se") return Array.isArray(a) && a.length > 0;
  if (q.kind === "tc") return Array.isArray(a) && a.some(x => x != null);
  if (q.kind === "frac") return a && ((a.n || "") + (a.d || "")).trim() !== "";
  return false;
}
function correct(q, a) {
  if (!answered(q, a)) return false;
  switch (q.kind) {
    case "ne": { const v = parseNum(a); return (q.accept || [q.val]).some(x => close(v, x)); }
    case "frac": return close(parseNum(a.n) / parseNum(a.d), q.val);
    case "tc": return a.every((x, i) => x === q.ans[i]);
    default: { const s1 = [...a].sort().join(","), s2 = [...q.ans].sort().join(","); return s1 === s2; }
  }
}
function showAns(q, a) {
  if (!answered(q, a) && !partial(q, a)) return "(no answer)";
  switch (q.kind) {
    case "ne": return esc(a) + (q.unit || "");
    case "frac": return esc(a.n || "?") + "/" + esc(a.d || "?");
    case "tc": return a.map((x, i) => x == null ? "?" : q.blanks[i][x]).join(", ");
    case "sel": return "Sentence " + (a[0] + 1);
    default: return [...a].sort().map(i => LET[i]).join(", ");
  }
}

/* ---------------- question renderer ----------------
   mode: "test" (editable), "practice" (editable until checked), "review" (locked, shows correct answers) */
let CTX = null; // { q, get(), set(a), locked, reveal }

function passageHTML(g, q, a, reveal) {
  let k = 0;
  const selectable = q && q.kind === "sel";
  const paras = g.paras.map(p => "<p>" + p.map(s => {
    const idx = k++;
    let cls = "sent";
    if (selectable) {
      cls += CTX.locked ? "" : " selectable";
      const picked = Array.isArray(a) && a[0] === idx;
      if (reveal && q.ans[0] === idx) cls += " right";
      else if (reveal && picked) cls += " wrong";
      else if (picked) cls += " picked";
    }
    return `<span class="${cls}" ${selectable && !CTX.locked ? `onclick="act.sel(${idx})"` : ""}>${s}</span>`;
  }).join(" ") + "</p>").join("");
  return `<div class="passage${g.short ? " short" : ""}">${paras}</div>`;
}

function optList(q, a, multi, reveal) {
  const sel = new Set(Array.isArray(a) ? a : []);
  return `<ul class="opts">` + q.opts.map((o, i) => {
    let cls = "opt" + (sel.has(i) ? " sel" : "");
    if (reveal) { if (q.ans.includes(i)) cls += " right"; else if (sel.has(i)) cls += " wrong"; }
    const click = CTX.locked ? "" : `onclick="act.${multi ? "tog" : "pick"}(${i})"`;
    return `<li class="${cls}" ${click}><span class="mark ${multi ? "sq" : "oval"}"></span><span class="lt">${LET[i]}</span><span>${o}</span></li>`;
  }).join("") + `</ul>`;
}

function tcSentence(q, a) {
  let n = 0;
  const fill = () => { const i = n++; const w = Array.isArray(a) && a[i] != null ? q.blanks[i][a[i]] : ""; return `<span class="blank">${q.blanks.length > 1 ? "(" + ROMAN[i] + ") " : ""}${esc(w) || "&nbsp;"}</span>`; };
  return q.q.replace(/\((i{1,3})\)_____/g, () => fill()).replace(/_____/g, () => fill());
}

function questionHTML(q, a, reveal) {
  return questionHTML0(q, a, reveal).replace('<div class="qtext">', '<div class="qtext"><button class="say" title="Listen to the question" onclick="speakQ()">🔊</button> ');
}
function questionHTML0(q, a, reveal) {
  const g = q.group ? D.groups[q.group] : null;
  let body = "";
  if (q.kind === "qc" || q.kind === "mc" || q.kind === "ma" || q.kind === "ne" || q.kind === "frac") {
    body += g ? `<div class="box-short">${g.html}</div>` : "";
    body += `<div class="qtext">${q.q}</div>`;
    if (q.kind === "qc" || q.kind === "mc") body += optList(q, a, false, reveal);
    else if (q.kind === "ma") body += optList(q, a, true, reveal);
    else if (q.kind === "ne") body += `<p><input class="neinput" id="neIn" ${CTX.locked ? "disabled" : ""} value="${esc(a == null ? "" : a)}" oninput="act.ne(this.value)" autocomplete="off"> ${q.unit || ""}</p>`;
    else body += `<p><span class="frac"><input class="neinput" id="fn" ${CTX.locked ? "disabled" : ""} value="${esc(a && a.n || "")}" oninput="act.frac('n',this.value)"><span class="bar"></span><input class="neinput" id="fd" ${CTX.locked ? "disabled" : ""} value="${esc(a && a.d || "")}" oninput="act.frac('d',this.value)"></span></p>`;
    return `<div class="directions">${directions(q)}</div>` + body;
  }
  if (q.kind === "tc") {
    body = `<div class="qtext">${tcSentence(q, a)}</div><div class="tcwrap">` + q.blanks.map((col, b) =>
      `<div class="tccol">${q.blanks.length > 1 ? `<div class="h">Blank (${ROMAN[b]})</div>` : ""}` + col.map((w, i) => {
        let cls = "tccell" + (Array.isArray(a) && a[b] === i ? " sel" : "") + (reveal && q.ans[b] === i ? " right" : "") + (reveal && Array.isArray(a) && a[b] === i && q.ans[b] !== i ? " wrong" : "");
        return `<div class="${cls}" ${CTX.locked ? "" : `onclick="act.tc(${b},${i})"`}>${esc(w)}</div>`;
      }).join("") + `</div>`).join("") + `</div>`;
    return `<div class="directions">${directions(q)}</div>` + body;
  }
  if (q.kind === "se") {
    return `<div class="directions">${directions(q)}</div><div class="qtext">${q.q}</div>` + optList(q, a, true, reveal);
  }
  // reading comprehension
  const right = `<div class="directions">${directions(q)}</div><div class="qtext">${q.q}</div>` +
    (q.kind === "sel" ? (Array.isArray(a) && a.length ? `<p class="small">Selected: sentence ${a[0] + 1}</p>` : "") : optList(q, a, q.kind === "rcma", reveal));
  if (g.short) return `<div class="box-short">${passageHTML(g, q, a, reveal)}</div>` + right;
  return `<div class="split"><div class="pane">${passageHTML(g, q, a, reveal)}</div><div class="pane">${right}</div></div>`;
}

function feedbackHTML(q, a, withVerdict = true) {
  const ok = correct(q, a);
  const g = q.group ? D.groups[q.group] : null;
  return `<div class="fb">` +
    (withVerdict ? `<div class="verdict ${ok ? "ok" : "no"}">${ok ? "Correct" : answered(q, a) ? "Incorrect" : "Not answered"}</div>` : "") +
    `<div class="ans"><b>Correct answer:</b> ${q.ansText}${q.unit || ""} &nbsp; <span class="small">(your answer: ${showAns(q, a)})</span></div>` +
    `<h4>Solve</h4><div>${q.solve}</div>` +
    `<h4>Explanation and tip</h4><div>${q.expl}</div>` +
    `<h4>বাংলা অর্থ</h4><div class="bn">${q.bn}</div>` +
    (q.om ? `<h4>Meaning of every option</h4>` + q.om.map((col, b) => `<table class="om">${q.om.length > 1 ? `<caption>Blank (${ROMAN[b]})</caption>` : ""}<tr><th>Option</th><th>Pronunciation</th><th>Meaning (easy English)</th><th>বাংলা অর্থ</th></tr>` +
      col.map((r, i) => { const ok = q.kind === "tc" ? q.ans[b] === i : q.ans.includes(i); return `<tr class="${ok ? "okrow" : ""}"><td><b>${esc(r[0])}</b>${ok ? " ✓" : ""}</td><td class="pron"><button class="say" title="Listen" onclick="speak('${esc(r[0])}')">🔊</button> <span class="bn">${esc(r[3])}</span></td><td>${esc(r[1])}</td><td class="bn">${esc(r[2])}</td></tr>`; }).join("") + `</table>`).join("") : "") +
    (g && g.bn ? `<h4>Passage: বাংলা সারসংক্ষেপ</h4><div class="bn">${g.bn}</div>` : "") +
    learnHTML(q) +
    `<p class="small">${KINDNAME[q.kind]} · ${DIFF[q.diff]} · ${q.id}</p></div>`;
}

/* pronunciation: browser text-to-speech (works offline with installed voices) */
function speak(w) {
  try {
    const s = window.speechSynthesis; if (!s) { alert("This browser cannot speak. Try Chrome or Edge."); return; }
    s.cancel(); const u = new SpeechSynthesisUtterance(w); u.lang = "en-US"; u.rate = 0.85;
    const v = s.getVoices().find(x => /^en(-|_)US/i.test(x.lang)); if (v) u.voice = v;
    s.speak(u);
  } catch (e) { alert("Could not play sound: " + e.message); }
}

/* read the question aloud; blanks (_____) are read as "dash" */
function qSpeechText(html) {
  const roman = { i: "one", ii: "two", iii: "three" };
  return html.replace(/<sup>2<\/sup>/g, " squared").replace(/<sup>3<\/sup>/g, " cubed").replace(/<[^>]+>/g, " ")
    .replace(/&lt;/g, " less than ").replace(/&gt;/g, " greater than ").replace(/&amp;/g, " and ")
    .replace(/\((i{1,3})\)\s*_{2,}/g, (m, r) => " dash " + roman[r] + " ").replace(/_{2,}/g, " dash ")
    .replace(/\s+/g, " ").trim();
}
function speakQ() { if (CTX && CTX.q) speak(qSpeechText(CTX.q.q)); }


/* learning layer: topic, key concept, why each option, traps, math words */
function learnHTML(q) {
  let h = "";
  if (q.topic) h += `<p class="topicline">📚 Topic: <b>${esc(q.topic)}</b>${q.sub ? " › " + esc(q.sub) : ""}</p>`;
  if (q.concept) h += `<h4>Key concept</h4><div class="concept">${q.concept}</div>`;
  if (q.why) {
    const isAns = i => (q.kind === "tc" ? false : Array.isArray(q.ans) && q.ans.includes(i));
    h += `<h4>Why each option is right or wrong</h4><table class="om why"><tr><th>Option</th><th>Choice</th><th>Why</th></tr>` +
      q.why.map((w, i) => `<tr class="${isAns(i) ? "okrow" : ""}"><td><b>${LET[i]}</b>${isAns(i) ? " ✓" : ""}</td><td>${q.opts ? q.opts[i] : ""}</td><td>${w}</td></tr>`).join("") + `</table>`;
  }
  if (q.traps) h += `<h4>Common traps</h4><div class="trap">${q.traps}</div>`;
  if (q.words && q.words.length) h += `<h4>Math words in this question</h4><table class="om"><tr><th>Word</th><th>Pronunciation</th><th>Meaning (easy English)</th><th>বাংলা অর্থ</th></tr>` +
    q.words.map(r => `<tr><td><b>${esc(r[0])}</b></td><td class="pron"><button class="say" title="Listen" onclick="speak('${esc(r[0])}')">🔊</button> <span class="bn">${esc(r[3])}</span></td><td>${esc(r[1])}</td><td class="bn">${esc(r[2])}</td></tr>`).join("") + `</table>`;
  return h;
}

/* actions on the current question */
const act = {
  pick(i) { CTX.set([i]); },
  tog(i) { let a = Array.isArray(CTX.get()) ? [...CTX.get()] : []; a = a.includes(i) ? a.filter(x => x !== i) : a.concat(i); CTX.set(a, true); },
  tc(b, i) { const a = Array.isArray(CTX.get()) ? [...CTX.get()] : new Array(CTX.q.blanks.length).fill(null); a[b] = a[b] === i ? null : i; CTX.set(a); },
  sel(k) { CTX.set([k]); },
  ne(v) { CTX.set(v, false, true); },
  frac(p, v) { const a = Object.assign({ n: "", d: "" }, CTX.get() || {}); a[p] = v; CTX.set(a, false, true); },
};

/* ---------------- section builder (adaptive) ---------------- */
function unitsOf(measure) {
  const map = {}, out = [];
  D[measure].forEach(q => {
    if (q.group) { (map[q.group] = map[q.group] || []).push(q); }
    else out.push([q]);
  });
  Object.values(map).forEach(list => out.push(list));
  return out.map(list => {
    const k = list[0].kind;
    let cat;
    if (measure === "quant") cat = k === "qc" ? "qc" : (list[0].group ? "di" : "oth");
    else cat = (k === "tc" || k === "se") ? k : "rc";
    return { ids: list.map(q => q.id), cat, avg: list.reduce((s, q) => s + q.diff, 0) / list.length };
  });
}
function pickUnits(cands, count, target, seen, jitter) {
  const scored = cands.map(u => ({ u, s: (u.ids.every(id => seen.has(id)) ? 6 : u.ids.some(id => seen.has(id)) ? 3 : 0) + Math.abs(u.avg - (target === "mix" ? [1, 2, 2, 3][Math.floor(Math.random() * 4)] : target)) + Math.random() * jitter }));
  scored.sort((x, y) => x.s - y.s);
  const out = []; let left = count;
  for (const { u } of scored) { if (left <= 0) break; if (u.ids.length <= left) { out.push(u); left -= u.ids.length; } }
  return out;
}
function buildSection(measure, n, level, exclude) {
  const seen = new Set(S.seen[measure]);
  const target = level === "hard" ? 2.9 : level === "easy" ? 1.3 : "mix";
  const jitter = level === "medium" ? 0.6 : 0.8;
  const all = unitsOf(measure).filter(u => !u.ids.some(id => exclude.has(id)));
  const cat = c => all.filter(u => u.cat === c);
  let order = [];
  if (measure === "quant") {
    const qcN = n === 12 ? 4 : 5;
    const qcs = pickUnits(cat("qc"), qcN, target, seen, jitter);
    let left = n - qcs.length;
    const useDI = Math.random() < 0.6;
    const pool = cat("oth").concat(useDI ? cat("di") : []);
    let oth = pickUnits(pool, left, target, seen, jitter);
    left -= oth.reduce((s, u) => s + u.ids.length, 0);
    if (left > 0) oth = oth.concat(pickUnits(cat("oth").filter(u => !oth.includes(u)), left, target, seen, 3));
    const di = oth.filter(u => u.cat === "di"), singles = oth.filter(u => u.cat !== "di");
    order = qcs.concat(singles, di);
  } else {
    const tcN = 4, seN = n === 12 ? 3 : 4, rcN = n - tcN - seN;
    // one longer passage first, then fill exactly with short passages / arguments
    const longs = cat("rc").filter(u => u.ids.length >= 3);
    const first = pickUnits(longs, Math.min(4, rcN), target, seen, jitter + 1).slice(0, 1);
    const rest = pickUnits(cat("rc").filter(u => !first.includes(u)), rcN - first.reduce((s, u) => s + u.ids.length, 0), target, seen, jitter);
    const rcs = first.concat(rest);
    const got = rcs.reduce((s, u) => s + u.ids.length, 0);
    const tcs = pickUnits(cat("tc"), tcN, target, seen, jitter);
    const ses = pickUnits(cat("se"), seN + (rcN - got), target, seen, jitter);
    const half = Math.ceil(rcs.length / 2);
    order = tcs.concat(rcs.slice(0, half), ses, rcs.slice(half));
  }
  return order.flatMap(u => u.ids);
}

/* ---------------- timed test ---------------- */
let TIMER = null, hideTime = false;
function startTest(measure) {
  if (S.current && !confirm("A test is already in progress. Discard it and start a new one?")) return;
  const ids = buildSection(measure, 12, "medium", new Set());
  S.current = { measure, sec: 0, started: stamp(), sections: [{ ids, level: "medium", ans: {}, mark: {}, left: TIMES[measure][0], cur: 0 }], view: "q" };
  save(); showTest();
}
function curSec() { return S.current.sections[S.current.sec]; }
function showTest() {
  setExam(true);
  const T = S.current, sec = curSec(), q = BY[sec.ids[sec.cur]];
  CTX = { q, locked: false, get: () => sec.ans[q.id], set: (a, keep, noRender) => { sec.ans[q.id] = a; save(); if (!noRender) showTest(); } };
  const top = `<div class="topbar"><div class="brand">GRE Practice · ${NAME[T.measure]}</div><div class="tbtns">
    <button class="tb ghost" onclick="quitTest()">Quit Test</button>
    <button class="tb ghost" onclick="exitSection()">Exit Section</button>
    <button class="tb ${sec.mark[q.id] ? "on" : ""}" onclick="toggleMark()">${sec.mark[q.id] ? "Unmark" : "Mark"}</button>
    <button class="tb" onclick="openReview()">Review</button>
    ${T.measure === "quant" ? `<button class="tb" onclick="calc.toggle()">Calculator</button>` : ""}
    <button class="tb" onclick="go(-1)" ${sec.cur === 0 ? "disabled" : ""}>Back</button>
    <button class="tb" onclick="go(1)">Next</button></div></div>`;
  const sub = `<div class="subbar"><span>Section ${T.sec + 1} of 2 · ${sec.ids.length} questions</span><span>Question ${sec.cur + 1} of ${sec.ids.length}</span>
    <span><span class="timer ${sec.left < 300 ? "low" : ""} ${hideTime ? "hidden" : ""}" id="tm">${fmt(sec.left)}</span> <button class="linkbtn" onclick="hideTime=!hideTime;showTest()">${hideTime ? "Show Time" : "Hide Time"}</button></span></div>`;
  let main;
  if (T.view === "review") main = reviewHTML();
  else main = questionHTML(q, sec.ans[q.id], false);
  $("#app").innerHTML = top + sub + `<div class="content">${main}</div>`;
  calc.allowXfer(T.view !== "review" && (q.kind === "ne"));
  runTimer();
}
function runTimer() {
  clearInterval(TIMER);
  TIMER = setInterval(() => {
    if (!S.current) return clearInterval(TIMER);
    const sec = curSec(); sec.left -= 1;
    const el = $("#tm"); if (el) { el.textContent = fmt(sec.left); el.classList.toggle("low", sec.left < 300); }
    if (sec.left % 5 === 0) save();
    if (sec.left <= 0) { clearInterval(TIMER); alert("Time is up for this section."); endSection(); }
  }, 1000);
}
function go(d) {
  const T = S.current, sec = curSec();
  if (T.view === "review") { T.view = "q"; }
  else if (d > 0 && sec.cur === sec.ids.length - 1) { T.view = "review"; }
  else sec.cur = Math.min(sec.ids.length - 1, Math.max(0, sec.cur + d));
  save(); showTest(); window.scrollTo(0, 0);
}
function toggleMark() { const sec = curSec(), id = sec.ids[sec.cur]; sec.mark[id] = !sec.mark[id]; save(); showTest(); }
function openReview() { S.current.view = "review"; save(); showTest(); }
function goQ(i) { const sec = curSec(); sec.cur = i; S.current.view = "q"; save(); showTest(); }
function reviewHTML() {
  const sec = curSec();
  const rows = sec.ids.map((id, i) => {
    const q = BY[id], a = sec.ans[id];
    const st = answered(q, a) ? `<span class="tag ok">Answered</span>` : partial(q, a) ? `<span class="tag mk">Incomplete</span>` : `<span class="tag na">Not Answered</span>`;
    return `<tr class="row ${i === sec.cur ? "cur" : ""}" onclick="goQ(${i})"><td>${i + 1}</td><td>${KINDNAME[q.kind]}</td><td>${st}</td><td>${sec.mark[id] ? `<span class="tag mk">Marked</span>` : ""}</td></tr>`;
  }).join("");
  const na = sec.ids.filter(id => !answered(BY[id], sec.ans[id])).length;
  return `<h2>Review: Section ${S.current.sec + 1}</h2><p class="note">Click a question to go to it. ${na ? `<b>${na}</b> question(s) not answered. There is no penalty for guessing, so answer every question.` : "All questions answered."}</p>
    <table class="review"><tr><th>#</th><th>Type</th><th>Status</th><th>Marked</th></tr>${rows}</table>
    <p><button class="btn" onclick="S.current.view='q';save();showTest()">Return to Question</button>
    <button class="btn warn" onclick="if(confirm('End this section? You cannot return to it.'))endSection()">End Section</button></p>`;
}
function exitSection() { if (confirm("Exit this section now? You cannot return to it.")) endSection(); }
function endSection() {
  const T = S.current, sec = curSec();
  clearInterval(TIMER);
  if (T.sec === 0) {
    const right = sec.ids.filter(id => correct(BY[id], sec.ans[id])).length;
    const level = right >= 7 ? "hard" : "easy";
    const ids = buildSection(T.measure, 15, level, new Set(sec.ids));
    T.sections.push({ ids, level, ans: {}, mark: {}, left: TIMES[T.measure][1], cur: 0 });
    T.sec = 1; T.view = "q"; save();
    $("#app").innerHTML = `<div class="topbar"><div class="brand">GRE Practice · ${NAME[T.measure]}</div></div><div class="content center">
      <h2>Section 1 complete</h2><p>Section 2: ${NAME[T.measure]}, 15 questions, ${TIMES[T.measure][1] / 60} minutes.</p>
      <p class="note">On the real test, the difficulty of section 2 depends on how well you did in section 1. Your result is shown after the test.</p>
      <button class="btn" onclick="showTest()">Begin Section 2</button></div>`;
    calc.hide();
    return;
  }
  // finished
  const res = { date: stamp(), measure: T.measure, sections: T.sections.map(s => ({ ids: s.ids, level: s.level, ans: s.ans, right: s.ids.filter(id => correct(BY[id], s.ans[id])).length, n: s.ids.length, timeUsed: TIMES[T.measure][T.sections.indexOf(s)] - s.left })) };
  S.history.unshift(res);
  const seen = new Set(S.seen[T.measure]); T.sections.forEach(s => s.ids.forEach(id => seen.add(id))); S.seen[T.measure] = [...seen];
  S.current = null; save(); calc.hide();
  showResult(0);
}
function quitTest() { if (confirm("Quit this test? Your answers in this test will be lost.")) { S.current = null; save(); clearInterval(TIMER); calc.hide(); home(); } }

/* ---------------- results ---------------- */
function showResult(h) {
  setExam(false);
  const r = S.history[h];
  const tot = r.sections.reduce((s, x) => s + x.right, 0), n = r.sections.reduce((s, x) => s + x.n, 0);
  const lv = r.sections[1].level;
  const rows = r.sections.map((s, si) => s.ids.map((id, i) => {
    const q = BY[id], a = s.ans[id], ok = correct(q, a);
    return `<tr class="row" onclick="reviewItem(${h},${si},${i})"><td>S${si + 1}-${i + 1}</td><td>${KINDNAME[q.kind]}</td><td><span class="tag d${q.diff}">${DIFF[q.diff]}</span></td><td>${showAns(q, a)}</td><td>${ok ? `<span class="tag ok">Correct</span>` : `<span class="tag no">${answered(q, a) ? "Incorrect" : "Blank"}</span>`}</td></tr>`;
  }).join("")).join("");
  $("#app").innerHTML = `<div class="topbar"><div class="brand">Result · ${NAME[r.measure]} · ${r.date}</div><div class="tbtns"><button class="tb" onclick="home()">Home</button></div></div>
   <div class="content"><h2>${tot} / ${n} correct (${Math.round(100 * tot / n)}%)</h2>
   <p>Section 1 (medium): <b>${r.sections[0].right}/${r.sections[0].n}</b> · Section 2 (<b>${lv === "hard" ? "harder" : "easier"}</b> version): <b>${r.sections[1].right}/${r.sections[1].n}</b></p>
   <p class="note">${lv === "hard" ? "You reached the harder second section. For a top score (165+), you need the harder second section and only a few mistakes." : "You got the easier second section, which limits the top possible score. Aim for 7 or more correct in section 1 to reach the harder section."}
   Scaled scores (130 to 170) can only be estimated reliably with the official ETS POWERPREP tests; this page shows raw results.</p>
   <p class="note">Click any row to see the question with Solve, Explanation and বাংলা অর্থ.</p>
   <table class="review"><tr><th>#</th><th>Type</th><th>Level</th><th>Your answer</th><th>Result</th></tr>${rows}</table></div>`;
  window.scrollTo(0, 0);
}
function reviewItem(h, si, i) {
  setExam(false);
  const r = S.history[h], s = r.sections[si], q = BY[s.ids[i]], a = s.ans[q.id];
  CTX = { q, locked: true, get: () => a, set: () => {} };
  const total = s.ids.length;
  $("#app").innerHTML = `<div class="topbar"><div class="brand">Review · Section ${si + 1}, Question ${i + 1} of ${total}</div><div class="tbtns">
    <button class="tb" onclick="showResult(${h})">Result List</button>
    <button class="tb" ${i === 0 ? "disabled" : ""} onclick="reviewItem(${h},${si},${i - 1})">Back</button>
    <button class="tb" ${i === total - 1 ? "disabled" : ""} onclick="reviewItem(${h},${si},${i + 1})">Next</button></div></div>
    <div class="content">${questionHTML(q, a, true)}${feedbackHTML(q, a)}</div>`;
  window.scrollTo(0, 0);
}

/* ---------------- practice mode ---------------- */
let P = { measure: "quant", i: 0, fType: "all", fDiff: "all", fStat: "all", fTopic: "all" };
function practice(m, topic) { P.measure = m; P.i = 0; P.fTopic = topic || "all"; if (topic) P.fType = "all"; showPractice(); }
function pList() {
  return D[P.measure].filter(q => {
    const st = S.practice[q.id];
    if (P.fTopic !== "all" && q.topic !== P.fTopic) return false;
    if (P.fType !== "all" && !(P.fType === "rc" ? ["rc", "rcma", "sel"].includes(q.kind) : P.fType === "ne" ? ["ne", "frac"].includes(q.kind) : P.fType === "mc" ? ["mc", "ma"].includes(q.kind) : q.kind === P.fType)) return false;
    if (P.fDiff !== "all" && String(q.diff) !== P.fDiff) return false;
    if (P.fStat === "new" && st && st.checked) return false;
    if (P.fStat === "wrong" && !(st && st.checked && !st.ok)) return false;
    if (P.fStat === "right" && !(st && st.checked && st.ok)) return false;
    return true;
  });
}
function showPractice() {
  setExam(false);
  const list = pList();
  if (P.i >= list.length) P.i = Math.max(0, list.length - 1);
  const q = list[P.i];
  const st = q ? (S.practice[q.id] = S.practice[q.id] || { a: null, checked: false, ok: false }) : null;
  const types = P.measure === "quant" ? [["all", "All types"], ["qc", "Quantitative Comparison"], ["mc", "Multiple Choice"], ["ne", "Numeric Entry"]]
    : [["all", "All types"], ["tc", "Text Completion"], ["se", "Sentence Equivalence"], ["rc", "Reading Comprehension"]];
  const opt = (arr, v) => arr.map(([k, t]) => `<option value="${k}" ${k === v ? "selected" : ""}>${t}</option>`).join("");
  const nums = list.map((x, j) => { const s = S.practice[x.id]; const c = s && s.checked ? (s.ok ? "ok" : "no") : (s && s.a != null ? "att" : ""); return `<button class="num ${c} ${j === P.i ? "cur" : ""}" onclick="P.i=${j};showPractice()" title="${x.id}">${parseInt(x.id.slice(1))}</button>`; }).join("");
  const done = D[P.measure].filter(x => S.practice[x.id] && S.practice[x.id].checked);
  const ok = done.filter(x => S.practice[x.id].ok).length;
  let main = `<div class="content"><p>No questions match these filters.</p></div>`;
  if (q) {
    CTX = { q, locked: st.checked, get: () => st.a, set: (a, keep, noRender) => { st.a = a; save(); if (!noRender) showPractice(); } };
    main = `<div class="content"><div class="subbar" style="position:static;margin:-22px -20px 16px"><span>${NAME[P.measure]} · Question ${parseInt(q.id.slice(1))} of 100</span><span><span class="tag d${q.diff}">${DIFF[q.diff]}</span> ${KINDNAME[q.kind]}</span></div>
      ${questionHTML(q, st.a, st.checked)}
      <div class="pbtns">
        <button class="btn alt" ${P.i === 0 ? "disabled" : ""} onclick="P.i--;showPractice();scrollTo(0,0)">Previous</button>
        ${st.checked ? `<button class="btn alt" onclick="pReset()">Try Again</button>` : `<button class="btn" onclick="pCheck()">Check Answer</button>`}
        <button class="btn alt" ${P.i >= list.length - 1 ? "disabled" : ""} onclick="P.i++;showPractice();scrollTo(0,0)">Next</button>
        ${P.measure === "quant" ? `<button class="btn alt" onclick="calc.toggle()">Calculator</button>` : ""}
      </div>${st.checked ? feedbackHTML(q, st.a) : ""}</div>`;
  }
  $("#app").innerHTML = `<div class="topbar"><div class="brand">Practice · ${NAME[P.measure]}</div><div class="tbtns"><button class="tb" onclick="calc.hide();home()">Home</button></div></div>
   <div class="plain"><div class="side">
     <div class="stat"><b>${done.length}</b>/100 checked · <b>${ok}</b> correct</div>
     <div class="barwrap"><div style="width:${done.length}%"></div></div>
     <label class="small">Topic</label><select onchange="P.fTopic=this.value;P.i=0;showPractice()">${opt([["all", "All topics"]].concat([...new Set(D[P.measure].map(x => x.topic))].map(x => [x, x])), P.fTopic)}</select>
     <label class="small">Type</label><select onchange="P.fType=this.value;P.i=0;showPractice()">${opt(types, P.fType)}</select>
     <label class="small">Level</label><select onchange="P.fDiff=this.value;P.i=0;showPractice()">${opt([["all", "All levels"], ["1", "Easy"], ["2", "Medium"], ["3", "Hard"]], P.fDiff)}</select>
     <label class="small">Status</label><select onchange="P.fStat=this.value;P.i=0;showPractice()">${opt([["all", "All"], ["new", "Not checked yet"], ["wrong", "Wrong answers"], ["right", "Correct answers"]], P.fStat)}</select>
     <div class="nums">${nums}</div>
     <p class="small">Green = correct, red = wrong, gray = answered but not checked.</p>
   </div><div class="main">${main}</div></div>`;
  calc.allowXfer(q && q.kind === "ne" && !st.checked);
}
function pCheck() {
  const q = pList()[P.i], st = S.practice[q.id];
  if (!answered(q, st.a) && !confirm(q.kind === "se" ? "Sentence Equivalence needs exactly two choices. Check anyway?" : "You have not answered. Show the solution anyway?")) return;
  st.checked = true; st.ok = correct(q, st.a); st.when = stamp(); save(); showPractice();
}
function pReset() { const q = pList()[P.i]; S.practice[q.id] = { a: null, checked: false, ok: false }; save(); showPractice(); }

/* ---------------- analytical writing ---------------- */
let AW = { i: 0, timer: null };
function awa(i) {
  setExam(true);
  AW.i = i; const p = AWA[i]; const st = S.awa[i] = S.awa[i] || { text: "", left: 30 * 60, guide: false };
  clearInterval(AW.timer);
  const wc = t => (t.trim().match(/\S+/g) || []).length;
  $("#app").innerHTML = `<div class="topbar"><div class="brand">Analytical Writing · Issue ${i + 1} of ${AWA.length}</div><div class="tbtns">
     <button class="tb" onclick="clearInterval(AW.timer);home()">Home</button>
     <button class="tb" ${i === 0 ? "disabled" : ""} onclick="awa(${i - 1})">Back</button>
     <button class="tb" ${i === AWA.length - 1 ? "disabled" : ""} onclick="awa(${i + 1})">Next</button></div></div>
   <div class="subbar"><span>Analyze an Issue · 30 minutes</span><span>Words: <b id="wc">${wc(st.text)}</b></span>
     <span><span class="timer" id="atm">${fmt(st.left)}</span> <button class="linkbtn" id="atb" onclick="awaTimer()">Start timer</button> <button class="linkbtn" onclick="S.awa[${i}].left=1800;save();awa(${i})">Reset timer</button></span></div>
   <div class="content"><div class="box-short"><p class="qtext"><b>${p.prompt}</b></p><p>${p.task}</p></div>
   <textarea class="essay" id="essay" spellcheck="false" placeholder="Write your response here. It is saved automatically. (The real test has no spell-check.)"></textarea>
   <div class="pbtns"><button class="btn alt" onclick="S.awa[${i}].guide=!S.awa[${i}].guide;save();awa(${i})">${st.guide ? "Hide" : "Show"} guidance</button></div>
   ${st.guide ? `<div class="fb"><h4>How to score high</h4><div>${window.GRE_AWA_TIPS}</div><h4>One strong approach for this prompt</h4><div>${p.guide}</div><h4>বাংলা অর্থ</h4><div class="bn">${p.bn}</div></div>` : ""}</div>`;
  const ta = $("#essay"); ta.value = st.text;
  ta.addEventListener("input", () => { st.text = ta.value; $("#wc").textContent = wc(ta.value); save(); });
}
function awaTimer() {
  const st = S.awa[AW.i];
  if (AW.timer) { clearInterval(AW.timer); AW.timer = null; $("#atb").textContent = "Start timer"; return; }
  $("#atb").textContent = "Pause timer";
  AW.timer = setInterval(() => { st.left -= 1; $("#atm").textContent = fmt(st.left); if (st.left % 5 === 0) save(); if (st.left <= 0) { clearInterval(AW.timer); AW.timer = null; save(); alert("Time is up."); } }, 1000);
}

/* ---------------- home ---------------- */
function home() {
  setExam(false);
  clearInterval(TIMER); CTX = null;
  const card = m => {
    const done = D[m].filter(x => S.practice[x.id] && S.practice[x.id].checked);
    const ok = done.filter(x => S.practice[x.id].ok).length;
    const tests = S.history.filter(h => h.measure === m);
    const seen = S.seen[m].length;
    return `<div class="card"><h2>${NAME[m]}</h2>
      <div class="stat">100 questions · section 1: 12 questions / ${TIMES[m][0] / 60} min · section 2: 15 questions / ${TIMES[m][1] / 60} min</div>
      <div class="stat">Practice: <b>${done.length}</b>/100 checked, <b>${ok}</b> correct</div><div class="barwrap"><div style="width:${done.length}%"></div></div>
      <div class="stat">Timed tests taken: <b>${tests.length}</b> · questions seen in tests: ${seen}/100</div>
      <button class="btn" onclick="startTest('${m}')">Start Timed Test</button>
      <button class="btn alt" onclick="practice('${m}')">Practice All 100</button></div>`;
  };
  const resume = S.current ? `<div class="card" style="border-color:#c9a227;background:#fffaf0"><b>Test in progress:</b> ${NAME[S.current.measure]}, section ${S.current.sec + 1}, started ${S.current.started}.
      <button class="btn" onclick="showTest()">Resume</button> <button class="btn alt" onclick="quitTest()">Discard</button></div>` : "";
  const hist = S.history.length ? `<table class="hist"><tr><th>Date</th><th>Measure</th><th>Section 1</th><th>Section 2</th><th>Total</th><th></th></tr>` +
    S.history.map((h, k) => { const t = h.sections.reduce((s, x) => s + x.right, 0), n = h.sections.reduce((s, x) => s + x.n, 0);
      return `<tr><td>${h.date}</td><td>${NAME[h.measure]}</td><td>${h.sections[0].right}/${h.sections[0].n}</td><td>${h.sections[1].right}/${h.sections[1].n} (${h.sections[1].level === "hard" ? "harder" : "easier"})</td><td><b>${t}/${n}</b></td><td><button class="btn alt" onclick="showResult(${k})">Review</button></td></tr>`; }).join("") + `</table>`
    : `<p class="note">No timed tests yet.</p>`;
  const awaDone = Object.values(S.awa).filter(x => x && x.text && x.text.trim()).length;
  $("#app").innerHTML = `<div class="topbar"><div class="brand">GRE General Test Practice</div><div class="tbtns"><button class="tb ghost" onclick="checkUpdate(true)">Check for updates</button><button class="tb ghost" onclick="exportData()">Save backup</button><label class="tb ghost" style="cursor:pointer">Load backup<input type="file" accept=".json" class="hidden" onchange="importData(this)"></label></div></div>
   <div class="home"><h1>GRE General Test Practice</h1><div id="updBox"></div>
   <p class="note">Current test format (since September 2023): Analytical Writing (1 Issue task, 30 min), Verbal Reasoning (12 + 15 questions), Quantitative Reasoning (12 + 15 questions). Section 2 is harder or easier depending on section 1. Questions here are original practice questions written in the GRE style; each one has a Solve, an Explanation and a বাংলা অর্থ. Your answers are saved automatically in this browser.</p>
   ${resume}<div class="cards">${card("verbal")}${card("quant")}
   <div class="card"><h2>Analytical Writing</h2><div class="stat">${AWA.length} Issue prompts · 30 min each · essays saved</div><div class="stat">Drafts written: <b>${awaDone}</b>/${AWA.length}</div>
   ${AWA.map((p, i) => `<button class="btn alt" onclick="awa(${i})">Issue ${i + 1}</button>`).join("")}</div></div>
   <h3>Practice by topic</h3><p class="note">Practice one topic at a time. The bar shows how many you have checked; green is your accuracy.</p>
   <div class="topics">${["verbal", "quant"].map(m => `<div class="card"><h2>${NAME[m]}</h2>${[...new Set(D[m].map(x => x.topic))].map(tp => { const its = D[m].filter(x => x.topic === tp), dn = its.filter(x => S.practice[x.id] && S.practice[x.id].checked), ok = dn.filter(x => S.practice[x.id].ok).length;
     return `<button class="topicbtn" onclick="practice('${m}','${tp}')"><span><b>${tp}</b> <span class="small">${its.length} questions</span></span><span class="small">${dn.length ? `${ok}/${dn.length} correct` : "not started"}</span><span class="tbar"><span style="width:${100 * dn.length / its.length}%"></span></span></button>`; }).join("")}</div>`).join("")}</div>
   <h3>Test history</h3>${hist}
   <p class="note" style="margin-top:24px">Tip: use <b>Save backup</b> now and then. Progress lives in this browser only; clearing browser data deletes it. <button class="linkbtn" onclick="resetAll()">Reset all progress</button></p>${coffeeFooter()}</div>`;
}
function exportData() {
  const d = new Date(), p = n => String(n).padStart(2, "0");
  const name = `gre_progress_${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}.json`;
  const url = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: "application/json" }));
  const a = document.createElement("a"); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function importData(inp) {
  const f = inp.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => { try { const x = JSON.parse(r.result); if (!x.practice || !x.history) throw new Error("not a progress file"); if (confirm("Replace current progress with this backup?")) { S = Object.assign(blank(), x); save(); home(); } } catch (e) { alert("Could not load: " + e.message); } };
  r.readAsText(f);
}
function resetAll() { if (confirm("Delete ALL saved answers, tests and essays? Save a backup first if unsure.") && confirm("Are you sure?")) { S = blank(); save(); home(); } }

/* ---------------- calculator ---------------- */
const calc = (() => {
  const el = $("#calc");
  let expr = "", mem = 0, justEval = false, xfer = false;
  el.innerHTML = `<div class="ch" id="calch"><span>Calculator</span><span style="cursor:pointer" onclick="calc.hide()">✕</span></div>
   <div class="disp"><span class="mem" id="cmem"></span><span id="cd">0</span></div>
   <div class="keys">${["MR", "MC", "M+", "C", "7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ".", "±", "+", "(", ")", "√", "="].map(k => `<button class="${/[0-9.]/.test(k) ? "" : "op"}" data-k="${k}">${k}</button>`).join("")}</div>
   <button class="xfer" id="cx">Transfer Display</button>`;
  const disp = () => { $("#cd").textContent = expr || "0"; $("#cmem").textContent = mem ? "M" : ""; };
  const lastNum = () => { const m = expr.match(/(-?\d*\.?\d+(e[-+]?\d+)?)$/); return m ? m[1] : null; };
  const evalE = () => { const s = expr.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-"); if (!/^[-+*/().\d\se]*$/.test(s)) return NaN; try { return Function("return (" + s + ")")(); } catch (e) { return NaN; } };
  const tidy = v => isFinite(v) ? String(parseFloat(v.toPrecision(10))) : "Error";
  el.querySelector(".keys").addEventListener("click", e => {
    const k = e.target.dataset.k; if (!k) return;
    if (/[0-9.]/.test(k)) { if (justEval) expr = ""; expr += k; justEval = false; }
    else if ("+−×÷".includes(k)) { expr += k; justEval = false; }
    else if (k === "(" || k === ")") { if (justEval && k === "(") expr = ""; expr += k; justEval = false; }
    else if (k === "C") { expr = ""; }
    else if (k === "=") { expr = tidy(evalE()); justEval = true; }
    else if (k === "√") { const v = evalE(); expr = tidy(Math.sqrt(v)); justEval = true; }
    else if (k === "±") { const n = lastNum(); if (n != null) expr = expr.slice(0, expr.length - n.length) + (n.startsWith("-") ? n.slice(1) : "-" + n); }
    else if (k === "MR") { if (justEval) expr = ""; expr += tidy(mem); }
    else if (k === "MC") { mem = 0; }
    else if (k === "M+") { const v = evalE(); if (isFinite(v)) mem += v; }
    disp();
  });
  $("#cx").addEventListener("click", () => { if (!xfer || !CTX) return; const v = tidy(evalE()); if (v === "Error") return; CTX.set(v); });
  // drag
  let dx = 0, dy = 0, drag = false;
  $("#calch").addEventListener("mousedown", e => { drag = true; dx = e.clientX - el.offsetLeft; dy = e.clientY - el.offsetTop; });
  document.addEventListener("mousemove", e => { if (drag) { el.style.left = (e.clientX - dx) + "px"; el.style.top = (e.clientY - dy) + "px"; el.style.right = "auto"; } });
  document.addEventListener("mouseup", () => (drag = false));
  disp();
  return {
    toggle() { el.classList.toggle("hidden"); },
    hide() { el.classList.add("hidden"); },
    allowXfer(b) { xfer = !!b; $("#cx").disabled = !xfer; $("#cx").style.opacity = xfer ? 1 : .4; },
  };
})();

/* ---------- support (buy me a coffee via Airtm) ---------- */
const SUPPORT = { url: "https://app.airtm.com/send-or-request/send", to: "debapriyoguha@gmail.com" };
function coffeeFooter() {
  return `<div class="coffee-foot"><button class="coffee-btn" onclick="openCoffee()">☕ Buy me a coffee</button>
    <div class="small">Found this app useful? A small coffee keeps it growing.</div></div>`;
}
function openCoffee() {
  closeCoffee();
  const m = document.createElement("div");
  m.id = "coffeeModal"; m.className = "modal-bg";
  m.onclick = e => { if (e.target === m) closeCoffee(); };
  m.innerHTML = `<div class="modal" role="dialog" aria-label="Buy me a coffee">
    <button class="modal-x" onclick="closeCoffee()" title="Close">✕</button>
    <h2>☕ Buy me a coffee</h2>
    <p>If this app helped your preparation, you can send any amount in one of two ways.</p><h3 class="opt1">From anywhere: Airtm</h3>
    <ol>
      <li>Open Airtm Send: <a class="btn" href="${SUPPORT.url}" target="_blank" rel="noopener">Open Airtm ↗</a></li>
      <li>Send to this email:<div class="copyrow"><code id="coffeeTo">${SUPPORT.to}</code> <button class="btn alt" onclick="copyCoffee(this)">Copy</button></div></li>
      <li>Choose any amount and confirm.</li>
    </ol><h3 class="opt2">From Bangladesh: Bangla QR</h3><p class="small">Scan with bKash, any bank app, Nagad, Rocket or any other app that supports Bangla QR, then choose Send Money.</p><img class="qrimg" src="assets/bangla-qr.png" alt="Bangla QR code for bKash Send Money"><p class="small verify">To check: the receiver is <b>Deba Priyo Guha</b> (bKash <b>01820886459</b>). Please make sure these match before you send.</p>
    <p class="small">Thank you for your support!</p></div>`;
  document.body.appendChild(m);
}
function closeCoffee() { const m = document.getElementById("coffeeModal"); if (m) m.remove(); }
function copyCoffee(b) {
  const done = () => { b.textContent = "Copied ✓"; setTimeout(() => (b.textContent = "Copy"), 1500); };
  try {
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(SUPPORT.to).then(done, fallback); }
    else fallback();
  } catch (e) { fallback(); }
  function fallback() {
    const t = document.createElement("textarea"); t.value = SUPPORT.to; document.body.appendChild(t); t.select();
    try { document.execCommand("copy"); done(); } catch (e) { alert("Copy this email: " + SUPPORT.to); }
    t.remove();
  }
}
document.addEventListener("keydown", e => { if (e.key === "Escape") closeCoffee(); });


/* ---------- update checker ---------- */
const APP_VERSION = "2026.12.20.3";
const REPO = "gre";
const ONLINE_URL = "https://debapriyoguha.github.io/gre/general/";
const ZIP_URL = "https://github.com/DebaPriyoGuha/gre/releases/latest/download/general-gre-practice.zip";
function isOnlineCopy() { return location.protocol === "https:" && location.hostname.endsWith("github.io"); }
async function checkUpdate(manual) {
  const box = document.getElementById("updBox");
  if (isOnlineCopy()) { if (manual && box) box.innerHTML = `<div class="upd ok">You are using the online version, which is always the latest (version ${APP_VERSION}).</div>`; return; }
  if (manual && box) box.innerHTML = `<div class="upd">Checking for updates…</div>`;
  try {
    const r = await fetch(ONLINE_URL + "version.json?t=" + Date.now(), { cache: "no-store" });
    const v = await r.json();
    if (!box) return;
    if (v.version > APP_VERSION) box.innerHTML = `<div class="upd new"><b>A new version is available</b> (${v.version}; you have ${APP_VERSION}). ${v.notes || ""}<br>
       <a class="btn" href="${ZIP_URL}">⬇ Download latest (ZIP)</a> <a class="btn alt" href="${ONLINE_URL}" target="_blank" rel="noopener">Open online version</a>
       <div class="small">Before replacing your folder, click <b>Save backup</b>. Open the new copy in the same browser, and use <b>Load backup</b> if your progress does not appear.</div></div>`;
    else if (manual) box.innerHTML = `<div class="upd ok">You have the latest version (${APP_VERSION}).</div>`;
  } catch (e) { if (manual && box) box.innerHTML = `<div class="upd">Could not check for updates (no internet?). You can always download the latest version: <a href="${ZIP_URL}">ZIP</a>.</div>`; }
}

window.addEventListener("beforeunload", save);
home();
setTimeout(() => checkUpdate(false), 800);
