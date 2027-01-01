/* Physics GRE Practice: local app. Progress is saved in this browser (localStorage). */
"use strict";
function setExam(on) { try { document.body.classList.toggle("exam", !!on); } catch (e) {} }
const D = window.PGRE;
const KEY = "pgre_practice_app_v1";
const BY = {}; D.items.forEach(q => (BY[q.id] = q));
const TOP = {}; D.topics.forEach(t => (TOP[t.id] = t));
const LET = "ABCDE";
const DIFF = { 1: "Easy", 2: "Medium", 3: "Hard" };
const FULL_N = 70, FULL_MIN = 120, QUIZ_N = 20;

function blank() { return { practice: {}, history: [], current: null, seen: [] }; }
let S;
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = blank(); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { alert("Could not save progress: " + e.message); } }

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = t => { t = Math.max(0, Math.round(t)); const h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s = t % 60; return (h ? h + ":" : "") + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0"); };
function stamp(d) { d = d || new Date(); const p = n => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; }
const correct = (q, a) => Array.isArray(a) && a.length === 1 && a[0] === q.ans;
const answered = a => Array.isArray(a) && a.length === 1;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- pronunciation (browser text-to-speech, offline voices) ---------- */
function speak(w) {
  try {
    const s = window.speechSynthesis; if (!s) { alert("This browser cannot speak. Try Chrome or Edge."); return; }
    s.cancel(); const u = new SpeechSynthesisUtterance(w); u.lang = "en-US"; u.rate = 0.85;
    const v = s.getVoices().find(x => /^en(-|_)US/i.test(x.lang)); if (v) u.voice = v; s.speak(u);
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
const isWords = o => /[A-Za-z]{3,}/.test(o) && !/[=√∂∫∮×÷^]|<su[bp]>/.test(o);
function speakOpt(i) { if (CTX && CTX.q) speak(qSpeechText(CTX.q.opts[i])); }

/* ---------- question + feedback ---------- */
let CTX = null;
function questionHTML(q, a, reveal) {
  const sel = answered(a) ? a[0] : -1;
  return `<div class="directions">Select the best answer. (${esc(TOP[q.topic].name)})</div><div class="qtext"><button class="say" title="Listen to the question" onclick="speakQ()">🔊</button> ${q.q}</div><ul class="opts">` +
    q.opts.map((o, i) => {
      let cls = "opt" + (sel === i ? " sel" : "");
      if (reveal) { if (q.ans === i) cls += " right"; else if (sel === i) cls += " wrong"; }
      return `<li class="${cls}" ${CTX.locked ? "" : `onclick="CTX.set([${i}])"`}><span class="mark oval"></span><span class="lt">${LET[i]}</span><span>${o}</span>${isWords(o) ? ` <button class="say" title="Listen" onclick="event.stopPropagation();speakOpt(${i})">🔊</button>` : ""}</li>`;
    }).join("") + `</ul>`;
}
function feedbackHTML(q, a) {
  const ok = correct(q, a);
  return `<div class="fb"><div class="verdict ${ok ? "ok" : "no"}">${ok ? "Correct" : answered(a) ? "Incorrect" : "Not answered"}</div>
   <div class="ans"><b>Correct answer:</b> (${LET[q.ans]}) ${q.opts[q.ans]} &nbsp;<span class="small">(your answer: ${answered(a) ? LET[a[0]] : "none"})</span></div>
   <h4>Solve</h4><div>${q.solve}</div><h4>Explanation and tip</h4><div>${q.expl}</div>
   <h4>বাংলা অর্থ</h4><div class="bn">${q.bn}</div>
   <p class="small">${esc(TOP[q.topic].name)} · ${DIFF[q.diff]} · ${q.id}</p></div>`;
}

/* ---------- test builder ---------- */
function pick(pool, n) {
  const seen = new Set(S.seen);
  const want = [1, 2, 2, 3];
  return pool.map(q => ({ q, s: (seen.has(q.id) ? 5 : 0) + Math.abs(q.diff - want[Math.floor(Math.random() * 4)]) + Math.random() }))
    .sort((x, y) => x.s - y.s).slice(0, n).map(x => x.q.id);
}
function buildFull() {
  const ids = [];
  let left = FULL_N;
  const tops = D.topics.filter(t => D.items.some(q => q.topic === t.id));
  const wsum = tops.reduce((s, t) => s + t.weight, 0);
  tops.forEach((t, k) => {
    const pool = D.items.filter(q => q.topic === t.id);
    const n = k === tops.length - 1 ? left : Math.min(pool.length, Math.round(FULL_N * t.weight / wsum));
    ids.push(...pick(pool, Math.min(n, pool.length))); left = FULL_N - ids.length;
  });
  return shuffle(ids);
}
let TIMER = null, hideTime = false;
function startTest(kind, topic) {
  if (S.current && !confirm("A test is already in progress. Discard it and start a new one?")) return;
  let ids, secs, title;
  if (kind === "form") { ids = D.forms[topic].slice(); secs = FULL_MIN * 60; title = "Model Test " + (topic + 1); }
  else if (kind === "full") { ids = buildFull(); secs = FULL_MIN * 60; title = "Random Practice Test"; }
  else { const pool = D.items.filter(q => q.topic === topic); ids = shuffle(pick(pool, Math.min(QUIZ_N, pool.length))); secs = Math.round(ids.length * 120 * 60 / 70); title = "Topic Quiz: " + TOP[topic].name; }
  S.current = { title, ids, ans: {}, mark: {}, left: secs, total: secs, cur: 0, view: "q", started: stamp() };
  save(); showTest();
}
function showTest() {
  setExam(true);
  const T = S.current, q = BY[T.ids[T.cur]];
  CTX = { q, locked: false, set: a => { T.ans[q.id] = a; save(); showTest(); } };
  const main = T.view === "review" ? reviewHTML() : questionHTML(q, T.ans[q.id], false);
  $("#app").innerHTML = `<div class="topbar"><div class="brand">${esc(T.title)}</div><div class="tbtns">
    <button class="tb ghost" onclick="quitTest()">Quit Test</button>
    <button class="tb ${T.mark[q.id] ? "on" : ""}" onclick="S.current.mark['${q.id}']=!S.current.mark['${q.id}'];save();showTest()">${T.mark[q.id] ? "Unmark" : "Mark"}</button>
    <button class="tb" onclick="S.current.view='review';save();showTest()">Review</button>
    <button class="tb" onclick="go(-1)" ${T.cur === 0 && T.view === "q" ? "disabled" : ""}>Back</button>
    <button class="tb" onclick="go(1)">Next</button></div></div>
   <div class="subbar"><span>${T.ids.length} questions · no calculator</span><span>Question ${T.cur + 1} of ${T.ids.length}</span>
   <span><span class="timer ${T.left < 600 ? "low" : ""} ${hideTime ? "hidden" : ""}" id="tm">${fmt(T.left)}</span> <button class="linkbtn" onclick="hideTime=!hideTime;showTest()">${hideTime ? "Show Time" : "Hide Time"}</button></span></div>
   <div class="content">${main}</div>`;
  clearInterval(TIMER);
  TIMER = setInterval(() => {
    if (!S.current) return clearInterval(TIMER);
    S.current.left -= 1; const el = $("#tm"); if (el) el.textContent = fmt(S.current.left);
    if (S.current.left % 5 === 0) save();
    if (S.current.left <= 0) { clearInterval(TIMER); alert("Time is up."); finish(); }
  }, 1000);
}
function go(d) {
  const T = S.current;
  if (T.view === "review") T.view = "q";
  else if (d > 0 && T.cur === T.ids.length - 1) T.view = "review";
  else T.cur = Math.max(0, Math.min(T.ids.length - 1, T.cur + d));
  save(); showTest(); scrollTo(0, 0);
}
function reviewHTML() {
  const T = S.current;
  const na = T.ids.filter(id => !answered(T.ans[id])).length;
  return `<h2>Review</h2><p class="note">Click a question to go to it. ${na ? `<b>${na}</b> not answered. There is no penalty for wrong answers, so answer every question.` : "All questions answered."}</p>
   <table class="review"><tr><th>#</th><th>Topic</th><th>Status</th><th>Marked</th></tr>` +
    T.ids.map((id, i) => `<tr class="row ${i === T.cur ? "cur" : ""}" onclick="S.current.cur=${i};S.current.view='q';save();showTest()"><td>${i + 1}</td><td>${esc(TOP[BY[id].topic].name)}</td><td>${answered(T.ans[id]) ? `<span class="tag ok">Answered</span>` : `<span class="tag na">Not Answered</span>`}</td><td>${T.mark[id] ? `<span class="tag mk">Marked</span>` : ""}</td></tr>`).join("") +
    `</table><p><button class="btn" onclick="S.current.view='q';save();showTest()">Return to Question</button> <button class="btn warn" onclick="if(confirm('Submit the test now?'))finish()">Submit Test</button></p>`;
}
function finish() {
  const T = S.current; clearInterval(TIMER);
  const right = T.ids.filter(id => correct(BY[id], T.ans[id])).length;
  S.history.unshift({ date: stamp(), title: T.title, ids: T.ids, ans: T.ans, right, n: T.ids.length, used: T.total - T.left });
  S.seen = [...new Set(S.seen.concat(T.ids))];
  S.current = null; save(); showResult(0);
}
function quitTest() { if (confirm("Quit this test? Answers in this test will be lost.")) { S.current = null; save(); clearInterval(TIMER); home(); } }

function showResult(h) {
  setExam(false);
  const r = S.history[h];
  const byT = {};
  r.ids.forEach(id => { const t = BY[id].topic; byT[t] = byT[t] || [0, 0]; byT[t][1]++; if (correct(BY[id], r.ans[id])) byT[t][0]++; });
  $("#app").innerHTML = `<div class="topbar"><div class="brand">Result · ${esc(r.title)} · ${r.date}</div><div class="tbtns"><button class="tb" onclick="home()">Home</button></div></div>
   <div class="content"><h2>${r.right} / ${r.n} correct (${Math.round(100 * r.right / r.n)}%) · time used ${fmt(r.used)}</h2>
   <table class="hist"><tr><th>Topic</th><th>Correct</th></tr>${Object.entries(byT).map(([t, [a, b]]) => `<tr><td>${esc(TOP[t].name)}</td><td>${a}/${b}</td></tr>`).join("")}</table>
   <p class="note">The real test has no penalty for wrong answers. ETS now reports Physics as a percent-correct score (0 to 100); use the official ETS practice book to compare. Click a row below to see Solve, Explanation and বাংলা অর্থ.</p>
   <table class="review"><tr><th>#</th><th>Topic</th><th>Level</th><th>Your answer</th><th>Result</th></tr>` +
    r.ids.map((id, i) => { const q = BY[id], a = r.ans[id], ok = correct(q, a);
      return `<tr class="row" onclick="reviewItem(${h},${i})"><td>${i + 1}</td><td>${esc(TOP[q.topic].name)}</td><td><span class="tag d${q.diff}">${DIFF[q.diff]}</span></td><td>${answered(a) ? LET[a[0]] : "-"}</td><td>${ok ? `<span class="tag ok">Correct</span>` : `<span class="tag no">${answered(a) ? "Incorrect" : "Blank"}</span>`}</td></tr>`; }).join("") + `</table></div>`;
  scrollTo(0, 0);
}
function reviewItem(h, i) {
  setExam(false);
  const r = S.history[h], q = BY[r.ids[i]], a = r.ans[q.id];
  CTX = { q, locked: true, set() {} };
  $("#app").innerHTML = `<div class="topbar"><div class="brand">Review · Question ${i + 1} of ${r.n}</div><div class="tbtns">
   <button class="tb" onclick="showResult(${h})">Result List</button><button class="tb" ${i === 0 ? "disabled" : ""} onclick="reviewItem(${h},${i - 1})">Back</button><button class="tb" ${i === r.n - 1 ? "disabled" : ""} onclick="reviewItem(${h},${i + 1})">Next</button></div></div>
   <div class="content">${questionHTML(q, a, true)}${feedbackHTML(q, a)}</div>`;
  scrollTo(0, 0);
}

/* ---------- practice ---------- */
let P = { topic: "all", diff: "all", stat: "all", i: 0 };
function pList() {
  return D.items.filter(q => {
    const st = S.practice[q.id];
    if (P.topic !== "all" && q.topic !== P.topic) return false;
    if (P.diff !== "all" && String(q.diff) !== P.diff) return false;
    if (P.stat === "new" && st && st.checked) return false;
    if (P.stat === "wrong" && !(st && st.checked && !st.ok)) return false;
    if (P.stat === "right" && !(st && st.checked && st.ok)) return false;
    return true;
  });
}
function practice(t) { P.topic = t || "all"; P.i = 0; showPractice(); }
function showPractice() {
  setExam(false);
  const list = pList(); if (P.i >= list.length) P.i = Math.max(0, list.length - 1);
  const q = list[P.i];
  const st = q ? (S.practice[q.id] = S.practice[q.id] || { a: null, checked: false, ok: false }) : null;
  const opt = (arr, v) => arr.map(([k, t]) => `<option value="${k}" ${k === v ? "selected" : ""}>${esc(t)}</option>`).join("");
  const nums = list.map((x, j) => { const s = S.practice[x.id]; const c = s && s.checked ? (s.ok ? "ok" : "no") : (s && s.a ? "att" : ""); return `<button class="num ${c} ${j === P.i ? "cur" : ""}" title="${x.id}" onclick="P.i=${j};showPractice()">${j + 1}</button>`; }).join("");
  const done = D.items.filter(x => S.practice[x.id] && S.practice[x.id].checked), ok = done.filter(x => S.practice[x.id].ok).length;
  let main = `<div class="content"><p>No questions match these filters.</p></div>`;
  if (q) {
    CTX = { q, locked: st.checked, set: a => { st.a = a; save(); showPractice(); } };
    main = `<div class="content"><div class="subbar" style="position:static;margin:-22px -20px 16px"><span>${esc(TOP[q.topic].name)} · ${P.i + 1} of ${list.length}</span><span><span class="tag d${q.diff}">${DIFF[q.diff]}</span> ${q.id}</span></div>
     ${questionHTML(q, st.a, st.checked)}
     <div class="pbtns"><button class="btn alt" ${P.i === 0 ? "disabled" : ""} onclick="P.i--;showPractice();scrollTo(0,0)">Previous</button>
     ${st.checked ? `<button class="btn alt" onclick="S.practice['${q.id}']={a:null,checked:false,ok:false};save();showPractice()">Try Again</button>` : `<button class="btn" onclick="pCheck()">Check Answer</button>`}
     <button class="btn alt" ${P.i >= list.length - 1 ? "disabled" : ""} onclick="P.i++;showPractice();scrollTo(0,0)">Next</button></div>
     ${st.checked ? feedbackHTML(q, st.a) : ""}</div>`;
  }
  $("#app").innerHTML = `<div class="topbar"><div class="brand">Practice · Physics GRE</div><div class="tbtns"><button class="tb" onclick="home()">Home</button></div></div>
   <div class="plain"><div class="side"><div class="stat"><b>${done.length}</b>/${D.items.length} checked · <b>${ok}</b> correct</div>
   <div class="barwrap"><div style="width:${100 * done.length / D.items.length}%"></div></div>
   <label class="small">Topic</label><select onchange="P.topic=this.value;P.i=0;showPractice()">${opt([["all", "All topics"]].concat(D.topics.map(t => [t.id, t.name])), P.topic)}</select>
   <label class="small">Level</label><select onchange="P.diff=this.value;P.i=0;showPractice()">${opt([["all", "All levels"], ["1", "Easy"], ["2", "Medium"], ["3", "Hard"]], P.diff)}</select>
   <label class="small">Status</label><select onchange="P.stat=this.value;P.i=0;showPractice()">${opt([["all", "All"], ["new", "Not checked yet"], ["wrong", "Wrong answers"], ["right", "Correct answers"]], P.stat)}</select>
   <div class="nums">${nums}</div><p class="small">Green = correct, red = wrong, gray = answered but not checked.</p></div>
   <div class="main">${main}</div></div>`;
}
function pCheck() {
  const q = pList()[P.i], st = S.practice[q.id];
  if (!answered(st.a) && !confirm("You have not answered. Show the solution anyway?")) return;
  st.checked = true; st.ok = correct(q, st.a); save(); showPractice();
}

/* ---------- home ---------- */
function home() {
  setExam(false);
  clearInterval(TIMER); CTX = null;
  const cards = D.topics.map(t => {
    const items = D.items.filter(q => q.topic === t.id);
    const done = items.filter(q => S.practice[q.id] && S.practice[q.id].checked), ok = done.filter(q => S.practice[q.id].ok).length;
    return `<div class="card"><h2>${esc(t.name)}</h2><div class="stat">${Math.round(t.weight * 100)}% of the test · ${items.length} questions</div>
     <div class="stat">Checked <b>${done.length}</b>/${items.length}, correct <b>${ok}</b></div><div class="barwrap"><div style="width:${items.length ? 100 * done.length / items.length : 0}%"></div></div>
     ${items.length ? `<button class="btn" onclick="startTest('quiz','${t.id}')">Timed Quiz (${Math.min(QUIZ_N, items.length)} Q)</button><button class="btn alt" onclick="practice('${t.id}')">Practice</button>` : `<p class="note">Coming soon.</p>`}</div>`;
  }).join("");
  const resume = S.current ? `<div class="card" style="border-color:#c9a227;background:#fffaf0"><b>Test in progress:</b> ${esc(S.current.title)}, started ${S.current.started}. <button class="btn" onclick="showTest()">Resume</button> <button class="btn alt" onclick="quitTest()">Discard</button></div>` : "";
  const hist = S.history.length ? `<table class="hist"><tr><th>Date</th><th>Test</th><th>Score</th><th></th></tr>` + S.history.map((h, k) => `<tr><td>${h.date}</td><td>${esc(h.title)}</td><td><b>${h.right}/${h.n}</b> (${Math.round(100 * h.right / h.n)}%)</td><td><button class="btn alt" onclick="showResult(${k})">Review</button></td></tr>`).join("") + `</table>` : `<p class="note">No tests yet.</p>`;
  $("#app").innerHTML = `<div class="topbar"><div class="brand">Physics GRE Practice</div><div class="tbtns"><button class="tb ghost" onclick="checkUpdate(true)">Check for updates</button><button class="tb ghost" onclick="exportData()">Save backup</button><label class="tb ghost" style="cursor:pointer">Load backup<input type="file" accept=".json" class="hidden" onchange="importData(this)"></label></div></div>
   <div class="home"><h1>Physics GRE Practice</h1><div id="updBox"></div>
   <p class="note">Current format: about 70 five-choice questions in 2 hours, no calculator, no penalty for wrong answers. Questions here are original practice questions in the Physics GRE style, ${D.items.length} in total; each has a Solve, an Explanation and a বাংলা অর্থ. Answers are saved automatically in this browser.</p>
   ${resume}${(D.forms || []).length ? `<div class="card"><h2>Model Tests</h2><div class="stat">${D.forms.length} fixed full tests · ${FULL_N} questions · ${FULL_MIN} minutes each · topics by official weight · no question repeats across tests</div>
   <div class="formgrid">${D.forms.map((f, k) => { const h = S.history.find(x => x.title === "Model Test " + (k + 1)); return `<button class="btn ${h ? "alt" : ""}" onclick="startTest('form', ${k})">Model Test ${k + 1}${h ? ` (${h.right}/${h.n})` : ""}</button>`; }).join(" ")}</div></div>` : ""}<div class="card"><h2>Random Practice Test</h2><div class="stat">${FULL_N} questions · ${FULL_MIN} minutes · topics mixed by official weight</div>
   <button class="btn" onclick="startTest('full')">Start Random Test</button> <button class="btn alt" onclick="practice('all')">Practice All</button></div>
   <div class="cards">${cards}</div><h3>Test history</h3>${hist}
   <p class="note" style="margin-top:24px">Tip: use <b>Save backup</b> now and then. Progress lives in this browser only. <button class="linkbtn" onclick="if(confirm('Delete ALL saved progress?')&&confirm('Are you sure?')){S=blank();save();home()}">Reset all progress</button></p>${coffeeFooter()}</div>`;
}
function exportData() {
  const d = new Date(), p = n => String(n).padStart(2, "0");
  const name = `pgre_progress_${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}.json`;
  const url = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: "application/json" }));
  const a = document.createElement("a"); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function importData(inp) {
  const f = inp.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => { try { const x = JSON.parse(r.result); if (!x.practice || !x.history) throw new Error("not a progress file"); if (confirm("Replace current progress with this backup?")) { S = Object.assign(blank(), x); save(); home(); } } catch (e) { alert("Could not load: " + e.message); } };
  r.readAsText(f);
}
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
const APP_VERSION = "2027.01.01.1";
const REPO = "gre";
const ONLINE_URL = "https://debapriyoguha.github.io/gre/physics/";
const ZIP_URL = "https://github.com/DebaPriyoGuha/gre/releases/latest/download/physics-gre-practice.zip";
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
