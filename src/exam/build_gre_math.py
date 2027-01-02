"""GRE Mathematics beta: one full model test (66 questions, 170 minutes). Writes ../../GRE/github/gre/math/data.js"""
import json, os, random

C = [  # (skill, question, options, index of right option, why)
 ("Calculus", "If f(x) = x² sin x, what is f′(0)?", ["0", "1", "−1", "2", "π"], 0, "f′(x) = 2x sin x + x² cos x, which is 0 at x = 0."),
 ("Calculus", "∫₀^π sin x dx =", ["0", "1", "2", "π", "−2"], 2, "[−cos x]₀^π = 1 + 1 = 2."),
 ("Calculus", "lim (1 + 2/x)ˣ as x → ∞ is", ["1", "2", "e", "e²", "∞"], 3, "(1 + a/x)ˣ → eᵃ, so the limit is e²."),
 ("Calculus", "∫₀¹ 1/(1 + x²) dx =", ["π/2", "π/4", "1", "ln 2", "π/3"], 1, "arctan 1 − arctan 0 = π/4."),
 ("Calculus", "d/dx [ln(cos x)] =", ["tan x", "−tan x", "cot x", "−sin x", "sec x"], 1, "(1/cos x)(−sin x) = −tan x."),
 ("Calculus", "lim (1 − cos x)/x² as x → 0 is", ["0", "1/2", "1", "2", "does not exist"], 1, "1 − cos x ≈ x²/2 near 0."),
 ("Calculus", "What is the area of the region between y = x and y = x² for 0 ≤ x ≤ 1?", ["1/2", "1/3", "1/6", "1/4", "2/3"], 2, "∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6."),
 ("Calculus", "∫₀¹ x² e^(x³) dx =", ["e − 1", "(e − 1)/3", "e/3", "(e + 1)/3", "1/3"], 1, "Let u = x³: (1/3)∫₀¹ eᵘ du = (e − 1)/3."),
 ("Calculus", "f(x) = x³ − 6x² + 9x has a local maximum. What is the local maximum value?", ["0", "1", "3", "4", "9"], 3, "f′ = 3(x − 1)(x − 3). Max at x = 1: f(1) = 4."),
 ("Calculus", "The coefficient of x³ in the Maclaurin series of e^(2x) is", ["2/3", "4/3", "8", "1/6", "8/3"], 1, "(2x)³/3! = 8x³/6, coefficient 4/3."),
 ("Calculus", "Σ (n = 1 to ∞) 1/(n(n + 1)) =", ["1/2", "1", "2", "ln 2", "diverges"], 1, "Telescoping: 1/n − 1/(n + 1) sums to 1."),
 ("Calculus", "Σ (n = 0 to ∞) (ln 3)ⁿ/n! =", ["ln 3", "3", "e³", "1/3", "e"], 1, "The series is e^(ln 3) = 3."),
 ("Calculus", "The region under y = √x for 0 ≤ x ≤ 4 is rotated about the x-axis. The volume is", ["4π", "8π", "16π", "32π/3", "2π"], 1, "π∫₀⁴ x dx = 8π."),
 ("Calculus", "If f(x, y) = x²y + e^(xy), then ∂f/∂x at (1, 1) is", ["2", "e", "2 + e", "1 + e", "2e"], 2, "f_x = 2xy + y e^(xy) = 2 + e at (1, 1)."),
 ("Calculus", "For f(x, y) = x² + y², the maximum rate of change at (1, 2) is", ["2", "4", "2√5", "5", "√5"], 2, "|∇f| = |(2, 4)| = √20 = 2√5."),
 ("Calculus", "∫₀¹ ∫₀ˣ y dy dx =", ["1/2", "1/3", "1/6", "1/4", "1"], 2, "Inner: x²/2. Then ∫₀¹ x²/2 dx = 1/6."),
 ("Calculus", "The arc length of y = (2/3)x^(3/2) from x = 0 to x = 3 is", ["14/3", "7", "16/3", "2", "6"], 0, "∫₀³ √(1 + x) dx = (2/3)(8 − 1) = 14/3."),
 ("Calculus", "If y′ = 2y and y(0) = 3, then y(1) =", ["6", "3e", "3e²", "e²", "9"], 2, "y = 3e^(2x), so y(1) = 3e²."),
 ("Calculus", "If y″ + y = 0, y(0) = 0 and y′(0) = 2, then y(π/2) =", ["0", "1", "2", "−2", "π"], 2, "y = 2 sin x, so y(π/2) = 2."),
 ("Calculus", "lim (eˣ − 1 − x)/x² as x → 0 is", ["0", "1/2", "1", "2", "∞"], 1, "eˣ = 1 + x + x²/2 + …"),
 ("Calculus", "∫₁^e x ln x dx =", ["(e² + 1)/4", "e²/4", "(e² − 1)/4", "e²/2", "1/4"], 0, "By parts: [x²ln x/2 − x²/4]₁^e = e²/4 + 1/4."),
 ("Calculus", "How many inflection points does f(x) = x⁴ − 6x² have?", ["0", "1", "2", "3", "4"], 2, "f″ = 12x² − 12 changes sign at x = ±1."),
 ("Calculus", "d/dx ∫₀^(x²) cos t dt =", ["cos x²", "2x cos x²", "sin x²", "2x sin x²", "cos 2x"], 1, "Chain rule with the fundamental theorem: cos(x²) · 2x."),
 ("Calculus", "The radius of convergence of Σ (x − 2)ⁿ/3ⁿ is", ["1", "2", "3", "1/3", "∞"], 2, "Geometric with ratio (x − 2)/3, so |x − 2| < 3."),
 ("Calculus", "Σ (n = 1 to ∞) (−1)ⁿ⁺¹/n =", ["0", "1", "ln 2", "π/4", "diverges"], 2, "This is the alternating harmonic series, ln 2."),
 ("Calculus", "For f(x) = x² on [1, 3], the number c given by the Mean Value Theorem is", ["1.5", "2", "2.5", "√5", "3"], 1, "f′(c) = (9 − 1)/2 = 4, so 2c = 4, c = 2."),
 ("Calculus", "∮ (−y dx + x dy) around the unit circle counterclockwise equals", ["0", "π", "2π", "4π", "1"], 2, "By Green's theorem it is 2 × (area π) = 2π."),
 ("Calculus", "The divergence of F = (x², y², z²) at (1, 1, 1) is", ["3", "6", "1", "0", "2"], 1, "2x + 2y + 2z = 6."),
 ("Calculus", "The area enclosed by r = 2 cos θ is", ["π/2", "π", "2π", "4π", "1"], 1, "It is a circle of radius 1."),
 ("Calculus", "lim x ln x as x → 0⁺ is", ["−∞", "−1", "0", "1", "∞"], 2, "Write ln x/(1/x) and use L'Hôpital: −x → 0."),
 ("Calculus", "The tangent line to y = x³ at x = 1 meets the y-axis at", ["−3", "−2", "−1", "1", "2"], 1, "Slope 3, line y = 3x − 2."),
 ("Calculus", "The maximum of xy subject to x + y = 10 is", ["20", "24", "25", "50", "100"], 2, "x = y = 5 gives 25."),
 ("Calculus", "∫₀^∞ e^(−2x) dx =", ["1/2", "1", "2", "e", "diverges"], 0, "[−e^(−2x)/2]₀^∞ = 1/2."),
 ("Linear algebra", "det [[1, 2], [3, 4]] =", ["−2", "2", "10", "−10", "0"], 0, "1·4 − 2·3 = −2."),
 ("Linear algebra", "A 3 × 3 matrix A has eigenvalues 1, 2 and 3. det(A) =", ["6", "5", "1", "3", "0"], 0, "The determinant is the product of the eigenvalues."),
 ("Linear algebra", "A 4 × 6 matrix has rank 3. The dimension of its null space is", ["1", "2", "3", "4", "6"], 2, "Rank-nullity: 6 − 3 = 3."),
 ("Linear algebra", "If A = [[2, 1], [1, 1]], the entry in row 1, column 2 of A⁻¹ is", ["1", "−1", "2", "−2", "1/2"], 1, "A⁻¹ = [[1, −1], [−1, 2]] since det A = 1."),
 ("Linear algebra", "Which of the following is a subspace of ℝ³?", ["{(x, y, z): x + 2y − z = 0}", "{(x, y, z): x + y = 1}", "{(x, y, z): x ≥ 0}", "{(x, y, z): xy = 0}", "{(x, y, z): z = 1}"], 0, "Only the plane through the origin is closed under addition and scaling."),
 ("Linear algebra", "T(x, y) = (x + y, x − y). By what factor does T change areas?", ["1", "2", "√2", "4", "0"], 1, "|det| = |−1 − 1| = 2."),
 ("Linear algebra", "How many real eigenvalues does the matrix of a 90° rotation of the plane have?", ["0", "1", "2", "3", "infinitely many"], 0, "Its eigenvalues are ±i."),
 ("Abstract algebra", "In the additive group ℤ₁₂, the order of 3 is", ["3", "4", "6", "12", "2"], 1, "12/gcd(3, 12) = 4."),
 ("Abstract algebra", "How many generators does a cyclic group of order 12 have?", ["2", "4", "6", "11", "12"], 1, "φ(12) = 4."),
 ("Abstract algebra", "The order of the symmetric group S₄ is", ["4", "12", "16", "24", "64"], 3, "4! = 24."),
 ("Abstract algebra", "Every group of order 7 is", ["cyclic", "non-abelian", "isomorphic to S₃", "trivial", "of exponent 49"], 0, "A group of prime order is cyclic."),
 ("Abstract algebra", "How many units does the ring ℤ₁₀ have?", ["2", "4", "5", "8", "10"], 1, "1, 3, 7, 9 are coprime to 10."),
 ("Number theory", "gcd(84, 126) =", ["14", "21", "42", "84", "6"], 2, "84 = 2²·3·7, 126 = 2·3²·7, gcd 42."),
 ("Number theory", "2¹⁰ mod 11 =", ["0", "1", "2", "10", "5"], 1, "Fermat's little theorem: 2¹⁰ ≡ 1 (mod 11)."),
 ("Number theory", "How many positive divisors does 360 have?", ["12", "18", "20", "24", "36"], 3, "360 = 2³·3²·5, (3+1)(2+1)(1+1) = 24."),
 ("Algebra", "x³ − 2x + 1 = 0 has the root 1. The sum of its other two roots is", ["1", "−1", "0", "2", "−2"], 1, "All three roots sum to 0, so the other two sum to −1."),
 ("Algebra", "(1 + i)⁸ =", ["8", "16", "16i", "−16", "256"], 1, "(1 + i)² = 2i, so (2i)⁴ = 16."),
 ("Real analysis", "Which sequence converges?", ["(1 + 1/n)ⁿ", "(−1)ⁿ", "n sin n", "ln n", "nⁿ/n!"], 0, "(1 + 1/n)ⁿ → e. The others diverge."),
 ("Real analysis", "The supremum of {1 − 1/n : n = 1, 2, 3, …} is", ["0", "1/2", "1", "2", "it has none"], 2, "Values approach 1 but never reach it."),
 ("Real analysis", "If f is continuous on [0, 1], which must be true?", ["f attains a maximum on [0, 1]", "f is differentiable", "f is increasing", "f(0) = f(1)", "f is a polynomial"], 0, "Extreme value theorem."),
 ("Real analysis", "How many real solutions does x⁵ + x − 1 = 0 have?", ["0", "1", "2", "3", "5"], 1, "The function is strictly increasing and changes sign once."),
 ("Real analysis", "Which set is uncountable?", ["the real numbers in (0, 1)", "the rationals", "the integers", "finite binary strings", "algebraic numbers"], 0, "Cantor's diagonal argument."),
 ("Topology", "Which subset of ℝ is compact?", ["[0, 1]", "(0, 1)", "[0, ∞)", "ℚ ∩ [0, 1]", "ℤ"], 0, "Closed and bounded (Heine-Borel)."),
 ("Probability", "Three fair coins are tossed. P(at least one head) =", ["1/2", "3/4", "7/8", "1/8", "3/8"], 2, "1 − (1/2)³ = 7/8."),
 ("Probability", "The expected value of one roll of a fair six-sided die is", ["3", "3.5", "4", "21", "6"], 1, "(1 + … + 6)/6 = 3.5."),
 ("Discrete math", "How many distinct arrangements of the letters of LEVEL are there?", ["20", "30", "60", "120", "24"], 1, "5!/(2!·2!) = 30."),
 ("Discrete math", "The complete graph K₆ has how many edges?", ["6", "12", "15", "30", "36"], 2, "C(6, 2) = 15."),
 ("Discrete math", "How many subsets does a 5-element set have?", ["10", "25", "31", "32", "120"], 3, "2⁵ = 32."),
 ("Discrete math", "The binary number 1011₂ equals", ["9", "10", "11", "13", "1011"], 2, "8 + 2 + 1 = 11."),
 ("Logic", "The negation of \"for every x, P(x)\" is", ["there exists x with not P(x)", "for every x, not P(x)", "there exists x with P(x)", "no x has P(x)", "P(x) for some x only"], 0, "¬∀x P(x) ≡ ∃x ¬P(x)."),
 ("Complex analysis", "The residue of 1/(z(z − 1)) at z = 0 is", ["1", "−1", "0", "2", "1/2"], 1, "Near 0 the function is (1/z)·1/(z − 1) → residue 1/(0 − 1) = −1."),
 ("Complex analysis", "∮ dz/z over the circle |z| = 2, counterclockwise, equals", ["0", "πi", "2πi", "4πi", "2π"], 2, "Cauchy integral formula: 2πi."),
 ("Geometry", "The distance from (1, 2, 3) to the plane x + y + z = 0 is", ["√3", "2√3", "6", "3", "6√3"], 1, "|1 + 2 + 3|/√3 = 6/√3 = 2√3."),
]
assert len(C) == 66, len(C)
items = []
for k, (skill, q, opts, a, why) in enumerate(C):
    order = list(range(5)); random.Random(f"gremath{k}").shuffle(order)
    items.append({"skill": skill, "q": q, "opts": [opts[i] for i in order], "ans": order.index(a), "why": why})
from gen_gre_math import all_tests
SEC = lambda its: [{"name": "Mathematics", "minutes": 170, "intro": "66 questions. Each has five choices. There is no penalty for guessing, so answer every question.", "items": its}]
TESTS = [{"name": "Model Test 1", "sections": SEC(items)}] + [{"name": f"Model Test {k}", "sections": SEC(its)} for k, its in enumerate(all_tests(items), 2)]
EXAM = {"tests": TESTS, "beta": False, "id": "gre-math", "title": "GRE Mathematics Test", "short": "GRE Math", "version": "2027.01.01.1",
        "intro": "Twenty full model tests in the format of the GRE Mathematics Subject Test, each with about 66 multiple-choice questions in 2 hours 50 minutes, about half calculus, a quarter algebra and a quarter other topics. No calculator.",
        "scoreNote": "This is a raw count of correct answers, not an official scaled score (200 to 990).",
        "sections": [{"name": "Mathematics", "minutes": 170, "intro": "66 questions. Each has five choices. There is no penalty for guessing, so answer every question.", "items": items}]}
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "GRE", "github", "gre", "math", "data.js")
open(out, "w", encoding="utf-8").write("window.EXAM = " + json.dumps(EXAM, ensure_ascii=False) + ";\n")
print("wrote", out, len(items))
