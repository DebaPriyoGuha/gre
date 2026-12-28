"""Generate GRE Mathematics model tests 2-10 from exact templates (answers computed with fractions, so they are always right).
Each test: 33 calculus, 17 algebra, 16 other topics = 66 questions."""
import random, math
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

def make_test(t, used):
    rng = random.Random(f"gre-math-test-{t}")
    items = []
    def take(pool, count):
        got, guard = 0, 0
        while got < count and guard < 2000:
            guard += 1
            fn = pool[(got + t + guard) % len(pool)]
            sk, q, right, wrongs, why = fn(random.Random(f"{t}-{fn.__name__}-{guard}"))
            if q in used: continue
            used.add(q)
            opts, ans = options(right, wrongs, rng)
            items.append({"skill": sk, "q": q, "opts": opts, "ans": ans, "why": why}); got += 1
    take(CALC, 33); take(ALG, 17); take(OTHER, 16)
    rng.shuffle(items)
    return items

def all_tests(first_items):
    used = {it["q"] for it in first_items}
    return [make_test(t, used) for t in range(2, 11)]
