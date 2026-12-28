/* Free timed exam engine (beta model tests). Data: window.EXAM = {id, title, short, intro, url, version,
   sections:[{name, minutes, intro, items:[{q, opts, ans, why, passage, listen, kind:'mc'|'write'|'speak', prep, secs, words, sample, skill}]}]}
   mc items are scored. write/speak items are timed tasks with a sample answer for self-checking. Progress stays in this browser. */
"use strict";
(function () {
  const E = window.EXAM, KEY = "exam_beta_" + E.id, LET = "ABCDEFGH";
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  /* several model tests: E.tests = [{name, sections}]; each test keeps its own progress and voices */
  const TESTS = E.tests || [{ name: "Model Test 1", sections: E.sections }];
  let TI = +(localStorage.getItem(KEY + "_ti") || 0); if (!(TI >= 0 && TI < TESTS.length)) TI = 0;
  const tkey = i => KEY + (i ? "_t" + i : "");
  let S;
  function loadTest(i) {
    TI = i; localStorage.setItem(KEY + "_ti", i); E.sections = TESTS[i].sections; E.voiceVariant = (E.voiceBase || 0) + i;
    try { S = JSON.parse(localStorage.getItem(tkey(i)) || "{}"); } catch (e) { S = {}; }
    S.practice = S.practice || {}; S.history = S.history || [];
  }
  loadTest(TI);
  const save = () => { try { localStorage.setItem(tkey(TI), JSON.stringify(S)); } catch (e) {} };
  const fmt = t => { t = Math.max(0, Math.round(t)); const h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s = t % 60;
    return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s).padStart(2, "0"); };
  const words = t => (String(t || "").trim().match(/\S+/g) || []).length;
  const isScored = i => ["mc", "fill", "multi"].includes(i.kind || "mc");
  const norm = v => String(v == null ? "" : v).trim().toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?;:"“”()]/g, "").replace(/\s+/g, " ");
  const isRight = (it, a) => (it.kind || "mc") === "multi" ? Array.isArray(a) && a.length === it.ans.length && it.ans.every(x => a.includes(x)) : (it.kind || "mc") === "fill" ? [].concat(it.ans).some(x => norm(x) === norm(a)) && norm(a) !== "" : a === it.ans;
  const scored = sec => sec.items.filter(isScored);
  const totalQ = () => E.sections.reduce((a, s) => a + s.items.length, 0);
  const totalMin = () => E.sections.reduce((a, s) => a + s.minutes, 0);
  let TIMER = null;

  let STOP = null;
  function speak(it, btn) {
    try { speechSynthesis.cancel(); } catch (e) { alert("This browser cannot play audio. Try Chrome or Edge."); return; }
    if (STOP) STOP();
    const sp = it.speakers || {}, names = Object.keys(sp);
    let script = names.length ? String(it.listen).split(/\n+/).map(l => { const m = l.match(/^\s*([A-Za-z][\w .'-]{0,20}):\s*(.+)$/); return m && sp[m[1]] ? [m[1], m[2]] : [names[0], l]; }).filter(x => x[1].trim())
      : [["Narrator", it.listen]];
    const speakers = names.length ? sp : { Narrator: it.voice || "f" };
    if (btn) btn.disabled = true;
    const done = () => { if (btn) btn.disabled = false; };
    if (window.PracticeVoice) { PracticeVoice.setVariant(E.voiceVariant || 0); STOP = PracticeVoice.playScript(script, speakers, E.accent || "en-US", done); return; }
    const u = new SpeechSynthesisUtterance(script.map(x => x[1]).join(" ")); u.lang = "en-US"; u.rate = 0.95; u.onend = done; speechSynthesis.speak(u);
  }
  window.examSpeak = (si, ii, btn) => speak(E.sections[si].items[ii], btn);

  function itemHTML(si, ii, ans, reveal, onPick) {
    const it = E.sections[si].items[ii], kind = it.kind || "mc";
    let h = "";
    if (it.passage) h += `<div class="ex-passage">${it.passage}</div>`;
    if (it.listen) h += `<div class="ex-listen"><button class="ex-btn" onclick="examSpeak(${si},${ii},this)">🔊 Play audio</button><span class="ex-small">${reveal ? "Transcript: " + esc(it.listen).replace(/\n/g, "<br>") : "Listen, then answer. (Audio uses your device's English voice.)"}</span></div>`;
    h += `<div class="ex-q">${it.q}</div>`;
    if (kind === "mc") {
      h += `<div class="ex-opts">` + it.opts.map((o, k) => {
        let c = "ex-opt" + (ans === k ? " sel" : "");
        if (reveal) { if (k === it.ans) c += " ok"; else if (ans === k) c += " bad"; }
        return `<button class="${c}" ${reveal ? "disabled" : `onclick="${onPick}(${k})"`}><b>${LET[k]}</b> ${o}</button>`;
      }).join("") + `</div>`;
      if (reveal) h += `<div class="ex-why"><b>${ans === it.ans ? "Correct." : ans == null ? "Not answered." : "Incorrect."}</b> Answer: ${LET[it.ans]}. ${it.why || ""}</div>`;
    } else if (kind === "multi") {
      const sel = Array.isArray(ans) ? ans : [];
      h += `<p class="ex-small">Choose ${it.ans.length === 2 ? "TWO" : "all correct"} answers. ${it.ans.length ? "" : ""}</p><div class="ex-opts">` + it.opts.map((o, k) => {
        let c = "ex-opt" + (sel.includes(k) ? " sel" : "");
        if (reveal) { if (it.ans.includes(k)) c += " ok"; else if (sel.includes(k)) c += " bad"; }
        return `<button class="${c}" ${reveal ? "disabled" : `onclick="${onPick}('t${k}')"`}><b>${sel.includes(k) ? "☑" : "☐"}</b> ${o}</button>`;
      }).join("") + `</div>`;
      if (reveal) h += `<div class="ex-why"><b>${isRight(it, sel) ? "Correct." : sel.length ? "Not fully correct." : "Not answered."}</b> Answers: ${it.ans.map(k => it.opts[k]).join("; ")}. ${it.why || ""}</div>`;
    } else if (kind === "fill") {
      h += `<input class="ex-fill" type="text" autocomplete="off" spellcheck="false" value="${esc(ans || "")}" ${reveal ? "readonly" : `oninput="${onPick}(this.value)"`} placeholder="Type your answer">`;
      if (reveal) h += `<div class="ex-why"><b>${isRight(it, ans) ? "Correct." : ans ? "Incorrect." : "Not answered."}</b> Answer: ${esc([].concat(it.ans)[0])}. ${it.why || ""}</div>`;
    } else {
      const label = kind === "write" ? `Write your answer${it.words ? " (aim for " + it.words + "+ words)" : ""}` : "Speak your answer aloud (or record it on your phone), then compare with the sample.";
      if (kind === "write") h += `<label class="ex-small">${label}</label><textarea class="ex-text" ${reveal ? "readonly" : `oninput="${onPick}(this.value)"`}>${esc(ans || "")}</textarea><div class="ex-small">Words: <b class="ex-wc">${words(ans)}</b></div>`;
      else h += `<p class="ex-small">${label}${it.prep ? ` Preparation: ${it.prep} s.` : ""}${it.secs ? ` Speaking time: ${it.secs} s.` : ""}</p>`;
      if (reveal && it.sample) h += `<div class="ex-why"><b>Sample answer.</b> ${it.sample}</div>`;
    }
    return h;
  }

  /* ---------- home ---------- */
  function home() {
    document.body.classList.remove("exam"); clearInterval(TIMER); try { speechSynthesis.cancel(); } catch (e) {} if (STOP) STOP();
    const rows = E.sections.map(s => `<tr><td>${esc(s.name)}</td><td>${s.items.length}</td><td>${s.minutes} min</td></tr>`).join("");
    const hist = S.history.length ? `<h3>Your results</h3><table class="ex-table"><tr><th>Date</th><th>Score</th><th></th></tr>` +
      S.history.map((r, k) => `<tr><td>${r.date}</td><td>${r.right}/${r.total} correct (${Math.round(100 * r.right / Math.max(1, r.total))}%)</td><td><button class="ex-btn small" onclick="examResult(${k})">Review</button></td></tr>`).join("") + `</table>` : "";
    const resume = S.cur ? `<div class="ex-card warn"><b>Test in progress.</b> <button class="ex-btn" onclick="examResume()">Resume</button> <button class="ex-btn alt" onclick="if(confirm('Discard the test in progress?')){S.cur=null;save();examHome()}">Discard</button></div>` : "";
    $("#app").innerHTML = `<div class="topbar"><div class="brand">${esc(E.short || E.title)}</div><div class="tbtns"></div></div>
     <main class="ex-main"><h1>${esc(E.title)} ${E.beta === false ? "" : '<span class="ex-beta">Beta</span>'}</h1><p>${E.intro}</p>${resume}
     ${TESTS.length > 1 ? `<div class="ex-card"><h2>🗂️ Choose a model test</h2><div class="ex-row">${TESTS.map((t, i) => { let st = ""; try { const h = (JSON.parse(localStorage.getItem(tkey(i)) || "{}").history || [])[0]; st = h ? ` · ${Math.round(100 * h.right / Math.max(1, h.total))}%` : ""; } catch (e) {}
        return `<button class="ex-btn ${i === TI ? "" : "alt"}" onclick="examPickTest(${i})">${esc(t.name)}${st}</button>`; }).join("")}</div><p class="ex-small">Now open: <b>${esc(TESTS[TI].name)}</b>. Each test keeps its own answers, results and flashcards, and uses different listening voices.</p></div>` : ""}
     <div class="ex-card"><h2>🏁 ${esc(TESTS[TI].name)}</h2><p class="ex-small">One test in the real exam format: ${totalQ()} items, about ${fmt(totalMin() * 60).replace(/:00$/, "")} (h:mm). Each section has its own timer. You can move back and forth inside a section and mark items for review. When a section's time ends, it closes.</p>
      <table class="ex-table"><tr><th>Section</th><th>Items</th><th>Time</th></tr>${rows}</table>
      <button class="ex-btn big" onclick="examStart()">Start the model test</button></div>
     <div class="ex-card"><h2>🃏 Flashcards</h2><p class="ex-small">Quick review with a 💡 hint, then flip the card. Cards you miss come back soon. The ones you know come back after 1, 3, 7 and 21 days.</p><button class="ex-btn alt" onclick="examCards(false,false)">Start flashcards</button></div>
     <div class="ex-card"><h2>📝 Practice by section</h2><p class="ex-small">No timer. Answer and see the reason right away.</p>
      <div class="ex-row">${E.sections.map((s, si) => { const sc = scored(s), done = sc.filter(i => S.practice[si + "_" + s.items.indexOf(i)] != null).length;
        return `<button class="ex-btn alt" onclick="examPractice(${si},0)">${esc(s.name)} <span class="ex-small">(${done}/${sc.length || s.items.length})</span></button>`; }).join("")}</div></div>
     ${E.sections.some(s => s.items.some(i => i.listen)) && window.PracticeVoice ? `<details class="ex-card"><summary><b>🗣️ Listening voices</b> <span class="ex-small">(choose the voices you like best)</span></summary>${PracticeVoice.settingsHTML()}</details>` : ""}
     ${hist}<p class="ex-small">Original practice questions written in the style of the real exam. Not affiliated with the official test maker. Progress is saved only in this browser.</p></main>`;
  }


  /* ---------- flashcards: hint, flip, spaced repetition (Leitner boxes 0 to 4) ---------- */
  const DUE = [0, 1, 3, 7, 21]; // days until a card comes back, per box
  function deck() {
    S.cards = S.cards || {}; const now = Date.now(), list = [];
    E.sections.forEach((s, si) => s.items.forEach((it, ii) => { if (!isScored(it) || it.listen) return; const k = si + "_" + ii, c = S.cards[k] || { box: 0, due: 0 }; list.push({ k, si, ii, c }); }));
    return list.filter(x => x.c.due <= now).sort((a, b) => a.c.box - b.c.box || a.c.due - b.c.due);
  }
  function cards(flip, hint) {
    document.body.classList.remove("exam"); clearInterval(TIMER);
    const due = deck(), all = E.sections.reduce((n, s) => n + s.items.filter(i => isScored(i) && !i.listen).length, 0);
    if (!due.length) { $("#app").innerHTML = `<div class="topbar"><div class="brand">Flashcards</div><div class="tbtns"><button class="tb" onclick="examHome()">Home</button></div></div><main class="ex-main"><h2>🎉 All cards done for now</h2><p>Cards you found easy come back later. Come back tomorrow for the next review.</p><button class="ex-btn" onclick="S.cards={};save();examCards()">Start the deck again</button></main>`; return; }
    const x = due[0], it = E.sections[x.si].items[x.ii], kind = it.kind || "mc";
    let front = (it.passage ? `<details class="ex-passage"><summary>Show the passage</summary>${it.passage}</details>` : "") + `<div class="ex-q">${it.q}</div>`;
    if (kind === "mc" || kind === "multi") {
      let keep = it.opts.map((o, k) => k);
      if (hint && kind === "mc") { const wrong = keep.filter(k => k !== it.ans), drop = new Set(wrong.slice(0, Math.max(0, wrong.length - 1)).filter((k, j) => j < 2)); keep = keep.filter(k => !drop.has(k)); }
      front += `<div class="ex-opts">` + keep.map(k => `<div class="ex-opt ${flip && [].concat(it.ans).includes(k) ? "ok" : ""}"><b>${LET[k]}</b> ${it.opts[k]}</div>`).join("") + `</div>`;
    }
    const answer = kind === "fill" ? [].concat(it.ans)[0] : [].concat(it.ans).map(k => LET[k] + ". " + it.opts[k]).join("; ");
    const hintText = kind === "fill" ? `Starts with <b>${esc(String([].concat(it.ans)[0]).slice(0, Math.max(2, Math.ceil(String([].concat(it.ans)[0]).length / 3))))}…</b>` : kind === "mc" ? "Two wrong options have been removed." : (it.skill ? "Think about: " + esc(it.skill) : "");
    $("#app").innerHTML = `<div class="topbar"><div class="brand">🃏 Flashcards · ${due.length} due of ${all}</div><div class="tbtns"><button class="tb" onclick="examHome()">Home</button></div></div>
     <main class="ex-main"><div class="ex-card fc ${flip ? "flipped" : ""}"><div class="ex-small">${esc(E.sections[x.si].name)} · ${esc(it.skill || "")} · box ${x.c.box + 1} of 5</div>${front}
      ${hint && !flip ? `<div class="ex-why">💡 ${hintText}</div>` : ""}
      ${flip ? `<div class="ex-why"><b>Answer:</b> ${answer}<br>${it.why || ""}</div>` : ""}</div>
      <div class="ex-row">${flip ? `<button class="ex-btn alt" onclick="examRate('${x.k}',0)">↺ Again</button><button class="ex-btn" onclick="examRate('${x.k}',1)">✓ Good</button><button class="ex-btn alt" onclick="examRate('${x.k}',2)">★ Easy</button>`
        : `${hint ? "" : `<button class="ex-btn alt" onclick="examCards(false,true)">💡 Hint</button>`}<button class="ex-btn" onclick="examCards(true,${!!hint})">Show answer</button>`}</div>
      <p class="ex-small">Again = see it again soon. Good = next box. Easy = skip ahead. Cards come back after 1, 3, 7 and 21 days.</p></main>`;
    scrollTo(0, 0);
  }
  function rate(k, r) {
    S.cards = S.cards || {}; const c = S.cards[k] || { box: 0, due: 0 };
    c.box = r === 0 ? 0 : Math.min(4, c.box + (r === 2 ? 2 : 1));
    c.due = r === 0 ? Date.now() + 60 * 1000 : Date.now() + DUE[c.box] * 86400000;
    S.cards[k] = c; save(); cards(false, false);
  }

  /* ---------- practice ---------- */
  function practice(si, ii) {
    document.body.classList.remove("exam"); clearInterval(TIMER); try { speechSynthesis.cancel(); } catch (e) {}
    const sec = E.sections[si], key = si + "_" + ii, it = sec.items[ii], kind = it.kind || "mc", a = kind === "multi" && !S.practice[key + "_shown"] ? S.practice[key + "_sel"] : S.practice[key];
    const reveal = kind === "mc" ? a != null : !!S.practice[key + "_shown"];
    window.examPick = v => { if (kind === "multi") { const k = +String(v).slice(1), cur = Array.isArray(S.practice[key + "_sel"]) ? S.practice[key + "_sel"] : []; S.practice[key + "_sel"] = cur.includes(k) ? cur.filter(x => x !== k) : cur.concat(k); save(); practice(si, ii); return; }
      if (kind === "mc") { S.practice[key] = v; save(); practice(si, ii); } else { S.practice[key] = v; save(); const w = document.querySelector(".ex-wc"); if (w) w.textContent = words(v); } };
    $("#app").innerHTML = `<div class="topbar"><div class="brand">Practice · ${esc(sec.name)}</div><div class="tbtns"><button class="tb" onclick="examHome()">Home</button></div></div>
     <main class="ex-main"><div class="ex-bar"><span>${esc(sec.name)} · ${ii + 1} of ${sec.items.length}</span><span>${esc(it.skill || "")}</span></div>
     ${itemHTML(si, ii, a, reveal, "examPick")}
     <div class="ex-row">${ii > 0 ? `<button class="ex-btn alt" onclick="examPractice(${si},${ii - 1})">Previous</button>` : ""}
      ${kind !== "mc" && !reveal ? `<button class="ex-btn" onclick="S.practice['${key}_shown']=1;${kind === "multi" ? `S.practice['${key}']=S.practice['${key}_sel']||[];` : ""}save();examPractice(${si},${ii})">${kind === "fill" || kind === "multi" ? "Check answer" : "Show sample answer"}</button>` : ""}
      ${kind === "mc" && reveal ? `<button class="ex-btn alt" onclick="delete S.practice['${key}'];save();examPractice(${si},${ii})">Try again</button>` : ""}
      ${ii < sec.items.length - 1 ? `<button class="ex-btn" onclick="examPractice(${si},${ii + 1})">Next</button>` : `<button class="ex-btn" onclick="examHome()">Finish</button>`}</div></main>`;
    scrollTo(0, 0);
  }

  /* ---------- timed test ---------- */
  function start() {
    if (S.cur && !confirm("Start a new test? The test in progress will be discarded.")) return;
    S.cur = { si: 0, ii: 0, ans: {}, mark: {}, left: E.sections[0].minutes * 60, started: new Date().toISOString().slice(0, 16).replace("T", " "), intro: true }; save(); show();
  }
  function tick() {
    const C = S.cur; if (!C) return clearInterval(TIMER);
    C.left -= 1; if (C.left % 10 === 0) save();
    const t = $("#ex-time"); if (t) { t.textContent = fmt(C.left); t.classList.toggle("low", C.left <= 300); }
    if (C.left <= 0) { clearInterval(TIMER); alert("Time is up for this section."); nextSection(); }
  }
  function show() {
    document.body.classList.add("exam"); const C = S.cur, sec = E.sections[C.si]; clearInterval(TIMER); try { speechSynthesis.cancel(); } catch (e) {}
    if (C.intro) {
      $("#app").innerHTML = `<div class="topbar exam"><div class="brand">${esc(E.short || E.title)} · Model test</div></div>
       <main class="ex-main"><h2>Section ${C.si + 1} of ${E.sections.length}: ${esc(sec.name)}</h2><p>${sec.intro || ""}</p>
       <p><b>${sec.items.length}</b> items · <b>${sec.minutes}</b> minutes. The timer starts when you press Begin.</p>
       <button class="ex-btn big" onclick="S.cur.intro=false;save();examShow()">Begin section</button></main>`;
      return;
    }
    const key = C.si + "_" + C.ii, it = sec.items[C.ii], kind = it.kind || "mc";
    window.examPick = v => { if (kind === "multi") { const k = +String(v).slice(1), cur = Array.isArray(C.ans[key]) ? C.ans[key] : []; C.ans[key] = cur.includes(k) ? cur.filter(x => x !== k) : cur.concat(k); save(); show(); return; }
      C.ans[key] = v; save(); if (kind === "mc") show(); else { const w = document.querySelector(".ex-wc"); if (w) w.textContent = words(v); } };
    const grid = sec.items.map((x, k) => { const kk = C.si + "_" + k, a = C.ans[kk];
      return `<button class="ex-num ${a != null && a !== "" && !(Array.isArray(a) && !a.length) ? "done" : ""} ${C.mark[kk] ? "mark" : ""} ${k === C.ii ? "cur" : ""}" onclick="S.cur.ii=${k};save();examShow()">${k + 1}</button>`; }).join("");
    $("#app").innerHTML = `<div class="topbar exam"><div class="brand">${esc(sec.name)} · ${C.ii + 1} of ${sec.items.length}</div><div class="tbtns"><span class="ex-timer">⏱ <b id="ex-time">${fmt(C.left)}</b></span></div></div>
     <main class="ex-main">${itemHTML(C.si, C.ii, C.ans[key], false, "examPick")}
     <div class="ex-row"><button class="ex-btn alt" ${C.ii === 0 ? "disabled" : ""} onclick="S.cur.ii--;save();examShow()">Back</button>
      <button class="ex-btn alt" onclick="S.cur.mark['${key}']=!S.cur.mark['${key}'];save();examShow()">${C.mark[key] ? "Unmark" : "Mark for review"}</button>
      ${C.ii < sec.items.length - 1 ? `<button class="ex-btn" onclick="S.cur.ii++;save();examShow()">Next</button>` : `<button class="ex-btn" onclick="examEndSection()">End section</button>`}</div>
     <div class="ex-grid">${grid}</div><p class="ex-small">Green = answered, yellow = marked. ${E.sections.length - C.si - 1} section(s) after this one.</p></main>`;
    scrollTo(0, 0);
    TIMER = setInterval(tick, 1000);
  }
  function endSection() {
    const C = S.cur, sec = E.sections[C.si], un = sec.items.filter((x, k) => C.ans[C.si + "_" + k] == null).length;
    if (!confirm(un ? `${un} item(s) are not answered. End this section anyway? You cannot come back.` : "End this section? You cannot come back.")) return;
    nextSection();
  }
  function nextSection() {
    const C = S.cur; clearInterval(TIMER);
    if (C.si < E.sections.length - 1) { C.si++; C.ii = 0; C.left = E.sections[C.si].minutes * 60; C.intro = true; save(); show(); return; }
    let right = 0, total = 0;
    E.sections.forEach((s, si) => s.items.forEach((it, ii) => { if (isScored(it)) { total++; if (isRight(it, C.ans[si + "_" + ii])) right++; } }));
    S.history.unshift({ date: C.started, right, total, ans: C.ans }); S.cur = null; save(); result(0);
  }
  function result(k) {
    document.body.classList.remove("exam"); clearInterval(TIMER);
    const r = S.history[k];
    const per = E.sections.map((s, si) => { const sc = s.items.map((it, ii) => [it, ii]).filter(([it]) => isScored(it));
      const ok = sc.filter(([it, ii]) => isRight(it, r.ans[si + "_" + ii])).length;
      return `<tr><td>${esc(s.name)}</td><td>${sc.length ? ok + "/" + sc.length : "self-check"}</td><td><button class="ex-btn small" onclick="examReview(${k},${si},0)">Review</button></td></tr>`; }).join("");
    $("#app").innerHTML = `<div class="topbar"><div class="brand">Result · ${r.date}</div><div class="tbtns"><button class="tb" onclick="examHome()">Home</button></div></div>
     <main class="ex-main"><h2>${r.right}/${r.total} correct (${Math.round(100 * r.right / Math.max(1, r.total))}%)</h2>
     <table class="ex-table"><tr><th>Section</th><th>Correct</th><th></th></tr>${per}</table>
     <p class="ex-small">${E.scoreNote || "This is a raw count of correct answers, not an official scaled score."} Writing and speaking tasks are not scored here: compare your answer with the sample.</p></main>`;
  }
  function review(k, si, ii) {
    const r = S.history[k], sec = E.sections[si], key = si + "_" + ii;
    $("#app").innerHTML = `<div class="topbar"><div class="brand">Review · ${esc(sec.name)} ${ii + 1}/${sec.items.length}</div><div class="tbtns"><button class="tb" onclick="examResult(${k})">Result</button></div></div>
     <main class="ex-main">${itemHTML(si, ii, r.ans[key], true, "void")}
     <div class="ex-row"><button class="ex-btn alt" ${ii === 0 ? "disabled" : ""} onclick="examReview(${k},${si},${ii - 1})">Previous</button>
      <button class="ex-btn" ${ii === sec.items.length - 1 ? "disabled" : ""} onclick="examReview(${k},${si},${ii + 1})">Next</button></div></main>`;
    scrollTo(0, 0);
  }

  Object.assign(window, { save, examPickTest: i => { if (S.cur && !confirm("A test is in progress. Switch anyway? It stays saved.")) return; loadTest(i); home(); }, examCards: cards, examRate: rate, examHome: home, examPractice: practice, examStart: start, examShow: show, examResume: show, examEndSection: endSection, examResult: result, examReview: review });
  Object.defineProperty(window, "S", { get: () => S });
  document.title = E.title + (E.beta === false ? " Practice Tests" : " Practice Test (Beta)") + " | Free Higher Study Tools";
  window.addEventListener("beforeunload", save);
  home();
})();
