/* Free timed exam engine (beta model tests). Data: window.EXAM = {id, title, short, intro, url, version,
   sections:[{name, minutes, intro, items:[{q, opts, ans, why, passage, listen, kind:'mc'|'write'|'speak', prep, secs, words, sample, skill}]}]}
   mc items are scored. write/speak items are timed tasks with a sample answer for self-checking. Progress stays in this browser. */
"use strict";
(function () {
  const E = window.EXAM, KEY = "exam_beta_" + E.id, LET = "ABCDEFGH";
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let S; try { S = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { S = {}; }
  S.practice = S.practice || {}; S.history = S.history || [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const fmt = t => { t = Math.max(0, Math.round(t)); const h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s = t % 60;
    return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s).padStart(2, "0"); };
  const words = t => (String(t || "").trim().match(/\S+/g) || []).length;
  const scored = sec => sec.items.filter(i => (i.kind || "mc") === "mc");
  const totalQ = () => E.sections.reduce((a, s) => a + s.items.length, 0);
  const totalMin = () => E.sections.reduce((a, s) => a + s.minutes, 0);
  let TIMER = null;

  function speak(text, btn) {
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g, " ")); u.lang = "en-US"; u.rate = 0.95;
      const vs = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)); if (vs.length) u.voice = vs.find(v => /US/i.test(v.lang)) || vs[0];
      if (btn) { btn.disabled = true; u.onend = () => { btn.disabled = false; }; }
      speechSynthesis.speak(u);
    } catch (e) { alert("This browser cannot play audio. Try Chrome or Edge."); }
  }
  window.examSpeak = (si, ii, btn) => speak(E.sections[si].items[ii].listen, btn);

  function itemHTML(si, ii, ans, reveal, onPick) {
    const it = E.sections[si].items[ii], kind = it.kind || "mc";
    let h = "";
    if (it.passage) h += `<div class="ex-passage">${it.passage}</div>`;
    if (it.listen) h += `<div class="ex-listen"><button class="ex-btn" onclick="examSpeak(${si},${ii},this)">🔊 Play audio</button><span class="ex-small">${reveal ? "Transcript: " + esc(it.listen) : "Listen, then answer. (Audio uses your device's English voice.)"}</span></div>`;
    h += `<div class="ex-q">${it.q}</div>`;
    if (kind === "mc") {
      h += `<div class="ex-opts">` + it.opts.map((o, k) => {
        let c = "ex-opt" + (ans === k ? " sel" : "");
        if (reveal) { if (k === it.ans) c += " ok"; else if (ans === k) c += " bad"; }
        return `<button class="${c}" ${reveal ? "disabled" : `onclick="${onPick}(${k})"`}><b>${LET[k]}</b> ${o}</button>`;
      }).join("") + `</div>`;
      if (reveal) h += `<div class="ex-why"><b>${ans === it.ans ? "Correct." : ans == null ? "Not answered." : "Incorrect."}</b> Answer: ${LET[it.ans]}. ${it.why || ""}</div>`;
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
    document.body.classList.remove("exam"); clearInterval(TIMER); try { speechSynthesis.cancel(); } catch (e) {}
    const rows = E.sections.map(s => `<tr><td>${esc(s.name)}</td><td>${s.items.length}</td><td>${s.minutes} min</td></tr>`).join("");
    const hist = S.history.length ? `<h3>Your results</h3><table class="ex-table"><tr><th>Date</th><th>Score</th><th></th></tr>` +
      S.history.map((r, k) => `<tr><td>${r.date}</td><td>${r.right}/${r.total} correct (${Math.round(100 * r.right / Math.max(1, r.total))}%)</td><td><button class="ex-btn small" onclick="examResult(${k})">Review</button></td></tr>`).join("") + `</table>` : "";
    const resume = S.cur ? `<div class="ex-card warn"><b>Test in progress.</b> <button class="ex-btn" onclick="examResume()">Resume</button> <button class="ex-btn alt" onclick="if(confirm('Discard the test in progress?')){S.cur=null;save();examHome()}">Discard</button></div>` : "";
    $("#app").innerHTML = `<div class="topbar"><div class="brand">${esc(E.short || E.title)}</div><div class="tbtns"></div></div>
     <main class="ex-main"><h1>${esc(E.title)} <span class="ex-beta">Beta</span></h1><p>${E.intro}</p>${resume}
     <div class="ex-card"><h2>🏁 Full model test</h2><p class="ex-small">One test in the real exam format: ${totalQ()} items, about ${fmt(totalMin() * 60).replace(/:00$/, "")} (h:mm). Each section has its own timer. You can move back and forth inside a section and mark items for review. When a section's time ends, it closes.</p>
      <table class="ex-table"><tr><th>Section</th><th>Items</th><th>Time</th></tr>${rows}</table>
      <button class="ex-btn big" onclick="examStart()">Start the model test</button></div>
     <div class="ex-card"><h2>📝 Practice by section</h2><p class="ex-small">No timer. Answer and see the reason right away.</p>
      <div class="ex-row">${E.sections.map((s, si) => { const sc = scored(s), done = sc.filter(i => S.practice[si + "_" + s.items.indexOf(i)] != null).length;
        return `<button class="ex-btn alt" onclick="examPractice(${si},0)">${esc(s.name)} <span class="ex-small">(${done}/${sc.length || s.items.length})</span></button>`; }).join("")}</div></div>
     ${hist}<p class="ex-small">Original practice questions written in the style of the real exam. Not affiliated with the official test maker. Progress is saved only in this browser.</p></main>`;
  }

  /* ---------- practice ---------- */
  function practice(si, ii) {
    document.body.classList.remove("exam"); clearInterval(TIMER); try { speechSynthesis.cancel(); } catch (e) {}
    const sec = E.sections[si], key = si + "_" + ii, a = S.practice[key], it = sec.items[ii], kind = it.kind || "mc";
    const reveal = kind === "mc" ? a != null : !!S.practice[key + "_shown"];
    window.examPick = v => { if (kind === "mc") { S.practice[key] = v; save(); practice(si, ii); } else { S.practice[key] = v; save(); const w = document.querySelector(".ex-wc"); if (w) w.textContent = words(v); } };
    $("#app").innerHTML = `<div class="topbar"><div class="brand">Practice · ${esc(sec.name)}</div><div class="tbtns"><button class="tb" onclick="examHome()">Home</button></div></div>
     <main class="ex-main"><div class="ex-bar"><span>${esc(sec.name)} · ${ii + 1} of ${sec.items.length}</span><span>${esc(it.skill || "")}</span></div>
     ${itemHTML(si, ii, a, reveal, "examPick")}
     <div class="ex-row">${ii > 0 ? `<button class="ex-btn alt" onclick="examPractice(${si},${ii - 1})">Previous</button>` : ""}
      ${kind !== "mc" && !reveal ? `<button class="ex-btn" onclick="S.practice['${key}_shown']=1;save();examPractice(${si},${ii})">Show sample answer</button>` : ""}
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
    window.examPick = v => { C.ans[key] = v; save(); if (kind === "mc") show(); else { const w = document.querySelector(".ex-wc"); if (w) w.textContent = words(v); } };
    const grid = sec.items.map((x, k) => { const kk = C.si + "_" + k, a = C.ans[kk];
      return `<button class="ex-num ${a != null && a !== "" ? "done" : ""} ${C.mark[kk] ? "mark" : ""} ${k === C.ii ? "cur" : ""}" onclick="S.cur.ii=${k};save();examShow()">${k + 1}</button>`; }).join("");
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
    E.sections.forEach((s, si) => s.items.forEach((it, ii) => { if ((it.kind || "mc") === "mc") { total++; if (C.ans[si + "_" + ii] === it.ans) right++; } }));
    S.history.unshift({ date: C.started, right, total, ans: C.ans }); S.cur = null; save(); result(0);
  }
  function result(k) {
    document.body.classList.remove("exam"); clearInterval(TIMER);
    const r = S.history[k];
    const per = E.sections.map((s, si) => { const sc = s.items.map((it, ii) => [it, ii]).filter(([it]) => (it.kind || "mc") === "mc");
      const ok = sc.filter(([it, ii]) => r.ans[si + "_" + ii] === it.ans).length;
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

  Object.assign(window, { S, examHome: home, examPractice: practice, examStart: start, examShow: show, examResume: show, examEndSection: endSection, examResult: result, examReview: review });
  Object.defineProperty(window, "S", { get: () => S });
  document.title = E.title + " Practice Test (Beta) | Free Higher Study Tools";
  window.addEventListener("beforeunload", save);
  home();
})();
