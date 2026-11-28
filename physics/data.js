window.PGRE = {
"topics": [
{
"id": "cm",
"name": "Classical Mechanics",
"weight": 0.2
},
{
"id": "em",
"name": "Electromagnetism",
"weight": 0.18
},
{
"id": "qm",
"name": "Quantum Mechanics",
"weight": 0.13
},
{
"id": "th",
"name": "Thermodynamics and Statistical Mechanics",
"weight": 0.1
},
{
"id": "at",
"name": "Atomic Physics",
"weight": 0.1
},
{
"id": "sp",
"name": "Specialized Topics",
"weight": 0.09
},
{
"id": "op",
"name": "Optics and Wave Phenomena",
"weight": 0.08
},
{
"id": "sr",
"name": "Special Relativity",
"weight": 0.06
},
{
"id": "lab",
"name": "Laboratory Methods",
"weight": 0.06
}
],
"items": [
{
"id": "CM01",
"topic": "cm",
"diff": 1,
"q": "A ball is thrown horizontally at 10 m/s from the top of a cliff 20 m high. Taking g = 10 m/s², how far from the base of the cliff does it land?",
"opts": [
"10 m",
"14 m",
"20 m",
"28 m",
"40 m"
],
"ans": 2,
"solve": "Fall time: 20 = ½(10)t², so t = 2 s. Horizontal distance = 10 × 2 = 20 m.",
"expl": "Horizontal and vertical motions are independent. The fall time comes only from the height.",
"bn": "20 m উঁচু খাড়া পাহাড় থেকে 10 m/s বেগে অনুভূমিকভাবে বল ছোড়া হলো। পড়তে 2 s লাগে, তাই অনুভূমিক দূরত্ব 20 m।"
},
{
"id": "CM02",
"topic": "cm",
"diff": 1,
"q": "A block slides down a frictionless incline that makes angle θ with the horizontal. Its acceleration is",
"opts": [
"g tan θ",
"g sin θ",
"g cos θ",
"g",
"g / sin θ"
],
"ans": 1,
"solve": "Only the component of gravity along the incline, mg sin θ, accelerates the block. a = g sin θ.",
"expl": "Check limits: θ = 0 gives 0, θ = 90° gives free fall g. Only g sin θ passes both.",
"bn": "ঘর্ষণহীন ঢালে ব্লকের ত্বরণ g sin θ, কারণ শুধু ঢাল বরাবর অভিকর্ষের উপাংশ কাজ করে।"
},
{
"id": "CM03",
"topic": "cm",
"diff": 2,
"q": "A projectile is launched from level ground with speed v. Ignoring air resistance, the maximum possible horizontal range is",
"opts": [
"2v²/g",
"v²/(4g)",
"v²/(2g)",
"4v²/g",
"v²/g"
],
"ans": 4,
"solve": "Range R = v² sin 2θ / g, largest at θ = 45°: R = v²/g.",
"expl": "Memorize R = v² sin 2θ/g and H = v² sin²θ/(2g).",
"bn": "সমতল ভূমি থেকে v বেগে নিক্ষিপ্ত বস্তুর সর্বোচ্চ পাল্লা v²/g, যা 45° কোণে পাওয়া যায়।"
},
{
"id": "CM04",
"topic": "cm",
"diff": 1,
"q": "A car rounds a flat circular curve of radius R at speed v. The minimum coefficient of static friction needed to keep it from skidding is",
"opts": [
"v/(Rg)",
"Rg/v²",
"v²/(2Rg)",
"v²/(Rg)",
"√(v²/Rg)"
],
"ans": 3,
"solve": "Friction supplies the centripetal force: μmg ≥ mv²/R, so μ ≥ v²/(Rg).",
"expl": "Mass cancels. Any answer that is not dimensionless (like v/(Rg)) is wrong at once.",
"bn": "সমতল বৃত্তাকার বাঁকে গাড়ি না পিছলানোর জন্য ন্যূনতম ঘর্ষণ সহগ v²/(Rg)।"
},
{
"id": "CM05",
"topic": "cm",
"diff": 2,
"q": "An Atwood machine has masses m and 2m hanging over a massless, frictionless pulley. The magnitude of the acceleration of the masses is",
"opts": [
"g/3",
"g/4",
"g/2",
"g",
"2g/3"
],
"ans": 0,
"solve": "a = (2m − m)g/(2m + m) = g/3.",
"expl": "Atwood: a = (m₁ − m₂)g/(m₁ + m₂). Net force over total mass.",
"bn": "অ্যাটউড যন্ত্রে m ও 2m ভরের ত্বরণ = (2m − m)g/(3m) = g/3।"
},
{
"id": "CM06",
"topic": "cm",
"diff": 1,
"q": "A block sliding on a horizontal floor with initial speed v comes to rest because of kinetic friction with coefficient μ. How far does it slide?",
"opts": [
"v²/(μg)",
"v/(μg)",
"v²/(2μg)",
"2v²/(μg)",
"μv²/(2g)"
],
"ans": 2,
"solve": "Work-energy: μmg d = ½mv², so d = v²/(2μg).",
"expl": "Stopping problems: use energy, not time.",
"bn": "ঘর্ষণের কারণে থামা পর্যন্ত দূরত্ব: μmgd = ½mv², তাই d = v²/(2μg)।"
},
{
"id": "CM07",
"topic": "cm",
"diff": 1,
"q": "A mass m on an ideal spring of constant k oscillates with period",
"opts": [
"√(m/k)/(2π)",
"2π√(m/k)",
"2π√(k/m)",
"π√(m/k)",
"2πmk"
],
"ans": 1,
"solve": "ω = √(k/m), T = 2π/ω = 2π√(m/k).",
"expl": "Heavier mass → slower → longer period. So m must be on top.",
"bn": "স্প্রিং-ভরের দোলনকাল T = 2π√(m/k)।"
},
{
"id": "CM08",
"topic": "cm",
"diff": 2,
"q": "A simple pendulum of length L hangs in an elevator accelerating upward with acceleration a. Its period for small oscillations is",
"opts": [
"2π√(L/g)",
"2π√(L/(g − a))",
"2π√(L/(g + a))",
"2π√(L/a)",
"2π√((g + a)/L)"
],
"ans": 2,
"solve": "In the elevator frame, effective gravity is g + a. T = 2π√(L/(g + a)).",
"expl": "Upward acceleration makes things feel heavier, so the pendulum swings faster.",
"bn": "উপরের দিকে a ত্বরণে চলা লিফটে কার্যকর অভিকর্ষ g + a, তাই দোলনকাল 2π√(L/(g + a))।"
},
{
"id": "CM09",
"topic": "cm",
"diff": 2,
"q": "A uniform rod of length L swings about a pivot at one end. The period of small oscillations is",
"opts": [
"2π√(L/g)",
"2π√(L/(2g))",
"2π√(2L/(3g))",
"2π√(3L/(2g))",
"2π√(L/(3g))"
],
"ans": 2,
"solve": "Physical pendulum: T = 2π√(I/(mgd)) with I = mL²/3, d = L/2. T = 2π√((mL²/3)/(mgL/2)) = 2π√(2L/(3g)).",
"expl": "I about the end of a rod = mL²/3. Learn the physical pendulum formula.",
"bn": "এক প্রান্তে ঝোলানো সুষম দণ্ডের দোলনকাল 2π√(2L/(3g)); I = mL²/3, ভরকেন্দ্র L/2 দূরে।"
},
{
"id": "CM10",
"topic": "cm",
"diff": 2,
"q": "The moment of inertia of a uniform disk of mass M and radius R about an axis perpendicular to the disk through a point on its rim is",
"opts": [
"2MR²",
"MR²",
"5MR²/2",
"3MR²/2",
"MR²/2"
],
"ans": 3,
"solve": "Parallel-axis theorem: I = MR²/2 + MR² = 3MR²/2.",
"expl": "Parallel axis: I = I_cm + Md².",
"bn": "সমান্তরাল অক্ষ উপপাদ্য: চাকতির কিনারা দিয়ে লম্ব অক্ষে I = MR²/2 + MR² = 3MR²/2।"
},
{
"id": "CM11",
"topic": "cm",
"diff": 2,
"q": "A solid sphere starts from rest and rolls without slipping down an incline of vertical height h. Its speed at the bottom is",
"opts": [
"√(10gh/7)",
"√(gh)",
"√(2gh)",
"√(4gh/3)",
"√(6gh/5)"
],
"ans": 0,
"solve": "mgh = ½mv² + ½(2/5 mR²)(v/R)² = (7/10)mv², so v = √(10gh/7).",
"expl": "Rolling objects are slower than a sliding (frictionless) block, because some energy goes into rotation.",
"bn": "ঢাল বেয়ে না পিছলে গড়িয়ে নামা নিরেট গোলকের বেগ √(10gh/7)।"
},
{
"id": "CM12",
"topic": "cm",
"diff": 3,
"q": "Five objects are released from rest at the same height on the same incline: a hoop, a hollow sphere, a solid cylinder and a solid sphere (each rolling without slipping), and a small block sliding without friction. Which reaches the bottom first?",
"opts": [
"The solid sphere",
"The sliding block",
"The solid cylinder",
"The hollow sphere",
"The hoop"
],
"ans": 1,
"solve": "The sliding block puts all its energy into translation, so it is fastest. Among rolling bodies, the smaller I/(mR²), the faster; solid sphere (2/5) wins among them.",
"expl": "Order (fast to slow): block, solid sphere, solid cylinder, hollow sphere, hoop.",
"bn": "একই উচ্চতা থেকে কোনটি আগে নামবে? ঘর্ষণহীন পিছলানো ব্লক, কারণ এর কোনো শক্তি ঘূর্ণনে যায় না।"
},
{
"id": "CM13",
"topic": "cm",
"diff": 2,
"q": "A spinning skater pulls in her arms, reducing her moment of inertia to half its original value. Her rotational kinetic energy",
"opts": [
"increases by a factor of 4",
"increases by a factor of √2",
"stays the same",
"is halved",
"doubles"
],
"ans": 4,
"solve": "L = Iω is conserved, so ω doubles. K = L²/(2I), so halving I doubles K.",
"expl": "The extra energy comes from the work the skater does pulling her arms in.",
"bn": "স্কেটার হাত গুটালে জড়তার ভ্রামক অর্ধেক হয়; কৌণিক ভরবেগ সংরক্ষিত, তাই ঘূর্ণন গতিশক্তি দ্বিগুণ হয়।"
},
{
"id": "CM14",
"topic": "cm",
"diff": 2,
"q": "A particle of mass m moving with speed v collides head-on and elastically with a stationary particle of mass 2m. The velocity of the first particle after the collision is",
"opts": [
"−v/3",
"2v/3",
"v/3",
"0",
"−v"
],
"ans": 0,
"solve": "v₁' = (m₁ − m₂)v/(m₁ + m₂) = (m − 2m)v/(3m) = −v/3.",
"expl": "Light object hitting a heavier one bounces back (negative velocity).",
"bn": "m ভরের কণা স্থির 2m ভরের কণাকে স্থিতিস্থাপক সংঘর্ষে আঘাত করলে প্রথম কণার বেগ −v/3 (পিছনে ফিরে আসে)।"
},
{
"id": "CM15",
"topic": "cm",
"diff": 1,
"q": "A cart of mass m moving at speed v collides with an identical cart at rest, and they stick together. What fraction of the initial kinetic energy is lost?",
"opts": [
"0",
"1/4",
"1/3",
"1/2",
"3/4"
],
"ans": 3,
"solve": "Final speed v/2. Final KE = ½(2m)(v/2)² = mv²/4, half of the initial mv²/2. Lost fraction = 1/2.",
"expl": "Momentum is always conserved in collisions; kinetic energy is not in inelastic ones.",
"bn": "দুটি সমান গাড়ি জোড়া লেগে গেলে গতিশক্তির অর্ধেক হারায়।"
},
{
"id": "CM16",
"topic": "cm",
"diff": 1,
"q": "A 1 kg mass is at x = 0 and a 3 kg mass is at x = 4 m. Where is the center of mass?",
"opts": [
"x = 3.5 m",
"x = 2.5 m",
"x = 2 m",
"x = 1 m",
"x = 3 m"
],
"ans": 4,
"solve": "x_cm = (1·0 + 3·4)/4 = 3 m.",
"expl": "The center of mass is closer to the heavier mass.",
"bn": "1 kg ও 3 kg ভরের ভরকেন্দ্র x = (0 + 12)/4 = 3 m।"
},
{
"id": "CM17",
"topic": "cm",
"diff": 1,
"q": "Which of the following is the Lagrangian of a one-dimensional harmonic oscillator of mass m and spring constant k?",
"opts": [
"mẋ² − kx²",
"½mẋ² + ½kx²",
"½kẋ² − ½mx²",
"½mẋ² − ½kx²",
"½m(ẋ² + x²)"
],
"ans": 3,
"solve": "L = T − V = ½mẋ² − ½kx².",
"expl": "Lagrangian = kinetic minus potential. Hamiltonian (here) = kinetic plus potential.",
"bn": "সরল দোলকের ল্যাগ্রাঞ্জিয়ান L = T − V = ½mẋ² − ½kx²।"
},
{
"id": "CM18",
"topic": "cm",
"diff": 2,
"q": "For a particle moving in a plane with Lagrangian L = ½m(ṙ² + r²θ̇²) − V(r), the generalized momentum conjugate to θ is",
"opts": [
"mrθ̇",
"mr²θ̇²",
"mr²θ̇",
"mṙ",
"½mr²θ̇"
],
"ans": 2,
"solve": "p_θ = ∂L/∂θ̇ = mr²θ̇, which is the angular momentum.",
"expl": "Conjugate momentum = derivative of L with respect to that velocity.",
"bn": "θ এর সংযুক্ত ভরবেগ p_θ = ∂L/∂θ̇ = mr²θ̇, অর্থাৎ কৌণিক ভরবেগ।"
},
{
"id": "CM19",
"topic": "cm",
"diff": 2,
"q": "If a Lagrangian does not depend explicitly on a coordinate q (but does depend on q̇), then",
"opts": [
"∂L/∂q̇ is constant in time",
"the energy is not conserved",
"q is constant in time",
"the system has no equilibrium",
"q̇ is constant in time"
],
"ans": 0,
"solve": "Euler-Lagrange: d/dt(∂L/∂q̇) = ∂L/∂q = 0, so the conjugate momentum is conserved.",
"expl": "A missing (cyclic) coordinate means a conserved momentum. This is Noether's idea in its simplest form.",
"bn": "ল্যাগ্রাঞ্জিয়ানে কোনো স্থানাঙ্ক q না থাকলে (cyclic) তার সংযুক্ত ভরবেগ ∂L/∂q̇ সংরক্ষিত থাকে।"
},
{
"id": "CM20",
"topic": "cm",
"diff": 2,
"q": "Satellite A orbits a planet in a circle of radius R; satellite B orbits the same planet in a circle of radius 4R. The ratio T_B/T_A of their periods is",
"opts": [
"2",
"4",
"8",
"16",
"64"
],
"ans": 2,
"solve": "Kepler's third law: T² ∝ r³, so T_B/T_A = 4^(3/2) = 8.",
"expl": "Period ratio = (radius ratio)^(3/2).",
"bn": "কেপলারের তৃতীয় সূত্র T² ∝ r³। ব্যাসার্ধ 4 গুণ হলে পর্যায়কাল 8 গুণ।"
},
{
"id": "CM21",
"topic": "cm",
"diff": 2,
"q": "A planet has the same density as Earth but twice Earth's radius. Its escape speed is how many times Earth's?",
"opts": [
"4",
"1/2",
"1/√2",
"2",
"√2"
],
"ans": 3,
"solve": "v_esc = √(2GM/R) and M ∝ ρR³, so v_esc ∝ R√ρ. Twice the radius gives twice the escape speed.",
"expl": "Write M in terms of density before scaling.",
"bn": "একই ঘনত্বে ব্যাসার্ধ দ্বিগুণ হলে মুক্তিবেগ v ∝ R√ρ অনুযায়ী দ্বিগুণ হয়।"
},
{
"id": "CM22",
"topic": "cm",
"diff": 2,
"q": "For a satellite in a circular orbit, the total mechanical energy E and kinetic energy K are related by",
"opts": [
"E = −K/2",
"E = −2K",
"E = K",
"E = 2K",
"E = −K"
],
"ans": 4,
"solve": "K = GMm/(2r), U = −GMm/r, E = K + U = −GMm/(2r) = −K.",
"expl": "Virial theorem for 1/r potentials: 2⟨K⟩ = −⟨U⟩.",
"bn": "বৃত্তাকার কক্ষপথে মোট শক্তি E = −K (গতিশক্তির ঋণাত্মক)।"
},
{
"id": "CM23",
"topic": "cm",
"diff": 2,
"q": "For a particle of mass m with angular momentum ℓ moving in a central potential U(r), the effective one-dimensional potential is",
"opts": [
"U(r) + ℓ²/(mr)",
"U(r) + mℓ²/(2r²)",
"U(r) + ℓ/(2mr²)",
"U(r) + ℓ²/(2mr²)",
"U(r) − ℓ²/(2mr²)"
],
"ans": 3,
"solve": "Radial equation gives U_eff = U(r) + ℓ²/(2mr²), the centrifugal barrier.",
"expl": "The barrier term must be positive and grow as r → 0.",
"bn": "কেন্দ্রীয় বলে কার্যকর বিভব U_eff = U(r) + ℓ²/(2mr²); দ্বিতীয় পদটি কেন্দ্রাতিগ বাধা।"
},
{
"id": "CM24",
"topic": "cm",
"diff": 3,
"q": "According to Bertrand's theorem, all bound orbits are closed for which central potentials?",
"opts": [
"U ∝ −1/r and U ∝ r²",
"Only U ∝ r²",
"Any attractive power law",
"Only U ∝ −1/r",
"U ∝ −1/r²"
],
"ans": 0,
"solve": "Only the Kepler (−1/r) and isotropic harmonic oscillator (r²) potentials give closed bound orbits for every initial condition.",
"expl": "Small deviations from 1/r (for example, from general relativity) cause orbit precession.",
"bn": "বার্ট্রান্ডের উপপাদ্য: শুধু −1/r ও r² বিভবে সব বদ্ধ কক্ষপথ বন্ধ (closed) হয়।"
},
{
"id": "CM25",
"topic": "cm",
"diff": 2,
"q": "The motion m ẍ + b ẋ + k x = 0 is critically damped when",
"opts": [
"b = 0",
"b² = 2mk",
"b² = 8mk",
"b² = 4mk",
"b² = mk"
],
"ans": 3,
"solve": "Characteristic equation mr² + br + k = 0 has a double root when b² − 4mk = 0.",
"expl": "Critical damping returns to equilibrium fastest without oscillating.",
"bn": "অবমন্দিত দোলনে b² = 4mk হলে ক্রান্তিক অবমন্দন (critical damping) হয়।"
},
{
"id": "CM26",
"topic": "cm",
"diff": 2,
"q": "A lightly damped driven oscillator has natural frequency ω₀ and resonance full width Δω. Its quality factor Q is approximately",
"opts": [
"ω₀Δω",
"Δω/ω₀",
"(ω₀/Δω)²",
"2πΔω/ω₀",
"ω₀/Δω"
],
"ans": 4,
"solve": "Q ≈ ω₀/Δω: a sharper resonance (small width) means larger Q.",
"expl": "Q also ≈ 2π × (energy stored)/(energy lost per cycle).",
"bn": "গুণমান গুণক Q ≈ ω₀/Δω; অনুনাদ যত সরু, Q তত বড়।"
},
{
"id": "CM27",
"topic": "cm",
"diff": 2,
"q": "Two identical masses m are each attached to a wall by a spring of constant k and to each other by a spring of constant k′ (wall–k–m–k′–m–k–wall). The normal-mode angular frequencies are",
"opts": [
"√(k/m) and √(k′/m)",
"√(k/m) and √((k + k′)/m)",
"√(k/m) and √((k + 2k′)/m)",
"√((k + k′)/m) and √((k + 2k′)/m)",
"√(2k/m) and √(2k′/m)"
],
"ans": 2,
"solve": "In-phase mode: middle spring not stretched, ω = √(k/m). Out-of-phase: middle spring stretched twice as much, ω = √((k + 2k′)/m).",
"expl": "Guess the symmetric and antisymmetric motions; you rarely need the full matrix.",
"bn": "দুটি যুক্ত দোলকের স্বাভাবিক কম্পাঙ্ক: একসাথে দোলায় √(k/m), বিপরীতে দোলায় √((k + 2k′)/m)।"
},
{
"id": "CM28",
"topic": "cm",
"diff": 2,
"q": "An object is dropped from rest from a tall tower in the Northern Hemisphere. Because of Earth's rotation, it lands slightly",
"opts": [
"west of the base",
"south of the base",
"east of the base",
"exactly at the base",
"north of the base"
],
"ans": 2,
"solve": "The top of the tower moves east faster than the base (larger radius), so the object keeps that extra eastward speed. Equivalently, the Coriolis force −2m ω × v points east for downward v.",
"expl": "Falling objects deflect east in both hemispheres.",
"bn": "উত্তর গোলার্ধে উঁচু টাওয়ার থেকে ফেলা বস্তু কোরিওলিস বলের কারণে সামান্য পূর্বে পড়ে।"
},
{
"id": "CM29",
"topic": "cm",
"diff": 1,
"q": "A constant force of 10 N pushes an object at a constant speed of 3 m/s in the direction of the force. The power delivered is",
"opts": [
"3.3 W",
"13 W",
"30 W",
"90 W",
"300 W"
],
"ans": 2,
"solve": "P = Fv = 10 × 3 = 30 W.",
"expl": "Power = force × velocity (component along the force).",
"bn": "ক্ষমতা P = বল × বেগ = 10 × 3 = 30 W।"
},
{
"id": "CM30",
"topic": "cm",
"diff": 2,
"q": "A particle moves in one dimension with potential energy U(x) = x³ − 3x (SI units). A stable equilibrium point is at",
"opts": [
"x = 1",
"x = 0",
"x = −√3",
"x = √3",
"x = −1"
],
"ans": 0,
"solve": "U′ = 3x² − 3 = 0 gives x = ±1. U″ = 6x, positive at x = 1, so x = 1 is stable.",
"expl": "Stable equilibrium: U′ = 0 and U″ &gt; 0 (a minimum).",
"bn": "স্থিতিশীল সাম্যাবস্থা যেখানে U′ = 0 এবং U″ > 0; এখানে x = 1।"
},
{
"id": "CM31",
"topic": "cm",
"diff": 3,
"q": "A particle of mass m moves in the potential U(x) = U₀(x²/a² − 1)². The angular frequency of small oscillations about x = a is",
"opts": [
"√(8U₀/(ma²))",
"√(U₀/(ma²))",
"√(2U₀/(ma²))",
"√(16U₀/(ma²))",
"√(4U₀/(ma²))"
],
"ans": 0,
"solve": "U′ = 2U₀(x²/a² − 1)(2x/a²). At x = a, U″ = 2U₀(2a/a²)² = 8U₀/a². ω = √(U″/m) = √(8U₀/(ma²)).",
"expl": "Small oscillations: ω = √(U″(x₀)/m) at the minimum.",
"bn": "x = a বিন্দুর চারপাশে ক্ষুদ্র দোলনের কৌণিক কম্পাঙ্ক ω = √(U″/m) = √(8U₀/(ma²))।"
},
{
"id": "CM32",
"topic": "cm",
"diff": 1,
"q": "A 0.5 kg ball hits a wall at 10 m/s and rebounds straight back at 10 m/s. The magnitude of the impulse on the ball is",
"opts": [
"0",
"5 N·s",
"10 N·s",
"20 N·s",
"50 N·s"
],
"ans": 2,
"solve": "Δp = m(v_f − v_i) = 0.5 × (10 − (−10)) = 10 N·s.",
"expl": "Direction reverses, so the change is twice mv.",
"bn": "দেয়ালে ধাক্কা খেয়ে একই বেগে ফিরে এলে ঘাত = 2mv = 10 N·s।"
},
{
"id": "CM33",
"topic": "cm",
"diff": 1,
"q": "A 20 N force is applied perpendicular to a wrench at 0.5 m from the bolt. The torque is",
"opts": [
"4 N·m",
"10 N·m",
"20 N·m",
"40 N·m",
"100 N·m"
],
"ans": 1,
"solve": "τ = rF sin 90° = 0.5 × 20 = 10 N·m.",
"expl": "Torque = lever arm × perpendicular force.",
"bn": "টর্ক = বাহুর দৈর্ঘ্য × লম্ব বল = 0.5 × 20 = 10 N·m।"
},
{
"id": "CM34",
"topic": "cm",
"diff": 2,
"q": "A uniform rod of length L, pivoted at one end, is held horizontal and released. Its initial angular acceleration is",
"opts": [
"3g/L",
"g/L",
"2g/L",
"3g/(2L)",
"g/(2L)"
],
"ans": 3,
"solve": "τ = mg(L/2) = Iα with I = mL²/3, so α = 3g/(2L).",
"expl": "The tip's initial acceleration is αL = 3g/2, larger than g. A coin on the tip would lose contact.",
"bn": "এক প্রান্তে কব্জা করা অনুভূমিক দণ্ড ছেড়ে দিলে প্রাথমিক কৌণিক ত্বরণ 3g/(2L)।"
},
{
"id": "CM35",
"topic": "cm",
"diff": 2,
"q": "A uniform rod of length L pivoted at one end is released from horizontal. The speed of its free end when the rod is vertical is",
"opts": [
"√(3gL)",
"√(gL)",
"2√(gL)",
"√(3gL/2)",
"√(2gL)"
],
"ans": 0,
"solve": "Center of mass falls L/2: mg(L/2) = ½(mL²/3)ω², so ω = √(3g/L). Tip speed = ωL = √(3gL).",
"expl": "Use energy with rotational KE ½Iω².",
"bn": "অনুভূমিক থেকে উল্লম্ব হলে দণ্ডের মুক্ত প্রান্তের বেগ √(3gL)।"
},
{
"id": "CM36",
"topic": "cm",
"diff": 2,
"q": "A rocket in deep space ejects gas at speed 2 km/s relative to itself. If its mass falls from m₀ to m₀/e², its change in speed is",
"opts": [
"2e² km/s",
"2 km/s",
"1 km/s",
"4 km/s",
"e² km/s"
],
"ans": 3,
"solve": "Tsiolkovsky: Δv = u ln(m₀/m_f) = 2 × ln(e²) = 4 km/s.",
"expl": "Remember Δv = u ln(m₀/m_f).",
"bn": "রকেট সমীকরণ Δv = u ln(m₀/m_f) = 2 × 2 = 4 km/s।"
},
{
"id": "CM37",
"topic": "cm",
"diff": 1,
"q": "Water flows out of a small hole at depth h below the surface of a large open tank. The exit speed is",
"opts": [
"2√(gh)",
"√(gh)",
"gh",
"√(gh/2)",
"√(2gh)"
],
"ans": 4,
"solve": "Bernoulli between surface and hole: ½v² = gh, v = √(2gh) (Torricelli).",
"expl": "Same as the speed of an object falling freely through height h.",
"bn": "টরিসেলির সূত্র: গভীরতা h এ ছিদ্র দিয়ে পানির বেগ √(2gh)।"
},
{
"id": "CM38",
"topic": "cm",
"diff": 1,
"q": "A block floats in water with three-fourths of its volume submerged. Its density is",
"opts": [
"250 kg/m³",
"500 kg/m³",
"750 kg/m³",
"1000 kg/m³",
"1333 kg/m³"
],
"ans": 2,
"solve": "Floating: ρ_block = (submerged fraction) × ρ_water = 0.75 × 1000 = 750 kg/m³.",
"expl": "Fraction submerged = density ratio.",
"bn": "পানিতে ¾ অংশ ডুবে ভাসলে বস্তুর ঘনত্ব 750 kg/m³।"
},
{
"id": "CM39",
"topic": "cm",
"diff": 1,
"q": "The absolute pressure at a depth of 10 m in a freshwater lake is approximately",
"opts": [
"0.5 atm",
"1 atm",
"2 atm",
"10 atm",
"11 atm"
],
"ans": 2,
"solve": "ρgh = 1000 × 10 × 10 = 10⁵ Pa ≈ 1 atm, plus 1 atm of air: about 2 atm.",
"expl": "Every 10 m of water adds about 1 atm.",
"bn": "হ্রদে 10 m গভীরে পরম চাপ প্রায় 2 atm (1 atm বাতাস + 1 atm পানি)।"
},
{
"id": "CM40",
"topic": "cm",
"diff": 1,
"q": "Incompressible fluid flows through a pipe whose radius narrows to half its original value. The flow speed in the narrow part is",
"opts": [
"four times as large",
"eight times as large",
"the same",
"twice as large",
"half as large"
],
"ans": 0,
"solve": "Continuity: A₁v₁ = A₂v₂. Area ∝ r², so it drops by 4 and speed rises by 4.",
"expl": "Speed scales with 1/r², not 1/r.",
"bn": "ধারাবাহিকতার সূত্র: নলের ব্যাসার্ধ অর্ধেক হলে প্রস্থচ্ছেদ ¼, তাই বেগ 4 গুণ।"
},
{
"id": "CM41",
"topic": "cm",
"diff": 2,
"q": "For the Hamiltonian H = p²/(2m) + ½kq², Hamilton's equations give",
"opts": [
"q̇ = p/m, ṗ = −kq",
"q̇ = p, ṗ = −q",
"q̇ = p/m, ṗ = kq",
"q̇ = −kq, ṗ = p/m",
"q̇ = kq, ṗ = −p/m"
],
"ans": 0,
"solve": "q̇ = ∂H/∂p = p/m; ṗ = −∂H/∂q = −kq.",
"expl": "The minus sign is on ṗ. Together they give mq̈ = −kq.",
"bn": "হ্যামিল্টনের সমীকরণ: q̇ = ∂H/∂p = p/m, ṗ = −∂H/∂q = −kq।"
},
{
"id": "CM42",
"topic": "cm",
"diff": 3,
"q": "The Poisson bracket {q, p} of a coordinate and its conjugate momentum equals",
"opts": [
"iħ",
"1",
"0",
"−1",
"q p"
],
"ans": 1,
"solve": "{q, p} = (∂q/∂q)(∂p/∂p) − (∂q/∂p)(∂p/∂q) = 1.",
"expl": "In quantum mechanics this becomes [q, p] = iħ.",
"bn": "স্থানাঙ্ক ও সংযুক্ত ভরবেগের পয়সন ব্র্যাকেট {q, p} = 1।"
},
{
"id": "CM43",
"topic": "cm",
"diff": 1,
"q": "Two particles of equal mass m interact through a central force. The reduced mass of the system is",
"opts": [
"m/2",
"2m",
"m",
"m/4",
"m²"
],
"ans": 0,
"solve": "μ = m₁m₂/(m₁ + m₂) = m²/(2m) = m/2.",
"expl": "Reduced mass is always smaller than either mass.",
"bn": "সমান ভরের দুটি কণার হ্রাসকৃত ভর μ = m/2।"
},
{
"id": "CM44",
"topic": "cm",
"diff": 2,
"q": "A car drives over the top of a circular hill of radius R. At what speed does it just lose contact with the road?",
"opts": [
"gR",
"√(gR)",
"√(gR/2)",
"√(2gR)",
"2√(gR)"
],
"ans": 1,
"solve": "At the top, mg − N = mv²/R. N = 0 when v = √(gR).",
"expl": "At the top of a hill, the normal force is less than mg.",
"bn": "বৃত্তাকার টিলার চূড়ায় গাড়ি রাস্তা ছেড়ে দেয় যখন v = √(gR), তখন অভিলম্ব বল শূন্য।"
},
{
"id": "CM45",
"topic": "cm",
"diff": 2,
"q": "A small bead slides without friction down a ramp into a vertical loop of radius R. The minimum starting height (above the bottom of the loop) for the bead to complete the loop while staying on the inside track is",
"opts": [
"7R/2",
"3R",
"R",
"5R/2",
"2R"
],
"ans": 3,
"solve": "At the top, need v² ≥ gR. Energy: mgh = mg(2R) + ½m(gR), so h = 5R/2.",
"expl": "A rolling ball (not sliding) needs more: 2.7R for a solid sphere.",
"bn": "উল্লম্ব লুপ সম্পূর্ণ করতে ন্যূনতম উচ্চতা 5R/2, কারণ চূড়ায় v² ≥ gR দরকার।"
},
{
"id": "CM46",
"topic": "cm",
"diff": 2,
"q": "A conical pendulum has a mass on a string of length L that makes a constant angle θ with the vertical. The angular speed of the mass is",
"opts": [
"√(g/(L sin θ))",
"√(g tan θ/L)",
"√(g cos θ/L)",
"√(g/(L cos θ))",
"√(g/L)"
],
"ans": 3,
"solve": "T cos θ = mg, T sin θ = mω²L sin θ. Dividing: ω² = g/(L cos θ).",
"expl": "As θ → 0 it reduces to √(g/L).",
"bn": "কোণিক দোলকের কৌণিক বেগ √(g/(L cos θ))।"
},
{
"id": "CM47",
"topic": "cm",
"diff": 1,
"q": "How much work does gravity do on a satellite during one complete circular orbit?",
"opts": [
"2πRmg",
"mgR",
"−GMm/R",
"GMm/R",
"0"
],
"ans": 4,
"solve": "Gravity is perpendicular to the velocity at every point, so no work is done.",
"expl": "Centripetal forces do no work.",
"bn": "বৃত্তাকার কক্ষপথে মহাকর্ষ বল বেগের লম্ব, তাই এক পূর্ণ আবর্তনে কাজ শূন্য।"
},
{
"id": "CM48",
"topic": "cm",
"diff": 2,
"q": "Inside a uniform solid sphere of mass M and radius R, the gravitational field at distance r = R/2 from the center is what fraction of the field at the surface?",
"opts": [
"1/8",
"1/4",
"1/2",
"1",
"2"
],
"ans": 2,
"solve": "Inside a uniform sphere, g ∝ r (only the inner mass counts: M(r) ∝ r³, g ∝ M(r)/r²). So g(R/2) = g_surface/2.",
"expl": "Same math as Gauss's law for a uniformly charged sphere.",
"bn": "সুষম নিরেট গোলকের ভেতরে g ∝ r, তাই R/2 দূরত্বে পৃষ্ঠের অর্ধেক।"
},
{
"id": "CM49",
"topic": "cm",
"diff": 3,
"q": "For a particle in a stable circular orbit under an inverse-square attractive force, the ratio of kinetic energy to the magnitude of potential energy, K/|U|, is",
"opts": [
"1/4",
"1/2",
"1",
"2",
"4"
],
"ans": 1,
"solve": "K = GMm/(2r), |U| = GMm/r, ratio 1/2.",
"expl": "Virial theorem with U ∝ rⁿ: 2⟨K⟩ = n⟨U⟩. For n = −1, K = −U/2.",
"bn": "ব্যস্ত-বর্গ বলে বৃত্তাকার কক্ষপথে K/|U| = 1/2 (ভাইরিয়াল উপপাদ্য)।"
},
{
"id": "CM50",
"topic": "cm",
"diff": 3,
"q": "A bead of mass m slides on a frictionless circular hoop of radius R that rotates with constant angular speed ω about its vertical diameter. For ω² &gt; g/R, the bead has a stable equilibrium at angle θ from the bottom given by",
"opts": [
"cos θ = ω²R/g",
"cos θ = g/(ω²R)",
"θ = 0 only",
"sin θ = g/(ω²R)",
"tan θ = ω²R/g"
],
"ans": 1,
"solve": "In the rotating frame: mg sin θ = mω²(R sin θ) cos θ, so cos θ = g/(ω²R) (non-zero θ exists only when ω² &gt; g/R).",
"expl": "Below the critical speed, the bottom (θ = 0) is the stable point.",
"bn": "ঘূর্ণায়মান বৃত্তাকার রিংয়ে পুঁতির স্থিতিশীল অবস্থান cos θ = g/(ω²R), যদি ω² > g/R।"
},
{
"id": "CM51",
"topic": "cm",
"diff": 2,
"q": "A block of mass m on a horizontal frictionless table is attached to a hanging mass M by a string over a massless pulley at the table's edge. The tension in the string is",
"opts": [
"mMg/(m + M)",
"Mg",
"mg",
"(M − m)g",
"MMg/(m + M)"
],
"ans": 0,
"solve": "a = Mg/(m + M). Tension pulls m: T = ma = mMg/(m + M).",
"expl": "Tension is less than Mg because the hanging mass accelerates downward.",
"bn": "টেবিলে m ও ঝুলন্ত M ভর সুতায় যুক্ত। সুতার টান T = mMg/(m + M)।"
},
{
"id": "CM52",
"topic": "cm",
"diff": 3,
"q": "A uniform ladder of length L leans against a frictionless wall. The floor has coefficient of static friction μ. The smallest angle θ with the floor at which the ladder does not slip satisfies",
"opts": [
"tan θ = 1/μ",
"tan θ = μ",
"tan θ = 1/(2μ)",
"sin θ = μ",
"tan θ = 2μ"
],
"ans": 2,
"solve": "Torques about the base: N_wall L sin θ = mg (L/2) cos θ. N_wall = friction ≤ μmg. So mg cos θ/(2 sin θ) ≤ μmg, giving tan θ ≥ 1/(2μ).",
"expl": "Classic ladder problem: take torques about the base to remove two unknown forces.",
"bn": "ঘর্ষণহীন দেয়ালে হেলানো মই না পিছলানোর ন্যূনতম কোণ tan θ = 1/(2μ)।"
},
{
"id": "EM01",
"topic": "em",
"diff": 1,
"q": "The distance between two point charges is doubled. The electrostatic force between them becomes",
"opts": [
"2 times as large",
"4 times as large",
"1/4 as large",
"unchanged",
"1/2 as large"
],
"ans": 2,
"solve": "Coulomb's law: F ∝ 1/r². Doubling r divides F by 4.",
"expl": "Inverse-square laws: double the distance, one quarter the force.",
"bn": "দুটি আধানের দূরত্ব দ্বিগুণ করলে বল ¼ হয় (কুলম্বের সূত্র F ∝ 1/r²)।"
},
{
"id": "EM02",
"topic": "em",
"diff": 1,
"q": "The electric field at distance r from an infinitely long straight line of charge with linear density λ has magnitude",
"opts": [
"λ/(2πε₀r)",
"λ/(ε₀r)",
"λ/(2ε₀)",
"λr/(2πε₀)",
"λ/(4πε₀r²)"
],
"ans": 0,
"solve": "Gauss's law with a cylinder of radius r, length ℓ: E(2πrℓ) = λℓ/ε₀, so E = λ/(2πε₀r).",
"expl": "Line: 1/r. Point: 1/r². Plane: constant.",
"bn": "অসীম রৈখিক আধানের জন্য তড়িৎক্ষেত্র E = λ/(2πε₀r) (গাউসের সূত্র, বেলন পৃষ্ঠ)।"
},
{
"id": "EM03",
"topic": "em",
"diff": 1,
"q": "The electric field near an infinite nonconducting sheet with uniform surface charge density σ is",
"opts": [
"zero",
"σ/ε₀",
"σ/(4πε₀)",
"2σ/ε₀",
"σ/(2ε₀)"
],
"ans": 4,
"solve": "A Gaussian pillbox through the sheet has two faces: 2EA = σA/ε₀, so E = σ/(2ε₀).",
"expl": "Just outside a CONDUCTOR the field is σ/ε₀, because the field inside is zero.",
"bn": "অসীম অপরিবাহী পাতের কাছে তড়িৎক্ষেত্র σ/(2ε₀); পরিবাহীর ঠিক বাইরে σ/ε₀।"
},
{
"id": "EM04",
"topic": "em",
"diff": 1,
"q": "A hollow metal sphere is given a net charge Q. In electrostatic equilibrium, the charge resides",
"opts": [
"at the center",
"on the inner surface only",
"uniformly throughout the metal",
"half on each surface",
"on the outer surface only"
],
"ans": 4,
"solve": "The field inside a conductor is zero; Gauss's law then shows no charge on the inner surface (no charge in the cavity), so all of Q is on the outer surface.",
"expl": "If a charge q sits inside the cavity, −q appears on the inner surface.",
"bn": "ফাঁপা ধাতব গোলকে দেওয়া আধান সাম্যাবস্থায় শুধু বাইরের পৃষ্ঠে থাকে।"
},
{
"id": "EM05",
"topic": "em",
"diff": 2,
"q": "Inside a uniformly charged solid (nonconducting) sphere, the magnitude of the electric field at distance r from the center is",
"opts": [
"constant",
"proportional to 1/r",
"proportional to r",
"proportional to 1/r²",
"zero"
],
"ans": 2,
"solve": "Enclosed charge ∝ r³, area ∝ r², so E ∝ r.",
"expl": "Same shape as gravity inside a uniform planet.",
"bn": "সুষম আধানযুক্ত নিরেট গোলকের ভেতরে E ∝ r।"
},
{
"id": "EM06",
"topic": "em",
"diff": 1,
"q": "How much work is needed to bring a charge q from infinity to a distance r from a fixed point charge Q (both positive)?",
"opts": [
"kQ/r",
"zero",
"kQq/r²",
"kQq/r",
"2kQq/r"
],
"ans": 3,
"solve": "W = qV = q(kQ/r) = kQq/r, where k = 1/(4πε₀).",
"expl": "Potential energy of two point charges: U = kQq/r.",
"bn": "অসীম থেকে আধান q কে Q থেকে r দূরত্বে আনতে কাজ kQq/r।"
},
{
"id": "EM07",
"topic": "em",
"diff": 1,
"q": "The plate separation of an isolated parallel-plate capacitor is doubled. Its capacitance",
"opts": [
"is halved",
"is unchanged",
"quadruples",
"is quartered",
"doubles"
],
"ans": 0,
"solve": "C = ε₀A/d. Doubling d halves C.",
"expl": "Bigger plates or smaller gap means more capacitance.",
"bn": "সমান্তরাল পাত ধারকের পাতের দূরত্ব দ্বিগুণ হলে ধারকত্ব অর্ধেক হয় (C = ε₀A/d)।"
},
{
"id": "EM08",
"topic": "em",
"diff": 2,
"q": "A charged parallel-plate capacitor is disconnected from its battery. A dielectric slab with constant κ is then inserted to fill the gap. The stored energy",
"opts": [
"stays the same",
"decreases by a factor of κ",
"decreases by a factor of κ²",
"increases by a factor of κ",
"increases by a factor of κ²"
],
"ans": 1,
"solve": "Q is fixed and C → κC, so U = Q²/(2C) → U/κ.",
"expl": "Fixed Q: use Q²/(2C). Fixed V (battery connected): use ½CV², and U rises by κ.",
"bn": "ব্যাটারি বিচ্ছিন্ন (আধান স্থির) অবস্থায় ডাইইলেকট্রিক দিলে সঞ্চিত শক্তি κ গুণ কমে।"
},
{
"id": "EM09",
"topic": "em",
"diff": 1,
"q": "Two identical capacitors, each of capacitance C, are connected in series. The equivalent capacitance is",
"opts": [
"C/2",
"C/4",
"4C",
"2C",
"C"
],
"ans": 0,
"solve": "Series: 1/C_eq = 1/C + 1/C = 2/C, so C_eq = C/2.",
"expl": "Capacitors combine opposite to resistors.",
"bn": "দুটি সমান ধারক শ্রেণিতে যুক্ত করলে তুল্য ধারকত্ব C/2।"
},
{
"id": "EM10",
"topic": "em",
"diff": 1,
"q": "A 6 Ω resistor and a 3 Ω resistor are connected in parallel. The equivalent resistance is",
"opts": [
"1 Ω",
"2 Ω",
"4.5 Ω",
"9 Ω",
"18 Ω"
],
"ans": 1,
"solve": "R = (6 × 3)/(6 + 3) = 2 Ω.",
"expl": "A parallel combination is always smaller than the smallest resistor.",
"bn": "6 Ω ও 3 Ω সমান্তরালে যুক্ত করলে তুল্য রোধ 2 Ω।"
},
{
"id": "EM11",
"topic": "em",
"diff": 1,
"q": "A 2 kΩ resistor and a 5 μF capacitor form an RC circuit. The time constant is",
"opts": [
"0.4 ms",
"2.5 ms",
"10 ms",
"100 ms",
"10 s"
],
"ans": 2,
"solve": "τ = RC = (2 × 10³)(5 × 10⁻⁶) = 10⁻² s = 10 ms.",
"expl": "After one τ, a charging capacitor reaches about 63% of its final charge.",
"bn": "RC বর্তনীর সময় ধ্রুবক τ = RC = 10 ms।"
},
{
"id": "EM12",
"topic": "em",
"diff": 1,
"q": "An ideal LC circuit oscillates with angular frequency",
"opts": [
"√(LC)",
"1/√(LC)",
"√(L/C)",
"L/C",
"1/(2π LC)"
],
"ans": 1,
"solve": "LQ̈ + Q/C = 0 gives ω = 1/√(LC).",
"expl": "Same structure as a mass-spring system: L ↔ m, 1/C ↔ k.",
"bn": "আদর্শ LC বর্তনীর কৌণিক কম্পাঙ্ক ω = 1/√(LC)।"
},
{
"id": "EM13",
"topic": "em",
"diff": 1,
"q": "In a series RL circuit connected to a battery at t = 0, the current rises with time constant",
"opts": [
"R/L",
"RL",
"L/R",
"1/(RL)",
"√(L/R)"
],
"ans": 2,
"solve": "I(t) = (V/R)(1 − e^(−tR/L)), so τ = L/R.",
"expl": "Check units: henry/ohm = seconds.",
"bn": "RL বর্তনীতে বিদ্যুৎ প্রবাহের সময় ধ্রুবক τ = L/R।"
},
{
"id": "EM14",
"topic": "em",
"diff": 2,
"q": "Two identical light bulbs (resistance R each) are connected first in series and then in parallel across the same ideal battery. The ratio of total power, series to parallel, is",
"opts": [
"1/4",
"1/2",
"1",
"2",
"4"
],
"ans": 0,
"solve": "Series: P = V²/(2R). Parallel: P = V²/(R/2) = 2V²/R. Ratio = 1/4.",
"expl": "With a fixed voltage, lower total resistance means more power.",
"bn": "দুটি বাল্ব শ্রেণি বনাম সমান্তরালে মোট ক্ষমতার অনুপাত 1/4।"
},
{
"id": "EM15",
"topic": "em",
"diff": 1,
"q": "The magnetic field at distance r from a long straight wire carrying current I has magnitude",
"opts": [
"μ₀I r",
"μ₀I/(2r)",
"μ₀I/r²",
"μ₀I/(4πr²)",
"μ₀I/(2πr)"
],
"ans": 4,
"solve": "Ampère's law: B(2πr) = μ₀I.",
"expl": "Compare: center of a loop of radius R is μ₀I/(2R).",
"bn": "লম্বা সোজা তারের চারপাশে চৌম্বক ক্ষেত্র B = μ₀I/(2πr)।"
},
{
"id": "EM16",
"topic": "em",
"diff": 2,
"q": "The magnetic field at the center of a circular loop of radius R carrying current I is",
"opts": [
"μ₀I/(2R)",
"μ₀IR/2",
"μ₀I/(4R)",
"μ₀I/(2πR)",
"μ₀I/R²"
],
"ans": 0,
"solve": "Biot-Savart: every element is at distance R and perpendicular, B = (μ₀I/4πR²)(2πR) = μ₀I/(2R).",
"expl": "Loop center: μ₀I/(2R). Long wire: μ₀I/(2πr). Do not mix them up.",
"bn": "বৃত্তাকার লুপের কেন্দ্রে চৌম্বক ক্ষেত্র μ₀I/(2R)।"
},
{
"id": "EM17",
"topic": "em",
"diff": 1,
"q": "A long solenoid has n turns per unit length and carries current I. The magnetic field inside is",
"opts": [
"μ₀n²I",
"μ₀nI",
"μ₀I/n",
"zero",
"μ₀nI/2"
],
"ans": 1,
"solve": "Ampère's law with a rectangular loop: B ℓ = μ₀ n ℓ I.",
"expl": "Inside a long solenoid the field is uniform; outside it is nearly zero.",
"bn": "লম্বা সলিনয়েডের ভেতরে চৌম্বক ক্ষেত্র B = μ₀nI।"
},
{
"id": "EM18",
"topic": "em",
"diff": 2,
"q": "Two long parallel wires a distance d apart carry currents I₁ and I₂ in the same direction. The force per unit length between them is",
"opts": [
"μ₀I₁I₂/(2πd), attractive",
"μ₀I₁I₂/d, repulsive",
"μ₀I₁I₂/(4πd²), attractive",
"zero",
"μ₀I₁I₂/(2πd), repulsive"
],
"ans": 0,
"solve": "Field of wire 1 at wire 2: μ₀I₁/(2πd). Force per length: I₂B. Same direction currents attract.",
"expl": "Opposite rule to charges: like currents attract.",
"bn": "একই দিকে প্রবাহিত দুই সমান্তরাল তারের মধ্যে প্রতি একক দৈর্ঘ্যে আকর্ষণ বল μ₀I₁I₂/(2πd)।"
},
{
"id": "EM19",
"topic": "em",
"diff": 2,
"q": "A charged particle moves in a circle in a uniform magnetic field. If its speed is doubled (non-relativistically), its period of revolution",
"opts": [
"is halved",
"is quartered",
"quadruples",
"doubles",
"is unchanged"
],
"ans": 4,
"solve": "r = mv/(qB) doubles, but T = 2πm/(qB) does not depend on v.",
"expl": "This speed independence is why the cyclotron works.",
"bn": "সুষম চৌম্বক ক্ষেত্রে আধানের ঘূর্ণনকাল T = 2πm/(qB) বেগের উপর নির্ভর করে না।"
},
{
"id": "EM20",
"topic": "em",
"diff": 1,
"q": "In a velocity selector with crossed uniform fields E and B, particles pass undeflected if their speed is",
"opts": [
"EB",
"E²/B",
"E/B",
"B/E",
"√(E/B)"
],
"ans": 2,
"solve": "qE = qvB, so v = E/B.",
"expl": "Check units: (V/m)/T = m/s.",
"bn": "বেগ নির্বাচকে বিচ্যুত না হওয়ার শর্ত qE = qvB, তাই v = E/B।"
},
{
"id": "EM21",
"topic": "em",
"diff": 2,
"q": "A loop of area A lies perpendicular to a uniform magnetic field B(t) = B₀ sin ωt. The amplitude of the induced emf is",
"opts": [
"B₀ω/A",
"B₀A/ω",
"B₀A",
"B₀Aω",
"B₀Aω²"
],
"ans": 3,
"solve": "Φ = B₀A sin ωt, emf = −dΦ/dt = −B₀Aω cos ωt.",
"expl": "Faster change gives larger emf, so ω must multiply.",
"bn": "ফ্যারাডের সূত্র: প্ররোচিত তড়িচ্চালক বলের বিস্তার B₀Aω।"
},
{
"id": "EM22",
"topic": "em",
"diff": 1,
"q": "A strong magnet is dropped down a vertical copper pipe. Compared with free fall, it",
"opts": [
"falls much more slowly",
"falls at the same rate",
"stops completely",
"falls faster",
"is pushed upward out of the pipe"
],
"ans": 0,
"solve": "The changing flux induces eddy currents in the copper which, by Lenz's law, oppose the motion.",
"expl": "Copper is not magnetic; the effect comes only from induced currents.",
"bn": "তামার নলে চুম্বক ফেললে এডি কারেন্টের (লেঞ্জের সূত্র) কারণে অনেক ধীরে পড়ে।"
},
{
"id": "EM23",
"topic": "em",
"diff": 1,
"q": "A metal rod of length L moves with speed v perpendicular to its length and to a uniform magnetic field B. The emf between its ends is",
"opts": [
"BL/v",
"Bv/L",
"BLv",
"BLv²",
"zero"
],
"ans": 2,
"solve": "Motional emf = vBL.",
"expl": "Each electron feels force qvB along the rod; work per charge over length L gives vBL.",
"bn": "চৌম্বক ক্ষেত্রে v বেগে চলমান L দৈর্ঘ্যের দণ্ডে গতিজ তড়িচ্চালক বল BLv।"
},
{
"id": "EM24",
"topic": "em",
"diff": 1,
"q": "The energy stored in an inductor L carrying current I is",
"opts": [
"½LI",
"LI",
"½LI²",
"½L²I",
"LI²"
],
"ans": 2,
"solve": "U = ½LI², analogous to ½mv² and ½CV².",
"expl": "Energy is stored in the magnetic field.",
"bn": "আবেশকে সঞ্চিত শক্তি ½LI²।"
},
{
"id": "EM25",
"topic": "em",
"diff": 1,
"q": "Which of Maxwell's equations expresses the absence of magnetic monopoles?",
"opts": [
"∇·J = −∂ρ/∂t",
"∇×B = μ₀J + μ₀ε₀ ∂E/∂t",
"∇·E = ρ/ε₀",
"∇×E = −∂B/∂t",
"∇·B = 0"
],
"ans": 4,
"solve": "∇·B = 0 means magnetic field lines never begin or end: no magnetic charge.",
"expl": "∇·E = ρ/ε₀ is Gauss's law for electric charge; ∇·J = −∂ρ/∂t is continuity, not a Maxwell equation.",
"bn": "∇·B = 0 সমীকরণটি চৌম্বক একমেরুর অনুপস্থিতি বোঝায়।"
},
{
"id": "EM26",
"topic": "em",
"diff": 2,
"q": "Maxwell's displacement current term in the Ampère-Maxwell law is",
"opts": [
"∂ρ/∂t",
"μ₀J",
"ε₀∇·E",
"ε₀ ∂B/∂t",
"μ₀ε₀ ∂E/∂t"
],
"ans": 4,
"solve": "∇×B = μ₀J + μ₀ε₀ ∂E/∂t. The second term makes the law consistent with charge conservation (charging capacitor).",
"expl": "This term is what predicts electromagnetic waves.",
"bn": "অ্যাম্পিয়ার-ম্যাক্সওয়েল সূত্রে সরণ প্রবাহ পদ μ₀ε₀ ∂E/∂t।"
},
{
"id": "EM27",
"topic": "em",
"diff": 1,
"q": "The speed of electromagnetic waves in vacuum is",
"opts": [
"1/√(μ₀ε₀)",
"√(μ₀/ε₀)",
"μ₀ε₀",
"√(μ₀ε₀)",
"1/(μ₀ε₀)"
],
"ans": 0,
"solve": "The wave equation from Maxwell's equations gives c = 1/√(μ₀ε₀).",
"expl": "√(μ₀/ε₀) ≈ 377 Ω is the impedance of free space, not a speed.",
"bn": "শূন্যস্থানে তড়িৎচুম্বকীয় তরঙ্গের বেগ c = 1/√(μ₀ε₀)।"
},
{
"id": "EM28",
"topic": "em",
"diff": 1,
"q": "In a plane electromagnetic wave in vacuum, the amplitudes of the electric and magnetic fields are related by",
"opts": [
"B₀ = cE₀",
"B₀ = √(E₀/c)",
"B₀ = E₀/c",
"B₀ = E₀/c²",
"B₀ = E₀"
],
"ans": 2,
"solve": "From Faraday's law for a plane wave, E₀ = cB₀.",
"expl": "In SI units B is numerically tiny compared with E.",
"bn": "সমতল তড়িৎচুম্বকীয় তরঙ্গে B₀ = E₀/c।"
},
{
"id": "EM29",
"topic": "em",
"diff": 2,
"q": "The Poynting vector, giving the energy flux of an electromagnetic field, is",
"opts": [
"μ₀ E × B",
"½ε₀E²",
"ε₀ E × B",
"(1/μ₀) E × B",
"(1/μ₀) E · B"
],
"ans": 3,
"solve": "S = (1/μ₀) E × B, pointing in the direction of wave travel.",
"expl": "½ε₀E² is an energy density, not a flux.",
"bn": "পয়েন্টিং ভেক্টর S = (1/μ₀) E × B, শক্তির প্রবাহ নির্দেশ করে।"
},
{
"id": "EM30",
"topic": "em",
"diff": 2,
"q": "A light beam of intensity I falls at normal incidence on a perfectly reflecting surface. The radiation pressure is",
"opts": [
"2I/c",
"Ic",
"I/c²",
"I/(2c)",
"I/c"
],
"ans": 0,
"solve": "Absorbed light gives pressure I/c. Reflection reverses the momentum, doubling it: 2I/c.",
"expl": "Momentum of light = energy/c.",
"bn": "সম্পূর্ণ প্রতিফলক পৃষ্ঠে আলোর চাপ 2I/c (শোষক পৃষ্ঠে I/c)।"
},
{
"id": "EM31",
"topic": "em",
"diff": 3,
"q": "At an interface carrying free surface charge σ_f (and no surface current), which field component is continuous across the boundary?",
"opts": [
"normal component of E",
"tangential component of E",
"both components of E",
"tangential component of D",
"normal component of D"
],
"ans": 1,
"solve": "∮E·dl = 0 gives continuous tangential E. Normal D jumps by σ_f.",
"expl": "Remember: tangential E and normal B are always continuous.",
"bn": "সীমানায় E এর স্পর্শকীয় উপাংশ অবিচ্ছিন্ন থাকে; D এর লম্ব উপাংশ σ_f পরিমাণ লাফ দেয়।"
},
{
"id": "EM32",
"topic": "em",
"diff": 1,
"q": "Far from an electric dipole, the electric field magnitude decreases with distance r as",
"opts": [
"1/r⁴",
"1/r³",
"1/r",
"1/r²",
"e^(−r)"
],
"ans": 1,
"solve": "Dipole potential ∝ 1/r², so the field ∝ 1/r³.",
"expl": "Each higher multipole adds one more power of 1/r.",
"bn": "দ্বিমেরু থেকে দূরে তড়িৎক্ষেত্র 1/r³ হারে কমে।"
},
{
"id": "EM33",
"topic": "em",
"diff": 2,
"q": "The electric potential of an ideal dipole p at position (r, θ) measured from the dipole axis is",
"opts": [
"p cos θ/(4πε₀r)",
"p cos θ/(4πε₀r²)",
"p cos θ/(4πε₀r³)",
"p sin θ/(4πε₀r²)",
"p/(4πε₀r³)"
],
"ans": 1,
"solve": "V = p·r̂/(4πε₀r²) = p cos θ/(4πε₀r²).",
"expl": "Potential is zero on the plane perpendicular to the dipole (θ = 90°).",
"bn": "দ্বিমেরুর বিভব V = p cos θ/(4πε₀r²)।"
},
{
"id": "EM34",
"topic": "em",
"diff": 3,
"q": "A point charge q is held at distance d from an infinite grounded conducting plane. The force on the charge is",
"opts": [
"q²/(4πε₀d²), repulsive",
"q²/(8πε₀d²), attractive",
"q²/(16πε₀d²), attractive",
"q²/(4πε₀d²), attractive",
"zero"
],
"ans": 2,
"solve": "Image charge −q at distance 2d: F = q²/(4πε₀(2d)²) = q²/(16πε₀d²), toward the plane.",
"expl": "Method of images: replace the plane by a mirror charge −q.",
"bn": "ভূসংযুক্ত পরিবাহী তল থেকে d দূরে আধানের উপর বল q²/(16πε₀d²), আকর্ষণী (প্রতিবিম্ব আধান −q, দূরত্ব 2d)।"
},
{
"id": "EM35",
"topic": "em",
"diff": 1,
"q": "The energy density of an electric field E in vacuum is",
"opts": [
"½ε₀E²",
"ε₀E²",
"½ε₀E",
"E²/(2μ₀)",
"ε₀E"
],
"ans": 0,
"solve": "u = ½ε₀E². (Magnetic: B²/(2μ₀).)",
"expl": "Both energy densities are squares of the field.",
"bn": "শূন্যস্থানে তড়িৎক্ষেত্রের শক্তি ঘনত্ব ½ε₀E²।"
},
{
"id": "EM36",
"topic": "em",
"diff": 2,
"q": "According to the Larmor formula, the power radiated by a nonrelativistic accelerating point charge q with acceleration a is proportional to",
"opts": [
"q²a²",
"q²a",
"qa²",
"q²/a",
"qa"
],
"ans": 0,
"solve": "P = q²a²/(6πε₀c³).",
"expl": "Only ACCELERATING charges radiate; constant velocity gives no radiation.",
"bn": "লারমোর সূত্র: ত্বরিত আধানের বিকিরণ ক্ষমতা q²a² এর সমানুপাতিক।"
},
{
"id": "EM37",
"topic": "em",
"diff": 3,
"q": "For a good conductor, the skin depth for an electromagnetic wave of angular frequency ω varies as",
"opts": [
"√ω",
"independent of ω",
"1/ω",
"ω",
"1/√ω"
],
"ans": 4,
"solve": "δ = √(2/(μσω)) ∝ 1/√ω.",
"expl": "Higher frequency penetrates less: AC current crowds near the surface.",
"bn": "ভালো পরিবাহীতে স্কিন গভীরতা δ ∝ 1/√ω।"
},
{
"id": "EM38",
"topic": "em",
"diff": 1,
"q": "A flat loop of area A carries current I. Its magnetic dipole moment has magnitude",
"opts": [
"μ₀IA",
"IA",
"I/A",
"IA²",
"I²A"
],
"ans": 1,
"solve": "m = IA, directed by the right-hand rule.",
"expl": "For N turns, m = NIA.",
"bn": "বিদ্যুৎবাহী লুপের চৌম্বক দ্বিমেরু ভ্রামক m = IA।"
},
{
"id": "EM39",
"topic": "em",
"diff": 2,
"q": "A magnetic dipole m in a uniform field B has potential energy",
"opts": [
"m × B",
"−m × B",
"−m·B",
"m·B",
"½ m·B"
],
"ans": 2,
"solve": "U = −m·B: lowest when m is parallel to B. The torque is m × B.",
"expl": "Same form as an electric dipole: U = −p·E.",
"bn": "সুষম চৌম্বক ক্ষেত্রে দ্বিমেরুর বিভব শক্তি U = −m·B; টর্ক m × B।"
},
{
"id": "EM40",
"topic": "em",
"diff": 1,
"q": "A battery of emf 12 V with internal resistance 1 Ω is connected to a 5 Ω resistor. The terminal voltage of the battery is",
"opts": [
"2 V",
"5 V",
"10 V",
"12 V",
"14 V"
],
"ans": 2,
"solve": "I = 12/(5 + 1) = 2 A. Terminal voltage = 12 − 2(1) = 10 V.",
"expl": "Internal resistance always lowers the terminal voltage when current flows.",
"bn": "অভ্যন্তরীণ রোধ 1 Ω এর ব্যাটারি 5 Ω রোধে যুক্ত: প্রবাহ 2 A, প্রান্তীয় বিভব 10 V।"
},
{
"id": "EM41",
"topic": "em",
"diff": 1,
"q": "An AC voltage has a peak value of 170 V. Its rms value is about",
"opts": [
"85 V",
"120 V",
"170 V",
"240 V",
"340 V"
],
"ans": 1,
"solve": "V_rms = V₀/√2 = 170/1.414 ≈ 120 V.",
"expl": "For sinusoids, rms = peak/√2.",
"bn": "সর্বোচ্চ মান 170 V হলে rms মান 170/√2 ≈ 120 V।"
},
{
"id": "EM42",
"topic": "em",
"diff": 2,
"q": "At resonance, the impedance of a series RLC circuit is",
"opts": [
"√(R² + (ωL)²)",
"zero",
"ωL",
"1/(ωC)",
"R"
],
"ans": 4,
"solve": "Z = √(R² + (ωL − 1/ωC)²); at resonance the reactances cancel, Z = R.",
"expl": "At resonance the current is maximum and in phase with the voltage.",
"bn": "অনুনাদে শ্রেণি RLC বর্তনীর প্রতিবন্ধকতা Z = R।"
},
{
"id": "EM43",
"topic": "em",
"diff": 1,
"q": "An ideal transformer has 100 turns on the primary and 500 on the secondary. If the primary voltage is 120 V, the secondary voltage is",
"opts": [
"24 V",
"120 V",
"500 V",
"600 V",
"1200 V"
],
"ans": 3,
"solve": "V_s/V_p = N_s/N_p = 5, so V_s = 600 V.",
"expl": "Current scales the opposite way, so power stays the same.",
"bn": "আদর্শ ট্রান্সফর্মারে V_s/V_p = N_s/N_p = 5, তাই 600 V।"
},
{
"id": "EM44",
"topic": "em",
"diff": 3,
"q": "Which vector potential A gives a uniform magnetic field B = B₀ ẑ?",
"opts": [
"A = B₀ (x, y, 0)",
"A = B₀ (x, 0, 0)",
"A = ½B₀ (−y, x, 0)",
"A = B₀ (0, 0, z)",
"A = ½B₀ (y, x, 0)"
],
"ans": 2,
"solve": "∇×A for A = ½B₀(−y, x, 0): z-component = ∂A_y/∂x − ∂A_x/∂y = ½B₀ + ½B₀ = B₀.",
"expl": "Check the curl of each choice; gradients (like (x, y, 0)) have zero curl.",
"bn": "সুষম B₀ ẑ ক্ষেত্রের জন্য ভেক্টর বিভব A = ½B₀(−y, x, 0), কারণ এর curl = B₀ ẑ।"
},
{
"id": "EM45",
"topic": "em",
"diff": 2,
"q": "In a region, the electric field is E = k r r̂ (spherical coordinates, k constant). The charge density there is",
"opts": [
"3kε₀",
"kε₀/r",
"kε₀",
"2kε₀",
"0"
],
"ans": 0,
"solve": "∇·E = (1/r²) d(r²·kr)/dr = 3k. ρ = ε₀∇·E = 3kε₀.",
"expl": "A field growing linearly with r means uniform charge density (like inside a charged ball).",
"bn": "E = k r r̂ হলে আধান ঘনত্ব ρ = ε₀∇·E = 3kε₀।"
},
{
"id": "EM46",
"topic": "em",
"diff": 2,
"q": "A conducting sphere of radius R carries charge Q. The electric potential at its center (zero at infinity) is",
"opts": [
"kQ/R",
"3kQ/(2R)",
"infinite",
"kQ/(2R)",
"0"
],
"ans": 0,
"solve": "E = 0 inside, so the potential is constant inside and equals the surface value kQ/R.",
"expl": "Zero field does not mean zero potential.",
"bn": "আধানযুক্ত পরিবাহী গোলকের কেন্দ্রে বিভব kQ/R (ভেতরে ক্ষেত্র শূন্য কিন্তু বিভব ধ্রুব)।"
},
{
"id": "EM47",
"topic": "em",
"diff": 1,
"q": "How much work is done by the electric field on a charge moved along an equipotential surface?",
"opts": [
"qV",
"It depends on the path",
"zero",
"qE·d",
"−qV"
],
"ans": 2,
"solve": "W = −qΔV = 0, since ΔV = 0 on an equipotential.",
"expl": "Field lines are always perpendicular to equipotentials.",
"bn": "সমবিভব তল বরাবর আধান সরালে তড়িৎক্ষেত্রের কাজ শূন্য।"
},
{
"id": "EM48",
"topic": "em",
"diff": 2,
"q": "The sign of the Hall voltage in a current-carrying conductor in a magnetic field reveals",
"opts": [
"the resistivity",
"the temperature",
"the drift speed only",
"the magnitude of B only",
"the sign of the charge carriers"
],
"ans": 4,
"solve": "Positive and negative carriers drifting in opposite directions are pushed to the same side, so the side's charge sign shows the carrier sign.",
"expl": "Hall effect: V_H = IB/(nqt); it also gives carrier density n.",
"bn": "হল বিভবের চিহ্ন থেকে আধান বাহকের চিহ্ন (ধনাত্মক না ঋণাত্মক) জানা যায়।"
},
{
"id": "EM49",
"topic": "em",
"diff": 2,
"q": "The energy stored in the magnetic field inside a long solenoid of volume V with field B is",
"opts": [
"μ₀B²V/2",
"ε₀B²V/2",
"B²V/(2μ₀)",
"B²V/μ₀",
"BV/(2μ₀)"
],
"ans": 2,
"solve": "Magnetic energy density B²/(2μ₀) times volume.",
"expl": "Matches ½LI² with L = μ₀n²V and B = μ₀nI.",
"bn": "সলিনয়েডে সঞ্চিত চৌম্বক শক্তি (B²/2μ₀) × আয়তন।"
},
{
"id": "EM50",
"topic": "em",
"diff": 3,
"q": "A long cylindrical wire of radius a carries current I uniformly distributed over its cross section. Inside the wire (r &lt; a), the magnetic field is",
"opts": [
"μ₀I/(2πa)",
"zero",
"μ₀Ir/(2πa²)",
"μ₀I/(2πr)",
"μ₀Ir²/(2πa³)"
],
"ans": 2,
"solve": "Enclosed current I r²/a². B(2πr) = μ₀I r²/a², so B = μ₀Ir/(2πa²).",
"expl": "Field rises linearly inside, then falls as 1/r outside.",
"bn": "সুষম প্রবাহবাহী তারের ভেতরে চৌম্বক ক্ষেত্র B = μ₀Ir/(2πa²), r এর সমানুপাতিক।"
},
{
"id": "EM51",
"topic": "em",
"diff": 2,
"q": "When a dielectric slab is inserted into a capacitor connected to a battery, which of the following increases?",
"opts": [
"The potential difference",
"The plate separation",
"None of these",
"The charge on the plates",
"The electric field between the plates"
],
"ans": 3,
"solve": "V is fixed by the battery; C rises to κC, so Q = CV rises. E = V/d is unchanged.",
"expl": "Always ask first: is V fixed (battery) or Q fixed (isolated)?",
"bn": "ব্যাটারি যুক্ত ধারকে ডাইইলেকট্রিক দিলে পাতের আধান বাড়ে; বিভব ও ক্ষেত্র অপরিবর্তিত থাকে।"
},
{
"id": "EM52",
"topic": "em",
"diff": 3,
"q": "Three identical point charges q sit at the corners of an equilateral triangle of side a. The total electrostatic potential energy of the system is",
"opts": [
"kq²/(3a)",
"2kq²/a",
"6kq²/a",
"3kq²/a",
"kq²/a"
],
"ans": 3,
"solve": "Three pairs, each kq²/a: U = 3kq²/a.",
"expl": "Count PAIRS: N charges have N(N − 1)/2 pairs.",
"bn": "সমবাহু ত্রিভুজের তিন কোণে তিনটি আধানের মোট বিভব শক্তি 3kq²/a (তিনটি জোড়া)।"
},
{
"id": "EM53",
"topic": "em",
"diff": 2,
"q": "A current I flows through a straight wire segment. Which law gives the magnetic field produced by a small current element I dl?",
"opts": [
"Coulomb's law",
"Lenz's law",
"Biot-Savart law",
"Faraday's law",
"Gauss's law"
],
"ans": 2,
"solve": "dB = (μ₀/4π) I dl × r̂ / r².",
"expl": "Ampère's law is easier only for highly symmetric cases.",
"bn": "ছোট প্রবাহ উপাদান থেকে চৌম্বক ক্ষেত্র বের করার সূত্র বায়ো-সাভার সূত্র।"
},
{
"id": "QM01",
"topic": "qm",
"diff": 1,
"q": "The kinetic energy of a nonrelativistic electron is increased by a factor of 4. Its de Broglie wavelength",
"opts": [
"is unchanged",
"increases by a factor of 2",
"increases by a factor of 4",
"decreases by a factor of 4",
"decreases by a factor of 2"
],
"ans": 4,
"solve": "λ = h/p and p = √(2mK). K × 4 gives p × 2, so λ halves.",
"expl": "Wavelength goes as 1/√K for nonrelativistic particles.",
"bn": "ইলেকট্রনের গতিশক্তি 4 গুণ হলে ভরবেগ 2 গুণ, তাই দ্য ব্রগলি তরঙ্গদৈর্ঘ্য অর্ধেক।"
},
{
"id": "QM02",
"topic": "qm",
"diff": 1,
"q": "The energy of a photon of wavelength 500 nm is approximately",
"opts": [
"0.5 eV",
"1.2 eV",
"2.5 eV",
"5.0 eV",
"12 eV"
],
"ans": 2,
"solve": "E = hc/λ = 1240 eV·nm / 500 nm ≈ 2.5 eV.",
"expl": "Memorize hc ≈ 1240 eV·nm. Visible light is about 1.8 to 3.1 eV.",
"bn": "500 nm তরঙ্গদৈর্ঘ্যের ফোটনের শক্তি 1240/500 ≈ 2.5 eV।"
},
{
"id": "QM03",
"topic": "qm",
"diff": 1,
"q": "For a particle in a one-dimensional infinite square well, the ratio E₃/E₁ of the second excited state energy to the ground state energy is",
"opts": [
"2",
"3",
"4",
"6",
"9"
],
"ans": 4,
"solve": "Eₙ = n²π²ħ²/(2mL²), so E₃/E₁ = 9.",
"expl": "Infinite well energies grow as n²; harmonic oscillator levels are evenly spaced.",
"bn": "অসীম বিভব কূপে শক্তি n² এর সমানুপাতিক, তাই E₃/E₁ = 9।"
},
{
"id": "QM04",
"topic": "qm",
"diff": 1,
"q": "The width of a one-dimensional infinite square well is doubled. The ground-state energy",
"opts": [
"quadruples",
"is reduced to one-fourth",
"is halved",
"doubles",
"is unchanged"
],
"ans": 1,
"solve": "E₁ ∝ 1/L². Doubling L divides E₁ by 4.",
"expl": "More room means lower kinetic (confinement) energy.",
"bn": "কূপের প্রস্থ দ্বিগুণ হলে ভূমি অবস্থার শক্তি ¼ হয় (E ∝ 1/L²)।"
},
{
"id": "QM05",
"topic": "qm",
"diff": 1,
"q": "The energy levels of a one-dimensional quantum harmonic oscillator of angular frequency ω are",
"opts": [
"n²ħω",
"(n + ½)ħω",
"nħω",
"(n + 1)ħω",
"ħω/n²"
],
"ans": 1,
"solve": "Eₙ = (n + ½)ħω, n = 0, 1, 2, …; the ground state has zero-point energy ½ħω.",
"expl": "Equal spacing ħω between levels is the signature of the oscillator.",
"bn": "কোয়ান্টাম সরল দোলকের শক্তিস্তর (n + ½)ħω; ভূমি অবস্থায় ½ħω।"
},
{
"id": "QM06",
"topic": "qm",
"diff": 1,
"q": "The Heisenberg uncertainty principle for position and momentum states that",
"opts": [
"ΔxΔp ≤ ħ/2",
"ΔxΔp ≥ ħ/2",
"ΔxΔp ≥ 2ħ",
"ΔxΔp = 0",
"Δx + Δp ≥ ħ"
],
"ans": 1,
"solve": "From [x, p] = iħ: ΔxΔp ≥ |⟨[x, p]⟩|/2 = ħ/2.",
"expl": "Gaussian wave packets reach the minimum ħ/2.",
"bn": "হাইজেনবার্গের অনিশ্চয়তা নীতি: ΔxΔp ≥ ħ/2।"
},
{
"id": "QM07",
"topic": "qm",
"diff": 1,
"q": "The commutator [x, p] of the position and momentum operators equals",
"opts": [
"ħ",
"iħ",
"0",
"−iħ",
"ħ²"
],
"ans": 1,
"solve": "[x, p]f = x(−iħf′) − (−iħ)(xf)′ = iħf.",
"expl": "Remember the sign: [x, p] = +iħ.",
"bn": "অবস্থান ও ভরবেগ অপারেটরের কমিউটেটর [x, p] = iħ।"
},
{
"id": "QM08",
"topic": "qm",
"diff": 1,
"q": "A particle is in the ground state of a potential that is symmetric about x = 0. The expectation value ⟨x⟩ is",
"opts": [
"equal to the width of the well",
"0",
"undefined",
"positive",
"negative"
],
"ans": 1,
"solve": "|ψ|² is even, x is odd, so the integral of x|ψ|² vanishes.",
"expl": "Use symmetry before calculating.",
"bn": "x = 0 সাপেক্ষে প্রতিসম বিভবে ভূমি অবস্থায় ⟨x⟩ = 0।"
},
{
"id": "QM09",
"topic": "qm",
"diff": 2,
"q": "The wave function ψ(x) = A e^(−|x|/a) is normalized when A equals",
"opts": [
"√(2/a)",
"1/√a",
"1/√(2a)",
"2/a",
"1/a"
],
"ans": 1,
"solve": "∫|ψ|²dx = A² × 2∫₀^∞ e^(−2x/a)dx = A² × 2(a/2) = A²a = 1, so A = 1/√a.",
"expl": "Do not forget the integral over negative x (factor 2).",
"bn": "ψ = A e^(−|x|/a) কে নর্মালাইজ করলে A = 1/√a।"
},
{
"id": "QM10",
"topic": "qm",
"diff": 1,
"q": "A system is in the state ψ = (1/√3) ψ₁ + √(2/3) ψ₂, where ψ₁ and ψ₂ are normalized energy eigenstates. The probability that an energy measurement gives E₂ is",
"opts": [
"1/3",
"√(2/3)",
"2/3",
"1/2",
"1"
],
"ans": 2,
"solve": "Probability = |coefficient|² = 2/3.",
"expl": "Square the amplitude; do not use the amplitude itself.",
"bn": "শক্তি মাপলে E₂ পাওয়ার সম্ভাবনা সহগের বর্গ, অর্থাৎ 2/3।"
},
{
"id": "QM11",
"topic": "qm",
"diff": 2,
"q": "For the state ψ = (1/√3) ψ₁ + √(2/3) ψ₂ (normalized energy eigenstates), the expectation value of the energy is",
"opts": [
"(2E₁ + E₂)/3",
"(E₁ + 2E₂)/3",
"(E₁ + E₂)/2",
"√(E₁E₂)",
"E₂"
],
"ans": 1,
"solve": "⟨E⟩ = Σ|cₙ|²Eₙ = (1/3)E₁ + (2/3)E₂.",
"expl": "Expectation value = probability-weighted average.",
"bn": "শক্তির প্রত্যাশিত মান (1/3)E₁ + (2/3)E₂ = (E₁ + 2E₂)/3।"
},
{
"id": "QM12",
"topic": "qm",
"diff": 1,
"q": "Operators representing physical observables in quantum mechanics are Hermitian because",
"opts": [
"they are always diagonal",
"their eigenvectors are complex",
"they commute with each other",
"their eigenvalues are real",
"they conserve energy"
],
"ans": 3,
"solve": "Hermitian operators have real eigenvalues (measurement results) and orthogonal eigenvectors.",
"expl": "Measured values must be real numbers.",
"bn": "পর্যবেক্ষণযোগ্য রাশির অপারেটর হার্মিশিয়ান, কারণ এদের আইগেনমান বাস্তব।"
},
{
"id": "QM13",
"topic": "qm",
"diff": 1,
"q": "A particle is in an energy eigenstate (stationary state). Which quantity changes with time?",
"opts": [
"The overall phase of ψ",
"⟨H⟩",
"⟨x⟩",
"The probability density |ψ|²",
"The probability of measuring the energy E"
],
"ans": 0,
"solve": "ψ(x, t) = ψ(x)e^(−iEt/ħ); only the global phase rotates. All measurable quantities are constant.",
"expl": "That is why such states are called stationary.",
"bn": "স্থির অবস্থায় শুধু তরঙ্গফাংশনের সামগ্রিক দশা (phase) সময়ের সাথে বদলায়।"
},
{
"id": "QM14",
"topic": "qm",
"diff": 2,
"q": "A particle is in an equal superposition of two energy eigenstates with energies E₁ and E₂. The probability density oscillates with angular frequency",
"opts": [
"(E₁ + E₂)/ħ",
"E₁/ħ",
"(E₂ − E₁)/(2ħ)",
"E₂/ħ",
"(E₂ − E₁)/ħ"
],
"ans": 4,
"solve": "The cross term in |ψ|² contains e^(i(E₂ − E₁)t/ħ), so it oscillates at (E₂ − E₁)/ħ.",
"expl": "Only energy DIFFERENCES are observable.",
"bn": "দুটি শক্তি অবস্থার উপরিপাতে সম্ভাবনা ঘনত্ব (E₂ − E₁)/ħ কম্পাঙ্কে দোলে।"
},
{
"id": "QM15",
"topic": "qm",
"diff": 2,
"q": "A particle tunnels through a rectangular barrier of height V₀ &gt; E and width a. Which change would decrease the tunneling probability the most?",
"opts": [
"Increasing the particle's energy toward V₀",
"Increasing the particle's mass",
"Decreasing the barrier height",
"Decreasing the barrier width",
"Using a lighter particle"
],
"ans": 1,
"solve": "T ≈ e^(−2κa) with κ = √(2m(V₀ − E))/ħ. Larger m increases κ, reducing T.",
"expl": "Light particles (electrons) tunnel easily; heavy ones hardly at all.",
"bn": "ভর বাড়ালে টানেলিং সম্ভাবনা কমে, কারণ T ≈ e^(−2κa) এবং κ ∝ √m।"
},
{
"id": "QM16",
"topic": "qm",
"diff": 1,
"q": "The energy of the n = 2 level of hydrogen is approximately",
"opts": [
"−13.6 eV",
"−6.8 eV",
"−3.4 eV",
"−1.5 eV",
"+3.4 eV"
],
"ans": 2,
"solve": "Eₙ = −13.6 eV/n² = −13.6/4 = −3.4 eV.",
"expl": "Bound-state energies are negative.",
"bn": "হাইড্রোজেনের n = 2 স্তরের শক্তি −13.6/4 = −3.4 eV।"
},
{
"id": "QM17",
"topic": "qm",
"diff": 2,
"q": "Ignoring spin, the degeneracy of the n = 3 energy level of hydrogen is",
"opts": [
"3",
"5",
"6",
"9",
"18"
],
"ans": 3,
"solve": "Degeneracy = Σ(2ℓ + 1) for ℓ = 0 to n − 1 = n² = 9.",
"expl": "Including spin, it becomes 2n² = 18.",
"bn": "স্পিন বাদে হাইড্রোজেনের n = 3 স্তরের অবক্ষয় (degeneracy) n² = 9।"
},
{
"id": "QM18",
"topic": "qm",
"diff": 1,
"q": "The eigenvalue of L² for a state with orbital quantum number ℓ = 2 is",
"opts": [
"2ħ²",
"4ħ²",
"5ħ²",
"6ħ²",
"9ħ²"
],
"ans": 3,
"solve": "L² = ℓ(ℓ + 1)ħ² = 6ħ².",
"expl": "Not ℓ²ħ². The maximum Lz (2ħ) is less than |L| = √6 ħ.",
"bn": "ℓ = 2 অবস্থায় L² এর আইগেনমান ℓ(ℓ + 1)ħ² = 6ħ²।"
},
{
"id": "QM19",
"topic": "qm",
"diff": 1,
"q": "For orbital angular momentum quantum number ℓ = 3, how many values can m_ℓ take?",
"opts": [
"3",
"4",
"6",
"7",
"9"
],
"ans": 3,
"solve": "m_ℓ = −ℓ, …, +ℓ: 2ℓ + 1 = 7 values.",
"expl": "Each ℓ gives 2ℓ + 1 orientations.",
"bn": "ℓ = 3 হলে m_ℓ এর মান 2ℓ + 1 = 7টি।"
},
{
"id": "QM20",
"topic": "qm",
"diff": 2,
"q": "The commutator [L_x, L_y] equals",
"opts": [
"iħL²",
"ħL_z",
"−iħL_z",
"0",
"iħL_z"
],
"ans": 4,
"solve": "Angular momentum components obey [L_x, L_y] = iħL_z (cyclic).",
"expl": "Because components do not commute, you cannot know L_x and L_y exactly at once.",
"bn": "কৌণিক ভরবেগ উপাংশের কমিউটেটর [L_x, L_y] = iħL_z।"
},
{
"id": "QM21",
"topic": "qm",
"diff": 2,
"q": "An electron is prepared with spin up along z. If S_x is then measured, the probability of getting +ħ/2 is",
"opts": [
"0",
"1/4",
"1/2",
"3/4",
"1"
],
"ans": 2,
"solve": "|↑z⟩ = (|↑x⟩ + |↓x⟩)/√2, so each result has probability 1/2.",
"expl": "Perpendicular spin axes give a 50/50 split.",
"bn": "z অক্ষে স্পিন-আপ ইলেকট্রনের S_x মাপলে +ħ/2 পাওয়ার সম্ভাবনা 1/2।"
},
{
"id": "QM22",
"topic": "qm",
"diff": 2,
"q": "The eigenvalues of the Pauli matrix σ_y are",
"opts": [
"1 and −i",
"±1",
"±i",
"±ħ/2",
"0 and 1"
],
"ans": 1,
"solve": "σ_y = [[0, −i], [i, 0]] has σ_y² = I, so eigenvalues are ±1.",
"expl": "All three Pauli matrices have eigenvalues ±1 and square to the identity.",
"bn": "পাউলি ম্যাট্রিক্স σ_y এর আইগেনমান ±1।"
},
{
"id": "QM23",
"topic": "qm",
"diff": 2,
"q": "Two spin-½ particles are combined. The possible total spin states consist of",
"opts": [
"one quartet",
"two doublets",
"two triplets",
"four singlets",
"one triplet and one singlet"
],
"ans": 4,
"solve": "½ ⊗ ½ = 1 ⊕ 0: three triplet states (S = 1) and one singlet (S = 0), 4 states total.",
"expl": "Dimension check: 2 × 2 = 3 + 1.",
"bn": "দুটি স্পিন-½ কণা মিলে একটি ট্রিপলেট (S = 1) ও একটি সিঙ্গলেট (S = 0)।"
},
{
"id": "QM24",
"topic": "qm",
"diff": 2,
"q": "An electron with orbital angular momentum ℓ = 1 has possible total angular momentum quantum numbers j of",
"opts": [
"3/2 only",
"½ only",
"½ and 3/2",
"0, 1, 2",
"1 only"
],
"ans": 2,
"solve": "j runs from |ℓ − s| to ℓ + s: 1/2 and 3/2.",
"expl": "This splitting is the origin of fine structure (p₁/₂ and p₃/₂).",
"bn": "ℓ = 1 ও s = ½ মিলে j = ½ ও 3/2।"
},
{
"id": "QM25",
"topic": "qm",
"diff": 2,
"q": "For the harmonic oscillator raising operator a†, a†|n⟩ equals",
"opts": [
"√n |n + 1⟩",
"(n + 1)|n + 1⟩",
"√(n + 1) |n + 1⟩",
"|n + 1⟩",
"√n |n − 1⟩"
],
"ans": 2,
"solve": "a†|n⟩ = √(n + 1)|n + 1⟩ and a|n⟩ = √n|n − 1⟩.",
"expl": "Check: a|0⟩ = 0, and a†a|n⟩ = n|n⟩.",
"bn": "উত্থাপন অপারেটর: a†|n⟩ = √(n + 1)|n + 1⟩।"
},
{
"id": "QM26",
"topic": "qm",
"diff": 3,
"q": "In the ground state of a harmonic oscillator of mass m and frequency ω, ⟨x²⟩ equals",
"opts": [
"mω/(2ħ)",
"ħ/(2mω)",
"ħω/(2m)",
"ħ/(mω)",
"2ħ/(mω)"
],
"ans": 1,
"solve": "Virial: ⟨V⟩ = E₀/2 = ħω/4, and ½mω²⟨x²⟩ = ħω/4, so ⟨x²⟩ = ħ/(2mω).",
"expl": "Use the virial theorem (⟨T⟩ = ⟨V⟩ for the oscillator) instead of integrating.",
"bn": "সরল দোলকের ভূমি অবস্থায় ⟨x²⟩ = ħ/(2mω)।"
},
{
"id": "QM27",
"topic": "qm",
"diff": 3,
"q": "The attractive delta-function potential V(x) = −αδ(x) has how many bound states?",
"opts": [
"Exactly two",
"Infinitely many",
"It depends on α",
"Exactly one",
"None"
],
"ans": 3,
"solve": "There is exactly one bound state, ψ ∝ e^(−κ|x|), with E = −mα²/(2ħ²), for any α &gt; 0.",
"expl": "In one dimension, any attractive potential has at least one bound state.",
"bn": "আকর্ষী ডেল্টা বিভবে ঠিক একটি বদ্ধ অবস্থা থাকে, E = −mα²/(2ħ²)।"
},
{
"id": "QM28",
"topic": "qm",
"diff": 2,
"q": "For a free nonrelativistic particle, the ratio of group velocity to phase velocity of its de Broglie wave is",
"opts": [
"4",
"2",
"√2",
"1",
"½"
],
"ans": 1,
"solve": "ω = ħk²/(2m). v_phase = ω/k = ħk/(2m); v_group = dω/dk = ħk/m. Ratio 2.",
"expl": "The group velocity equals the classical particle velocity p/m.",
"bn": "মুক্ত কণার গ্রুপ বেগ দশা বেগের দ্বিগুণ।"
},
{
"id": "QM29",
"topic": "qm",
"diff": 2,
"q": "A particle with energy E is incident on a potential step of height V₀ &lt; E. Quantum mechanically,",
"opts": [
"it is always transmitted",
"the particle's energy changes",
"it is always reflected",
"there is a nonzero probability of reflection",
"the wave function is zero beyond the step"
],
"ans": 3,
"solve": "Matching ψ and ψ′ at the step gives R = ((k₁ − k₂)/(k₁ + k₂))² &gt; 0.",
"expl": "Classically the particle would always pass; quantum waves partly reflect.",
"bn": "বিভব ধাপের চেয়ে বেশি শক্তি থাকলেও কোয়ান্টাম কণার প্রতিফলনের সম্ভাবনা শূন্য নয়।"
},
{
"id": "QM30",
"topic": "qm",
"diff": 2,
"q": "A perturbation H′ = V₀ (a constant) is added inside an entire infinite square well. The first-order shift of every energy level is",
"opts": [
"V₀/2",
"0",
"V₀",
"2V₀",
"n²V₀"
],
"ans": 2,
"solve": "E⁽¹⁾ = ⟨ψ|V₀|ψ⟩ = V₀ for normalized ψ.",
"expl": "A constant shift in potential shifts every energy by the same amount, exactly.",
"bn": "পুরো কূপে ধ্রুব বিভব V₀ যোগ করলে প্রতিটি শক্তিস্তর V₀ সরে যায়।"
},
{
"id": "QM31",
"topic": "qm",
"diff": 3,
"q": "A harmonic oscillator is perturbed by H′ = λx. The first-order energy shift of the ground state is",
"opts": [
"λħ/(mω)",
"−λ²/(2mω²)",
"λ",
"λ²",
"0"
],
"ans": 4,
"solve": "⟨0|x|0⟩ = 0 by parity, so the first-order shift vanishes. (The exact shift, −λ²/(2mω²), appears at second order.)",
"expl": "Odd perturbations in symmetric potentials give zero first-order shift.",
"bn": "H′ = λx বিক্ষোভে ভূমি অবস্থার প্রথম ক্রমের শক্তি পরিবর্তন শূন্য (প্যারিটির কারণে)।"
},
{
"id": "QM32",
"topic": "qm",
"diff": 2,
"q": "The variational method applied with a trial wave function gives",
"opts": [
"the first excited-state energy",
"the exact ground-state energy",
"an upper bound on the ground-state energy",
"the energy spacing",
"a lower bound on the ground-state energy"
],
"ans": 2,
"solve": "⟨ψ|H|ψ⟩ ≥ E₀ for any normalized ψ.",
"expl": "A better trial function gives a lower (closer) estimate.",
"bn": "ভ্যারিয়েশনাল পদ্ধতি ভূমি অবস্থার শক্তির ঊর্ধ্বসীমা দেয়।"
},
{
"id": "QM33",
"topic": "qm",
"diff": 2,
"q": "The wave function of two identical fermions must be",
"opts": [
"real",
"antisymmetric under exchange",
"symmetric under exchange",
"independent of spin",
"zero everywhere"
],
"ans": 1,
"solve": "Fermions: ψ(1, 2) = −ψ(2, 1). This implies the Pauli exclusion principle.",
"expl": "Bosons are symmetric.",
"bn": "দুটি অভিন্ন ফার্মিয়নের তরঙ্গফাংশন বিনিময়ে প্রতিসম-বিরোধী (antisymmetric)।"
},
{
"id": "QM34",
"topic": "qm",
"diff": 2,
"q": "Three identical non-interacting spin-½ fermions are placed in a one-dimensional infinite square well with single-particle energies Eₙ = n²E₁. The lowest total energy is",
"opts": [
"3E₁",
"5E₁",
"6E₁",
"9E₁",
"14E₁"
],
"ans": 2,
"solve": "Two fermions (spin up and down) fill n = 1, the third goes to n = 2: 2E₁ + 4E₁ = 6E₁.",
"expl": "Each spatial level holds two spin-½ fermions.",
"bn": "তিনটি স্পিন-½ ফার্মিয়ন: দুটি n = 1 এ, একটি n = 2 এ, মোট শক্তি 6E₁।"
},
{
"id": "QM35",
"topic": "qm",
"diff": 1,
"q": "Light with photon energy 5.0 eV strikes a metal with work function 2.0 eV. The maximum kinetic energy of the emitted electrons is",
"opts": [
"2.0 eV",
"2.5 eV",
"3.0 eV",
"5.0 eV",
"7.0 eV"
],
"ans": 2,
"solve": "K_max = hf − φ = 5.0 − 2.0 = 3.0 eV.",
"expl": "Brighter light gives more electrons, not more energetic ones.",
"bn": "ফটোইলেকট্রিক ক্রিয়া: সর্বোচ্চ গতিশক্তি = 5.0 − 2.0 = 3.0 eV।"
},
{
"id": "QM36",
"topic": "qm",
"diff": 2,
"q": "The maximum Compton wavelength shift for scattering of a photon from a free electron is about",
"opts": [
"0.24 pm",
"2.4 pm",
"4.9 pm",
"24 pm",
"49 pm"
],
"ans": 2,
"solve": "Δλ = (h/mc)(1 − cos θ). Max at θ = 180°: 2 × 2.43 pm ≈ 4.9 pm.",
"expl": "Compton wavelength of the electron: h/(m_e c) ≈ 2.43 pm.",
"bn": "কম্পটন বিক্ষেপণে সর্বোচ্চ তরঙ্গদৈর্ঘ্য পরিবর্তন 2h/(mc) ≈ 4.9 pm (θ = 180°)।"
},
{
"id": "QM37",
"topic": "qm",
"diff": 2,
"q": "The ground-state energy of singly ionized helium (He⁺) is about",
"opts": [
"−3.4 eV",
"−13.6 eV",
"−27.2 eV",
"−54.4 eV",
"−108.8 eV"
],
"ans": 3,
"solve": "Hydrogen-like: E₁ = −13.6 Z² eV = −13.6 × 4 = −54.4 eV.",
"expl": "Energies scale as Z², radii as 1/Z.",
"bn": "He⁺ (Z = 2) এর ভূমি শক্তি −13.6 × 4 = −54.4 eV।"
},
{
"id": "QM38",
"topic": "qm",
"diff": 2,
"q": "For a bound state with a real (up to an overall constant phase) wave function, the expectation value of momentum is",
"opts": [
"ħk",
"imaginary",
"infinite",
"positive",
"0"
],
"ans": 4,
"solve": "⟨p⟩ = −iħ∫ψψ′dx = −(iħ/2)[ψ²] = 0 for real, normalizable ψ.",
"expl": "⟨p⟩ must be real; a real ψ would make it imaginary unless it is zero.",
"bn": "বাস্তব তরঙ্গফাংশনের বদ্ধ অবস্থায় ভরবেগের প্রত্যাশিত মান শূন্য।"
},
{
"id": "QM39",
"topic": "qm",
"diff": 2,
"q": "In a one-dimensional potential that is even, V(x) = V(−x), the ground-state wave function is",
"opts": [
"even",
"neither even nor odd",
"zero at x = 0",
"odd",
"complex"
],
"ans": 0,
"solve": "Bound states have definite parity, and the ground state has no nodes, so it must be even.",
"expl": "States alternate even, odd, even, … as n increases.",
"bn": "জোড় বিভবে ভূমি অবস্থার তরঙ্গফাংশন জোড় (even), এতে কোনো নোড নেই।"
},
{
"id": "QM40",
"topic": "qm",
"diff": 3,
"q": "Ehrenfest's theorem states that d⟨p⟩/dt equals",
"opts": [
"⟨p⟩/m",
"0",
"⟨H⟩",
"−⟨dV/dx⟩",
"−dV(⟨x⟩)/dx always"
],
"ans": 3,
"solve": "d⟨p⟩/dt = ⟨−∂V/∂x⟩, the quantum version of Newton's second law.",
"expl": "In general ⟨V′(x)⟩ ≠ V′(⟨x⟩), except for linear or quadratic V.",
"bn": "এরেনফেস্টের উপপাদ্য: d⟨p⟩/dt = −⟨dV/dx⟩।"
},
{
"id": "QM41",
"topic": "qm",
"diff": 2,
"q": "Eigenfunctions of a Hermitian operator that correspond to different eigenvalues are",
"opts": [
"orthogonal",
"identical up to a phase",
"always degenerate",
"not normalizable",
"parallel"
],
"ans": 0,
"solve": "(a − b)⟨ψ_a|ψ_b⟩ = 0 with a ≠ b gives ⟨ψ_a|ψ_b⟩ = 0.",
"expl": "Orthogonality lets us expand any state in energy eigenstates.",
"bn": "ভিন্ন আইগেনমানের হার্মিশিয়ান অপারেটরের আইগেনফাংশন পরস্পর লম্ব (orthogonal)।"
},
{
"id": "QM42",
"topic": "qm",
"diff": 1,
"q": "In the position representation, the momentum operator in one dimension is",
"opts": [
"iħ x",
"x d/dx",
"−iħ d/dx",
"−ħ² d²/dx²",
"ħ d/dx"
],
"ans": 2,
"solve": "p̂ = −iħ ∂/∂x, so p̂ e^(ikx) = ħk e^(ikx).",
"expl": "The kinetic energy operator is −(ħ²/2m) d²/dx².",
"bn": "অবস্থান রূপে ভরবেগ অপারেটর −iħ d/dx।"
},
{
"id": "QM43",
"topic": "qm",
"diff": 3,
"q": "The probability current for the wave function ψ = A e^(ikx) is",
"opts": [
"|A|²ħk/m",
"|A|²ħ/m",
"|A|²k",
"A ħk/m",
"0"
],
"ans": 0,
"solve": "j = (ħ/m) Im(ψ*ψ′) = (ħk/m)|A|².",
"expl": "Current = density × velocity (ħk/m).",
"bn": "ψ = A e^(ikx) এর সম্ভাবনা প্রবাহ j = |A|²ħk/m (ঘনত্ব × বেগ)।"
},
{
"id": "QM44",
"topic": "qm",
"diff": 1,
"q": "A beam of silver atoms (one unpaired electron, ℓ = 0) passes through an inhomogeneous magnetic field in a Stern-Gerlach apparatus. The beam splits into",
"opts": [
"4 beams",
"3 beams",
"1 beam",
"2 beams",
"a continuous band"
],
"ans": 3,
"solve": "The spin-½ magnetic moment has two orientations, m_s = ±½.",
"expl": "This experiment showed that angular momentum (spin) is quantized.",
"bn": "স্টার্ন-গারলাখ পরীক্ষায় সিলভার পরমাণুর রশ্মি দুই ভাগে বিভক্ত হয় (স্পিন ±½)।"
},
{
"id": "QM45",
"topic": "qm",
"diff": 3,
"q": "An excited atomic state has a lifetime of 10⁻⁸ s. The natural energy width of the state is about (ħ ≈ 6.6 × 10⁻¹⁶ eV·s)",
"opts": [
"6.6 × 10⁻²⁴ eV",
"6.6 × 10⁻¹⁶ eV",
"6.6 × 10⁻⁸ eV",
"6.6 × 10⁻⁴ eV",
"6.6 eV"
],
"ans": 2,
"solve": "ΔE ≈ ħ/τ = 6.6 × 10⁻¹⁶ / 10⁻⁸ = 6.6 × 10⁻⁸ eV.",
"expl": "Energy-time uncertainty: ΔE·Δt ~ ħ.",
"bn": "উত্তেজিত অবস্থার আয়ু 10⁻⁸ s হলে শক্তির প্রস্থ ħ/τ ≈ 6.6 × 10⁻⁸ eV।"
},
{
"id": "QM46",
"topic": "qm",
"diff": 3,
"q": "A particle is in the ground state of an infinite square well from x = 0 to x = a. The probability of finding it in the middle third (a/3 &lt; x &lt; 2a/3) is about",
"opts": [
"0.33",
"0.50",
"0.61",
"0.75",
"0.90"
],
"ans": 2,
"solve": "P = (2/a)∫ sin²(πx/a)dx over [a/3, 2a/3] = 1/3 + √3/(2π) ≈ 0.33 + 0.28 = 0.61.",
"expl": "More than 1/3, because the ground state peaks at the center.",
"bn": "অসীম কূপের ভূমি অবস্থায় মাঝের এক-তৃতীয়াংশে কণা পাওয়ার সম্ভাবনা ≈ 0.61।"
},
{
"id": "QM47",
"topic": "qm",
"diff": 1,
"q": "Two observables can be measured simultaneously with arbitrary precision if their operators",
"opts": [
"commute",
"are both diagonal in position space",
"anticommute",
"have the same eigenvalues",
"are both Hermitian"
],
"ans": 0,
"solve": "Commuting operators share a complete set of eigenstates.",
"expl": "Example: L² and L_z commute; L_x and L_z do not.",
"bn": "দুটি রাশি একসাথে নিখুঁতভাবে মাপা যায় যদি তাদের অপারেটর কমিউট করে।"
},
{
"id": "QM48",
"topic": "qm",
"diff": 2,
"q": "The ground-state wave function of hydrogen is ψ ∝ e^(−r/a₀). The most probable distance of the electron from the proton is",
"opts": [
"a₀",
"3a₀/2",
"2a₀",
"0",
"a₀/2"
],
"ans": 0,
"solve": "Radial probability P(r) ∝ r²e^(−2r/a₀) peaks at r = a₀.",
"expl": "Use r²|ψ|² (the shell volume factor), not |ψ|² alone, which peaks at r = 0.",
"bn": "হাইড্রোজেনের ভূমি অবস্থায় ইলেকট্রনের সর্বাধিক সম্ভাব্য দূরত্ব a₀ (বোর ব্যাসার্ধ)।"
},
{
"id": "QM49",
"topic": "qm",
"diff": 3,
"q": "The expectation value ⟨r⟩ for the hydrogen ground state is",
"opts": [
"3a₀",
"a₀/2",
"a₀",
"3a₀/2",
"2a₀"
],
"ans": 3,
"solve": "⟨r⟩ = ∫ r (4/a₀³) r² e^(−2r/a₀) dr = (4/a₀³)·3!(a₀/2)⁴ = 3a₀/2.",
"expl": "Mean (3a₀/2) &gt; most probable (a₀), because the distribution has a long tail.",
"bn": "হাইড্রোজেনের ভূমি অবস্থায় ⟨r⟩ = 3a₀/2।"
},
{
"id": "QM50",
"topic": "qm",
"diff": 2,
"q": "The time-independent Schrödinger equation is an eigenvalue equation for which operator?",
"opts": [
"Parity",
"Hamiltonian",
"Angular momentum",
"Position",
"Momentum"
],
"ans": 1,
"solve": "Hψ = Eψ.",
"expl": "Solutions are the stationary states.",
"bn": "সময়-নিরপেক্ষ শ্রোডিঙ্গার সমীকরণ হ্যামিল্টোনিয়ান অপারেটরের আইগেনমান সমীকরণ।"
},
{
"id": "QM51",
"topic": "qm",
"diff": 2,
"q": "The zero-point energy of a quantum harmonic oscillator is a direct consequence of",
"opts": [
"spin",
"relativity",
"the uncertainty principle",
"the Pauli principle",
"the photoelectric effect"
],
"ans": 2,
"solve": "A particle at rest at the minimum would have Δx = 0 and Δp = 0, which violates ΔxΔp ≥ ħ/2.",
"expl": "Minimizing E with Δp ~ ħ/(2Δx) gives about ½ħω.",
"bn": "সরল দোলকের শূন্য-বিন্দু শক্তি অনিশ্চয়তা নীতির সরাসরি ফল।"
},
{
"id": "QM52",
"topic": "qm",
"diff": 3,
"q": "A spin-½ particle with magnetic moment in a field B along z precesses. The expectation value of S_x oscillates at angular frequency (γ = gyromagnetic ratio)",
"opts": [
"γ/B",
"γB/2",
"2γB",
"B/γ",
"γB"
],
"ans": 4,
"solve": "H = −γBS_z. The two energies differ by γBħ, so ⟨S_x⟩ oscillates at ω = γB (Larmor frequency).",
"expl": "Larmor precession: ω = γB, as in classical mechanics.",
"bn": "চৌম্বক ক্ষেত্রে স্পিন-½ কণার ⟨S_x⟩ লারমোর কম্পাঙ্ক ω = γB তে ঘোরে।"
},
{
"id": "TH01",
"topic": "th",
"diff": 1,
"q": "A gas absorbs 500 J of heat and does 200 J of work on its surroundings. The change in its internal energy is",
"opts": [
"−700 J",
"−300 J",
"200 J",
"300 J",
"700 J"
],
"ans": 3,
"solve": "First law: ΔU = Q − W = 500 − 200 = 300 J.",
"expl": "Sign convention: Q into the gas is positive; W by the gas is positive.",
"bn": "গ্যাস 500 J তাপ নিয়ে 200 J কাজ করলে অন্তর্নিহিত শক্তির পরিবর্তন 300 J।"
},
{
"id": "TH02",
"topic": "th",
"diff": 1,
"q": "In an isothermal process for an ideal gas, the change in internal energy is",
"opts": [
"negative",
"equal to the heat added",
"nRT",
"zero",
"equal to the work done"
],
"ans": 3,
"solve": "U of an ideal gas depends only on T. No temperature change means ΔU = 0, so Q = W.",
"expl": "Isothermal ideal gas: all heat becomes work.",
"bn": "আদর্শ গ্যাসের সমতাপীয় প্রক্রিয়ায় অন্তর্নিহিত শক্তির পরিবর্তন শূন্য।"
},
{
"id": "TH03",
"topic": "th",
"diff": 1,
"q": "For a monatomic ideal gas, the ratio γ = C_P/C_V is",
"opts": [
"1",
"7/5",
"5/3",
"4/3",
"2"
],
"ans": 2,
"solve": "C_V = 3R/2, C_P = 5R/2, γ = 5/3.",
"expl": "Diatomic (room temperature): γ = 7/5.",
"bn": "এক-পরমাণুক আদর্শ গ্যাসের γ = C_P/C_V = 5/3।"
},
{
"id": "TH04",
"topic": "th",
"diff": 2,
"q": "n moles of an ideal gas expand isothermally at temperature T from volume V to 2V. The work done by the gas is",
"opts": [
"nRT",
"nRT/2",
"2nRT",
"nRT ln(1/2)",
"nRT ln 2"
],
"ans": 4,
"solve": "W = ∫P dV = nRT ln(V_f/V_i) = nRT ln 2.",
"expl": "Isothermal work has a logarithm; adiabatic work does not.",
"bn": "সমতাপীয় প্রসারণে V থেকে 2V হলে কাজ nRT ln 2।"
},
{
"id": "TH05",
"topic": "th",
"diff": 1,
"q": "A Carnot engine operates between reservoirs at 600 K and 300 K. Its efficiency is",
"opts": [
"25%",
"33%",
"50%",
"67%",
"100%"
],
"ans": 2,
"solve": "η = 1 − T_c/T_h = 1 − 300/600 = 0.5.",
"expl": "Always use kelvin.",
"bn": "600 K ও 300 K এর মধ্যে কার্নো ইঞ্জিনের দক্ষতা 1 − 300/600 = 50%।"
},
{
"id": "TH06",
"topic": "th",
"diff": 2,
"q": "A Carnot refrigerator removes heat from a cold reservoir at 250 K and exhausts it to a room at 300 K. Its coefficient of performance is",
"opts": [
"0.17",
"0.83",
"1.2",
"5",
"6"
],
"ans": 3,
"solve": "COP = T_c/(T_h − T_c) = 250/50 = 5.",
"expl": "COP can be larger than 1; efficiency of an engine cannot.",
"bn": "কার্নো রেফ্রিজারেটরের কার্যকারিতা সহগ T_c/(T_h − T_c) = 250/50 = 5।"
},
{
"id": "TH07",
"topic": "th",
"diff": 2,
"q": "The entropy change of n moles of ideal gas that expands isothermally to twice its volume is",
"opts": [
"−nR ln 2",
"2nR",
"nR ln 2",
"nR/2",
"0"
],
"ans": 2,
"solve": "ΔS = Q/T = nR ln 2.",
"expl": "Entropy rises when the gas gets more room.",
"bn": "সমতাপীয়ভাবে আয়তন দ্বিগুণ হলে এনট্রপি পরিবর্তন nR ln 2।"
},
{
"id": "TH08",
"topic": "th",
"diff": 2,
"q": "An ideal gas undergoes free expansion into a vacuum, doubling its volume in an insulated container. Which is true?",
"opts": [
"T falls and S increases",
"T is unchanged and S increases",
"T and S are unchanged",
"T rises and S is unchanged",
"T is unchanged and S decreases"
],
"ans": 1,
"solve": "No work and no heat, so ΔU = 0 and T is constant. The process is irreversible: ΔS = nR ln 2 &gt; 0.",
"expl": "Compute ΔS with a reversible path between the same states (isothermal).",
"bn": "শূন্যস্থানে মুক্ত প্রসারণে তাপমাত্রা অপরিবর্তিত, কিন্তু এনট্রপি বাড়ে।"
},
{
"id": "TH09",
"topic": "th",
"diff": 1,
"q": "The molar heat capacity at constant volume of a monatomic ideal gas is",
"opts": [
"5R/2",
"R",
"3R/2",
"R/2",
"3R"
],
"ans": 2,
"solve": "Three translational degrees of freedom, each ½R.",
"expl": "Equipartition: ½kT per quadratic degree of freedom.",
"bn": "এক-পরমাণুক আদর্শ গ্যাসের C_V = 3R/2।"
},
{
"id": "TH10",
"topic": "th",
"diff": 2,
"q": "At room temperature, the molar heat capacity at constant volume of a diatomic ideal gas such as N₂ is approximately",
"opts": [
"3R/2",
"5R/2",
"7R/2",
"3R",
"9R/2"
],
"ans": 1,
"solve": "3 translational + 2 rotational degrees of freedom; vibration is frozen out at room temperature.",
"expl": "Vibrational modes need much higher temperatures (thousands of K for N₂).",
"bn": "ঘরের তাপমাত্রায় দ্বি-পরমাণুক গ্যাসের C_V ≈ 5R/2 (কম্পন জমে থাকে)।"
},
{
"id": "TH11",
"topic": "th",
"diff": 1,
"q": "The absolute temperature of an ideal gas is multiplied by 4. The rms speed of its molecules",
"opts": [
"increases 16 times",
"halves",
"doubles",
"is unchanged",
"quadruples"
],
"ans": 2,
"solve": "v_rms = √(3kT/m) ∝ √T.",
"expl": "Speed goes as the square root of temperature.",
"bn": "তাপমাত্রা 4 গুণ হলে অণুর rms বেগ 2 গুণ হয়।"
},
{
"id": "TH12",
"topic": "th",
"diff": 2,
"q": "At the same temperature, the ratio of the rms speed of hydrogen molecules (H₂) to that of oxygen molecules (O₂) is",
"opts": [
"1/16",
"1/4",
"4",
"8",
"16"
],
"ans": 2,
"solve": "v ∝ 1/√m: √(32/2) = 4.",
"expl": "Light molecules move faster at the same temperature.",
"bn": "একই তাপমাত্রায় H₂ ও O₂ এর rms বেগের অনুপাত √(32/2) = 4।"
},
{
"id": "TH13",
"topic": "th",
"diff": 2,
"q": "For a Maxwell speed distribution, the most probable speed v_p, mean speed ⟨v⟩ and rms speed v_rms satisfy",
"opts": [
"v_p = ⟨v⟩ = v_rms",
"v_p &lt; ⟨v⟩ &lt; v_rms",
"v_p &lt; v_rms &lt; ⟨v⟩",
"v_rms &lt; ⟨v⟩ &lt; v_p",
"⟨v⟩ &lt; v_p &lt; v_rms"
],
"ans": 1,
"solve": "v_p = √(2kT/m), ⟨v⟩ = √(8kT/πm), v_rms = √(3kT/m); coefficients 1.41 &lt; 1.60 &lt; 1.73.",
"expl": "The long high-speed tail pulls the mean and rms above the peak.",
"bn": "ম্যাক্সওয়েল বণ্টনে v_p < ⟨v⟩ < v_rms।"
},
{
"id": "TH14",
"topic": "th",
"diff": 1,
"q": "In thermal equilibrium at temperature T, the ratio of populations of two nondegenerate levels separated by energy ΔE (upper/lower) is",
"opts": [
"ΔE/kT",
"1 − ΔE/kT",
"kT/ΔE",
"e^(ΔE/kT)",
"e^(−ΔE/kT)"
],
"ans": 4,
"solve": "Boltzmann factor: N₂/N₁ = e^(−ΔE/kT).",
"expl": "Multiply by degeneracy ratio g₂/g₁ if levels are degenerate.",
"bn": "দুটি শক্তিস্তরের জনসংখ্যার অনুপাত বোল্টজম্যান গুণক e^(−ΔE/kT)।"
},
{
"id": "TH15",
"topic": "th",
"diff": 2,
"q": "A system has two states with energies 0 and ε. Its mean energy at temperature T is",
"opts": [
"ε/(e^(ε/kT) − 1)",
"ε/2",
"kT",
"ε e^(−ε/kT)",
"ε/(e^(ε/kT) + 1)"
],
"ans": 4,
"solve": "Z = 1 + e^(−ε/kT). ⟨E⟩ = εe^(−ε/kT)/Z = ε/(e^(ε/kT) + 1).",
"expl": "Limits: T → 0 gives 0; T → ∞ gives ε/2.",
"bn": "0 ও ε শক্তির দুই-স্তর ব্যবস্থার গড় শক্তি ε/(e^(ε/kT) + 1)।"
},
{
"id": "TH16",
"topic": "th",
"diff": 1,
"q": "Boltzmann's definition of entropy for a system with Ω accessible microstates is",
"opts": [
"S = Ω/k",
"S = k e^Ω",
"S = −k Ω ln Ω",
"S = kΩ",
"S = k ln Ω"
],
"ans": 4,
"solve": "S = k ln Ω.",
"expl": "Logarithm makes entropy additive when systems combine (Ω multiplies).",
"bn": "বোল্টজম্যানের এনট্রপি সংজ্ঞা S = k ln Ω।"
},
{
"id": "TH17",
"topic": "th",
"diff": 1,
"q": "The absolute temperature of a blackbody is doubled. The total power it radiates",
"opts": [
"is unchanged",
"increases 16 times",
"doubles",
"quadruples",
"increases 8 times"
],
"ans": 1,
"solve": "Stefan-Boltzmann: P ∝ T⁴, so 2⁴ = 16.",
"expl": "Small temperature changes cause big changes in radiated power.",
"bn": "কৃষ্ণবস্তুর তাপমাত্রা দ্বিগুণ হলে বিকিরিত ক্ষমতা 2⁴ = 16 গুণ।"
},
{
"id": "TH18",
"topic": "th",
"diff": 1,
"q": "Using Wien's law (λ_max T ≈ 2.9 × 10⁻³ m·K), the peak wavelength of a 5800 K blackbody (like the Sun) is about",
"opts": [
"50 nm",
"250 nm",
"500 nm",
"1000 nm",
"5000 nm"
],
"ans": 2,
"solve": "λ = 2.9 × 10⁻³ / 5800 ≈ 5 × 10⁻⁷ m = 500 nm.",
"expl": "The human body (310 K) peaks near 10 μm, in the infrared.",
"bn": "উইনের সূত্রে 5800 K কৃষ্ণবস্তুর সর্বোচ্চ তরঙ্গদৈর্ঘ্য প্রায় 500 nm।"
},
{
"id": "TH19",
"topic": "th",
"diff": 2,
"q": "The pressure of isotropic blackbody radiation with energy density u is",
"opts": [
"u/3",
"u/2",
"u",
"3u",
"2u/3"
],
"ans": 0,
"solve": "For photons (ultrarelativistic), P = u/3. For a nonrelativistic ideal gas, P = 2u/3.",
"expl": "Know both: radiation u/3, monatomic gas 2u/3.",
"bn": "কৃষ্ণবস্তু বিকিরণের চাপ P = u/3।"
},
{
"id": "TH20",
"topic": "th",
"diff": 2,
"q": "In the Fermi-Dirac distribution, the average occupation of a state with energy exactly equal to the chemical potential μ is",
"opts": [
"1/2",
"1",
"e⁻¹",
"1/4",
"0"
],
"ans": 0,
"solve": "f = 1/(e^((E − μ)/kT) + 1) = 1/(1 + 1) = 1/2.",
"expl": "This holds at every temperature.",
"bn": "ফার্মি-ডিরাক বণ্টনে E = μ শক্তির অবস্থার গড় দখল 1/2।"
},
{
"id": "TH21",
"topic": "th",
"diff": 2,
"q": "The Bose-Einstein mean occupation number of a state with energy E is",
"opts": [
"kT/(E − μ)",
"1/(e^((E − μ)/kT) + 1)",
"1/(e^((E − μ)/kT) − 1)",
"e^(−(E − μ)/kT)",
"1/(e^(E/kT))"
],
"ans": 2,
"solve": "Bosons: n = 1/(e^((E − μ)/kT) − 1). The minus sign allows large occupations (Bose-Einstein condensation).",
"expl": "+1: fermions; −1: bosons; neither: classical Maxwell-Boltzmann.",
"bn": "বোস-আইনস্টাইন গড় দখল সংখ্যা 1/(e^((E − μ)/kT) − 1)।"
},
{
"id": "TH22",
"topic": "th",
"diff": 1,
"q": "At absolute zero, a gas of non-interacting electrons in a metal",
"opts": [
"has no electrons in motion",
"has zero total energy",
"has all electrons in the lowest state",
"fills all states up to the Fermi energy",
"has a Maxwell distribution"
],
"ans": 3,
"solve": "Pauli exclusion forces electrons to fill states one per spin up to E_F.",
"expl": "Even at T = 0, conduction electrons have kinetic energies of several eV.",
"bn": "পরম শূন্যে ধাতুর ইলেকট্রন ফার্মি শক্তি পর্যন্ত সব অবস্থা পূর্ণ করে।"
},
{
"id": "TH23",
"topic": "th",
"diff": 2,
"q": "At high temperature, the molar heat capacity of a crystalline solid approaches",
"opts": [
"0",
"3R/2",
"3R",
"5R/2",
"6R"
],
"ans": 2,
"solve": "Each atom is a 3D oscillator with 6 quadratic terms: 6 × ½kT = 3kT per atom, so C = 3R (Dulong-Petit).",
"expl": "The Einstein and Debye models both reach 3R at high T.",
"bn": "উচ্চ তাপমাত্রায় কেলাসিত কঠিনের মোলার তাপধারকত্ব 3R (ডুলং-পেটিট)।"
},
{
"id": "TH24",
"topic": "th",
"diff": 3,
"q": "At very low temperatures, the lattice heat capacity of an insulating crystal varies as",
"opts": [
"T³",
"e^(−1/T)",
"T²",
"constant",
"T"
],
"ans": 0,
"solve": "Debye model: C ∝ T³ at low T (long-wavelength phonons).",
"expl": "Metals add an electronic term ∝ T, which dominates at the lowest T.",
"bn": "খুব কম তাপমাত্রায় অন্তরক কেলাসের তাপধারকত্ব T³ এর সমানুপাতিক (ডিবাই মডেল)।"
},
{
"id": "TH25",
"topic": "th",
"diff": 1,
"q": "1 kg of ice melts at 273 K (latent heat 3.34 × 10⁵ J/kg). The entropy change of the ice is about",
"opts": [
"1.2 J/K",
"120 J/K",
"1220 J/K",
"3.34 × 10⁵ J/K",
"9.1 × 10⁷ J/K"
],
"ans": 2,
"solve": "ΔS = Q/T = 3.34 × 10⁵ / 273 ≈ 1220 J/K.",
"expl": "Phase changes happen at constant T, so ΔS = L/T.",
"bn": "1 kg বরফ 273 K এ গলে গেলে এনট্রপি পরিবর্তন Q/T ≈ 1220 J/K।"
},
{
"id": "TH26",
"topic": "th",
"diff": 2,
"q": "The Clausius-Clapeyron equation for the slope of a phase-coexistence curve is",
"opts": [
"dP/dT = TΔV/L",
"dP/dT = L/(TΔV)",
"dP/dT = LΔV/T",
"dP/dT = L/T",
"dP/dT = LT/ΔV"
],
"ans": 1,
"solve": "dP/dT = L/(TΔV), where L is the latent heat per mole and ΔV the molar volume change.",
"expl": "Water's melting curve has negative slope because ice is less dense (ΔV &lt; 0).",
"bn": "ক্লসিয়াস-ক্ল্যাপেইরন সমীকরণ dP/dT = L/(TΔV)।"
},
{
"id": "TH27",
"topic": "th",
"diff": 1,
"q": "Which statement is a form of the second law of thermodynamics?",
"opts": [
"Two systems in equilibrium with a third are in equilibrium with each other",
"PV = nRT",
"Heat cannot flow spontaneously from a colder body to a hotter body",
"Entropy is zero at absolute zero",
"Energy is conserved"
],
"ans": 2,
"solve": "This is the Clausius statement.",
"expl": "Zeroth law: thermal equilibrium; first: energy; third: S → 0 as T → 0.",
"bn": "তাপগতিবিদ্যার দ্বিতীয় সূত্র: তাপ স্বতঃস্ফূর্তভাবে ঠান্ডা থেকে গরম বস্তুতে যায় না।"
},
{
"id": "TH28",
"topic": "th",
"diff": 1,
"q": "An ideal gas expands at a constant pressure of 2 × 10⁵ Pa from 1 L to 3 L. The work done by the gas is",
"opts": [
"200 J",
"400 J",
"600 J",
"4 × 10⁵ J",
"6 × 10⁵ J"
],
"ans": 1,
"solve": "W = PΔV = 2 × 10⁵ × 2 × 10⁻³ = 400 J.",
"expl": "1 L = 10⁻³ m³.",
"bn": "স্থির চাপে আয়তন 1 L থেকে 3 L হলে কাজ PΔV = 400 J।"
},
{
"id": "TH29",
"topic": "th",
"diff": 1,
"q": "For an ideal gas, the molar heat capacities satisfy",
"opts": [
"C_P − C_V = R",
"C_V − C_P = R",
"C_P/C_V = R",
"C_P = C_V",
"C_P + C_V = R"
],
"ans": 0,
"solve": "Mayer's relation: C_P = C_V + R.",
"expl": "Heating at constant P also does work, so it needs more heat.",
"bn": "আদর্শ গ্যাসে C_P − C_V = R (মেয়ারের সম্পর্ক)।"
},
{
"id": "TH30",
"topic": "th",
"diff": 2,
"q": "The mean free path of gas molecules is inversely proportional to",
"opts": [
"the container volume",
"the number density times the collision cross section",
"the molecular speed",
"the molecular mass",
"temperature only"
],
"ans": 1,
"solve": "λ = 1/(√2 nσ).",
"expl": "Doubling the pressure at fixed T halves the mean free path.",
"bn": "গ্যাস অণুর গড় মুক্ত পথ সংখ্যা ঘনত্ব × সংঘর্ষ প্রস্থচ্ছেদের ব্যস্তানুপাতিক।"
},
{
"id": "TH31",
"topic": "th",
"diff": 1,
"q": "The thickness of a wall is doubled, with the same material, area and temperature difference. The rate of heat conduction",
"opts": [
"doubles",
"is unchanged",
"quadruples",
"is halved",
"is quartered"
],
"ans": 3,
"solve": "Fourier's law: dQ/dt = kAΔT/L ∝ 1/L.",
"expl": "Same idea as electrical resistance: longer means more resistance.",
"bn": "দেয়ালের পুরুত্ব দ্বিগুণ হলে তাপ পরিবহনের হার অর্ধেক হয়।"
},
{
"id": "TH32",
"topic": "th",
"diff": 2,
"q": "For a system at constant temperature and volume, equilibrium corresponds to a minimum of",
"opts": [
"internal energy U",
"entropy S",
"Helmholtz free energy F = U − TS",
"Gibbs free energy G",
"enthalpy H"
],
"ans": 2,
"solve": "At fixed T and V, F is minimized.",
"expl": "Fixed T and P: minimize G. Isolated system: maximize S.",
"bn": "স্থির তাপমাত্রা ও আয়তনে সাম্যাবস্থায় হেলমহোল্টজ মুক্ত শক্তি F সর্বনিম্ন।"
},
{
"id": "TH33",
"topic": "th",
"diff": 2,
"q": "For a system at constant temperature and pressure, the thermodynamic potential that is minimized at equilibrium is",
"opts": [
"G = H − TS",
"F",
"S",
"H",
"U"
],
"ans": 0,
"solve": "Gibbs free energy is minimized at fixed T and P, which is why chemistry uses G.",
"expl": "Phase coexistence: equal Gibbs energy per particle (chemical potential).",
"bn": "স্থির তাপমাত্রা ও চাপে সাম্যাবস্থায় গিবস মুক্ত শক্তি G সর্বনিম্ন।"
},
{
"id": "TH34",
"topic": "th",
"diff": 3,
"q": "Which Maxwell relation follows from dF = −S dT − P dV?",
"opts": [
"(∂S/∂T)_V = (∂P/∂V)_T",
"(∂S/∂P)_T = −(∂V/∂T)_P",
"(∂T/∂P)_S = (∂V/∂S)_P",
"(∂S/∂V)_T = (∂P/∂T)_V",
"(∂T/∂V)_S = −(∂P/∂S)_V"
],
"ans": 3,
"solve": "Equality of mixed partials of F: ∂/∂V(−S) = ∂/∂T(−P), so (∂S/∂V)_T = (∂P/∂T)_V.",
"expl": "Read the natural variables off the differential, then cross-differentiate.",
"bn": "dF = −SdT − PdV থেকে ম্যাক্সওয়েল সম্পর্ক (∂S/∂V)_T = (∂P/∂T)_V।"
},
{
"id": "TH35",
"topic": "th",
"diff": 1,
"q": "An ideal gas is compressed adiabatically. Its temperature",
"opts": [
"first decreases then increases",
"decreases",
"increases",
"stays the same",
"drops to zero"
],
"ans": 2,
"solve": "Q = 0 and work is done on the gas, so U and T rise (TV^(γ−1) = constant).",
"expl": "This is how diesel engines ignite fuel.",
"bn": "আদর্শ গ্যাসকে রুদ্ধতাপীয়ভাবে সংকুচিত করলে তাপমাত্রা বাড়ে।"
},
{
"id": "TH36",
"topic": "th",
"diff": 1,
"q": "Four distinguishable coins are tossed. How many microstates correspond to the macrostate 'exactly 2 heads'?",
"opts": [
"2",
"4",
"6",
"8",
"16"
],
"ans": 2,
"solve": "C(4, 2) = 6.",
"expl": "The middle macrostate has the most microstates, so it is the most likely.",
"bn": "চারটি মুদ্রায় ঠিক 2টি হেড এর মাইক্রোস্টেট সংখ্যা C(4,2) = 6।"
},
{
"id": "TH37",
"topic": "th",
"diff": 1,
"q": "At 300 K, the average translational kinetic energy of a gas molecule is about (kT ≈ 0.026 eV at 300 K)",
"opts": [
"0.013 eV",
"0.026 eV",
"0.039 eV",
"0.078 eV",
"1 eV"
],
"ans": 2,
"solve": "⟨K⟩ = (3/2)kT = 1.5 × 0.026 ≈ 0.039 eV.",
"expl": "Memorize kT ≈ 1/40 eV at room temperature.",
"bn": "300 K তাপমাত্রায় অণুর গড় স্থানান্তর গতিশক্তি (3/2)kT ≈ 0.039 eV।"
},
{
"id": "TH38",
"topic": "th",
"diff": 1,
"q": "In a constant-volume (isochoric) process, the work done by an ideal gas is",
"opts": [
"zero",
"nR ln 2",
"nRΔT",
"nC_VΔT",
"PV"
],
"ans": 0,
"solve": "W = ∫P dV = 0 when V is constant; all heat changes U.",
"expl": "Q = nC_VΔT for isochoric heating.",
"bn": "স্থির আয়তন প্রক্রিয়ায় গ্যাসের কাজ শূন্য।"
},
{
"id": "TH39",
"topic": "th",
"diff": 2,
"q": "According to classical equipartition, the average total energy of a one-dimensional harmonic oscillator in equilibrium at temperature T is",
"opts": [
"kT",
"0",
"½kT",
"3/2 kT",
"3kT"
],
"ans": 0,
"solve": "Two quadratic terms (½mv² and ½kx²), each ½kT.",
"expl": "The quantum oscillator gives less than kT at low T.",
"bn": "চিরায়ত সমবিভাজন নীতিতে এক-মাত্রিক দোলকের গড় শক্তি kT।"
},
{
"id": "TH40",
"topic": "th",
"diff": 2,
"q": "For an ideal paramagnet in a weak field, the magnetic susceptibility varies with temperature as",
"opts": [
"e^(−1/T)",
"T²",
"1/T",
"constant",
"T"
],
"ans": 2,
"solve": "Curie's law: χ = C/T. Thermal agitation fights alignment.",
"expl": "Ferromagnets above T_c follow χ ∝ 1/(T − T_c).",
"bn": "আদর্শ প্যারাচুম্বকের সংবেদনশীলতা χ ∝ 1/T (কুরির সূত্র)।"
},
{
"id": "TH41",
"topic": "th",
"diff": 1,
"q": "A heat engine absorbs 1000 J from a hot reservoir and rejects 600 J to a cold reservoir each cycle. Its efficiency is",
"opts": [
"20%",
"40%",
"60%",
"67%",
"160%"
],
"ans": 1,
"solve": "η = W/Q_h = (1000 − 600)/1000 = 40%.",
"expl": "Work = heat in − heat out.",
"bn": "তাপ ইঞ্জিন 1000 J নিয়ে 600 J ছেড়ে দিলে দক্ষতা 40%।"
},
{
"id": "TH42",
"topic": "th",
"diff": 3,
"q": "One mole each of two different ideal gases, at the same T and P, are allowed to mix by removing a partition. The entropy of mixing is",
"opts": [
"R ln 2",
"0",
"2R ln 2",
"4R ln 2",
"R/2"
],
"ans": 2,
"solve": "Each gas doubles its volume: ΔS = 2 × R ln 2.",
"expl": "If the gases were identical, ΔS = 0 (Gibbs paradox).",
"bn": "দুটি ভিন্ন গ্যাসের এক মোল করে মিশলে এনট্রপি পরিবর্তন 2R ln 2।"
},
{
"id": "TH43",
"topic": "th",
"diff": 2,
"q": "The chemical potential of a photon gas in thermal equilibrium is",
"opts": [
"0",
"kT",
"−kT",
"hf",
"infinite"
],
"ans": 0,
"solve": "Photon number is not conserved (photons are freely created and absorbed), so μ = 0.",
"expl": "That is why the Planck distribution has no μ.",
"bn": "সাম্যাবস্থায় ফোটন গ্যাসের রাসায়নিক বিভব শূন্য।"
},
{
"id": "TH44",
"topic": "th",
"diff": 2,
"q": "A two-level system with energies 0 and ε approaches what mean energy as T → ∞?",
"opts": [
"ε",
"∞",
"ε/2",
"ε/4",
"0"
],
"ans": 2,
"solve": "Both levels become equally populated, so ⟨E⟩ → ε/2.",
"expl": "A bounded spectrum cannot absorb unlimited energy.",
"bn": "T → ∞ হলে দুই-স্তর ব্যবস্থার গড় শক্তি ε/2।"
},
{
"id": "TH45",
"topic": "th",
"diff": 2,
"q": "In the van der Waals equation (P + a n²/V²)(V − nb) = nRT, the constant b accounts for",
"opts": [
"molecular rotation",
"quantum effects",
"the finite volume of the molecules",
"the container walls",
"attractive forces between molecules"
],
"ans": 2,
"solve": "b is the excluded volume per mole; a accounts for attractions.",
"expl": "Remember: a = attraction, b = bulk.",
"bn": "ভ্যান ডার ওয়ালস সমীকরণে b অণুর নিজস্ব আয়তন নির্দেশ করে; a আকর্ষণ বল।"
},
{
"id": "TH46",
"topic": "th",
"diff": 2,
"q": "Kinetic theory gives the pressure of an ideal gas with number density n, molecular mass m and rms speed v as",
"opts": [
"½nmv²",
"⅔nmv²",
"nmv",
"nmv²",
"⅓nmv²"
],
"ans": 4,
"solve": "P = ⅓nm⟨v²⟩.",
"expl": "Combine with ½m⟨v²⟩ = (3/2)kT to get P = nkT.",
"bn": "গতিতত্ত্ব অনুযায়ী আদর্শ গ্যাসের চাপ P = ⅓nmv²_rms।"
},
{
"id": "TH47",
"topic": "th",
"diff": 3,
"q": "As T → 0, the heat capacity of a system with a finite energy gap above its ground state",
"opts": [
"becomes negative",
"goes to zero exponentially",
"is constant",
"diverges",
"approaches 3R"
],
"ans": 1,
"solve": "Excitations require energy Δ, with probability ∝ e^(−Δ/kT), so C ∝ (Δ/kT)²e^(−Δ/kT) → 0.",
"expl": "Gapless systems (phonons, free electrons) give power laws instead.",
"bn": "শক্তি ফাঁকযুক্ত ব্যবস্থায় T → 0 হলে তাপধারকত্ব সূচকীয়ভাবে শূন্যে যায়।"
},
{
"id": "TH48",
"topic": "th",
"diff": 1,
"q": "Two systems are each in thermal equilibrium with a third system. Then they are in thermal equilibrium with each other. This is",
"opts": [
"the zeroth law",
"the second law",
"the third law",
"Newton's law of cooling",
"the first law"
],
"ans": 0,
"solve": "The zeroth law makes temperature a well-defined property.",
"expl": "It was named after the other three were known.",
"bn": "দুটি ব্যবস্থা তৃতীয়টির সাথে তাপীয় সাম্যে থাকলে পরস্পরের সাথেও থাকে: শূন্যতম সূত্র।"
},
{
"id": "TH49",
"topic": "th",
"diff": 3,
"q": "An ideal gas is throttled slowly through a porous plug from high to low pressure (Joule-Thomson process). Its temperature",
"opts": [
"falls",
"rises",
"oscillates",
"does not change",
"drops to absolute zero"
],
"ans": 3,
"solve": "Throttling conserves enthalpy. For an ideal gas H depends only on T, so T does not change.",
"expl": "Real gases cool (below the inversion temperature) because of intermolecular attraction.",
"bn": "আদর্শ গ্যাসের জুল-থমসন প্রক্রিয়ায় তাপমাত্রা বদলায় না (এনথালপি স্থির)।"
},
{
"id": "TH50",
"topic": "th",
"diff": 2,
"q": "The third law of thermodynamics states that as T → 0, the entropy of a perfect crystal",
"opts": [
"equals the heat capacity",
"equals k ln 2",
"diverges",
"approaches a constant (taken as zero)",
"becomes negative"
],
"ans": 3,
"solve": "S → S₀ (zero for a nondegenerate ground state).",
"expl": "Consequence: heat capacities must vanish as T → 0.",
"bn": "তৃতীয় সূত্র: T → 0 হলে নিখুঁত কেলাসের এনট্রপি একটি ধ্রুবকের (শূন্য) দিকে যায়।"
},
{
"id": "TH51",
"topic": "th",
"diff": 2,
"q": "In a PV diagram, the area enclosed by a cyclic process equals",
"opts": [
"the heat rejected",
"the net work done in one cycle",
"the heat absorbed",
"the change in internal energy",
"the entropy change"
],
"ans": 1,
"solve": "W = ∮P dV, the enclosed area. ΔU over a cycle is zero.",
"expl": "Clockwise cycle: engine (positive work).",
"bn": "PV চিত্রে চক্রীয় প্রক্রিয়ার আবদ্ধ ক্ষেত্রফল এক চক্রে মোট কাজ।"
},
{
"id": "TH52",
"topic": "th",
"diff": 3,
"q": "The partition function of a classical ideal gas of N indistinguishable particles is Z = Z₁ᴺ/N!. The factor N! is needed to",
"opts": [
"make the energy extensive",
"account for interactions",
"normalize probabilities to 1",
"include spin",
"make the entropy extensive and avoid the Gibbs paradox"
],
"ans": 4,
"solve": "Without N!, the entropy is not extensive and mixing identical gases would appear to increase entropy.",
"expl": "It reflects the quantum indistinguishability of identical particles.",
"bn": "Z = Z₁ᴺ/N! এ N! দরকার এনট্রপিকে ব্যাপক (extensive) রাখতে ও গিবস প্যারাডক্স এড়াতে।"
},
{
"id": "TH53",
"topic": "th",
"diff": 2,
"q": "The heat capacity of a system is related to its energy fluctuations in the canonical ensemble by",
"opts": [
"C = ⟨ΔE²⟩",
"C = ⟨ΔE²⟩/(kT²)",
"C = ⟨E⟩/T",
"C = kT²/⟨ΔE²⟩",
"C = k⟨ΔE²⟩"
],
"ans": 1,
"solve": "⟨ΔE²⟩ = kT²C_V.",
"expl": "A response (heat capacity) is linked to fluctuations: fluctuation-dissipation idea.",
"bn": "ক্যানোনিকাল এনসেম্বলে তাপধারকত্ব ও শক্তির ওঠানামার সম্পর্ক C = ⟨ΔE²⟩/(kT²)।"
},
{
"id": "AT01",
"topic": "at",
"diff": 1,
"q": "The Balmer series of hydrogen consists of transitions ending on the level",
"opts": [
"n = 2",
"n = ∞",
"n = 3",
"n = 1",
"n = 4"
],
"ans": 0,
"solve": "Balmer: final n = 2, mostly visible light. Lyman: n = 1 (ultraviolet). Paschen: n = 3 (infrared).",
"expl": "Lyman, Balmer, Paschen, Brackett: final n = 1, 2, 3, 4.",
"bn": "হাইড্রোজেনের বামার সিরিজ n = 2 স্তরে শেষ হয় এমন সংক্রমণ।"
},
{
"id": "AT02",
"topic": "at",
"diff": 1,
"q": "Lines of the hydrogen Lyman series lie in which part of the spectrum?",
"opts": [
"Radio",
"Gamma ray",
"Ultraviolet",
"Visible",
"Infrared"
],
"ans": 2,
"solve": "Transitions to n = 1 release at least 10.2 eV, wavelength ≤ 122 nm.",
"expl": "1240 eV·nm / 10.2 eV ≈ 122 nm.",
"bn": "লাইম্যান সিরিজের রেখাগুলো অতিবেগুনি অঞ্চলে।"
},
{
"id": "AT03",
"topic": "at",
"diff": 1,
"q": "The Hα line of hydrogen (n = 3 → n = 2) has wavelength about",
"opts": [
"122 nm",
"434 nm",
"486 nm",
"656 nm",
"1875 nm"
],
"ans": 3,
"solve": "E = 13.6(1/4 − 1/9) = 1.89 eV, λ = 1240/1.89 ≈ 656 nm (red).",
"expl": "Hβ (4 → 2) is 486 nm, Hγ (5 → 2) is 434 nm.",
"bn": "Hα রেখা (n = 3 → 2) এর তরঙ্গদৈর্ঘ্য প্রায় 656 nm (লাল)।"
},
{
"id": "AT04",
"topic": "at",
"diff": 2,
"q": "The shortest wavelength in the hydrogen Lyman series (series limit) is about",
"opts": [
"46 nm",
"91 nm",
"122 nm",
"365 nm",
"656 nm"
],
"ans": 1,
"solve": "∞ → 1: E = 13.6 eV, λ = 1240/13.6 ≈ 91 nm.",
"expl": "The series limit corresponds to the ionization energy.",
"bn": "লাইম্যান সিরিজের সবচেয়ে ছোট তরঙ্গদৈর্ঘ্য প্রায় 91 nm (13.6 eV)।"
},
{
"id": "AT05",
"topic": "at",
"diff": 1,
"q": "The energy needed to ionize a hydrogen atom from the n = 2 state is",
"opts": [
"1.5 eV",
"3.4 eV",
"6.8 eV",
"10.2 eV",
"13.6 eV"
],
"ans": 1,
"solve": "E₂ = −13.6/4 = −3.4 eV, so 3.4 eV is needed.",
"expl": "Ionization energy from level n is 13.6/n² eV.",
"bn": "n = 2 অবস্থা থেকে হাইড্রোজেন আয়নিত করতে 3.4 eV লাগে।"
},
{
"id": "AT06",
"topic": "at",
"diff": 1,
"q": "The electric dipole selection rule for the orbital quantum number ℓ in a one-electron atom is",
"opts": [
"Δℓ = ±1",
"any Δℓ",
"Δℓ = ±2",
"Δℓ = 0",
"Δℓ = 0, ±1"
],
"ans": 0,
"solve": "The photon carries one unit of angular momentum and parity changes, so Δℓ = ±1.",
"expl": "Also Δm_ℓ = 0, ±1.",
"bn": "তড়িৎ দ্বিমেরু নির্বাচন নিয়ম: Δℓ = ±1।"
},
{
"id": "AT07",
"topic": "at",
"diff": 1,
"q": "For electric dipole transitions, the allowed changes of the magnetic quantum number m_ℓ are",
"opts": [
"0, ±1",
"±2",
"±1 only",
"0 only",
"any"
],
"ans": 0,
"solve": "Δm_ℓ = 0 (π light) or ±1 (σ light).",
"expl": "These three give the three lines of the normal Zeeman effect.",
"bn": "তড়িৎ দ্বিমেরু সংক্রমণে Δm_ℓ = 0, ±1।"
},
{
"id": "AT08",
"topic": "at",
"diff": 2,
"q": "The hydrogen 2s state is metastable (long-lived) because",
"opts": [
"a single-photon electric dipole transition to 1s is forbidden (Δℓ = 0)",
"it has the lowest energy",
"it has no electrons",
"it is degenerate with 2p",
"the photon would carry too much energy"
],
"ans": 0,
"solve": "2s → 1s has Δℓ = 0, so it cannot decay by single-photon dipole emission; it decays mainly by two-photon emission (~0.1 s).",
"expl": "Compare: 2p → 1s is allowed and fast (~1.6 ns).",
"bn": "হাইড্রোজেনের 2s অবস্থা দীর্ঘস্থায়ী, কারণ 1s এ এক-ফোটন দ্বিমেরু সংক্রমণ নিষিদ্ধ (Δℓ = 0)।"
},
{
"id": "AT09",
"topic": "at",
"diff": 2,
"q": "The fine structure of hydrogen energy levels is caused mainly by",
"opts": [
"the Stark effect",
"the finite nuclear mass only",
"spin-orbit coupling together with relativistic corrections",
"the nuclear spin",
"electron-electron repulsion"
],
"ans": 2,
"solve": "Fine structure = relativistic kinetic correction + spin-orbit + Darwin term, all of order α² × (Bohr energy).",
"expl": "Hyperfine structure comes from nuclear spin and is much smaller.",
"bn": "হাইড্রোজেনের সূক্ষ্ম গঠন (fine structure) মূলত স্পিন-কক্ষপথ যুগ্মতা ও আপেক্ষিক সংশোধন থেকে।"
},
{
"id": "AT10",
"topic": "at",
"diff": 1,
"q": "The fine-structure constant α = e²/(4πε₀ħc) has a value of about",
"opts": [
"1/1836",
"1/137",
"1/12",
"1/2",
"137"
],
"ans": 1,
"solve": "α ≈ 1/137, dimensionless.",
"expl": "Fine-structure splittings are about α² ≈ 5 × 10⁻⁵ times the level energy.",
"bn": "সূক্ষ্ম গঠন ধ্রুবক α ≈ 1/137।"
},
{
"id": "AT11",
"topic": "at",
"diff": 2,
"q": "The order of magnitude of the fine-structure splitting of the n = 2 level of hydrogen is",
"opts": [
"10 eV",
"1 eV",
"10⁻² eV",
"10⁻⁴ eV",
"10⁻⁹ eV"
],
"ans": 3,
"solve": "α² × 3.4 eV ≈ 5 × 10⁻⁵ × 3.4 ≈ 2 × 10⁻⁴ eV (measured 4.5 × 10⁻⁵ eV).",
"expl": "Scale: Bohr ~ eV, fine ~ 10⁻⁴ eV, hyperfine ~ 10⁻⁶ eV.",
"bn": "হাইড্রোজেনের n = 2 স্তরের সূক্ষ্ম বিভাজন প্রায় 10⁻⁴ eV মাত্রার।"
},
{
"id": "AT12",
"topic": "at",
"diff": 2,
"q": "The 21 cm line of neutral hydrogen arises from",
"opts": [
"molecular rotation",
"a flip of the electron spin relative to the proton spin in the ground state",
"the n = 2 → 1 transition",
"the 2s → 2p transition",
"the Lamb shift"
],
"ans": 1,
"solve": "Hyperfine splitting of the 1s level: ΔE ≈ 5.9 μeV, frequency 1420 MHz.",
"expl": "Very important in radio astronomy to map galactic hydrogen.",
"bn": "নিরপেক্ষ হাইড্রোজেনের 21 cm রেখা আসে ভূমি অবস্থায় ইলেকট্রন ও প্রোটনের স্পিন উল্টানো (হাইপারফাইন) থেকে।"
},
{
"id": "AT13",
"topic": "at",
"diff": 1,
"q": "In the normal Zeeman effect (singlet states), a spectral line in a magnetic field splits into",
"opts": [
"2 lines",
"5 lines",
"4 lines",
"a continuum",
"3 lines"
],
"ans": 4,
"solve": "Δm = 0, ±1 gives three lines separated by μ_B B.",
"expl": "With spin (anomalous Zeeman effect), the pattern is more complex.",
"bn": "স্বাভাবিক জিম্যান প্রভাবে বর্ণালী রেখা তিন ভাগে বিভক্ত হয়।"
},
{
"id": "AT14",
"topic": "at",
"diff": 2,
"q": "The Bohr magneton μ_B = eħ/(2m_e) has a value of about",
"opts": [
"5.8 × 10⁻⁵ eV/T",
"5.8 × 10⁻² eV/T",
"1 eV/T",
"3.2 × 10⁻⁸ eV/T",
"13.6 eV/T"
],
"ans": 0,
"solve": "μ_B ≈ 9.27 × 10⁻²⁴ J/T ≈ 5.8 × 10⁻⁵ eV/T.",
"expl": "A 1 T field shifts levels by only ~10⁻⁴ eV.",
"bn": "বোর ম্যাগনেটন μ_B ≈ 5.8 × 10⁻⁵ eV/T।"
},
{
"id": "AT15",
"topic": "at",
"diff": 1,
"q": "The g-factor of the electron spin is approximately",
"opts": [
"0",
"1/2",
"1",
"2",
"3"
],
"ans": 3,
"solve": "g_s ≈ 2 (2.0023 with QED corrections); orbital g_ℓ = 1.",
"expl": "This factor 2 is predicted by the Dirac equation.",
"bn": "ইলেকট্রন স্পিনের g-গুণক প্রায় 2।"
},
{
"id": "AT16",
"topic": "at",
"diff": 2,
"q": "Moseley's law for Kα X-ray lines states that the square root of the line frequency is proportional to",
"opts": [
"1/Z",
"A (mass number)",
"Z − 1",
"Z²",
"Z"
],
"ans": 2,
"solve": "√f ∝ (Z − 1): the K-shell hole leaves one electron that screens the nucleus.",
"expl": "Moseley used this to order elements by atomic number, not mass.",
"bn": "মোসলের সূত্র: Kα রেখার কম্পাঙ্কের বর্গমূল (Z − 1) এর সমানুপাতিক।"
},
{
"id": "AT17",
"topic": "at",
"diff": 2,
"q": "Using E(Kα) ≈ 10.2 eV × (Z − 1)², the Kα X-ray energy of copper (Z = 29) is about",
"opts": [
"0.3 keV",
"1 keV",
"3 keV",
"8 keV",
"30 keV"
],
"ans": 3,
"solve": "10.2 × 28² = 10.2 × 784 ≈ 8.0 keV.",
"expl": "Copper Kα (≈ 8.05 keV) is a standard X-ray source in labs.",
"bn": "তামার (Z = 29) Kα রঞ্জন রশ্মির শক্তি প্রায় 10.2 × 28² ≈ 8 keV।"
},
{
"id": "AT18",
"topic": "at",
"diff": 2,
"q": "An X-ray tube operates at 30 kV. The minimum wavelength of the emitted bremsstrahlung is about",
"opts": [
"0.004 nm",
"0.041 nm",
"0.41 nm",
"4.1 nm",
"41 nm"
],
"ans": 1,
"solve": "λ_min = hc/(eV) = 1240 eV·nm / 30000 eV ≈ 0.041 nm (Duane-Hunt limit).",
"expl": "All the electron's kinetic energy goes into one photon at the cutoff.",
"bn": "30 kV রঞ্জন নলে সর্বনিম্ন তরঙ্গদৈর্ঘ্য 1240/30000 ≈ 0.041 nm।"
},
{
"id": "AT19",
"topic": "at",
"diff": 1,
"q": "The ground-state electron configuration of sodium (Z = 11) is",
"opts": [
"1s²2s²2p⁶3s¹",
"1s²2s²2p⁷",
"1s²2s²2p⁵3s²",
"1s²2s²2p⁶3p¹",
"1s²2s⁸3s¹"
],
"ans": 0,
"solve": "2 + 2 + 6 + 1 = 11 electrons, filling 1s, 2s, 2p, then 3s.",
"expl": "A p subshell holds at most 6 electrons.",
"bn": "সোডিয়ামের ভূমি অবস্থার ইলেকট্রন বিন্যাস 1s²2s²2p⁶3s¹।"
},
{
"id": "AT20",
"topic": "at",
"diff": 1,
"q": "The maximum number of electrons that the n = 3 shell can hold is",
"opts": [
"8",
"9",
"16",
"18",
"32"
],
"ans": 3,
"solve": "2n² = 18 (3s: 2, 3p: 6, 3d: 10).",
"expl": "Shell capacity 2n²; subshell capacity 2(2ℓ + 1).",
"bn": "n = 3 খোলসে সর্বোচ্চ 2n² = 18টি ইলেকট্রন থাকতে পারে।"
},
{
"id": "AT21",
"topic": "at",
"diff": 2,
"q": "According to Hund's first rule, for a given electron configuration the lowest-energy term has",
"opts": [
"the smallest total spin S",
"the largest total spin S",
"all electrons paired",
"the smallest L",
"J = 0 always"
],
"ans": 1,
"solve": "Maximum S keeps electrons apart (antisymmetric spatial part), lowering repulsion.",
"expl": "Then maximum L; then J rule (less than half full: lowest J).",
"bn": "হুন্ডের প্রথম নিয়ম: সর্বনিম্ন শক্তির টার্মে মোট স্পিন S সর্বোচ্চ।"
},
{
"id": "AT22",
"topic": "at",
"diff": 3,
"q": "The ground-state term of the carbon atom (configuration 2p²) is",
"opts": [
"³P₂",
"¹S₀",
"²P₁/₂",
"³P₀",
"¹D₂"
],
"ans": 3,
"solve": "Hund: S = 1, L = 1 (³P). The shell is less than half full, so J = |L − S| = 0: ³P₀.",
"expl": "Oxygen (2p⁴, more than half full) gives ³P₂.",
"bn": "কার্বনের (2p²) ভূমি অবস্থার টার্ম ³P₀।"
},
{
"id": "AT23",
"topic": "at",
"diff": 1,
"q": "Noble gases have very high first ionization energies mainly because",
"opts": [
"they have no neutrons",
"they are gases",
"they are heavy",
"they have completely filled electron shells",
"they have one valence electron"
],
"ans": 3,
"solve": "Closed shells are very stable; the outer electrons feel a large effective nuclear charge.",
"expl": "Alkali metals, with one electron outside a closed shell, have the lowest.",
"bn": "নিষ্ক্রিয় গ্যাসের আয়নন শক্তি বেশি, কারণ তাদের ইলেকট্রন খোলস সম্পূর্ণ পূর্ণ।"
},
{
"id": "AT24",
"topic": "at",
"diff": 2,
"q": "The spectra of alkali atoms resemble hydrogen's except that levels with the same n but smaller ℓ lie lower. This is because",
"opts": [
"of the Zeeman effect",
"of nuclear spin",
"low-ℓ orbitals penetrate the inner electron core and feel more nuclear charge",
"of relativity only",
"the nucleus is heavier"
],
"ans": 2,
"solve": "Penetrating s and p orbitals see less screening, giving a 'quantum defect'.",
"expl": "This is why 4s fills before 3d in potassium.",
"bn": "ক্ষার পরমাণুতে ছোট ℓ এর কক্ষপথ ভেতরের খোলস ভেদ করে বেশি নিউক্লীয় আধান অনুভব করে, তাই শক্তি কম।"
},
{
"id": "AT25",
"topic": "at",
"diff": 1,
"q": "In the spectroscopic term symbol ²P₃/₂, the values of S, L and J are",
"opts": [
"S = 1, L = 1, J = 3/2",
"S = 2, L = 1, J = 3/2",
"S = 1/2, L = 1, J = 3/2",
"S = 3/2, L = 1, J = 2",
"S = 1/2, L = 2, J = 3/2"
],
"ans": 2,
"solve": "Superscript = 2S + 1 = 2 → S = 1/2. P → L = 1. Subscript J = 3/2.",
"expl": "Letters S, P, D, F mean L = 0, 1, 2, 3.",
"bn": "²P₃/₂ টার্মে S = ½, L = 1, J = 3/2।"
},
{
"id": "AT26",
"topic": "at",
"diff": 1,
"q": "A necessary condition for laser action is",
"opts": [
"thermal equilibrium",
"a continuous spectrum",
"absence of stimulated emission",
"population inversion",
"a single energy level"
],
"ans": 3,
"solve": "Stimulated emission must exceed absorption, which needs more atoms in the upper level.",
"expl": "Three- and four-level schemes make inversion possible.",
"bn": "লেজার কাজ করার জন্য জনসংখ্যা বিপরীতকরণ (population inversion) প্রয়োজন।"
},
{
"id": "AT27",
"topic": "at",
"diff": 1,
"q": "A photon produced by stimulated emission has, compared with the stimulating photon,",
"opts": [
"a random direction",
"the opposite phase",
"the same frequency, phase, direction and polarization",
"lower energy",
"twice the frequency"
],
"ans": 2,
"solve": "Stimulated emission produces an identical (coherent) photon.",
"expl": "This coherence is what makes laser light special.",
"bn": "উদ্দীপিত নিঃসরণে উৎপন্ন ফোটনের কম্পাঙ্ক, দশা, দিক ও সমবর্তন উদ্দীপক ফোটনের মতোই।"
},
{
"id": "AT28",
"topic": "at",
"diff": 3,
"q": "For transitions of fixed dipole matrix element, the Einstein A coefficient (spontaneous emission rate) scales with transition frequency ν as",
"opts": [
"ν³",
"independent of ν",
"1/ν",
"ν",
"ν²"
],
"ans": 0,
"solve": "A = (8πhν³/c³) B, and B is set by the dipole matrix element. So A ∝ ν³|d|².",
"expl": "This is why X-ray lasers are hard: upper levels decay very fast.",
"bn": "স্বতঃস্ফূর্ত নিঃসরণ হার (আইনস্টাইন A সহগ) ν³ এর সমানুপাতিক।"
},
{
"id": "AT29",
"topic": "at",
"diff": 1,
"q": "The Franck-Hertz experiment demonstrated that",
"opts": [
"atoms have discrete energy levels",
"light is a wave",
"the nucleus is small",
"electrons are waves",
"electrons have spin"
],
"ans": 0,
"solve": "Current dips at multiples of 4.9 V in mercury vapor: electrons lose energy only in fixed amounts.",
"expl": "It confirmed Bohr's quantized levels using electron collisions, not light.",
"bn": "ফ্রাঙ্ক-হার্টজ পরীক্ষা প্রমাণ করে পরমাণুর শক্তিস্তর বিচ্ছিন্ন (discrete)।"
},
{
"id": "AT30",
"topic": "at",
"diff": 2,
"q": "Positronium is a bound state of an electron and a positron. Its ground-state binding energy is about",
"opts": [
"3.4 eV",
"6.8 eV",
"13.6 eV",
"27.2 eV",
"54.4 eV"
],
"ans": 1,
"solve": "Reduced mass m_e/2 halves the hydrogen energy: 13.6/2 = 6.8 eV.",
"expl": "Bohr energies scale with reduced mass; radii scale inversely.",
"bn": "পজিট্রোনিয়ামের ভূমি অবস্থার বন্ধন শক্তি 6.8 eV (হ্রাসকৃত ভর m_e/2)।"
},
{
"id": "AT31",
"topic": "at",
"diff": 2,
"q": "In muonic hydrogen (a muon, mass ≈ 207 m_e, bound to a proton), the Bohr radius compared with ordinary hydrogen is smaller by a factor of about",
"opts": [
"2",
"14",
"186",
"207",
"1836"
],
"ans": 2,
"solve": "Reduced mass = 207 × 1836/(207 + 1836) m_e ≈ 186 m_e. Radius ∝ 1/μ.",
"expl": "Use reduced mass, not the muon mass alone.",
"bn": "মিউওনিক হাইড্রোজেনে ব্যাসার্ধ প্রায় 186 গুণ ছোট (হ্রাসকৃত ভর ≈ 186 m_e)।"
},
{
"id": "AT32",
"topic": "at",
"diff": 3,
"q": "The Lamb shift, a small splitting between the 2s₁/₂ and 2p₁/₂ levels of hydrogen, is explained by",
"opts": [
"classical electromagnetism",
"the Dirac equation alone",
"the Stark effect",
"quantum electrodynamics (vacuum fluctuations)",
"nuclear spin"
],
"ans": 3,
"solve": "Dirac theory predicts these levels to be degenerate; QED radiative corrections split them by about 1057 MHz.",
"expl": "A landmark test of QED.",
"bn": "ল্যাম্ব শিফট (2s₁/₂ ও 2p₁/₂ এর বিভাজন) কোয়ান্টাম তড়িৎগতিবিদ্যা দিয়ে ব্যাখ্যা করা হয়।"
},
{
"id": "AT33",
"topic": "at",
"diff": 2,
"q": "The Doppler width of a spectral line from a gas at temperature T varies as",
"opts": [
"T²",
"independent of T",
"T",
"√T",
"1/T"
],
"ans": 3,
"solve": "Line width ∝ typical speed ∝ √(kT/m).",
"expl": "Heavier atoms give narrower Doppler widths.",
"bn": "গ্যাসের বর্ণালী রেখার ডপলার প্রস্থ √T এর সমানুপাতিক।"
},
{
"id": "AT34",
"topic": "at",
"diff": 1,
"q": "The photon emitted when a hydrogen atom goes from n = 3 to n = 1 has energy about",
"opts": [
"1.9 eV",
"10.2 eV",
"12.1 eV",
"13.6 eV",
"15.1 eV"
],
"ans": 2,
"solve": "13.6(1 − 1/9) = 12.1 eV.",
"expl": "ΔE = 13.6(1/n_f² − 1/n_i²) eV.",
"bn": "হাইড্রোজেনে n = 3 থেকে n = 1 এ গেলে নিঃসৃত ফোটনের শক্তি 12.1 eV।"
},
{
"id": "AT35",
"topic": "at",
"diff": 1,
"q": "Hydrogen atoms excited to n = 4 can emit photons of how many different energies as they return to the ground state (by any path)?",
"opts": [
"3",
"4",
"5",
"6",
"10"
],
"ans": 3,
"solve": "Number of pairs among 4 levels: C(4, 2) = 6.",
"expl": "From level n: n(n − 1)/2 possible lines.",
"bn": "n = 4 থেকে ভূমি অবস্থায় ফেরার সময় সম্ভাব্য ভিন্ন রেখা C(4,2) = 6টি।"
},
{
"id": "AT36",
"topic": "at",
"diff": 1,
"q": "In the Bohr model, the radius of the n = 3 orbit of hydrogen is",
"opts": [
"3a₀",
"9a₀",
"6a₀",
"a₀/3",
"a₀/9"
],
"ans": 1,
"solve": "rₙ = n²a₀ = 9a₀.",
"expl": "Energy ∝ 1/n², radius ∝ n².",
"bn": "বোর মডেলে n = 3 কক্ষপথের ব্যাসার্ধ 9a₀।"
},
{
"id": "AT37",
"topic": "at",
"diff": 2,
"q": "In the Bohr model, the speed of the electron in the ground state of hydrogen is about",
"opts": [
"c/10⁶",
"c",
"c/2",
"c/137",
"c/1836"
],
"ans": 3,
"solve": "v₁ = αc ≈ c/137 ≈ 2.2 × 10⁶ m/s.",
"expl": "This small ratio is why relativistic corrections are small (order α²).",
"bn": "বোর মডেলে হাইড্রোজেনের ভূমি অবস্থায় ইলেকট্রনের বেগ αc ≈ c/137।"
},
{
"id": "AT38",
"topic": "at",
"diff": 2,
"q": "The magnitude of the z-component of the electron's spin magnetic moment is approximately",
"opts": [
"μ_N",
"μ_B",
"½ μ_B",
"2μ_B",
"0"
],
"ans": 1,
"solve": "μ_z = g_s m_s μ_B ≈ 2 × ½ × μ_B = μ_B.",
"expl": "The nuclear magneton μ_N is about 1836 times smaller.",
"bn": "ইলেকট্রন স্পিনের চৌম্বক ভ্রামকের z উপাংশ প্রায় এক বোর ম্যাগনেটন।"
},
{
"id": "AT39",
"topic": "at",
"diff": 2,
"q": "The anomalous Zeeman effect differs from the normal Zeeman effect because",
"opts": [
"electron spin contributes, so the Landé g-factor differs from 1",
"only one line appears",
"the field is very strong",
"nuclear spin is involved",
"an electric field is applied"
],
"ans": 0,
"solve": "With S ≠ 0, levels split by g_J m_J μ_B B with different g_J for upper and lower levels, giving more lines.",
"expl": "The name 'anomalous' comes from before spin was known.",
"bn": "অস্বাভাবিক জিম্যান প্রভাবে স্পিনের অবদান থাকে, তাই ল্যান্ডে g-গুণক 1 থেকে ভিন্ন।"
},
{
"id": "AT40",
"topic": "at",
"diff": 3,
"q": "The Paschen-Back effect occurs when",
"opts": [
"an electric field splits levels",
"the magnetic field is so strong that L and S decouple",
"the nucleus recoils",
"the atom is ionized",
"the magnetic field is very weak"
],
"ans": 1,
"solve": "When μ_B B ≫ spin-orbit energy, L and S precess separately about B; levels follow m_ℓ + 2m_s.",
"expl": "Weak field: Zeeman (J good). Strong field: Paschen-Back.",
"bn": "খুব শক্তিশালী চৌম্বক ক্ষেত্রে L ও S বিচ্ছিন্ন হয়ে পাশেন-ব্যাক প্রভাব হয়।"
},
{
"id": "AT41",
"topic": "at",
"diff": 1,
"q": "The splitting of atomic energy levels by an external electric field is called the",
"opts": [
"Stark effect",
"Lamb shift",
"Zeeman effect",
"Auger effect",
"Compton effect"
],
"ans": 0,
"solve": "Stark effect: electric field. Zeeman: magnetic field.",
"expl": "Hydrogen's n = 2 shows a linear Stark effect because 2s and 2p are degenerate.",
"bn": "বাহ্যিক তড়িৎক্ষেত্রে শক্তিস্তরের বিভাজনকে স্টার্ক প্রভাব বলে।"
},
{
"id": "AT42",
"topic": "at",
"diff": 1,
"q": "A typical lifetime of an atomic excited state that decays by an allowed electric dipole transition in the visible range is about",
"opts": [
"10⁻¹⁵ s",
"10⁻⁸ s",
"10⁻³ s",
"1 s",
"10³ s"
],
"ans": 1,
"solve": "Allowed optical transitions: nanoseconds to tens of nanoseconds.",
"expl": "Forbidden transitions can last milliseconds or longer.",
"bn": "দৃশ্যমান পরিসরে অনুমোদিত সংক্রমণের উত্তেজিত অবস্থার আয়ু প্রায় 10⁻⁸ s।"
},
{
"id": "AT43",
"topic": "at",
"diff": 2,
"q": "The ionization energy of the hydrogen-like ion Li²⁺ (Z = 3) from its ground state is about",
"opts": [
"13.6 eV",
"40.8 eV",
"54.4 eV",
"122 eV",
"218 eV"
],
"ans": 3,
"solve": "13.6 × Z² = 13.6 × 9 ≈ 122 eV.",
"expl": "One-electron ions scale exactly as Z².",
"bn": "Li²⁺ (Z = 3) আয়নের আয়নন শক্তি 13.6 × 9 ≈ 122 eV।"
},
{
"id": "AT44",
"topic": "at",
"diff": 1,
"q": "An electron in a 3d orbital has quantum numbers",
"opts": [
"n = 2, ℓ = 2",
"n = 3, ℓ = 2",
"n = 3, ℓ = 1",
"n = 3, ℓ = 3",
"n = 3, ℓ = 0"
],
"ans": 1,
"solve": "d means ℓ = 2, and ℓ ≤ n − 1 = 2 is allowed.",
"expl": "s, p, d, f = 0, 1, 2, 3.",
"bn": "3d কক্ষপথে n = 3 এবং ℓ = 2।"
},
{
"id": "AT45",
"topic": "at",
"diff": 1,
"q": "The Pauli exclusion principle states that",
"opts": [
"spin is ½",
"electrons fill the lowest levels first",
"electrons repel each other",
"no two electrons in an atom can have the same set of four quantum numbers",
"energy is quantized"
],
"ans": 3,
"solve": "Two electrons cannot share n, ℓ, m_ℓ and m_s.",
"expl": "It follows from the antisymmetry of fermion wave functions.",
"bn": "পাউলির বর্জন নীতি: একটি পরমাণুতে দুটি ইলেকট্রনের চারটি কোয়ান্টাম সংখ্যা একই হতে পারে না।"
},
{
"id": "AT46",
"topic": "at",
"diff": 1,
"q": "The total orbital and spin angular momentum of a completely filled subshell is",
"opts": [
"L = 1, S = 0",
"L = 0, S = 0",
"maximum L and S",
"it depends on n",
"L = 0, S = 1/2"
],
"ans": 1,
"solve": "All m_ℓ and m_s values are used in pairs, so everything cancels.",
"expl": "Term symbols only need the electrons in partly filled subshells.",
"bn": "সম্পূর্ণ পূর্ণ উপখোলসের মোট L = 0 এবং S = 0।"
},
{
"id": "AT47",
"topic": "at",
"diff": 1,
"q": "The Hβ line of hydrogen (n = 4 → n = 2) has wavelength about",
"opts": [
"410 nm",
"434 nm",
"486 nm",
"656 nm",
"1282 nm"
],
"ans": 2,
"solve": "E = 13.6(1/4 − 1/16) = 2.55 eV; λ = 1240/2.55 ≈ 486 nm (blue-green).",
"expl": "Balmer lines: 656 (red), 486, 434, 410 nm.",
"bn": "Hβ রেখা (n = 4 → 2) এর তরঙ্গদৈর্ঘ্য প্রায় 486 nm।"
},
{
"id": "AT48",
"topic": "at",
"diff": 1,
"q": "The minimum energy needed to excite a hydrogen atom from its ground state is",
"opts": [
"3.4 eV",
"10.2 eV",
"12.1 eV",
"13.6 eV",
"1.9 eV"
],
"ans": 1,
"solve": "1 → 2: 13.6(1 − 1/4) = 10.2 eV.",
"expl": "Photons with less energy (and not ionizing) pass through ground-state hydrogen.",
"bn": "হাইড্রোজেনকে ভূমি অবস্থা থেকে উত্তেজিত করতে ন্যূনতম 10.2 eV লাগে।"
},
{
"id": "AT49",
"topic": "at",
"diff": 2,
"q": "For a single electron with orbital ℓ &gt; 0, the spin-orbit interaction ∝ L·S. Which j level lies higher (for hydrogen-like atoms, positive coupling constant)?",
"opts": [
"j = ℓ",
"j = ℓ + ½",
"they are degenerate",
"j = 0",
"j = ℓ − ½"
],
"ans": 1,
"solve": "L·S = (ħ²/2)[j(j + 1) − ℓ(ℓ + 1) − ¾] is positive for j = ℓ + ½ and negative for j = ℓ − ½.",
"expl": "Example: sodium D lines, 3p₃/₂ above 3p₁/₂.",
"bn": "স্পিন-কক্ষপথ যুগ্মতায় j = ℓ + ½ স্তরটি উপরে থাকে।"
},
{
"id": "AT50",
"topic": "at",
"diff": 2,
"q": "The sodium D lines (589.0 and 589.6 nm) form a doublet because of",
"opts": [
"fine-structure splitting of the 3p level",
"the Stark effect",
"hyperfine splitting of 3s",
"isotope shift",
"the Zeeman effect"
],
"ans": 0,
"solve": "3p₃/₂ → 3s₁/₂ and 3p₁/₂ → 3s₁/₂ differ by the spin-orbit splitting of 3p.",
"expl": "A classic example of fine structure visible with a simple spectrometer.",
"bn": "সোডিয়ামের D রেখাদ্বয় 3p স্তরের সূক্ষ্ম বিভাজনের কারণে।"
},
{
"id": "AT51",
"topic": "at",
"diff": 3,
"q": "The Auger effect is",
"opts": [
"emission of an electron (instead of an X-ray) when an inner-shell vacancy is filled",
"pair production",
"ionization by photons",
"emission of a photon after an inner-shell vacancy is filled",
"electron capture by a nucleus"
],
"ans": 0,
"solve": "The energy released by filling the vacancy is given to another electron, which is ejected.",
"expl": "Auger emission competes with X-ray fluorescence; it dominates for light elements.",
"bn": "অজে প্রভাব: ভেতরের খোলসের শূন্যস্থান পূর্ণ হলে ফোটনের বদলে একটি ইলেকট্রন নির্গত হয়।"
},
{
"id": "AT52",
"topic": "at",
"diff": 2,
"q": "Which spectroscopic transition between terms is allowed for electric dipole radiation in LS coupling?",
"opts": [
"²D₅/₂ → ²S₁/₂",
"²P₁/₂ → ²S₁/₂",
"³S₁ → ¹P₁",
"¹S₀ → ¹S₀",
"³P₁ → ¹S₀"
],
"ans": 1,
"solve": "Rules: ΔS = 0, ΔL = 0, ±1 (not 0 → 0), ΔJ = 0, ±1 (not 0 → 0), parity change. ²P₁/₂ → ²S₁/₂ satisfies all.",
"expl": "A spin change (ΔS ≠ 0) makes a transition 'intercombination' (weak).",
"bn": "LS যুগ্মতায় অনুমোদিত তড়িৎ দ্বিমেরু সংক্রমণ ²P₁/₂ → ²S₁/₂।"
},
{
"id": "AT53",
"topic": "at",
"diff": 3,
"q": "The hyperfine splitting of the hydrogen ground state is much smaller than the fine-structure splitting mainly because",
"opts": [
"the electron is in an s state",
"the proton's magnetic moment is about 1000 times smaller than the electron's",
"the nucleus is very far away",
"the proton has no spin",
"hyperfine effects are relativistic"
],
"ans": 1,
"solve": "The nuclear magneton is smaller than the Bohr magneton by m_e/m_p ≈ 1/1836.",
"expl": "This is why the 21 cm line has such a low frequency.",
"bn": "হাইপারফাইন বিভাজন ছোট, কারণ প্রোটনের চৌম্বক ভ্রামক ইলেকট্রনের প্রায় 1000 ভাগের এক ভাগ।"
},
{
"id": "SP01",
"topic": "sp",
"diff": 1,
"q": "The nuclear radius is approximately R = r₀A^(1/3). The radius of ²⁷Al is how many times r₀?",
"opts": [
"1",
"3",
"9",
"13.5",
"27"
],
"ans": 1,
"solve": "27^(1/3) = 3.",
"expl": "Nuclear volume ∝ A means nuclear density is nearly the same for all nuclei.",
"bn": "নিউক্লিয়াসের ব্যাসার্ধ R = r₀A^(1/3); ²⁷Al এর জন্য 3r₀।"
},
{
"id": "SP02",
"topic": "sp",
"diff": 1,
"q": "The binding energy per nucleon is largest for nuclei near",
"opts": [
"lead-208",
"uranium-238",
"iron-56",
"hydrogen",
"helium-4"
],
"ans": 2,
"solve": "It peaks near A ≈ 56 to 62 at about 8.8 MeV per nucleon.",
"expl": "Heavy nuclei release energy by fission, light nuclei by fusion, both moving toward iron.",
"bn": "প্রতি নিউক্লিয়নে বন্ধন শক্তি লোহা-56 এর কাছে সর্বোচ্চ।"
},
{
"id": "SP03",
"topic": "sp",
"diff": 1,
"q": "What fraction of a radioactive sample remains after three half-lives?",
"opts": [
"1/3",
"1/6",
"1/8",
"1/9",
"1/16"
],
"ans": 2,
"solve": "(1/2)³ = 1/8.",
"expl": "N = N₀(1/2)^(t/T½).",
"bn": "তিনটি অর্ধায়ুর পর তেজস্ক্রিয় নমুনার 1/8 অংশ থাকে।"
},
{
"id": "SP04",
"topic": "sp",
"diff": 1,
"q": "The decay constant λ of a radioactive isotope is related to its half-life T½ by",
"opts": [
"λ = T½/ln 2",
"λ = 1/T½",
"λ = ln 2/T½",
"λ = 2/T½",
"λ = T½"
],
"ans": 2,
"solve": "N = N₀e^(−λt); N = N₀/2 at t = T½ gives λ = ln 2/T½.",
"expl": "Mean lifetime τ = 1/λ = T½/ln 2 ≈ 1.44 T½.",
"bn": "ক্ষয় ধ্রুবক λ = ln 2/T½।"
},
{
"id": "SP05",
"topic": "sp",
"diff": 1,
"q": "In alpha decay, the atomic number Z and mass number A of the nucleus change by",
"opts": [
"ΔZ = −2, ΔA = −4",
"ΔZ = −4, ΔA = −2",
"ΔZ = −1, ΔA = 0",
"ΔZ = +1, ΔA = 0",
"ΔZ = 0, ΔA = 0"
],
"ans": 0,
"solve": "An alpha particle is ⁴He (2 protons, 2 neutrons).",
"expl": "β⁻: Z + 1; β⁺: Z − 1; γ: no change.",
"bn": "আলফা ক্ষয়ে Z কমে 2, A কমে 4।"
},
{
"id": "SP06",
"topic": "sp",
"diff": 1,
"q": "In β⁻ decay, a neutron in the nucleus turns into",
"opts": [
"a proton, an electron and an electron antineutrino",
"an electron and a photon",
"a proton and a photon",
"a proton, a positron and a neutrino",
"two protons"
],
"ans": 0,
"solve": "n → p + e⁻ + ν̄_e. Z increases by 1, A unchanged.",
"expl": "Lepton number: e⁻ (+1) and ν̄_e (−1) balance.",
"bn": "β⁻ ক্ষয়ে নিউট্রন প্রোটন, ইলেকট্রন ও ইলেকট্রন অ্যান্টিনিউট্রিনোতে পরিণত হয়।"
},
{
"id": "SP07",
"topic": "sp",
"diff": 2,
"q": "The continuous energy spectrum of electrons emitted in beta decay led Pauli to propose",
"opts": [
"the muon",
"the strong force",
"the neutrino",
"the quark",
"the positron"
],
"ans": 2,
"solve": "A two-body decay would give a single electron energy. A third, unseen particle (the neutrino) shares the energy.",
"expl": "Energy, momentum and angular momentum conservation all needed it.",
"bn": "বিটা ক্ষয়ে ইলেকট্রনের অবিচ্ছিন্ন শক্তি বর্ণালী থেকে পাউলি নিউট্রিনোর প্রস্তাব দেন।"
},
{
"id": "SP08",
"topic": "sp",
"diff": 1,
"q": "In gamma decay of an excited nucleus,",
"opts": [
"Z and A stay the same",
"Z decreases by 1",
"a neutron is emitted",
"Z increases by 1",
"A decreases by 4"
],
"ans": 0,
"solve": "Only a photon is emitted as the nucleus drops to a lower energy state.",
"expl": "Gamma rays typically carry keV to MeV energies.",
"bn": "গামা ক্ষয়ে Z ও A অপরিবর্তিত থাকে; শুধু ফোটন নির্গত হয়।"
},
{
"id": "SP09",
"topic": "sp",
"diff": 1,
"q": "The energy released in a single fission of uranium-235 is about",
"opts": [
"2 eV",
"200 eV",
"2 MeV",
"200 MeV",
"2 GeV"
],
"ans": 3,
"solve": "About 200 MeV per fission, mostly as kinetic energy of the fragments.",
"expl": "Chemical reactions release only a few eV per molecule.",
"bn": "ইউরেনিয়াম-235 এর একটি বিভাজনে প্রায় 200 MeV শক্তি মুক্ত হয়।"
},
{
"id": "SP10",
"topic": "sp",
"diff": 1,
"q": "The main source of energy in the core of the Sun is",
"opts": [
"radioactive decay of carbon",
"gravitational contraction",
"chemical burning",
"fission of uranium",
"the fusion of hydrogen into helium"
],
"ans": 4,
"solve": "The proton-proton chain turns 4 protons into ⁴He, releasing about 26.7 MeV.",
"expl": "More massive stars use the CNO cycle.",
"bn": "সূর্যের কেন্দ্রের শক্তির উৎস হাইড্রোজেন থেকে হিলিয়াম সংযোজন (ফিউশন)।"
},
{
"id": "SP11",
"topic": "sp",
"diff": 1,
"q": "One atomic mass unit (1 u) corresponds to a rest energy of about",
"opts": [
"0.511 MeV",
"1 MeV",
"13.6 eV",
"931.5 MeV",
"938 GeV"
],
"ans": 3,
"solve": "1 u × c² ≈ 931.5 MeV.",
"expl": "Proton: 938.3 MeV; neutron: 939.6 MeV; electron: 0.511 MeV.",
"bn": "1 পারমাণবিক ভর একক প্রায় 931.5 MeV শক্তির সমান।"
},
{
"id": "SP12",
"topic": "sp",
"diff": 1,
"q": "The strong nuclear force between nucleons is",
"opts": [
"long-range and weak",
"short-range and nearly the same for protons and neutrons",
"zero inside the nucleus",
"only attractive between protons",
"described by Coulomb's law"
],
"ans": 1,
"solve": "Range about 1 fm; it is nearly charge independent.",
"expl": "It becomes repulsive at very short distances (&lt; 0.5 fm).",
"bn": "নিউক্লিয়নের মধ্যে প্রবল বল স্বল্প-পাল্লার এবং প্রোটন ও নিউট্রনের জন্য প্রায় একই।"
},
{
"id": "SP13",
"topic": "sp",
"diff": 2,
"q": "Which set lists nuclear 'magic numbers'?",
"opts": [
"1, 3, 5, 7",
"2, 8, 20, 28, 50, 82, 126",
"2, 10, 18, 36, 54",
"4, 16, 64",
"6, 12, 24, 48"
],
"ans": 1,
"solve": "Closed nuclear shells occur at these proton or neutron numbers, explained by the shell model with strong spin-orbit coupling.",
"expl": "2, 10, 18, 36, 54 are the atomic (noble gas) numbers, a common trap.",
"bn": "নিউক্লীয় ম্যাজিক সংখ্যা 2, 8, 20, 28, 50, 82, 126।"
},
{
"id": "SP14",
"topic": "sp",
"diff": 1,
"q": "Isotopes of an element have",
"opts": [
"different chemical properties",
"the same number of neutrons",
"the same number of protons but different numbers of neutrons",
"the same mass number",
"different numbers of electrons in neutral atoms"
],
"ans": 2,
"solve": "Same Z (same element), different N.",
"expl": "Isobars: same A. Isotones: same N.",
"bn": "আইসোটোপের প্রোটন সংখ্যা একই কিন্তু নিউট্রন সংখ্যা ভিন্ন।"
},
{
"id": "SP15",
"topic": "sp",
"diff": 1,
"q": "The SI unit of radioactive activity, the becquerel, equals",
"opts": [
"1 decay per second",
"3.7 × 10¹⁰ decays per second",
"1 J/kg",
"1 decay per minute",
"1 C/kg"
],
"ans": 0,
"solve": "1 Bq = 1 decay/s. The curie is 3.7 × 10¹⁰ Bq.",
"expl": "The gray (J/kg) measures absorbed dose.",
"bn": "বেকেরেল = প্রতি সেকেন্ডে একটি ক্ষয়।"
},
{
"id": "SP16",
"topic": "sp",
"diff": 1,
"q": "The quark content of the proton is",
"opts": [
"uuu",
"uds",
"udd",
"uud",
"ud̄"
],
"ans": 3,
"solve": "Charges: 2/3 + 2/3 − 1/3 = +1.",
"expl": "Neutron: udd (charge 0).",
"bn": "প্রোটনের কোয়ার্ক গঠন uud।"
},
{
"id": "SP17",
"topic": "sp",
"diff": 1,
"q": "A neutron is made of",
"opts": [
"udd",
"uu̅",
"ddd",
"uud",
"e⁻ and p"
],
"ans": 0,
"solve": "2/3 − 1/3 − 1/3 = 0.",
"expl": "Free neutrons decay (half-life about 10 min) by d → u + e⁻ + ν̄.",
"bn": "নিউট্রনের কোয়ার্ক গঠন udd।"
},
{
"id": "SP18",
"topic": "sp",
"diff": 2,
"q": "Which of the following processes is forbidden in the Standard Model (lepton flavor conservation)?",
"opts": [
"μ⁻ → e⁻ + ν̄_e + ν_μ",
"e⁺ + e⁻ → γ + γ",
"π⁺ → μ⁺ + ν_μ",
"n → p + e⁻ + ν̄_e",
"μ⁻ → e⁻ + γ"
],
"ans": 4,
"solve": "μ⁻ → e⁻ + γ changes muon number by −1 and electron number by +1 with no neutrinos to balance.",
"expl": "Check charge, baryon number, and each lepton number separately.",
"bn": "μ⁻ → e⁻ + γ নিষিদ্ধ, কারণ লেপ্টন ফ্লেভার সংরক্ষিত হয় না।"
},
{
"id": "SP19",
"topic": "sp",
"diff": 1,
"q": "The weak interaction is mediated by",
"opts": [
"W and Z bosons",
"gravitons",
"pions",
"photons",
"gluons"
],
"ans": 0,
"solve": "W± and Z⁰ are heavy (80 and 91 GeV), which makes the force short-range.",
"expl": "Photon: electromagnetism; gluon: strong.",
"bn": "দুর্বল মিথস্ক্রিয়ার বাহক W ও Z বোসন।"
},
{
"id": "SP20",
"topic": "sp",
"diff": 1,
"q": "The strong interaction between quarks is mediated by",
"opts": [
"leptons",
"gluons",
"Higgs bosons",
"W bosons",
"photons"
],
"ans": 1,
"solve": "Gluons carry color charge, which leads to confinement.",
"expl": "Between nucleons, the residual force is often described by pion exchange.",
"bn": "কোয়ার্কের মধ্যে প্রবল মিথস্ক্রিয়ার বাহক গ্লুয়ন।"
},
{
"id": "SP21",
"topic": "sp",
"diff": 1,
"q": "The electromagnetic force has infinite range because",
"opts": [
"charge is quantized",
"the electron is light",
"it is weak",
"the photon is massless",
"the photon has spin 1"
],
"ans": 3,
"solve": "Range ~ ħ/(mc) of the mediator; m = 0 gives infinite range.",
"expl": "Yukawa used this to estimate the pion mass from nuclear range.",
"bn": "তড়িৎচুম্বকীয় বলের পাল্লা অসীম, কারণ ফোটন ভরহীন।"
},
{
"id": "SP22",
"topic": "sp",
"diff": 1,
"q": "A pion (π) is",
"opts": [
"a gauge boson",
"a meson made of a quark and an antiquark",
"a baryon made of three quarks",
"a lepton",
"a nucleus"
],
"ans": 1,
"solve": "π⁺ = ud̄, for example.",
"expl": "Mesons: quark + antiquark (integer spin). Baryons: three quarks (half-integer spin).",
"bn": "পায়ন একটি মেসন, যা একটি কোয়ার্ক ও একটি অ্যান্টিকোয়ার্কে গঠিত।"
},
{
"id": "SP23",
"topic": "sp",
"diff": 1,
"q": "The baryon number of a single quark is",
"opts": [
"0",
"1/3",
"1/2",
"1",
"3"
],
"ans": 1,
"solve": "Three quarks make a baryon with B = 1.",
"expl": "Antiquarks have −1/3; mesons have B = 0.",
"bn": "একটি কোয়ার্কের ব্যারিয়ন সংখ্যা 1/3।"
},
{
"id": "SP24",
"topic": "sp",
"diff": 1,
"q": "Which of the following particles is a fermion?",
"opts": [
"gluon",
"photon",
"Higgs boson",
"pion",
"neutrino"
],
"ans": 4,
"solve": "Neutrinos have spin ½. The others have integer spin.",
"expl": "All leptons and quarks are fermions.",
"bn": "কোনটি ফার্মিয়ন? নিউট্রিনো (স্পিন ½)।"
},
{
"id": "SP25",
"topic": "sp",
"diff": 1,
"q": "The minimum photon energy needed to create an electron-positron pair (near a heavy nucleus) is about",
"opts": [
"0.511 MeV",
"1.022 MeV",
"13.6 eV",
"938 MeV",
"2.04 MeV"
],
"ans": 1,
"solve": "2m_ec² = 2 × 0.511 = 1.022 MeV; the heavy nucleus absorbs the momentum.",
"expl": "In empty space a single photon cannot make a pair (momentum would not be conserved).",
"bn": "ইলেকট্রন-পজিট্রন জোড়া তৈরিতে ন্যূনতম ফোটন শক্তি 1.022 MeV।"
},
{
"id": "SP26",
"topic": "sp",
"diff": 1,
"q": "An electron and a positron, both nearly at rest, annihilate. The result is usually",
"opts": [
"two photons of 0.511 MeV each, moving in opposite directions",
"a neutrino pair",
"a proton",
"three photons of 1 MeV each",
"one photon of 1.022 MeV"
],
"ans": 0,
"solve": "Momentum conservation requires at least two photons, back to back, each carrying m_ec².",
"expl": "Used in PET scans.",
"bn": "স্থির ইলেকট্রন ও পজিট্রন বিনাশে সাধারণত বিপরীত দিকে 0.511 MeV এর দুটি ফোটন তৈরি হয়।"
},
{
"id": "SP27",
"topic": "sp",
"diff": 2,
"q": "Strangeness is conserved in",
"opts": [
"no interactions",
"gravitational interactions only",
"strong and electromagnetic interactions but not weak",
"weak interactions only",
"all interactions"
],
"ans": 2,
"solve": "Strange particles are produced in pairs by the strong force but decay slowly via the weak force, which changes strangeness.",
"expl": "Long lifetimes (~10⁻¹⁰ s) are a sign of weak decay.",
"bn": "স্ট্রেঞ্জনেস প্রবল ও তড়িৎচুম্বকীয় মিথস্ক্রিয়ায় সংরক্ষিত, দুর্বলে নয়।"
},
{
"id": "SP28",
"topic": "sp",
"diff": 1,
"q": "The spin of the Higgs boson is",
"opts": [
"1",
"½",
"3/2",
"0",
"2"
],
"ans": 3,
"solve": "The Higgs is a scalar (spin 0) boson, discovered in 2012 at about 125 GeV.",
"expl": "The graviton (hypothetical) would have spin 2.",
"bn": "হিগস বোসনের স্পিন 0।"
},
{
"id": "SP29",
"topic": "sp",
"diff": 2,
"q": "The observation of neutrino oscillations implies that",
"opts": [
"at least some neutrinos have nonzero mass",
"neutrinos have charge",
"neutrinos travel faster than light",
"neutrinos are massless",
"lepton number is not conserved in any process"
],
"ans": 0,
"solve": "Oscillation needs different mass eigenstates, so mass differences cannot all be zero.",
"expl": "Oscillation depends on Δm², not the absolute masses.",
"bn": "নিউট্রিনো দোলন প্রমাণ করে অন্তত কিছু নিউট্রিনোর ভর শূন্য নয়।"
},
{
"id": "SP30",
"topic": "sp",
"diff": 1,
"q": "The band gap of silicon at room temperature is about",
"opts": [
"0.01 eV",
"0.1 eV",
"1.1 eV",
"5 eV",
"13.6 eV"
],
"ans": 2,
"solve": "Si: 1.1 eV; Ge: 0.67 eV; diamond (insulator): 5.5 eV.",
"expl": "Semiconductor gaps are around 1 eV, comparable with visible photons.",
"bn": "ঘরের তাপমাত্রায় সিলিকনের ব্যান্ড ফাঁক প্রায় 1.1 eV।"
},
{
"id": "SP31",
"topic": "sp",
"diff": 1,
"q": "Silicon becomes an n-type semiconductor when doped with",
"opts": [
"boron",
"aluminum",
"gallium",
"phosphorus",
"carbon"
],
"ans": 3,
"solve": "Phosphorus (group 15) has 5 valence electrons and donates one.",
"expl": "Group 13 atoms (B, Al, Ga) are acceptors (p-type).",
"bn": "সিলিকনে ফসফরাস মিশালে n-টাইপ অর্ধপরিবাহী হয় (দাতা পরমাণু)।"
},
{
"id": "SP32",
"topic": "sp",
"diff": 1,
"q": "Two defining properties of a superconductor below its critical temperature are",
"opts": [
"zero resistance and attraction of magnetic fields",
"infinite resistance and ferromagnetism",
"a large band gap and no electrons",
"zero resistance and expulsion of magnetic fields (Meissner effect)",
"high resistance and paramagnetism"
],
"ans": 3,
"solve": "Perfect conductivity plus the Meissner effect (B = 0 inside).",
"expl": "The Meissner effect distinguishes a superconductor from a 'perfect conductor'.",
"bn": "অতিপরিবাহীর দুটি বৈশিষ্ট্য: শূন্য রোধ এবং চৌম্বক ক্ষেত্র বহিষ্কার (মাইসনার প্রভাব)।"
},
{
"id": "SP33",
"topic": "sp",
"diff": 2,
"q": "In the BCS theory of conventional superconductivity, current is carried by",
"opts": [
"photons",
"protons",
"holes only",
"single free electrons",
"Cooper pairs of electrons bound through lattice vibrations"
],
"ans": 4,
"solve": "Phonon-mediated attraction binds electrons into Cooper pairs (charge 2e), which condense.",
"expl": "Flux quantization in units h/(2e) confirms the pair charge.",
"bn": "BCS তত্ত্বে প্রবাহ বহন করে কুপার জোড়া, যা জালকের কম্পনের মাধ্যমে বাঁধা।"
},
{
"id": "SP34",
"topic": "sp",
"diff": 1,
"q": "The Fermi energy of conduction electrons in a typical metal is of order",
"opts": [
"10⁻³ eV",
"1 MeV",
"a few eV",
"0.025 eV",
"1 GeV"
],
"ans": 2,
"solve": "E_F is typically 2 to 10 eV (copper ≈ 7 eV), much larger than kT at room temperature.",
"expl": "That is why the electron gas in metals is 'degenerate'.",
"bn": "সাধারণ ধাতুতে ইলেকট্রনের ফার্মি শক্তি কয়েক eV মাত্রার।"
},
{
"id": "SP35",
"topic": "sp",
"diff": 1,
"q": "X-rays of wavelength λ reflect from crystal planes of spacing d. The Bragg condition for constructive interference is",
"opts": [
"2d cos θ = nλ",
"λ sin θ = 2nd",
"2d sin θ = nλ",
"d sin θ = nλ",
"d = nλ"
],
"ans": 2,
"solve": "Path difference between adjacent planes is 2d sin θ, where θ is measured from the planes.",
"expl": "θ is the angle to the planes, not to the normal.",
"bn": "ব্র্যাগের শর্ত: 2d sin θ = nλ।"
},
{
"id": "SP36",
"topic": "sp",
"diff": 1,
"q": "How many atoms belong to one conventional unit cell of a face-centered cubic (FCC) lattice?",
"opts": [
"1",
"2",
"4",
"8",
"14"
],
"ans": 2,
"solve": "8 corners × 1/8 + 6 faces × 1/2 = 1 + 3 = 4.",
"expl": "Simple cubic: 1; BCC: 2; FCC: 4.",
"bn": "ফেস-সেন্টারড কিউবিক একক কোষে 4টি পরমাণু।"
},
{
"id": "SP37",
"topic": "sp",
"diff": 2,
"q": "As temperature increases, the electrical resistivity of a pure metal and of a pure (intrinsic) semiconductor typically",
"opts": [
"increases for the metal, decreases for the semiconductor",
"stay constant",
"both increase",
"both decrease",
"decreases for the metal, increases for the semiconductor"
],
"ans": 0,
"solve": "Metal: more phonon scattering. Semiconductor: many more carriers are excited across the gap.",
"expl": "Carrier number in a semiconductor rises like e^(−E_g/2kT).",
"bn": "তাপমাত্রা বাড়লে ধাতুর রোধ বাড়ে, অর্ধপরিবাহীর রোধ কমে।"
},
{
"id": "SP38",
"topic": "sp",
"diff": 2,
"q": "In the Drude model, the electrical conductivity of a metal is",
"opts": [
"m/(ne²τ)",
"nemτ",
"neτ/m²",
"ne²τ/m",
"e²/(nmτ)"
],
"ans": 3,
"solve": "σ = ne²τ/m, where τ is the mean time between collisions.",
"expl": "More carriers and longer free time give higher conductivity.",
"bn": "ড্রুড মডেলে ধাতুর পরিবাহিতা σ = ne²τ/m।"
},
{
"id": "SP39",
"topic": "sp",
"diff": 1,
"q": "Quantized lattice vibrations in a crystal are called",
"opts": [
"magnons",
"excitons",
"phonons",
"polarons",
"photons"
],
"ans": 2,
"solve": "Phonons carry heat in insulators and scatter electrons in metals.",
"expl": "Magnons: spin waves. Excitons: bound electron-hole pairs.",
"bn": "কেলাস জালকের কোয়ান্টায়িত কম্পনকে ফোনন বলে।"
},
{
"id": "SP40",
"topic": "sp",
"diff": 1,
"q": "Above its Curie temperature, a ferromagnet",
"opts": [
"melts",
"becomes a superconductor",
"becomes more strongly magnetized",
"becomes paramagnetic",
"becomes diamagnetic"
],
"ans": 3,
"solve": "Thermal agitation destroys spontaneous magnetization; the material becomes paramagnetic.",
"expl": "Iron's Curie temperature is about 1043 K.",
"bn": "কুরি তাপমাত্রার উপরে ফেরোচুম্বক প্যারাচুম্বক হয়ে যায়।"
},
{
"id": "SP41",
"topic": "sp",
"diff": 1,
"q": "A galaxy recedes at 7000 km/s. Using Hubble's law with H₀ = 70 km/s/Mpc, its distance is about",
"opts": [
"1 Mpc",
"10 Mpc",
"100 Mpc",
"1000 Mpc",
"490 000 Mpc"
],
"ans": 2,
"solve": "d = v/H₀ = 7000/70 = 100 Mpc.",
"expl": "1/H₀ ≈ 14 billion years gives a rough age of the universe.",
"bn": "হাবলের সূত্র: d = v/H₀ = 7000/70 = 100 Mpc।"
},
{
"id": "SP42",
"topic": "sp",
"diff": 1,
"q": "The temperature of the cosmic microwave background radiation today is about",
"opts": [
"0.027 K",
"2.7 K",
"27 K",
"270 K",
"3000 K"
],
"ans": 1,
"solve": "T ≈ 2.725 K, peaking at about 1 mm (microwaves).",
"expl": "It was about 3000 K when the universe became transparent (z ≈ 1100).",
"bn": "মহাজাগতিক মাইক্রোতরঙ্গ পটভূমি বিকিরণের বর্তমান তাপমাত্রা প্রায় 2.7 K।"
},
{
"id": "SP43",
"topic": "sp",
"diff": 2,
"q": "On the main sequence, a star's lifetime is roughly proportional to M/L, with L ∝ M^3.5. A star 10 times as massive as the Sun lives about",
"opts": [
"1/30 as long",
"1/300 as long",
"10 times longer",
"as long as the Sun",
"1/3000 as long"
],
"ans": 1,
"solve": "t ∝ M/L ∝ M^(−2.5). 10^(−2.5) ≈ 1/316.",
"expl": "Massive stars burn their fuel much faster.",
"bn": "সূর্যের 10 গুণ ভারী তারার মূল ক্রমের আয়ু প্রায় 1/300 গুণ (t ∝ M^(−2.5))।"
},
{
"id": "SP44",
"topic": "sp",
"diff": 2,
"q": "A white dwarf is supported against gravity mainly by",
"opts": [
"electron degeneracy pressure",
"magnetic pressure",
"neutron degeneracy pressure",
"radiation pressure",
"thermal gas pressure"
],
"ans": 0,
"solve": "Pauli exclusion gives electron degeneracy pressure; it can support up to about 1.4 solar masses (Chandrasekhar limit).",
"expl": "Neutron stars are supported by neutron degeneracy (and nuclear forces).",
"bn": "শ্বেত বামন তারা প্রধানত ইলেকট্রন অপজাত (degeneracy) চাপে টিকে থাকে।"
},
{
"id": "SP45",
"topic": "sp",
"diff": 2,
"q": "The Schwarzschild radius of an object with the mass of the Sun is about",
"opts": [
"3 mm",
"3 m",
"3 km",
"3000 km",
"700 000 km"
],
"ans": 2,
"solve": "R_s = 2GM/c² ≈ 2 × 6.7 × 10⁻¹¹ × 2 × 10³⁰ / (9 × 10¹⁶) ≈ 3 × 10³ m.",
"expl": "R_s scales linearly with mass: about 3 km per solar mass.",
"bn": "সূর্যের ভরের বস্তুর শোয়ার্জশিল্ড ব্যাসার্ধ প্রায় 3 km।"
},
{
"id": "SP46",
"topic": "sp",
"diff": 1,
"q": "A spectral line emitted at 500 nm is observed at 600 nm from a distant galaxy. The redshift z is",
"opts": [
"0.1",
"0.2",
"0.83",
"1.2",
"6"
],
"ans": 1,
"solve": "1 + z = λ_obs/λ_emit = 1.2, so z = 0.2.",
"expl": "z = Δλ/λ_emit.",
"bn": "500 nm রেখা 600 nm এ দেখা গেলে লোহিত সরণ z = 0.2।"
},
{
"id": "SP47",
"topic": "sp",
"diff": 2,
"q": "Type Ia supernovae are useful as distance indicators ('standardizable candles') because",
"opts": [
"their brightness never changes",
"they are always very faint",
"they come from exploding white dwarfs of similar mass, so their peak luminosities are similar after correction",
"they emit only radio waves",
"they occur only in our galaxy"
],
"ans": 2,
"solve": "A white dwarf near the Chandrasekhar mass explodes; peak brightness is nearly uniform and can be corrected using light-curve shape.",
"expl": "They revealed the accelerating expansion of the universe in 1998.",
"bn": "Type Ia সুপারনোভা দূরত্ব নির্ণয়ে কাজে লাগে, কারণ প্রায় একই ভরের শ্বেত বামন বিস্ফোরিত হয়, তাই সর্বোচ্চ উজ্জ্বলতা প্রায় একই।"
},
{
"id": "SP48",
"topic": "sp",
"diff": 3,
"q": "The semi-empirical mass formula includes a surface term because",
"opts": [
"neutrons outnumber protons",
"the nucleus is charged",
"nucleons pair up",
"nucleons on the surface have fewer neighbors and are less tightly bound",
"of quantum tunneling"
],
"ans": 3,
"solve": "The volume term overcounts binding; the surface correction ∝ A^(2/3) subtracts it.",
"expl": "Other terms: Coulomb, asymmetry, pairing.",
"bn": "অর্ধ-অভিজ্ঞতামূলক ভর সূত্রে পৃষ্ঠ পদ থাকে, কারণ পৃষ্ঠের নিউক্লিয়নের প্রতিবেশী কম, তাই কম দৃঢ়ভাবে বাঁধা।"
},
{
"id": "SP49",
"topic": "sp",
"diff": 3,
"q": "In a p-n junction diode under forward bias,",
"opts": [
"the band gap disappears",
"no current flows",
"the barrier is lowered and current increases exponentially with voltage",
"the depletion region widens",
"current flows only from n to p"
],
"ans": 2,
"solve": "Forward bias reduces the built-in barrier; I ≈ I₀(e^(eV/kT) − 1).",
"expl": "Reverse bias widens the depletion region and allows only a tiny leakage current.",
"bn": "সম্মুখ বায়াসে p-n সংযোগের বাধা কমে এবং প্রবাহ ভোল্টেজের সাথে সূচকীয়ভাবে বাড়ে।"
},
{
"id": "SP50",
"topic": "sp",
"diff": 3,
"q": "Which conservation law is violated in the decay π⁰ → γ + γ + γ (three photons)? (π⁰ has C = +1, each photon C = −1)",
"opts": [
"Electric charge",
"Baryon number",
"Energy",
"Momentum",
"Charge conjugation (C) parity"
],
"ans": 4,
"solve": "Three photons have C = (−1)³ = −1, but π⁰ has C = +1. Electromagnetic decays conserve C, so π⁰ → 2γ is the observed mode.",
"expl": "Neutral particle decays to photons: count photons to check C.",
"bn": "π⁰ → 3γ ক্ষয়ে চার্জ কনজুগেশন (C) সমতা লঙ্ঘিত হয়; তাই π⁰ দুটি ফোটনে ক্ষয় হয়।"
},
{
"id": "SP51",
"topic": "sp",
"diff": 2,
"q": "The conduction electrons in a metal can be treated as nearly free mainly because",
"opts": [
"they are bosons",
"of screening and the Pauli principle, which limit scattering",
"the lattice is perfectly rigid",
"they do not interact with ions at all",
"they move at the speed of light"
],
"ans": 1,
"solve": "Screening weakens interactions and Pauli blocking prevents most scattering events.",
"expl": "In a perfect periodic lattice, Bloch waves do not scatter at all.",
"bn": "ধাতুর ইলেকট্রন প্রায় মুক্ত, কারণ স্ক্রিনিং ও পাউলি নীতি বিক্ষেপণ কমায়।"
},
{
"id": "OP01",
"topic": "op",
"diff": 1,
"q": "Light passes from air into glass (n = 1.5). Which quantity stays the same?",
"opts": [
"Direction (at oblique incidence)",
"Speed",
"Wavelength",
"Frequency",
"Wave number"
],
"ans": 3,
"solve": "Frequency is fixed by the source. Speed becomes c/n and wavelength λ/n.",
"expl": "Color is set by frequency, so it does not change in glass.",
"bn": "আলো বাতাস থেকে কাচে গেলে কম্পাঙ্ক অপরিবর্তিত থাকে; বেগ ও তরঙ্গদৈর্ঘ্য কমে।"
},
{
"id": "OP02",
"topic": "op",
"diff": 1,
"q": "The critical angle for total internal reflection at a glass-air surface (n_glass = 1.5) is about",
"opts": [
"30°",
"42°",
"48°",
"56°",
"90°"
],
"ans": 1,
"solve": "sin θ_c = 1/1.5 = 0.667, θ_c ≈ 41.8°.",
"expl": "Total internal reflection only happens going from higher n to lower n.",
"bn": "কাচ-বাতাস তলে ক্রান্তি কোণ sin⁻¹(1/1.5) ≈ 42°।"
},
{
"id": "OP03",
"topic": "op",
"diff": 1,
"q": "The speed of light in glass with refractive index 1.5 is",
"opts": [
"1.0 × 10⁸ m/s",
"1.5 × 10⁸ m/s",
"2.0 × 10⁸ m/s",
"3.0 × 10⁸ m/s",
"4.5 × 10⁸ m/s"
],
"ans": 2,
"solve": "v = c/n = 3 × 10⁸/1.5 = 2 × 10⁸ m/s.",
"expl": "n ≥ 1 for ordinary materials, so light is slower in them.",
"bn": "প্রতিসরাঙ্ক 1.5 এর কাচে আলোর বেগ 2 × 10⁸ m/s।"
},
{
"id": "OP04",
"topic": "op",
"diff": 1,
"q": "An object is 30 cm in front of a thin converging lens of focal length 10 cm. The image is located",
"opts": [
"15 cm from the lens, on the opposite side",
"20 cm from the lens, on the opposite side",
"7.5 cm from the lens, same side as the object",
"30 cm from the lens, on the opposite side",
"at infinity"
],
"ans": 0,
"solve": "1/d_i = 1/10 − 1/30 = 2/30, so d_i = 15 cm (positive: real image on the far side).",
"expl": "Use 1/f = 1/d_o + 1/d_i with real-is-positive signs.",
"bn": "f = 10 cm লেন্স থেকে 30 cm দূরে বস্তু রাখলে প্রতিবিম্ব অপর পাশে 15 cm দূরে।"
},
{
"id": "OP05",
"topic": "op",
"diff": 1,
"q": "For the image formed in the previous situation (object 30 cm, image 15 cm, converging lens), the magnification is",
"opts": [
"−2",
"−0.5",
"0.5",
"2",
"3"
],
"ans": 1,
"solve": "m = −d_i/d_o = −15/30 = −0.5: real, inverted, half size.",
"expl": "Negative magnification means an inverted image.",
"bn": "বিবর্ধন m = −d_i/d_o = −0.5; বাস্তব, উল্টো, অর্ধেক আকার।"
},
{
"id": "OP06",
"topic": "op",
"diff": 1,
"q": "An object is placed between a converging lens and its focal point. The image is",
"opts": [
"virtual, inverted and smaller",
"real, inverted and smaller",
"virtual, upright and larger",
"real, inverted and larger",
"not formed"
],
"ans": 2,
"solve": "With d_o &lt; f, d_i is negative: a virtual, upright, magnified image (magnifying glass).",
"expl": "Draw a quick ray diagram to check.",
"bn": "উত্তল লেন্স ও ফোকাসের মাঝে বস্তু রাখলে প্রতিবিম্ব অবাস্তব, সোজা ও বড় হয় (আতশ কাচ)।"
},
{
"id": "OP07",
"topic": "op",
"diff": 1,
"q": "A spherical concave mirror has radius of curvature R. Its focal length is",
"opts": [
"R/2",
"R",
"4R",
"R/4",
"2R"
],
"ans": 0,
"solve": "f = R/2 for spherical mirrors (paraxial rays).",
"expl": "Unlike lenses, mirrors do not depend on the refractive index.",
"bn": "অবতল দর্পণের ফোকাস দূরত্ব f = R/2।"
},
{
"id": "OP08",
"topic": "op",
"diff": 1,
"q": "In Young's double-slit experiment with slit separation d, wavelength λ and screen distance L (L ≫ d), the fringe spacing is",
"opts": [
"2λL/d",
"λ/(dL)",
"λd/L",
"λL/d",
"dL/λ"
],
"ans": 3,
"solve": "Bright fringes at y = mλL/d; spacing λL/d.",
"expl": "Wider slit separation gives narrower fringes.",
"bn": "ইয়ং এর দ্বি-ছিদ্র পরীক্ষায় ঝালরের ব্যবধান λL/d।"
},
{
"id": "OP09",
"topic": "op",
"diff": 1,
"q": "In a double-slit experiment, the slit separation is doubled. The fringe spacing",
"opts": [
"doubles",
"is halved",
"stays the same",
"quadruples",
"becomes zero"
],
"ans": 1,
"solve": "Spacing = λL/d ∝ 1/d.",
"expl": "Inverse relation between slit spacing and fringe spacing.",
"bn": "ছিদ্রের ব্যবধান দ্বিগুণ করলে ঝালরের ব্যবধান অর্ধেক হয়।"
},
{
"id": "OP10",
"topic": "op",
"diff": 1,
"q": "For single-slit diffraction with slit width a, the first minimum occurs at angle θ satisfying",
"opts": [
"a sin θ = λ",
"a = λ sin θ",
"a cos θ = λ",
"a sin θ = 2λ",
"a sin θ = λ/2"
],
"ans": 0,
"solve": "Pair the top half of the slit with the bottom half; they cancel when a sin θ = λ.",
"expl": "Narrower slit → wider central maximum.",
"bn": "একক ছিদ্র অপবর্তনে প্রথম অন্ধকার পট্টি a sin θ = λ শর্তে।"
},
{
"id": "OP11",
"topic": "op",
"diff": 2,
"q": "Light of wavelength 500 nm falls normally on a diffraction grating with 600 lines per mm. The highest order maximum that can be observed is",
"opts": [
"1",
"2",
"3",
"4",
"6"
],
"ans": 2,
"solve": "d = 1/600 mm ≈ 1.67 μm. sin θ = mλ/d ≤ 1 gives m ≤ 3.33, so m = 3.",
"expl": "Maximum order = floor(d/λ).",
"bn": "প্রতি mm এ 600 রেখার গ্রেটিংয়ে 500 nm আলোর সর্বোচ্চ ক্রম 3।"
},
{
"id": "OP12",
"topic": "op",
"diff": 1,
"q": "The Rayleigh criterion for the angular resolution of a circular aperture of diameter D is",
"opts": [
"θ ≈ D/λ",
"θ ≈ 2λ/D",
"θ ≈ 0.61 D/λ",
"θ ≈ 1.22 λ/D",
"θ ≈ λ/D"
],
"ans": 3,
"solve": "The first dark ring of the Airy pattern is at 1.22λ/D.",
"expl": "Bigger telescopes resolve finer detail.",
"bn": "বৃত্তাকার অ্যাপারচারের কৌণিক বিভেদন θ ≈ 1.22λ/D (র‍্যালে শর্ত)।"
},
{
"id": "OP13",
"topic": "op",
"diff": 2,
"q": "A thin soap film (n = 1.33) in air appears bright in reflected light of wavelength λ (in air). The minimum film thickness is",
"opts": [
"λ/4",
"λ/(4 × 1.33)",
"λ/1.33",
"λ/(2 × 1.33)",
"λ/2"
],
"ans": 1,
"solve": "Only the top surface reflection has a half-wave shift. Constructive: 2nt = λ/2, so t = λ/(4n).",
"expl": "Count phase flips: reflection off a higher-index medium flips by π.",
"bn": "বাতাসে সাবান ফিল্ম উজ্জ্বল দেখাতে ন্যূনতম পুরুত্ব λ/(4n)।"
},
{
"id": "OP14",
"topic": "op",
"diff": 2,
"q": "An antireflection coating (index between air and glass) on a lens has minimum thickness",
"opts": [
"λ n_coating/4",
"λ/n_coating",
"λ/(4n_coating)",
"λ/(2n_coating)",
"λ/4"
],
"ans": 2,
"solve": "Both reflections have a π shift, so they cancel when 2nt = λ/2: t = λ/(4n).",
"expl": "Here both reflections flip, unlike a soap film.",
"bn": "প্রতিফলন-রোধী আবরণের ন্যূনতম পুরুত্ব λ/(4n)।"
},
{
"id": "OP15",
"topic": "op",
"diff": 2,
"q": "Light in air reflects from glass with n = √3. The reflected light is completely polarized when the angle of incidence is",
"opts": [
"30°",
"45°",
"60°",
"75°",
"90°"
],
"ans": 2,
"solve": "Brewster: tan θ_B = n = √3, so θ_B = 60°.",
"expl": "At Brewster's angle, the reflected and refracted rays are perpendicular.",
"bn": "n = √3 কাচে ব্রুস্টার কোণ tan⁻¹√3 = 60°; প্রতিফলিত আলো সম্পূর্ণ সমবর্তিত।"
},
{
"id": "OP16",
"topic": "op",
"diff": 1,
"q": "Unpolarized light of intensity I₀ passes through two ideal polarizers whose axes are at 60° to each other. The transmitted intensity is",
"opts": [
"I₀/2",
"I₀/4",
"0",
"3I₀/8",
"I₀/8"
],
"ans": 4,
"solve": "First polarizer: I₀/2. Malus: (I₀/2) cos²60° = (I₀/2)(1/4) = I₀/8.",
"expl": "The first polarizer always halves unpolarized light.",
"bn": "অসমবর্তিত আলো 60° কোণে দুটি পোলারাইজার পেরোলে তীব্রতা I₀/8।"
},
{
"id": "OP17",
"topic": "op",
"diff": 2,
"q": "Unpolarized light passes through three polarizers with axes at 0°, 45° and 90°. The fraction transmitted is",
"opts": [
"0",
"1/8",
"1/4",
"1/2",
"1"
],
"ans": 1,
"solve": "½ × cos²45° × cos²45° = ½ × ½ × ½ = 1/8.",
"expl": "Without the middle one, crossed polarizers transmit nothing.",
"bn": "0°, 45°, 90° তিনটি পোলারাইজার দিয়ে অসমবর্তিত আলোর 1/8 অংশ যায়।"
},
{
"id": "OP18",
"topic": "op",
"diff": 2,
"q": "Linearly polarized light at 45° to the fast axis passes through a quarter-wave plate. It emerges",
"opts": [
"linearly polarized at 90°",
"linearly polarized at 45°",
"with half the intensity",
"circularly polarized",
"unpolarized"
],
"ans": 3,
"solve": "Equal components with a 90° phase difference make circular polarization.",
"expl": "A half-wave plate would instead rotate the linear polarization.",
"bn": "45° এ রৈখিক সমবর্তিত আলো চতুর্থাংশ-তরঙ্গ প্লেট পেরোলে বৃত্তাকার সমবর্তিত হয়।"
},
{
"id": "OP19",
"topic": "op",
"diff": 1,
"q": "When white light passes through a glass prism, violet light is bent more than red light because",
"opts": [
"the prism absorbs red",
"violet light has longer wavelength",
"the refractive index of glass is larger for violet light",
"red light is polarized",
"violet light is faster in glass"
],
"ans": 2,
"solve": "Normal dispersion: n increases as wavelength decreases.",
"expl": "This causes rainbows and chromatic aberration.",
"bn": "প্রিজমে বেগুনি আলো বেশি বাঁকে, কারণ বেগুনির জন্য কাচের প্রতিসরাঙ্ক বেশি।"
},
{
"id": "OP20",
"topic": "op",
"diff": 1,
"q": "The sky is blue mainly because air molecules scatter light with intensity proportional to",
"opts": [
"λ",
"1/λ²",
"1/λ",
"1/λ⁴",
"λ²"
],
"ans": 3,
"solve": "Rayleigh scattering ∝ 1/λ⁴, so short (blue) wavelengths scatter most.",
"expl": "Sunsets look red because blue light is scattered out along the long path.",
"bn": "আকাশ নীল কারণ র‍্যালে বিক্ষেপণ 1/λ⁴ এর সমানুপাতিক।"
},
{
"id": "OP21",
"topic": "op",
"diff": 1,
"q": "The tension in a stretched string is multiplied by 4. The speed of transverse waves on it",
"opts": [
"increases 16 times",
"quadruples",
"doubles",
"is unchanged",
"is halved"
],
"ans": 2,
"solve": "v = √(T/μ) ∝ √T.",
"expl": "Tighter strings carry waves faster, so pitch rises.",
"bn": "তারের টান 4 গুণ করলে তরঙ্গের বেগ 2 গুণ হয় (v = √(T/μ))।"
},
{
"id": "OP22",
"topic": "op",
"diff": 1,
"q": "A string of length L fixed at both ends has wave speed v. Its fundamental frequency is",
"opts": [
"v/(4L)",
"4v/L",
"v/(2L)",
"v/L",
"2v/L"
],
"ans": 2,
"solve": "Fundamental: λ = 2L, f = v/(2L).",
"expl": "All harmonics nv/(2L) are allowed.",
"bn": "দুই প্রান্ত আবদ্ধ তারের মৌলিক কম্পাঙ্ক v/(2L)।"
},
{
"id": "OP23",
"topic": "op",
"diff": 2,
"q": "A pipe of length L is closed at one end and open at the other. Which frequencies can it support (v = speed of sound)?",
"opts": [
"nv/(4L), n = 1, 3, 5, …",
"nv/(2L), n = 1, 3, 5, …",
"nv/(4L), n = 2, 4, 6, …",
"nv/L, n = 1, 2, 3, …",
"nv/(2L), n = 1, 2, 3, …"
],
"ans": 0,
"solve": "Node at the closed end, antinode at the open end: L = nλ/4 with n odd.",
"expl": "Only odd harmonics, and the fundamental is v/(4L).",
"bn": "এক প্রান্ত বন্ধ নলে শুধু বিজোড় হারমোনিক nv/(4L), n = 1, 3, 5, …।"
},
{
"id": "OP24",
"topic": "op",
"diff": 1,
"q": "Two tuning forks of 440 Hz and 444 Hz sound together. The beat frequency is",
"opts": [
"2 Hz",
"4 Hz",
"8 Hz",
"442 Hz",
"884 Hz"
],
"ans": 1,
"solve": "f_beat = |f₁ − f₂| = 4 Hz.",
"expl": "The perceived pitch is the average, 442 Hz.",
"bn": "440 Hz ও 444 Hz একসাথে বাজালে বিট কম্পাঙ্ক 4 Hz।"
},
{
"id": "OP25",
"topic": "op",
"diff": 2,
"q": "A source emitting 500 Hz moves toward a stationary listener at 34 m/s. The speed of sound is 340 m/s. The listener hears about",
"opts": [
"450 Hz",
"500 Hz",
"550 Hz",
"556 Hz",
"600 Hz"
],
"ans": 3,
"solve": "f′ = f v/(v − v_s) = 500 × 340/306 ≈ 556 Hz.",
"expl": "Moving source: change in the denominator. Moving observer: change in the numerator.",
"bn": "500 Hz উৎস 34 m/s বেগে শ্রোতার দিকে এলে শ্রোতা প্রায় 556 Hz শোনে।"
},
{
"id": "OP26",
"topic": "op",
"diff": 1,
"q": "The intensity of a sound increases by a factor of 10. The sound level increases by",
"opts": [
"1 dB",
"3 dB",
"10 dB",
"20 dB",
"100 dB"
],
"ans": 2,
"solve": "β = 10 log₁₀(I/I₀); a factor of 10 adds 10 dB.",
"expl": "Doubling intensity adds about 3 dB.",
"bn": "শব্দের তীব্রতা 10 গুণ হলে শব্দমাত্রা 10 dB বাড়ে।"
},
{
"id": "OP27",
"topic": "op",
"diff": 1,
"q": "For a given wave, the intensity is proportional to the",
"opts": [
"square of the amplitude",
"amplitude",
"period",
"wavelength",
"square root of the amplitude"
],
"ans": 0,
"solve": "Energy ∝ (amplitude)², so I ∝ A².",
"expl": "Doubling amplitude quadruples intensity.",
"bn": "তরঙ্গের তীব্রতা বিস্তারের বর্গের সমানুপাতিক।"
},
{
"id": "OP28",
"topic": "op",
"diff": 1,
"q": "The group velocity of a wave packet with dispersion relation ω(k) is",
"opts": [
"ω/k",
"k/ω",
"dω/dk",
"ω k",
"d²ω/dk²"
],
"ans": 2,
"solve": "v_g = dω/dk, the speed at which energy and information travel.",
"expl": "Phase velocity is ω/k.",
"bn": "তরঙ্গ প্যাকেটের গ্রুপ বেগ dω/dk।"
},
{
"id": "OP29",
"topic": "op",
"diff": 2,
"q": "In a Michelson interferometer with light of wavelength 500 nm, one mirror is moved by 0.25 mm. How many fringes pass the detector?",
"opts": [
"250",
"500",
"1000",
"2000",
"5000"
],
"ans": 2,
"solve": "Path change = 2 × 0.25 mm = 0.5 mm. Fringes = 0.5 × 10⁻³ / (500 × 10⁻⁹) = 1000.",
"expl": "Moving a mirror by d changes the path by 2d.",
"bn": "মাইকেলসন ইন্টারফেরোমিটারে আয়না 0.25 mm সরালে 1000টি ঝালর সরে যায়।"
},
{
"id": "OP30",
"topic": "op",
"diff": 2,
"q": "A light source has a spectral width Δν. Its coherence length is about",
"opts": [
"c Δν",
"λ/Δν",
"c/Δν",
"Δν/c",
"c/(2πΔν²)"
],
"ans": 2,
"solve": "Coherence time ~ 1/Δν, coherence length ~ c/Δν.",
"expl": "Lasers (tiny Δν) have very long coherence lengths.",
"bn": "Δν বর্ণালী প্রস্থের আলোর সমন্বয় দৈর্ঘ্য প্রায় c/Δν।"
},
{
"id": "OP31",
"topic": "op",
"diff": 2,
"q": "Fraunhofer diffraction refers to the pattern observed",
"opts": [
"very close to the aperture",
"only for circular apertures",
"only in reflection",
"in the far field, where incoming and outgoing waves are effectively plane",
"only for X-rays"
],
"ans": 3,
"solve": "Far field (or at the focal plane of a lens): the pattern is the Fourier transform of the aperture.",
"expl": "Near field is Fresnel diffraction.",
"bn": "ফ্রনহোফার অপবর্তন হলো দূরক্ষেত্রের (far field) নকশা।"
},
{
"id": "OP32",
"topic": "op",
"diff": 3,
"q": "The chromatic resolving power of a diffraction grating with N illuminated lines used in order m is",
"opts": [
"m²N",
"N/m",
"mN",
"m/N",
"N"
],
"ans": 2,
"solve": "R = λ/Δλ = mN.",
"expl": "More lines and higher order resolve closer wavelengths.",
"bn": "গ্রেটিংয়ের বর্ণ-বিভেদন ক্ষমতা R = mN।"
},
{
"id": "OP33",
"topic": "op",
"diff": 1,
"q": "The optical path length of a ray traveling a distance L in a medium of refractive index n is",
"opts": [
"n²L",
"L",
"L/n",
"nL",
"L/n²"
],
"ans": 3,
"solve": "OPL = nL; phase difference = 2π(OPL)/λ₀.",
"expl": "Fermat's principle: light takes the path of stationary optical path length.",
"bn": "n প্রতিসরাঙ্কের মাধ্যমে L দূরত্বের আলোকপথ দৈর্ঘ্য nL।"
},
{
"id": "OP34",
"topic": "op",
"diff": 1,
"q": "Optical fibers guide light mainly by",
"opts": [
"scattering",
"polarization",
"total internal reflection",
"diffraction",
"absorption"
],
"ans": 2,
"solve": "The core has a higher index than the cladding, so rays beyond the critical angle stay inside.",
"expl": "Graded-index fibers reduce dispersion between paths.",
"bn": "অপটিক্যাল ফাইবারে আলো পূর্ণ অভ্যন্তরীণ প্রতিফলনে চলে।"
},
{
"id": "OP35",
"topic": "op",
"diff": 2,
"q": "A glass converging lens (n = 1.5) is placed in water (n = 1.33). Its focal length",
"opts": [
"decreases",
"becomes negative",
"increases",
"becomes zero",
"stays the same"
],
"ans": 2,
"solve": "Lensmaker: 1/f ∝ (n_lens/n_medium − 1). This factor drops from 0.5 to about 0.13, so f increases (about 4 times).",
"expl": "If n_medium &gt; n_lens, a converging lens becomes diverging.",
"bn": "কাচের উত্তল লেন্স পানিতে রাখলে ফোকাস দূরত্ব বাড়ে।"
},
{
"id": "OP36",
"topic": "op",
"diff": 2,
"q": "A converging lens (f = 10 cm) and a diverging lens (f = −20 cm) are placed in contact. The focal length of the combination is",
"opts": [
"−20 cm",
"−6.7 cm",
"6.7 cm",
"20 cm",
"30 cm"
],
"ans": 3,
"solve": "1/f = 1/10 − 1/20 = 1/20, f = 20 cm.",
"expl": "Powers (1/f) add for thin lenses in contact.",
"bn": "f = 10 cm ও −20 cm লেন্স একসাথে রাখলে সমন্বিত ফোকাস দূরত্ব 20 cm।"
},
{
"id": "OP37",
"topic": "op",
"diff": 1,
"q": "A telescope has an objective of focal length 100 cm and an eyepiece of focal length 5 cm. Its angular magnification is about",
"opts": [
"5",
"20",
"95",
"105",
"500"
],
"ans": 1,
"solve": "M = f_obj/f_eye = 100/5 = 20.",
"expl": "Tube length ≈ f_obj + f_eye = 105 cm.",
"bn": "দূরবিনের বিবর্ধন f_obj/f_eye = 100/5 = 20।"
},
{
"id": "OP38",
"topic": "op",
"diff": 1,
"q": "Huygens' principle states that",
"opts": [
"the speed of light is constant",
"light is made of particles",
"every point on a wavefront acts as a source of secondary wavelets",
"light travels in straight lines only",
"waves cannot interfere"
],
"ans": 2,
"solve": "The new wavefront is the envelope of the secondary wavelets.",
"expl": "It explains reflection, refraction and diffraction.",
"bn": "হাইগেন্সের নীতি: তরঙ্গমুখের প্রতিটি বিন্দু গৌণ তরঙ্গের উৎস।"
},
{
"id": "OP39",
"topic": "op",
"diff": 3,
"q": "For electromagnetic waves in a plasma with dispersion ω² = ω_p² + c²k², the phase velocity v_p and group velocity v_g satisfy",
"opts": [
"v_p = v_g &lt; c",
"v_p &gt; c, v_g &gt; c",
"v_p &lt; c, v_g &gt; c",
"v_p &gt; c, v_g &lt; c, and v_p v_g = c²",
"v_p = v_g = c"
],
"ans": 3,
"solve": "v_p = ω/k &gt; c; v_g = dω/dk = c²k/ω &lt; c; product = c².",
"expl": "Phase velocity can exceed c; no information travels with it.",
"bn": "প্লাজমায় দশা বেগ c এর বেশি, গ্রুপ বেগ c এর কম, এবং v_p v_g = c²।"
},
{
"id": "OP40",
"topic": "op",
"diff": 1,
"q": "Two waves of equal amplitude A and the same frequency overlap with a phase difference of π. The resulting amplitude is",
"opts": [
"√2 A",
"0",
"2A",
"A/2",
"A"
],
"ans": 1,
"solve": "Completely out of phase: destructive interference, amplitude A − A = 0.",
"expl": "Phase difference 0 gives 2A; π/2 gives √2 A.",
"bn": "সমান বিস্তারের দুটি তরঙ্গের দশা পার্থক্য π হলে লব্ধি বিস্তার শূন্য।"
},
{
"id": "OP41",
"topic": "op",
"diff": 2,
"q": "The general solution of the one-dimensional wave equation ∂²y/∂t² = v² ∂²y/∂x² is",
"opts": [
"f(x − vt) + g(x + vt)",
"f(x)g(t) only",
"f(xvt)",
"A sin(kx)",
"e^(−vt)"
],
"ans": 0,
"solve": "d'Alembert's solution: any shape moving right plus any shape moving left.",
"expl": "Check: f(x − vt) satisfies the equation for any smooth f.",
"bn": "এক-মাত্রিক তরঙ্গ সমীকরণের সাধারণ সমাধান f(x − vt) + g(x + vt)।"
},
{
"id": "OP42",
"topic": "op",
"diff": 2,
"q": "For a sinusoidal wave on a string, the average power carried is proportional to",
"opts": [
"ωA",
"A/ω",
"ωA²",
"ω²A",
"ω²A²"
],
"ans": 4,
"solve": "P = ½μvω²A².",
"expl": "Double the frequency at fixed amplitude: four times the power.",
"bn": "তারের সাইন তরঙ্গে গড় ক্ষমতা ω²A² এর সমানুপাতিক।"
},
{
"id": "OP43",
"topic": "op",
"diff": 1,
"q": "A pulse on a string reflects from a fixed end. The reflected pulse is",
"opts": [
"doubled in amplitude",
"faster",
"absorbed",
"upright",
"inverted"
],
"ans": 4,
"solve": "The wall pulls back, giving a phase change of π.",
"expl": "A free end reflects without inversion.",
"bn": "আবদ্ধ প্রান্ত থেকে তারের স্পন্দ উল্টে প্রতিফলিত হয়।"
},
{
"id": "OP44",
"topic": "op",
"diff": 1,
"q": "Sound waves in air cannot be polarized because they are",
"opts": [
"absorbed by air",
"not waves",
"too long in wavelength",
"too slow",
"longitudinal"
],
"ans": 4,
"solve": "Polarization describes the direction of a transverse oscillation; longitudinal waves have only one direction.",
"expl": "Polarization is evidence that light is transverse.",
"bn": "বাতাসে শব্দ তরঙ্গ সমবর্তিত করা যায় না, কারণ এটি অনুদৈর্ঘ্য তরঙ্গ।"
},
{
"id": "OP45",
"topic": "op",
"diff": 1,
"q": "Two loudspeakers emit the same tone in phase. At a point where the path difference is half a wavelength, there is",
"opts": [
"a beat",
"no change",
"constructive interference",
"destructive interference",
"a doubling of frequency"
],
"ans": 3,
"solve": "Δ = λ/2 means a phase difference of π.",
"expl": "Δ = mλ: constructive; Δ = (m + ½)λ: destructive.",
"bn": "পথ পার্থক্য অর্ধ তরঙ্গদৈর্ঘ্য হলে ধ্বংসাত্মক ব্যতিচার হয়।"
},
{
"id": "OP46",
"topic": "op",
"diff": 1,
"q": "The far-field diffraction pattern of a circular aperture is called",
"opts": [
"a Fresnel zone plate",
"a Moiré pattern",
"an Airy pattern",
"Newton's rings",
"a Lissajous figure"
],
"ans": 2,
"solve": "A bright central Airy disk surrounded by faint rings.",
"expl": "Newton's rings come from thin-film interference.",
"bn": "বৃত্তাকার ছিদ্রের দূরক্ষেত্র অপবর্তন নকশাকে এয়ারি নকশা বলে।"
},
{
"id": "OP47",
"topic": "op",
"diff": 1,
"q": "Light of wavelength 600 nm in vacuum enters water (n = 1.33). Its wavelength in water is about",
"opts": [
"300 nm",
"450 nm",
"600 nm",
"800 nm",
"1200 nm"
],
"ans": 1,
"solve": "λ = λ₀/n = 600/1.33 ≈ 450 nm.",
"expl": "Frequency is unchanged; wavelength shrinks by n.",
"bn": "600 nm আলো পানিতে (n = 1.33) গেলে তরঙ্গদৈর্ঘ্য প্রায় 450 nm।"
},
{
"id": "OP48",
"topic": "op",
"diff": 2,
"q": "A light ray in water (n = 1.33) hits the water-air surface at 30° from the normal. The angle of the refracted ray in air is about",
"opts": [
"22°",
"49°",
"No refraction: total internal reflection",
"42°",
"30°"
],
"ans": 3,
"solve": "sin θ = 1.33 × sin 30° = 0.665, θ ≈ 41.7°.",
"expl": "Check first whether the angle exceeds the critical angle (48.8° for water).",
"bn": "পানিতে 30° কোণে আলো বাতাসে গেলে প্রতিসরণ কোণ প্রায় 42°।"
},
{
"id": "OP49",
"topic": "op",
"diff": 2,
"q": "A Young's double-slit apparatus is submerged in water (n = 1.33). The fringe spacing",
"opts": [
"becomes zero",
"decreases by a factor of 1.33",
"increases by a factor of 1.33",
"is unchanged",
"increases by 1.33²"
],
"ans": 1,
"solve": "The wavelength in water is λ/n, and spacing ∝ λ.",
"expl": "Anything that shortens the wavelength packs fringes closer.",
"bn": "দ্বি-ছিদ্র যন্ত্র পানিতে ডুবালে ঝালরের ব্যবধান 1.33 গুণ কমে।"
},
{
"id": "OP50",
"topic": "op",
"diff": 2,
"q": "A laser cavity is 0.5 m long. The frequency spacing between adjacent longitudinal modes is",
"opts": [
"150 MHz",
"300 MHz",
"600 MHz",
"3 GHz",
"6 × 10¹⁴ Hz"
],
"ans": 1,
"solve": "Δν = c/(2L) = 3 × 10⁸/1 = 300 MHz.",
"expl": "Standing-wave condition: L = mλ/2.",
"bn": "0.5 m লম্বা লেজার গহ্বরে পাশাপাশি মোডের কম্পাঙ্ক ব্যবধান c/(2L) = 300 MHz।"
},
{
"id": "OP51",
"topic": "op",
"diff": 3,
"q": "Light travels from a point in air to a point under water. By Fermat's principle, its path",
"opts": [
"is random",
"minimizes the geometric distance",
"minimizes the travel time, giving Snell's law",
"maximizes the travel time",
"is a straight line"
],
"ans": 2,
"solve": "Minimizing time for different speeds in each medium gives n₁ sin θ₁ = n₂ sin θ₂.",
"expl": "Like a lifeguard running on sand and swimming in water.",
"bn": "ফার্মার নীতি: আলো ন্যূনতম সময়ের পথ নেয়, যা থেকে স্নেলের সূত্র আসে।"
},
{
"id": "OP52",
"topic": "op",
"diff": 3,
"q": "In a Fabry-Perot interferometer, increasing the reflectivity of the mirrors",
"opts": [
"makes the transmission peaks sharper (higher finesse)",
"removes all transmission",
"broadens the transmission peaks",
"shifts the peaks to longer wavelength",
"changes the free spectral range"
],
"ans": 0,
"solve": "Higher reflectivity means more round trips interfere, giving narrower peaks; the peak spacing (c/2L) is unchanged.",
"expl": "Finesse ≈ π√R/(1 − R).",
"bn": "ফ্যাব্রি-পেরো যন্ত্রে আয়নার প্রতিফলনক্ষমতা বাড়ালে সঞ্চালন শিখর আরও সরু হয়।"
},
{
"id": "SR01",
"topic": "sr",
"diff": 1,
"q": "One of the two postulates of special relativity is that",
"opts": [
"time is absolute",
"mass is conserved",
"the ether exists",
"nothing can move",
"the speed of light in vacuum is the same in all inertial frames"
],
"ans": 4,
"solve": "Postulates: (1) the laws of physics are the same in all inertial frames; (2) c is the same for all inertial observers.",
"expl": "Everything else (time dilation, length contraction) follows from these two.",
"bn": "বিশেষ আপেক্ষিকতার একটি স্বীকার্য: সব জড় কাঠামোতে শূন্যস্থানে আলোর বেগ একই।"
},
{
"id": "SR02",
"topic": "sr",
"diff": 1,
"q": "The Lorentz factor γ for a speed of 0.6c is",
"opts": [
"0.8",
"1.25",
"1.5",
"1.67",
"2.5"
],
"ans": 1,
"solve": "γ = 1/√(1 − 0.36) = 1/0.8 = 1.25.",
"expl": "Memorize: 0.6c → 1.25; 0.8c → 5/3; 0.866c → 2.",
"bn": "0.6c বেগে লরেন্টজ গুণক γ = 1.25।"
},
{
"id": "SR03",
"topic": "sr",
"diff": 1,
"q": "The Lorentz factor γ for a speed of 0.8c is",
"opts": [
"0.6",
"1.25",
"1.5",
"5/3",
"2.5"
],
"ans": 3,
"solve": "γ = 1/√(1 − 0.64) = 1/0.6 = 5/3.",
"expl": "3-4-5 triangle: β = 0.8 gives √(1 − β²) = 0.6.",
"bn": "0.8c বেগে লরেন্টজ গুণক γ = 5/3।"
},
{
"id": "SR04",
"topic": "sr",
"diff": 1,
"q": "A clock moving at 0.6c relative to an observer ticks for 10 s of its own (proper) time. The observer measures this interval as",
"opts": [
"6 s",
"8 s",
"10 s",
"12.5 s",
"16.7 s"
],
"ans": 3,
"solve": "Δt = γΔτ = 1.25 × 10 = 12.5 s.",
"expl": "Moving clocks run slow: the observer sees MORE elapsed time.",
"bn": "0.6c বেগে চলমান ঘড়ির 10 s স্থির পর্যবেক্ষকের কাছে 12.5 s।"
},
{
"id": "SR05",
"topic": "sr",
"diff": 1,
"q": "A rod of proper length 1 m moves along its length at 0.6c. Its measured length is",
"opts": [
"0.6 m",
"0.8 m",
"1 m",
"1.25 m",
"1.67 m"
],
"ans": 1,
"solve": "L = L₀/γ = 1/1.25 = 0.8 m.",
"expl": "Proper length is always the longest.",
"bn": "1 m দণ্ড 0.6c বেগে চললে মাপা দৈর্ঘ্য 0.8 m।"
},
{
"id": "SR06",
"topic": "sr",
"diff": 1,
"q": "A cube moves at high speed parallel to one of its edges. Which of its dimensions are contracted?",
"opts": [
"Only the two perpendicular dimensions",
"All three",
"Only the dimension along the motion",
"None",
"It depends on the cube's mass"
],
"ans": 2,
"solve": "Length contraction happens only in the direction of motion.",
"expl": "Perpendicular lengths are unchanged in special relativity.",
"bn": "চলমান ঘনকের শুধু গতির দিকের দৈর্ঘ্য সংকুচিত হয়।"
},
{
"id": "SR07",
"topic": "sr",
"diff": 2,
"q": "Spaceship A moves at 0.5c relative to Earth and fires a probe forward at 0.5c relative to the ship. The probe's speed relative to Earth is",
"opts": [
"1.0c and then slows",
"0.75c",
"0.5c",
"c",
"0.8c"
],
"ans": 4,
"solve": "u = (0.5 + 0.5)c/(1 + 0.25) = 0.8c.",
"expl": "Relativistic addition: u = (u′ + v)/(1 + u′v/c²); never exceeds c.",
"bn": "আপেক্ষিক বেগ যোগ: 0.5c ও 0.5c মিলে পৃথিবী থেকে 0.8c।"
},
{
"id": "SR08",
"topic": "sr",
"diff": 1,
"q": "A spaceship moving at 0.9c toward a star measures the speed of the starlight coming toward it as",
"opts": [
"0.1c",
"c/0.9",
"1.9c",
"c",
"0.9c"
],
"ans": 3,
"solve": "Light always moves at c in every inertial frame.",
"expl": "This is the second postulate; only the frequency (Doppler) changes.",
"bn": "0.9c বেগে চলমান মহাকাশযান আগত আলোর বেগ c-ই মাপে।"
},
{
"id": "SR09",
"topic": "sr",
"diff": 1,
"q": "The rest energy of an electron is about",
"opts": [
"13.6 eV",
"0.511 keV",
"0.511 MeV",
"938 MeV",
"1 GeV"
],
"ans": 2,
"solve": "m_ec² ≈ 0.511 MeV.",
"expl": "Proton: 938 MeV (about 1836 times larger).",
"bn": "ইলেকট্রনের স্থির শক্তি প্রায় 0.511 MeV।"
},
{
"id": "SR10",
"topic": "sr",
"diff": 1,
"q": "A particle of mass m moves at 0.6c. Its kinetic energy is",
"opts": [
"0.18mc²",
"0.25mc²",
"0.6mc²",
"1.25mc²",
"0.36mc²"
],
"ans": 1,
"solve": "K = (γ − 1)mc² = 0.25mc².",
"expl": "The classical ½mv² = 0.18mc² is too small at this speed.",
"bn": "0.6c বেগে কণার গতিশক্তি (γ − 1)mc² = 0.25mc²।"
},
{
"id": "SR11",
"topic": "sr",
"diff": 1,
"q": "A particle has total energy 5 GeV and rest energy 3 GeV. Its momentum is",
"opts": [
"2 GeV/c",
"3 GeV/c",
"4 GeV/c",
"5 GeV/c",
"8 GeV/c"
],
"ans": 2,
"solve": "E² = (pc)² + (mc²)²: pc = √(25 − 9) = 4 GeV.",
"expl": "Another 3-4-5 triangle.",
"bn": "মোট শক্তি 5 GeV ও স্থির শক্তি 3 GeV হলে ভরবেগ 4 GeV/c।"
},
{
"id": "SR12",
"topic": "sr",
"diff": 1,
"q": "The momentum of a photon of energy E is",
"opts": [
"E/c",
"0",
"E/c²",
"Ec",
"√E/c"
],
"ans": 0,
"solve": "For m = 0, E = pc.",
"expl": "Photons have momentum even without mass, so light exerts pressure.",
"bn": "শক্তি E এর ফোটনের ভরবেগ E/c।"
},
{
"id": "SR13",
"topic": "sr",
"diff": 1,
"q": "The momentum of a particle of mass m moving at 0.6c is",
"opts": [
"0.48mc",
"0.6mc",
"0.75mc",
"0.8mc",
"1.25mc"
],
"ans": 2,
"solve": "p = γmv = 1.25 × 0.6mc = 0.75mc.",
"expl": "Check: E = 1.25mc², (pc)² + (mc²)² = 0.5625 + 1 = 1.5625 = 1.25². ✓",
"bn": "0.6c বেগে ভরবেগ γmv = 0.75mc।"
},
{
"id": "SR14",
"topic": "sr",
"diff": 2,
"q": "At what speed is a particle's kinetic energy equal to its rest energy?",
"opts": [
"0.5c",
"0.95c",
"0.707c",
"0.866c",
"c"
],
"ans": 3,
"solve": "K = mc² means γ = 2, so β = √(1 − 1/4) = √3/2 ≈ 0.866.",
"expl": "γ = 2 is a common GRE number.",
"bn": "গতিশক্তি স্থির শক্তির সমান হলে γ = 2, বেগ ≈ 0.866c।"
},
{
"id": "SR15",
"topic": "sr",
"diff": 1,
"q": "Two events are simultaneous in one inertial frame and separated in space along the direction of motion. In a frame moving relative to the first, they are",
"opts": [
"causally connected",
"impossible",
"at the same place",
"generally not simultaneous",
"also simultaneous"
],
"ans": 3,
"solve": "t′ = γ(t − vx/c²): different x gives different t′.",
"expl": "Relativity of simultaneity resolves most 'paradoxes'.",
"bn": "একটি কাঠামোতে যুগপৎ দুটি ঘটনা অন্য কাঠামোতে সাধারণত যুগপৎ নয়।"
},
{
"id": "SR16",
"topic": "sr",
"diff": 2,
"q": "Two events are separated by cΔt = 5 m and Δx = 3 m. The proper time between them, times c, is",
"opts": [
"2 m",
"3 m",
"4 m",
"5 m",
"8 m"
],
"ans": 2,
"solve": "c²Δτ² = c²Δt² − Δx² = 25 − 9 = 16, so cΔτ = 4 m.",
"expl": "The interval is the same in all frames.",
"bn": "দুটি ঘটনার মধ্যে cΔt = 5 m ও Δx = 3 m হলে cΔτ = 4 m।"
},
{
"id": "SR17",
"topic": "sr",
"diff": 2,
"q": "Two events have a spacelike separation (Δx &gt; cΔt). Which is true?",
"opts": [
"There is a frame where they are simultaneous",
"They must happen at the same time in every frame",
"Their order is the same in all frames",
"One can cause the other",
"There is a frame where they happen at the same place"
],
"ans": 0,
"solve": "For spacelike intervals, a frame exists where Δt′ = 0, and the time order can even reverse, so no causal link.",
"expl": "Timelike: frame with Δx′ = 0 exists, order fixed.",
"bn": "স্পেসলাইক বিচ্ছিন্ন দুটি ঘটনার জন্য এমন কাঠামো আছে যেখানে তারা যুগপৎ।"
},
{
"id": "SR18",
"topic": "sr",
"diff": 1,
"q": "The Lorentz transformation for the x coordinate (frame S′ moving at v along x) is",
"opts": [
"x′ = x − vt",
"x′ = (x − vt)/γ",
"x′ = γ(x + vt)",
"x′ = x/γ",
"x′ = γ(x − vt)"
],
"ans": 4,
"solve": "x′ = γ(x − vt), t′ = γ(t − vx/c²).",
"expl": "For v ≪ c it reduces to the Galilean x′ = x − vt.",
"bn": "লরেন্টজ রূপান্তর: x′ = γ(x − vt)।"
},
{
"id": "SR19",
"topic": "sr",
"diff": 1,
"q": "The Lorentz transformation for time is",
"opts": [
"t′ = γ(t − vx/c²)",
"t′ = t",
"t′ = γt",
"t′ = γ(t + vx)",
"t′ = t − vx"
],
"ans": 0,
"solve": "The vx/c² term produces the relativity of simultaneity.",
"expl": "Check units: vx/c² has units of time.",
"bn": "সময়ের লরেন্টজ রূপান্তর t′ = γ(t − vx/c²)।"
},
{
"id": "SR20",
"topic": "sr",
"diff": 2,
"q": "A source moves directly away from an observer at 0.6c and emits light of frequency f (in its own frame). The observed frequency is",
"opts": [
"2f",
"0.8f",
"f/2",
"1.25f",
"f/4"
],
"ans": 2,
"solve": "f′ = f√((1 − β)/(1 + β)) = f√(0.4/1.6) = f/2.",
"expl": "Receding: redshift (lower frequency).",
"bn": "0.6c বেগে দূরে সরে যাওয়া উৎসের আলোর পর্যবেক্ষিত কম্পাঙ্ক f/2।"
},
{
"id": "SR21",
"topic": "sr",
"diff": 1,
"q": "A source approaches an observer at 0.6c, emitting frequency f. The observed frequency is",
"opts": [
"1.6f",
"2f",
"1.25f",
"f/2",
"0.8f"
],
"ans": 1,
"solve": "f′ = f√((1 + β)/(1 − β)) = f√(1.6/0.4) = 2f.",
"expl": "Approaching: blueshift.",
"bn": "0.6c বেগে কাছে আসা উৎসের কম্পাঙ্ক 2f দেখায়।"
},
{
"id": "SR22",
"topic": "sr",
"diff": 1,
"q": "In the 'twin paradox', the twin who travels to a distant star and returns is, on return,",
"opts": [
"no longer alive in any case",
"older or younger depending on direction",
"older than the twin who stayed home",
"younger than the twin who stayed home",
"the same age"
],
"ans": 3,
"solve": "The traveling twin changes inertial frames (accelerates); along that path less proper time passes.",
"expl": "The situation is not symmetric because only one twin turns around.",
"bn": "যমজ প্যারাডক্সে ভ্রমণকারী যমজ ফিরে এসে কম বয়সী থাকে।"
},
{
"id": "SR23",
"topic": "sr",
"diff": 2,
"q": "Two photons, each of energy E, travel in opposite directions. The invariant mass of the two-photon system is",
"opts": [
"0",
"E/c²",
"√2 E/c²",
"2E/c²",
"4E/c²"
],
"ans": 3,
"solve": "Total energy 2E, total momentum 0, so Mc² = 2E.",
"expl": "A system of massless particles can have mass.",
"bn": "বিপরীত দিকে চলা দুটি E শক্তির ফোটনের সম্মিলিত অপরিবর্তনীয় ভর 2E/c²।"
},
{
"id": "SR24",
"topic": "sr",
"diff": 2,
"q": "Two identical particles of mass m, each moving at 0.6c toward each other, collide and stick. The mass of the resulting particle is",
"opts": [
"2m",
"1.6m",
"m",
"3.33m",
"2.5m"
],
"ans": 4,
"solve": "Total momentum 0, total energy 2γmc² = 2.5mc². So M = 2.5m.",
"expl": "Kinetic energy turns into rest mass.",
"bn": "0.6c বেগে মুখোমুখি দুটি m ভরের কণা জোড়া লাগলে নতুন ভর 2.5m।"
},
{
"id": "SR25",
"topic": "sr",
"diff": 2,
"q": "For any particle of mass m, the Minkowski square of its four-momentum, (E/c)² − p², equals",
"opts": [
"m²c²",
"E²",
"γm²c²",
"p²",
"0"
],
"ans": 0,
"solve": "It is invariant: (E/c)² − p² = m²c².",
"expl": "For photons it is 0.",
"bn": "চার-ভরবেগের বর্গ (E/c)² − p² = m²c², সব কাঠামোয় একই।"
},
{
"id": "SR26",
"topic": "sr",
"diff": 2,
"q": "Between two timelike-separated events, the proper time (measured by a clock present at both events, moving inertially)",
"opts": [
"is the shortest time measured by any inertial observer",
"is the longest possible time measured by any inertial observer",
"equals the coordinate time in every frame",
"is zero",
"depends on the clock's mass"
],
"ans": 0,
"solve": "Other inertial frames measure Δt = γΔτ ≥ Δτ.",
"expl": "But among all PATHS between the events, the straight (inertial) worldline has the longest proper time.",
"bn": "দুটি টাইমলাইক ঘটনার মধ্যে প্রকৃত সময় যে কোনো জড় পর্যবেক্ষকের মাপা সময়ের মধ্যে সবচেয়ে ছোট।"
},
{
"id": "SR27",
"topic": "sr",
"diff": 2,
"q": "A particle of mass m has momentum p = mc. Its speed is",
"opts": [
"c/√2",
"c",
"c/2",
"2c",
"0.866c"
],
"ans": 0,
"solve": "γβ = 1 gives β² = 1 − β², β = 1/√2.",
"expl": "Then γ = √2 and E = √2 mc².",
"bn": "ভরবেগ p = mc হলে বেগ c/√2।"
},
{
"id": "SR28",
"topic": "sr",
"diff": 2,
"q": "Two spaceships move in opposite directions, each at 0.6c relative to Earth. The speed of one relative to the other is about",
"opts": [
"1.2c",
"0.75c",
"0.6c",
"c",
"0.88c"
],
"ans": 4,
"solve": "u = (0.6 + 0.6)/(1 + 0.36) c = 1.2/1.36 c ≈ 0.88c.",
"expl": "Never add relativistic speeds directly.",
"bn": "পৃথিবী থেকে বিপরীত দিকে 0.6c বেগে চলা দুটি যানের আপেক্ষিক বেগ ≈ 0.88c।"
},
{
"id": "SR29",
"topic": "sr",
"diff": 2,
"q": "An electron is accelerated from rest through a potential difference of 1 MV. Its Lorentz factor is about",
"opts": [
"1",
"2",
"3",
"4",
"1000"
],
"ans": 2,
"solve": "K = 1 MeV; γ = 1 + K/(mc²) = 1 + 1/0.511 ≈ 2.96.",
"expl": "γ = 1 + K/(mc²) is a quick formula.",
"bn": "1 MV বিভবে ত্বরিত ইলেকট্রনের γ ≈ 1 + 1/0.511 ≈ 3।"
},
{
"id": "SR30",
"topic": "sr",
"diff": 1,
"q": "If 1 gram of matter were completely converted into energy, the energy released would be about",
"opts": [
"9 × 10³ J",
"9 × 10⁸ J",
"9 × 10¹³ J",
"9 × 10¹⁶ J",
"3 × 10⁸ J"
],
"ans": 2,
"solve": "E = mc² = 10⁻³ × 9 × 10¹⁶ = 9 × 10¹³ J.",
"expl": "Convert grams to kilograms first.",
"bn": "1 g ভর সম্পূর্ণ শক্তিতে রূপান্তরিত হলে E = mc² = 9 × 10¹³ J।"
},
{
"id": "SR31",
"topic": "sr",
"diff": 1,
"q": "The rest mass of a photon is",
"opts": [
"0",
"E/c²",
"me",
"infinite",
"h/c"
],
"ans": 0,
"solve": "Photons are massless and always travel at c.",
"expl": "E/c² is the 'relativistic mass' (an outdated idea), not the rest mass.",
"bn": "ফোটনের স্থির ভর শূন্য।"
},
{
"id": "SR32",
"topic": "sr",
"diff": 1,
"q": "On a spacetime (Minkowski) diagram with ct on the vertical axis and x horizontal, the worldline of a light ray is",
"opts": [
"horizontal",
"a parabola",
"vertical",
"at 45°",
"a circle"
],
"ans": 3,
"solve": "x = ±ct gives slopes of ±1.",
"expl": "Massive particles have worldlines steeper than 45°.",
"bn": "মিনকাওস্কি চিত্রে আলোর বিশ্বরেখা 45° কোণে।"
},
{
"id": "SR33",
"topic": "sr",
"diff": 1,
"q": "Which of the following is invariant (the same in all inertial frames)?",
"opts": [
"Total energy of a particle",
"Momentum of a particle",
"Time between two events at different places",
"Length of a moving rod",
"Rest mass of a particle"
],
"ans": 4,
"solve": "Rest mass, the spacetime interval, electric charge and c are invariant.",
"expl": "Energy and momentum change between frames (as a four-vector).",
"bn": "কোনটি সব জড় কাঠামোয় একই? কণার স্থির ভর।"
},
{
"id": "SR34",
"topic": "sr",
"diff": 1,
"q": "A particle's kinetic energy is three times its rest energy. Its Lorentz factor is",
"opts": [
"3",
"√10",
"9",
"4",
"2"
],
"ans": 3,
"solve": "E = K + mc² = 4mc², γ = 4.",
"expl": "γ = E/(mc²).",
"bn": "গতিশক্তি স্থির শক্তির তিন গুণ হলে γ = 4।"
},
{
"id": "SR35",
"topic": "sr",
"diff": 1,
"q": "A particle of mass M at rest decays into two photons. The energy of each photon is",
"opts": [
"Mc²/4",
"2Mc²",
"Mc²/2",
"Mc²",
"√2 Mc²"
],
"ans": 2,
"solve": "Equal and opposite momenta, so equal energies summing to Mc².",
"expl": "Example: π⁰ → γγ, each about 67.5 MeV.",
"bn": "স্থির M ভরের কণা দুটি ফোটনে ক্ষয় হলে প্রতিটির শক্তি Mc²/2।"
},
{
"id": "SR36",
"topic": "sr",
"diff": 1,
"q": "An electron has a total energy of 1.022 MeV. Its speed is about",
"opts": [
"0.5c",
"0.866c",
"0.99c",
"0.707c",
"c"
],
"ans": 1,
"solve": "γ = 1.022/0.511 = 2, so v = 0.866c.",
"expl": "Recognize γ = 2 quickly.",
"bn": "মোট শক্তি 1.022 MeV এর ইলেকট্রনের γ = 2, বেগ ≈ 0.866c।"
},
{
"id": "SR37",
"topic": "sr",
"diff": 1,
"q": "The proper length of an object is",
"opts": [
"frame dependent but always less than 1 m",
"always shorter than measured lengths",
"its length in its own rest frame, the longest measured length",
"zero",
"its length in a frame where it moves at c"
],
"ans": 2,
"solve": "Moving observers measure L₀/γ, shorter.",
"expl": "Proper length: rest frame. Proper time: clock's rest frame.",
"bn": "বস্তুর প্রকৃত দৈর্ঘ্য তার নিজস্ব স্থির কাঠামোর দৈর্ঘ্য, যা সবচেয়ে বড়।"
},
{
"id": "SR38",
"topic": "sr",
"diff": 2,
"q": "For v ≪ c, the Lorentz factor is approximately",
"opts": [
"1 − v²/c²",
"1 + 2v²/c²",
"1 + v²/(2c²)",
"v/c",
"1 + v/c"
],
"ans": 2,
"solve": "Binomial expansion: (1 − β²)^(−1/2) ≈ 1 + β²/2.",
"expl": "This gives K ≈ ½mv², the classical result.",
"bn": "কম বেগে γ ≈ 1 + v²/(2c²)।"
},
{
"id": "SR39",
"topic": "sr",
"diff": 2,
"q": "A spaceship travels to a star 4.5 light-years away (Earth frame) at 0.9c. About how much time passes on the ship's clock during the trip?",
"opts": [
"1.1 years",
"2.2 years",
"4.5 years",
"5 years",
"11.5 years"
],
"ans": 1,
"solve": "Earth time = 4.5/0.9 = 5 years. γ = 1/√(0.19) ≈ 2.29. Ship time ≈ 5/2.29 ≈ 2.2 years.",
"expl": "Or: contracted distance 4.5/2.29 ≈ 1.97 ly at 0.9c gives 2.2 years.",
"bn": "0.9c বেগে 4.5 আলোকবর্ষ দূরের তারায় যেতে যানের ঘড়িতে প্রায় 2.2 বছর লাগে।"
},
{
"id": "SR40",
"topic": "sr",
"diff": 1,
"q": "Many cosmic-ray muons created high in the atmosphere reach the ground even though their half-life is only about 1.5 μs. In Earth's frame this is explained by",
"opts": [
"length contraction of the muons",
"gravitational redshift",
"the muons being massless",
"time dilation of the muons' decay",
"air resistance"
],
"ans": 3,
"solve": "Moving muon clocks run slow, so they live longer in Earth's frame. In the muon's frame, the atmosphere is contracted instead.",
"expl": "Both descriptions agree on the number reaching the ground.",
"bn": "মহাজাগতিক মিউয়ন মাটিতে পৌঁছায়, পৃথিবীর কাঠামোয় সময় প্রসারণের কারণে।"
},
{
"id": "SR41",
"topic": "sr",
"diff": 3,
"q": "A source moves perpendicular to the line of sight (as seen by the observer at the moment of reception) with Lorentz factor γ. The observed frequency is",
"opts": [
"f",
"f/γ",
"γf",
"f(1 + β)",
"f(1 − β)"
],
"ans": 1,
"solve": "Transverse Doppler effect: pure time dilation of the source, f′ = f/γ (a redshift).",
"expl": "This effect has no classical counterpart.",
"bn": "অনুপ্রস্থ ডপলার প্রভাবে পর্যবেক্ষিত কম্পাঙ্ক f/γ (লোহিত সরণ)।"
},
{
"id": "SR42",
"topic": "sr",
"diff": 2,
"q": "In a relativistic collision, which quantity is NOT necessarily conserved?",
"opts": [
"Total momentum",
"Sum of the rest masses of the particles",
"Total energy",
"Electric charge",
"Four-momentum"
],
"ans": 1,
"solve": "Rest mass can change (kinetic energy can become rest mass and vice versa).",
"expl": "Total energy and momentum (the four-momentum) are always conserved.",
"bn": "আপেক্ষিক সংঘর্ষে কণাগুলোর স্থির ভরের যোগফল সংরক্ষিত হওয়া জরুরি নয়।"
},
{
"id": "SR43",
"topic": "sr",
"diff": 1,
"q": "At what speed does γ = 2?",
"opts": [
"0.5c",
"0.707c",
"0.866c",
"0.95c",
"0.99c"
],
"ans": 2,
"solve": "1 − β² = 1/4, β = √3/2 ≈ 0.866.",
"expl": "γ = 2 ↔ 0.866c; γ = 10 ↔ 0.995c.",
"bn": "γ = 2 হয় 0.866c বেগে।"
},
{
"id": "SR44",
"topic": "sr",
"diff": 2,
"q": "At 0.6c, the ratio of a particle's relativistic kinetic energy to the classical value ½mv² is about",
"opts": [
"0.72",
"1.00",
"1.39",
"1.67",
"2.00"
],
"ans": 2,
"solve": "Relativistic: 0.25mc². Classical: 0.5 × 0.36 mc² = 0.18mc². Ratio ≈ 1.39.",
"expl": "The classical formula underestimates the energy at high speed.",
"bn": "0.6c বেগে আপেক্ষিক ও চিরায়ত গতিশক্তির অনুপাত প্রায় 1.39।"
},
{
"id": "SR45",
"topic": "sr",
"diff": 2,
"q": "A frame S′ moves at 0.5c relative to S. An object moves at 0.8c in S′ in the same direction. Its speed in S is about",
"opts": [
"0.93c",
"c",
"1.3c",
"0.89c",
"0.8c"
],
"ans": 0,
"solve": "u = (0.8 + 0.5)/(1 + 0.4) c = 1.3/1.4 c ≈ 0.93c.",
"expl": "The result is always below c if both speeds are below c.",
"bn": "0.5c কাঠামোতে 0.8c বেগের বস্তুর বেগ S এ প্রায় 0.93c।"
},
{
"id": "SR46",
"topic": "sr",
"diff": 2,
"q": "The 'barn and pole' (ladder) paradox is resolved by",
"opts": [
"the relativity of simultaneity",
"the pole breaking",
"time dilation only",
"the pole being massless",
"gravitational effects"
],
"ans": 0,
"solve": "The 'both doors closed at the same time' events are simultaneous in the barn frame but not in the pole frame.",
"expl": "Most relativity paradoxes are about simultaneity.",
"bn": "খামার ও খুঁটি প্যারাডক্সের সমাধান যুগপৎতার আপেক্ষিকতা।"
},
{
"id": "SR47",
"topic": "sr",
"diff": 2,
"q": "The magnitude (Minkowski norm) of the four-velocity of any massive particle is",
"opts": [
"0",
"v",
"γc",
"c",
"γv"
],
"ans": 3,
"solve": "U = γ(c, v); U·U = γ²(c² − v²) = c².",
"expl": "It is constant for every massive particle.",
"bn": "যে কোনো ভরযুক্ত কণার চার-বেগের মান c।"
},
{
"id": "SR48",
"topic": "sr",
"diff": 3,
"q": "In frame S, a particle moves with velocity u perpendicular to the x-axis (along y). Frame S′ moves at v along x. The y-component of the particle's velocity in S′ is",
"opts": [
"u − v",
"u(1 − v²/c²)",
"u/γ",
"u",
"γu"
],
"ans": 2,
"solve": "u′_y = u_y/(γ(1 − u_x v/c²)) = u/γ since u_x = 0.",
"expl": "Transverse velocity changes because time is dilated, even though y is not.",
"bn": "S কাঠামোয় y অক্ষে u বেগের কণার S′ এ y উপাংশ u/γ।"
},
{
"id": "SR49",
"topic": "sr",
"diff": 3,
"q": "A photon of energy E collides with a stationary electron (mass m). The threshold for producing an additional electron-positron pair (γ + e⁻ → e⁻ + e⁻ + e⁺) is E =",
"opts": [
"2mc²",
"3mc²",
"4mc²",
"6mc²",
"8mc²"
],
"ans": 2,
"solve": "Invariant mass: s = (E + mc²)² − E² = m²c⁴ + 2Emc² must equal (3mc²)². So 2Emc² = 8m²c⁴, E = 4mc².",
"expl": "Threshold: all final particles at rest in the center-of-mass frame.",
"bn": "স্থির ইলেকট্রনের সাথে ফোটনের সংঘর্ষে আরেকটি জোড়া তৈরির সীমা-শক্তি 4mc²।"
},
{
"id": "SR50",
"topic": "sr",
"diff": 1,
"q": "Which experiment found no evidence for motion of Earth through a luminiferous ether?",
"opts": [
"Rutherford scattering",
"Davisson-Germer",
"Stern-Gerlach",
"Michelson-Morley",
"Millikan oil drop"
],
"ans": 3,
"solve": "The Michelson-Morley interferometer saw no fringe shift as Earth moved.",
"expl": "This supported the constancy of the speed of light.",
"bn": "মাইকেলসন-মর্লি পরীক্ষা ইথারের মধ্য দিয়ে পৃথিবীর গতির কোনো প্রমাণ পায়নি।"
},
{
"id": "SR51",
"topic": "sr",
"diff": 2,
"q": "A particle with speed 0.8c has momentum 4 MeV/c. Its rest energy is",
"opts": [
"1.8 MeV",
"3 MeV",
"4 MeV",
"5 MeV",
"6.7 MeV"
],
"ans": 1,
"solve": "p = γmv: 4 = (5/3)(0.8)mc → mc = 3 MeV/c, so mc² = 3 MeV.",
"expl": "γβ = 4/3 at 0.8c.",
"bn": "0.8c বেগে ভরবেগ 4 MeV/c হলে স্থির শক্তি 3 MeV।"
},
{
"id": "SR52",
"topic": "sr",
"diff": 3,
"q": "An unstable particle at rest decays into two particles, one of mass m₁ and one massless. In terms of the parent mass M, the energy of the massless particle is",
"opts": [
"(M² − m₁²)c²/(2M)",
"(M² + m₁²)c²/(2M)",
"Mc²/2",
"m₁c²",
"(M − m₁)c²"
],
"ans": 0,
"solve": "Equal momenta p. M c² = E₁ + pc, E₁² = (pc)² + m₁²c⁴. Solve: pc = (M² − m₁²)c²/(2M).",
"expl": "Check: m₁ = 0 gives Mc²/2, as for two photons.",
"bn": "স্থির কণা m₁ ভরের কণা ও একটি ভরহীন কণায় ক্ষয় হলে ভরহীন কণার শক্তি (M² − m₁²)c²/(2M)।"
},
{
"id": "LAB01",
"topic": "lab",
"diff": 1,
"q": "The standard error of the mean of N independent measurements, each with standard deviation σ, is",
"opts": [
"σ√N",
"σ/√N",
"σ/N",
"σ/N²",
"σ"
],
"ans": 1,
"solve": "Averaging N independent values reduces random error by √N.",
"expl": "To halve the error, take four times as many measurements.",
"bn": "N টি স্বাধীন পরিমাপের গড়ের মান ত্রুটি σ/√N।"
},
{
"id": "LAB02",
"topic": "lab",
"diff": 1,
"q": "Two independent quantities have uncertainties 3 and 4 (same units). The uncertainty in their sum is",
"opts": [
"1",
"3.5",
"5",
"7",
"12"
],
"ans": 2,
"solve": "Add in quadrature: √(3² + 4²) = 5.",
"expl": "Independent errors add in quadrature, not linearly.",
"bn": "স্বাধীন রাশির যোগফলের অনিশ্চয়তা √(3² + 4²) = 5।"
},
{
"id": "LAB03",
"topic": "lab",
"diff": 1,
"q": "Two independent quantities x and y have relative uncertainties 3% and 4%. The relative uncertainty in their product xy is",
"opts": [
"1%",
"3.5%",
"5%",
"7%",
"12%"
],
"ans": 2,
"solve": "For products and quotients, relative errors add in quadrature: √(9 + 16) = 5%.",
"expl": "Sums: absolute errors in quadrature. Products: relative errors in quadrature.",
"bn": "গুণফলের আপেক্ষিক অনিশ্চয়তা √(3² + 4²)% = 5%।"
},
{
"id": "LAB04",
"topic": "lab",
"diff": 1,
"q": "A quantity x has a relative uncertainty of 2%. The relative uncertainty in x³ is",
"opts": [
"2%",
"3.5%",
"6%",
"8%",
"0.67%"
],
"ans": 2,
"solve": "For z = xⁿ, δz/z = |n| δx/x = 3 × 2% = 6%.",
"expl": "Not quadrature here: the three factors are the same measurement (fully correlated).",
"bn": "x এর আপেক্ষিক অনিশ্চয়তা 2% হলে x³ এর 6%।"
},
{
"id": "LAB05",
"topic": "lab",
"diff": 1,
"q": "A detector records 100 counts in a fixed time. The fractional statistical uncertainty is about",
"opts": [
"1%",
"3%",
"10%",
"30%",
"100%"
],
"ans": 2,
"solve": "Poisson: σ = √N = 10, so 10/100 = 10%.",
"expl": "Fractional error of a count is 1/√N.",
"bn": "100টি গণনার পরিসংখ্যানগত আপেক্ষিক অনিশ্চয়তা √100/100 = 10%।"
},
{
"id": "LAB06",
"topic": "lab",
"diff": 1,
"q": "How many counts are needed for a counting measurement to have a statistical uncertainty of 1%?",
"opts": [
"100",
"1000",
"10 000",
"100 000",
"1 000 000"
],
"ans": 2,
"solve": "1/√N = 0.01 gives N = 10⁴.",
"expl": "Precision improves slowly: ten times better needs 100 times more counts.",
"bn": "1% অনিশ্চয়তার জন্য 1/√N = 0.01, অর্থাৎ 10,000 গণনা দরকার।"
},
{
"id": "LAB07",
"topic": "lab",
"diff": 2,
"q": "A measurement gives 400 counts with a source present and 100 counts (same time) with the source removed. The net source counts and uncertainty are about",
"opts": [
"300 ± 10",
"300 ± 17",
"300 ± 22",
"300 ± 30",
"300 ± 50"
],
"ans": 2,
"solve": "σ = √(400 + 100) = √500 ≈ 22.",
"expl": "Subtracting background ADDS its variance.",
"bn": "উৎসসহ 400 ও উৎস ছাড়া 100 গণনায় নিট 300 ± √500 ≈ 300 ± 22।"
},
{
"id": "LAB08",
"topic": "lab",
"diff": 1,
"q": "For a normal (Gaussian) distribution, the fraction of measurements within one standard deviation of the mean is about",
"opts": [
"50%",
"68%",
"90%",
"95%",
"99.7%"
],
"ans": 1,
"solve": "±1σ: 68%; ±2σ: 95%; ±3σ: 99.7%.",
"expl": "Learn 68-95-99.7.",
"bn": "গাউসীয় বণ্টনে গড়ের ±1σ এর মধ্যে প্রায় 68% মান থাকে।"
},
{
"id": "LAB09",
"topic": "lab",
"diff": 1,
"q": "For a Gaussian distribution, about what fraction of values lie more than 2σ from the mean?",
"opts": [
"0.3%",
"5%",
"16%",
"32%",
"50%"
],
"ans": 1,
"solve": "95% lie within 2σ, so 5% lie outside (2.5% on each side).",
"expl": "A 2σ discrepancy happens by chance about 1 time in 20.",
"bn": "গাউসীয় বণ্টনে গড় থেকে 2σ এর বেশি দূরে প্রায় 5% মান থাকে।"
},
{
"id": "LAB10",
"topic": "lab",
"diff": 1,
"q": "Which kind of error is NOT reduced by averaging many repeated measurements?",
"opts": [
"Systematic error",
"Random error",
"Reading noise",
"Statistical error",
"Counting error"
],
"ans": 0,
"solve": "A systematic error shifts every measurement the same way, so averaging keeps it.",
"expl": "Reduce systematic errors by calibration or a different method.",
"bn": "অনেকবার পরিমাপ করে গড় নিলেও নিয়মিত (systematic) ত্রুটি কমে না।"
},
{
"id": "LAB11",
"topic": "lab",
"diff": 1,
"q": "A set of measurements is tightly clustered but far from the true value. The measurements are",
"opts": [
"accurate but not precise",
"accurate and precise",
"neither",
"precise but not accurate",
"unbiased"
],
"ans": 3,
"solve": "Precision: small spread. Accuracy: close to the true value.",
"expl": "Tight cluster off-target suggests a systematic error.",
"bn": "পরিমাপগুলো ঘনভাবে জড়ো কিন্তু সত্য মান থেকে দূরে: সূক্ষ্ম (precise) কিন্তু নির্ভুল (accurate) নয়।"
},
{
"id": "LAB12",
"topic": "lab",
"diff": 1,
"q": "The product 2.0 × 3.14159, written with the correct number of significant figures, is",
"opts": [
"6",
"6.3",
"6.28",
"6.283",
"6.28318"
],
"ans": 1,
"solve": "2.0 has two significant figures, so the result has two: 6.3.",
"expl": "Products keep the smallest number of significant figures.",
"bn": "2.0 × 3.14159 এর সঠিক গুরুত্বপূর্ণ অঙ্কসহ উত্তর 6.3।"
},
{
"id": "LAB13",
"topic": "lab",
"diff": 2,
"q": "When combining independent measurements of the same quantity with different uncertainties σᵢ, the best (weighted) mean uses weights proportional to",
"opts": [
"σᵢ²",
"equal weights",
"1/σᵢ²",
"1/σᵢ",
"σᵢ"
],
"ans": 2,
"solve": "w = 1/σ²; the combined uncertainty is 1/√(Σ1/σᵢ²).",
"expl": "More precise measurements count more.",
"bn": "ভিন্ন অনিশ্চয়তার পরিমাপের ভারযুক্ত গড়ে ওজন 1/σᵢ² এর সমানুপাতিক।"
},
{
"id": "LAB14",
"topic": "lab",
"diff": 2,
"q": "A model fitted to data gives a reduced chi-squared (χ²/degrees of freedom) of about 1. This suggests",
"opts": [
"the fit is consistent with the data and the error bars are reasonable",
"the errors are underestimated",
"the errors are overestimated",
"the model is wrong",
"there are too few data points"
],
"ans": 0,
"solve": "χ²_ν ≈ 1: deviations match the stated errors. ≫ 1: poor fit or underestimated errors. ≪ 1: overestimated errors.",
"expl": "χ²_ν much less than 1 is also suspicious.",
"bn": "χ²/স্বাধীনতার মাত্রা ≈ 1 হলে ফিট তথ্যের সাথে সামঞ্জস্যপূর্ণ এবং ত্রুটি যুক্তিসঙ্গত।"
},
{
"id": "LAB15",
"topic": "lab",
"diff": 1,
"q": "The method of least squares fits a model by minimizing",
"opts": [
"the number of data points",
"the largest residual",
"the slope",
"the sum of the residuals",
"the sum of the squared residuals (weighted by 1/σ²)"
],
"ans": 4,
"solve": "χ² = Σ(yᵢ − f(xᵢ))²/σᵢ² is minimized.",
"expl": "For Gaussian errors this is the maximum-likelihood fit.",
"bn": "ন্যূনতম বর্গ পদ্ধতিতে অবশিষ্টের বর্গের যোগফল ন্যূনতম করা হয়।"
},
{
"id": "LAB16",
"topic": "lab",
"diff": 1,
"q": "Data following y = Axⁿ appear as a straight line when plotted as",
"opts": [
"y vs ln x",
"ln y vs x",
"y vs x",
"1/y vs x",
"ln y vs ln x"
],
"ans": 4,
"solve": "ln y = ln A + n ln x; the slope is n.",
"expl": "Log-log plots reveal power laws.",
"bn": "y = Axⁿ সম্পর্কের উপাত্ত ln y বনাম ln x আঁকলে সরলরেখা হয়; ঢাল n।"
},
{
"id": "LAB17",
"topic": "lab",
"diff": 1,
"q": "Data following y = A e^(−bt) appear as a straight line when plotted as",
"opts": [
"ln y vs t",
"y vs ln t",
"√y vs t",
"y vs t",
"ln y vs ln t"
],
"ans": 0,
"solve": "ln y = ln A − bt; slope −b.",
"expl": "Semi-log plots reveal exponentials (decay, charging).",
"bn": "y = A e^(−bt) উপাত্ত ln y বনাম t আঁকলে সরলরেখা; ঢাল −b।"
},
{
"id": "LAB18",
"topic": "lab",
"diff": 1,
"q": "An oscilloscope is mainly used to display",
"opts": [
"current versus frequency only",
"voltage as a function of time",
"resistance versus temperature",
"magnetic field strength",
"mass"
],
"ans": 1,
"solve": "It plots an input voltage against time (or against another voltage in X-Y mode).",
"expl": "Use it to read amplitudes, periods and phase differences.",
"bn": "অসিলোস্কোপ মূলত সময়ের সাথে ভোল্টেজ দেখায়।"
},
{
"id": "LAB19",
"topic": "lab",
"diff": 1,
"q": "An ideal voltmeter and an ideal ammeter should have internal resistances of",
"opts": [
"equal to the circuit resistance",
"infinite and zero",
"zero and infinite",
"both infinite",
"both zero"
],
"ans": 1,
"solve": "A voltmeter (in parallel) must draw no current; an ammeter (in series) must add no resistance.",
"expl": "Non-ideal meters disturb the circuit they measure.",
"bn": "আদর্শ ভোল্টমিটারের রোধ অসীম, আদর্শ অ্যামিটারের রোধ শূন্য।"
},
{
"id": "LAB20",
"topic": "lab",
"diff": 2,
"q": "A Wheatstone bridge with resistors R₁, R₂ in one arm and R₃, R₄ in the other is balanced (no current through the galvanometer) when",
"opts": [
"R₁ − R₂ = R₃ − R₄",
"R₁R₂ = R₃R₄",
"R₁/R₂ = R₃/R₄",
"R₁ = R₄",
"R₁ + R₂ = R₃ + R₄"
],
"ans": 2,
"solve": "Equal voltage division in both arms: R₁/R₂ = R₃/R₄.",
"expl": "Balance measurements do not depend on the battery voltage.",
"bn": "হুইটস্টোন ব্রিজ সাম্যে থাকে যখন R₁/R₂ = R₃/R₄।"
},
{
"id": "LAB21",
"topic": "lab",
"diff": 2,
"q": "A lock-in amplifier is used to",
"opts": [
"store data",
"amplify DC voltages only",
"measure resistance",
"generate high voltage",
"extract a weak signal at a known reference frequency from large noise"
],
"ans": 4,
"solve": "It multiplies the signal by the reference and low-pass filters, rejecting noise at other frequencies.",
"expl": "Typical use: chop a light beam and detect at the chopper frequency.",
"bn": "লক-ইন অ্যামপ্লিফায়ার জানা কম্পাঙ্কের দুর্বল সংকেত প্রচুর শব্দ থেকে আলাদা করে।"
},
{
"id": "LAB22",
"topic": "lab",
"diff": 1,
"q": "Which detector is best suited to counting single photons of visible light?",
"opts": [
"Ammeter",
"Thermocouple",
"Bolometer",
"Photomultiplier tube",
"Geiger counter"
],
"ans": 3,
"solve": "A photocathode releases an electron, and a dynode chain multiplies it about 10⁶ times.",
"expl": "Geiger counters are for ionizing radiation.",
"bn": "দৃশ্যমান আলোর একক ফোটন গণনায় ফটোমাল্টিপ্লায়ার টিউব সবচেয়ে উপযুক্ত।"
},
{
"id": "LAB23",
"topic": "lab",
"diff": 2,
"q": "A Geiger counter with dead time τ records m counts per second. The true count rate n is approximately",
"opts": [
"m/(1 − mτ)",
"m/τ",
"m(1 − mτ)",
"mτ",
"m + τ"
],
"ans": 0,
"solve": "Live fraction = 1 − mτ, so n = m/(1 − mτ).",
"expl": "At high rates the counter misses events; the correction grows.",
"bn": "মৃত সময় τ থাকলে প্রকৃত গণনা হার n ≈ m/(1 − mτ)।"
},
{
"id": "LAB24",
"topic": "lab",
"diff": 1,
"q": "A thermocouple measures temperature by means of",
"opts": [
"a change in capacitance",
"infrared emission",
"a change in resistance",
"the voltage produced at a junction of two different metals (Seebeck effect)",
"thermal expansion"
],
"ans": 3,
"solve": "The Seebeck voltage depends on the temperature difference between two junctions.",
"expl": "Platinum resistance thermometers use resistance instead.",
"bn": "থার্মোকাপল দুটি ভিন্ন ধাতুর সংযোগে উৎপন্ন ভোল্টেজ (সিবেক প্রভাব) দিয়ে তাপমাত্রা মাপে।"
},
{
"id": "LAB25",
"topic": "lab",
"diff": 2,
"q": "To digitize a signal containing frequencies up to 10 kHz without aliasing, the sampling rate must be greater than",
"opts": [
"5 kHz",
"10 kHz",
"20 kHz",
"100 kHz",
"1 MHz"
],
"ans": 2,
"solve": "Nyquist: sample at more than twice the highest frequency.",
"expl": "CD audio samples at 44.1 kHz for 20 kHz hearing.",
"bn": "10 kHz পর্যন্ত সংকেত ডিজিটাল করতে নমুনা হার 20 kHz এর বেশি হতে হবে (নাইকুইস্ট)।"
},
{
"id": "LAB26",
"topic": "lab",
"diff": 1,
"q": "An RC low-pass filter has a cutoff (−3 dB) frequency of",
"opts": [
"√(RC)",
"2πRC",
"1/(RC)",
"1/(2πRC)",
"RC"
],
"ans": 3,
"solve": "f_c = 1/(2πRC) (angular frequency 1/RC).",
"expl": "Watch the 2π between f and ω.",
"bn": "RC নিম্ন-পাস ফিল্টারের কাটঅফ কম্পাঙ্ক 1/(2πRC)।"
},
{
"id": "LAB27",
"topic": "lab",
"diff": 1,
"q": "A capacitor in series with the signal and a resistor to ground form a",
"opts": [
"high-pass filter",
"voltage regulator",
"band-stop filter",
"rectifier",
"low-pass filter"
],
"ans": 0,
"solve": "The capacitor blocks DC and low frequencies; high frequencies pass.",
"expl": "Swap the positions to get a low-pass filter.",
"bn": "সংকেতের সাথে শ্রেণিতে ধারক ও ভূমিতে রোধ মিলে উচ্চ-পাস ফিল্টার হয়।"
},
{
"id": "LAB28",
"topic": "lab",
"diff": 2,
"q": "An ideal inverting op-amp amplifier has input resistor R_in and feedback resistor R_f. Its voltage gain is",
"opts": [
"−R_f/R_in",
"1 + R_f/R_in",
"R_f/R_in",
"−R_in/R_f",
"R_in R_f"
],
"ans": 0,
"solve": "Virtual ground at the inverting input: V_in/R_in = −V_out/R_f.",
"expl": "Non-inverting gain is 1 + R_f/R_in.",
"bn": "আদর্শ বিপরীতকারী অপ-অ্যাম্প বিবর্ধকের লাভ −R_f/R_in।"
},
{
"id": "LAB29",
"topic": "lab",
"diff": 2,
"q": "The Johnson (thermal) noise voltage across a resistor R at temperature T in bandwidth Δf is",
"opts": [
"4kTRΔf",
"√(4kTRΔf)",
"kT/R",
"√(2eIΔf)",
"R Δf"
],
"ans": 1,
"solve": "V_rms = √(4kTRΔf).",
"expl": "Shot noise is √(2eIΔf) for a current.",
"bn": "রোধের তাপীয় (জনসন) শব্দ ভোল্টেজ √(4kTRΔf)।"
},
{
"id": "LAB30",
"topic": "lab",
"diff": 1,
"q": "Averaging N repeated traces of a signal with random noise improves the signal-to-noise ratio by a factor of",
"opts": [
"√N",
"1",
"N",
"ln N",
"N²"
],
"ans": 0,
"solve": "Signal adds as N, random noise as √N, so SNR grows as √N.",
"expl": "100 averages give 10 times better SNR.",
"bn": "N বার গড় করলে সংকেত-শব্দ অনুপাত √N গুণ বাড়ে।"
},
{
"id": "LAB31",
"topic": "lab",
"diff": 1,
"q": "A common detector for measuring gamma-ray energies is",
"opts": [
"a Michelson interferometer",
"a bolometer at room temperature",
"a voltmeter",
"a mercury thermometer",
"a NaI(Tl) scintillator with a photomultiplier"
],
"ans": 4,
"solve": "Gamma rays produce light flashes in the crystal proportional to energy; high-purity germanium gives even better resolution.",
"expl": "Geiger counters count but do not measure energy.",
"bn": "গামা রশ্মির শক্তি মাপতে NaI(Tl) সিন্টিলেটর ও ফটোমাল্টিপ্লায়ার ব্যবহার হয়।"
},
{
"id": "LAB32",
"topic": "lab",
"diff": 2,
"q": "In a bubble chamber placed in a magnetic field, the momentum of a charged particle is determined from",
"opts": [
"its time of flight only",
"the radius of curvature of its track",
"the chamber temperature",
"the track's brightness",
"the number of bubbles"
],
"ans": 1,
"solve": "p = qBr: measure r and B.",
"expl": "The direction of curvature gives the sign of the charge.",
"bn": "চৌম্বক ক্ষেত্রে বাবল চেম্বারে আধানযুক্ত কণার ভরবেগ তার গতিপথের বক্রতার ব্যাসার্ধ থেকে নির্ণয় হয় (p = qBr)।"
},
{
"id": "LAB33",
"topic": "lab",
"diff": 1,
"q": "Two independent measurements x = 5.0 ± 0.3 and y = 2.0 ± 0.4 are subtracted. The uncertainty in x − y is",
"opts": [
"0.1",
"0.35",
"0.5",
"0.7",
"1.2"
],
"ans": 2,
"solve": "√(0.3² + 0.4²) = 0.5.",
"expl": "Uncertainties add in quadrature for differences too, never subtract.",
"bn": "x − y এর অনিশ্চয়তা √(0.3² + 0.4²) = 0.5।"
},
{
"id": "LAB34",
"topic": "lab",
"diff": 2,
"q": "g is found from a pendulum using g = 4π²L/T². If L has negligible error and T has a 1% error, the error in g is about",
"opts": [
"0.5%",
"1%",
"2%",
"4%",
"4π²%"
],
"ans": 2,
"solve": "g ∝ T^(−2), so δg/g = 2δT/T = 2%.",
"expl": "Measure many periods together to reduce δT/T.",
"bn": "g = 4π²L/T² এ T এর 1% ত্রুটি থাকলে g এর ত্রুটি 2%।"
},
{
"id": "LAB35",
"topic": "lab",
"diff": 1,
"q": "Systematic errors in an instrument are best reduced by",
"opts": [
"averaging",
"rounding the results",
"using more significant figures",
"taking more data",
"calibrating against a known standard"
],
"ans": 4,
"solve": "Calibration corrects offsets and scale errors.",
"expl": "Averaging only reduces random error.",
"bn": "যন্ত্রের নিয়মিত ত্রুটি সবচেয়ে ভালোভাবে কমে পরিচিত মানদণ্ডের সাথে ক্রমাঙ্কন (calibration) করে।"
},
{
"id": "LAB36",
"topic": "lab",
"diff": 2,
"q": "The sample standard deviation of N measurements uses a denominator of N − 1 instead of N because",
"opts": [
"measurements are correlated",
"of systematic error",
"N − 1 is easier to compute",
"it makes the result smaller",
"one degree of freedom is used to compute the sample mean"
],
"ans": 4,
"solve": "Deviations are measured from the sample mean, which is fitted to the data; N − 1 gives an unbiased variance estimate.",
"expl": "For large N the difference is negligible.",
"bn": "নমুনা আদর্শ বিচ্যুতিতে N − 1 ব্যবহৃত হয়, কারণ নমুনা গড় বের করতে একটি স্বাধীনতার মাত্রা খরচ হয়।"
},
{
"id": "LAB37",
"topic": "lab",
"diff": 1,
"q": "A student measures g = 9.7 ± 0.2 m/s². Compared with the accepted 9.81 m/s², the result is",
"opts": [
"consistent only if the error is zero",
"exactly correct",
"wrong by 10%",
"inconsistent at more than 3σ",
"consistent, differing by about 0.55σ"
],
"ans": 4,
"solve": "(9.81 − 9.7)/0.2 = 0.55σ, well within the error.",
"expl": "Express disagreements in units of the uncertainty.",
"bn": "g = 9.7 ± 0.2 মাপ গৃহীত 9.81 এর সাথে সামঞ্জস্যপূর্ণ, পার্থক্য মাত্র 0.55σ।"
},
{
"id": "LAB38",
"topic": "lab",
"diff": 1,
"q": "A ruler is marked in millimeters. A reasonable reading uncertainty for a single length measurement is about",
"opts": [
"0.01 mm",
"0.05 mm",
"0.5 mm",
"5 mm",
"1 cm"
],
"ans": 2,
"solve": "About half the smallest division.",
"expl": "A vernier caliper improves this to about 0.02 to 0.1 mm.",
"bn": "মিলিমিটার দাগের স্কেলে পাঠের অনিশ্চয়তা প্রায় অর্ধেক দাগ, 0.5 mm।"
},
{
"id": "LAB39",
"topic": "lab",
"diff": 1,
"q": "By dimensional analysis, the period of a simple pendulum (length L, mass m, gravity g) must be proportional to",
"opts": [
"mL/g",
"√(L/g)",
"√(mL/g)",
"√(Lg)",
"√(g/L)"
],
"ans": 1,
"solve": "Only √(L/g) has units of time; m cannot appear because no other quantity contains kg.",
"expl": "Dimensional analysis quickly eliminates wrong answers.",
"bn": "মাত্রা বিশ্লেষণে সরল দোলকের দোলনকাল √(L/g) এর সমানুপাতিক।"
},
{
"id": "LAB40",
"topic": "lab",
"diff": 2,
"q": "To determine the slope of a straight-line relationship most precisely with a fixed number of points, the x-values should be",
"opts": [
"all equal",
"only negative",
"chosen randomly in a tiny range",
"all clustered near the middle",
"spread as widely as possible over the range"
],
"ans": 4,
"solve": "Slope uncertainty ∝ 1/√(Σ(xᵢ − x̄)²), so a wide spread reduces it.",
"expl": "A lever arm: wider spread pins the slope down better.",
"bn": "সরলরেখার ঢাল নিখুঁতভাবে পেতে x মানগুলো যতটা সম্ভব বিস্তৃত রাখতে হবে।"
},
{
"id": "LAB41",
"topic": "lab",
"diff": 2,
"q": "For a Poisson process with mean μ counts per interval, the probability of observing zero counts in an interval is",
"opts": [
"1/μ",
"1 − μ",
"0",
"μ",
"e^(−μ)"
],
"ans": 4,
"solve": "P(k) = μᵏe^(−μ)/k!; P(0) = e^(−μ).",
"expl": "For μ = 1, P(0) ≈ 37%.",
"bn": "গড় μ এর পয়সন প্রক্রিয়ায় শূন্য গণনার সম্ভাবনা e^(−μ)।"
},
{
"id": "LAB42",
"topic": "lab",
"diff": 2,
"q": "Requiring signals in two detectors within a short time window (coincidence counting) mainly serves to",
"opts": [
"increase the count rate",
"measure resistance",
"calibrate the clock",
"increase the dead time",
"reject random background events"
],
"ans": 4,
"solve": "Real events (for example, a particle crossing both) produce near-simultaneous signals; random noise rarely does.",
"expl": "Accidental coincidence rate ≈ 2τR₁R₂.",
"bn": "কাকতালীয় গণনা (coincidence) এলোমেলো পটভূমির ঘটনা বাদ দিতে ব্যবহৃত হয়।"
},
{
"id": "LAB43",
"topic": "lab",
"diff": 1,
"q": "A noise signal at exactly 60 Hz (or 50 Hz in some countries) in a sensitive measurement most likely comes from",
"opts": [
"cosmic rays",
"power-line pickup or ground loops",
"thermal noise",
"shot noise",
"quantum fluctuations"
],
"ans": 1,
"solve": "Mains frequency interference couples in through ground loops and nearby wiring.",
"expl": "Fix with shielding, twisted pairs, single-point grounding.",
"bn": "সংবেদনশীল পরিমাপে ঠিক 50/60 Hz শব্দ সাধারণত বিদ্যুৎ লাইন থেকে বা গ্রাউন্ড লুপ থেকে আসে।"
},
{
"id": "LAB44",
"topic": "lab",
"diff": 2,
"q": "A fast pulse travels down a 50 Ω coaxial cable terminated with a 50 Ω resistor. The reflected pulse is",
"opts": [
"equal in size and inverted",
"zero",
"twice as large",
"half as large and inverted",
"equal in size and upright"
],
"ans": 1,
"solve": "Reflection coefficient Γ = (Z_L − Z₀)/(Z_L + Z₀) = 0 for a matched load.",
"expl": "Open end: Γ = +1. Short: Γ = −1.",
"bn": "50 Ω কেবল 50 Ω রোধে শেষ হলে প্রতিফলিত স্পন্দ শূন্য (ইম্পিডেন্স মিল)।"
},
{
"id": "LAB45",
"topic": "lab",
"diff": 1,
"q": "In a Poisson-distributed count measurement, the variance equals",
"opts": [
"one",
"the mean",
"the square root of the mean",
"the square of the mean",
"zero"
],
"ans": 1,
"solve": "For a Poisson distribution, σ² = μ.",
"expl": "That is why σ = √N for counts.",
"bn": "পয়সন বণ্টনে ভেদাঙ্ক (variance) গড়ের সমান।"
},
{
"id": "LAB46",
"topic": "lab",
"diff": 2,
"q": "A digital voltmeter reads 1.234 V on its 2 V range. The display resolution limits the precision to about",
"opts": [
"±0.001 V",
"±0.000001 V",
"±0.1 V",
"±0.01 V",
"±1 V"
],
"ans": 0,
"solve": "The last digit is in millivolts, so resolution is about ±1 mV (the accuracy specification may be worse).",
"expl": "Resolution (smallest step) is not the same as accuracy.",
"bn": "2 V পরিসরে 1.234 V পাঠে ডিসপ্লের সূক্ষ্মতা প্রায় ±0.001 V।"
},
{
"id": "LAB47",
"topic": "lab",
"diff": 2,
"q": "A measured quantity f = x/y with x = 10.0 ± 0.1 and y = 5.0 ± 0.2. The uncertainty in f is about",
"opts": [
"0.02",
"0.04",
"0.08",
"0.12",
"0.3"
],
"ans": 2,
"solve": "Relative errors 1% and 4%: total √(1 + 16)% ≈ 4.1%. f = 2.0, so δf ≈ 0.08.",
"expl": "The larger relative error dominates.",
"bn": "f = x/y এর অনিশ্চয়তা: আপেক্ষিক ত্রুটি ≈ 4.1%, তাই δf ≈ 0.08।"
},
{
"id": "LAB48",
"topic": "lab",
"diff": 3,
"q": "In a radioactive decay experiment, counts per minute are recorded over time. The best way to extract the half-life is to",
"opts": [
"fit a straight line to ln(counts) versus time, accounting for background",
"assume the half-life equals the measurement time",
"use only the first measurement",
"take the arithmetic mean of all counts",
"plot counts versus ln(time)"
],
"ans": 0,
"solve": "After subtracting background, ln(N) = ln(N₀) − λt; T½ = ln 2/λ.",
"expl": "Weight each point by its Poisson uncertainty for the best fit.",
"bn": "অর্ধায়ু বের করার সেরা উপায়: পটভূমি বাদ দিয়ে ln(গণনা) বনাম সময়ের সরলরেখা ফিট করা।"
},
{
"id": "LAB49",
"topic": "lab",
"diff": 2,
"q": "A bolometer detects radiation by measuring",
"opts": [
"interference fringes",
"ionization of a gas",
"the Hall voltage",
"the temperature rise of an absorber (through its resistance)",
"the photoelectric current"
],
"ans": 3,
"solve": "Absorbed power heats a sensitive element whose resistance changes.",
"expl": "Bolometers work over very broad wavelength ranges (including far-infrared and mm, as in CMB experiments).",
"bn": "বোলোমিটার শোষকের তাপমাত্রা বৃদ্ধি (রোধ পরিবর্তনের মাধ্যমে) মেপে বিকিরণ শনাক্ত করে।"
},
{
"id": "LAB50",
"topic": "lab",
"diff": 3,
"q": "An experiment measures a rate R from N counts in time t. Doubling the counting time, everything else equal, reduces the fractional uncertainty of R by a factor of",
"opts": [
"1",
"√2",
"2",
"4",
"2√2"
],
"ans": 1,
"solve": "N doubles, so 1/√N falls by √2.",
"expl": "Time to reach a target precision grows as 1/(precision)².",
"bn": "গণনার সময় দ্বিগুণ করলে হারের আপেক্ষিক অনিশ্চয়তা √2 গুণ কমে।"
},
{
"id": "LAB51",
"topic": "lab",
"diff": 1,
"q": "Which instrument would you use to measure a very small current of a few picoamperes?",
"opts": [
"An electrometer (or picoammeter)",
"A Wheatstone bridge",
"A thermocouple",
"A standard analog ammeter",
"An oscilloscope without amplifier"
],
"ans": 0,
"solve": "Electrometers have extremely high input impedance and low leakage.",
"expl": "Use guarded, well-shielded cables at such low currents.",
"bn": "কয়েক পিকোঅ্যাম্পিয়ার প্রবাহ মাপতে ইলেকট্রোমিটার (পিকোঅ্যামিটার) ব্যবহার করতে হয়।"
}
],
"built": "2026-11-26"
};
