// Headless logic test for the GRE app (fake DOM)
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = [path.join(__dirname, '..', 'GRE Practice App'), path.join(__dirname, '..', '..', 'general'), path.join(__dirname, '..')].find(p => fs.existsSync(path.join(p, 'index.html')));
const mk = () => { const e = { innerHTML: '', textContent: '', style: {}, value: '', disabled: false, dataset: {},
  classList: { add(){}, remove(){}, toggle(){} }, addEventListener(){}, querySelector: () => mk() }; return e; };
const store = {};
const ctx = { window: {}, document: { querySelector: () => mk(), addEventListener(){}, createElement: () => mk() },
  localStorage: { getItem: k => store[k] || null, setItem: (k, v) => store[k] = v },
  setInterval: () => 0, clearInterval(){}, setTimeout(){}, addEventListener(){}, alert(){}, confirm: () => true, scrollTo(){}, console, URL: {}, Blob: function(){} };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ['data.js', 'awa.js', 'app.js']) vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), ctx, { filename: f });
const r = vm.runInContext(`(() => {
  const errs = [];
  // 1. every question: the key answer grades as correct; a wrong answer grades as wrong; render works
  for (const q of D.quant.concat(D.verbal)) {
    let good, bad;
    if (q.kind === 'ne') { good = String(q.val); bad = String(q.val + 1); }
    else if (q.kind === 'frac') { const [n, d] = q.ansText.split(' ')[0].split('/'); good = { n, d }; bad = { n: String(+n + 1), d }; }
    else if (q.kind === 'tc') { good = q.ans.slice(); bad = q.ans.map(x => (x + 1) % 3); if (q.blanks.length === 1) bad = [(q.ans[0] + 1) % 5]; }
    else { good = q.ans.slice(); bad = [ (q.ans[0] + 1) % (q.opts ? q.opts.length : 9) ]; }
    if (!correct(q, good)) errs.push('key not correct: ' + q.id);
    if (correct(q, bad)) errs.push('wrong graded correct: ' + q.id);
    CTX = { q, locked: false, get: () => good, set(){} };
    try { questionHTML(q, good, false); questionHTML(q, good, true); feedbackHTML(q, good); } catch (e) { errs.push('render ' + q.id + ': ' + e.message); }
    if (q.kind === 'ma' || q.kind === 'qc' || q.kind === 'mc' || q.kind === 'se' || q.kind === 'rc' || q.kind === 'rcma') { if (q.ans.some(i => i >= q.opts.length)) errs.push('ans out of range ' + q.id); }
    if (q.kind === 'se' && q.ans.length !== 2) errs.push('se needs 2: ' + q.id);
    if (q.kind === 'sel') { const g = D.groups[q.group]; const n = g.paras.flat().length; if (q.ans[0] >= n) errs.push('sel out of range ' + q.id); }
  }
  // 2. adaptive builder
  const stats = {};
  for (const m of ['quant', 'verbal']) for (const [n, lv] of [[12, 'medium'], [15, 'hard'], [15, 'easy']]) {
    let sizes = new Set(), avg = 0;
    for (let t = 0; t < 300; t++) {
      const ids = buildSection(m, n, lv, new Set());
      sizes.add(ids.length); if (new Set(ids).size !== ids.length) errs.push('dup ids ' + m);
      avg += ids.reduce((s, id) => s + BY[id].diff, 0) / ids.length;
      // groups contiguous and complete
      const gs = {}; ids.forEach((id, i) => { const g = BY[id].group; if (g) (gs[g] = gs[g] || []).push(i); });
      for (const g in gs) { const want = D[m].filter(q => q.group === g).length; if (gs[g].length !== want) errs.push('partial group ' + g); const a = gs[g]; if (a[a.length-1] - a[0] !== a.length - 1) errs.push('split group ' + g); }
    }
    stats[m + n + lv] = { sizes: [...sizes], avgDiff: +(avg / 300).toFixed(2) };
  }
  // 3. full simulated test flow
  startTest('quant'); S.current.sections[0].ids.forEach(id => S.current.sections[0].ans[id] = BY[id].ans || String(BY[id].val));
  endSection(); const lv = S.current.sections[1].level; endSection();
  return { errs, stats, lv, hist: S.history.length, first: S.history[0].sections.map(s => s.right + '/' + s.n) };
})()`, ctx);
console.log(JSON.stringify(r, null, 1));
