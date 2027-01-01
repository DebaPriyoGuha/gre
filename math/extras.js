/* Shared extras for the exam-engine apps, same as the other study apps:
   progress backup / restore, check for updates, buy me a coffee (Airtm + Bangla QR). */
(function () {
  const E = window.EXAM || {};
  const PREFIX = "exam_beta_" + E.id;
  const URLS = { toefl: "toefl/", pte: "pte/", duolingo: "duolingo/", "gre-math": "gre/math/", "gre-psychology": "gre/psychology/" };
  const REPO = { toefl: "toefl", pte: "pte", duolingo: "duolingo", "gre-math": "gre", "gre-psychology": "gre" };
  const ONLINE = "https://debapriyoguha.github.io/" + (URLS[E.id] || "study/");
  const ZIP = "https://github.com/DebaPriyoGuha/" + (REPO[E.id] || "study") + "/archive/refs/heads/main.zip";
  const SUPPORT = { url: "https://app.airtm.com/send-or-request/send", to: "debapriyoguha@gmail.com" };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function exportData() {
    const out = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(PREFIX)) out[k] = localStorage.getItem(k); }
    const d = new Date(), p = n => String(n).padStart(2, "0");
    const name = `${E.id}_progress_${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}.json`;
    const url = URL.createObjectURL(new Blob([JSON.stringify({ app: E.id, saved: d.toISOString(), data: out }, null, 1)], { type: "application/json" }));
    const a = document.createElement("a"); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  function importData(inp) {
    const f = inp.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const x = JSON.parse(r.result);
        if (x.app !== E.id || !x.data) throw new Error("this is not a backup of this app");
        if (!confirm("Replace current progress with this backup?")) return;
        Object.keys(localStorage).filter(k => k.startsWith(PREFIX)).forEach(k => localStorage.removeItem(k));
        Object.entries(x.data).forEach(([k, v]) => localStorage.setItem(k, v));
        location.reload();
      } catch (e) { alert("Could not restore: " + e.message); }
    };
    r.readAsText(f); inp.value = "";
  }
  async function checkUpdate() {
    const box = document.getElementById("exUpd"); if (!box) return;
    if (/^https?:/.test(location.protocol)) { box.innerHTML = `<div class="ex-upd ok">You are using the online version, which is always the latest (version ${esc(E.version || "")}).</div>`; return; }
    box.innerHTML = `<div class="ex-upd">Checking…</div>`;
    try {
      const r = await fetch(ONLINE + "version.json?t=" + Date.now(), { cache: "no-store" });
      const v = await r.json();
      if (v.version > (E.version || "")) box.innerHTML = `<div class="ex-upd new"><b>A new version is available</b> (${esc(v.version)}; you have ${esc(E.version || "?")}). ${esc(v.notes || "")}<br><a class="ex-btn" href="${ZIP}">⬇ Download latest (ZIP)</a> <a class="ex-btn alt" href="${ONLINE}" target="_blank" rel="noopener">Open online version</a></div>`;
      else box.innerHTML = `<div class="ex-upd ok">You have the latest version (${esc(E.version || "")}).</div>`;
    } catch (e) { box.innerHTML = `<div class="ex-upd">Could not check (offline?). The online version is at <a href="${ONLINE}" target="_blank" rel="noopener">${ONLINE}</a>.</div>`; }
  }
  function openCoffee() {
    closeCoffee();
    const m = document.createElement("div");
    m.id = "coffeeModal"; m.className = "ex-modal-bg";
    m.onclick = e => { if (e.target === m) closeCoffee(); };
    m.innerHTML = `<div class="ex-modal" role="dialog" aria-label="Buy me a coffee"><button class="ex-modal-x" onclick="closeCoffee()" title="Close">✕</button>
      <h2>☕ Buy me a coffee</h2><p>If this app helped your preparation, you can send any amount in one of two ways.</p>
      <h3>From anywhere: Airtm</h3><ol>
      <li>Open Airtm Send: <a class="ex-btn" href="${SUPPORT.url}" target="_blank" rel="noopener">Open Airtm ↗</a></li>
      <li>Send to this email:<div class="ex-copyrow"><code>${SUPPORT.to}</code> <button class="ex-btn alt" onclick="copyCoffee(this)">Copy</button></div></li>
      <li>Choose any amount and confirm.</li></ol>
      <h3>From Bangladesh: Bangla QR</h3><p class="small">Scan with bKash, any bank app, Nagad, Rocket or any other app that supports Bangla QR, then choose Send Money.</p>
      <img class="ex-qr" src="assets/bangla-qr.png" alt="Bangla QR code for bKash Send Money">
      <p class="small ex-verify">To check: the receiver is <b>Deba Priyo Guha</b> (bKash <b>01820886459</b>). Please make sure these match before you send.</p>
      <p class="small">Thank you for your support!</p></div>`;
    document.body.appendChild(m);
  }
  function closeCoffee() { const m = document.getElementById("coffeeModal"); if (m) m.remove(); }
  function copyCoffee(b) {
    const done = () => { b.textContent = "Copied ✓"; setTimeout(() => (b.textContent = "Copy"), 1500); };
    const fallback = () => { const t = document.createElement("textarea"); t.value = SUPPORT.to; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); done(); } catch (e) { alert("Copy this email: " + SUPPORT.to); } t.remove(); };
    try { if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(SUPPORT.to).then(done, fallback); else fallback(); } catch (e) { fallback(); }
  }
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeCoffee(); });
  Object.assign(window, { exExport: exportData, exImport: importData, exCheckUpdate: checkUpdate, openCoffee, closeCoffee, copyCoffee });

  /* add the tool bar under every non-exam screen */
  const BAR = `<div class="ex-extras" id="exExtras"><div id="exUpd"></div>
    <div class="ex-row"><button class="ex-btn alt" onclick="exExport()">💾 Save backup</button>
    <label class="ex-btn alt">📂 Restore backup<input type="file" accept=".json" style="display:none" onchange="exImport(this)"></label>
    <button class="ex-btn alt" onclick="exCheckUpdate()">🔄 Check for updates</button></div>
    <div class="ex-coffee"><button class="ex-coffee-btn" onclick="openCoffee()">☕ Buy me a coffee</button><div class="small">Found this app useful? A small coffee keeps it growing.</div></div>
    <p class="small">Progress is saved in this browser only. Use Save backup now and then, or to move to another device.</p></div>`;
  function place() {
    const app = document.getElementById("app"); if (!app) return;
    const inExam = document.body.classList.contains("exam");
    const has = document.getElementById("exExtras");
    if (inExam) { if (has) has.remove(); return; }
    if (!has) app.insertAdjacentHTML("beforeend", BAR);
  }
  const start = () => { place(); const app = document.getElementById("app"); if (app) new MutationObserver(place).observe(app, { childList: true }); new MutationObserver(place).observe(document.body, { attributes: true, attributeFilter: ["class"] }); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
