"""Build data.js for the GRE Practice App from the question modules."""
import json, random, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from q_quant import QUANT
from q_quant2 import QUANT2
from q_verbal import VERBAL, PASSAGES
from vocab import V as VOCAB
from q_quant_learn import L as QLEARN
from math_vocab import MV
from pron import P as PRON

_HERE = Path(__file__).resolve().parent
_CANDIDATES = [_HERE.parent / "GRE Practice App", _HERE.parent.parent / "general", _HERE.parent]  # local layout, repo layout (src/general), fallback
OUT = next(p for p in _CANDIDATES if (p / "index.html").exists()) / "data.js"
L = "ABCDEFGHI"

QDIFF = ("212211321121323" "212222121222221" "32333222" "121112222" "112"
         "323322322222333" "323321222312213" "22332233" "22321222" "1223")
assert len(QDIFF) == 100

def letters(s):
    return [L.index(x.strip()) for x in s.split(",")]

def parse_num(s):
    tok = s.split()[0]
    if "/" in tok:
        n, d = tok.split("/")
        return "frac", float(n) / float(d)
    return "ne", float(tok)

quant, groups = [], {}
gid = None
for i, it in enumerate(QUANT + QUANT2):
    t = it["type"]
    d = dict(id=f"Q{i+1:03d}", sec="quant", diff=int(QDIFF[i]),
             q=re.sub(r"<div class='box'>.*?</div>", "", it["q"]),
             solve=it["solve"], expl=it["expl"], bn=it["bn"], ansText=it["ans"])
    if "Data Interpretation" in t:
        if it.get("pre"):
            gid = f"D{len(groups)+1}"
            groups[gid] = dict(id=gid, html=it["pre"])
        d["group"] = gid
    if t.startswith("Quantitative Comparison"):
        d.update(kind="qc", opts=it["opts"], ans=letters(it["ans"]))
    elif t.startswith("Numeric"):
        kind, val = parse_num(it["ans"])
        d.update(kind=kind, val=val, unit="%" if "%</div>" in it["q"] else "")
        if d["id"] == "Q096":
            d["accept"] = [2.5, 2.3, 2.28]
    elif "ALL" in t or it.get("multi"):
        d.update(kind="ma", opts=it["opts"], ans=letters(it["ans"]))
    else:
        d.update(kind="mc", opts=it["opts"], ans=letters(it["ans"]))
    quant.append(d)

# Verbal: shuffle answer positions (seeded) so the key has no pattern
rng = random.Random(2026)
def shuffled(opts, ans):
    idx = list(range(len(opts)))
    rng.shuffle(idx)
    return [opts[j] for j in idx], sorted(idx.index(a) for a in ans)

verbal = []
for i, it in enumerate(VERBAL):
    d = dict(id=f"V{i+1:03d}", sec="verbal", kind=it["kind"], diff=it["diff"], q=it["q"],
             solve=it["solve"], expl=it["expl"], bn=it["bn"])
    if it.get("group"):
        d["group"] = it["group"]
    k = it["kind"]
    if k == "tc":
        bl, an = [], []
        for opts, a in zip(it["blanks"], it["ans"]):
            o, na = shuffled(opts, [a]); bl.append(o); an.append(na[0])
        d.update(blanks=bl, ans=an)
        if len(bl) == 1:
            d["ansText"] = bl[0][an[0]]
        else:
            d["ansText"] = ", ".join(f"({r}) {bl[n][an[n]]}" for n, r in zip(range(len(bl)), ["i", "ii", "iii"]))
    elif k == "sel":
        d.update(ans=it["ans"])
        sents = [s for p in PASSAGES[it["group"]]["paras"] for s in p]
        d["ansText"] = "Sentence " + str(it["ans"][0] + 1) + ": “" + re.sub("<.*?>", "", sents[it["ans"][0]]) + "”"
    else:
        o, na = shuffled(it["opts"], it["ans"])
        d.update(opts=o, ans=na)
        d["ansText"] = ", ".join(L[a] + ". " + re.sub("<.*?>", "", o[a]) for a in na)
    if k in ("tc", "se"):
        cols = d["blanks"] if k == "tc" else [d["opts"]]
        d["om"] = [[[w, VOCAB[w][0], VOCAB[w][1], PRON[w]] for w in col] for col in cols]
    verbal.append(d)

# ---- learning layer: Quant topics, concept, why-each-option, traps, math words ----
for n, d in enumerate(quant, 1):
    topic, sub, concept, why, traps, words = QLEARN[n]
    d.update(topic=topic, sub=sub, concept=concept)
    if why: d["why"] = why
    if traps: d["traps"] = traps
    d["words"] = [[w, MV[w][0], MV[w][1], MV[w][2]] for w in words]
# ---- Verbal topics (question types) ----
VT = {"tc": "Text Completion", "se": "Sentence Equivalence", "rc": "Reading Comprehension", "rcma": "Reading Comprehension", "sel": "Reading Comprehension"}
for d in verbal:
    if d["kind"] == "tc":
        d["topic"], d["sub"] = "Text Completion", f"{len(d['blanks'])}-blank"
    elif d.get("group", "").startswith("A"):
        d["topic"], d["sub"] = "Critical Reasoning", "Short argument"
    else:
        d["topic"], d["sub"] = VT[d["kind"]], {"rcma": "Select all that apply", "sel": "Select in passage"}.get(d["kind"], "Multiple choice" if d["kind"] != "se" else "Pairs of synonyms")

for gid_, p in PASSAGES.items():
    groups[gid_] = dict(id=gid_, paras=p["paras"], bn=p["bn"],
                        short=gid_.startswith("A"))

data = dict(quant=quant, verbal=verbal, groups=groups, built="2026-11-23")
txt = json.dumps(data, ensure_ascii=False, indent=0)
assert chr(0x2014) not in txt, "em-dash found"
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text("window.GRE_DATA = " + txt + ";\n", encoding="utf-8")

from collections import Counter
print("quant", len(quant), Counter(q["kind"] for q in quant), Counter(q["diff"] for q in quant))
print("verbal", len(verbal), Counter(q["kind"] for q in verbal), Counter(q["diff"] for q in verbal))
print("wrote", OUT)
