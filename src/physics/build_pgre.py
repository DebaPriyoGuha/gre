"""Build data.js for the Physics GRE Practice App from the topic modules."""
import importlib, json, random, re, sys
from collections import Counter
from pathlib import Path

HERE = Path(__file__).parent
sys.path.insert(0, str(HERE))
_HERE = Path(__file__).resolve().parent
_CANDIDATES = [_HERE.parent / "Physics GRE Practice App", _HERE.parent.parent / "physics", _HERE.parent]  # local layout, repo layout (src/physics), fallback
OUT = next(p for p in _CANDIDATES if (p / "index.html").exists()) / "data.js"
TOPICS = [  # id, module, name, official weight
    ("cm", "t_cm", "Classical Mechanics", 0.20),
    ("em", "t_em", "Electromagnetism", 0.18),
    ("qm", "t_qm", "Quantum Mechanics", 0.13),
    ("th", "t_th", "Thermodynamics and Statistical Mechanics", 0.10),
    ("at", "t_at", "Atomic Physics", 0.10),
    ("sp", "t_sp", "Specialized Topics", 0.09),
    ("op", "t_op", "Optics and Wave Phenomena", 0.08),
    ("sr", "t_sr", "Special Relativity", 0.06),
    ("lab", "t_lab", "Laboratory Methods", 0.06),
]
L = "ABCDE"
rng = random.Random(990)
NUMERIC = re.compile(r"^\s*[−\-+]?[\d.]")

def plain(s):
    return re.sub(r"<.*?>", "", s)

items, topics, errs = [], [], []
for tid, mod, name, w in TOPICS:
    topics.append(dict(id=tid, name=name, weight=w))
    try:
        m = importlib.import_module(mod)
    except ModuleNotFoundError:
        continue
    for n, (diff, q, opts, ans, solve, expl, bn) in enumerate(m.ITEMS, 1):
        qid = f"{tid.upper()}{n:02d}"
        if len(opts) != 5 or ans not in L or diff not in (1, 2, 3):
            errs.append(qid)
            continue
        a = L.index(ans)
        if not all(NUMERIC.match(plain(o)) for o in opts):  # keep numeric lists in order
            idx = list(range(5)); rng.shuffle(idx)
            opts = [opts[j] for j in idx]; a = idx.index(a)
        items.append(dict(id=qid, topic=tid, diff=diff, q=q, opts=opts, ans=a, solve=solve, expl=expl, bn=bn))

txt = json.dumps(dict(topics=topics, items=items, built="2026-11-26"), ensure_ascii=False, indent=0)
assert chr(0x2014) not in txt, "em-dash found"
OUT.write_text("window.PGRE = " + txt + ";\n", encoding="utf-8")
print("bad items:", errs)
print("per topic:", dict(Counter(i["topic"] for i in items)))
print("difficulty:", dict(Counter(i["diff"] for i in items)))
print("answer letters:", dict(sorted(Counter(L[i["ans"]] for i in items).items())))
print("wrote", OUT, len(items), "items")
