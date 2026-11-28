// Headless logic test for the Physics GRE app (fake DOM)
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = [path.join(__dirname, '..', 'Physics GRE Practice App'), path.join(__dirname, '..', '..', 'physics'), path.join(__dirname, '..')].find(p => fs.existsSync(path.join(p, 'index.html')));
const mk = () => ({ innerHTML: '', textContent: '', style: {}, classList: { add(){}, remove(){}, toggle(){} }, addEventListener(){}, querySelector: () => mk() });
const store = {};
const ctx = { document: { querySelector: () => mk(), createElement: () => mk(), addEventListener(){} }, localStorage: { getItem: k => store[k] || null, setItem: (k, v) => store[k] = v },
  setInterval: () => 0, clearInterval(){}, setTimeout(){}, alert(){}, confirm: () => true, scrollTo(){}, addEventListener(){}, console, URL: {}, Blob: function(){} };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ['data.js', 'pgre.js']) vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), ctx, { filename: f });
console.log(JSON.stringify(vm.runInContext(`(() => {
  const errs = [];
  const ids = new Set();
  for (const q of D.items) {
    if (ids.has(q.id)) errs.push('dup ' + q.id); ids.add(q.id);
    if (q.opts.length !== 5 || q.ans < 0 || q.ans > 4) errs.push('bad ' + q.id);
    if (new Set(q.opts).size !== 5) errs.push('repeated option ' + q.id);
    CTX = { q, locked: false, set(){} };
    try { questionHTML(q, [q.ans], true); feedbackHTML(q, [q.ans]); } catch (e) { errs.push('render ' + q.id + e.message); }
  }
  const sizes = new Set(); let topicMix = {};
  for (let t = 0; t < 200; t++) { const f = buildFull(); sizes.add(f.length + ':' + new Set(f).size); if (t === 0) f.forEach(id => topicMix[BY[id].topic] = (topicMix[BY[id].topic] || 0) + 1); }
  startTest('full'); S.current.ids.forEach((id, i) => S.current.ans[id] = [i % 2 ? BY[id].ans : (BY[id].ans + 1) % 5]); finish();
  startTest('quiz', 'qm'); finish();
  return { errs, sizes: [...sizes], topicMix, hist: S.history.map(h => h.title + ' ' + h.right + '/' + h.n) };
})()`, ctx)));
