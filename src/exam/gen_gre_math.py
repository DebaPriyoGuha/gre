"""Generate GRE Mathematics model tests 2-20 from exact templates (answers computed with fractions, so they are always right).
Each test: 33 calculus, 17 algebra, 16 other topics = 66 questions."""
import random, math, re
from fractions import Fraction as F

def fs(x):
    x = F(x)
    if x.denominator == 1: return str(x.numerator).replace("-", "−")
    return (("−" if x < 0 else "") + f"{abs(x.numerator)}/{x.denominator}")

def options(right, wrongs, rng, fmt=fs):
    """5 distinct options as strings; right first in list given back with index after shuffle."""
    seen, out = set(), []
    for v in [right] + list(wrongs):
        s = fmt(v) if not isinstance(v, str) else v
        if s not in seen: seen.add(s); out.append(s)
    k = 1
    while len(out) < 5:
        v = (F(right) + k) if not isinstance(right, str) else f"{right} + {k}"
        s = fmt(v) if not isinstance(v, str) else v
        if s not in seen: seen.add(s); out.append(s)
        k = -k if k > 0 else -k + 1
    out = out[:5]; order = list(range(5)); rng.shuffle(order)
    return [out[i] for i in order], order.index(0)

SUP = str.maketrans("0123456789-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻")
def sup(n): return str(n).translate(SUP)
def poly(a, n): return ("" if a == 1 else str(a)) + "x" + (sup(n) if n != 1 else "")

# ---- calculus templates: each returns (skill, q, right, wrongs, why) ----
def c_deriv(r):
    a, n, k = r.randint(2, 6), r.randint(2, 5), r.randint(1, 3)
    v = a * n * k ** (n - 1)
    return "Calculus", f"If f(x) = {poly(a, n)}, what is f′({k})?", v, [a * k ** n, a * n * k ** n, a * (n - 1) * k ** (n - 1), v + a], f"f′(x) = {a * n}x{sup(n - 1)}, so f′({k}) = {v}."
def c_int(r):
    c, n, b = r.randint(1, 6), r.randint(1, 4), r.randint(1, 3)
    v = F(c * b ** (n + 1), n + 1)
    return "Calculus", f"∫₀^{b} {poly(c, n)} dx =", v, [F(c * b ** n), F(c * b ** (n + 1), n), F(c * n * b ** (n - 1)), v * 2], f"[{fs(F(c, n + 1))}x{sup(n + 1)}]₀^{b} = {fs(v)}."
def c_sinlim(r):
    a, b = r.randint(2, 9), r.randint(2, 9)
    while a == b: b = r.randint(2, 9)
    v = F(a, b)
    return "Calculus", f"lim (sin {a}x)/({b}x) as x → 0 is", v, [F(b, a), F(a * b), F(1), F(0)], f"sin {a}x ≈ {a}x near 0, so the limit is {a}/{b}."
def c_elim(r):
    a = r.randint(2, 7)
    return "Calculus", f"lim (1 + {a}/x)ˣ as x → ∞ is", f"e{sup(a)}", [f"e", f"{a}e", f"e{sup(a + 1)}", "1"], f"(1 + a/x)ˣ → eᵃ, so e{sup(a)}."
def c_cubic(r):
    p = r.randint(1, 4)
    v = 2 * p ** 3
    return "Calculus", f"What is the local maximum value of f(x) = x³ − {3 * p * p}x?", v, [-v, p ** 3, 0, 3 * p ** 3], f"f′ = 3x² − {3 * p * p} = 0 at x = ±{p}. The maximum is at x = −{p}: f(−{p}) = {v}."
def c_area(r):
    k = r.randint(2, 6)
    v = F(k ** 3, 6)
    return "Calculus", f"What is the area of the region between y = {k}x and y = x² for 0 ≤ x ≤ {k}?", v, [F(k ** 3, 3), F(k ** 3, 2), F(k ** 2, 6), F(k ** 3)], f"∫₀^{k} ({k}x − x²) dx = {k}³/2 − {k}³/3 = {fs(v)}."
def c_log(r):
    a = r.randint(2, 6)
    return "Calculus", f"∫₀^{a} 2x/(1 + x²) dx =", f"ln {1 + a * a}", [f"ln {a}", f"{1 + a * a}", f"2 ln {a}", f"ln {a * a}"], f"Let u = 1 + x²: the integral is ln(1 + x²) from 0 to {a} = ln {1 + a * a}."
def c_tangent(r):
    n = r.randint(2, 7)
    return "Calculus", f"The tangent line to y = x{sup(n)} at x = 1 meets the y-axis at", 1 - n, [n - 1, -n, 1, n], f"Slope {n} through (1, 1): y = {n}x − {n - 1}, so the y-intercept is {1 - n}."
def c_geom(r):
    q = r.randint(2, 9)
    v = F(q, q - 1)
    return "Calculus", f"Σ (n = 0 to ∞) (1/{q})ⁿ =", v, [F(1, q - 1), F(q), F(q + 1, q), F(1)], f"Geometric series: 1/(1 − 1/{q}) = {fs(v)}."
def c_taylor(r):
    a, k = r.randint(2, 4), r.randint(2, 4)
    v = F(a ** k, math.factorial(k))
    return "Calculus", f"The coefficient of x{sup(k)} in the Maclaurin series of e^({a}x) is", v, [F(a ** k), F(a, math.factorial(k)), F(1, math.factorial(k)), F(a ** k, k)], f"({a}x){sup(k)}/{k}! gives {fs(v)}."
def c_radius(r):
    b, c = r.randint(2, 9), r.randint(1, 5)
    return "Calculus", f"The radius of convergence of Σ (x − {c})ⁿ/{b}ⁿ is", b, [c, F(1, b), b + c, 1], f"Geometric with ratio (x − {c})/{b}, so |x − {c}| < {b}."
def c_ode(r):
    a, c = r.randint(2, 5), r.randint(2, 6)
    return "Calculus", f"If y′ = {a}y and y(0) = {c}, then y(1) =", f"{c}e{sup(a)}", [f"e{sup(a)}", f"{c * a}", f"{c}e", f"{a}e{sup(c)}"], f"y = {c}e^({a}x), so y(1) = {c}e{sup(a)}."
def c_partial(r):
    a, b = r.randint(2, 6), r.randint(2, 6)
    return "Calculus", f"If f(x, y) = x{sup(a)}y{sup(b)}, then ∂f/∂x at (1, 1) is", a, [b, a * b, a + b, 1], f"f_x = {a}x{sup(a - 1)}y{sup(b)} = {a} at (1, 1)."
def c_double(r):
    a, b = r.randint(1, 4), r.randint(1, 4)
    v = F(a * a * b * b, 4)
    return "Calculus", f"∫₀^{b} ∫₀^{a} xy dx dy =", v, [F(a * b), F(a * a * b * b, 2), F(a * b, 4), F(a * a * b * b)], f"(∫₀^{a} x dx)(∫₀^{b} y dy) = ({a}²/2)({b}²/2) = {fs(v)}."
def c_volume(r):
    a = r.randint(2, 8)
    v = F(a * a, 2)
    return "Calculus", f"The region under y = √x for 0 ≤ x ≤ {a} is rotated about the x-axis. The volume is", f"{fs(v)}π", [f"{fs(F(a * a))}π", f"{fs(F(a, 2))}π", f"{fs(v)}", f"{fs(F(a ** 3, 3))}π"], f"π∫₀^{a} x dx = π{a}²/2 = {fs(v)}π."
def c_mvt(r):
    p = r.randint(0, 4); q = p + 2 * r.randint(1, 3)
    v = F(p + q, 2)
    return "Calculus", f"For f(x) = x² on [{p}, {q}], the number c given by the Mean Value Theorem is", v, [F(p + q), F(q - p, 2), F(q), F(p * q)], f"f′(c) = ({q}² − {p}²)/({q} − {p}) = {p + q} = 2c, so c = {fs(v)}."
def c_explim(r):
    a = r.randint(2, 9)
    return "Calculus", f"lim (e^({a}x) − 1)/x as x → 0 is", a, [1, 0, F(1, a), a * a], f"e^({a}x) ≈ 1 + {a}x near 0."
def c_ftc(r):
    n, k = r.randint(1, 3), r.randint(1, 2)
    v = 2 * k ** (2 * n + 1)
    return "Calculus", f"If g(x) = ∫₀^(x²) t{sup(n)} dt, what is g′({k})?", v, [k ** (2 * n), 2 * k ** (2 * n), k ** (2 * n + 1), v * 2], f"g′(x) = (x²){sup(n)} · 2x = 2x{sup(2 * n + 1)}, so g′({k}) = {v}."
def c_polar(r):
    a = r.randint(2, 6)
    return "Calculus", f"The area enclosed by r = {2 * a} cos θ is", f"{a * a}π", [f"{2 * a}π", f"{4 * a * a}π", f"{a}π", f"{a * a}"], f"It is a circle of radius {a}, area {a * a}π."
def c_div(r):
    p = r.randint(2, 6)
    return "Calculus", f"The divergence of F = (x{sup(p)}, y{sup(p)}, z{sup(p)}) at (1, 1, 1) is", 3 * p, [p, 3, p ** 3, 3 * (p - 1)], f"{p}x{sup(p - 1)} + {p}y{sup(p - 1)} + {p}z{sup(p - 1)} = {3 * p}."
def c_green(r):
    a = r.randint(2, 5)
    return "Calculus", f"∮ (−y dx + x dy) around the circle x² + y² = {a * a}, counterclockwise, equals", f"{2 * a * a}π", [f"{a * a}π", f"{2 * a}π", "0", f"{4 * a * a}π"], f"Green's theorem: 2 × area = 2 × {a * a}π."
def c_improper(r):
    a = r.randint(2, 9)
    return "Calculus", f"∫₀^∞ e^(−{a}x) dx =", F(1, a), [F(a), F(0), F(1), F(-1, a)], f"[−e^(−{a}x)/{a}]₀^∞ = 1/{a}."
def c_ratiolim(r):
    a, b, c, d = r.randint(2, 9), r.randint(1, 9), r.randint(2, 9), r.randint(1, 9)
    while a == c: c = r.randint(2, 9)
    v = F(a, c)
    return "Calculus", f"lim ({a}n + {b})/({c}n + {d}) as n → ∞ is", v, [F(b, d), F(a + b, c + d), F(c, a), F(0)], f"Divide by n: the limit is {a}/{c}."
CALC = [c_deriv, c_int, c_sinlim, c_elim, c_cubic, c_area, c_log, c_tangent, c_geom, c_taylor, c_radius, c_ode, c_partial, c_double, c_volume, c_mvt, c_explim, c_ftc, c_polar, c_div, c_green, c_improper, c_ratiolim]

# ---- algebra templates ----
def phi(n): return sum(1 for k in range(1, n + 1) if math.gcd(k, n) == 1)
def a_det(r):
    a, b, c, d = [r.randint(-5, 7) for _ in range(4)]
    v = a * d - b * c
    return "Linear algebra", f"det [[{a}, {b}], [{c}, {d}]] =".replace("-", "−"), v, [a * d + b * c, b * c - a * d, a * b - c * d, a + d], f"{a}·{d} − {b}·{c} = {v}.".replace("-", "−")
def a_eigprod(r):
    e = r.sample(range(1, 7), 3); v = e[0] * e[1] * e[2]
    return "Linear algebra", f"A 3 × 3 matrix has eigenvalues {e[0]}, {e[1]} and {e[2]}. What is its determinant?", v, [sum(e), v * 2, e[0] * e[1], max(e)], "The determinant is the product of the eigenvalues."
def a_trace(r):
    e = r.sample(range(-3, 8), 3); v = sum(e)
    return "Linear algebra", f"A 3 × 3 matrix has eigenvalues {e[0]}, {e[1]} and {e[2]}. What is its trace?".replace("-", "−"), v, [e[0] * e[1] * e[2], v + 1, max(e), abs(v) + 2], "The trace is the sum of the eigenvalues."
def a_null(r):
    m, n = r.randint(3, 6), r.randint(4, 8); rk = r.randint(1, min(m, n) - 1)
    return "Linear algebra", f"A {m} × {n} matrix has rank {rk}. The dimension of its null space is", n - rk, [m - rk, rk, n, m], f"Rank-nullity: {n} − {rk} = {n - rk}."
def a_order(r):
    n = r.choice([8, 10, 12, 14, 15, 16, 18, 20, 24]); k = r.choice([x for x in range(2, n) if math.gcd(x, n) > 1])
    v = n // math.gcd(k, n)
    return "Abstract algebra", f"In the additive group ℤ{''.join('₀₁₂₃₄₅₆₇₈₉'[int(c)] for c in str(n))}, the order of {k} is", v, [k, n, math.gcd(k, n), n - k], f"{n}/gcd({k}, {n}) = {v}."
def a_gens(r):
    n = r.choice([9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 30])
    return "Abstract algebra", f"How many generators does a cyclic group of order {n} have?", phi(n), [n - 1, n // 2, 1, n], f"φ({n}) = {phi(n)}."
def a_sym(r):
    n = r.randint(3, 6)
    return "Abstract algebra", f"The order of the symmetric group S{''.join('₀₁₂₃₄₅₆₇₈₉'[int(c)] for c in str(n))} is", math.factorial(n), [n * n, 2 ** n, math.factorial(n - 1), n * (n - 1)], f"{n}! = {math.factorial(n)}."
def a_gcd(r):
    g = r.randint(4, 18); a, b = g * r.randint(2, 9), g * r.randint(2, 9)
    while math.gcd(a, b) != g or a == b: a, b = g * r.randint(2, 9), g * r.randint(2, 9)
    return "Number theory", f"gcd({a}, {b}) =", g, [a * b // g, g // 2 if g % 2 == 0 else g * 2, abs(a - b), math.gcd(a, b) * 3], f"Both are multiples of {g}, and {a // g} and {b // g} share no factor."
def a_powmod(r):
    p = r.choice([5, 7, 11, 13]); a = r.randint(2, p - 1); k = r.randint(10, 60)
    v = pow(a, k, p)
    return "Number theory", f"{a}{sup(k)} mod {p} =", v, [(v + 1) % p, (v + 2) % p, (p - v) % p if (p - v) % p != v else (v + 3) % p, 0 if v else 1], f"By Fermat, {a}{sup(p - 1)} ≡ 1 (mod {p}); {k} mod {p - 1} = {k % (p - 1)}, so the result is {v}."
def a_divisors(r):
    a, b, c = r.randint(1, 4), r.randint(0, 3), r.randint(0, 2)
    N = 2 ** a * 3 ** b * 5 ** c; v = (a + 1) * (b + 1) * (c + 1)
    return "Number theory", f"How many positive divisors does {N} have?", v, [a + b + c, v + 2, v * 2, (a + 1) * (b + 1)], f"{N} = 2{sup(a)}·3{sup(b)}·5{sup(c)}, so ({a}+1)({b}+1)({c}+1) = {v}."
def a_cplx(r):
    k = r.randint(2, 6); v = (2j) ** k
    s = (lambda z: (f"{int(z.real)}" if z.imag == 0 else f"{int(z.imag)}i").replace("-", "−"))(v)
    return "Algebra", f"(1 + i){sup(2 * k)} =", s, [f"{2 ** k}", f"−{2 ** k}", f"{2 ** k}i", f"−{2 ** k}i", f"{2 ** (2 * k)}"], f"(1 + i)² = 2i, so (2i){sup(k)} = {s}."
def a_roots(r):
    b = r.randint(-7, 7) or 3; c, d = r.randint(-9, 9), r.randint(-9, 9)
    def t(x, s): return ("+ " if x >= 0 else "− ") + str(abs(x)) + s
    return "Algebra", f"The sum of the roots of x³ {t(b, 'x²')} {t(c, 'x')} {t(d, '')} = 0 is", -b, [b, c, -d, d], "By Vieta, the sum of the roots is −(coefficient of x²)."
def a_units(r):
    n = r.choice([8, 9, 10, 12, 14, 15, 18, 20])
    return "Abstract algebra", f"How many units (invertible elements) does the ring ℤ{''.join('₀₁₂₃₄₅₆₇₈₉'[int(c)] for c in str(n))} have?", phi(n), [n - 1, n // 2, n, phi(n) + 1], f"The units are the numbers coprime to {n}: φ({n}) = {phi(n)}."
ALG = [a_det, a_eigprod, a_trace, a_null, a_order, a_gens, a_sym, a_gcd, a_powmod, a_divisors, a_cplx, a_roots, a_units]

# ---- other topics ----
def o_heads(r):
    n = r.randint(2, 6); v = 1 - F(1, 2 ** n)
    return "Probability", f"{n} fair coins are tossed. P(at least one head) =", v, [F(1, 2 ** n), F(n, 2 ** n), F(1, 2), 1 - F(1, 2 ** (n - 1))], f"1 − (1/2){sup(n)} = {fs(v)}."
def o_choose(r):
    n = r.randint(6, 12); k = r.randint(2, 4); v = math.comb(n, k)
    return "Discrete math", f"In how many ways can {k} people be chosen from {n}?", v, [math.perm(n, k), n * k, math.comb(n, k - 1), n ** k], f"C({n}, {k}) = {v}."
def o_edges(r):
    n = r.randint(5, 12)
    return "Discrete math", f"How many edges does the complete graph K{''.join('₀₁₂₃₄₅₆₇₈₉'[int(c)] for c in str(n))} have?", n * (n - 1) // 2, [n * (n - 1), n, n * n, (n - 1) * (n - 2) // 2], f"C({n}, 2) = {n * (n - 1) // 2}."
def o_subsets(r):
    n = r.randint(4, 9)
    return "Discrete math", f"How many subsets does a {n}-element set have?", 2 ** n, [2 ** n - 1, n * n, 2 * n, math.factorial(n)], f"2{sup(n)} = {2 ** n}."
def o_binary(r):
    v = r.randint(9, 63); b = bin(v)[2:]
    return "Discrete math", f"The binary number {b}₂ equals", v, [v + 1, v - 1, int(b[::-1], 2) if int(b[::-1], 2) != v else v + 2, int(b)], f"Add the powers of 2: {v}."
def o_word(r):
    w = r.choice(["LEVEL", "BANANA", "PEPPER", "LETTER", "SUCCESS", "COOKIE", "PAPAYA", "ADDED"])
    from collections import Counter
    c = Counter(w); v = math.factorial(len(w))
    for x in c.values(): v //= math.factorial(x)
    return "Discrete math", f"How many distinct arrangements of the letters of {w} are there?", v, [math.factorial(len(w)), v * 2, v // 2 if v % 2 == 0 else v + 3, len(w) ** 2], f"{len(w)}! divided by the factorials of the repeated letters = {v}."
def o_die(r):
    n = r.choice([4, 6, 8, 10, 12, 20])
    return "Probability", f"The expected value of one roll of a fair {n}-sided die (faces 1 to {n}) is", F(n + 1, 2), [F(n, 2), F(n), F(n + 1), F(n - 1, 2)], f"(1 + … + {n})/{n} = {fs(F(n + 1, 2))}."
def o_plane(r):
    a, b, c = r.randint(1, 4), r.randint(1, 4), r.randint(1, 4)
    return "Geometry", f"The distance from ({a}, {b}, {c}) to the plane x + y + z = 0 is", f"{a + b + c}/√3", [f"{a + b + c}", f"√{a * a + b * b + c * c}", f"{a + b + c}/3", f"{a + b + c}√3"], f"|{a} + {b} + {c}|/√3 = {a + b + c}/√3."
def o_residue(r):
    a, b = r.randint(-4, 5), r.randint(-4, 5)
    while a == b: b = r.randint(-4, 5)
    v = F(1, a - b)
    return "Complex analysis", f"The residue of 1/((z − {a})(z − {b})) at z = {a} is".replace("− -", "+ ").replace("-", "−"), v, [F(1, b - a), F(a - b), F(0), F(1)], f"1/(z − {b}) at z = {a} gives 1/({a} − {b}) = {fs(v)}.".replace("-", "−")
def o_cauchy(r):
    k = r.randint(2, 4)
    return "Complex analysis", f"∮ {k}/z dz over the circle |z| = 1, counterclockwise, equals", f"{2 * k}πi", ["0", f"{k}πi", f"2πi", f"{2 * k}π"], f"{k} × 2πi = {2 * k}πi."
OTHER = [o_heads, o_choose, o_edges, o_subsets, o_binary, o_word, o_die, o_plane, o_residue, o_cauchy]


# =====================================================================
# Extension (2027-01): many more templates, several at the hardest real
# GRE Mathematics level, so that 20 full tests come out with no repeat.
# Every answer is computed (exact fractions or brute force).
# =====================================================================
SUB = str.maketrans("0123456789", "₀₁₂₃₄₅₆₇₈₉")
def subs(n): return str(n).translate(SUB)
def vec(v): return "(" + ", ".join(fs(x) for x in v) + ")"
def mat(M): return "[" + ", ".join("[" + ", ".join(fs(x) for x in row) + "]" for row in M) + "]"
def dot(u, v): return sum(a * b for a, b in zip(u, v))
def cross(u, v): return [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
def terms(ts):
    """[(coef, monomial)] -> '3x² − 2x + 1' (coef 1 hidden unless constant)."""
    out = ""
    for c, m in ts:
        c = F(c)
        if c == 0: continue
        a = abs(c); body = (fs(a) if (a != 1 or m == "") else "") + m
        out += (("−" if c < 0 else "") + body) if not out else ((" − " if c < 0 else " + ") + body)
    return out or "0"
def rad(v):
    """Simplified √v for a rational v ≥ 0, e.g. 8 -> 2√2, 1/2 -> √2/2."""
    v = F(v); n, d = v.numerator * v.denominator, v.denominator
    s, m, k = 1, n, 2
    while k * k <= m:
        while m % (k * k) == 0: m //= k * k; s *= k
        k += 1
    c = F(s, d)
    if m == 1 or n == 0: return fs(c if n else 0)
    return ("" if c.numerator == 1 else str(c.numerator)) + "√" + str(m) + ("" if c.denominator == 1 else "/" + str(c.denominator))
def pis(k, u="π"):
    """k·π as text, e.g. 3/2 -> 3π/2, −1 -> −π."""
    k = F(k)
    if k == 0: return "0"
    a = abs(k)
    return ("−" if k < 0 else "") + ("" if a.numerator == 1 else str(a.numerator)) + u + ("" if a.denominator == 1 else "/" + str(a.denominator))
def radx(v2):
    """Extra square-root distractors around √v2."""
    v2 = F(v2); return [rad(2 * v2), rad(v2 / 2), rad(4 * v2), rad(v2 + 1), rad(v2 + 2), rad(v2 / 4)]
def pix(v, u="π"):
    v = F(v); return [pis(2 * v, u), pis(v / 2, u), pis(3 * v, u), pis(v + 1, u), pis(-v, u), pis(v / 3, u)]
def divisors(n): return [d for d in range(1, n + 1) if n % d == 0]
def ndiv(n): return len(divisors(n))
def pfac(n):
    out, p = {}, 2
    while p * p <= n:
        while n % p == 0: out[p] = out.get(p, 0) + 1; n //= p
        p += 1
    if n > 1: out[n] = out.get(n, 0) + 1
    return out
def isprime(n): return n > 1 and all(n % p for p in range(2, int(n ** 0.5) + 1))
def lcm(a, b): return a * b // math.gcd(a, b)
def mord(a, n):
    k, x = 1, a % n
    while x != 1: x = x * a % n; k += 1
    return k
def rank(M):
    A = [[F(x) for x in row] for row in M]; rk, col, rows, cols = 0, 0, len(A), len(A[0])
    while rk < rows and col < cols:
        piv = next((i for i in range(rk, rows) if A[i][col] != 0), None)
        if piv is None: col += 1; continue
        A[rk], A[piv] = A[piv], A[rk]
        for i in range(rows):
            if i != rk and A[i][col] != 0:
                f = A[i][col] / A[rk][col]; A[i] = [a - f * b for a, b in zip(A[i], A[rk])]
        rk += 1; col += 1
    return rk
def det(M):
    A = [[F(x) for x in row] for row in M]; n, s = len(A), F(1)
    for c in range(n):
        piv = next((i for i in range(c, n) if A[i][c] != 0), None)
        if piv is None: return F(0)
        if piv != c: A[c], A[piv] = A[piv], A[c]; s = -s
        s *= A[c][c]
        for i in range(c + 1, n):
            f = A[i][c] / A[c][c]; A[i] = [a - f * b for a, b in zip(A[i], A[c])]
    return s
def mul(A, B): return [[sum(A[i][k] * B[k][j] for k in range(len(B))) for j in range(len(B[0]))] for i in range(len(A))]
def Zn(n): return "ℤ" + subs(n)
def xp(n, v="x"): return v if n == 1 else v + sup(n)
def near_ints(right, lo, hi, r, k=4):
    c = [x for x in range(lo, hi + 1) if x != right]; c.sort(key=lambda x: (abs(x - right), x))
    c = c[:k + 2]; r.shuffle(c); return c[:k]

COMBOS = [(), (0,), (1,), (2,), (0, 1), (0, 2), (1, 2), (0, 1, 2)]
CNAME = {(): "none of them", (0,): "I only", (1,): "II only", (2,): "III only", (0, 1): "I and II only",
         (0, 2): "I and III only", (1, 2): "II and III only", (0, 1, 2): "I, II and III"}
def roman(r, skill, intro, gens):
    """Real-exam style I/II/III item. gens: functions r -> (statement, truth, reason)."""
    st = [g(r) for g in r.sample(gens, 3)]
    truth = tuple(i for i, s in enumerate(st) if s[1])
    q = intro + "".join(f"<br>{R} {s[0]}" for R, s in zip(("I.", "II.", "III."), st))
    why = " ".join(f"{R} is {'true' if s[1] else 'false'}. {s[2]}" for R, s in zip(("I", "II", "III"), st))
    return skill, q, CNAME[truth], r.sample([CNAME[c] for c in COMBOS if c != truth], 4), why

# ------------------------- new calculus templates -------------------------
def c_lhop(r):
    a = r.randint(1, 9); ax = "x" if a == 1 else f"{a}x"; ex = "eˣ" if a == 1 else f"e^({a}x)"; k = r.randrange(6)
    if k == 0: e, v, w, s = f"(sin {ax} − {ax})/x³", F(-a ** 3, 6), [F(a ** 3, 6), F(-a ** 3, 3), F(-a, 6), 0, F(-a ** 3, 2)], "sin u = u − u³/6 + …"
    elif k == 1: e, v, w, s = f"(tan {ax} − {ax})/x³", F(a ** 3, 3), [F(-a ** 3, 3), F(a ** 3, 6), F(a, 3), 0, F(a ** 3, 2)], "tan u = u + u³/3 + …"
    elif k == 2: e, v, w, s = f"({ex} − 1 − {ax})/x²", F(a * a, 2), [F(a * a), F(a, 2), F(1, 2), 0, F(a * a, 6)], "eᵘ = 1 + u + u²/2 + …"
    elif k == 3: e, v, w, s = f"(1 − cos {ax})/x²", F(a * a, 2), [F(a * a), F(a, 2), F(1, 2), 0, F(-a * a, 2)], "cos u = 1 − u²/2 + …"
    elif k == 4: e, v, w, s = f"(ln(1 + {ax}) − {ax})/x²", F(-a * a, 2), [F(a * a, 2), F(-a, 2), F(-a * a), 0, F(-a * a, 3)], "ln(1 + u) = u − u²/2 + …"
    else: e, v, w, s = f"(arctan {ax} − {ax})/x³", F(-a ** 3, 3), [F(a ** 3, 3), F(-a ** 3, 6), F(-a, 3), 0, F(-a ** 3, 2)], "arctan u = u − u³/3 + …"
    return "Calculus", f"lim {e} as x → 0 is", v, w, f"Use the Maclaurin series with u = {ax}. {s}, so the limit is {fs(v)}."

def c_series2(r):
    q = r.randint(2, 9); k = r.randrange(4); lo = "1"
    if k == 0: e, v, w, s = f"n/{q}ⁿ", F(q, (q - 1) ** 2), [F(q, q - 1), F(1, q - 1), F(1, (q - 1) ** 2), F(q * q, (q - 1) ** 2)], "Σ n xⁿ = x/(1 − x)²"
    elif k == 1: e, v, w, s = f"n²/{q}ⁿ", F(q * (q + 1), (q - 1) ** 3), [F(q, (q - 1) ** 2), F(q * q, (q - 1) ** 3), F(q * (q + 1), (q - 1) ** 2), F(q + 1, (q - 1) ** 3)], "Σ n² xⁿ = x(1 + x)/(1 − x)³"
    elif k == 2: e, v, w, s = f"(−1)ⁿ⁺¹ n/{q}ⁿ", F(q, (q + 1) ** 2), [F(q, (q - 1) ** 2), F(-q, (q + 1) ** 2), F(1, q + 1), F(q, q + 1)], "Σ (−1)ⁿ⁺¹ n xⁿ = x/(1 + x)²"
    else: lo = "0"; e, v, w, s = f"(n + 1)(n + 2)/{q}ⁿ", F(2 * q ** 3, (q - 1) ** 3), [F(q ** 3, (q - 1) ** 3), F(2 * q * q, (q - 1) ** 2), F(2 * q, (q - 1) ** 3), F(2 * q ** 3, (q - 1) ** 2)], "Σ (n + 1)(n + 2) xⁿ = 2/(1 − x)³"
    return "Calculus", f"Σ (n = {lo} to ∞) {e} =", v, w, f"Differentiate the geometric series. {s}, and x = 1/{q} gives {fs(v)}."

def c_gamma(r):
    k = r.randrange(3)
    if k == 0:
        n, a = r.randint(1, 5), r.randint(1, 6); ex = "e^(−x)" if a == 1 else f"e^(−{a}x)"; v = F(math.factorial(n), a ** (n + 1))
        return "Calculus", f"∫₀^∞ {xp(n)} {ex} dx =", v, [F(math.factorial(n), a ** n), F(math.factorial(n - 1), a ** (n + 1)), F(1, a ** (n + 1)), F(math.factorial(n + 1), a ** (n + 1)), F(n, a)], f"Integrating by parts {n} times gives n!/a^(n+1) = {math.factorial(n)}/{a ** (n + 1)} = {fs(v)}."
    if k == 1:
        m = r.randint(1, 9); v = F(-1, (m + 1) ** 2)
        return "Calculus", f"∫₀¹ {xp(m)} ln x dx =", v, [F(1, (m + 1) ** 2), F(-1, m + 1), F(-1, (m + 2) ** 2), F(-1, m * (m + 1))], f"By parts with u = ln x, the boundary term is 0 and what is left is −∫₀¹ x{sup(m)}/{m + 1} dx = −1/{(m + 1) ** 2}."
    a = r.randint(1, 9); ex = "e^(−x²)" if a == 1 else f"e^(−{a}x²)"; v = F(1, 2 * a)
    return "Calculus", f"∫₀^∞ x {ex} dx =", v, [F(1, a), F(a, 2), F(1, 4 * a), F(2, a)], f"Let u = {a}x². The integral is (1/{2 * a})∫₀^∞ e^(−u) du = {fs(v)}."

def c_lagr(r):
    if r.random() < 0.5:
        p, q, m = r.randint(1, 3), r.randint(1, 3), r.randint(1, 4); s = (p + q) * m
        v = (p * m) ** p * (q * m) ** q
        return "Calculus", f"What is the maximum value of {xp(p)}{xp(q, 'y')} for x > 0 and y > 0 with x + y = {s}?", v, [F(s, 2) ** (p + q), (q * m) ** p * (p * m) ** q, (p * m) ** p, m ** (p + q) * p * q, s ** (p + q)], f"Maximize {p} ln x + {q} ln y with Lagrange multipliers. Then x/{p} = y/{q}, so x = {p * m}, y = {q * m} and the maximum is {v}."
    a, b = r.sample(range(1, 7), 2); R = r.randint(1, 5)
    return "Calculus", f"What is the maximum value of {terms([(a, 'x'), (b, 'y')])} on the circle x² + y² = {R * R}?", rad(R * R * (a * a + b * b)), [rad(a * a + b * b), R * (a + b), rad(R * (a * a + b * b)), rad(F(R * R * (a + b) ** 2, 2)), rad(R ** 4 * (a * a + b * b))] + radx(R * R * (a * a + b * b)), f"By Cauchy-Schwarz the maximum is {R}·√({a}² + {b}²) = {rad(R * R * (a * a + b * b))}, reached when (x, y) is parallel to ({a}, {b})."

def c_polarint(r):
    k = r.randrange(3); R = r.randint(1, 4)
    if k == 0:
        j = r.randint(1, 3); n = 2 * j + 2; v = F(R ** n, j + 1); pw = "(x² + y²)" + (sup(j) if j > 1 else "")
        return "Calculus", f"∬ {pw} dA over the disk x² + y² ≤ {R * R} equals", pis(v), [pis(F(2 * R ** (2 * j + 1), 2 * j + 1)), pis(F(R ** n, n)), pis(2 * v), fs(v), pis(F(R ** n, 2 * j + 1))], f"In polar coordinates the integral is 2π∫₀^{R} r{sup(2 * j)}·r dr = 2π·{R}{sup(n)}/{n} = {pis(v)}."
    if k == 1:
        j = r.randint(1, 2); n = 2 * j + 3; v = F(4 * R ** n, n); pw = "(x² + y² + z²)" + (sup(j) if j > 1 else "")
        return "Calculus", f"∭ {pw} dV over the ball x² + y² + z² ≤ {R * R} equals", pis(v), [pis(F(4 * R ** (2 * j + 1), 2 * j + 1)), pis(F(4 * R ** n, 3)), pis(F(2 * R ** n, n)), pis(F(R ** n, n)), pis(F(16 * R ** n, 3 * n))], f"In spherical coordinates the integral is 4π∫₀^{R} ρ{sup(2 * j)}·ρ² dρ = 4π·{R}{sup(n)}/{n} = {pis(v)}."
    R = r.randint(1, 6); s = R * R
    return "Calculus", f"∬ e^(−(x² + y²)) dA over the disk x² + y² ≤ {s} equals", f"π(1 − e^(−{s}))", [f"2π(1 − e^(−{s}))", f"(π/2)(1 − e^(−{s}))", f"πe^(−{s})", f"π(e^({s}) − 1)", "π"], f"In polar form 2π∫₀^{R} e^(−r²) r dr = π[−e^(−r²)]₀^{R} = π(1 − e^(−{s}))."

def c_arcl(r):
    k = r.randrange(4)
    if k == 0:
        m = r.randint(2, 9); v = F(m * m - 1, 2 * m)
        return "Calculus", f"What is the length of the curve y = cosh x from x = 0 to x = ln {m}?", v, [F(m * m + 1, 2 * m), F(m * m - 1, m), F((m - 1) ** 2, 2 * m), F(m - 1, m)], f"√(1 + sinh²x) = cosh x, so the length is sinh(ln {m}) = ({m} − 1/{m})/2 = {fs(v)}."
    if k == 1:
        a, b, c = r.choice([(3, 4, 5), (4, 3, 5), (5, 12, 13), (12, 5, 13), (6, 8, 10), (8, 6, 10), (8, 15, 17), (15, 8, 17), (7, 24, 25), (24, 7, 25), (9, 12, 15), (12, 9, 15), (20, 21, 29), (21, 20, 29)])
        return "Calculus", f"What is the length of the helix r(t) = ({a} cos t, {a} sin t, {b}t) for 0 ≤ t ≤ 2π?", pis(2 * c), [pis(2 * (a + b)), pis(2 * a), pis(c), pis(2 * b), pis(4 * c)], f"|r′(t)| = √({a}² + {b}²) = {c}, so the length is 2π·{c} = {pis(2 * c)}."
    a = r.randint(1, 9)
    if k == 2:
        return "Calculus", f"What is the total length of the astroid x = {a} cos³t, y = {a} sin³t, 0 ≤ t ≤ 2π?", 6 * a, [4 * a, 8 * a, 3 * a, 12 * a], f"|r′(t)| = 3·{a}|sin t cos t|, and ∫₀^(2π) 3·{a}|sin t cos t| dt = 4 × (3·{a}/2) = {6 * a}."
    return "Calculus", f"What is the length of one arch of the cycloid x = {a}(t − sin t), y = {a}(1 − cos t), 0 ≤ t ≤ 2π?", 8 * a, [pis(2 * a), 4 * a, 6 * a, pis(4 * a)], f"|r′(t)| = {a}√(2 − 2 cos t) = {2 * a}|sin(t/2)|, and ∫₀^(2π) {2 * a} sin(t/2) dt = {8 * a}."

def c_flux(r):
    k = r.randrange(3)
    if k == 0:
        a, b, c = [r.randint(1, 5) for _ in range(3)]; p, q, s = [r.randint(1, 4) for _ in range(3)]
        v = (a + b + c) * p * q * s
        return "Calculus", f"What is the outward flux of F = ({xp(1) if a == 1 else f'{a}x'}, {'y' if b == 1 else f'{b}y'}, {'z' if c == 1 else f'{c}z'}) through the surface of the box [0, {p}] × [0, {q}] × [0, {s}]?", v, [a * b * c * p * q * s, (a + b + c) * (p + q + s), p * q * s, 2 * v], f"By the divergence theorem the flux is (div F)(volume) = {a + b + c} × {p * q * s} = {v}."
    R = r.randint(1, 5)
    if k == 1:
        v = F(12 * R ** 5, 5)
        return "Calculus", f"What is the outward flux of F = (x³, y³, z³) through the sphere x² + y² + z² = {R * R}?", pis(v), [pis(F(4 * R ** 5, 5)), pis(4 * R ** 3), pis(F(12 * R ** 5, 3)), pis(F(4 * R ** 3, 3)), pis(12 * R ** 4)] + pix(v), f"div F = 3(x² + y² + z²). In spherical coordinates ∭ 3ρ² dV = 3·4π·{R}⁵/5 = {pis(v)}."
    a, b, c = [r.randint(1, 4) for _ in range(3)]; v = F(4 * (a + b + c) * R ** 3, 3)
    return "Calculus", f"What is the outward flux of F = ({terms([(a, 'x'), (1, 'y²')])}, {terms([(b, 'y'), (1, 'z²')])}, {terms([(c, 'z'), (1, 'x²')])}) through the sphere x² + y² + z² = {R * R}?", pis(v), [pis(F(4 * R ** 3, 3)), pis(4 * (a + b + c) * R * R), pis(4 * (a + b + c) * R ** 3), pis(F((a + b + c) * R ** 3, 3)), pis(F(4 * a * b * c * R ** 3, 3))] + pix(v), f"div F = {a + b + c} is constant, so the flux is {a + b + c} × (4/3)π·{R}³ = {pis(v)}."

def c_crit(r):
    if r.random() < 0.7:
        s, b = r.randint(1, 5), r.randint(1, 9); v = -2 * s ** 3 - b * b
        f = terms([(1, "x³"), (-3 * s * s, "x"), (1, "y²"), (-2 * b, "y")])
        return "Calculus", f"What is the local minimum value of f(x, y) = {f}?", v, [2 * s ** 3 - b * b, -2 * s ** 3 + b * b, -s ** 3 - b * b, -2 * s ** 3, -3 * s ** 3 - b * b], f"f_x = 3x² − {3 * s * s} = 0 and f_y = 2y − {2 * b} = 0 give (±{s}, {b}). f_xx = 6x and f_yy = 2, so ({s}, {b}) is the minimum and (−{s}, {b}) is a saddle. f({s}, {b}) = {v}."
    a = r.randint(1, 9); v = -a ** 3
    return "Calculus", f"What is the local minimum value of f(x, y) = {terms([(1, 'x³'), (1, 'y³'), (-3 * a, 'xy')])}?", v, [0, a ** 3, -3 * a ** 3, -2 * a ** 3, -a * a], f"The critical points are (0, 0) (a saddle, since the Hessian determinant is −{9 * a * a}) and ({a}, {a}) (a minimum). f({a}, {a}) = {a ** 3} + {a ** 3} − {3 * a ** 3} = {v}."

def c_implicit(r):
    k, p, q = r.choice([1, 3]), r.randint(1, 4), r.randint(1, 4); c = p * p + k * p * q + q * q
    v = F(-(2 * p + k * q), k * p + 2 * q)
    return "Calculus", f"The curve x² + {'' if k == 1 else k}xy + y² = {c} passes through ({p}, {q}). What is dy/dx at this point?", v, [F(2 * p + k * q, k * p + 2 * q), F(-(2 * p + k * q), 2 * q), F(-(k * p + 2 * q), 2 * p + k * q), F(-p, q), F(-(2 * p), k * p + 2 * q)], f"Differentiate implicitly. 2x + {k}y + {k}xy′ + 2yy′ = 0, so y′ = −(2x + {k}y)/({k}x + 2y) = {fs(v)}."

def c_nderiv(r):
    k = r.randrange(3)
    if k == 0:
        j, a = r.randint(1, 3), r.randint(1, 4); n = r.randint(j + 1, j + 4); f = math.factorial
        v = f(n) * a ** (n - j) // f(n - j); ex = "eˣ" if a == 1 else f"e^({a}x)"
        return "Calculus", f"If f(x) = {xp(j)}{ex}, what is f⁽{sup(n)}⁾(0)?", v, [a ** (n - j), f(n) * a ** (n - j), f(n) // f(n - j), a ** n * f(n) // f(n - j), 0], f"f(x) = Σ {a}ᵐxᵐ⁺{sup(j)}/m!. The x{sup(n)} coefficient is {a}{sup(n - j)}/{n - j}!, and f⁽{sup(n)}⁾(0) = {n}! × that = {v}."
    if k == 1:
        m, a = r.randint(1, 4), r.randint(1, 5); f = math.factorial; v = f(2 * m) * a ** m
        return "Calculus", f"If f(x) = 1/(1 − {'' if a == 1 else a}x²), what is f⁽{sup(2 * m)}⁾(0)?", v, [a ** m, f(2 * m), f(m) * a ** m, f(2 * m) * a ** (2 * m), 0], (f"f(x) = Σ {a}ᵏx²ᵏ. The x{sup(2 * m)} coefficient is {a}{sup(m)}, so f⁽{sup(2 * m)}⁾(0) = {2 * m}!·{a}{sup(m)} = {v}." if a > 1 else f"f(x) = Σ x²ᵏ. The x{sup(2 * m)} coefficient is 1, so f⁽{sup(2 * m)}⁾(0) = {2 * m}! = {v}.")
    n, a = r.choice([3, 5, 7, 9]), r.randint(2, 5); v = (-1) ** ((n - 1) // 2) * a ** n
    return "Calculus", f"If f(x) = sin({a}x), what is f⁽{sup(n)}⁾(0)?", v, [-v, a ** n * math.factorial(n), 0, a ** (n - 1), -a ** (n - 1)], f"Each derivative brings a factor {a} and cycles sin → cos → −sin → −cos. At 0 this gives (−1)^({(n - 1) // 2})·{a}{sup(n)} = {v}."

def c_riem(r):
    k = r.randrange(3)
    if k == 0:
        p = r.randint(1, 9); top = "(1 + 2 + … + n)/n²" if p == 1 else f"(1{sup(p)} + 2{sup(p)} + … + n{sup(p)})/n{sup(p + 1)}"
        return "Calculus", f"lim {top} as n → ∞ is", F(1, p + 1), [F(1, p), 1, 0, F(1, p + 2), F(p, p + 1)], f"It is the Riemann sum (1/n)Σ (k/n){sup(p)} for ∫₀¹ x{sup(p)} dx = 1/{p + 1}."
    a = r.randint(1, 9)
    if k == 1:
        right = "ln 2" if a == 1 else f"ln({a + 1}/{a})"
        return "Calculus", f"lim Σ (k = 1 to n) 1/({'' if a == 1 else a}n + k) as n → ∞ is", right, ["0", "1" if a == 1 else f"1/{a}", f"1/{a + 1}", f"ln({a + 2}/{a + 1})", f"ln {a + 1}"], f"Write it as (1/n)Σ 1/({a} + k/n), a Riemann sum for ∫₀¹ dx/({a} + x) = {right}."
    a = r.randint(1, 6)
    if a == 1: right, w = "π/4", ["π/2", "1", "ln 2", "π/8"]
    else: right, w = f"(arctan {a})/{a}", [f"arctan {a}", f"{a} arctan {a}", f"(arctan {a})/{a * a}", "π/4"]
    return "Calculus", f"lim Σ (k = 1 to n) n/(n² + {'' if a == 1 else a * a}k²) as n → ∞ is", right, w, f"Write it as (1/n)Σ 1/(1 + {a * a}(k/n)²), a Riemann sum for ∫₀¹ dx/(1 + {a * a}x²) = {right}."

CALC += [c_lhop, c_series2, c_gamma, c_lagr, c_polarint, c_arcl, c_flux, c_crit, c_implicit, c_nderiv, c_riem]

# ------------------------- new algebra templates -------------------------
def a_rank(r):
    while True:
        rk = r.randint(1, 3)
        B = [[r.randint(-2, 2) for _ in range(rk)] for _ in range(3)]; C = [[r.randint(-2, 3) for _ in range(4)] for _ in range(rk)]
        A = mul(B, C)
        if all(any(row) for row in A) and max(abs(x) for row in A for x in row) <= 12: break
    k = rank(A)
    if r.random() < 0.5:
        return "Linear algebra", f"Let A = {mat(A)}. What is the dimension of the null space of A?", 4 - k, [x for x in range(5) if x != 4 - k], f"Row reduction leaves {k} nonzero rows, so rank A = {k}. By rank-nullity the null space has dimension 4 − {k} = {4 - k}."
    return "Linear algebra", f"Let A = {mat(A)}. What is the rank of A?", k, [x for x in range(5) if x != k], f"Row reduction leaves {k} nonzero rows, so rank A = {k}."

def a_aIbJ(r):
    n, a, b = r.randint(3, 7), r.randint(1, 5), r.choice([-2, -1, 1, 2, 3, 4])
    if a + n * b == 0: b = 1
    lead = f"Let J be the {n} × {n} matrix with every entry 1, and let A = {terms([(a, 'I'), (b, 'J')])}."
    eig = f"J has eigenvalue {n} once and 0 ({n - 1} times), so A has eigenvalues {fs(a + n * b)} (once) and {a} ({n - 1} times)."
    k = r.randrange(3)
    if k == 0:
        v = a ** (n - 1) * (a + n * b)
        return "Linear algebra", lead + " What is det A?", v, [a ** n + n * b, (a + b) ** n, a ** (n - 1) * (a + b), a ** n, a ** n * (a + n * b)], eig + f" det A = {a}{sup(n - 1)}·({fs(a + n * b)}) = {fs(v)}."
    if k == 1:
        v = F(n - 1, a) + F(1, a + n * b)
        return "Linear algebra", lead + " What is the trace of A⁻¹?", v, [F(n, a + b) if a + b else F(n, a + 1), F(n, a), F(n - 1, a), F(1, a + n * b), F(n, a + n * b)], eig + f" A⁻¹ has eigenvalues 1/{fs(a + n * b)} and 1/{a}, so the trace is {fs(v)}."
    v = (n - 1) * a * a + (a + n * b) ** 2
    return "Linear algebra", lead + " What is the trace of A²?", v, [n * (a + b) ** 2, (n * a + n * b) ** 2, n * a * a + n * b * b, n * a * a + n * n * b * b, (n - 1) * a * a + (a + b) ** 2], eig + f" The trace of A² is the sum of their squares, {n - 1}·{a * a} + {(a + n * b) ** 2} = {v}."

def a_cayley(r):
    if r.random() < 0.5:
        while True:
            p, q, d = [r.choice([x for x in range(-6, 7) if x]) for _ in range(3)]
            if len({abs(p), abs(q), abs(d)}) == 3: break
        cp = terms([(1, "λ³"), (-p, "λ²"), (q, "λ"), (-d, "")])
        if r.random() < 0.5: nm, v, w = "y", F(-p, d), [F(p, d), F(-p), F(-d, p), F(q, d), F(-p, q)]
        else: nm, v, w = "z", F(q, d), [F(-q, d), F(q), F(d, q), F(-p, d), F(q, p)]
        return "Linear algebra", f"A 3 × 3 matrix A has characteristic polynomial {cp}, and A⁻¹ = xA² + yA + zI. What is {nm}?", v, w, f"By Cayley-Hamilton {terms([(1, 'A³'), (-p, 'A²'), (q, 'A')])} = {fs(d)}I, so A({terms([(1, 'A²'), (-p, 'A'), (q, 'I')])}) = {fs(d)}I. Divide by {fs(d)}. So x = {fs(F(1, d))}, y = {fs(F(-p, d))} and z = {fs(F(q, d))}."
    while True:
        a, b, c, d = [r.randint(-4, 5) for _ in range(4)]
        t, D = a + d, a * d - b * c
        if (b or c) and t and D and t * t != D: break
    if r.random() < 0.5: nm, v, w = "s", t * t - D, [t * t + D, t, t ** 3, t * t - 2 * D, -t * D]
    else: nm, v, w = "t", -t * D, [t * D, -D, -D * D, D - t, t * t - D]
    return "Linear algebra", f"Let A = {mat([[a, b], [c, d]])}. Then A³ = sA + tI for numbers s and t. What is {nm}?", v, w, f"tr A = {fs(t)} and det A = {fs(D)}. Cayley-Hamilton gives A² = {fs(t)}A − ({fs(D)})I, so A³ = (tr² − det)A − (tr·det)I. Hence s = {fs(t * t - D)} and t = {fs(-t * D)}."

def a_innerpoly(r):
    if r.random() < 0.6:
        a, b = r.randint(1, 9), r.randint(1, 9); v = F(3 * a + 2 * b, 6 * a + 3 * b)
        return "Linear algebra", f"On polynomials use the inner product ⟨f, g⟩ = ∫₀¹ f(x)g(x) dx. For which c is x − c orthogonal to {terms([(a, ''), (b, 'x')])}?", v, [F(1, 2), F(3 * a + 2 * b, 6 * a + 6 * b), F(6 * a + 3 * b, 3 * a + 2 * b), F(a + b, 2 * a + b), F(b, a + b)], f"⟨x − c, {a} + {b}x⟩ = {a}/2 + {b}/3 − c({a} + {b}/2) = 0, so c = {fs(v)}."
    m, n = sorted(r.sample(range(0, 6), 2)); mono = lambda k: "1" if k == 0 else xp(k)
    v = rad(F((2 * m + 1) * (2 * n + 1), (m + n + 1) ** 2))
    return "Linear algebra", f"With the inner product ⟨f, g⟩ = ∫₀¹ f(x)g(x) dx, what is the cosine of the angle between {mono(m)} and {mono(n)}?", v, [fs(F(1, m + n + 1)), rad(F((2 * m + 1) * (2 * n + 1), m + n + 1)), fs(F((2 * m + 1) * (2 * n + 1), (m + n + 1) ** 2)), rad(F((m + 1) * (n + 1), (m + n + 1) ** 2))], f"⟨x{sup(m)}, x{sup(n)}⟩ = 1/{m + n + 1}, ‖x{sup(m)}‖² = 1/{2 * m + 1}, ‖x{sup(n)}‖² = 1/{2 * n + 1}. So cos θ = √({2 * m + 1}·{2 * n + 1})/{m + n + 1} = {v}."

def a_gram(r):
    a, b = r.randint(1, 6), r.randint(2, 6); c = r.choice([x for x in range(-a * b + 1, a * b) if x])
    s, t = r.choice([-3, -2, -1, 1, 2, 3]), r.choice([-3, -2, 2, 3])
    v = s * s * a * a + 2 * s * t * c + t * t * b * b
    return "Linear algebra", f"In a real inner product space ‖u‖ = {a}, ‖v‖ = {b} and ⟨u, v⟩ = {fs(c)}. What is ‖{terms([(s, 'u'), (t, 'v')])}‖²?", v, [s * s * a * a + t * t * b * b, s * s * a * a + s * t * c + t * t * b * b, (s * a + t * b) ** 2, s * a * a + t * b * b + 2 * s * t * c, v + 2 * abs(c)], f"Expand. ‖su + tv‖² = s²‖u‖² + 2st⟨u, v⟩ + t²‖v‖² = {s * s * a * a} + ({fs(2 * s * t * c)}) + {t * t * b * b} = {fs(v)}."

def a_proj(r):
    while True:
        u = [r.randint(-3, 3) for _ in range(3)]; v = [r.randint(-3, 4) for _ in range(3)]
        uu, uv, vv = dot(u, u), dot(u, v), dot(v, v)
        if uu and uv and uu * vv != uv * uv: break
    k = r.randrange(3)
    if k == 0:
        c = F(uv, uu)
        return "Linear algebra", f"The orthogonal projection of v = {vec(v)} onto the line spanned by u = {vec(u)} is cu. What is c?", c, [F(uv), F(uv, vv), F(uu, uv), -c, F(uv, uu * uu) if uu != 1 else c + 1], f"c = (u·v)/(u·u) = {uv}/{uu} = {fs(c)}.".replace("-", "−")
    if k == 1:
        right = rad(vv - F(uv * uv, uu))
        return "Linear algebra", f"What is the distance from the point {vec(v)} to the line through the origin spanned by {vec(u)}?", right, [rad(F(uv * uv, uu)), rad(vv), rad(uu * vv - uv * uv), rad(F(uu * vv - uv * uv, uu * uu)), rad(vv + F(uv * uv, uu))] + radx(vv - F(uv * uv, uu)), f"The squared distance is |v|² − (u·v)²/|u|² = {vv} − {uv * uv}/{uu} = {fs(vv - F(uv * uv, uu))}, so the distance is {right}."
    right = rad(F(uv * uv, uu))
    return "Linear algebra", f"What is the distance from the point {vec(v)} to the plane through the origin with normal vector {vec(u)}?", right, [fs(abs(uv)), rad(vv - F(uv * uv, uu)), fs(F(abs(uv), uu)), rad(vv), rad(F(uv * uv, uu * uu)) if uu != 1 else rad(uv * uv + 1)] + radx(F(uv * uv, uu)), f"The distance is |u·v|/|u| = {abs(uv)}/√{uu} = {right}."

def a_projmat(r):
    n = r.randint(3, 9); k = r.randint(1, n - 1); a, b = r.randint(1, 4), r.randint(1, 4)
    lead = f"P is the matrix of the orthogonal projection of ℝ{sup(n)} onto a subspace of dimension {k}."
    eig = f"P has eigenvalue 1 ({k} times) and 0 ({n - k} times)."
    f = r.randrange(3); M = terms([(a, "P"), (b, "I")])
    if f == 0:
        v = a * k + b * n
        return "Linear algebra", lead + f" What is the trace of {M}?", v, [a * k + b, a * n + b * n, (a + b) * k, a * k + b * k, a * n + b * k], eig + f" So {M} has eigenvalues {a + b} ({k} times) and {b} ({n - k} times), and the trace is {v}."
    if f == 1:
        v = (a + b) ** k * b ** (n - k)
        return "Linear algebra", lead + f" What is det({M})?", v, [(a + b) ** n, a ** k * b ** (n - k), (a + b) ** k, b ** n + a ** k, (a + b) ** (n - k) * b ** k], eig + f" So det = {a + b}{sup(k)}·{b}{sup(n - k)} = {v}."
    v = n - k
    return "Linear algebra", lead + " What is the rank of I − P?", v, [x for x in [k, n, n - k + 1, n - k - 1, 0] if x != v], f"I − P is the projection onto the orthogonal complement, which has dimension {n} − {k} = {v}."

def a_matdim(r):
    n = r.randint(2, 9)
    dg = "diag(" + (", ".join(str(i) for i in range(1, n + 1)) if n <= 4 else f"1, 2, …, {n}") + ")"
    S = [(f"real symmetric {n} × {n} matrices", n * (n + 1) // 2, "Choose the entries on and above the diagonal"),
         (f"real skew-symmetric {n} × {n} matrices", n * (n - 1) // 2, "The diagonal is 0 and the entries above it are free"),
         (f"real {n} × {n} matrices with trace 0", n * n - 1, "One linear condition on n² entries"),
         (f"real upper triangular {n} × {n} matrices", n * (n + 1) // 2, "The entries on and above the diagonal are free"),
         (f"real symmetric {n} × {n} matrices with trace 0", n * (n + 1) // 2 - 1, "n(n + 1)/2 free entries minus one condition"),
         (f"real {n} × {n} matrices that commute with {dg}", n, "A matrix commutes with a diagonal matrix with distinct entries exactly when it is diagonal"),
         (f"polynomials of degree at most {n} with p(1) = 0", n, f"{n + 1} coefficients and one independent condition"),
         (f"polynomials of degree at most {n} with p(1) = p(−1) = 0", n - 1, f"{n + 1} coefficients and two independent conditions"),
         (f"real {n} × {n} matrices in which every row sums to 0", n * n - n, "n independent conditions on n² entries"),
         (f"real symmetric {n} × {n} matrices in which every row sums to 0", n * (n - 1) // 2, "The map A ↦ A(1, …, 1)ᵀ from symmetric matrices onto ℝⁿ is onto, so n(n + 1)/2 − n remain")]
    d, v, why = r.choice(S)
    pool = sorted({x for x in [n * n, n * (n + 1) // 2, n * (n - 1) // 2, n * n - 1, n, n + 1, 2 * n, n * n - n, n * (n + 1) // 2 - 1, n - 1] if x != v and x >= 0})
    r.shuffle(pool)
    return "Linear algebra", f"What is the dimension of the vector space of {d}?", v, pool[:5], f"{why}, which gives {v}."

def a_subdim(r):
    n = r.randint(4, 12)
    if r.random() < 0.5:
        while True:
            a, b = r.randint(1, n - 1), r.randint(1, n - 1)
            if a + b > n: break
        v = a + b - n
        return "Linear algebra", f"W₁ and W₂ are subspaces of ℝ{sup(n)} with dim W₁ = {a} and dim W₂ = {b}. What is the smallest possible dimension of W₁ ∩ W₂?", v, [min(a, b), 0, abs(a - b), n - max(a, b), a + b - n + 1], f"dim(W₁ ∩ W₂) = {a} + {b} − dim(W₁ + W₂) ≥ {a + b} − {n} = {v}, and this is reached when W₁ + W₂ = ℝ{sup(n)}."
    while True:
        a, b = r.randint(1, n - 1), r.randint(1, n - 1); c = r.randint(0, min(a, b))
        if a + b - c <= n and c < min(a, b): break
    v = a + b - c
    return "Linear algebra", f"W₁ and W₂ are subspaces of ℝ{sup(n)} with dim W₁ = {a}, dim W₂ = {b} and dim(W₁ ∩ W₂) = {c}. What is dim(W₁ + W₂)?", v, [a + b, a + b + c, max(a, b), n, a + b - 2 * c], f"dim(W₁ + W₂) = dim W₁ + dim W₂ − dim(W₁ ∩ W₂) = {a} + {b} − {c} = {v}."

def a_speceig(r):
    L = r.sample(range(-3, 5), 3); p, q = r.randint(-4, 4), r.randint(-4, 4)
    while q == 0: q = r.randint(-4, 4)
    f = lambda x: x * x + p * x + q; fv = [f(x) for x in L]; M = terms([(1, "A²"), (p, "A"), (q, "I")])
    lead = f"A 3 × 3 matrix A has eigenvalues {fs(L[0])}, {fs(L[1])} and {fs(L[2])}."
    why = f"The eigenvalues of {M} are f(λ) = λ² {'+' if p >= 0 else '−'} {abs(p)}λ {'+' if q >= 0 else '−'} {abs(q)}, namely {', '.join(fs(x) for x in fv)}."
    if r.random() < 0.5:
        v = fv[0] * fv[1] * fv[2]; dA = L[0] * L[1] * L[2]
        return "Linear algebra", lead + f" What is det({M})?", v, [f(dA), sum(fv), dA ** 2 + p * dA + q ** 3, -v if v else 1, v + q], why + f" Their product is {fs(v)}."
    v = sum(fv); s = sum(L)
    return "Linear algebra", lead + f" What is the trace of {M}?", v, [f(s), v - 2 * q, sum(x * x for x in L) + p * s, s * s + p * s + 3 * q, v + 2 * q], why + f" Their sum is {fs(v)}."

def a_subgroups(r):
    k = r.randrange(3)
    if k == 0:
        n = r.choice([x for x in range(12, 101) if not isprime(x)]); v = ndiv(n)
        return "Abstract algebra", f"How many subgroups does the cyclic group {Zn(n)} have?", v, [phi(n), v - 1, v + 1, len(pfac(n)) + 1, v - 2], f"A cyclic group of order n has exactly one subgroup for each divisor of n, and {n} has {v} divisors."
    if k == 1:
        n = r.randint(10, 60); d = r.choice([x for x in divisors(n) if x > 1]); v = phi(d)
        return "Abstract algebra", f"How many elements of order {d} does {Zn(n)} have?", v, [n // d, d - 1, phi(n), d, phi(n // d) if phi(n // d) != v else v + 2], f"The elements of order {d} are the generators of the unique subgroup of order {d}, so there are φ({d}) = {v}."
    m, n = r.randint(2, 12), r.randint(2, 12)
    orders = {}
    for x in range(m):
        for y in range(n):
            o = lcm(m // math.gcd(x, m), n // math.gcd(y, n)); orders[o] = orders.get(o, 0) + 1
    d = r.choice([o for o in orders if o > 1]); v = orders[d]
    return "Abstract algebra", f"How many elements of order {d} does {Zn(m)} × {Zn(n)} have?", v, [phi(d), phi(d) ** 2, v + phi(d), math.gcd(m, n), 2 * v], f"(x, y) has order lcm(order of x, order of y). Counting the pairs whose orders have lcm {d} gives {v}."

def a_between(r):
    n = r.choice([24, 30, 36, 40, 48, 60, 72, 84, 90, 96, 120, 144, 180])
    if r.random() < 0.5:
        m = r.choice([x for x in divisors(n) if 1 < x < n])
        good = [x for x in divisors(n) if x % m == 0]
        bad = [x for x in range(2, n) if not (x % m == 0 and n % x == 0)]
        right = r.choice([x for x in good if m < x < n] or good)
        bm = [x for x in bad if x % m == 0] + [x for x in bad if n % x == 0]
        wr = r.sample(sorted(set(bm)), min(4, len(set(bm))))
        wr += r.sample([x for x in bad if x not in wr], 4 - len(wr))
        return "Abstract algebra", f"G is a group of order {n} and H is a subgroup of G of order {m}. Which of the following could be the order of a subgroup K with H ⊆ K ⊆ G?", right, wr, f"By Lagrange |H| divides |K| and |K| divides |G|. So |K| is a multiple of {m} that divides {n}. Of the choices only {right} fits, and in the cyclic group {Zn(n)} it occurs."
    m = r.choice([x for x in divisors(n) if 1 < x < n and ndiv(n // x) >= 4])
    good = [x for x in divisors(n) if x % m == 0]
    bad = [x for x in range(2, n) if not (x % m == 0 and n % x == 0) and (x % m == 0 or n % x == 0)]
    right = r.choice(bad)
    return "Abstract algebra", f"G is a group of order {n} and H is a subgroup of G of order {m}. Which of the following CANNOT be the order of a subgroup K with H ⊆ K ⊆ G?", right, r.sample(good, 4), f"By Lagrange |K| must be a multiple of {m} that divides {n}. {right} fails this. Every other choice occurs in the cyclic group {Zn(n)}."

def a_homs(r):
    k = r.randrange(3)
    if k == 0:
        m, n = r.randint(2, 40), r.randint(2, 40); g = math.gcd(m, n)
        return "Abstract algebra", f"How many group homomorphisms are there from {Zn(m)} to {Zn(n)}?", g, [lcm(m, n), min(m, n), 1 if g != 1 else 2, max(m, n), m * n], f"A homomorphism is fixed by the image a of 1, which must satisfy {m}a = 0 in {Zn(n)}. There are gcd({m}, {n}) = {g} such a."
    if k == 1:
        n = r.randint(2, 15); m = n * r.randint(2, 4) if r.random() < 0.8 else r.choice([x for x in range(4, 46) if x % n])
        v = phi(n) if m % n == 0 else 0
        return "Abstract algebra", f"How many homomorphisms from {Zn(m)} onto {Zn(n)} are there?", v, [x for x in [phi(n), n, math.gcd(m, n), phi(m), m // n if m % n == 0 else 1, 1, 0] if x != v][:5], (f"1 must go to a generator of {Zn(n)} and {n} divides {m}, so there are φ({n}) = {v}." if v else f"An onto map would make {n} divide {m}, which fails. So there are none.")
    while True:
        m, n = r.randint(4, 30), r.randint(4, 30); kk = r.randint(2, n - 1)
        if (kk * m) % n == 0: break
    v = sum(1 for x in range(m) if (kk * x) % n == 0)
    return "Abstract algebra", f"The map φ: {Zn(m)} → {Zn(n)}, φ(x) = {kk}x, is a well-defined homomorphism. What is the order of its kernel?", v, [n // math.gcd(kk, n), math.gcd(kk, n), math.gcd(kk, m), m // math.gcd(kk, m), m], f"The image is generated by {kk} in {Zn(n)}, so it has order {n}/gcd({kk}, {n}) = {n // math.gcd(kk, n)}. The kernel has order {m}/{n // math.gcd(kk, n)} = {v}."

def a_unitord(r):
    while True:
        n = r.randint(7, 60); a = r.randint(2, n - 2)
        if math.gcd(a, n) == 1 and mord(a, n) > 1: break
    v = mord(a, n); ds = [d for d in divisors(phi(n)) if d != v]; r.shuffle(ds)
    return "Number theory", f"What is the order of {a} in the group of units modulo {n} (the least k ≥ 1 with {a}ᵏ ≡ 1 (mod {n}))?", v, ds[:4] + [n - 1], f"The order divides φ({n}) = {phi(n)}. Checking the divisors, {a}{sup(v)} ≡ 1 (mod {n}) first at k = {v}."

def a_sqrt1(r):
    k = r.randrange(3)
    if k == 0: n = r.randint(8, 120); v = sum(1 for x in range(n) if x * x % n == 1); e, why = "x² = 1", "Count the solutions modulo each prime power and multiply (Chinese remainder theorem)."
    elif k == 1: n = r.randint(6, 120); v = sum(1 for x in range(n) if x * x % n == x); e, why = "x² = x", f"Idempotents of ℤn correspond to choosing 0 or 1 modulo each prime power, so there are 2 to the number of distinct primes of {n}."
    else: n = r.choice([x for x in range(8, 121) if any(e2 >= 2 for e2 in pfac(x).values())]); v = sum(1 for x in range(n) if x * x % n == 0); e, why = "x² = 0", f"x² ≡ 0 (mod {n}) exactly when x is a multiple of the least m with {n} | m²."
    return "Abstract algebra", f"How many elements x of the ring {Zn(n)} satisfy {e}?", v, near_ints(v, 0, 40, r, 4), why + f" The count is {v}."

def a_ringfacts(r):
    k = r.randrange(4)
    if k == 0:
        n = r.choice([x for x in range(6, 100) if not isprime(x)]); v = n - 1 - phi(n)
        return "Abstract algebra", f"How many nonzero zero divisors does the ring {Zn(n)} have?", v, [n - phi(n), phi(n), v - 1, n // 2, v + 1], f"Every nonzero non-unit of {Zn(n)} is a zero divisor. There are {n} − 1 − φ({n}) = {n - 1} − {phi(n)} = {v}."
    m, n = r.randint(2, 20), r.randint(2, 20)
    if k == 1:
        v = lcm(m, n)
        return "Abstract algebra", f"What is the characteristic of the ring {Zn(m)} × {Zn(n)}?", v, [m * n if m * n != v else m + n, math.gcd(m, n), max(m, n), 0, m + n + 1], f"The characteristic is the additive order of (1, 1), which is lcm({m}, {n}) = {v}."
    if k == 2:
        m, n = r.randint(4, 20), r.randint(4, 20); a, b = r.randint(1, m - 1), r.randint(1, n - 1)
        o1, o2 = m // math.gcd(a, m), n // math.gcd(b, n); v = lcm(o1, o2)
        return "Abstract algebra", f"What is the order of the element ({a}, {b}) in the group {Zn(m)} × {Zn(n)}?", v, [o1 * o2 if o1 * o2 != v else o1 + o2, lcm(m, n), max(o1, o2), m * n, math.gcd(o1, o2)], f"{a} has order {o1} in {Zn(m)} and {b} has order {o2} in {Zn(n)}. The order of the pair is lcm({o1}, {o2}) = {v}."
    v = phi(m) * phi(n)
    return "Abstract algebra", f"How many units does the ring {Zn(m)} × {Zn(n)} have?", v, [(m - 1) * (n - 1), phi(m) + phi(n), m * n - 1, phi(lcm(m, n)), v + 1], f"(a, b) is a unit exactly when a and b are units, so there are φ({m})φ({n}) = {phi(m)}·{phi(n)} = {v}."

def a_field(r):
    k = r.randrange(3)
    if k == 2:
        p = r.choice([2, 3, 5, 7, 11, 13, 17, 19, 23]); v = (p * p - p) // 2
        return "Abstract algebra", f"How many monic irreducible polynomials of degree 2 are there over the field ℤ{subs(p)}?", v, [p * p, p * (p - 1), (p * p + p) // 2, p * p - p - 1, p - 1], f"There are {p * p} monic quadratics. The reducible ones are (x − a)(x − b), which number {p} + {p * (p - 1) // 2} = {(p * p + p) // 2}. So {p * p} − {(p * p + p) // 2} = {v} are irreducible."
    q = r.choice([4, 8, 9, 16, 25, 27, 32, 49, 64, 81, 121, 125, 128, 169, 243, 256])
    if k == 0:
        v = phi(q - 1)
        return "Abstract algebra", f"The multiplicative group of the field with {q} elements is cyclic. How many generators does it have?", v, [q - 1, q - 2, (q - 1) // 2 if (q - 1) // 2 != v else q, phi(q), v + 1], f"The group is cyclic of order {q - 1}, so it has φ({q - 1}) = {v} generators."
    d = r.randint(2, 30); v = math.gcd(d, q - 1)
    return "Abstract algebra", f"How many elements x of the field with {q} elements satisfy x{sup(d)} = 1?", v, [x for x in [d, min(d, q - 1), math.gcd(d, q), 1, d - 1, v + 1] if x != v][:5], f"The nonzero elements form a cyclic group of order {q - 1}, which has exactly gcd({d}, {q - 1}) = {v} solutions of x{sup(d)} = 1."

def a_crt(r):
    if r.random() < 0.6:
        while True:
            m, n = r.randint(3, 13), r.randint(3, 13)
            if m != n and math.gcd(m, n) == 1: break
        a, b = r.randrange(m), r.randrange(n); M = m * n
        x = next(t for t in range(1, M + 1) if t % m == a and t % n == b)
        xs = next(t for t in range(1, M + 1) if t % m == b % m and t % n == a % n)
        return "Number theory", f"What is the smallest positive integer x with x ≡ {a} (mod {m}) and x ≡ {b} (mod {n})?", x, [x + M, xs, a + b if a + b != x else x + m, M - x if 0 < M - x != x else x + n, x + m * (1 if x + m != x + M else 2)], f"By the Chinese remainder theorem there is one solution modulo {M}. Checking numbers ≡ {a} (mod {m}) gives x = {x}."
    m1, m2, m3 = r.choice([(3, 4, 5), (3, 5, 7), (4, 5, 7), (5, 7, 9), (3, 7, 8), (5, 6, 7), (4, 7, 9), (3, 5, 8), (2, 5, 9)])
    a, b, c = r.randrange(m1), r.randrange(m2), r.randrange(m3); M = m1 * m2 * m3
    x = next(t for t in range(1, M + 1) if t % m1 == a and t % m2 == b and t % m3 == c)
    return "Number theory", f"What is the smallest positive integer x with x ≡ {a} (mod {m1}), x ≡ {b} (mod {m2}) and x ≡ {c} (mod {m3})?", x, [x + M, a + b + c if a + b + c != x else x + 1, x + m1 * m2, M - x if 0 < M - x != x else x + m3, x + m2 * m3], f"The moduli are pairwise coprime, so there is one solution modulo {M}, namely x = {x}."

def a_phi2(r):
    while True:
        p, q = sorted(r.sample([2, 3, 5, 7, 11, 13], 2)); a, b = r.randint(1, 3), r.randint(1, 3); N = p ** a * q ** b
        if N <= 3000: break
    if r.random() < 0.6:
        v = phi(N)
        return "Number theory", f"Let φ be Euler's totient function. What is φ({N})?", v, [N - 1, (p - 1) ** a * (q - 1) ** b, N - N // p - N // q, N // p * (p - 1), v // 2 if v // 2 != v else v + 2], f"{N} = {p}{sup(a)}·{q}{sup(b)}, so φ({N}) = {N}(1 − 1/{p})(1 − 1/{q}) = {v}."
    v = sum(divisors(N))
    return "Number theory", f"What is the sum of all positive divisors of {N}?", v, [N + 1, ndiv(N), v - N, (p ** (a + 1) - 1) // (p - 1) + (q ** (b + 1) - 1) // (q - 1), v + p], f"σ is multiplicative. σ({N}) = (1 + … + {p}{sup(a)})(1 + … + {q}{sup(b)}) = {(p ** (a + 1) - 1) // (p - 1)}·{(q ** (b + 1) - 1) // (q - 1)} = {v}."

def a_lastdig(r):
    if r.random() < 0.5:
        a = r.choice([x for x in range(3, 100) if math.gcd(x, 10) == 1]); k = r.randint(100, 2027); v = pow(a, k, 100)
        cands = [pow(a, k % 10, 100), pow(a, k % 20, 100), (a * k) % 100, pow(a % 10, k, 10), (v + 10) % 100, (v + 50) % 100, (v + 20) % 100, (100 - v) % 100]
        w = []
        for c in cands:
            s = f"{c:02d}"
            if s != f"{v:02d}" and s not in w: w.append(s)
        return "Number theory", f"What are the last two digits of {a}{sup(k)}?", f"{v:02d}", w[:5], f"gcd({a}, 100) = 1 and φ(100) = 40, so {a}⁴⁰ ≡ 1 (mod 100). {k} ≡ {k % 40} (mod 40), and {a}{sup(k % 40)} ≡ {v} (mod 100)."
    p = r.choice([7, 11, 13, 17, 19, 23, 29, 31]); a = r.choice([x for x in range(2, 60) if x % p]); k = r.randint(50, 2027); v = pow(a, k, p)
    return "Number theory", f"What is the remainder when {a}{sup(k)} is divided by {p}?", v, near_ints(v, 0, p - 1, r, 4), f"By Fermat {a}{sup(p - 1)} ≡ 1 (mod {p}). {k} ≡ {k % (p - 1)} (mod {p - 1}), so {a}{sup(k)} ≡ {a}{sup(k % (p - 1))} ≡ {v} (mod {p})."

PART = [1, 1, 2, 3, 5, 7, 11]
def a_abelian(r):
    while True:
        e = [r.randint(0, 5), r.randint(0, 4), r.randint(0, 3)]; N = 2 ** e[0] * 3 ** e[1] * 5 ** e[2]
        if N <= 20000 and sum(1 for x in e if x) >= 2 and max(e) >= 2: break
    v = PART[e[0]] * PART[e[1]] * PART[e[2]]; ee = [x for x in e if x]
    fac = "·".join(f"{p}{sup(x) if x > 1 else ''}" for p, x in zip((2, 3, 5), e) if x)
    return "Abstract algebra", f"Up to isomorphism, how many abelian groups of order {N} are there?", v, [ndiv(N), math.prod(ee), sum(PART[x] for x in ee), 2 ** len(ee), v + 1], f"{N} = {fac}. Abelian groups of order pᵏ correspond to partitions of k, so the count is the product of the partition numbers of the exponents, {v}."

def a_detprop(r):
    n, d, k = r.randint(2, 5), r.choice([x for x in range(-5, 6) if x]), r.randint(2, 3); f = r.randrange(4)
    lead = f"A is a {n} × {n} matrix with det A = {fs(d)}."
    if f == 0: e, v, w, why = f"{k}A", F(k ** n * d), [k * d, k ** n, k ** (n - 1) * d, n * k * d, k ** n + d], f"Scaling all {n} rows by {k} multiplies det by {k}{sup(n)}"
    elif f == 1: e, v, w, why = f"{k}A⁻¹", F(k ** n, d), [F(k, d), k ** n * d, F(d, k ** n), F(k ** (n - 1), d), F(k, d ** n)], f"det({k}A⁻¹) = {k}{sup(n)}/det A"
    elif f == 2: e, v, w, why = "adj A", F(d ** (n - 1)), [d ** n, d, d ** (n + 1), n * d, F(1, d)], f"A·adj A = (det A)I gives det(adj A) = (det A){sup(n - 1)}"
    else: e, v, w, why = f"{k}AᵀA²", F(k ** n * d ** 3), [k * d ** 3, k ** n * d * d, k ** n * d, k ** 3 * d ** 3, -k ** n * d ** 3], f"det({k}AᵀA²) = {k}{sup(n)}·det(Aᵀ)·(det A)² = {k}{sup(n)}(det A)³"
    return "Linear algebra", lead + f" What is det({e})?", v, w, why + f", which is {fs(v)}."

def _sym_orders(n):
    out = set()
    def go(rem, mx, cur):
        out.add(cur)
        for k in range(min(rem, mx), 1, -1): go(rem - k, k, lcm(cur, k))
    go(n, n, 1); return out
def _abelian_n(r):
    T = {4: "Groups of order p² are abelian.", 9: "Groups of order p² are abelian.", 25: "Groups of order p² are abelian.", 49: "Groups of order p² are abelian."}
    for n, (p, q) in {15: (3, 5), 33: (3, 11), 35: (5, 7), 51: (3, 17), 65: (5, 13), 69: (3, 23), 77: (7, 11), 85: (5, 17), 87: (3, 29), 91: (7, 13), 95: (5, 19)}.items():
        T[n] = f"{n} = {p}·{q} and {q} ≢ 1 (mod {p}), so every group of order {n} is cyclic."
    Fl = {n: f"The dihedral group of order {n} is not abelian." for n in range(6, 41, 2)}
    for n, (p, q) in {21: (3, 7), 39: (3, 13), 55: (5, 11), 57: (3, 19), 93: (3, 31)}.items():
        Fl[n] = f"{q} ≡ 1 (mod {p}), so a non-abelian semidirect product ℤ{subs(q)} ⋊ ℤ{subs(p)} of order {n} exists."
    Fl[27] = "The Heisenberg group over ℤ₃ has order 27 and is not abelian."
    if r.random() < 0.5: n = r.choice(sorted(T)); return f"Every group of order {n} is abelian.", True, T[n]
    n = r.choice(sorted(Fl)); return f"Every group of order {n} is abelian.", False, Fl[n]
def _g_cyc_prod(r):
    m, n = r.randint(2, 12), r.randint(2, 12); g = math.gcd(m, n)
    return f"{Zn(m)} × {Zn(n)} is cyclic.", g == 1, f"{Zn(m)} × {Zn(n)} is cyclic exactly when gcd({m}, {n}) = 1, and gcd({m}, {n}) = {g}."
def _g_cyclic_n(r):
    n = r.choice([x for x in range(4, 100) if not isprime(x)]); g = math.gcd(n, phi(n))
    return f"Every group of order {n} is cyclic.", g == 1, f"Every group of order n is cyclic exactly when gcd(n, φ(n)) = 1. Here gcd({n}, {phi(n)}) = {g}."
def _g_sym(r):
    n, k = r.randint(4, 8), r.randint(4, 15); ok = k in _sym_orders(n)
    return f"S{subs(n)} contains an element of order {k}.", ok, (f"Disjoint cycles with lengths of lcm {k} fit into {n} points." if ok else f"No set of cycle lengths with total at most {n} has lcm {k}.")
def _g_units(r):
    n = r.randint(5, 40); ok = any(mord(a, n) == phi(n) for a in range(1, n) if math.gcd(a, n) == 1)
    return f"The group of units of {Zn(n)} is cyclic.", ok, f"It is cyclic exactly when n is 2, 4, pᵏ or 2pᵏ (p an odd prime), and n = {n}."
def _g_sub(r):
    n, d = r.randint(4, 30), r.randint(2, 15)
    return f"{Zn(n)} has a subgroup of order {d}.", n % d == 0, f"A cyclic group of order {n} has a subgroup of order d exactly when d divides {n}."
def _g_onto(r):
    m, n = r.randint(4, 30), r.randint(2, 12)
    return f"There is a homomorphism from {Zn(m)} onto {Zn(n)}.", m % n == 0, f"An onto map needs {n} to divide {m}, and the map x ↦ x mod {n} works when it does."
def _g_alt(r):
    n = r.randint(3, 7)
    return f"The alternating group A{subs(n)} is simple.", n != 4, ("A₄ has the normal Klein four-subgroup." if n == 4 else ("A₃ has prime order 3." if n == 3 else f"Aₙ is simple for n ≥ 5."))
def a_group_rn(r):
    return roman(r, "Abstract algebra", "Which of the following statements are true?", [_abelian_n, _g_cyc_prod, _g_cyclic_n, _g_sym, _g_units, _g_sub, _g_onto, _g_alt])

def _l_eig(r):
    n = r.randint(2, 7)
    return f"Every real {n} × {n} matrix has a real eigenvalue.", n % 2 == 1, (f"The characteristic polynomial has odd degree {n}, so it has a real root." if n % 2 else "A block diagonal matrix of 90° rotations has no real eigenvalue.")
def _l_hom(r):
    m, n = r.sample(range(2, 8), 2)
    return f"Every homogeneous system of {m} linear equations in {n} unknowns has a nonzero solution.", m < n, ("There are more unknowns than equations, so the null space is not zero." if m < n else f"A system whose matrix has rank {n} has only the zero solution.")
def _l_dep(r):
    n, k = r.randint(2, 6), r.randint(2, 8)
    return f"Any {k} vectors in ℝ{sup(n)} are linearly dependent.", k > n, (f"ℝ{sup(n)} has dimension {n} < {k}." if k > n else f"The first {k} standard basis vectors are independent.")
def _l_detsum(r):
    n = r.randint(2, 5)
    return f"det(A + B) = det A + det B for all {n} × {n} matrices A and B.", False, f"A = B = I gives {2 ** n} on the left and 2 on the right."
def _l_nil(r):
    n = r.randint(2, 7)
    return f"If N is a nilpotent {n} × {n} matrix, then N{sup(n)} = 0.", True, f"The minimal polynomial xᵏ divides the characteristic polynomial x{sup(n)}."
def _l_diag(r):
    n = r.randint(2, 7)
    return f"A {n} × {n} matrix with {n} distinct eigenvalues is diagonalizable.", True, "Eigenvectors for distinct eigenvalues are independent, so they form a basis."
def _l_sq(r):
    n = r.randint(2, 7)
    return f"There is a real {n} × {n} matrix A with A² = −I.", n % 2 == 0, ("Blocks [[0, −1], [1, 0]] work." if n % 2 == 0 else f"det(A)² = det(−I) = (−1){sup(n)} = −1 is impossible.")
def _l_fixed(r):
    return r.choice([("If A and B are n × n matrices, then AB and BA have the same eigenvalues.", True, "AB and BA have the same characteristic polynomial."),
                     ("If A² = A, then A = 0 or A = I.", False, "The projection [[1, 0], [0, 0]] is a counterexample."),
                     ("Every real symmetric matrix has only real eigenvalues.", True, "This is the spectral theorem."),
                     ("Every orthogonal matrix has determinant 1.", False, "A reflection has determinant −1."),
                     ("Similar matrices have the same eigenvectors.", False, "They share eigenvalues, but the change of basis moves the eigenvectors."),
                     ("If AB = 0 for n × n matrices A and B, then A = 0 or B = 0.", False, "[[0, 1], [0, 0]] squared is 0."),
                     ("If A is invertible and Av = λv with v ≠ 0, then A⁻¹v = (1/λ)v.", True, "λ ≠ 0, and applying A⁻¹ to Av = λv gives it.")])
def a_linalg_rn(r):
    return roman(r, "Linear algebra", "Which of the following statements are true?", [_l_eig, _l_hom, _l_dep, _l_detsum, _l_nil, _l_diag, _l_sq, _l_fixed])

ALG += [a_rank, a_aIbJ, a_cayley, a_innerpoly, a_gram, a_proj, a_projmat, a_matdim, a_subdim, a_speceig, a_subgroups, a_between, a_homs, a_unitord, a_sqrt1, a_ringfacts, a_field, a_crt, a_phi2, a_lastdig, a_abelian, a_detprop, a_group_rn, a_linalg_rn]

# ------------------------- new "other topics" templates -------------------------
def o_supinf(r):
    if r.random() < 0.5:
        a, b = r.randint(1, 9), r.randint(1, 9); S = f"{{{'' if a == 1 else a}(−1)ⁿ + {b}/n : n = 1, 2, 3, …}}"
        if r.random() < 0.5:
            v = max(a + F(b, 2), F(b - a))
            return "Real analysis", f"What is the supremum of {S}?", v, [a + b, F(b - a) if F(b - a) != v else a + F(b, 2), a, a + F(b, 4), F(b)], f"Even n give {a} + {b}/n, largest at n = 2 ({fs(a + F(b, 2))}). Odd n give −{a} + {b}/n, largest at n = 1 ({fs(b - a)}). The supremum is {fs(v)}."
        return "Real analysis", f"What is the infimum of {S}?", -a, [F(b - a), a, 0, -a + F(b, 3), -a - 1], f"Odd n give −{a} + {b}/n, which decreases to −{a} without reaching it. Even n give values above {a}. The infimum is −{a}."
    while True:
        a, b, c, d = [r.randint(1, 9) for _ in range(4)]
        if a * d != b * c: break
    f1, lim, f2 = F(a + b, c + d), F(a, c), F(2 * a + b, 2 * c + d); inc = a * d > b * c
    S = f"{{({terms([(a, 'n'), (b, '')])})/({terms([(c, 'n'), (d, '')])}) : n = 1, 2, 3, …}}"
    if r.random() < 0.5: kind, v, o = "supremum", (lim if inc else f1), (f1 if inc else lim)
    else: kind, v, o = "infimum", (f1 if inc else lim), (lim if inc else f1)
    return "Real analysis", f"What is the {kind} of {S}?", v, [o, F(b, d), f2, F(a + b, c), F(a, c + d)], f"(ax + b)/(cx + d) has derivative sign of ad − bc = {a * d - b * c}, so the terms {'increase' if inc else 'decrease'} from {fs(f1)} toward {fs(lim)}. The {kind} is {fs(v)}."

def o_telescope(r):
    if r.random() < 0.6:
        a, b = sorted(r.sample(range(0, 8), 2)); H = sum(F(1, j) for j in range(a + 1, b + 1)); v = H / (b - a)
        fa = "n" if a == 0 else f"(n + {a})"
        return "Real analysis", f"Σ (n = 1 to ∞) 1/({fa}(n + {b})) =", v, [F(1, b - a), H, F(1, (a + 1) * (b + 1)), F(1, (b - a) * (a + 1)), H / (b - a + 1)], f"1/({fa}(n + {b})) = (1/{b - a})(1/(n + {a}) − 1/(n + {b})). The sum telescopes to (1/{b - a})(1/{a + 1} + … + 1/{b}) = {fs(v)}."
    a, b = sorted(r.sample(range(1, 8), 2)); c = r.randint(b + 1, 9); v = F(a, c - a) + F(b, c - b)
    return "Real analysis", f"Σ (n = 1 to ∞) ({a}ⁿ + {b}ⁿ)/{c}ⁿ =", v, [F(c, c - a) + F(c, c - b), F(a * b, (c - a) * (c - b)), F(a + b, c - a - b) if c > a + b else F(a + b, c), F(a, c) + F(b, c), v + 1], f"Two geometric series. ({a}/{c})/(1 − {a}/{c}) + ({b}/{c})/(1 − {b}/{c}) = {fs(F(a, c - a))} + {fs(F(b, c - b))} = {fs(v)}."

def o_seqlim(r):
    k = r.randrange(3)
    if k == 0:
        a, b = sorted(r.sample(range(1, 13), 2))
        return "Real analysis", f"lim ({a}ⁿ + {b}ⁿ)^(1/n) as n → ∞ is", b, [a + b, a, a * b, 1, F(a + b, 2)], f"{b}ⁿ ≤ {a}ⁿ + {b}ⁿ ≤ 2·{b}ⁿ and 2^(1/n) → 1, so the limit is {b}."
    if k == 1:
        a = r.randint(2, 20)
        return "Real analysis", f"lim n({a}^(1/n) − 1) as n → ∞ is", f"ln {a}", ["0", "1", f"{a}", "∞", f"1/{a}"], f"{a}^(1/n) = e^((ln {a})/n) = 1 + (ln {a})/n + …, so the limit is ln {a}."
    a, b, c = r.randint(1, 5), r.randint(1, 9), r.randint(2, 5)
    w = []
    for e in [a, c, a * c + b, a + c, b * c, a * c + 1, a * c - 1, 2 * a * c]:
        s = "e" if e == 1 else f"e{sup(e)}"
        if e != a * c and s not in w: w.append(s)
    return "Real analysis", f"lim (1 + {a}/n + {b}/n²)^({c}n) as n → ∞ is", f"e{sup(a * c)}", w[:4] + ["1"], f"{c}n·ln(1 + {a}/n + {b}/n²) = {c}n({a}/n + O(1/n²)) → {a * c}, so the limit is e{sup(a * c)}."

def _u_true(r):
    a, b, k = r.randint(1, 5), r.randint(1, 9), r.randint(2, 9)
    return r.choice([("f(x) = √x on [0, ∞)", "|√x − √y| ≤ √|x − y|."), ("f(x) = sin x on ℝ", "|f′| ≤ 1, so f is Lipschitz."),
                     (f"f(x) = x² on [0, {k}]", "A continuous function on a compact interval is uniformly continuous."),
                     (f"f(x) = 1/x on [{a}, ∞)", f"|f′| ≤ 1/{a * a} there, so f is Lipschitz."), (f"f(x) = {a}x + {b} on ℝ", "f is Lipschitz."),
                     ("f(x) = x sin(1/x) on (0, 1)", "f extends continuously to [0, 1], which is compact."), ("f(x) = arctan x on ℝ", "|f′| ≤ 1."),
                     (f"f(x) = ln x on [{a}, ∞)", f"|f′| ≤ 1/{a} there.")])
def _u_false(r):
    k = r.randint(2, 6)
    return r.choice([("f(x) = x² on ℝ", "For x = n, y = n + 1/n the gap f(y) − f(x) > 2 while |x − y| → 0."),
                     ("f(x) = 1/x on (0, 1)", "Points 1/n and 1/(n + 1) get close while their images differ by 1."),
                     ("f(x) = sin(1/x) on (0, 1)", "f has no limit at 0, so it is not uniformly continuous."),
                     ("f(x) = eˣ on ℝ", "The slope grows without bound."), ("f(x) = sin(x²) on ℝ", "It oscillates faster and faster as x grows."),
                     ("f(x) = ln x on (0, 1)", "f is unbounded on a bounded interval."), (f"f(x) = x{sup(k)} on [0, ∞)", "The slope grows without bound.")])
def o_unif_rn(r):
    g = [lambda r: (lambda s: (s[0], True, s[1]))(_u_true(r))] * 3 + [lambda r: (lambda s: (s[0], False, s[1]))(_u_false(r))] * 3
    return _rn_distinct(r, "Real analysis", "Which of the following functions are uniformly continuous on the given set?", g)

def _rn_distinct(r, skill, intro, gens):
    """roman() with three different statements (statement pools may repeat)."""
    for _ in range(50):
        sk, q, right, w, why = roman(r, skill, intro, gens)
        parts = q.split("<br>")[1:]; texts = [p.split(" ", 1)[1] for p in parts]
        if len(set(texts)) == 3: return sk, q, right, w, why
    return sk, q, right, w, why

def _c_true(r):
    a = r.randint(0, 4); b = a + r.randint(1, 5); c = b + r.randint(1, 4); k = r.randint(1, 9); rr = r.randint(1, 9)
    return r.choice([(f"[{a}, {b}] ∪ {{{c}}}", "It is closed and bounded."), (f"{{0}} ∪ {{{k}/n : n = 1, 2, 3, …}}", "It contains its only limit point 0 and is bounded."),
                     (f"{{(x, y) : x² + y² ≤ {rr}}} in ℝ²", "It is closed and bounded."), (f"{{(x, y) : x² + y² = {rr}}} in ℝ²", "A circle is closed and bounded."),
                     ("the Cantor set", "It is an intersection of closed sets inside [0, 1]."), (f"{{x ∈ ℝ : x² ≤ {k}x}}", f"It equals [0, {k}]."),
                     (f"{{(x, y) : |x| + |y| ≤ {k}}} in ℝ²", "It is closed and bounded.")])
def _c_false(r):
    a = r.randint(0, 4); b = a + r.randint(1, 5); k = r.randint(1, 9)
    return r.choice([(f"({a}, {b}]", f"It is not closed ({a} is a limit point outside it)."), (f"ℚ ∩ [{a}, {b}]", "It is not closed in ℝ."),
                     (f"{{{k}/n : n = 1, 2, 3, …}}", "Its limit point 0 is missing."), (f"[{a}, ∞)", "It is unbounded."),
                     (f"{{(x, y) : xy = {k}}} in ℝ²", "It is closed but unbounded."), ("ℤ", "It is unbounded."),
                     (f"{{(x, y) : x² + y² < {k}}} in ℝ²", "It is not closed."), (f"{{(x, y) : 0 ≤ x ≤ {k}}} in ℝ²", "The strip is unbounded.")])
def o_compact_rn(r):
    g = [lambda r: (lambda s: (s[0], True, s[1]))(_c_true(r))] * 3 + [lambda r: (lambda s: (s[0], False, s[1]))(_c_false(r))] * 3
    return _rn_distinct(r, "Topology", "Which of the following sets are compact (in ℝ or ℝ² with the usual topology)?", g)

def _pw(p):
    p = F(p); return ("n" + sup(p.numerator)) if p.denominator == 1 else f"n^({p.numerator}/{p.denominator})"
def _s_true(r):
    p = r.choice([F(3, 2), F(4, 3), F(5, 4), F(6, 5), 2, 3]); q = r.choice([F(1, 2), F(1, 3), F(2, 3), 1]); k, c = r.randint(1, 5), r.randint(2, 9)
    return r.choice([(f"Σ 1/{_pw(p)}", f"A p-series with p = {fs(p)} > 1 converges."),
                     (f"Σ (−1)ⁿ/{_pw(q) if q != 1 else 'n'}", "The terms alternate and decrease to 0 (alternating series test)."),
                     (f"Σ {_pw(k) if k > 1 else 'n'}/{c}ⁿ", f"The ratio test gives 1/{c} < 1."), (f"Σ {c}ⁿ/n!", "The ratio test gives limit 0."),
                     ("Σ (n = 2 to ∞) 1/(n (ln n)²)", "By the integral test ∫ dx/(x (ln x)²) is finite."), ("Σ sin(1/n²)", "sin(1/n²) ≤ 1/n², a convergent p-series."),
                     ("Σ (n/(n + 1))^(n²)", "The root test gives (n/(n + 1))ⁿ → 1/e < 1.")])
def _s_false(r):
    q = r.choice([F(1, 2), F(1, 3), F(2, 3), F(3, 4), 1]); k, a, b = r.randint(2, 9), r.randint(1, 9), r.randint(1, 9)
    return r.choice([(f"Σ 1/{_pw(q) if q != 1 else 'n'}", f"A p-series with p = {fs(q)} ≤ 1 diverges."), ("Σ (n = 2 to ∞) 1/(n ln n)", "By the integral test ln(ln x) → ∞."),
                     (f"Σ n!/{k}ⁿ", "The terms grow without bound."), ("Σ sin(1/n)", "sin(1/n) behaves like 1/n (limit comparison)."),
                     ("Σ (1 + 1/n)ⁿ", "The terms tend to e, not 0."), (f"Σ ({a}n + 1)/({b}n² + 1)", f"The terms behave like {fs(F(a, b))}/n (limit comparison)."),
                     (f"Σ (−1)ⁿ n/(n + {a})", "The terms do not tend to 0.")])
def o_series_rn(r):
    g = [lambda r: (lambda s: (s[0], True, s[1]))(_s_true(r))] * 3 + [lambda r: (lambda s: (s[0], False, s[1]))(_s_false(r))] * 3
    return _rn_distinct(r, "Real analysis", "Which of the following series converge? (Sums run over n = 1, 2, 3, … unless shown.)", g)

TOPO = [("A continuous image of a compact space is compact.", True, "Pull back an open cover and take a finite subcover."),
        ("A closed subset of a compact space is compact.", True, "Add the open complement to any open cover."),
        ("A compact subset of a Hausdorff space is closed.", True, "Points outside can be separated from it by open sets."),
        ("A continuous image of a connected space is connected.", True, "A separation of the image would pull back to a separation."),
        ("Every metric space is Hausdorff.", True, "Balls of radius d(x, y)/2 separate x and y."),
        ("ℝ with the cofinite topology is compact.", True, "One open set misses only finitely many points."),
        ("The open interval (0, 1) is homeomorphic to ℝ.", True, "x ↦ tan(π(x − 1/2)) is a homeomorphism."),
        ("A continuous bijection from a compact space onto a Hausdorff space is a homeomorphism.", True, "It maps closed (compact) sets to compact, hence closed, sets."),
        ("The product of two connected spaces is connected.", True, "This is a standard theorem."),
        ("Every compact metric space is complete.", True, "A Cauchy sequence has a convergent subsequence, so it converges."),
        ("Every compact subset of every topological space is closed.", False, "In a two-point indiscrete space a single point is compact but not closed."),
        ("Every continuous bijection is a homeomorphism.", False, "t ↦ (cos t, sin t) from [0, 2π) onto the circle is not."),
        ("[0, 1] is homeomorphic to (0, 1).", False, "[0, 1] is compact and (0, 1) is not."),
        ("ℝ is homeomorphic to ℝ².", False, "Removing a point disconnects ℝ but not ℝ²."),
        ("ℚ with the subspace topology is connected.", False, "Split it at an irrational number."),
        ("Every closed and bounded subset of every metric space is compact.", False, "ℕ with the discrete metric (d = 1) is closed and bounded but not compact."),
        ("Every Cauchy sequence in (0, 1) converges in (0, 1).", False, "1/n is Cauchy but its limit 0 is outside."),
        ("The intersection of infinitely many open sets is open.", False, "The sets (−1/n, 1/n) meet in {0}."),
        ("A continuous image of a closed set is closed.", False, "arctan maps the closed set ℝ onto (−π/2, π/2).")]
def o_topo_rn(r):
    return roman(r, "Topology", "Which of the following statements are true?", [(lambda r, s=s: s) for s in TOPO])

def o_contour(r):
    zf = lambda a: "z" if a == 0 else (f"(z − {a})" if a > 0 else f"(z + {-a})")
    while True:
        a, b = r.sample(range(-4, 5), 2); c = r.choice([None] + list(range(-4, 5))); R = r.randint(1, 5)
        if c is not None and (c == -a or c == -b): continue
        if R in (abs(a), abs(b)) or (abs(a) > R and abs(b) > R): continue
        if c is None and abs(a) < R and abs(b) < R: continue
        break
    nm = (lambda z: 1) if c is None else (lambda z: z + c)
    ra, rb = F(nm(a), a - b), F(nm(b), b - a); ins = (ra if abs(a) < R else 0) + (rb if abs(b) < R else 0); v = 2 * ins
    num = "1" if c is None else (terms([(1, "z"), (c, "")]) if c == 0 else "(" + terms([(1, "z"), (c, "")]) + ")")
    if a == 0: den = "z" + zf(b)
    elif b == 0: den = "z" + zf(a)
    else: den = zf(a) + zf(b)
    inside = [str(x) for x, res in ((a, ra), (b, rb)) if abs(x) < R]
    return "Complex analysis", f"∮ {num}/({den}) dz over the circle |z| = {R}, counterclockwise, equals", pis(v, "πi"), [x for x in dict.fromkeys([pis(2 * (ra + rb), "πi"), pis(2 * (rb if abs(a) < R else ra), "πi"), pis(ins, "πi"), pis(-v, "πi"), "0", pis(2 * ra, "πi"), pis(2 * rb, "πi"), pis(4 * ins, "πi"), "2πi", "πi", "−2πi", "4πi"]) if x != pis(v, "πi")], f"The poles inside |z| = {R} are z = {' and '.join(inside)}. Residues are {fs(ra)} at {a} and {fs(rb)} at {b}. The integral is 2πi times the sum of the residues inside, {pis(v, 'πi')}."

def o_realint(r):
    k = r.randrange(4)
    if k == 0:
        a, b = sorted(r.sample(range(1, 7), 2)); v = F(1, a * b * (a + b))
        return "Complex analysis", f"∫ (−∞ to ∞) dx/((x² + {a * a})(x² + {b * b})) =", pis(v), [pis(F(1, a * b)), pis(2 * v), pis(v / 2), pis(F(1, a * a * b * b)), pis(F(1, a * b * (b - a)))], f"Close in the upper half-plane. Residues at {a}i and {b}i sum to 1/(2i·{a}{b}({a}+{b})), so the integral is π/({a}·{b}·{a + b}) = {pis(v)}."
    if k == 1:
        a = r.randint(1, 9); v = F(1, 2 * a ** 3)
        return "Complex analysis", f"∫ (−∞ to ∞) dx/(x² + {a * a})² =", pis(v), [pis(F(1, a ** 3)), pis(F(1, a * a)), pis(F(1, 2 * a * a)), pis(F(1, 4 * a ** 3)), pis(F(1, a))] + pix(v), f"The double pole at {a}i has residue −i/(4·{a}³), and 2πi times it is π/(2·{a}³) = {pis(v)}."
    if k == 2:
        a, kk = r.randint(1, 4), r.randint(1, 4); e = kk * a; pre = "π" if a == 1 else f"(π/{a})"
        return "Complex analysis", f"∫ (−∞ to ∞) cos({'' if kk == 1 else kk}x)/(x² + {a * a}) dx =", f"{pre}e^(−{e})", [pre, f"{pre}e^({e})", f"{'2π' if a == 1 else f'(2π/{a})'}e^(−{e})", f"{pre}e^(−{kk})" if kk != e else f"{pre}e^(−{2 * e})", f"πe^(−{e})" if a != 1 else "πe^(−1/2)", f"{pre}e^(−{e + 1})", f"{pre}e^(−{2 * e})", f"{pre}(1 − e^(−{e}))"], f"Integrate e^({kk}iz)/(z² + {a * a}) over the upper half-plane. The residue at {a}i is e^(−{e})/(2·{a}i), so the integral is {pre}e^(−{e})."
    a, b, c = r.choice([(5, 3, 4), (5, 4, 3), (13, 5, 12), (13, 12, 5), (10, 6, 8), (10, 8, 6), (17, 8, 15), (17, 15, 8), (25, 7, 24), (25, 24, 7)])
    v = F(2, c)
    return "Complex analysis", f"∫₀^(2π) dθ/({a} + {b} cos θ) =", pis(v), [pis(F(2, a)), pis(F(1, c)), pis(F(2, a - b)), pis(F(2, a + b)), pis(F(2 * a, c * c))], f"With z = e^(iθ) the integral becomes a contour integral with one pole inside the unit circle. The result is 2π/√({a}² − {b}²) = 2π/{c} = {pis(v)}."

def o_cr(r):
    if r.random() < 0.7:
        a, b, c, d = r.randint(1, 4), r.choice([-4, -2, 2, 4, 6]), r.randint(-5, 5), r.randint(-5, 5); p, q = r.randint(1, 3), r.choice([-2, -1, 1, 2, 3])
        u = terms([(a, "x²"), (-a, "y²"), (b, "xy"), (c, "x"), (d, "y")])
        v = 2 * a * p * q + F(b, 2) * (q * q - p * p) + c * q - d * p
        uval = a * (p * p - q * q) + b * p * q + c * p + d * q
        return "Complex analysis", f"u(x, y) = {u} is the real part of an entire function f = u + iv with v(0, 0) = 0. What is v({p}, {fs(q)})?", v, [-v, 2 * a * p * q + F(b, 2) * (q * q - p * p) + c * q + d * p, 2 * a * p * q + F(b, 2) * q * q + c * q, uval, 2 * a * p * q - F(b, 2) * (q * q - p * p) + c * q - d * p], f"Cauchy-Riemann (v_y = u_x, v_x = −u_y) gives v = {terms([(2 * a, 'xy'), (F(b, 2), 'y²'), (F(-b, 2), 'x²'), (c, 'y'), (-d, 'x')])}. At ({p}, {fs(q)}) this is {fs(v)}."
    a = r.randint(1, 9)
    return "Complex analysis", f"For which k is u(x, y) = {terms([(a, 'x³'), (1, 'kxy²')])} harmonic?", -3 * a, [3 * a, -a, a, -6 * a, -2 * a], f"u_xx + u_yy = {6 * a}x + 2kx = 0 for all x, so k = {-3 * a}.".replace("-", "−")

def o_unity(r):
    k = r.randrange(3)
    if k == 0:
        n, m = r.randint(3, 12), r.randint(1, 40); v = n if m % n == 0 else 0
        return "Complex analysis", f"Let ω = e^(2πi/{n}). What is Σ (j = 0 to {n - 1}) ω^({m}j)?", v, [x for x in [n, 0, 1, -1, m, n - 1] if x != v][:4], (f"{n} divides {m}, so every term is 1 and the sum is {n}." if v else f"ω{sup(m)} ≠ 1 is a root of zⁿ − 1 other than 1, so the geometric sum is 0.")
    if k == 1:
        n, a = r.randint(3, 8), r.randint(2, 5); v = (a ** n - 1) // (a - 1)
        return "Complex analysis", f"Let ω = e^(2πi/{n}). What is the product Π (j = 1 to {n - 1}) ({a} − ωʲ)?", v, [a ** n - 1, a ** n, a ** (n - 1), (a ** n + 1) // (a + 1) if (a ** n + 1) % (a + 1) == 0 else a ** n + 1, v + 1], f"Π (j = 0 to {n - 1}) (x − ωʲ) = xⁿ − 1. Dividing by x − 1 and putting x = {a} gives ({a}{sup(n)} − 1)/{a - 1} = {v}."
    n = r.randint(2, 30); mu = 0 if any(e > 1 for e in pfac(n).values()) else (-1) ** len(pfac(n))
    return "Complex analysis", f"What is the sum of all primitive {n}th roots of unity?", mu, [x for x in [-1, 0, 1, phi(n), n] if x != mu][:4], f"This sum is the Möbius function μ({n}) = {fs(mu)}."

def o_bayes(r):
    p, s, f = r.choice([1, 2, 5, 10, 20]), r.choice([80, 90, 95, 99]), r.choice([1, 5, 10, 20]); P, S, Fp = F(p, 100), F(s, 100), F(f, 100)
    v = P * S / (P * S + (1 - P) * Fp)
    return "Probability", f"A disease affects {p}% of a population. A test is positive for {s}% of people with the disease and for {f}% of people without it. A random person tests positive. What is the probability that the person has the disease?", v, [S, P * S, 1 - Fp, P * S / (P * S + Fp), P], f"Bayes' theorem. P = ({fs(P)}·{fs(S)})/({fs(P)}·{fs(S)} + {fs(1 - P)}·{fs(Fp)}) = {fs(v)}."

def o_unifsum(r):
    a, k = r.randint(1, 6), r.randrange(3); lead = f"X and Y are independent and uniform on [0, {a}]."
    if k == 0:
        c = a * r.choice([F(1, 4), F(1, 2), F(3, 4), F(5, 4), F(3, 2), F(7, 4)])
        v = c * c / (2 * a * a) if c <= a else 1 - (2 * a - c) ** 2 / (2 * a * a)
        return "Probability", lead + f" What is P(X + Y ≤ {fs(c)})?", v, [c / (2 * a), min(c * c / (a * a), F(1)) if min(c * c / (a * a), F(1)) != v else 1 - v, 1 - v, min(c / a, F(1)), v / 2], f"Area of the part of the square [0, {a}]² under x + y = {fs(c)}, divided by {a * a}. This gives {fs(v)}."
    if k == 1:
        kind, v = r.choice([("E[max(X, Y)]", F(2 * a, 3)), ("E[min(X, Y)]", F(a, 3)), ("E|X − Y|", F(a, 3))])
        return "Probability", lead + f" What is {kind}?", v, [F(a, 2), F(2 * a, 3) if v != F(2 * a, 3) else F(a, 3), F(a, 4), F(3 * a, 4), F(a, 6)], f"Integrate over the square. For uniform [0, {a}] variables {kind} = {fs(v)}."
    d = a * r.choice([F(1, 4), F(1, 3), F(1, 2), F(2, 3), F(3, 4)]); v = 1 - (1 - d / a) ** 2
    return "Probability", lead + f" What is P(|X − Y| ≤ {fs(d)})?", v, [d / a, 2 * d / a if 2 * d / a <= 1 else (d / a) ** 2, (1 - d / a) ** 2, (d / a) ** 2, 1 - (1 - d / a) ** 2 / 2], f"The region outside the band is two triangles of total area ({a} − {fs(d)})². So P = 1 − (1 − {fs(d / a)})² = {fs(v)}."

def o_binom(r):
    n, p = r.randint(2, 20), r.choice([F(1, 2), F(1, 3), F(1, 4), F(2, 3), F(3, 4), F(1, 5), F(2, 5)]); k = r.randrange(3)
    lead = f"X has the binomial distribution with n = {n} and p = {fs(p)}."
    if k == 0:
        v = n * p * (1 - p) + (n * p) ** 2
        return "Statistics", lead + " What is E[X²]?", v, [(n * p) ** 2, n * p * (1 - p), n * p, n * p * (1 - p) + n * p, n * p * p], f"E[X²] = Var X + (E X)² = {fs(n * p * (1 - p))} + {fs((n * p) ** 2)} = {fs(v)}."
    if k == 1:
        a, b = r.randint(2, 5), r.randint(1, 9); v = a * a * n * p * (1 - p)
        return "Statistics", lead + f" What is Var({a}X + {b})?", v, [a * n * p * (1 - p), v + b, a * a * n * p, n * p * (1 - p), v + b * b], f"Var({a}X + {b}) = {a}²·np(1 − p) = {a * a}·{fs(n * p * (1 - p))} = {fs(v)}."
    n = r.randint(3, 6); j = r.randint(1, n - 1); v = math.comb(n, j) * p ** j * (1 - p) ** (n - j)
    lead = f"X has the binomial distribution with n = {n} and p = {fs(p)}."
    return "Probability", lead + f" What is P(X = {j})?", v, [p ** j * (1 - p) ** (n - j), math.comb(n, j) * p ** j, math.comb(n, j) * p ** (n - j) * (1 - p) ** j, F(j, n), p ** j], f"P(X = {j}) = C({n}, {j})p{sup(j)}(1 − p){sup(n - j)} = {fs(v)}."

def o_waiting(r):
    k = r.randrange(3)
    if k == 0:
        n = r.randint(2, 12); H = sum(F(1, j) for j in range(1, n + 1)); v = n * H
        return "Probability", f"A fair {n}-sided die is rolled until every face has appeared. What is the expected number of rolls?", v, [F(n), F(n * n), n * (H - F(1, n)), H, 2 * n * H - n], f"After j faces are seen, the wait for a new one is geometric with mean {n}/({n} − j). Summing gives {n}(1 + 1/2 + … + 1/{n}) = {fs(v)}."
    if k == 1:
        p = r.choice([F(1, 2), F(1, 3), F(2, 3), F(1, 4), F(3, 4), F(2, 5), F(3, 5)]); v = (1 + p) / (p * p)
        return "Probability", f"A coin shows heads with probability {fs(p)}. It is tossed until two heads in a row appear. What is the expected number of tosses?", v, [2 / p, 1 / (p * p), (1 + p) / p, 2 / (p * p), 1 / p + 1], f"Condition on the first tosses. E = (1 − p)(E + 1) + p(1 − p)(E + 2) + 2p², so E = (1 + p)/p² = {fs(v)}."
    p = r.choice([F(1, 3), F(2, 3), F(2, 5), F(3, 5), F(1, 4), F(3, 4)]); N = r.randint(3, 6); j = r.randint(1, N - 1); rho = (1 - p) / p
    v = (1 - rho ** j) / (1 - rho ** N)
    return "Probability", f"A walk on {{0, 1, …, {N}}} starts at {j}, steps +1 with probability {fs(p)} and −1 otherwise, and stops at 0 or {N}. What is the probability that it stops at {N}?", v, [F(j, N), p ** (N - j), (1 - rho ** (N - j)) / (1 - rho ** N), (1 - (1 / rho) ** j) / (1 - (1 / rho) ** N), p], f"Gambler's ruin with r = (1 − p)/p = {fs(rho)}. P = (1 − r{sup(j)})/(1 − r{sup(N)}) = {fs(v)}."

def o_dice(r):
    n = r.randint(4, 12); P = [(x, y) for x in range(1, n + 1) for y in range(1, n + 1)]; k = r.randrange(3)
    if k == 0:
        v = F(sum(max(x, y) for x, y in P), n * n)
        return "Probability", f"Two fair {n}-sided dice (faces 1 to {n}) are rolled. What is the expected value of the larger number?", v, [F(n + 1, 2), F(2 * n + 1, 3), F(sum(min(x, y) for x, y in P), n * n), F(n), F(2 * n, 3)], f"P(max ≤ m) = (m/{n})². Then E = Σ P(max ≥ m) = {fs(v)}."
    if k == 1:
        v = F(sum(min(x, y) for x, y in P), n * n)
        return "Probability", f"Two fair {n}-sided dice (faces 1 to {n}) are rolled. What is the expected value of the smaller number?", v, [F(n + 1, 2), F(n + 1, 3), F(sum(max(x, y) for x, y in P), n * n), F(1), F(n, 3)], f"P(min ≥ m) = (({n} − m + 1)/{n})². Summing over m gives {fs(v)}."
    s = r.randint(3, 2 * n - 1); c = sum(1 for x, y in P if x + y == s); v = F(c, n * n)
    return "Probability", f"Two fair {n}-sided dice (faces 1 to {n}) are rolled. What is the probability that the sum is {s}?", v, [F(1, 2 * n - 1), F(c + 1, n * n), F(c - 1, n * n) if c > 1 else F(c, 2 * n), F(2 * c, n * n), F(1, n)], f"{c} of the {n * n} equally likely pairs have sum {s}."

def stirling2(k, m): return sum((-1) ** j * math.comb(m, j) * (m - j) ** k for j in range(m + 1)) // math.factorial(m)
def derang(n): return round(math.factorial(n) * sum(F((-1) ** j, math.factorial(j)) for j in range(n + 1)))
def o_onto(r):
    k = r.randrange(3)
    if k == 1:
        n = r.randint(4, 9); v = derang(n)
        return "Discrete math", f"How many permutations of {n} objects leave no object in its original place?", v, [math.factorial(n) - n, math.factorial(n - 1), math.factorial(n) // 2, math.factorial(n) - v, n * derang(n - 1)], f"Inclusion-exclusion. D{subs(n)} = {n}!(1 − 1/1! + 1/2! − … ) = {v}."
    kk = r.randint(3, 7); m = r.randint(2, min(kk, 5))
    if m == kk: m = kk - 1
    if k == 0:
        v = math.factorial(m) * stirling2(kk, m)
        return "Discrete math", f"How many functions from a {kk}-element set onto a {m}-element set are there?", v, [m ** kk, math.comb(kk, m) * math.factorial(m), m ** kk - m, stirling2(kk, m), math.factorial(m) * math.comb(kk - 1, m - 1)], f"Inclusion-exclusion. Σ (−1)ʲC({m}, j)({m} − j){sup(kk)} = {v}."
    v = stirling2(kk, m)
    return "Discrete math", f"In how many ways can a {kk}-element set be split into {m} nonempty blocks (the blocks are not labeled)?", v, [math.factorial(m) * v, math.comb(kk, m), math.comb(kk - 1, m - 1), stirling2(kk, m - 1) if m > 1 and stirling2(kk, m - 1) != v else v + 1, m ** kk], f"This is the Stirling number S({kk}, {m}) = (onto maps)/{m}! = {v}."

def o_stars(r):
    k = r.randint(3, 5); n = r.randint(5, 15); var = " + ".join(f"x{subs(i)}" for i in range(1, k + 1)); k_ = r.randrange(3)
    if k_ == 0:
        v = math.comb(n + k - 1, k - 1)
        return "Discrete math", f"How many solutions in nonnegative integers does {var} = {n} have?", v, [math.comb(n + k - 1, k), math.comb(n - 1, k - 1), math.comb(n + k, k - 1), n ** (k - 1), v + 1], f"Stars and bars. C({n} + {k - 1}, {k - 1}) = {v}."
    if k_ == 1:
        v = math.comb(n - 1, k - 1)
        return "Discrete math", f"How many solutions in positive integers does {var} = {n} have?", v, [math.comb(n + k - 1, k - 1), math.comb(n - 1, k), math.comb(n, k - 1), math.comb(n, k), v + 1], f"Put yᵢ = xᵢ − 1 ≥ 0. Then C({n} − 1, {k - 1}) = {v}."
    b = r.randint(2, 5); n = r.randint(b + 1, k * b - 1)
    import itertools
    v = sum(1 for t in itertools.product(range(b + 1), repeat=k) if sum(t) == n); un = math.comb(n + k - 1, k - 1)
    return "Discrete math", f"How many solutions in integers with 0 ≤ xᵢ ≤ {b} does {var} = {n} have?", v, [un, un - k * math.comb(n - b - 1 + k - 1, k - 1) if n - b - 1 >= 0 and un - k * math.comb(n - b - 1 + k - 1, k - 1) != v else un - 1, math.comb(n - 1, k - 1), (b + 1) ** k, v + k], f"Inclusion-exclusion on the variables that exceed {b}, or a direct count, gives {v}."

def o_incex(r):
    N = r.randint(100, 999); a, b, c = sorted(r.sample([2, 3, 4, 5, 6, 7, 10, 11], 3)); k = r.randrange(3)
    cnt = [sum(1 for x in (a, b, c) if t % x == 0) for t in range(1, N + 1)]
    if k == 0: v, d = sum(1 for x in cnt if x == 0), "divisible by none of"
    elif k == 1: v, d = sum(1 for x in cnt if x > 0), "divisible by at least one of"
    else: v, d = sum(1 for x in cnt if x == 1), "divisible by exactly one of"
    naive = N // a + N // b + N // c
    return "Discrete math", f"How many integers from 1 to {N} are {d} {a}, {b} and {c}?", v, [x for x in [N - naive, naive, N - v, v + N // lcm(lcm(a, b), c) + 1, v - N // lcm(a, b) - 1, round(N * (1 - F(1, a)) * (1 - F(1, b)) * (1 - F(1, c)))] if x != v and x >= 0][:5], f"Inclusion-exclusion with ⌊{N}/{a}⌋, ⌊{N}/{b}⌋, ⌊{N}/{c}⌋ and the counts for the lcms of pairs and the triple gives {v}."

def o_paths(r):
    k = r.randrange(3)
    if k == 2:
        n = r.randint(3, 9); v = math.comb(2 * n, n) // (n + 1)
        return "Discrete math", f"How many lattice paths from (0, 0) to ({n}, {n}) with unit steps right and up never go above the line y = x?", v, [math.comb(2 * n, n), math.comb(2 * n, n) // 2, math.comb(2 * n + 2, n + 1) // (n + 2), math.comb(2 * n, n - 1), v + 1], f"These are counted by the Catalan number C(2·{n}, {n})/({n} + 1) = {v}."
    m, n = r.randint(3, 7), r.randint(3, 7); p, q = r.randint(1, m - 1), r.randint(1, n - 1)
    A, B, T = math.comb(p + q, p), math.comb(m - p + n - q, m - p), math.comb(m + n, m)
    if k == 0:
        return "Discrete math", f"How many lattice paths from (0, 0) to ({m}, {n}) with unit steps right and up pass through ({p}, {q})?", A * B, [T, A + B, T - A * B, math.comb(m + n, p + q), A * B + 1], f"C({p + q}, {p})·C({m - p + n - q}, {m - p}) = {A}·{B} = {A * B}."
    return "Discrete math", f"How many lattice paths from (0, 0) to ({m}, {n}) with unit steps right and up avoid the point ({p}, {q})?", T - A * B, [T, A * B, T - A, T - B, T - A * B + 1], f"All paths C({m + n}, {m}) = {T} minus those through ({p}, {q}), {A}·{B} = {A * B}, gives {T - A * B}."

def o_graph(r):
    k = r.randrange(7)
    if k == 0:
        V = r.randint(5, 20); E = r.randint(V, 3 * V - 6); v = E - V + 2
        return "Graph theory", f"A connected planar graph has {V} vertices and {E} edges. How many faces (including the outer face) does a planar drawing of it have?", v, [E - V, E - V + 1, E - V + 3, 2 * E - V, E + V - 2], f"Euler's formula V − E + F = 2 gives F = {E} − {V} + 2 = {v}."
    if k == 1:
        n = r.randint(3, 8); v = n ** (n - 2)
        return "Graph theory", f"How many spanning trees does the complete graph K{subs(n)} have?", v, [n ** (n - 1), math.factorial(n - 1), math.factorial(n) // 2, 2 ** (n - 1), n ** (n - 3)], f"Cayley's formula gives n^(n − 2) = {n}{sup(n - 2)} = {v}."
    if k == 2:
        while True:
            V, d = r.randint(6, 20), r.randint(2, 7)
            if d < V and V * d % 2 == 0: break
        v = V * d // 2
        return "Graph theory", f"A simple graph has {V} vertices, each of degree {d}. How many edges does it have?", v, [V * d, V + d, (V - 1) * d // 2 if (V - 1) * d // 2 != v else v + 1, math.comb(V, 2), V], f"The degree sum is twice the number of edges. {V}·{d}/2 = {v}."
    if k == 3:
        m, n = r.randint(2, 5), r.randint(2, 5); v = m ** (n - 1) * n ** (m - 1)
        return "Graph theory", f"How many spanning trees does the complete bipartite graph K{subs(m)},{subs(n)} have?", v, [m ** n * n ** m if m ** n * n ** m != v else v + 1, (m + n) ** (m + n - 2), m * n, m ** (m - 1) * n ** (n - 1) if m != n else v * 2, m ** (n - 1) + n ** (m - 1)], f"The formula for K(m, n) is m^(n − 1)·n^(m − 1) = {m}{sup(n - 1)}·{n}{sup(m - 1)} = {v}."
    if k == 4:
        n, c = r.randint(3, 8), r.randint(3, 5); v = (c - 1) ** n + (-1) ** n * (c - 1)
        return "Graph theory", f"In how many ways can the vertices of the cycle C{subs(n)} be colored with {c} colors so that adjacent vertices get different colors?", v, [c * (c - 1) ** (n - 1), (c - 1) ** n, (c - 1) ** n - (-1) ** n * (c - 1), c ** n - n, v + c], f"The chromatic polynomial of Cₙ is (k − 1)ⁿ + (−1)ⁿ(k − 1). With k = {c} this is {v}."
    n = r.randint(5, 20)
    if k == 5:
        v = n * n // 4
        return "Graph theory", f"What is the largest number of edges in a simple graph on {n} vertices with no triangle?", v, [math.comb(n, 2), n - 1, n * n // 3, n * n // 2, v + 1 if n % 2 == 0 else (n * n + 3) // 4 + 1], f"Mantel's theorem. The maximum is ⌊{n}²/4⌋ = {v}, reached by a balanced complete bipartite graph."
    v = math.comb(n - 1, 2)
    return "Graph theory", f"What is the largest number of edges in a disconnected simple graph on {n} vertices?", v, [math.comb(n, 2) - 1, math.comb(n, 2), math.comb(n - 2, 2) + 1, n - 2, v + 1], f"Take K{subs(n - 1)} plus an isolated vertex. That gives C({n - 1}, 2) = {v}, and no disconnected graph does better."

def _em(k): return "" if k == 0 else ("eˣ" if k == 1 else ("e^(−x)" if k == -1 else f"e^({fs(k)}x)"))
def o_ode2(r):
    if r.random() < 0.65:
        r1, r2 = r.sample(range(-4, 5), 2); A, B = r.choice([-3, -2, -1, 1, 2, 3]), r.choice([-3, -2, -1, 1, 2, 3])
        if r1 < r2: r1, r2, A, B = r2, r1, B, A
        eq = terms([(1, "y″"), (-(r1 + r2), "y′"), (r1 * r2, "y")]) + " = 0"; y0, y1 = A + B, A * r1 + B * r2
        Y = lambda p, q, s1, s2: terms([(p, _em(s1)), (q, _em(s2))])
        right = Y(A, B, r1, r2)
        w = [Y(B, A, r1, r2), Y(A, B, -r1, -r2), Y(B, A, -r1, -r2), Y(A + 1, B - 1, r1, r2), Y(A - 1, B + 1, r1, r2), Y(A + B, 0, r1, r2), Y(-A, -B, r1, r2), Y(A, -B, r1, r2), Y(-A, B, r1, r2)]
        return "Differential equations", f"Which function solves {eq} with y(0) = {fs(y0)} and y′(0) = {fs(y1)}?", right, [x for x in dict.fromkeys(w) if x != right][:5], f"The characteristic roots are {r1} and {r2}. y = c₁{_em(r1) or '1'} + c₂{_em(r2) or '1'} with c₁ + c₂ = {fs(y0)} and {r1}c₁ + {r2}c₂ = {fs(y1)} gives c₁ = {A}, c₂ = {B}.".replace("-", "−")
    s = r.choice([-3, -2, -1, 1, 2, 3]); A, B = r.choice([-3, -2, -1, 1, 2, 3]), r.choice([-3, -2, -1, 1, 2, 3])
    eq = terms([(1, "y″"), (-2 * s, "y′"), (s * s, "y")]) + " = 0"
    Y = lambda p, q, e: f"({terms([(p, ''), (q, 'x')])}){_em(e)}"
    right = Y(A, B, s)
    w = [Y(B, A, s), Y(A, B, -s), Y(A, B + s * A, s), terms([(A, _em(s)), (B, _em(-s))]), Y(A, -B, s), Y(-A, B, s), Y(B, A, -s)]
    return "Differential equations", f"Which function solves {eq} with y(0) = {fs(A)} and y′(0) = {fs(s * A + B)}?", right, [x for x in dict.fromkeys(w) if x != right][:5], f"The characteristic root {s} is double, so y = (c₁ + c₂x){_em(s)}. y(0) = c₁ = {A} and y′(0) = {s}c₁ + c₂ = {fs(s * A + B)}, so c₂ = {B}.".replace("-", "−")

def o_odelin(r):
    k, m, c = r.randint(1, 3), r.randint(0, 3), r.randint(0, 4); K = m + k + 1
    v = F(2 ** (m + 1), K) + (c - F(1, K)) * F(1, 2 ** k)
    lhs = "y′ + y/x" if k == 1 else f"y′ + ({k}/x)y"; rhs = "1" if m == 0 else xp(m)
    return "Differential equations", f"y solves {lhs} = {rhs} for x > 0 with y(1) = {c}. What is y(2)?", v, [F(2 ** (m + 1), K), F(2 ** (m + 1), K) + (c - F(1, K)) * 2 ** k, F(2 ** (m + 1), m + 1) + (c - F(1, m + 1)) * F(1, 2 ** k), F(c, 2 ** k), c + F(2 ** (m + 1) - 1, m + 1)], f"The integrating factor is x{sup(k)}. (x{sup(k)}y)′ = x{sup(m + k)}, so y = x{sup(m + 1)}/{K} + C x^(−{k}) with C = {c} − 1/{K}. Then y(2) = {fs(v)}."

def o_odesep(r):
    k = r.randrange(3)
    if k == 0:
        kk, c = r.randint(1, 5), r.choice([F(1), F(2), F(3), F(4), F(1, 2), F(1, 3), F(1, 4)]); v = 1 / (kk * c)
        return "Differential equations", f"The solution of y′ = {'' if kk == 1 else kk}y², y(0) = {fs(c)}, exists for 0 ≤ x < T and blows up at x = T. What is T?", v, [kk * c, c / kk, kk / c, 1 / c, F(1, kk)], f"Separate. −1/y = {kk}x − 1/{fs(c)}, so y = {fs(c)}/(1 − {fs(kk * c)}x), which blows up at x = {fs(v)}."
    if k == 1:
        A = r.choice([10, 15, 20, 25, 30]); d0 = r.choice([40, 60, 80, 90, 100]); d1 = r.randint(d0 // 4, d0 - 5); T0, T1 = A + d0, A + d1; v = A + F(d1 * d1, d0)
        return "Differential equations", f"A body cools by Newton's law T′ = −k(T − {A}). T(0) = {T0} and T(10) = {T1}. What is T(20)?", v, [2 * T1 - T0, A + F(d1, 2), F(T1 * T1, T0), T1 - F(d0 - d1, 2), A + F(d1 * d1, d0 + d1)], f"T − {A} decays by the same factor {d1}/{d0} every 10 units. So T(20) = {A} + {d1}·{d1}/{d0} = {fs(v)}."
    K, m = r.choice([10, 12, 20, 30, 100]), r.randint(2, 5); y0 = r.choice([x for x in range(1, K) if x * 4 <= K * 3]); v = F(K * y0 * m, y0 * m + K - y0)
    return "Differential equations", f"y solves the logistic equation y′ = y(1 − y/{K}) with y(0) = {y0}. What is y(ln {m})?", v, [F(y0 * m), F(K), F(K * m, m + 1), F(K * y0, y0 + K), F(K * y0 * m, K + y0 * m)], f"y = {K}/(1 + ({K} − {y0})e^(−t)/{y0}). With e^t = {m} this is {fs(v)}."

def o_tri3(r):
    while True:
        P = [[r.randint(0, 4) for _ in range(3)] for _ in range(4)]
        AB = [P[1][i] - P[0][i] for i in range(3)]; AC = [P[2][i] - P[0][i] for i in range(3)]; AD = [P[3][i] - P[0][i] for i in range(3)]
        cr = cross(AB, AC); c2 = dot(cr, cr); D = abs(dot(cr, AD))
        if c2 and D: break
    if r.random() < 0.5:
        right = rad(F(c2, 4))
        return "Geometry", f"What is the area of the triangle with vertices {vec(P[0])}, {vec(P[1])} and {vec(P[2])}?", right, [rad(c2), rad(F(dot(AB, AB) * dot(AC, AC), 4)), rad(F(c2, 2)), rad(F(c2, 16)), rad(F(c2, 4) + 1)] + radx(F(c2, 4)), f"AB × AC = {vec(cr)} has length √{c2}. The area is half of it, {right}."
    v = F(D, 6)
    return "Geometry", f"What is the volume of the tetrahedron with vertices {vec(P[0])}, {vec(P[1])}, {vec(P[2])} and {vec(P[3])}?", v, [F(D), F(D, 3), F(D, 2), F(D, 12), F(D + 1, 6)], f"The volume is |(AB × AC)·AD|/6 = {D}/6 = {fs(v)}."

def o_skew(r):
    while True:
        P, Q = [r.randint(-3, 3) for _ in range(3)], [r.randint(-3, 3) for _ in range(3)]
        d1, d2 = [r.randint(-2, 2) for _ in range(3)], [r.randint(-2, 2) for _ in range(3)]
        n = cross(d1, d2); nn = dot(n, n); PQ = [Q[i] - P[i] for i in range(3)]; num = dot(PQ, n)
        if nn and num: break
    right = rad(F(num * num, nn))
    return "Geometry", f"What is the distance between the lines {vec(P)} + t{vec(d1)} and {vec(Q)} + s{vec(d2)}?", right, [rad(dot(PQ, PQ)), fs(abs(num)), rad(F(num * num, nn * nn)) if nn != 1 else rad(num * num + 1), rad(nn), rad(F(num * num, 4 * nn))] + radx(F(num * num, nn)), f"n = d₁ × d₂ = {vec(n)}. The distance is |(Q − P)·n|/|n| = {abs(num)}/√{nn} = {right}."

def o_newton(r):
    k = r.randrange(3)
    if k == 0:
        a = r.choice([x for x in range(2, 31) if int(x ** 0.5) ** 2 != x]); x0 = r.randint(1, 6)
        x1 = (x0 + F(a, x0)) / 2; x2 = (x1 + a / x1) / 2
        return "Numerical analysis", f"Newton's method is applied to f(x) = x² − {a} with x₀ = {x0}. What is x₂?", x2, [x1, a / x1, (x0 + x1) / 2, x1 - (x1 * x1 - a), (x1 * x1 + a) / x1], f"xₙ₊₁ = (xₙ + {a}/xₙ)/2. x₁ = {fs(x1)} and x₂ = {fs(x2)}."
    if k == 1:
        a, x0 = r.randint(2, 30), r.randint(1, 4)
        while x0 ** 3 == a: a = r.randint(2, 30)
        x1 = x0 - F(x0 ** 3 - a, 3 * x0 * x0)
        return "Numerical analysis", f"Newton's method is applied to f(x) = x³ − {a} with x₀ = {x0}. What is x₁?", x1, [x0 - F(x0 ** 3 - a, x0 * x0), x0 - F(x0 ** 3 - a, 3 * x0), x0 + F(x0 ** 3 - a, 3 * x0 * x0), (x0 + F(a, x0 * x0)) / 2, x0 - F(x0 ** 3 - a, 3)], f"x₁ = x₀ − f(x₀)/f′(x₀) = {x0} − ({x0 ** 3 - a})/{3 * x0 * x0} = {fs(x1)}.".replace("-", "−").replace("− (−", "+ (")
    L, m = r.randint(1, 8), r.randint(2, 6); n = 0
    while 2 ** n < L * 10 ** m: n += 1
    return "Numerical analysis", f"Bisection starts on an interval of length {L}. What is the least number of halvings that makes the interval length at most 10{sup(-m)}?", n, [n - 1, n + 1, 3 * m, n + 2, math.ceil(m * math.log2(10)) if math.ceil(m * math.log2(10)) != n else n - 2], f"We need {L}/2ⁿ ≤ 10{sup(-m)}, that is 2ⁿ ≥ {L * 10 ** m}. 2{sup(n - 1)} = {2 ** (n - 1)} is too small and 2{sup(n)} = {2 ** n} works, so n = {n}."

def o_quad(r):
    k = r.randrange(3); b = r.randint(1, 4)
    if k == 0:
        p, n = r.randint(2, 3), r.randint(2, 4); h = F(b, n); f = lambda x: x ** p
        T = h * (f(F(0)) / 2 + sum(f(i * h) for i in range(1, n)) + f(F(b)) / 2)
        L = h * sum(f(i * h) for i in range(n)); R = h * sum(f(i * h) for i in range(1, n + 1)); M = h * sum(f((i + F(1, 2)) * h) for i in range(n))
        return "Numerical analysis", f"The trapezoidal rule with {n} equal subintervals is applied to ∫₀^{b} x{sup(p)} dx. What value does it give?", T, [F(b ** (p + 1), p + 1), L, R, M, 2 * T], f"h = {fs(h)}. T = h(f(0)/2 + f(h) + … + f({b})/2) = {fs(T)}."
    if k == 1:
        n = r.choice([2, 4]); h = F(b, n); f = lambda x: x ** 4
        S = h / 3 * (f(F(0)) + f(F(b)) + sum((4 if i % 2 else 2) * f(i * h) for i in range(1, n)))
        T = h * (f(F(0)) / 2 + sum(f(i * h) for i in range(1, n)) + f(F(b)) / 2)
        return "Numerical analysis", f"Simpson's rule with {n} equal subintervals is applied to ∫₀^{b} x⁴ dx. What value does it give?", S, [F(b ** 5, 5), T, 2 * S, S / 2 if S / 2 != F(b ** 5, 5) else S + 1, (2 * S + T) / 3], f"h = {fs(h)}. S = (h/3)(f₀ + 4f₁ + 2f₂ + … + f_n) = {fs(S)}. Simpson's rule is not exact for x⁴."
    a, c = r.randint(1, 4), r.randint(-3, 3); f = lambda x: a * x ** 3 + c * x; h = F(b, 2)
    S = F(b ** 4 * a, 4) + F(c * b * b, 2); T = h * (f(F(0)) / 2 + f(h) + f(F(b)) / 2)
    return "Numerical analysis", f"Simpson's rule with 2 subintervals is applied to ∫₀^{b} ({terms([(a, 'x³'), (c, 'x')])}) dx. What value does it give?", S, [T, F(b, 2) * f(F(b, 2)) * 2, S + F(b ** 5, 120) * a, (S + T) / 2, b * f(F(b))], f"Simpson's rule is exact for cubics, so it gives the integral {fs(F(a * b ** 4, 4))} + {fs(F(c * b * b, 2))} = {fs(S)}."

BELL = [1, 1, 2, 5, 15, 52, 203]; POSETS = [1, 1, 3, 19, 219, 4231]
def o_relations(r):
    n = r.randint(2, 5)
    V = {"reflexive": 2 ** (n * n - n), "symmetric": 2 ** (n * (n + 1) // 2), "both reflexive and symmetric": 2 ** (n * (n - 1) // 2),
         "antisymmetric": 2 ** n * 3 ** (n * (n - 1) // 2), "equivalence relations": BELL[n], "partial orders": POSETS[n]}
    W = {"reflexive": f"The {n} diagonal pairs are forced and the other {n * n - n} pairs are free",
         "symmetric": f"Choose the diagonal and one of each off-diagonal pair, {n * (n + 1) // 2} free choices",
         "both reflexive and symmetric": f"Only the {n * (n - 1) // 2} unordered off-diagonal pairs are free",
         "antisymmetric": f"Each diagonal pair is free (2 ways) and each of the {n * (n - 1) // 2} off-diagonal pairs has 3 options",
         "equivalence relations": f"They match the partitions of the set, the Bell number B{subs(n)}", "partial orders": f"The numbers of labeled partial orders on 1 to 5 points are 1, 3, 19, 219 and 4231"}
    kind = r.choice(list(V) + ["functions", "power"]);
    if kind == "functions":
        m = r.randint(2, n + 2); N = r.randint(m, 7); v = math.perm(N, m)
        return "Set theory", f"How many one-to-one functions are there from a {m}-element set to a {N}-element set?", v, [N ** m, math.comb(N, m), m ** N, math.factorial(N), v + 1], f"{N}·{N - 1}·…·{N - m + 1} = {v}."
    if kind == "power":
        a, b = r.randint(1, 3), r.randint(1, 4); v = 2 ** (a * b)
        return "Set theory", f"|A| = {a} and |B| = {b}. How many elements does the power set of A × B have?", v, [2 ** (a + b), 2 ** a * b, a * b, 2 ** a + 2 ** b, (2 ** a) ** (2 ** b) if (2 ** a) ** (2 ** b) != v else v * 2], f"|A × B| = {a * b}, so the power set has 2{sup(a * b)} = {v} elements."
    v = V[kind]; pool = sorted({x for x in list(V.values()) + [2 ** (n * n)] if x != v}); r.shuffle(pool)
    what = f"How many relations on a set with {n} elements are {kind}?" if kind in ("reflexive", "symmetric", "both reflexive and symmetric", "antisymmetric") else f"How many {kind} are there on a set with {n} elements?"
    return "Set theory", what, v, pool[:5], f"{W[kind]}, so the count is {v}."

def o_truth(r):
    V = ["p", "q", "r"]; ops = {"∧": lambda a, b: a and b, "∨": lambda a, b: a or b, "→": lambda a, b: (not a) or b, "↔": lambda a, b: a == b}
    lit = lambda: (r.choice(V), r.random() < 0.35)
    l1, l2, l3, l4 = lit(), lit(), lit(), lit(); o1, o2, o3 = r.choice(list(ops)), r.choice(list(ops)), r.choice(list(ops))
    four = r.random() < 0.6
    show = lambda l: ("¬" if l[1] else "") + l[0]
    txt = f"({show(l1)} {o1} {show(l2)}) {o2} " + (f"({show(l3)} {o3} {show(l4)})" if four else show(l3))
    import itertools
    cnt = 0
    for vals in itertools.product([False, True], repeat=3):
        env = dict(zip(V, vals)); ev = lambda l: env[l[0]] != l[1]
        left = ops[o1](ev(l1), ev(l2)); right_ = ops[o3](ev(l3), ev(l4)) if four else ev(l3)
        cnt += bool(ops[o2](left, right_))
    return "Logic", f"For how many of the 8 assignments of truth values to p, q and r is the statement {txt} true?", cnt, near_ints(cnt, 0, 8, r, 4), f"Check the 8 rows of the truth table. The statement is true in {cnt} of them."

OTHER += [o_supinf, o_telescope, o_seqlim, o_unif_rn, o_compact_rn, o_series_rn, o_topo_rn, o_contour, o_realint, o_cr, o_unity, o_bayes, o_unifsum, o_binom, o_waiting, o_dice, o_onto, o_stars, o_incex, o_paths, o_graph, o_ode2, o_odelin, o_odesep, o_tri3, o_skew, o_newton, o_quad, o_relations, o_truth]

# ------------------------- test assembly -------------------------
def uminus(t):
    """ASCII hyphen used as a minus sign before a digit -> Unicode minus (word hyphens stay)."""
    return re.sub(r"(?<![A-Za-z0-9])-(?=[0-9])", "−", t)
def make_test(t, used):
    """Fill 33/17/16 slots. Each pass lets every template give one more item (cap), so a test
    spreads over as many templates as possible before any template is used twice."""
    rng = random.Random(f"gre-math-test-{t}")
    items = []
    def take(pool, count, tag):
        order = pool[:]; random.Random(f"order-{tag}-{t}").shuffle(order)
        got, cnt, cap = 0, {}, 1
        while got < count and cap <= 60:
            for fn in order:
                if got >= count: break
                if cnt.get(fn.__name__, 0) >= cap: continue
                for s in range(120):
                    sk, q, right, wrongs, why = fn(random.Random(f"{t}-{fn.__name__}-{cap}-{s}"))
                    if q in used: continue
                    used.add(q); cnt[fn.__name__] = cnt.get(fn.__name__, 0) + 1
                    opts, ans = options(right, wrongs, rng)
                    items.append({"skill": sk, "q": uminus(q), "opts": [uminus(o) for o in opts], "ans": ans, "why": uminus(why)}); got += 1
                    break
            cap += 1
    take(CALC, 33, "c"); take(ALG, 17, "a"); take(OTHER, 16, "o")
    rng.shuffle(items)
    return items

def all_tests(first_items):
    used = {it["q"] for it in first_items}
    return [make_test(t, used) for t in range(2, 21)]
