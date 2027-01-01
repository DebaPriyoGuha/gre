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
    rows = []
    for suffix in ("", "2", "3", "4", "5", "6"):   # t_xx.py plus extra banks t_xx2.py ... t_xx6.py
        try:
            rows += importlib.import_module(mod + suffix).ITEMS
        except ModuleNotFoundError:
            pass
    for n, (diff, q, opts, ans, solve, expl, bn) in enumerate(rows, 1):
        qid = f"{tid.upper()}{n:02d}"
        if len(opts) != 5 or ans not in L or diff not in (1, 2, 3):
            errs.append(qid)
            continue
        a = L.index(ans)
        if not all(NUMERIC.match(plain(o)) for o in opts):  # keep numeric lists in order
            idx = list(range(5)); rng.shuffle(idx)
            opts = [opts[j] for j in idx]; a = idx.index(a)
        items.append(dict(id=qid, topic=tid, diff=diff, q=q, opts=opts, ans=a, solve=solve, expl=expl, bn=bn))

# ---------- fixed model tests: 70 questions each, topic quotas from the official weights, no repeats ----------
QUOTA = {"cm": 14, "em": 13, "qm": 9, "th": 7, "at": 7, "sp": 6, "op": 6, "sr": 4, "lab": 4}
assert sum(QUOTA.values()) == 70
byt = {t: [it for it in items if it["topic"] == t] for t in QUOTA}
NF = min(20, min(len(byt[t]) // q for t, q in QUOTA.items()))
forms = [[] for _ in range(NF)]
for t, q in QUOTA.items():
    pool = byt[t]
    groups = {d: [it for it in pool if it["diff"] == d] for d in (1, 2, 3)}
    # mix difficulties evenly: order by position within its difficulty group
    mixed = sorted(pool, key=lambda it: (groups[it["diff"]].index(it) + 0.5) / len(groups[it["diff"]]))
    take = mixed[:q * NF] if len(mixed) > q * NF else mixed
    # keep every hard item if possible: swap leftover hard items in for easy ones
    left = [it for it in mixed[q * NF:] if it["diff"] == 3]
    easy = [i for i, it in enumerate(take) if it["diff"] == 1]
    for h, i in zip(left, reversed(easy)):
        take[i] = h
    for k, it in enumerate(take):
        forms[k % NF].append(it["id"])
for k, f in enumerate(forms):
    random.Random(f"pgre-form-{k}").shuffle(f)
assert all(len(f) == 70 for f in forms) and len({i for f in forms for i in f}) == 70 * NF
txt = json.dumps(dict(topics=topics, items=items, forms=forms, built="2027-01-01"), ensure_ascii=False, indent=0)
assert chr(0x2014) not in txt, "em-dash found"
OUT.write_text("window.PGRE = " + txt + ";\n", encoding="utf-8")
print("bad items:", errs)
print("per topic:", dict(Counter(i["topic"] for i in items)))
print("difficulty:", dict(Counter(i["diff"] for i in items)))
print("answer letters:", dict(sorted(Counter(L[i["ans"]] for i in items).items())))
print("wrote", OUT, len(items), "items,", NF, "model tests")
