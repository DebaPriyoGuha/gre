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
"id": "CM53",
"topic": "cm",
"diff": 2,
"q": "A particle moves along the x-axis with position x(t) = t³ − 6t² + 9t, where x is in meters and t in seconds. What total distance does it travel between t = 0 and t = 4 s?",
"opts": [
"0 m",
"4 m",
"8 m",
"12 m",
"16 m"
],
"ans": 3,
"solve": "v = 3t² − 12t + 9 = 3(t − 1)(t − 3), so the particle turns around at t = 1 s and t = 3 s. x(0) = 0, x(1) = 4 m, x(3) = 0, x(4) = 4 m. Distance = 4 + 4 + 4 = 12 m.",
"expl": "Distance is not displacement. Find where v = 0, then add the lengths of each leg.",
"bn": "x(t) = t³ − 6t² + 9t হলে কণাটি t = 1 s ও t = 3 s এ দিক বদলায়। 0 থেকে 4 s এ মোট অতিক্রান্ত দূরত্ব 4 + 4 + 4 = 12 m (সরণ মাত্র 4 m)।"
},
{
"id": "CM54",
"topic": "cm",
"diff": 3,
"q": "A ball thrown straight up passes a point at height h above the launch point at two times, t₁ on the way up and t₂ on the way down. The free-fall acceleration g is",
"opts": [
"2h/(t₁t₂)",
"h/(t₁t₂)",
"8h/(t₁ + t₂)²",
"4h/(t₁t₂)",
"2h/(t₁ + t₂)²"
],
"ans": 0,
"solve": "h = v₀t − ½gt² gives ½gt² − v₀t + h = 0. The two roots satisfy t₁t₂ = h/(½g) = 2h/g. So g = 2h/(t₁t₂).",
"expl": "Use the product of the roots of the quadratic. The sum of the roots gives v₀ = g(t₁ + t₂)/2.",
"bn": "উপরে ছোড়া বল h উচ্চতা দিয়ে t₁ ও t₂ সময়ে যায়। দ্বিঘাত সমীকরণের মূলদ্বয়ের গুণফল t₁t₂ = 2h/g, তাই g = 2h/(t₁t₂)।"
},
{
"id": "CM55",
"topic": "cm",
"diff": 2,
"q": "A projectile is launched with speed v at 60° above the horizontal. At the top of its path, the radius of curvature of the trajectory is",
"opts": [
"v²/(2g)",
"v²/g",
"v²/(4g)",
"√3 v²/(2g)",
"3v²/(4g)"
],
"ans": 2,
"solve": "At the top the velocity is horizontal with magnitude v cos 60° = v/2, and the acceleration g is perpendicular to it. So g = (v/2)²/ρ and ρ = v²/(4g).",
"expl": "Radius of curvature ρ = v²/a⊥. At the top, all of g is perpendicular to the velocity.",
"bn": "60° কোণে v বেগে নিক্ষিপ্ত বস্তুর সর্বোচ্চ বিন্দুতে বেগ v/2 এবং g বেগের লম্ব। তাই বক্রতার ব্যাসার্ধ (v/2)²/g = v²/(4g)।"
},
{
"id": "CM56",
"topic": "cm",
"diff": 1,
"q": "A boat can move at speed v relative to the water. It crosses a river of width d whose current has speed u &lt; v, and it lands directly opposite its starting point. How long does the crossing take?",
"opts": [
"d/√(v² − u²)",
"d/v",
"d/u",
"d/√(v² + u²)",
"d/(v − u)"
],
"ans": 0,
"solve": "To cancel the current, the boat's velocity relative to the water must have an upstream component u. The cross-stream component is then √(v² − u²), so t = d/√(v² − u²).",
"expl": "Draw the velocity triangle. The ground velocity is the short leg, not the hypotenuse.",
"bn": "স্রোতের বেগ u, নৌকার বেগ v। ঠিক সোজাসুজি পার হতে আড়াআড়ি বেগ √(v² − u²), তাই সময় d/√(v² − u²)।"
},
{
"id": "CM57",
"topic": "cm",
"diff": 2,
"q": "A block rests on the frictionless sloping face of a wedge inclined at angle θ. The wedge is pushed horizontally with acceleration a. For what value of a does the block stay at rest relative to the wedge?",
"opts": [
"g/cos θ",
"g cos θ",
"g sin θ",
"g tan θ",
"g cot θ"
],
"ans": 3,
"solve": "Forces on the block are gravity and the normal force N. Vertically N cos θ = mg. Horizontally N sin θ = ma. Dividing gives a = g tan θ.",
"expl": "Check limits. θ → 0 needs no push (a → 0) and θ → 90° needs an infinite push. Only g tan θ does both.",
"bn": "ঘর্ষণহীন θ কোণের ওয়েজকে অনুভূমিকভাবে a ত্বরণে ঠেললে ব্লক স্থির থাকে যখন a = g tan θ।"
},
{
"id": "CM58",
"topic": "cm",
"diff": 2,
"q": "A uniform rope of mass M and length L lies on a frictionless horizontal floor. One end is pulled with a horizontal force F. The tension in the rope at a distance x from the pulled end is",
"opts": [
"F(1 − x/L)",
"F(1 − x/L)/2",
"F x/L",
"F/2",
"F"
],
"ans": 0,
"solve": "The whole rope accelerates at a = F/M. The part beyond x has mass M(L − x)/L and is pulled only by the tension, so T = M(L − x)a/L = F(1 − x/L).",
"expl": "Tension in a massive rope varies along it. Isolate the piece beyond the point of interest.",
"bn": "ঘর্ষণহীন মেঝেতে ভারী দড়ির এক প্রান্ত F বলে টানলে x দূরত্বে টান F(1 − x/L), কারণ বাকি অংশকেই শুধু ত্বরিত করতে হয়।"
},
{
"id": "CM59",
"topic": "cm",
"diff": 2,
"q": "A block of mass m sits on top of a block of mass M, which rests on a frictionless floor. The coefficient of static friction between the blocks is μ. What is the largest horizontal force that can be applied to the lower block without the upper block slipping?",
"opts": [
"μmg",
"μMg(m + M)/m",
"μ(m + M)g",
"μMg",
"μmg(m + M)/M"
],
"ans": 2,
"solve": "Friction is the only horizontal force on the top block, so its largest acceleration is μg. The two blocks move together with this acceleration, so F = (m + M)μg.",
"expl": "If the force were applied to the top block instead, the answer would be μmg(m + M)/M. Read which block is pushed.",
"bn": "নিচের ব্লকে বল দিলে উপরের ব্লকের সর্বোচ্চ ত্বরণ μg, তাই সর্বোচ্চ বল μ(m + M)g।"
},
{
"id": "CM60",
"topic": "cm",
"diff": 2,
"q": "An object of mass m is released from rest and falls under gravity with a drag force −bv. Its speed at time t = m/b is",
"opts": [
"(mg/b)(1 − 1/e²)",
"(mg/b)(1 − 1/e)",
"(mg/b)/e",
"mg/(2b)",
"mg/b"
],
"ans": 1,
"solve": "m dv/dt = mg − bv gives v(t) = (mg/b)(1 − e^(−bt/m)). At t = m/b this is (mg/b)(1 − 1/e), about 63% of the terminal speed.",
"expl": "Linear drag gives an exponential approach to terminal speed mg/b with time constant m/b.",
"bn": "রৈখিক বাধা −bv সহ পতনে v(t) = (mg/b)(1 − e^(−bt/m))। t = m/b সময়ে বেগ (mg/b)(1 − 1/e), অর্থাৎ প্রান্তিক বেগের প্রায় 63%।"
},
{
"id": "CM61",
"topic": "cm",
"diff": 2,
"q": "Which of the following force fields is conservative? (x̂ and ŷ are unit vectors.)",
"opts": [
"−y x̂ + x ŷ",
"y x̂ + x ŷ",
"y² x̂ + x ŷ",
"y x̂ − x ŷ",
"xy x̂ + x ŷ"
],
"ans": 1,
"solve": "A field is conservative when its curl vanishes. For F = Fₓx̂ + F_y ŷ, the curl is ∂F_y/∂x − ∂Fₓ/∂y. For y x̂ + x ŷ this is 1 − 1 = 0. It comes from U = −xy. The others give −2, 2, 1 − x and 1 − 2y.",
"expl": "Test ∇ × F = 0, or try to find U with F = −∇U.",
"bn": "কোন বলক্ষেত্র সংরক্ষী? y x̂ + x ŷ, কারণ এর কার্ল শূন্য এবং এটি U = −xy থেকে আসে।"
},
{
"id": "CM62",
"topic": "cm",
"diff": 2,
"q": "A mass m is attached to the lower end of a vertical spring of constant k. The mass is released from rest with the spring unstretched. What is the maximum extension of the spring?",
"opts": [
"mg/k",
"mg/(2k)",
"4mg/k",
"√2 mg/k",
"2mg/k"
],
"ans": 4,
"solve": "At the lowest point the speed is zero again, so the gravitational energy lost equals the spring energy, mgx = ½kx². So x = 2mg/k.",
"expl": "The equilibrium extension is mg/k. The mass oscillates about it with amplitude mg/k, so it reaches twice that.",
"bn": "স্প্রিং প্রসারিত না রেখে ভর ছেড়ে দিলে সর্বোচ্চ প্রসারণ mgx = ½kx² থেকে 2mg/k, যা সাম্যাবস্থার প্রসারণের দ্বিগুণ।"
},
{
"id": "CM63",
"topic": "cm",
"diff": 2,
"q": "A car of mass m starts from rest and its engine delivers a constant power P. Ignoring friction and drag, its speed after a time t is",
"opts": [
"Pt/m",
"√(Pt/m)",
"2Pt/m",
"√(Pt/(2m))",
"√(2Pt/m)"
],
"ans": 4,
"solve": "The work done is Pt, so ½mv² = Pt and v = √(2Pt/m).",
"expl": "Constant power is not constant force. Use energy, not a = F/m.",
"bn": "স্থির ক্ষমতা P তে গাড়ির ক্ষেত্রে ½mv² = Pt, তাই t সময় পরে বেগ √(2Pt/m)।"
},
{
"id": "CM64",
"topic": "cm",
"diff": 3,
"q": "A particle moves in one dimension in the potential U(x) = k|x|, where k &gt; 0. How does the period T of its oscillation depend on its energy E?",
"opts": [
"T is independent of E",
"T ∝ E<sup>−1/2</sup>",
"T ∝ E<sup>1/4</sup>",
"T ∝ E<sup>1/2</sup>",
"T ∝ E"
],
"ans": 3,
"solve": "The force has constant magnitude k, so the acceleration is k/m. The turning point is at x₀ = E/k. A quarter period is the time to fall from x₀ to 0, with x₀ = ½(k/m)t², so t = √(2mE)/k and T = 4√(2mE)/k ∝ E<sup>1/2</sup>.",
"expl": "For U ∝ |x|ⁿ, T ∝ E<sup>1/n − 1/2</sup>. Only n = 2 (the harmonic oscillator) gives a period independent of E.",
"bn": "U = k|x| বিভবে দোলনকাল T = 4√(2mE)/k, অর্থাৎ T ∝ E<sup>1/2</sup>। শুধু হারমোনিক বিভবেই দোলনকাল শক্তির উপর নির্ভর করে না।"
},
{
"id": "CM65",
"topic": "cm",
"diff": 2,
"q": "A damped harmonic oscillator with natural frequency ω₀ is driven by a force F₀ cos ωt with ω = ω₀. In the steady state, the displacement lags the driving force by",
"opts": [
"π/2",
"π",
"an angle that depends on the damping constant",
"0",
"π/4"
],
"ans": 0,
"solve": "The phase lag is δ with tan δ = γω/(ω₀² − ω²). At ω = ω₀ the denominator is zero, so δ = π/2 for any nonzero damping.",
"expl": "At ω = ω₀ the velocity is in phase with the force, so the power input is largest.",
"bn": "চালিত অবমন্দিত দোলকে ω = ω₀ হলে সরণ বলের চেয়ে π/2 পিছিয়ে থাকে, অবমন্দনের মান যা-ই হোক।"
},
{
"id": "CM66",
"topic": "cm",
"diff": 3,
"q": "A lightly damped oscillator has quality factor Q = 100. When it oscillates freely, about how many oscillations does it take for its energy to fall to 1/e of its initial value?",
"opts": [
"16",
"32",
"50",
"100",
"314"
],
"ans": 0,
"solve": "Energy decays as e^(−γt) with γ = ω₀/Q. It reaches 1/e at t = Q/ω₀. The number of cycles is t/T = (Q/ω₀)(ω₀/2π) = Q/(2π) ≈ 16.",
"expl": "Energy decays twice as fast as amplitude. The amplitude reaches 1/e after Q/π ≈ 32 cycles.",
"bn": "Q = 100 দোলকের শক্তি 1/e হতে Q/(2π) ≈ 16 টি দোলন লাগে। বিস্তার 1/e হতে লাগে প্রায় 32 টি দোলন।"
},
{
"id": "CM67",
"topic": "cm",
"diff": 3,
"q": "Two identical pendulums are joined by a weak spring. Their normal-mode angular frequencies are ω₁ and ω₂, with ω₂ slightly larger than ω₁. One pendulum is pulled aside and released while the other is at rest. After what time is the energy first transferred completely to the second pendulum?",
"opts": [
"2π/(ω₂ − ω₁)",
"π/(ω₂ + ω₁)",
"π/(2(ω₂ − ω₁))",
"2π/(ω₂ + ω₁)",
"π/(ω₂ − ω₁)"
],
"ans": 4,
"solve": "The motion is a sum of the two normal modes, x₁ = A cos(Δω t/2) cos(ω̄t) and x₂ = A sin(Δω t/2) sin(ω̄t), with Δω = ω₂ − ω₁. Pendulum 1 is at rest when Δω t/2 = π/2, that is t = π/(ω₂ − ω₁).",
"expl": "The energy swaps back and forth at the beat frequency ω₂ − ω₁.",
"bn": "দুটি দুর্বলভাবে যুক্ত সমান দোলকের ক্ষেত্রে π/(ω₂ − ω₁) সময় পরে সমস্ত শক্তি দ্বিতীয় দোলকে চলে যায়।"
},
{
"id": "CM68",
"topic": "cm",
"diff": 1,
"q": "A block of mass m is attached to two springs of constants k₁ and k₂ connected end to end (in series). The angular frequency of its oscillation is",
"opts": [
"√(k₁k₂/(m(k₁ + k₂)))",
"√((k₁ + k₂)/(2m))",
"√((k₁ + k₂)/m)",
"√(2k₁k₂/(m(k₁ + k₂)))",
"√(k₁k₂/m)"
],
"ans": 0,
"solve": "Springs in series add like resistors in parallel, 1/k = 1/k₁ + 1/k₂, so k = k₁k₂/(k₁ + k₂) and ω = √(k₁k₂/(m(k₁ + k₂))).",
"expl": "In series the same force stretches both springs, so the stretches add. The system is softer than either spring.",
"bn": "সিরিজে যুক্ত দুটি স্প্রিং এর কার্যকর ধ্রুবক k₁k₂/(k₁ + k₂), তাই কৌণিক কম্পাঙ্ক √(k₁k₂/(m(k₁ + k₂)))।"
},
{
"id": "CM69",
"topic": "cm",
"diff": 3,
"q": "A linear triatomic molecule is modeled as masses m, M, m in a line joined by two identical springs of constant k (like CO₂). The angular frequency of the antisymmetric stretching mode, in which the central mass moves opposite to the two outer masses, is",
"opts": [
"√(k/m)",
"√(k(M + m)/(mM))",
"√(2k/M)",
"√(k(M + 2m)/(mM))",
"√(k/M)"
],
"ans": 3,
"solve": "The modes are a translation (ω = 0), a symmetric stretch with the center fixed (ω = √(k/m)), and the antisymmetric stretch. In it momentum conservation gives x_M = −2m x_m/M. Then m ẍ_m = −k(x_m − x_M) = −k(1 + 2m/M)x_m, so ω = √(k(M + 2m)/(mM)).",
"expl": "Fix the center of mass, then reduce to one equation. Check the limit M → ∞, which gives √(k/m).",
"bn": "m–M–m রৈখিক অণুর অপ্রতিসম প্রসারণ মোডের কৌণিক কম্পাঙ্ক √(k(M + 2m)/(mM))। প্রতিসম মোডে তা √(k/m)।"
},
{
"id": "CM70",
"topic": "cm",
"diff": 1,
"q": "A mass on a spring oscillates in simple harmonic motion with amplitude A. When its displacement is A/2, what fraction of its total energy is kinetic?",
"opts": [
"1/4",
"1/3",
"1/2",
"2/3",
"3/4"
],
"ans": 4,
"solve": "Potential energy is ½kx² = ½k(A/2)² = ¼ of the total ½kA². So the kinetic energy is 3/4 of the total.",
"expl": "Energy goes as the square of displacement. Half the amplitude means one quarter of the energy is potential.",
"bn": "সরল দোলনে সরণ A/2 হলে স্থিতিশক্তি মোট শক্তির 1/4, তাই গতিশক্তি 3/4।"
},
{
"id": "CM71",
"topic": "cm",
"diff": 2,
"q": "A thin uniform rod of mass M and length L rotates about an axis through its center that makes an angle θ with the rod. Its moment of inertia about this axis is",
"opts": [
"(ML²/12) sin θ",
"(ML²/3) sin²θ",
"(ML²/12) sin²θ",
"ML²/12",
"(ML²/12) cos²θ"
],
"ans": 2,
"solve": "An element at distance s from the center is s sin θ from the axis. I = ∫ λ s² sin²θ ds over −L/2 to L/2 = (ML²/12) sin²θ.",
"expl": "Check limits. θ = 90° gives ML²/12, and θ = 0 gives zero because a thin rod along the axis has no lever arm.",
"bn": "কেন্দ্রগামী ও দণ্ডের সাথে θ কোণে থাকা অক্ষের সাপেক্ষে সরু দণ্ডের জড়তার ভ্রামক (ML²/12) sin²θ।"
},
{
"id": "CM72",
"topic": "cm",
"diff": 2,
"q": "A string is wrapped around a uniform solid cylinder of mass M and radius R. The free end of the string is held fixed and the cylinder falls as the string unwinds (a yo-yo). The tension in the string is",
"opts": [
"Mg/4",
"2Mg/3",
"Mg",
"Mg/2",
"Mg/3"
],
"ans": 4,
"solve": "Mg − T = Ma and TR = (½MR²)(a/R), so T = ½Ma. Then Mg = (3/2)Ma, a = 2g/3 and T = Mg/3.",
"expl": "Write one translation equation and one rotation equation, then link them with a = αR.",
"bn": "সুতা জড়ানো নিরেট সিলিন্ডার (ইয়ো-ইয়ো) পড়লে ত্বরণ 2g/3 এবং সুতার টান Mg/3।"
},
{
"id": "CM73",
"topic": "cm",
"diff": 3,
"q": "A thin uniform square plate has mass M and side a. What is its moment of inertia about one of its diagonals?",
"opts": [
"Ma²/12",
"Ma²/6",
"Ma²/24",
"Ma²/(6√2)",
"Ma²/3"
],
"ans": 0,
"solve": "About the perpendicular axis through the center, I_z = Ma²/12 + Ma²/12 = Ma²/6. By symmetry the two diagonals have equal moments, and they are also perpendicular in-plane axes. So 2I_diag = I_z and I_diag = Ma²/12.",
"expl": "The perpendicular axis theorem says I_z = I_x + I_y for any pair of perpendicular axes in the plane of a flat body.",
"bn": "বর্গাকার পাতের কর্ণ বরাবর অক্ষের সাপেক্ষে জড়তার ভ্রামক Ma²/12, যা লম্ব অক্ষ উপপাদ্য ও প্রতিসাম্য থেকে পাওয়া যায়।"
},
{
"id": "CM74",
"topic": "cm",
"diff": 2,
"q": "An Atwood machine has masses m and 2m on a string over a pulley that is a uniform disk of mass 2m. The string does not slip. The acceleration of the masses is",
"opts": [
"g/3",
"2g/3",
"g/2",
"g/5",
"g/4"
],
"ans": 4,
"solve": "a = (2m − m)g/(m + 2m + I/R²) with I/R² = ½(2m) = m. So a = mg/(4m) = g/4.",
"expl": "A disk pulley adds half its mass to the effective inertia.",
"bn": "2m ভরের চাকতি-পুলিসহ m ও 2m ভরের অ্যাটউড যন্ত্রে ত্বরণ mg/(3m + m) = g/4।"
},
{
"id": "CM75",
"topic": "cm",
"diff": 2,
"q": "A thin uniform rod of mass M and length L rotates about an axis perpendicular to it through a point a distance L/4 from one end. Its moment of inertia about this axis is",
"opts": [
"ML²/16",
"7ML²/48",
"ML²/12",
"3ML²/16",
"ML²/3"
],
"ans": 1,
"solve": "By the parallel axis theorem with d = L/4, I = ML²/12 + M(L/4)² = (4 + 3)ML²/48 = 7ML²/48.",
"expl": "The result must lie between ML²/12 (center) and ML²/3 (end).",
"bn": "এক প্রান্ত থেকে L/4 দূরের লম্ব অক্ষে দণ্ডের জড়তার ভ্রামক ML²/12 + M(L/4)² = 7ML²/48।"
},
{
"id": "CM76",
"topic": "cm",
"diff": 3,
"q": "A uniform rod of length L lies at rest on frictionless ice. A short horizontal impulse is applied at one end, perpendicular to the rod. Immediately afterward, which point of the rod is momentarily at rest?",
"opts": [
"No point is at rest",
"The center of the rod",
"A point 3L/4 from the struck end",
"A point 2L/3 from the struck end",
"The far end of the rod"
],
"ans": 3,
"solve": "With impulse J, v_cm = J/M and ω = J(L/2)/(ML²/12) = 6J/(ML). A point a distance y beyond the center has speed v_cm − ωy = 0 when y = L/6. That is L/2 + L/6 = 2L/3 from the struck end.",
"expl": "Translation plus rotation about the center gives an instantaneous axis. This is also the idea of the center of percussion.",
"bn": "বরফের উপর দণ্ডের এক প্রান্তে আঘাত করলে আঘাতপ্রাপ্ত প্রান্ত থেকে 2L/3 দূরের বিন্দু ক্ষণিকের জন্য স্থির থাকে।"
},
{
"id": "CM77",
"topic": "cm",
"diff": 2,
"q": "A gyroscope consists of a disk spinning with angular momentum L about a horizontal axle. One end of the axle rests on a pivot, and the center of mass, of mass M, is a distance r from the pivot. If L is large, the precession angular speed is",
"opts": [
"√(Mgr/L)",
"Mg/(rL)",
"MgrL",
"Mgr/L",
"L/(Mgr)"
],
"ans": 3,
"solve": "Gravity gives a horizontal torque τ = Mgr. It turns L in the horizontal plane, with dL/dt = LΩ = τ, so Ω = Mgr/L.",
"expl": "Torque changes the direction of L, not its size. A faster spin means a slower precession.",
"bn": "অনুভূমিক জাইরোস্কোপে মহাকর্ষের টর্ক Mgr, তাই অয়নচলন (প্রিসেশন) কৌণিক বেগ Ω = Mgr/L।"
},
{
"id": "CM78",
"topic": "cm",
"diff": 2,
"q": "A bowling ball (a uniform solid sphere) is thrown so that it initially slides without rotating at speed v₀ on a floor with friction. When it starts to roll without slipping, its speed is",
"opts": [
"2v₀/5",
"2v₀/7",
"v₀",
"5v₀/7",
"3v₀/5"
],
"ans": 3,
"solve": "Friction acts at the contact point, so angular momentum about a fixed point on the floor is conserved, so Mv₀R = MvR + (2/5)MR²(v/R) = (7/5)MvR. So v = 5v₀/7.",
"expl": "Choose the axis through the contact line so that the unknown friction force has no torque.",
"bn": "পিছলে চলা বোলিং বল যখন না পিছলে গড়াতে শুরু করে, স্পর্শবিন্দুর সাপেক্ষে কৌণিক ভরবেগ সংরক্ষণ থেকে বেগ 5v₀/7।"
},
{
"id": "CM79",
"topic": "cm",
"diff": 2,
"q": "A planet moves on an elliptical orbit whose aphelion distance is three times its perihelion distance. The ratio of its kinetic energy at perihelion to that at aphelion is",
"opts": [
"1/9",
"1/3",
"1",
"3",
"9"
],
"ans": 4,
"solve": "Angular momentum conservation at the two ends of the major axis gives v_p r_p = v_a r_a, so v_p/v_a = 3. Kinetic energy goes as v², so the ratio is 9.",
"expl": "At perihelion and aphelion the velocity is perpendicular to the radius, so ℓ = mvr exactly.",
"bn": "অপসূর দূরত্ব অনুসূর দূরত্বের তিনগুণ হলে বেগের অনুপাত 3, তাই গতিশক্তির অনুপাত 9।"
},
{
"id": "CM80",
"topic": "cm",
"diff": 3,
"q": "A comet moves on an elliptical orbit with semi-major axis a around the Sun (mass M). When the comet is at distance r = a from the Sun, its speed is",
"opts": [
"√(3GM/(2a))",
"√(GM/a)",
"√(GM/(2a))",
"It depends on the eccentricity",
"√(2GM/a)"
],
"ans": 1,
"solve": "The vis-viva equation is v² = GM(2/r − 1/a). At r = a this gives v² = GM/a for every eccentricity.",
"expl": "Energy depends only on a, E = −GMm/(2a). At r = a the potential energy is −GMm/a, so the kinetic energy is GMm/(2a).",
"bn": "অর্ধ-প্রধান অক্ষ a এর উপবৃত্ত কক্ষপথে r = a দূরত্বে বেগ √(GM/a), উৎকেন্দ্রিকতা যা-ই হোক।"
},
{
"id": "CM81",
"topic": "cm",
"diff": 2,
"q": "A satellite moves on an elliptical orbit with perigee distance R and apogee distance 7R from the center of a planet. Its period is how many times the period of a circular orbit of radius R?",
"opts": [
"1",
"2",
"2√2",
"4",
"8"
],
"ans": 4,
"solve": "The semi-major axis is (R + 7R)/2 = 4R. By Kepler's third law T ∝ a^(3/2), so the ratio is 4^(3/2) = 8.",
"expl": "For an ellipse use the semi-major axis, the average of perigee and apogee distances.",
"bn": "উপভূ R ও অপভূ 7R হলে অর্ধ-প্রধান অক্ষ 4R, তাই কেপলারের তৃতীয় সূত্রে পর্যায়কাল 4^(3/2) = 8 গুণ।"
},
{
"id": "CM82",
"topic": "cm",
"diff": 2,
"q": "Suppose a straight tunnel is drilled through the center of a uniform-density Earth. An object is dropped from rest into it at the surface. About how long does it take to reach the other side? (Take R = 6.4 × 10⁶ m and g = 10 m/s².)",
"opts": [
"42 min",
"59 min",
"84 min",
"168 min",
"24 h"
],
"ans": 0,
"solve": "Inside a uniform sphere g(r) = g r/R, so the motion is simple harmonic with ω = √(g/R). √(R/g) = √(6.4 × 10⁵ s²) = 800 s. The trip is half a period, π√(R/g) ≈ 2500 s ≈ 42 min.",
"expl": "The full period, 84 min, equals the period of a low circular orbit. The one-way trip is half of it.",
"bn": "সুষম পৃথিবীর কেন্দ্র দিয়ে সুড়ঙ্গে বস্তু সরল দোলনে চলে। অপর প্রান্তে পৌঁছাতে অর্ধ পর্যায়কাল π√(R/g) ≈ 42 মিনিট লাগে।"
},
{
"id": "CM83",
"topic": "cm",
"diff": 3,
"q": "For which of the following attractive central forces are circular orbits unstable against small radial perturbations?",
"opts": [
"F ∝ 1/r",
"F ∝ 1/r²",
"F ∝ 1/r⁴",
"F ∝ 1/r<sup>5/2</sup>",
"F ∝ r"
],
"ans": 2,
"solve": "For F = −k rⁿ, the effective potential has a minimum (stable circular orbit) only when n &gt; −3. All options have n &gt; −3 except 1/r⁴, where n = −4.",
"expl": "A force falling faster than 1/r³ cannot hold a stable circle, because the centrifugal term ℓ²/(mr³) wins at small r.",
"bn": "কেন্দ্রীয় আকর্ষী বল F ∝ rⁿ এর জন্য স্থিতিশীল বৃত্তাকার কক্ষপথ সম্ভব যখন n &gt; −3। তাই F ∝ 1/r⁴ এ বৃত্তাকার কক্ষপথ অস্থিতিশীল।"
},
{
"id": "CM84",
"topic": "cm",
"diff": 2,
"q": "A particle moves in a plane with Lagrangian L = ½m(ẋ² + ẏ²) − ½k(x² + y²). Besides the energy, which quantity is conserved?",
"opts": [
"mẋ",
"m(xẏ + yẋ)",
"m(ẋ + ẏ)",
"m(xẋ + yẏ)",
"m(xẏ − yẋ)"
],
"ans": 4,
"solve": "The Lagrangian is unchanged by rotations about the origin. By Noether's theorem the angular momentum m(xẏ − yẋ) is conserved. Linear momentum is not, because the potential depends on position.",
"expl": "Symmetry gives a conserved quantity. Rotation symmetry gives angular momentum.",
"bn": "দ্বিমাত্রিক সমদৈশিক দোলকের ল্যাগ্রাঞ্জিয়ান ঘূর্ণনে অপরিবর্তিত, তাই শক্তির পাশাপাশি কৌণিক ভরবেগ m(xẏ − yẋ) সংরক্ষিত।"
},
{
"id": "CM85",
"topic": "cm",
"diff": 3,
"q": "A system has Lagrangian L = ½mq̇² + a q q̇ − V(q), where a is a constant. Its Hamiltonian is",
"opts": [
"(p + aq)²/(2m) + V(q)",
"(p − aq)²/(2m) − V(q)",
"(p − aq)²/(2m) + V(q)",
"p²/(2m) + apq + V(q)",
"p²/(2m) + V(q)"
],
"ans": 2,
"solve": "p = ∂L/∂q̇ = mq̇ + aq, so q̇ = (p − aq)/m. H = pq̇ − L = mq̇² + aqq̇ − ½mq̇² − aqq̇ + V = ½mq̇² + V = (p − aq)²/(2m) + V.",
"expl": "Always write H in terms of p, not q̇. The canonical momentum is not always mq̇.",
"bn": "L = ½mq̇² + aqq̇ − V হলে p = mq̇ + aq এবং হ্যামিল্টোনিয়ান H = (p − aq)²/(2m) + V(q)।"
},
{
"id": "CM86",
"topic": "cm",
"diff": 3,
"q": "The Lagrangian L = e^(γt)(½mẋ² − ½kx²), with γ &gt; 0 constant, gives which equation of motion?",
"opts": [
"mẍ − mγẋ + kx = 0",
"mẍ + γẋ + kx = 0",
"mẍ + mγx + kx = 0",
"mẍ + mγẋ + kx = 0",
"mẍ + kx = 0"
],
"ans": 3,
"solve": "∂L/∂ẋ = e^(γt)mẋ, whose time derivative is e^(γt)(mẍ + mγẋ). ∂L/∂x = −e^(γt)kx. Lagrange's equation gives mẍ + mγẋ + kx = 0, a damped oscillator.",
"expl": "An explicit time factor in L can describe dissipation. Do not forget the derivative of e^(γt).",
"bn": "L = e^(γt)(½mẋ² − ½kx²) থেকে গতির সমীকরণ mẍ + mγẋ + kx = 0, অর্থাৎ অবমন্দিত দোলক।"
},
{
"id": "CM87",
"topic": "cm",
"diff": 1,
"q": "A rigid dumbbell, two point masses joined by a massless rod, moves freely in three dimensions. How many degrees of freedom does it have?",
"opts": [
"2",
"3",
"4",
"5",
"6"
],
"ans": 3,
"solve": "Two free particles have 6 coordinates. The fixed length is one constraint, leaving 5. Three locate the center of mass and two angles give the direction of the rod.",
"expl": "A general rigid body has 6. A line-like body loses the rotation about its own axis.",
"bn": "ভরহীন দণ্ডে যুক্ত দুটি বিন্দু ভরের (ডাম্বেল) মুক্তির মাত্রা 6 − 1 = 5।"
},
{
"id": "CM88",
"topic": "cm",
"diff": 3,
"q": "For the components of orbital angular momentum L = r × p of a particle, the Poisson bracket {L_x, L_y} equals",
"opts": [
"L_z",
"−L_z",
"0",
"L_x L_y",
"1"
],
"ans": 0,
"solve": "{L_x, L_y} = {yp_z − zp_y, zp_x − xp_z}. Only two terms survive. {yp_z, zp_x} = y p_x{p_z, z} = −yp_x, and {zp_y, xp_z} = x p_y{z, p_z} = xp_y. The sum is xp_y − yp_x = L_z.",
"expl": "Classical Poisson brackets mirror quantum commutators, so [L_x, L_y] = iħL_z corresponds to {L_x, L_y} = L_z.",
"bn": "কৌণিক ভরবেগের উপাংশের পয়সন ব্র্যাকেট {L_x, L_y} = L_z, যা কোয়ান্টাম কমিউটেটরের সাথে মেলে।"
},
{
"id": "CM89",
"topic": "cm",
"diff": 2,
"q": "A cylindrical bucket of water of radius R rotates about its vertical axis at angular speed ω, and the water rotates with it. How much higher is the water surface at the wall than at the center?",
"opts": [
"ω²R²/(4g)",
"2ω²R²/g",
"ωR/g",
"ω²R²/g",
"ω²R²/(2g)"
],
"ans": 4,
"solve": "In the rotating frame the effective potential per unit mass is gz − ½ω²r². The surface is an equipotential, so z = ω²r²/(2g). At r = R the height difference is ω²R²/(2g).",
"expl": "The free surface is a paraboloid. It is like a ball of speed ωR rising h = v²/(2g).",
"bn": "ω কৌণিক বেগে ঘোরা বালতির পানির পৃষ্ঠ প্যারাবলয়েড। কেন্দ্র ও দেয়ালের উচ্চতার পার্থক্য ω²R²/(2g)।"
},
{
"id": "CM90",
"topic": "cm",
"diff": 2,
"q": "A Foucault pendulum is set up at latitude 30° N. Taking one rotation of Earth as 24 h, how long does it take for the pendulum's plane of swing to turn through 360°?",
"opts": [
"12 h",
"24 h",
"28 h",
"34 h",
"48 h"
],
"ans": 4,
"solve": "The precession rate is Ω sin λ. At λ = 30°, sin λ = 1/2, so the period is 24 h/(1/2) = 48 h.",
"expl": "At the poles the period is one day. At the equator there is no precession.",
"bn": "30° অক্ষাংশে ফুকো দোলকের দোলনতল ঘোরার হার Ω sin λ, তাই এক পূর্ণ ঘূর্ণনে 24/(1/2) = 48 ঘণ্টা লাগে।"
},
{
"id": "CM91",
"topic": "cm",
"diff": 2,
"q": "A car moves horizontally at 20 m/s near the North Pole. Earth's angular speed is about 7.3 × 10⁻⁵ rad/s. The magnitude of the Coriolis acceleration in Earth's frame is about",
"opts": [
"7.3 × 10⁻⁵ m/s²",
"1.5 × 10⁻³ m/s²",
"2.9 × 10⁻³ m/s²",
"5.8 × 10⁻³ m/s²",
"2.9 × 10⁻² m/s²"
],
"ans": 2,
"solve": "a = 2Ωv sin(angle between Ω and v). At the pole, v is perpendicular to Ω, so a = 2 × 7.3 × 10⁻⁵ × 20 ≈ 2.9 × 10⁻³ m/s².",
"expl": "Do not forget the factor 2 in the Coriolis term −2Ω × v.",
"bn": "উত্তর মেরুর কাছে 20 m/s বেগে চলা গাড়ির কোরিওলিস ত্বরণ 2Ωv ≈ 2.9 × 10⁻³ m/s²।"
},
{
"id": "CM92",
"topic": "cm",
"diff": 2,
"q": "A boat floats in a swimming pool with a heavy stone on board. The stone is thrown overboard and sinks to the bottom. The water level in the pool",
"opts": [
"rises",
"rises first, then returns to its original level",
"stays the same",
"rises or falls depending on the size of the pool",
"falls"
],
"ans": 4,
"solve": "In the boat, the stone displaces its weight of water, which is a volume (ρ_stone/ρ_water)V, larger than V. On the bottom it displaces only its own volume V. Less water is displaced, so the level falls.",
"expl": "A floating object displaces its weight. A sunk object displaces only its volume.",
"bn": "নৌকা থেকে ভারী পাথর পানিতে ফেললে পাথর তখন শুধু নিজের আয়তনের পানি সরায়, ওজনের সমান নয়। তাই পুলের পানির উচ্চতা কমে।"
},
{
"id": "CM93",
"topic": "cm",
"diff": 2,
"q": "A dam holds back water of depth H and density ρ along a width w. The total horizontal force of the water on the dam is",
"opts": [
"ρgwH²/3",
"ρgwH²/2",
"ρgw²H/2",
"ρgwH/2",
"ρgwH²"
],
"ans": 1,
"solve": "The gauge pressure at depth y is ρgy. F = ∫ ρgy w dy from 0 to H = ρgwH²/2.",
"expl": "The average gauge pressure is half the bottom pressure. Multiply it by the area wH.",
"bn": "H গভীর পানির বাঁধে মোট অনুভূমিক বল চাপের সমাকলন থেকে ρgwH²/2।"
},
{
"id": "CM94",
"topic": "cm",
"diff": 2,
"q": "Viscous fluid flows steadily through a long narrow tube (Poiseuille flow). If the tube's radius is halved and the pressure difference stays the same, the volume flow rate becomes what fraction of its original value?",
"opts": [
"1/32",
"1/16",
"1/8",
"1/4",
"1/2"
],
"ans": 1,
"solve": "Poiseuille's law gives Q = πR⁴ΔP/(8ηL). Halving R multiplies Q by (1/2)⁴ = 1/16.",
"expl": "The flow rate goes as R⁴, not R². Narrow vessels throttle flow strongly.",
"bn": "পয়সুই প্রবাহে প্রবাহের হার R⁴ এর সমানুপাতিক, তাই ব্যাসার্ধ অর্ধেক হলে প্রবাহ 1/16 হয়।"
},
{
"id": "CM95",
"topic": "cm",
"diff": 2,
"q": "A bullet of mass m and speed v embeds itself in a block of mass M hanging at rest on a long string (a ballistic pendulum). To what height does the block rise?",
"opts": [
"m²v²/(2g(m + M)²)",
"mv²/(2Mg)",
"mv²/(2g(m + M))",
"m²v²/(2gM²)",
"v²/(2g)"
],
"ans": 0,
"solve": "Momentum is conserved in the collision, so V = mv/(m + M). Energy is conserved in the swing, so h = V²/(2g) = m²v²/(2g(m + M)²).",
"expl": "Split it in two stages. Kinetic energy is not conserved during the embedding, so use momentum there.",
"bn": "ব্যালিস্টিক দোলকে সংঘর্ষের পর বেগ mv/(m + M), তাই ওঠার উচ্চতা m²v²/(2g(m + M)²)।"
},
{
"id": "CM96",
"topic": "cm",
"diff": 2,
"q": "A billiard ball collides elastically, but not head-on, with an identical ball at rest. Ignoring rotation, the angle between the two balls' velocities after the collision is",
"opts": [
"0°",
"30°",
"45°",
"60°",
"90°"
],
"ans": 4,
"solve": "Momentum gives v = v₁ + v₂ and energy gives v² = v₁² + v₂². Squaring the first and comparing gives v₁ · v₂ = 0, so the velocities are perpendicular.",
"expl": "For equal masses, one at rest, in an elastic glancing collision, the angle is always 90°.",
"bn": "সমান ভরের স্থির বলের সাথে তির্যক স্থিতিস্থাপক সংঘর্ষের পর দুই বলের বেগের মধ্যে কোণ 90°।"
},
{
"id": "CM97",
"topic": "cm",
"diff": 3,
"q": "Sand falls vertically onto a horizontal conveyor belt at a constant rate λ (kg/s). The belt is kept moving at constant speed v. What power must the motor supply?",
"opts": [
"λv",
"λv²/4",
"2λv²",
"½λv²",
"λv²"
],
"ans": 4,
"solve": "The belt must give momentum λv to the sand each second, so F = λv and P = Fv = λv². Only ½λv² goes into kinetic energy. The other half is lost as heat while the sand slips before it moves with the belt.",
"expl": "For a variable-mass system use F = v dm/dt. The power λv² is twice the rate at which kinetic energy grows.",
"bn": "চলমান বেল্টে λ হারে বালি পড়লে মোটরের ক্ষমতা λv²। এর অর্ধেক গতিশক্তি হয়, বাকি অর্ধেক ঘর্ষণে তাপ হয়।"
},
{
"id": "CM98",
"topic": "cm",
"diff": 2,
"q": "A particle moves on a circle of radius R. Its speed increases at a constant rate a<sub>t</sub>. At the instant its speed is v, the magnitude of its acceleration is",
"opts": [
"√(a<sub>t</sub>² + v²/R²)",
"a<sub>t</sub>",
"v²/R",
"√(a<sub>t</sub>² + v⁴/R²)",
"a<sub>t</sub> + v²/R"
],
"ans": 3,
"solve": "The tangential part is a<sub>t</sub> and the centripetal part is v²/R. They are perpendicular, so |a| = √(a<sub>t</sub>² + v⁴/R²).",
"expl": "Add perpendicular components in quadrature. Check units. v²/R² is not an acceleration, so the last option fails.",
"bn": "বৃত্তপথে বেগ স্থির হারে বাড়লে স্পর্শকীয় a<sub>t</sub> ও কেন্দ্রমুখী v²/R ত্বরণ লম্ব, তাই মোট ত্বরণ √(a<sub>t</sub>² + v⁴/R²)।"
},
{
"id": "CM99",
"topic": "cm",
"diff": 2,
"q": "A particle moving along the x-axis starts at x = 0 with speed v₀. It experiences an acceleration a = −kv, where k is a positive constant and v its velocity. How far does it travel before it stops?",
"opts": [
"2v₀/k",
"v₀²/k",
"v₀/(2k)",
"v₀/k",
"It never stops, so the distance is infinite"
],
"ans": 3,
"solve": "Write a = v dv/dx = −kv, so dv/dx = −k and v = v₀ − kx. The speed reaches zero at x = v₀/k. (It takes infinite time, since v = v₀e^(−kt), but the distance is finite.)",
"expl": "When a depends on v and you want distance, use a = v dv/dx.",
"bn": "a = −kv হলে v = v₀ − kx, তাই কণাটি v₀/k দূরত্ব গিয়ে থামে। সময় অসীম লাগে কিন্তু দূরত্ব সসীম।"
},
{
"id": "CM100",
"topic": "cm",
"diff": 3,
"q": "A projectile is launched with speed v from the bottom of a long incline that rises at 30° above the horizontal. What is the maximum range measured along the incline?",
"opts": [
"2v²/g",
"2v²/(3g)",
"v²/(3g)",
"v²/g",
"v²/(2g)"
],
"ans": 1,
"solve": "The range up an incline of angle α is R = 2v² cos θ sin(θ − α)/(g cos²α). The maximum over θ is v²/(g(1 + sin α)). With sin 30° = 1/2, R_max = 2v²/(3g).",
"expl": "Check α = 0, which must give v²/g. Uphill ranges are shorter than v²/g.",
"bn": "30° ঢালের উপরে v বেগে নিক্ষেপ করলে ঢাল বরাবর সর্বোচ্চ পাল্লা v²/(g(1 + sin 30°)) = 2v²/(3g)।"
},
{
"id": "CM101",
"topic": "cm",
"diff": 1,
"q": "Rain falls vertically at 4 m/s. A person walks horizontally at 3 m/s. In the person's frame, the speed of the raindrops is",
"opts": [
"1 m/s",
"5 m/s",
"7 m/s",
"12 m/s",
"25 m/s"
],
"ans": 1,
"solve": "The relative velocity is v_rain − v_person. Its components are 3 m/s horizontal and 4 m/s vertical, so its magnitude is 5 m/s.",
"expl": "Relative velocities add as vectors. Perpendicular components combine as √(3² + 4²).",
"bn": "খাড়া 4 m/s বৃষ্টিতে 3 m/s এ হাঁটলে ব্যক্তির সাপেক্ষে বৃষ্টির বেগ √(3² + 4²) = 5 m/s।"
},
{
"id": "CM102",
"topic": "cm",
"diff": 3,
"q": "A block is given a push up an incline of angle θ. The coefficient of kinetic friction is μ, with μ &lt; tan θ. It slides up, stops, and slides back to its starting point. The ratio of the time going up to the time coming down is",
"opts": [
"1",
"μ/tan θ",
"√((sin θ + μ cos θ)/(sin θ − μ cos θ))",
"√((sin θ − μ cos θ)/(sin θ + μ cos θ))",
"(sin θ − μ cos θ)/(sin θ + μ cos θ)"
],
"ans": 3,
"solve": "Going up, friction and gravity both act down the slope, so a_up = g(sin θ + μ cos θ). Coming down, a_down = g(sin θ − μ cos θ). For the same distance d, t = √(2d/a), so t_up/t_down = √(a_down/a_up).",
"expl": "The trip up is faster because the deceleration is larger. With μ = 0 the ratio must be 1.",
"bn": "ঘর্ষণসহ ঢালে উঠতে ত্বরণ বেশি, তাই ওঠার সময় কম। t_up/t_down = √((sin θ − μ cos θ)/(sin θ + μ cos θ))।"
},
{
"id": "CM103",
"topic": "cm",
"diff": 1,
"q": "A car rounds a frictionless curve of radius R banked at angle θ. At what speed can it go around without sliding?",
"opts": [
"√(Rg/tan θ)",
"Rg tan θ",
"√(Rg cos θ)",
"√(Rg tan θ)",
"√(Rg sin θ)"
],
"ans": 3,
"solve": "N cos θ = mg and N sin θ = mv²/R. Dividing gives tan θ = v²/(Rg), so v = √(Rg tan θ).",
"expl": "On a frictionless bank, the horizontal part of the normal force supplies the centripetal force.",
"bn": "ঘর্ষণহীন θ কোণে হেলানো বাঁকে নিরাপদ বেগ v = √(Rg tan θ), কারণ tan θ = v²/(Rg)।"
},
{
"id": "CM104",
"topic": "cm",
"diff": 2,
"q": "A mass on a spring oscillates with period T. The spring is cut into three equal pieces, and the same mass is hung from one piece. The new period is",
"opts": [
"T",
"√3 T",
"3T",
"T/3",
"T/√3"
],
"ans": 4,
"solve": "Each third stretches one third as much under the same force, so its constant is 3k. T = 2π√(m/k) then becomes T/√3.",
"expl": "Spring constant is inversely proportional to length for the same material and coil.",
"bn": "স্প্রিংকে তিন সমান টুকরো করলে প্রতিটির ধ্রুবক 3k, তাই নতুন দোলনকাল T/√3।"
},
{
"id": "CM105",
"topic": "cm",
"diff": 3,
"q": "A massless rope passes over a frictionless, massless pulley. A monkey of mass m holds one end, and a bunch of bananas of the same mass m hangs from the other end. Starting from rest, the monkey climbs the rope with speed u relative to the rope. The speed of the bananas relative to the ground is",
"opts": [
"0",
"2u",
"u/4",
"u",
"u/2"
],
"ans": 4,
"solve": "The tension is the same on both sides and the masses are equal, so the monkey and the bananas have the same acceleration and the same upward velocity V. The rope on the monkey's side then moves down at V, so the monkey's speed relative to the rope is 2V = u. So V = u/2.",
"expl": "Equal masses with equal tension always move together, no matter how one of them pulls on the rope.",
"bn": "পুলির দুই দিকে সমান ভরের বানর ও কলা থাকলে বানর দড়ির সাপেক্ষে u বেগে উঠলে উভয়ে u/2 বেগে ওঠে।"
},
{
"id": "CM106",
"topic": "cm",
"diff": 2,
"q": "How much work is needed to lift a mass m slowly from Earth's surface to a height equal to Earth's radius R? (g is the surface value.)",
"opts": [
"mgR/4",
"mgR",
"2mgR",
"mgR/2",
"mgR/√2"
],
"ans": 3,
"solve": "W = GMm(1/R − 1/(2R)) = GMm/(2R). With GM = gR², W = mgR/2.",
"expl": "mgh works only for h ≪ R. Far from the surface use −GMm/r.",
"bn": "ভূপৃষ্ঠ থেকে R উচ্চতায় m ভর তুলতে কাজ GMm/(2R) = mgR/2, mgR নয়।"
},
{
"id": "CM107",
"topic": "cm",
"diff": 2,
"q": "A uniform chain of mass M and length L lies on a frictionless table with one third of its length hanging over the edge. How much work is needed to pull the hanging part slowly back onto the table?",
"opts": [
"MgL/18",
"MgL/36",
"MgL/6",
"MgL/3",
"MgL/9"
],
"ans": 0,
"solve": "The hanging part has mass M/3 and its center of mass is L/6 below the table top. W = (M/3)g(L/6) = MgL/18.",
"expl": "Lift the center of mass of the hanging piece only. The rest of the chain does not change height.",
"bn": "টেবিল থেকে এক-তৃতীয়াংশ ঝুলে থাকা শিকল টেনে তুলতে কাজ (M/3)g(L/6) = MgL/18।"
},
{
"id": "CM108",
"topic": "cm",
"diff": 2,
"q": "Two atoms interact through the potential U(r) = A/r¹² − B/r⁶, with A and B positive. The equilibrium separation is",
"opts": [
"(2A/B)<sup>1/6</sup>",
"(A/B)<sup>1/6</sup>",
"(A/(2B))<sup>1/6</sup>",
"(2A/B)<sup>1/12</sup>",
"(B/(2A))<sup>1/6</sup>"
],
"ans": 0,
"solve": "dU/dr = −12A/r¹³ + 6B/r⁷ = 0 gives r⁶ = 2A/B, so r₀ = (2A/B)<sup>1/6</sup>.",
"expl": "Equilibrium means F = −dU/dr = 0. Check dimensions. A/B has units of length to the sixth power.",
"bn": "লেনার্ড-জোন্স ধরনের বিভব U = A/r¹² − B/r⁶ এর সাম্য দূরত্ব dU/dr = 0 থেকে (2A/B)<sup>1/6</sup>।"
},
{
"id": "CM109",
"topic": "cm",
"diff": 1,
"q": "A 2 kg object moves along a straight line with position x(t) = 3t² (SI units). How much work does the net force do on it during the first second?",
"opts": [
"36 J",
"72 J",
"144 J",
"288 J",
"576 J"
],
"ans": 0,
"solve": "v = 6t, so v(1) = 6 m/s. By the work-energy theorem, W = ½(2)(6)² = 36 J.",
"expl": "Work by the net force equals the change in kinetic energy.",
"bn": "x(t) = 3t² হলে 1 s পরে বেগ 6 m/s, তাই নিট বলের কাজ ½(2)(6)² = 36 J।"
},
{
"id": "CM110",
"topic": "cm",
"diff": 2,
"q": "A thin ring of radius R hangs on a horizontal nail and swings in its own plane with small amplitude. The period is",
"opts": [
"2π√(R/(2g))",
"2π√(R/g)",
"2π√(4R/(3g))",
"2π√(3R/(2g))",
"2π√(2R/g)"
],
"ans": 4,
"solve": "About the nail, I = MR² + MR² = 2MR² and the center of mass is a distance R away. T = 2π√(I/(MgR)) = 2π√(2R/g).",
"expl": "A hoop on a nail has the same period as a simple pendulum of length 2R.",
"bn": "পেরেকে ঝোলানো রিং এর দোলনকাল 2π√(2R/g), যেখানে I = 2MR²।"
},
{
"id": "CM111",
"topic": "cm",
"diff": 2,
"q": "A damped oscillator with quality factor Q ≫ 1 is driven at its natural frequency ω₀. Its steady-state amplitude is how many times the displacement the same force amplitude would produce if applied as a constant (static) force?",
"opts": [
"1",
"√Q",
"Q",
"Q/2",
"Q²"
],
"ans": 2,
"solve": "Static displacement is F₀/k = F₀/(mω₀²). At ω = ω₀ the amplitude is F₀/(mγω₀). The ratio is ω₀/γ = Q.",
"expl": "Q measures both the sharpness of resonance and the gain at resonance.",
"bn": "ω₀ কম্পাঙ্কে চালিত দোলকের বিস্তার স্থির বলের সরণের Q গুণ।"
},
{
"id": "CM112",
"topic": "cm",
"diff": 2,
"q": "Two masses m and 2m slide on a frictionless track, joined by a spring of constant k. The angular frequency of the nonzero normal mode is",
"opts": [
"√(k/(3m))",
"√(2k/(3m))",
"√(3k/m)",
"√(k/m)",
"√(3k/(2m))"
],
"ans": 4,
"solve": "The other mode is a translation with ω = 0. The oscillating mode uses the reduced mass μ = m(2m)/(3m) = 2m/3, so ω = √(k/μ) = √(3k/(2m)).",
"expl": "A two-body spring system oscillates like one body with the reduced mass.",
"bn": "স্প্রিং যুক্ত m ও 2m ভরের হ্রাসকৃত ভর 2m/3, তাই অশূন্য মোডের কৌণিক কম্পাঙ্ক √(3k/(2m))।"
},
{
"id": "CM113",
"topic": "cm",
"diff": 3,
"q": "A spring of constant k hangs from the ceiling with a mass m at its end. A second identical spring hangs from this mass, with a second mass m at its end. The square of the lowest normal-mode angular frequency is",
"opts": [
"k/(2m)",
"(3 + √5)k/(2m)",
"(2 − √2)k/m",
"k/m",
"(3 − √5)k/(2m)"
],
"ans": 4,
"solve": "With displacements x₁ and x₂, mẍ₁ = −2kx₁ + kx₂ and mẍ₂ = kx₁ − kx₂. Setting ω² = λk/m gives (2 − λ)(1 − λ) = 1, that is λ² − 3λ + 1 = 0. So λ = (3 ± √5)/2, and the lowest is (3 − √5)k/(2m) ≈ 0.38 k/m.",
"expl": "Write the matrix of spring constants and find its eigenvalues. Gravity only shifts the equilibrium.",
"bn": "ছাদ–k–m–k–m শিকলের সর্বনিম্ন নর্মাল মোডে ω² = (3 − √5)k/(2m)।"
},
{
"id": "CM114",
"topic": "cm",
"diff": 2,
"q": "A particle moves in the plane under the potential U = ½k(x² + y²). Its general bounded orbit is",
"opts": [
"a circle only",
"an ellipse with the force center at one focus",
"an ellipse with the force center at its center",
"a figure-eight curve",
"a parabola"
],
"ans": 2,
"solve": "x and y each oscillate with the same ω and arbitrary phases, x = A cos ωt, y = B cos(ωt + φ). This traces an ellipse centered on the origin.",
"expl": "Compare with the Kepler problem, where the center of force sits at a focus.",
"bn": "সমদৈশিক দ্বিমাত্রিক হারমোনিক বিভবে কক্ষপথ উপবৃত্ত, যার কেন্দ্রে বলকেন্দ্র থাকে (নাভিতে নয়)।"
},
{
"id": "CM115",
"topic": "cm",
"diff": 2,
"q": "A simple harmonic oscillator's amplitude is doubled and its period is halved (the mass stays the same). Its total energy is multiplied by",
"opts": [
"1",
"2",
"4",
"8",
"16"
],
"ans": 4,
"solve": "E = ½mω²A². Halving the period doubles ω, which multiplies E by 4. Doubling A multiplies E by 4. Together the factor is 16.",
"expl": "Energy goes as the square of both frequency and amplitude.",
"bn": "বিস্তার দ্বিগুণ ও দোলনকাল অর্ধেক হলে E = ½mω²A² অনুযায়ী শক্তি 4 × 4 = 16 গুণ হয়।"
},
{
"id": "CM116",
"topic": "cm",
"diff": 2,
"q": "A horizontal uniform disk of mass M and radius R turns freely about a vertical axis through its center at ω₀. A person of mass M/2 stands at the rim. If the person walks to the center, the new angular speed is",
"opts": [
"ω₀/2",
"3ω₀",
"ω₀",
"2ω₀",
"3ω₀/2"
],
"ans": 3,
"solve": "Initially I = ½MR² + (M/2)R² = MR². Finally I = ½MR². Angular momentum is conserved, so ω = 2ω₀.",
"expl": "No external torque about the axis means Iω stays constant.",
"bn": "M/2 ভরের ব্যক্তি চাকতির কিনারা থেকে কেন্দ্রে গেলে জড়তার ভ্রামক MR² থেকে ½MR² হয়, তাই কৌণিক বেগ 2ω₀।"
},
{
"id": "CM117",
"topic": "cm",
"diff": 3,
"q": "A uniform rod stands vertically on a frictionless horizontal floor and is given a tiny push so that it falls. During the fall, the center of mass of the rod moves",
"opts": [
"along a vertical straight line",
"along a circle about the bottom end",
"along a parabola",
"along a horizontal line",
"first down, then sideways"
],
"ans": 0,
"solve": "The floor is frictionless, so no horizontal force acts on the rod. The horizontal momentum stays zero, and the center of mass can only move vertically.",
"expl": "Without horizontal external forces the center of mass has no horizontal acceleration, whatever the rotation does.",
"bn": "ঘর্ষণহীন মেঝেতে খাড়া দণ্ড পড়লে কোনো অনুভূমিক বল নেই, তাই ভরকেন্দ্র সোজা উল্লম্ব রেখায় নামে।"
},
{
"id": "CM118",
"topic": "cm",
"diff": 2,
"q": "A uniform solid sphere rolls without slipping on a level floor. What fraction of its total kinetic energy is translational?",
"opts": [
"2/7",
"2/5",
"1/2",
"3/5",
"5/7"
],
"ans": 4,
"solve": "K_trans = ½Mv² and K_rot = ½(2/5 MR²)(v/R)² = (1/5)Mv². The total is (7/10)Mv², so the translational fraction is (1/2)/(7/10) = 5/7.",
"expl": "For rolling, K_rot/K_trans = I/(MR²). For a solid sphere that is 2/5.",
"bn": "না পিছলে গড়ানো নিরেট গোলকের মোট গতিশক্তির 5/7 অংশ রৈখিক এবং 2/7 অংশ ঘূর্ণন।"
},
{
"id": "CM119",
"topic": "cm",
"diff": 2,
"q": "A disk with moment of inertia I spins at ω₀. It is dropped onto a coaxial disk at rest with moment of inertia 2I, and friction makes them spin together. What fraction of the initial kinetic energy is lost?",
"opts": [
"1/9",
"1/3",
"1/2",
"2/3",
"8/9"
],
"ans": 3,
"solve": "Angular momentum gives ω = Iω₀/(3I) = ω₀/3. K_f = ½(3I)(ω₀/3)² = (1/3)(½Iω₀²). So 2/3 of the energy is lost.",
"expl": "A rotational perfectly inelastic collision. Use K = L²/(2I) with L fixed and I tripled.",
"bn": "Iω₀ বেগে ঘোরা চাকতি স্থির 2I চাকতির সাথে জুড়ে গেলে কৌণিক বেগ ω₀/3 হয় এবং গতিশক্তির 2/3 অংশ হারায়।"
},
{
"id": "CM120",
"topic": "cm",
"diff": 3,
"q": "A free rigid body has principal moments of inertia I₁ &lt; I₂ &lt; I₃. Steady rotation about which principal axes is stable against small disturbances?",
"opts": [
"The axes of I₁ and I₃",
"Only the axis of I₂",
"None of the axes",
"Only the axis of I₃",
"All three axes"
],
"ans": 0,
"solve": "Euler's equations, linearized about a spin around axis 1 or axis 3, give oscillating perturbations. About axis 2 the perturbations grow exponentially (the tennis racket theorem).",
"expl": "Spin about the largest or smallest moment is stable. The intermediate axis is unstable.",
"bn": "I₁ &lt; I₂ &lt; I₃ হলে সবচেয়ে বড় ও সবচেয়ে ছোট জড়তার অক্ষে ঘূর্ণন স্থিতিশীল, মাঝের অক্ষে অস্থিতিশীল।"
},
{
"id": "CM121",
"topic": "cm",
"diff": 2,
"q": "A uniform beam of mass M and length L rests on supports at its two ends. A small mass m is placed a distance L/4 from the left end. The force from the left support is",
"opts": [
"Mg/2 + mg/4",
"Mg/2 + 3mg/4",
"(M + m)g/2",
"Mg/4 + 3mg/4",
"(M + m)g"
],
"ans": 1,
"solve": "Taking torques about the right support gives N_L L = Mg(L/2) + mg(3L/4). So N_L = Mg/2 + 3mg/4.",
"expl": "Take torques about the support you do not want. The closer support carries more of the small mass.",
"bn": "দুই প্রান্তে ঠেস দেওয়া বিমের বাম প্রান্ত থেকে L/4 দূরে m রাখলে বাম ঠেসের বল Mg/2 + 3mg/4।"
},
{
"id": "CM122",
"topic": "cm",
"diff": 1,
"q": "A hoop of radius R rolls without slipping with its center moving at speed v. The speed of the point of the hoop that is at the same height as the center, on its front side, is",
"opts": [
"0",
"√2 v",
"2v",
"v/√2",
"v"
],
"ans": 1,
"solve": "The point has the center's velocity v forward plus a rotational velocity ωR = v pointing straight down. These are perpendicular, so the speed is √2 v.",
"expl": "For rolling, every point moves as if rotating about the contact point. Its distance from the contact point here is √2 R.",
"bn": "গড়ানো রিং এর কেন্দ্রের সমান উচ্চতার বিন্দুর বেগ √2 v, কারণ স্পর্শবিন্দু থেকে এর দূরত্ব √2 R।"
},
{
"id": "CM123",
"topic": "cm",
"diff": 3,
"q": "A dumbbell made of two point masses m at the ends of a massless rod of length 2a rotates at constant angular velocity ω about a fixed axis through its center. The axis makes an angle α with the rod. The magnitude of the angular momentum is",
"opts": [
"2ma²ω sin α",
"2ma²ω cos α",
"2ma²ω sin²α",
"ma²ω sin α",
"2ma²ω"
],
"ans": 0,
"solve": "For each mass, L = m r × (ω × r) = ma²[ω − (ω·n̂)n̂], where n̂ is along the rod. Its magnitude is ma²ω sin α. Both masses add, so L = 2ma²ω sin α, perpendicular to the rod. Its component along ω is 2ma²ω sin²α.",
"expl": "L is not parallel to ω unless ω is along a principal axis. Here L rotates with the body, so the bearings must supply a torque.",
"bn": "ঘূর্ণন অক্ষের সাথে α কোণে থাকা ডাম্বেলের কৌণিক ভরবেগ 2ma²ω sin α, যা দণ্ডের লম্ব এবং ω এর সমান্তরাল নয়।"
},
{
"id": "CM124",
"topic": "cm",
"diff": 2,
"q": "A planet orbits a star whose mass is one quarter of the Sun's mass, on a circular orbit of radius 4 AU. Its orbital period is",
"opts": [
"1 yr",
"2 yr",
"4 yr",
"8 yr",
"16 yr"
],
"ans": 4,
"solve": "Kepler's third law in solar units is T² = a³/M, with T in years, a in AU and M in solar masses. T² = 64/(1/4) = 256, so T = 16 yr.",
"expl": "A lighter star means a longer period at the same distance. T ∝ M^(−1/2).",
"bn": "সূর্যের এক-চতুর্থাংশ ভরের তারার চারদিকে 4 AU কক্ষপথে T² = 64/(1/4) = 256, তাই পর্যায়কাল 16 বছর।"
},
{
"id": "CM125",
"topic": "cm",
"diff": 2,
"q": "A particle of mass m with angular momentum ℓ moves in the attractive potential U(r) = −k/r. The radius of its circular orbit is",
"opts": [
"ℓ²/(mk)",
"ℓ/(mk)",
"2ℓ²/(mk)",
"ℓ²/(2mk)",
"mk/ℓ²"
],
"ans": 0,
"solve": "U_eff = −k/r + ℓ²/(2mr²). Setting dU_eff/dr = k/r² − ℓ²/(mr³) = 0 gives r₀ = ℓ²/(mk).",
"expl": "Circular orbits sit at the minimum of the effective potential.",
"bn": "−k/r বিভবে ℓ কৌণিক ভরবেগের বৃত্তাকার কক্ষপথের ব্যাসার্ধ কার্যকর বিভবের ন্যূনতম বিন্দু ℓ²/(mk)।"
},
{
"id": "CM126",
"topic": "cm",
"diff": 1,
"q": "A particle of mass m moves under a central force with angular momentum ℓ. The rate at which the line from the force center to the particle sweeps out area is",
"opts": [
"ℓ/(2m)",
"2ℓ/m",
"ℓ/m",
"mℓ/2",
"ℓ²/(2m)"
],
"ans": 0,
"solve": "dA/dt = ½r²θ̇ and ℓ = mr²θ̇. So dA/dt = ℓ/(2m), a constant.",
"expl": "Kepler's second law is angular momentum conservation, true for any central force.",
"bn": "কেন্দ্রীয় বলে ক্ষেত্রফল ঝাড়ার হার dA/dt = ℓ/(2m), যা কৌণিক ভরবেগ সংরক্ষণ থেকে ধ্রুবক।"
},
{
"id": "CM127",
"topic": "cm",
"diff": 3,
"q": "A planet moves on a circular orbit around a star. Suddenly the star loses half of its mass, with no effect on the planet's position or velocity at that instant. Afterward the planet",
"opts": [
"stays on the same circular orbit",
"spirals into the star",
"moves on a parabola and escapes",
"moves on a larger ellipse",
"moves on a hyperbola and escapes"
],
"ans": 2,
"solve": "Before, v² = GM/R. The escape speed for mass M/2 at R is v_esc² = 2G(M/2)/R = GM/R. The planet has exactly the escape speed, so its total energy is zero and the orbit is a parabola.",
"expl": "Zero total energy means a parabolic orbit. Compare v² with 2GM/r.",
"bn": "তারার ভর হঠাৎ অর্ধেক হলে গ্রহের বেগ ঠিক মুক্তিবেগের সমান হয়, তাই এটি অধিবৃত্ত (প্যারাবোলা) পথে চলে যায়।"
},
{
"id": "CM128",
"topic": "cm",
"diff": 2,
"q": "Two stars, each of mass M, move on a circular orbit about their common center of mass, a distance d apart. Their orbital period is",
"opts": [
"2π√(d³/(16GM))",
"2π√(d³/(8GM))",
"2π√(d³/(4GM))",
"2π√(d³/(2GM))",
"2π√(d³/(GM))"
],
"ans": 3,
"solve": "Each star moves on a circle of radius d/2. GM²/d² = M(ω²)(d/2), so ω² = 2GM/d³ and T = 2π√(d³/(2GM)).",
"expl": "For a binary, Kepler's third law uses the separation d and the total mass, T² = 4π²d³/(G(M₁ + M₂)).",
"bn": "সমান ভরের যুগল তারার দূরত্ব d হলে পর্যায়কাল 2π√(d³/(2GM)), কারণ কেপলারের সূত্রে মোট ভর 2M বসে।"
},
{
"id": "CM129",
"topic": "cm",
"diff": 2,
"q": "The Hamiltonian of a particle of mass m moving in a plane in the potential V(r), written in polar coordinates, is",
"opts": [
"p_r²/(2m) + p_θ²/(2mr²) + V(r)",
"p_r²/(2m) + p_θ²/(2mr²) − V(r)",
"p_r²/(2m) + r²p_θ²/(2m) + V(r)",
"p_r²/(2m) + p_θ²/(2m) + V(r)",
"(p_r + p_θ/r)²/(2m) + V(r)"
],
"ans": 0,
"solve": "L = ½m(ṙ² + r²θ̇²) − V gives p_r = mṙ and p_θ = mr²θ̇. Then H = p_r²/(2m) + p_θ²/(2mr²) + V(r).",
"expl": "p_θ is an angular momentum, so dividing by mr² gives the right units of energy.",
"bn": "পোলার স্থানাঙ্কে হ্যামিল্টোনিয়ান H = p_r²/(2m) + p_θ²/(2mr²) + V(r), যেখানে p_θ = mr²θ̇।"
},
{
"id": "CM130",
"topic": "cm",
"diff": 3,
"q": "A particle of mass m and charge q moves in an electromagnetic field with vector potential A and scalar potential φ. Its Lagrangian is L = ½mv² + qv·A − qφ. The canonical momentum is",
"opts": [
"mv − qA",
"mv",
"mv + qφv/c²",
"mv + qA",
"qA"
],
"ans": 3,
"solve": "p = ∂L/∂v = mv + qA. It differs from the mechanical momentum mv.",
"expl": "Canonical momentum is ∂L/∂q̇. It equals mv only when the potential does not depend on velocity.",
"bn": "তড়িৎচৌম্বক ক্ষেত্রে আধানের ক্যানোনিকাল ভরবেগ p = mv + qA, শুধু mv নয়।"
},
{
"id": "CM131",
"topic": "cm",
"diff": 3,
"q": "A bead slides without friction on a straight rod that rotates in a horizontal plane at constant angular speed ω about one end. The bead is released at rest relative to the rod at distance r₀ from the axis. Its distance from the axis at time t is",
"opts": [
"r₀ + ½ω²r₀t²",
"r₀ cosh ωt",
"r₀ e^(ωt)",
"r₀ cos ωt",
"r₀ sinh ωt"
],
"ans": 1,
"solve": "With θ = ωt, L = ½m(ṙ² + ω²r²). Lagrange's equation gives r̈ = ω²r. With r(0) = r₀ and ṙ(0) = 0, r = r₀ cosh ωt.",
"expl": "Check initial conditions. Both r₀ cosh ωt and r₀ e^(ωt) start at r₀, but only cosh starts with zero radial speed.",
"bn": "ঘূর্ণায়মান দণ্ডে পুঁতির সমীকরণ r̈ = ω²r, এবং স্থির অবস্থা থেকে ছাড়লে r = r₀ cosh ωt।"
},
{
"id": "CM132",
"topic": "cm",
"diff": 2,
"q": "A particle moves under the Lagrangian L = ½m(ẋ² + ẏ² + ż²) − mgz. Which of the following are all conserved?",
"opts": [
"p_x, p_y, p_z and E",
"E only",
"p_z and E only",
"p_x and p_y only",
"p_x, p_y, L_z and E"
],
"ans": 4,
"solve": "x and y are cyclic, so p_x and p_y are conserved. L is unchanged by rotation about the z-axis, so L_z is conserved. L has no explicit t, so E is conserved. z appears in L, so p_z is not conserved.",
"expl": "Each symmetry of the Lagrangian gives one conserved quantity (Noether's theorem).",
"bn": "L = ½mv² − mgz এর ক্ষেত্রে p_x, p_y, L_z ও শক্তি E সংরক্ষিত, কিন্তু p_z নয়।"
},
{
"id": "CM133",
"topic": "cm",
"diff": 3,
"q": "Which of the following transformations from (q, p) to (Q, P) is canonical?",
"opts": [
"Q = q², P = p²",
"Q = 2q, P = 2p",
"Q = p, P = −q",
"Q = q + p, P = q − p",
"Q = p, P = q"
],
"ans": 2,
"solve": "A transformation is canonical when {Q, P} = 1. {p, −q} = −{p, q} = {q, p} = 1. The others give −1, 4, −2 and 4qp.",
"expl": "Swapping coordinate and momentum is canonical only with a sign change.",
"bn": "(q, p) থেকে (Q, P) = (p, −q) রূপান্তর ক্যানোনিকাল, কারণ {Q, P} = 1।"
},
{
"id": "CM134",
"topic": "cm",
"diff": 2,
"q": "A helium balloon is tied to the floor inside a closed car with its windows shut. When the car accelerates forward, the balloon",
"opts": [
"moves to the side",
"stays vertical",
"moves straight down",
"tilts forward",
"tilts backward"
],
"ans": 3,
"solve": "In the car's frame there is an effective gravity g_eff = g − a, which points down and backward. The air becomes denser toward the back, so the buoyant force points up and forward, and the balloon leans forward.",
"expl": "A balloon moves opposite to the effective gravity, just as it rises against real gravity.",
"bn": "গাড়ি সামনের দিকে ত্বরিত হলে ভেতরের হিলিয়াম বেলুন সামনের দিকে হেলে যায়, কারণ কার্যকর অভিকর্ষ পিছনের দিকে হেলে।"
},
{
"id": "CM135",
"topic": "cm",
"diff": 3,
"q": "A particle is at rest in an inertial frame, a distance r from the axis of a frame that rotates at constant angular speed ω. In the rotating frame, the particle moves in a circle. The net fictitious force (centrifugal plus Coriolis) on it in that frame has magnitude",
"opts": [
"mω²r, pointing toward the axis",
"mω²r, pointing away from the axis",
"3mω²r, pointing toward the axis",
"2mω²r, pointing toward the axis",
"0"
],
"ans": 0,
"solve": "In the rotating frame its velocity is ωr, so the Coriolis force is 2mω²r, pointing toward the axis. The centrifugal force is mω²r outward. The net force is mω²r toward the axis, exactly the centripetal force needed for the circle.",
"expl": "Both fictitious forces must be included. The Coriolis force here is twice the centrifugal force.",
"bn": "জড় কাঠামোতে স্থির কণা ঘূর্ণায়মান কাঠামোতে বৃত্তপথে ঘোরে। কেন্দ্রাতিগ ও কোরিওলিস মিলে নিট কাল্পনিক বল mω²r, অক্ষের দিকে।"
},
{
"id": "CM136",
"topic": "cm",
"diff": 2,
"q": "Because of Earth's rotation, a plumb line at latitude 45° does not point exactly toward Earth's center. Using Ω ≈ 7.3 × 10⁻⁵ rad/s and R ≈ 6.4 × 10⁶ m, the angle between them is about",
"opts": [
"0.0001°",
"0.001°",
"0.01°",
"0.1°",
"1°"
],
"ans": 3,
"solve": "The centrifugal acceleration is Ω²R cos λ ≈ 0.034 × 0.71 m/s². Its component perpendicular to the radial direction is Ω²R sin λ cos λ ≈ 0.017 m/s². The angle is about 0.017/9.8 ≈ 1.7 × 10⁻³ rad ≈ 0.1°.",
"expl": "Ω²R ≈ 0.034 m/s² is about 0.3% of g. The deflection is largest at 45°.",
"bn": "পৃথিবীর ঘূর্ণনের জন্য 45° অক্ষাংশে ওলন সুতা পৃথিবীর কেন্দ্র থেকে প্রায় 0.1° সরে থাকে।"
},
{
"id": "CM137",
"topic": "cm",
"diff": 2,
"q": "Water flows steadily through a horizontal pipe. Its speed is 2 m/s in the wide section and 4 m/s in the narrow section. The pressure in the wide section exceeds that in the narrow section by",
"opts": [
"1000 Pa",
"2000 Pa",
"3000 Pa",
"4000 Pa",
"6000 Pa"
],
"ans": 4,
"solve": "Bernoulli's equation gives ΔP = ½ρ(v₂² − v₁²) = ½(1000)(16 − 4) = 6000 Pa.",
"expl": "Use the difference of the squares, not the square of the difference (that would give 2000 Pa).",
"bn": "অনুভূমিক নলে পানির বেগ 2 m/s থেকে 4 m/s হলে বার্নুলির সূত্রে চাপের পার্থক্য ½ρ(16 − 4) = 6000 Pa।"
},
{
"id": "CM138",
"topic": "cm",
"diff": 2,
"q": "A beaker of water sits on a scale, which reads W. A block of volume V and density greater than water hangs from a string and is lowered until it is fully submerged, without touching the beaker. The scale now reads",
"opts": [
"W + ρ_water V g",
"W + ρ_block V g",
"W",
"W + (ρ_block − ρ_water)V g",
"W − ρ_water V g"
],
"ans": 0,
"solve": "The water pushes up on the block with the buoyant force ρ_water V g. By Newton's third law the block pushes down on the water with the same force, which the scale feels.",
"expl": "The string carries the rest of the block's weight. Only the buoyant reaction reaches the scale.",
"bn": "পানিতে ঝুলিয়ে ডোবানো ব্লকের প্লবতা বলের প্রতিক্রিয়া পাল্লায় যায়, তাই পাঠ W + ρ_water V g।"
},
{
"id": "CM139",
"topic": "cm",
"diff": 1,
"q": "A ball dropped from height h bounces off the floor with coefficient of restitution e = 1/2. How high does it rise after the first bounce?",
"opts": [
"h",
"h/8",
"h/√2",
"h/4",
"h/2"
],
"ans": 3,
"solve": "The rebound speed is half the impact speed. Height goes as v², so the ball rises to h/4.",
"expl": "e is the ratio of speeds, not of heights or energies.",
"bn": "প্রত্যাবর্তন গুণাঙ্ক 1/2 হলে বেগ অর্ধেক হয়, তাই বল h/4 উচ্চতায় ওঠে।"
},
{
"id": "CM140",
"topic": "cm",
"diff": 2,
"q": "A particle of mass m collides head-on and elastically with a particle of mass 3m at rest. What fraction of its initial kinetic energy does the incoming particle keep?",
"opts": [
"1/4",
"1/3",
"1/2",
"2/3",
"3/4"
],
"ans": 0,
"solve": "v₁' = (m − 3m)v/(4m) = −v/2. Its kinetic energy is (1/2)² = 1/4 of the initial value. The other 3/4 goes to the target.",
"expl": "Kinetic energy fraction kept = ((m₁ − m₂)/(m₁ + m₂))². Full transfer happens only for equal masses.",
"bn": "m ভরের কণা স্থির 3m ভরের কণাকে স্থিতিস্থাপক সংঘর্ষে আঘাত করলে বেগ −v/2 হয় এবং গতিশক্তির 1/4 অংশ রাখে।"
},
{
"id": "CM141",
"topic": "cm",
"diff": 3,
"q": "A particle of mass m moving with speed v collides with a particle of mass 3m at rest. What is the largest amount of kinetic energy that can be converted into internal energy?",
"opts": [
"mv²/2",
"3mv²/8",
"3mv²/4",
"mv²/4",
"mv²/8"
],
"ans": 1,
"solve": "Momentum must be conserved, so the center-of-mass motion keeps its kinetic energy. Only the energy in the center-of-mass frame, ½μv² with μ = 3m/4, can be lost. That is 3mv²/8.",
"expl": "Maximum loss happens when the particles stick together. Energy available = ½μv_rel².",
"bn": "m ও স্থির 3m ভরের সংঘর্ষে সর্বোচ্চ ½μv² = 3mv²/8 গতিশক্তি অভ্যন্তরীণ শক্তিতে রূপান্তরিত হতে পারে।"
},
{
"id": "CM142",
"topic": "cm",
"diff": 3,
"q": "A uniform flexible chain of mass per unit length λ is held vertically with its lower end just touching a scale, then released. When a length x has fallen onto the scale, the scale reads",
"opts": [
"λgx/2",
"4λgx",
"2λgx",
"3λgx",
"λgx"
],
"ans": 3,
"solve": "The chain falls freely, so the links arriving now have v² = 2gx. They are stopped at the rate λv, which needs a force λv² = 2λgx. Add the weight λgx of the chain already on the scale. The reading is 3λgx.",
"expl": "In variable-mass problems, add the momentum flux v dm/dt to the static weight.",
"bn": "স্কেলের উপর মুক্তভাবে পড়া শিকলের x দৈর্ঘ্য পড়লে পাঠ λgx ওজন + 2λgx ভরবেগ প্রবাহ = 3λgx।"
},
{
"id": "CM143",
"topic": "cm",
"diff": 1,
"q": "A car drives to a town at 60 km/h and returns along the same road at 40 km/h. Its average speed for the round trip is",
"opts": [
"42 km/h",
"45 km/h",
"46 km/h",
"48 km/h",
"50 km/h"
],
"ans": 3,
"solve": "Let the one-way distance be d. The total time is d/60 + d/40 = d/24. The average speed is 2d/(d/24) = 48 km/h.",
"expl": "Average speed is total distance over total time. The car spends more time at the lower speed, so the answer is below 50 km/h.",
"bn": "যাওয়া 60 km/h ও আসা 40 km/h হলে গড় দ্রুতি 2d/(d/60 + d/40) = 48 km/h, সরল গড় 50 নয়।"
},
{
"id": "CM144",
"topic": "cm",
"diff": 2,
"q": "Ball A is dropped from rest at height H. At the same instant ball B is thrown straight up from the ground directly below with speed v. Assuming they meet in the air, they meet after a time",
"opts": [
"H/(2v)",
"H/v",
"√(2H/g)",
"v/g",
"2H/v"
],
"ans": 1,
"solve": "Both balls have the same acceleration g, so their relative velocity stays constant at v. The gap H closes at speed v, giving t = H/v.",
"expl": "In free fall, relative motion is uniform. Go to the frame of one ball and gravity disappears.",
"bn": "দুটি বলের ত্বরণ একই, তাই আপেক্ষিক বেগ স্থির v। দূরত্ব H মেটাতে সময় H/v।"
},
{
"id": "CM145",
"topic": "cm",
"diff": 2,
"q": "A projectile is launched with speed v₀ at 60° above the horizontal. At what time after launch is its velocity perpendicular to its initial velocity?",
"opts": [
"v₀/(√3 g)",
"2v₀/(√3 g)",
"v₀/g",
"v₀/(2g)",
"√3 v₀/g"
],
"ans": 1,
"solve": "v(t) = v₀ + g t with g pointing down. Perpendicular means v₀·v(t) = v₀² − g t v₀ sin 60° = 0, so t = v₀/(g sin 60°) = 2v₀/(√3 g). The flight time is √3 v₀/g, which is longer, so this moment occurs in flight.",
"expl": "Use the dot product. This is possible only for launch angles above 45°.",
"bn": "বেগ প্রাথমিক বেগের লম্ব হলে v₀·v = 0, তাই t = v₀/(g sin 60°) = 2v₀/(√3 g)।"
},
{
"id": "CM146",
"topic": "cm",
"diff": 3,
"q": "A ball is thrown from the origin to hit a small target at horizontal distance d and height 3d/4 above the launch point. What is the minimum launch speed that can reach the target?",
"opts": [
"√(5gd/2)",
"√(2gd)",
"√(3gd/2)",
"√(3gd)",
"√(gd)"
],
"ans": 1,
"solve": "With speed v, the reachable region is bounded by the safety parabola y = v²/(2g) − g x²/(2v²). Setting the target on it gives v⁴ − 2gy v² − g²x² = 0, so v² = g(y + √(x² + y²)). With y = 3d/4 and x = d, √(x² + y²) = 5d/4, so v² = g(3d/4 + 5d/4) = 2gd.",
"expl": "Remember v²_min = g(y + r), where r is the straight-line distance to the target. Check y = 0, which gives the level-ground result v² = gd.",
"bn": "লক্ষ্যে পৌঁছানোর ন্যূনতম বেগের বর্গ g(y + √(x² + y²)) = g(3d/4 + 5d/4) = 2gd।"
},
{
"id": "CM147",
"topic": "cm",
"diff": 2,
"q": "A person on a dock pulls in a rope attached to a boat at a constant rate u. The rope passes over a pulley above the water. When the rope makes angle θ with the horizontal, the speed of the boat is",
"opts": [
"u sin θ",
"u cos θ",
"u/sin θ",
"u/cos θ",
"u"
],
"ans": 3,
"solve": "With horizontal distance x and pulley height h, the rope length is s = √(x² + h²). Then ṡ = (x/s)ẋ = ẋ cos θ. Since |ṡ| = u, the boat speed is u/cos θ.",
"expl": "The boat is faster than the rope. Only the component of the boat's velocity along the rope equals the rope speed.",
"bn": "নৌকার বেগের দড়ি বরাবর উপাংশ দড়ির বেগ u এর সমান, তাই নৌকার বেগ u/cos θ।"
},
{
"id": "CM148",
"topic": "cm",
"diff": 2,
"q": "A ladder slides with its top end against a vertical wall and its bottom end on the floor. When the ladder makes angle θ with the floor, the top moves down at speed v. The speed of the bottom end is then",
"opts": [
"v tan θ",
"v cos θ",
"v sin θ",
"v/tan θ",
"v"
],
"ans": 0,
"solve": "With bottom at x and top at y, x² + y² = L². Differentiating gives xẋ = −yẏ, so |ẋ| = (y/x)v = v tan θ.",
"expl": "Use the length constraint and differentiate. Near the wall (θ near 90°) the bottom moves fast.",
"bn": "x² + y² = L² থেকে xẋ = −yẏ, তাই মইয়ের নিচের প্রান্তের বেগ v tan θ।"
},
{
"id": "CM149",
"topic": "cm",
"diff": 2,
"q": "Ship A moves east at speed v. At the instant ship B is a distance d due north of A, ship B moves south at the same speed v. The minimum distance between the ships is",
"opts": [
"d/√2",
"d√3/2",
"d",
"0",
"d/2"
],
"ans": 0,
"solve": "Relative to A, ship B moves with velocity (−v, −v), at 45° to the line joining them. The closest distance is the perpendicular distance d sin 45° = d/√2.",
"expl": "Go to the frame of one ship. The other then moves in a straight line, and closest approach is a perpendicular distance.",
"bn": "A এর সাপেক্ষে B এর বেগ 45° কোণে, তাই ন্যূনতম দূরত্ব d sin 45° = d/√2।"
},
{
"id": "CM150",
"topic": "cm",
"diff": 3,
"q": "A particle moves along the spiral r = bθ, where b is a constant, with constant angular speed θ̇ = ω. At the instant θ = 1 rad, the magnitude of its acceleration is",
"opts": [
"√2 bω²",
"√3 bω²",
"2bω²",
"bω²",
"√5 bω²"
],
"ans": 4,
"solve": "ṙ = bω, r̈ = 0. Radial part a_r = r̈ − rθ̇² = −bθω² = −bω². Transverse part a_θ = rθ̈ + 2ṙθ̇ = 2bω². |a| = bω²√(1 + 4) = √5 bω².",
"expl": "Do not forget the Coriolis-type term 2ṙθ̇ in polar coordinates.",
"bn": "পোলার স্থানাঙ্কে a_r = r̈ − rθ̇², a_θ = rθ̈ + 2ṙθ̇। এখানে মোট ত্বরণ √5 bω²।"
},
{
"id": "CM151",
"topic": "cm",
"diff": 2,
"q": "A body moving in a straight line with initial speed v₀ decelerates as a = −kv², where k is a constant. How far does it travel while its speed drops to v₀/2?",
"opts": [
"2/k",
"1/(kv₀)",
"(ln 2)/k",
"1/(2k)",
"1/k"
],
"ans": 2,
"solve": "Write a = v dv/dx = −kv², so dv/v = −k dx and v = v₀e^(−kx). v = v₀/2 at x = (ln 2)/k.",
"expl": "Use a = v dv/dx when you want distance. Note that the result does not depend on v₀.",
"bn": "a = v dv/dx = −kv² থেকে v = v₀e^(−kx), তাই বেগ অর্ধেক হতে দূরত্ব (ln 2)/k।"
},
{
"id": "CM152",
"topic": "cm",
"diff": 3,
"q": "A small block sits at the top of a smooth fixed hemisphere of radius R. It is given a horizontal speed v₀ with v₀² = gR/2 and slides down the surface. At what height above the center of the hemisphere does it leave the surface?",
"opts": [
"2R/3",
"3R/4",
"4R/5",
"5R/6",
"7R/8"
],
"ans": 3,
"solve": "At angle θ from the top, v² = v₀² + 2gR(1 − cos θ). It leaves when the normal force is zero, g cos θ = v²/R. So gR cos θ = gR/2 + 2gR − 2gR cos θ, giving cos θ = 5/6. The height is R cos θ = 5R/6.",
"expl": "With v₀ = 0 this gives the classic 2R/3. A push makes it leave sooner, so higher.",
"bn": "অর্ধগোলকের চূড়া থেকে v₀² = gR/2 বেগে ছাড়লে অভিলম্ব বল শূন্য হয় cos θ = 5/6 এ, উচ্চতা 5R/6।"
},
{
"id": "CM153",
"topic": "cm",
"diff": 3,
"q": "A block of mass m on a frictionless table is tied to a string that runs over a pulley at the table edge, down and around a light movable pulley from which a second block of mass m hangs, and then up to a fixed hook. The acceleration of the hanging block is",
"opts": [
"g/5",
"g/4",
"2g/5",
"g/3",
"g/2"
],
"ans": 0,
"solve": "The constraint gives a₁ = 2a₂ for the table block and the hanging block. For the table block, T = m a₁ = 2m a₂. For the hanging block, mg − 2T = m a₂. So mg = 5m a₂ and a₂ = g/5.",
"expl": "Movable pulleys halve the speed and double the force. Write the constraint first.",
"bn": "চলমান কপিকলে a₁ = 2a₂। T = 2ma₂ ও mg − 2T = ma₂ থেকে ঝুলন্ত ব্লকের ত্বরণ g/5।"
},
{
"id": "CM154",
"topic": "cm",
"diff": 2,
"q": "A rope is wrapped two full turns around a fixed post. The coefficient of static friction between rope and post is μ. A sailor holding one end with force F can prevent slipping of a load pulling on the other end with tension up to",
"opts": [
"Fe^(4πμ)",
"4πμF",
"Fe^(πμ)",
"F(1 + 4πμ)",
"Fe^(2πμ)"
],
"ans": 0,
"solve": "For a small arc dθ, the friction allows dT = μT dθ, so T_load = F e^(μθ). Two turns means θ = 4π, so T_load = Fe^(4πμ).",
"expl": "This is the capstan equation. The holding power grows exponentially with the wrap angle.",
"bn": "খুঁটিতে দড়ি দুইবার পেঁচালে θ = 4π, তাই সর্বোচ্চ ভার Fe^(4πμ) (ক্যাপস্টান সমীকরণ)।"
},
{
"id": "CM155",
"topic": "cm",
"diff": 3,
"q": "A wire bent into the parabola z = kr² (z vertical) rotates about the z-axis with constant angular speed ω. A bead slides on it without friction. For what ω can the bead stay at rest relative to the wire at any point?",
"opts": [
"2√(gk)",
"√(g/(2k))",
"√(2gk)",
"√(g/k)",
"√(gk)"
],
"ans": 2,
"solve": "In the rotating frame the effective potential is mgkr² − ½mω²r². It is flat for all r when ω² = 2gk, so every point is an equilibrium.",
"expl": "Equivalently, the slope dz/dr = 2kr must equal ω²r/g at every r. A parabola is the shape of a rotating liquid surface for this reason.",
"bn": "ঘূর্ণায়মান অধিবৃত্তে কার্যকর বিভব mgkr² − ½mω²r² সমতল হয় ω² = 2gk হলে, তখন যেকোনো বিন্দুতে পুঁতি স্থির।"
},
{
"id": "CM156",
"topic": "cm",
"diff": 3,
"q": "A curve of radius R is banked at 45°. The coefficient of static friction between tires and road is 1/2. The maximum speed at which a car can round the curve without sliding up the bank is",
"opts": [
"3√(gR)",
"√(2gR)",
"√(gR)",
"√(3gR)",
"√(3gR/2)"
],
"ans": 3,
"solve": "At top speed friction acts down the slope. Vertically, N cos θ − f sin θ = mg. Horizontally, N sin θ + f cos θ = mv²/R, with f = μN. Dividing, v² = gR(tan θ + μ)/(1 − μ tan θ) = gR(1 + 1/2)/(1 − 1/2) = 3gR.",
"expl": "Set μ = 0 to recover v² = gR tan θ. The formula blows up when μ tan θ = 1.",
"bn": "ঘর্ষণসহ ঢালু বাঁকে সর্বোচ্চ বেগ v² = gR(tan θ + μ)/(1 − μ tan θ) = 3gR।"
},
{
"id": "CM157",
"topic": "cm",
"diff": 1,
"q": "A space station is a ring of radius 1000 m that spins to produce artificial gravity of 10 m/s² at the rim. Its rotation period is about",
"opts": [
"6.3 s",
"10 s",
"20 s",
"31 s",
"63 s"
],
"ans": 4,
"solve": "ω²R = g, so T = 2π√(R/g) = 2π√(100 s²) = 20π s ≈ 63 s.",
"expl": "T = 2π√(R/g), the same as the small-swing period of a pendulum of length R.",
"bn": "কৃত্রিম অভিকর্ষের জন্য ω²R = g, তাই পর্যায়কাল 2π√(R/g) ≈ 63 s।"
},
{
"id": "CM158",
"topic": "cm",
"diff": 2,
"q": "A ball on a string is whirled in a vertical circle. The difference between the string tension at the bottom and at the top of the circle is",
"opts": [
"2mg",
"3mg",
"4mg",
"5mg",
"6mg"
],
"ans": 4,
"solve": "At the bottom, T_b − mg = mv_b²/R. At the top, T_t + mg = mv_t²/R. Energy conservation gives v_b² = v_t² + 4gR. Subtracting, T_b − T_t = 2mg + m(4gR)/R = 6mg.",
"expl": "The answer does not depend on speed or radius, a classic result.",
"bn": "উল্লম্ব বৃত্তে নিচে ও উপরে সুতার টানের পার্থক্য সবসময় 6mg।"
},
{
"id": "CM159",
"topic": "cm",
"diff": 3,
"q": "A ball is thrown straight up with initial speed equal to its terminal speed v<sub>t</sub>. Air drag is proportional to v². With what speed does it return to the launch point?",
"opts": [
"v<sub>t</sub>/√2",
"v<sub>t</sub>",
"v<sub>t</sub>/2",
"(√3/2)v<sub>t</sub>",
"v<sub>t</sub>/4"
],
"ans": 0,
"solve": "Up, v dv/dy = −g(1 + v²/v<sub>t</sub>²) gives height H = (v<sub>t</sub>²/2g) ln(1 + v₀²/v<sub>t</sub>²). Down, v dv/dy = g(1 − v²/v<sub>t</sub>²) gives v² = v<sub>t</sub>²(1 − e^(−2gH/v<sub>t</sub>²)) = v₀²v<sub>t</sub>²/(v₀² + v<sub>t</sub>²). With v₀ = v<sub>t</sub>, v = v<sub>t</sub>/√2.",
"expl": "The general result is 1/v_f² = 1/v₀² + 1/v<sub>t</sub>². It must be less than both v₀ and v<sub>t</sub>.",
"bn": "বর্গ টানে উপরে ছুড়ে ফিরে আসার বেগ 1/v_f² = 1/v₀² + 1/v<sub>t</sub>² থেকে v<sub>t</sub>/√2।"
},
{
"id": "CM160",
"topic": "cm",
"diff": 2,
"q": "A puck on a frictionless table moves in a circle at the end of a string that passes through a small hole at the center. The string is slowly pulled down until the radius is halved. The tension in the string increases by a factor of",
"opts": [
"2",
"2√2",
"4",
"4√2",
"8"
],
"ans": 4,
"solve": "The force is central, so angular momentum mvr is conserved and v doubles. T = mv²/r, so T grows by 2²/(1/2) = 8.",
"expl": "Conserve L, then scale. With L fixed, T = L²/(mr³).",
"bn": "কৌণিক ভরবেগ সংরক্ষিত, ব্যাসার্ধ অর্ধেক হলে বেগ দ্বিগুণ, তাই টান T ∝ 1/r³ অনুযায়ী 8 গুণ।"
},
{
"id": "CM161",
"topic": "cm",
"diff": 2,
"q": "A block is released from rest at height h on the frictionless curved side of a bowl. The flat bottom of the bowl has kinetic friction coefficient μ. The total distance the block slides along the flat bottom before it stops is",
"opts": [
"h/(2μ)",
"2h/μ",
"It never stops",
"μh",
"h/μ"
],
"ans": 4,
"solve": "All of mgh is eventually removed by friction μmg times the total distance s on the flat part. So s = h/μ, whatever the length of the flat part.",
"expl": "Use energy. The number of passes does not matter, only total distance.",
"bn": "পুরো স্থিতিশক্তি mgh ঘর্ষণে খরচ হয়, তাই সমতল তলে মোট পথ h/μ।"
},
{
"id": "CM162",
"topic": "cm",
"diff": 2,
"q": "A uniform chain of length L lies on a frictionless table with half of its length hanging over the edge. It is released from rest. What is its speed when the last link leaves the table?",
"opts": [
"√(2gL)",
"√(gL)/2",
"√(3gL)/2",
"√(gL/2)",
"√(gL)"
],
"ans": 2,
"solve": "With the table top as zero, the hanging half starts with energy −(M/2)g(L/4) = −MgL/8. At the end the whole chain hangs, with −MgL/2. So ½Mv² = 3MgL/8 and v = √(3gL/4) = √(3gL)/2.",
"expl": "Use the center of mass of each part for its potential energy.",
"bn": "শিকলের অর্ধেক ঝুলন্ত অবস্থা থেকে শেষ অংশ ছাড়ার সময় বেগ √(3gL)/2, শক্তির সংরক্ষণ থেকে।"
},
{
"id": "CM163",
"topic": "cm",
"diff": 2,
"q": "A force F = k(−y x̂ + x ŷ), with k a positive constant, acts on a particle that goes once counterclockwise around a circle of radius R centered at the origin. The work done by F is",
"opts": [
"−2πkR²",
"2πkR²",
"4πkR²",
"πkR²",
"0"
],
"ans": 1,
"solve": "W = k∮(x dy − y dx). On the circle, F is tangent with magnitude kR and points along the motion. W = kR × 2πR = 2πkR².",
"expl": "∮(x dy − y dx) = 2 × enclosed area. Nonzero work around a loop means the force is not conservative (its curl is 2k ẑ).",
"bn": "এই বল বৃত্তের স্পর্শক বরাবর kR মানের, তাই একবার ঘুরলে কাজ 2πkR², বলটি সংরক্ষণশীল নয়।"
},
{
"id": "CM164",
"topic": "cm",
"diff": 2,
"q": "How much work is needed to move a satellite of mass m from a circular orbit of radius r to a circular orbit of radius 2r around a planet of mass M?",
"opts": [
"GMm/(4r)",
"3GMm/(4r)",
"GMm/(2r)",
"GMm/(8r)",
"GMm/r"
],
"ans": 0,
"solve": "The energy of a circular orbit is E = −GMm/(2r). W = E(2r) − E(r) = −GMm/(4r) + GMm/(2r) = GMm/(4r).",
"expl": "Use total energy, not just potential energy. GMm/(2r) is the change in U alone, but the satellite also slows down.",
"bn": "বৃত্তাকার কক্ষপথে E = −GMm/(2r), তাই r থেকে 2r এ নিতে কাজ GMm/(4r)।"
},
{
"id": "CM165",
"topic": "cm",
"diff": 2,
"q": "A particle of mass m moves in the potential U(x) = −U₀/cosh²(x/a). The angular frequency of small oscillations about x = 0 is",
"opts": [
"√(3U₀/(ma²))",
"√(2U₀/(ma²))",
"√(U₀/(2ma²))",
"√(8U₀/(ma²))",
"√(U₀/(ma²))"
],
"ans": 1,
"solve": "For small u, cosh²u ≈ 1 + u², so U ≈ −U₀(1 − x²/a²) = −U₀ + U₀x²/a². The effective spring constant is 2U₀/a², so ω = √(2U₀/(ma²)).",
"expl": "Expand to second order and read off ½kx².",
"bn": "ছোট x এ U ≈ −U₀ + U₀x²/a², তাই k = 2U₀/a² ও ω = √(2U₀/(ma²))।"
},
{
"id": "CM166",
"topic": "cm",
"diff": 2,
"q": "A particle of mass m starts from rest at x = 0 and is pushed along the x-axis by a force F = F₀e^(−x/a). Its speed as x → ∞ is",
"opts": [
"F₀a/m",
"√(F₀a/m)",
"√(2F₀a/m)",
"√(F₀a/(2m))",
"2√(F₀a/m)"
],
"ans": 2,
"solve": "The total work is ∫₀^∞ F₀e^(−x/a) dx = F₀a. So ½mv² = F₀a and v = √(2F₀a/m).",
"expl": "Work-energy theorem with an integral. The option F₀a/m has the wrong units.",
"bn": "মোট কাজ F₀a, তাই ½mv² = F₀a থেকে চূড়ান্ত বেগ √(2F₀a/m)।"
},
{
"id": "CM167",
"topic": "cm",
"diff": 2,
"q": "A projectile that would have landed a distance R from its launch point explodes at the top of its path into two equal pieces. One piece falls straight down from rest. Where does the other piece land, measured from the launch point?",
"opts": [
"R",
"5R/4",
"3R/2",
"3R",
"2R"
],
"ans": 2,
"solve": "Momentum is conserved in the explosion, so the moving half has twice the original horizontal speed. Both halves take the same time to fall, which is the second half of the original flight. The moving half travels 2 × R/2 = R beyond the top point, which is at R/2. It lands at 3R/2.",
"expl": "Equivalent check. The center of mass still lands at R, so (R/2 + x)/2 = R gives x = 3R/2.",
"bn": "ভরকেন্দ্র এখনও R এ পড়ে, একটি অংশ R/2 এ পড়লে অন্যটি 3R/2 এ পড়ে।"
},
{
"id": "CM168",
"topic": "cm",
"diff": 3,
"q": "A small ball of mass m rests on top of a large ball of mass M ≫ m, with a tiny gap between them. They are dropped together from height h onto a hard floor. All collisions are elastic. About how high does the small ball rebound?",
"opts": [
"2h",
"3h",
"4h",
"9h",
"16h"
],
"ans": 3,
"solve": "Just before impact both move down at v = √(2gh). The big ball bounces up at v and meets the small ball still moving down at v. In the big ball's frame the small ball approaches at 2v and leaves at 2v, so in the ground frame it moves up at 3v. Height = (3v)²/(2g) = 9h.",
"expl": "Change to the frame of the heavy object, where it acts like a fixed wall.",
"bn": "ভারী বলের কাঠামোয় ছোট বল 2v তে আসে ও 2v তে ফেরে, মাটির সাপেক্ষে 3v, তাই উচ্চতা 9h।"
},
{
"id": "CM169",
"topic": "cm",
"diff": 3,
"q": "A particle of mass 2m collides elastically with a particle of mass m at rest. What is the largest possible angle through which the incoming particle can be deflected?",
"opts": [
"30°",
"45°",
"60°",
"90°",
"180°"
],
"ans": 0,
"solve": "In the center-of-mass frame the incoming particle keeps speed u′ = v/3, while the CM moves at V = 2v/3. Lab velocity = V + u′ with |u′| &lt; V, so the maximum angle has sin θ_max = u′/V = 1/2. θ_max = 30°.",
"expl": "General rule. For m₁ &gt; m₂, sin θ_max = m₂/m₁. A heavy particle cannot be turned through a large angle by a light one.",
"bn": "m₁ &gt; m₂ হলে আগত কণার সর্বোচ্চ বিচ্যুতি sin θ = m₂/m₁ = 1/2, অর্থাৎ 30°।"
},
{
"id": "CM170",
"topic": "cm",
"diff": 2,
"q": "A person of mass m stands at one end of a boat of mass M and length L floating at rest on still water. The person walks to the other end. Ignoring water resistance, how far does the boat move?",
"opts": [
"mL/(m + M)",
"L/2",
"ML/(m + M)",
"L",
"mL/M"
],
"ans": 0,
"solve": "No external horizontal force, so the center of mass stays fixed. The person moves L − d relative to the water and the boat moves d the other way. m(L − d) = Md gives d = mL/(m + M).",
"expl": "Limits check. M → ∞ gives 0, m → ∞ gives L.",
"bn": "ভরকেন্দ্র স্থির থাকে, তাই নৌকা mL/(m + M) দূরত্ব বিপরীত দিকে সরে।"
},
{
"id": "CM171",
"topic": "cm",
"diff": 3,
"q": "A ball dropped from height h bounces repeatedly on the floor with coefficient of restitution e = 1/2. How long after release does it come to rest?",
"opts": [
"2√(2h/g)",
"3√(2h/g)",
"4√(2h/g)",
"√(2h/g)",
"It bounces forever"
],
"ans": 1,
"solve": "Let t₀ = √(2h/g). After the n-th bounce the speed is eⁿ times the first impact speed, so each flight lasts 2eⁿt₀. Total = t₀ + 2t₀(e + e² + …) = t₀(1 + e)/(1 − e) = 3t₀.",
"expl": "Infinitely many bounces can take a finite time, because the geometric series converges.",
"bn": "অসীম সংখ্যক লাফ হলেও মোট সময় সসীম, t₀(1 + e)/(1 − e) = 3√(2h/g)।"
},
{
"id": "CM172",
"topic": "cm",
"diff": 3,
"q": "A rocket of initial mass m₀ hovers at a fixed height above the ground by ejecting gas downward at speed u relative to the rocket. How long can it hover before its mass has dropped to m₀/2?",
"opts": [
"(u/g) ln 4",
"u/g",
"(u/g) ln 2",
"u/(2g)",
"2u/g"
],
"ans": 2,
"solve": "Hovering needs thrust equal to weight, u|dm/dt| = mg. So dm/m = −(g/u)dt and m = m₀e^(−gt/u). m = m₀/2 at t = (u/g) ln 2.",
"expl": "As the rocket gets lighter, it needs less thrust, so the mass falls exponentially, not linearly.",
"bn": "ভেসে থাকতে u|dm/dt| = mg, তাই ভর সূচকীয়ভাবে কমে, অর্ধেক হতে সময় (u/g) ln 2।"
},
{
"id": "CM173",
"topic": "cm",
"diff": 3,
"q": "A rocket starts from rest in deep space and ejects exhaust at constant speed u relative to itself. At the instant its momentum is greatest, its speed is",
"opts": [
"eu",
"u",
"u/2",
"u/e",
"u ln 2"
],
"ans": 1,
"solve": "v = u ln(m₀/m), so p = mu ln(m₀/m). dp/dm = u ln(m₀/m) − u = 0 at m = m₀/e. Then v = u ln e = u.",
"expl": "Momentum is a product of a falling mass and a rising speed, so it has a maximum.",
"bn": "রকেটের ভরবেগ p = mu ln(m₀/m) সর্বোচ্চ হয় m = m₀/e তে, তখন বেগ u।"
},
{
"id": "CM174",
"topic": "cm",
"diff": 2,
"q": "An open freight car of mass M rolls without friction along a level track at speed v₀. Rain falls vertically into it, adding mass at a constant rate λ. Its speed after time t is",
"opts": [
"Mv₀/(M + λt)",
"v₀",
"v₀√(M/(M + λt))",
"v₀(M − λt)/M",
"v₀e^(−λt/M)"
],
"ans": 0,
"solve": "The rain brings no horizontal momentum, so horizontal momentum Mv₀ is conserved. (M + λt)v = Mv₀.",
"expl": "Kinetic energy is not conserved here. The rain sticks, an inelastic process.",
"bn": "অনুভূমিক ভরবেগ সংরক্ষিত, তাই (M + λt)v = Mv₀ এবং বেগ Mv₀/(M + λt)।"
},
{
"id": "CM175",
"topic": "cm",
"diff": 2,
"q": "A block of mass m moving at speed v on a frictionless surface hits a light spring of constant k attached to an identical block at rest. The maximum compression of the spring is",
"opts": [
"v√(m/(4k))",
"v√(2m/k)",
"2v√(m/k)",
"v√(m/(2k))",
"v√(m/k)"
],
"ans": 3,
"solve": "At maximum compression both blocks move at v/2. Energy stored = ½mv² − ½(2m)(v/2)² = ¼mv² = ½kx². So x = v√(m/(2k)).",
"expl": "Only the kinetic energy in the center-of-mass frame can be stored. That is ½μv² with μ = m/2.",
"bn": "সর্বোচ্চ সংকোচনে দুই ব্লকের বেগ v/2, সঞ্চিত শক্তি ¼mv² = ½kx², তাই x = v√(m/(2k))।"
},
{
"id": "CM176",
"topic": "cm",
"diff": 2,
"q": "A neutron collides elastically and head-on with a carbon-12 nucleus at rest. About what fraction of its kinetic energy does the neutron lose?",
"opts": [
"0.08",
"0.15",
"0.28",
"0.50",
"0.72"
],
"ans": 2,
"solve": "Fraction transferred = 4m₁m₂/(m₁ + m₂)² = 4(1)(12)/13² = 48/169 ≈ 0.28.",
"expl": "Equal masses transfer everything. This is why light nuclei make good moderators in reactors.",
"bn": "নিউট্রন কার্বন-12 এর সাথে সরাসরি স্থিতিস্থাপক সংঘর্ষে 48/169 ≈ 0.28 অংশ শক্তি হারায়।"
},
{
"id": "CM177",
"topic": "cm",
"diff": 2,
"q": "Car A of mass m moves north at speed v. Car B of mass 2m moves east at speed v. They collide and stick together. What fraction of the initial kinetic energy is lost?",
"opts": [
"1/3",
"4/9",
"1/2",
"5/9",
"2/3"
],
"ans": 1,
"solve": "Final momentum (2mv, mv) has magnitude √5 mv, so the final KE = 5m²v²/(2·3m) = 5mv²/6. Initial KE = ½mv² + mv² = 9mv²/6. Lost fraction = 4/9.",
"expl": "Momentum is a vector. Add components first, then compute the energy.",
"bn": "চূড়ান্ত ভরবেগ √5 mv, গতিশক্তি 5mv²/6, প্রাথমিক 3mv²/2, তাই 4/9 অংশ হারায়।"
},
{
"id": "CM178",
"topic": "cm",
"diff": 1,
"q": "The moment of inertia of a uniform solid sphere of mass M and radius R about an axis tangent to its surface is",
"opts": [
"MR²",
"2MR²/5",
"2MR²",
"3MR²/5",
"7MR²/5"
],
"ans": 4,
"solve": "By the parallel-axis theorem, I = 2MR²/5 + MR² = 7MR²/5.",
"expl": "Add Md² to the center-of-mass value.",
"bn": "সমান্তরাল অক্ষ উপপাদ্য অনুযায়ী স্পর্শক অক্ষে নিরেট গোলকের I = 2MR²/5 + MR² = 7MR²/5।"
},
{
"id": "CM179",
"topic": "cm",
"diff": 3,
"q": "A uniform thick spherical shell of mass M has outer radius R and inner radius R/2. Its moment of inertia about a diameter is",
"opts": [
"2MR²/5",
"31MR²/70",
"7MR²/15",
"8MR²/15",
"2MR²/3"
],
"ans": 1,
"solve": "For a uniform ball, I ∝ ρR⁵ and M ∝ ρR³. So I = (2/5)M(R⁵ − a⁵)/(R³ − a³). With a = R/2, I = (2/5)M(31/32)/(7/8) R² = 31MR²/70.",
"expl": "Subtract the missing inner ball. It must lie between 2/5 (solid) and 2/3 (thin shell).",
"bn": "ভেতরের গোলক বাদ দিয়ে I = (2/5)M(R⁵ − a⁵)/(R³ − a³) = 31MR²/70।"
},
{
"id": "CM180",
"topic": "cm",
"diff": 1,
"q": "The moment of inertia of a thin uniform disk of mass M and radius R about a diameter is",
"opts": [
"MR²/3",
"MR²/12",
"MR²/4",
"MR²/2",
"MR²"
],
"ans": 2,
"solve": "For a flat body the perpendicular-axis theorem gives I_x + I_y = I_z = MR²/2. By symmetry I_x = I_y = MR²/4.",
"expl": "The perpendicular-axis theorem works only for thin flat objects.",
"bn": "লম্ব অক্ষ উপপাদ্যে I_x + I_y = MR²/2, তাই ব্যাস বরাবর I = MR²/4।"
},
{
"id": "CM181",
"topic": "cm",
"diff": 1,
"q": "A thin-walled hollow cylinder rolls without slipping down an incline of angle θ. Its acceleration is",
"opts": [
"(1/3)g sin θ",
"(5/7)g sin θ",
"g sin θ",
"(2/3)g sin θ",
"(1/2)g sin θ"
],
"ans": 4,
"solve": "a = g sin θ/(1 + I/(MR²)). For a thin hoop or tube, I = MR², so a = (1/2)g sin θ.",
"expl": "The larger I/(MR²), the slower the roll.",
"bn": "পাতলা ফাঁপা সিলিন্ডারের I = MR², তাই ঢালে গড়ানোর ত্বরণ (1/2)g sin θ।"
},
{
"id": "CM182",
"topic": "cm",
"diff": 2,
"q": "What is the minimum coefficient of static friction needed for a uniform solid cylinder to roll without slipping down an incline of angle θ?",
"opts": [
"(1/2) tan θ",
"(2/7) tan θ",
"(1/3) tan θ",
"tan θ",
"(2/3) tan θ"
],
"ans": 2,
"solve": "Rolling gives a = (2/3)g sin θ. Friction f = mg sin θ − ma = (1/3)mg sin θ. Need f ≤ μmg cos θ, so μ ≥ (1/3) tan θ.",
"expl": "For a solid sphere the same steps give (2/7) tan θ.",
"bn": "নিরেট সিলিন্ডারের জন্য ঘর্ষণ (1/3)mg sin θ লাগে, তাই μ ≥ (1/3) tan θ।"
},
{
"id": "CM183",
"topic": "cm",
"diff": 3,
"q": "A cue stick hits a billiard ball of radius R with a horizontal impulse. At what height above the table must it hit for the ball to roll without slipping right away?",
"opts": [
"R",
"3R/2",
"8R/5",
"6R/5",
"7R/5"
],
"ans": 4,
"solve": "Impulse J gives v = J/m and, about the center, J(h − R) = (2/5)mR²ω. Rolling needs ω = v/R, so (h − R) = 2R/5 and h = 7R/5.",
"expl": "Hitting at the center gives sliding without spin. Hitting higher adds top spin.",
"bn": "আঘাত বিন্দু কেন্দ্রের 2R/5 উপরে, অর্থাৎ টেবিল থেকে 7R/5 উচ্চতায় হলে বল সাথে সাথে গড়ায়।"
},
{
"id": "CM184",
"topic": "cm",
"diff": 3,
"q": "A spool rests on a rough horizontal floor. A string wound around its inner axle leaves from the bottom of the axle and is pulled horizontally to the right with a small force. The spool rolls without slipping. What happens?",
"opts": [
"The spool slides to the right without rotating",
"The spool rolls to the left and the string unwinds",
"The spool rolls to the right and the string winds onto the axle",
"The spool rolls to the right and the string unwinds",
"The spool spins in place"
],
"ans": 2,
"solve": "Take torques about the contact point. The pull acts at height R − r above it and points right, so it turns the spool clockwise, which is rolling to the right. The center moves at ωR while the string end moves at only ω(R − r), so the spool catches up with the hand and the string winds up.",
"expl": "The contact point is the instantaneous axis. Torque about it tells the rolling direction at once.",
"bn": "স্পর্শবিন্দুর সাপেক্ষে টর্ক নিলে লাটাই টানের দিকে গড়ায় এবং সুতা অক্ষে পেঁচিয়ে যায়।"
},
{
"id": "CM185",
"topic": "cm",
"diff": 3,
"q": "A uniform rod of mass M and length L lies at rest on frictionless ice. A lump of putty of mass M moving at speed v perpendicular to the rod hits one end and sticks. The angular speed of the rod and putty afterward is",
"opts": [
"3v/(2L)",
"v/L",
"v/(2L)",
"3v/(4L)",
"6v/(5L)"
],
"ans": 4,
"solve": "The new center of mass is L/4 from the rod's center, which is L/4 from the putty. Angular momentum about it is Mv(L/4). I = ML²/12 + M(L/4)² + M(L/4)² = 5ML²/24. ω = (MvL/4)/(5ML²/24) = 6v/(5L).",
"expl": "Use the center of mass of the combined system as the reference point.",
"bn": "যৌথ ভরকেন্দ্রের সাপেক্ষে কৌণিক ভরবেগ MvL/4 ও I = 5ML²/24, তাই ω = 6v/(5L)।"
},
{
"id": "CM186",
"topic": "cm",
"diff": 3,
"q": "A uniform rod of mass M is pivoted at one end and held horizontal. Just after it is released, the force exerted by the pivot on the rod is",
"opts": [
"Mg/2",
"Mg/4",
"3Mg/4",
"Mg",
"0"
],
"ans": 1,
"solve": "α = 3g/(2L), so the center of mass accelerates down at αL/2 = 3g/4. Mg − N = M(3g/4) gives N = Mg/4 upward.",
"expl": "Newton's second law for the center of mass, using the angular acceleration from torque.",
"bn": "ভরকেন্দ্রের ত্বরণ 3g/4, তাই কব্জার বল Mg − 3Mg/4 = Mg/4।"
},
{
"id": "CM187",
"topic": "cm",
"diff": 3,
"q": "A uniform disk of radius R spins about its horizontal axis at angular speed ω₀ with its center at rest. It is lowered gently onto a rough horizontal floor. When it finally rolls without slipping, the speed of its center is",
"opts": [
"ω₀R/2",
"ω₀R/4",
"ω₀R",
"2ω₀R/3",
"ω₀R/3"
],
"ans": 4,
"solve": "Angular momentum about a fixed point on the floor is conserved, since friction acts through that line and gravity and the normal force give cancelling torques. ½MR²ω₀ = ½MR²(v/R) + MvR, so v = ω₀R/3.",
"expl": "Choose a point on the floor so friction has no torque.",
"bn": "মেঝের বিন্দুর সাপেক্ষে কৌণিক ভরবেগ সংরক্ষিত, তাই ½MR²ω₀ = (3/2)MRv এবং v = ω₀R/3।"
},
{
"id": "CM188",
"topic": "cm",
"diff": 3,
"q": "A uniform solid cylinder lies on a horizontal plank. The plank is pulled forward with constant acceleration A, and the cylinder rolls on it without slipping. The acceleration of the cylinder's center relative to the ground is",
"opts": [
"2A/3",
"A/3",
"A",
"A/2",
"A/4"
],
"ans": 1,
"solve": "Friction f drives the center forward, f = Ma. It also spins the cylinder backward, fR = (MR²/2)α. No slipping means A = a + αR. So f = M(A − a)/2 = Ma, giving a = A/3.",
"expl": "Write the no-slip condition relative to the moving plank, not the ground.",
"bn": "তক্তার সাপেক্ষে না পিছলানোর শর্ত A = a + αR থেকে সিলিন্ডারের কেন্দ্রের ত্বরণ A/3।"
},
{
"id": "CM189",
"topic": "cm",
"diff": 3,
"q": "A uniform rod of length L swings as a physical pendulum about a horizontal axis through a point a distance d from its center. For what d is the period smallest?",
"opts": [
"L/12",
"L/2",
"L/3",
"L/(2√3)",
"L/4"
],
"ans": 3,
"solve": "T = 2π√((L²/12 + d²)/(gd)). Minimize f(d) = L²/(12d) + d. f′ = 0 gives d² = L²/12, so d = L/(2√3) ≈ 0.29L.",
"expl": "The minimum period occurs when d equals the radius of gyration about the center.",
"bn": "T² ∝ (L²/12 + d²)/d সর্বনিম্ন হয় d = L/(2√3) তে, যা ঘূর্ণন ব্যাসার্ধ।"
},
{
"id": "CM190",
"topic": "cm",
"diff": 2,
"q": "Four identical thin rods, each of length a, form a square frame of total mass M. Its moment of inertia about an axis through its center perpendicular to its plane is",
"opts": [
"Ma²/2",
"Ma²/4",
"Ma²/6",
"2Ma²/3",
"Ma²/3"
],
"ans": 4,
"solve": "Each rod has mass M/4 and its center is a/2 from the axis. I_rod = (M/4)(a²/12 + a²/4) = (M/4)(a²/3). Four rods give Ma²/3.",
"expl": "Use the parallel-axis theorem on each rod.",
"bn": "প্রতিটি দণ্ডে সমান্তরাল অক্ষ উপপাদ্য লাগিয়ে চারটি যোগ করলে I = Ma²/3।"
},
{
"id": "CM191",
"topic": "cm",
"diff": 2,
"q": "A uniform horizontal beam of mass m is hinged to a wall at one end. A cable from the other end to the wall makes 30° with the beam. The tension in the cable is",
"opts": [
"mg/2",
"mg/√3",
"2mg",
"√3 mg",
"mg"
],
"ans": 4,
"solve": "Torques about the hinge give T sin 30° × L = mg × L/2. So T = mg/(2 × 1/2) = mg.",
"expl": "Take torques about the hinge to remove the unknown hinge force.",
"bn": "কব্জার সাপেক্ষে টর্ক নিলে T sin 30° L = mgL/2, তাই টান mg।"
},
{
"id": "CM192",
"topic": "cm",
"diff": 2,
"q": "A uniform cube rests on a rough board. The coefficient of static friction is 0.8. One end of the board is slowly raised. Which happens first?",
"opts": [
"The cube tips over at 45°",
"The cube tips when tan θ = 0.8",
"It tips and slides together at 45°",
"The cube slides when tan θ = 0.8",
"The cube slides when tan θ = 1"
],
"ans": 3,
"solve": "Sliding starts at tan θ = μ = 0.8. Tipping starts when the weight's line passes the lower edge, tan θ = 1. Since 0.8 &lt; 1, it slides first.",
"expl": "A cube tips at 45°. It slides first if μ &lt; 1.",
"bn": "পিছলানো শুরু হয় tan θ = 0.8 এ আর উল্টানো tan θ = 1 এ, তাই ঘনকটি আগে পিছলায়।"
},
{
"id": "CM193",
"topic": "cm",
"diff": 1,
"q": "A pendulum clock is taken to the Moon, where g is one sixth of its Earth value. Its period is multiplied by",
"opts": [
"1/6",
"1",
"6",
"1/√6",
"√6"
],
"ans": 4,
"solve": "T = 2π√(L/g). Dividing g by 6 multiplies T by √6.",
"expl": "Weaker gravity means slower swings.",
"bn": "চাঁদে g এক-ষষ্ঠাংশ, তাই দোলনকাল √6 গুণ।"
},
{
"id": "CM194",
"topic": "cm",
"diff": 2,
"q": "A liquid fills a U-tube of uniform cross section. The total length of the liquid column is ℓ. If the liquid is disturbed, its period of oscillation is",
"opts": [
"2π√(ℓ/(4g))",
"2π√(ℓ/g)",
"π√(ℓ/(4g))",
"2π√(ℓ/(2g))",
"2π√(2ℓ/g)"
],
"ans": 3,
"solve": "If one side rises by x, the height difference is 2x, giving a restoring force 2ρAgx. The moving mass is ρAℓ. ω² = 2g/ℓ, so T = 2π√(ℓ/(2g)).",
"expl": "Count the height difference as 2x, not x.",
"bn": "এক পাশে x উঠলে উচ্চতার পার্থক্য 2x, তাই ω² = 2g/ℓ এবং T = 2π√(ℓ/(2g))।"
},
{
"id": "CM195",
"topic": "cm",
"diff": 2,
"q": "A vertical cylinder of height h floats upright in water with a depth d submerged. Pushed down slightly and released, it bobs with angular frequency",
"opts": [
"√(2g/d)",
"√(g/h)",
"√(g/d)",
"√(g/(2d))",
"2√(g/d)"
],
"ans": 2,
"solve": "Extra depth x adds buoyancy ρ_w gAx. The mass is ρ_w Ad, since it floats. ω² = g/d.",
"expl": "Just like a spring with mg = kd, giving ω² = k/m = g/d. Ignore the added mass of water.",
"bn": "ভাসমান সিলিন্ডারের mg = ρgAd, তাই অতিরিক্ত প্লবতা থেকে ω = √(g/d)।"
},
{
"id": "CM196",
"topic": "cm",
"diff": 2,
"q": "A simple pendulum of length L hangs in a car that accelerates horizontally with constant acceleration a. Its period of small oscillations is",
"opts": [
"2π√(L/(g + a))",
"2π√(L/√(g² + a²))",
"2π√(L/g)",
"2π√(L/√(g² − a²))",
"2π√(L/(g − a))"
],
"ans": 1,
"solve": "In the car's frame the effective gravity is g − a (vector), with magnitude √(g² + a²). T = 2π√(L/g_eff).",
"expl": "The pendulum hangs along the effective gravity and oscillates about that direction.",
"bn": "গাড়ির কাঠামোয় কার্যকর অভিকর্ষ √(g² + a²), তাই দোলনকাল 2π√(L/√(g² + a²))।"
},
{
"id": "CM197",
"topic": "cm",
"diff": 3,
"q": "A uniform solid cylinder of radius r rolls without slipping inside a fixed cylindrical bowl of radius R. The angular frequency of its small oscillations about the bottom is",
"opts": [
"√(g/(2(R − r)))",
"√(2g/(3(R − r)))",
"√(g/(R − r))",
"√(5g/(7(R − r)))",
"√(g/R)"
],
"ans": 1,
"solve": "The center moves on a circle of radius R − r with speed v = (R − r)φ̇. Rolling KE = ½mv² + ½(½mr²)(v/r)² = ¾mv². PE ≈ ½mg(R − r)φ². ω² = mg(R − r)/(³⁄₂ m(R − r)²) = 2g/(3(R − r)).",
"expl": "Rolling adds an effective mass factor 1 + I/(mr²) = 3/2.",
"bn": "গড়ানোর ফলে কার্যকর ভর 3/2 গুণ, তাই ω = √(2g/(3(R − r)))।"
},
{
"id": "CM198",
"topic": "cm",
"diff": 3,
"q": "Three identical masses m slide on a frictionless circular hoop. Each neighboring pair is joined by an identical spring of constant k along the hoop. Besides the zero-frequency rotation mode, the normal-mode angular frequencies are",
"opts": [
"√(2k/m), twice",
"√(2k/m) and √(6k/m)",
"√(k/m), once",
"√(3k/m), twice",
"√(k/m) and √(3k/m)"
],
"ans": 3,
"solve": "m ẍᵢ = −k(2xᵢ − xᵢ₊₁ − xᵢ₋₁). For a ring of N masses the eigenvalues are 2k(1 − cos(2πj/N)). With N = 3 these are 0, 3k, 3k, so ω = √(3k/m), doubly degenerate.",
"expl": "Check by hand. The displacements (1, −1, 0) and (1, 1, −2) both give ω² = 3k/m, and (1, 1, 1) is the free rotation.",
"bn": "বৃত্তে তিনটি ভর ও তিনটি স্প্রিং থাকলে শূন্য ছাড়া দুটি সমান কম্পাঙ্ক √(3k/m)।"
},
{
"id": "CM199",
"topic": "cm",
"diff": 3,
"q": "A double pendulum has two equal point masses and two equal massless rods of length l. The angular frequency of its lower normal mode of small oscillation is",
"opts": [
"√(2g/l)",
"√((2 − √2)g/l)",
"√(g/l)",
"√((2 + √2)g/l)",
"√(g/(2l))"
],
"ans": 1,
"solve": "Linearized, 2θ̈₁ + θ̈₂ = −2(g/l)θ₁ and θ̈₁ + θ̈₂ = −(g/l)θ₂. With x = ω²l/g, det = (2 − 2x)(1 − x) − x² = x² − 4x + 2 = 0, so x = 2 ± √2. The lower mode has ω² = (2 − √2)g/l.",
"expl": "The slow mode is slower than a single pendulum, the fast mode faster. In the slow mode both masses swing the same way.",
"bn": "সমান দ্বৈত দোলকের নিম্ন মোডে ω² = (2 − √2)g/l, x² − 4x + 2 = 0 সমীকরণ থেকে।"
},
{
"id": "CM200",
"topic": "cm",
"diff": 1,
"q": "The amplitude of a damped oscillator falls to half its initial value in 10 cycles. After 20 cycles, its energy is what fraction of the initial energy?",
"opts": [
"1/16",
"1/8",
"1/4",
"1/2",
"3/4"
],
"ans": 0,
"solve": "After 20 cycles the amplitude is (1/2)² = 1/4. Energy ∝ amplitude², so it is 1/16.",
"expl": "Energy decays twice as fast (in exponent) as amplitude.",
"bn": "20 চক্রে বিস্তার 1/4, শক্তি বিস্তারের বর্গের সমানুপাতিক, তাই 1/16।"
},
{
"id": "CM201",
"topic": "cm",
"diff": 3,
"q": "An oscillator obeys mẍ + bẋ + kx = F₀ cos ωt, with ω₀ = √(k/m). The steady-state amplitude is largest at the driving frequency",
"opts": [
"√(ω₀² − b²/(2m²))",
"√(ω₀² − b²/(4m²))",
"ω₀",
"√(ω₀² − b²/m²)",
"√(ω₀² + b²/(2m²))"
],
"ans": 0,
"solve": "Amplitude = (F₀/m)/√((ω₀² − ω²)² + (bω/m)²). Minimizing the denominator in ω² gives ω² = ω₀² − b²/(2m²).",
"expl": "Three frequencies differ, ω₀ (natural), √(ω₀² − b²/4m²) (free damped), √(ω₀² − b²/2m²) (amplitude peak).",
"bn": "চালিত অবমন্দিত দোলকের বিস্তার সর্বোচ্চ হয় ω² = ω₀² − b²/(2m²) এ, যা ω₀ এর চেয়ে কম।"
},
{
"id": "CM202",
"topic": "cm",
"diff": 2,
"q": "An undamped mass on a spring with natural frequency ω₀ is driven by F₀ cos ωt with ω ≫ ω₀. In the steady state, the displacement",
"opts": [
"has amplitude about F₀/(mω²) and is in phase with the force",
"has amplitude about F₀/k and is in phase with the force",
"has amplitude about F₀/(mω²) and is opposite in phase to the force",
"has amplitude about F₀/(mωω₀) and lags the force by 90°",
"grows without limit"
],
"ans": 2,
"solve": "x = (F₀/m) cos ωt/(ω₀² − ω²). For ω ≫ ω₀ the denominator is about −ω², so x ≈ −(F₀/(mω²)) cos ωt, opposite to the force.",
"expl": "At high frequency the spring hardly matters. The mass responds like a free mass, with acceleration in phase with the force, so displacement is opposite.",
"bn": "উচ্চ কম্পাঙ্কে স্প্রিং প্রায় অকার্যকর, সরণ ≈ F₀/(mω²) এবং বলের বিপরীত দশায়।"
},
{
"id": "CM203",
"topic": "cm",
"diff": 1,
"q": "In simple harmonic motion the maximum speed is 2 m/s and the maximum acceleration is 8 m/s². The amplitude is",
"opts": [
"0.1 m",
"0.2 m",
"0.25 m",
"0.4 m",
"0.5 m"
],
"ans": 4,
"solve": "v_max = Aω and a_max = Aω². So ω = 8/2 = 4 rad/s and A = v_max/ω = 0.5 m.",
"expl": "A = v_max²/a_max.",
"bn": "v_max = Aω, a_max = Aω², তাই A = v²/a = 4/8 = 0.5 m।"
},
{
"id": "CM204",
"topic": "cm",
"diff": 3,
"q": "A particle's motion in a plane is x = A cos ωt, y = A cos 2ωt. Its path is",
"opts": [
"an ellipse",
"a straight line segment",
"a figure eight",
"an arc of a parabola",
"a circle"
],
"ans": 3,
"solve": "cos 2ωt = 2cos²ωt − 1, so y = 2x²/A − A, with |x| ≤ A. The particle moves back and forth along an arc of a parabola.",
"expl": "With y = A sin 2ωt instead you get a figure eight. The phase matters for Lissajous figures.",
"bn": "cos 2ωt = 2cos²ωt − 1 থেকে y = 2x²/A − A, তাই পথটি অধিবৃত্তের একটি অংশ।"
},
{
"id": "CM205",
"topic": "cm",
"diff": 3,
"q": "A block of mass M hangs from a uniform spring of constant k and mass m<sub>s</sub>. Accounting for the spring's mass, the angular frequency of oscillation is approximately",
"opts": [
"√(k/(M + m<sub>s</sub>/3))",
"√(k/(M − m<sub>s</sub>/3))",
"√(k/(M + m<sub>s</sub>))",
"√(k/(M + m<sub>s</sub>/2))",
"√(k/M)"
],
"ans": 0,
"solve": "A spring element at fraction y/L of the length moves at speed vy/L. Its KE is ∫₀ᴸ ½(m<sub>s</sub>/L)(vy/L)² dy = ½(m<sub>s</sub>/3)v². So the effective mass is M + m<sub>s</sub>/3.",
"expl": "One third of the spring's mass adds to the load.",
"bn": "স্প্রিংয়ের ভরের এক-তৃতীয়াংশ কার্যকর ভরে যোগ হয়, তাই ω ≈ √(k/(M + m<sub>s</sub>/3))।"
},
{
"id": "CM206",
"topic": "cm",
"diff": 1,
"q": "The length of a simple pendulum is increased by 2%. Its period increases by about",
"opts": [
"1%",
"1.4%",
"2%",
"2.8%",
"4%"
],
"ans": 0,
"solve": "T ∝ L^(1/2), so ΔT/T = ½ΔL/L = 1%.",
"expl": "For y ∝ xⁿ, small fractional changes obey Δy/y = n Δx/x.",
"bn": "T ∝ √L, তাই দৈর্ঘ্য 2% বাড়লে দোলনকাল প্রায় 1% বাড়ে।"
},
{
"id": "CM207",
"topic": "cm",
"diff": 3,
"q": "A pendulum clock keeps perfect time at sea level. It is moved to a mountain top 3.2 km above sea level (Earth's radius is 6400 km). About how much time does it lose per day?",
"opts": [
"4 s",
"22 s",
"43 s",
"86 s",
"173 s"
],
"ans": 2,
"solve": "g ∝ 1/(R + h)², so T ∝ (R + h)/R. ΔT/T = h/R = 3.2/6400 = 5 × 10⁻⁴. In one day, 86 400 s × 5 × 10⁻⁴ ≈ 43 s.",
"expl": "Small changes, linear order. T ∝ 1/√g and g ∝ r⁻² give T ∝ r.",
"bn": "উচ্চতায় T ∝ (R + h), ΔT/T = h/R = 5 × 10⁻⁴, তাই দিনে প্রায় 43 s পিছিয়ে যায়।"
},
{
"id": "CM208",
"topic": "cm",
"diff": 3,
"q": "A particle moves under the central force F = −kr (a three-dimensional isotropic oscillator). Its orbit is nearly circular. The ratio of the frequency of its small radial oscillations to its orbital angular frequency is",
"opts": [
"1",
"√3",
"√2",
"1/2",
"2"
],
"ans": 4,
"solve": "For a power-law force F ∝ −rⁿ, ω_r = √(n + 3) ω_orbit. With n = 1, ω_r = 2ω_orbit. Check. The orbit is a centered ellipse, so r reaches a maximum twice per revolution.",
"expl": "For gravity (n = −2) the ratio is 1, so the orbit closes with one radial oscillation per turn.",
"bn": "F = −kr বলে কক্ষপথ কেন্দ্রিক উপবৃত্ত, প্রতি আবর্তনে r দুইবার সর্বোচ্চ হয়, তাই অনুপাত 2।"
},
{
"id": "CM209",
"topic": "cm",
"diff": 3,
"q": "A bead slides without friction on a circular hoop of radius R that spins about its vertical diameter at angular speed ω, with ω² = 2g/R. The bead rests at its off-bottom equilibrium. The angular frequency of small oscillations of the bead about that point is",
"opts": [
"√2 ω",
"ω",
"(√3/2)ω",
"ω/2",
"ω/√2"
],
"ans": 2,
"solve": "In the rotating frame U(θ) = −mgR cos θ − ½mω²R² sin²θ. At equilibrium cos θ₀ = g/(ω²R) = 1/2. U″(θ₀) = mω²R² sin²θ₀, so ω_osc² = ω² sin²θ₀ = (3/4)ω².",
"expl": "For small oscillations ω² = U″/(mR²) at the minimum of the effective potential.",
"bn": "ঘূর্ণায়মান কাঠামোর কার্যকর বিভব থেকে ক্ষুদ্র দোলনের কম্পাঙ্ক ω sin θ₀ = (√3/2)ω।"
},
{
"id": "CM210",
"topic": "cm",
"diff": 2,
"q": "A torsion pendulum consists of a uniform disk on a thin wire. The disk is replaced by a thin ring of the same mass and radius. The period is multiplied by",
"opts": [
"√2",
"1",
"1/2",
"2",
"1/√2"
],
"ans": 0,
"solve": "T = 2π√(I/κ). I goes from MR²/2 to MR², so T is multiplied by √2.",
"expl": "The wire's torsion constant κ is unchanged.",
"bn": "চাকতির বদলে একই ভর ও ব্যাসার্ধের রিং দিলে I দ্বিগুণ, দোলনকাল √2 গুণ।"
},
{
"id": "CM211",
"topic": "cm",
"diff": 1,
"q": "A simple pendulum has a mass m on a rod of length l. Its angle from the downward vertical is θ. Its Lagrangian is",
"opts": [
"½ml²θ̇² − mgl cos θ",
"½ml²θ̇² + mgl cos θ",
"ml²θ̇² − mgl(1 − cos θ)",
"½mlθ̇² + mgl cos θ",
"½ml²θ̇² + mgl sin θ"
],
"ans": 1,
"solve": "T = ½m(lθ̇)². Height below the pivot is l cos θ, so V = −mgl cos θ. L = T − V = ½ml²θ̇² + mgl cos θ.",
"expl": "Check that θ = 0 is a minimum of V, so the potential must be −mgl cos θ.",
"bn": "সরল দোলকে V = −mgl cos θ, তাই L = ½ml²θ̇² + mgl cos θ।"
},
{
"id": "CM212",
"topic": "cm",
"diff": 3,
"q": "A bead slides without friction on a straight rod that rotates in a horizontal plane about one end at constant angular speed ω. With r the bead's distance from the axis, which quantity is conserved?",
"opts": [
"½mṙ²",
"½mṙ² − ½mω²r²",
"½m(ṙ² + ω²r²)",
"mr²ω",
"mṙ"
],
"ans": 1,
"solve": "L = ½m(ṙ² + ω²r²) has no explicit time dependence, so the Hamiltonian H = p_rṙ − L = ½mṙ² − ½mω²r² is conserved. The kinetic energy is not, because the rod does work on the bead.",
"expl": "H is conserved when L has no explicit t, but H need not equal the energy when constraints move.",
"bn": "ঘূর্ণায়মান দণ্ডে শক্তি সংরক্ষিত নয়, তবে হ্যামিল্টনিয়ান ½mṙ² − ½mω²r² সংরক্ষিত।"
},
{
"id": "CM213",
"topic": "cm",
"diff": 3,
"q": "A particle of mass m slides without friction on the inner surface of a cone whose axis is vertical, whose vertex points down, and whose half-angle is α. Using cylindrical coordinates (r, φ, z) with z = r cot α on the surface, the Lagrangian is",
"opts": [
"½m(ṙ² + r²φ̇²) − mgr cot α",
"½m(ṙ²/cos²α + r²φ̇²) − mgr tan α",
"½m(ṙ²/sin²α + r²φ̇² sin²α) − mgr cot α",
"½m(ṙ²/sin²α + r²φ̇²) + mgr cot α",
"½m(ṙ²/sin²α + r²φ̇²) − mgr cot α"
],
"ans": 4,
"solve": "On the cone ż = ṙ cot α, so ṙ² + ż² = ṙ²(1 + cot²α) = ṙ²/sin²α. T = ½m(ṙ²/sin²α + r²φ̇²). V = mgz = mgr cot α. L = T − V.",
"expl": "Write the speed in the free coordinates first, then subtract V. Note that φ is cyclic, so p_φ = mr²φ̇ is conserved.",
"bn": "শঙ্কুর উপর ż = ṙ cot α, তাই L = ½m(ṙ²/sin²α + r²φ̇²) − mgr cot α।"
},
{
"id": "CM214",
"topic": "cm",
"diff": 2,
"q": "A spherical pendulum has a mass m on a light rod of length l. θ is the angle from the downward vertical and φ the azimuthal angle. The conserved momentum conjugate to φ is",
"opts": [
"ml²φ̇",
"ml² sin²θ φ̇",
"ml² cos²θ φ̇",
"ml²θ̇",
"ml² sin θ φ̇"
],
"ans": 1,
"solve": "T = ½ml²(θ̇² + sin²θ φ̇²) and V = −mgl cos θ. φ does not appear in L, so p_φ = ∂L/∂φ̇ = ml² sin²θ φ̇ is conserved.",
"expl": "It is the vertical component of angular momentum, m(l sin θ)²φ̇.",
"bn": "গোলকীয় দোলকে φ চক্রীয়, তাই p_φ = ml² sin²θ φ̇ (উল্লম্ব কৌণিক ভরবেগ) সংরক্ষিত।"
},
{
"id": "CM215",
"topic": "cm",
"diff": 3,
"q": "A puck of mass m moves on a frictionless table, tied to a string that passes through a small hole and holds a hanging mass M below. The puck moves in a circle of radius r₀. If disturbed slightly, r oscillates about r₀ with angular frequency",
"opts": [
"√(g/r₀)",
"√(Mg/((M + m)r₀))",
"√(3Mg/(mr₀))",
"√(2Mg/((M + m)r₀))",
"√(3Mg/((M + m)r₀))"
],
"ans": 4,
"solve": "L = ½(M + m)ṙ² + ½mr²θ̇² − Mgr. With ℓ = mr²θ̇ conserved, U_eff = ℓ²/(2mr²) + Mgr. The circular orbit has ℓ²/(mr₀³) = Mg. U_eff″ = 3ℓ²/(mr₀⁴) = 3Mg/r₀. Both masses move with ṙ, so ω² = 3Mg/((M + m)r₀).",
"expl": "Effective potential, second derivative, divided by the true inertia for the r motion, M + m.",
"bn": "কার্যকর বিভবের দ্বিতীয় অন্তরজ 3Mg/r₀ এবং জড়তা M + m, তাই ω = √(3Mg/((M + m)r₀))।"
},
{
"id": "CM216",
"topic": "cm",
"diff": 3,
"q": "A free relativistic particle has Lagrangian L = −mc²√(1 − v²/c²). Its Hamiltonian, in terms of the canonical momentum p, is",
"opts": [
"pc",
"mc²√(1 + p/(mc))",
"p²/(2m)",
"√(p²c² + m²c⁴)",
"√(p²c² − m²c⁴)"
],
"ans": 3,
"solve": "p = ∂L/∂v = γmv. H = pv − L = γmv² + mc²/γ = γmc². Writing γmc² in terms of p gives √(p²c² + m²c⁴).",
"expl": "The Legendre transform gives the total energy, rest energy included.",
"bn": "L = −mc²√(1 − v²/c²) থেকে p = γmv এবং H = γmc² = √(p²c² + m²c⁴)।"
},
{
"id": "CM217",
"topic": "cm",
"diff": 2,
"q": "Which Lagrangian gives exactly the same equation of motion as L₀ = ½mẋ² − ½kx²? (a is a nonzero constant.)",
"opts": [
"L₀ + ax",
"L₀ + atx",
"L₀ + axẋ",
"L₀ + aẋ²",
"L₀ + ax²"
],
"ans": 2,
"solve": "axẋ = d(ax²/2)/dt is a total time derivative, which never changes the Euler-Lagrange equations. The others add a force, a mass, or a spring constant.",
"expl": "Adding dF(q, t)/dt to L leaves the equations of motion unchanged.",
"bn": "axẋ = d(ax²/2)/dt একটি পূর্ণ সময় অন্তরজ, তাই গতির সমীকরণ বদলায় না।"
},
{
"id": "CM218",
"topic": "cm",
"diff": 3,
"q": "A harmonic oscillator of mass m and angular frequency ω has energy E. The area enclosed by its trajectory in the (x, p) phase plane is",
"opts": [
"πE/(2ω)",
"2πE/ω",
"πE/ω",
"E/ω",
"4πE/ω"
],
"ans": 1,
"solve": "p²/(2m) + ½mω²x² = E is an ellipse with semi-axes √(2mE) in p and √(2E/(mω²)) in x. Area = π√(2mE)√(2E/(mω²)) = 2πE/ω.",
"expl": "This area is the action J = ∮p dx. Setting it equal to nh gives the old quantum rule E = nħω.",
"bn": "দশা-তলে দোলকের পথ একটি উপবৃত্ত, ক্ষেত্রফল π√(2mE)√(2E/(mω²)) = 2πE/ω।"
},
{
"id": "CM219",
"topic": "cm",
"diff": 2,
"q": "A ball is thrown straight up and moves under uniform gravity. Its path in the phase plane of height z and momentum p is",
"opts": [
"a hyperbola",
"a parabola",
"an ellipse",
"a circle",
"a straight line"
],
"ans": 1,
"solve": "Energy conservation gives p²/(2m) + mgz = E, so z = E/(mg) − p²/(2m²g). This is a parabola opening downward in z.",
"expl": "Phase-space curves are level curves of the Hamiltonian.",
"bn": "p²/(2m) + mgz = E থেকে z বনাম p একটি অধিবৃত্ত।"
},
{
"id": "CM220",
"topic": "cm",
"diff": 2,
"q": "For a coordinate q and its conjugate momentum p, the Poisson bracket {q², p} equals",
"opts": [
"1",
"2q",
"0",
"2p",
"q²"
],
"ans": 1,
"solve": "{f, g} = (∂f/∂q)(∂g/∂p) − (∂f/∂p)(∂g/∂q) = (2q)(1) − 0 = 2q.",
"expl": "{f(q), p} = f′(q), just as the quantum commutator [f(x), p] = iħf′(x).",
"bn": "পয়সন ব্র্যাকেট {q², p} = (∂q²/∂q)(∂p/∂p) = 2q।"
},
{
"id": "CM221",
"topic": "cm",
"diff": 1,
"q": "How many degrees of freedom does a rigid body have when one of its points is held fixed but it is otherwise free to turn?",
"opts": [
"1",
"2",
"3",
"5",
"6"
],
"ans": 2,
"solve": "A free rigid body has 6 (3 translation, 3 rotation). Fixing a point removes the 3 translations, leaving 3 (for example, the Euler angles).",
"expl": "A spinning top with its tip fixed needs three Euler angles.",
"bn": "একটি বিন্দু স্থির রাখলে দৃঢ় বস্তুর শুধু 3টি ঘূর্ণন স্বাধীনতা থাকে।"
},
{
"id": "CM222",
"topic": "cm",
"diff": 3,
"q": "A pendulum bob of mass m on a light rod of length l hangs from a block of mass M that slides without friction on a horizontal rail. The angular frequency of small oscillations is",
"opts": [
"√(g(M + m)/(Ml))",
"√(gm/(Ml))",
"√(gM/((M + m)l))",
"√(g/l)",
"√(g(M + m)/(ml))"
],
"ans": 0,
"solve": "Horizontal momentum is conserved, so (M + m)ẋ + mlθ̇ = 0 for small θ. Substituting into T = ½(M + m)ẋ² + mlẋθ̇ + ½ml²θ̇² gives T = ½ml²θ̇² M/(M + m). With V = ½mglθ², ω² = g(M + m)/(Ml).",
"expl": "Limit M → ∞ must give √(g/l). The recoiling support makes the swing faster.",
"bn": "অনুভূমিক ভরবেগ সংরক্ষণ ব্যবহার করলে দোলনের কম্পাঙ্ক √(g(M + m)/(Ml)), M → ∞ এ √(g/l)।"
},
{
"id": "CM223",
"topic": "cm",
"diff": 3,
"q": "A particle of mass m in a potential V(r) is described in a frame rotating with constant angular velocity ω. In terms of the canonical momentum p in that frame, the Hamiltonian is",
"opts": [
"p²/(2m) + V",
"p²/(2m) + V + ω·(r × p)",
"p²/(2m) + V − ω·(r × p)",
"p²/(2m) + V + ½m|ω × r|²",
"p²/(2m) + V − ½m|ω × r|²"
],
"ans": 2,
"solve": "L = ½m(ṙ + ω × r)² − V gives p = m(ṙ + ω × r). Then H = p·ṙ − L = p²/(2m) − p·(ω × r) + V = p²/(2m) + V − ω·(r × p).",
"expl": "In a rotating frame H = H_inertial − ω·L. The centrifugal term is hidden inside p.",
"bn": "ঘূর্ণায়মান কাঠামোয় H = p²/(2m) + V − ω·(r × p), অর্থাৎ H − ω·L।"
},
{
"id": "CM224",
"topic": "cm",
"diff": 2,
"q": "The Moon orbits Earth at about 60 Earth radii with a period of about 27 days. Using these values, a satellite with a period of 1 day orbits at about",
"opts": [
"0.43 Earth radii",
"2.2 Earth radii",
"4.5 Earth radii",
"6.7 Earth radii",
"11.5 Earth radii"
],
"ans": 3,
"solve": "Kepler's third law gives r ∝ T^(2/3). r = 60 × (1/27)^(2/3) = 60/9 ≈ 6.7 Earth radii.",
"expl": "Choose numbers that make the power easy, 27^(2/3) = 9. The real geostationary radius is 6.6 Earth radii.",
"bn": "কেপলারের তৃতীয় সূত্রে r ∝ T^(2/3), তাই r = 60/27^(2/3) = 60/9 ≈ 6.7 পৃথিবী ব্যাসার্ধ।"
},
{
"id": "CM225",
"topic": "cm",
"diff": 3,
"q": "A spacecraft moves from a circular orbit of radius R to one of radius 4R by a Hohmann transfer, half of an ellipse touching both circles. The transfer takes about how many periods of the inner circular orbit?",
"opts": [
"2.0",
"2.8",
"4.0",
"5.6",
"8.0"
],
"ans": 0,
"solve": "The transfer ellipse has semi-major axis a = (R + 4R)/2 = 5R/2. Its period is T_R(5/2)^(3/2) ≈ 3.95 T_R. Half of it is about 2.0 T_R.",
"expl": "Period depends only on the semi-major axis.",
"bn": "স্থানান্তর উপবৃত্তের a = 5R/2, পর্যায়কাল (5/2)^(3/2)T ≈ 3.95T, অর্ধেক প্রায় 2.0T।"
},
{
"id": "CM226",
"topic": "cm",
"diff": 1,
"q": "A satellite is in a circular orbit. By what factor must its speed be increased, by a short tangential burn, so that it just escapes?",
"opts": [
"2<sup>1/4</sup>",
"√2",
"√3",
"4",
"2"
],
"ans": 1,
"solve": "Circular speed is √(GM/r) and escape speed is √(2GM/r). The ratio is √2.",
"expl": "Escape speed at any radius is √2 times the circular speed there.",
"bn": "মুক্তিবেগ বৃত্তাকার বেগের √2 গুণ।"
},
{
"id": "CM227",
"topic": "cm",
"diff": 3,
"q": "A satellite in a low circular orbit feels a weak atmospheric drag. Over many orbits, the satellite",
"opts": [
"keeps a constant speed and orbit",
"speeds up and spirals outward",
"slows down and spirals outward",
"speeds up and spirals inward",
"slows down and spirals inward"
],
"ans": 3,
"solve": "For a circular orbit E = −K = −GMm/(2r). Drag removes energy, so E falls, r shrinks, and K = −E grows. Gravity does more positive work than the drag removes.",
"expl": "The drag paradox follows from the virial theorem, K = −E.",
"bn": "বাতাসের টানে শক্তি কমে, কক্ষপথ ছোট হয় এবং K = −E বলে উপগ্রহের বেগ বাড়ে।"
},
{
"id": "CM228",
"topic": "cm",
"diff": 1,
"q": "A comet's closest and farthest distances from the Sun are 2 AU and 8 AU. The eccentricity of its orbit is",
"opts": [
"0.25",
"0.33",
"0.4",
"0.5",
"0.6"
],
"ans": 4,
"solve": "e = (r_max − r_min)/(r_max + r_min) = 6/10 = 0.6.",
"expl": "r_min = a(1 − e) and r_max = a(1 + e).",
"bn": "উৎকেন্দ্রিকতা e = (8 − 2)/(8 + 2) = 0.6।"
},
{
"id": "CM229",
"topic": "cm",
"diff": 3,
"q": "A planet moves on an ellipse with semi-major axis a and eccentricity e = 1/3 around a star of mass M. Its speed at perihelion is how many times √(GM/a)?",
"opts": [
"√2",
"1",
"2",
"4/3",
"2/3"
],
"ans": 0,
"solve": "The vis-viva equation gives v² = GM(2/r − 1/a). At perihelion r = a(1 − e) = 2a/3, so v² = GM(3/a − 1/a) = 2GM/a. v = √2 √(GM/a).",
"expl": "The general result is v_p² = (GM/a)(1 + e)/(1 − e).",
"bn": "ভিস-ভিভা সূত্রে পেরিহেলিয়নে v² = GM(2/r − 1/a) = 2GM/a, তাই বেগ √2 গুণ।"
},
{
"id": "CM230",
"topic": "cm",
"diff": 3,
"q": "An object is released from rest at distance r from a point mass M and falls straight in. The fall time is what fraction of the period of a circular orbit of radius r?",
"opts": [
"1/8",
"1/(4√2)",
"1/4",
"1/(2√2)",
"1/2"
],
"ans": 1,
"solve": "Radial fall is a degenerate ellipse (e → 1) with semi-major axis r/2. Its period is T(1/2)^(3/2) = T/(2√2), and the fall is half an orbit, so t = T/(4√2) ≈ 0.18T.",
"expl": "Use Kepler's third law on a squashed ellipse. No integral needed.",
"bn": "সরলরেখায় পতনকে a = r/2 এর চ্যাপ্টা উপবৃত্ত ধরলে সময় T/(4√2)।"
},
{
"id": "CM231",
"topic": "cm",
"diff": 2,
"q": "In Rutherford scattering, the number of alpha particles per unit solid angle scattered at 60° is how many times the number scattered at 90°?",
"opts": [
"4",
"8",
"16",
"32",
"64"
],
"ans": 0,
"solve": "dσ/dΩ ∝ 1/sin⁴(θ/2). Ratio = sin⁴45°/sin⁴30° = (1/4)/(1/16) = 4.",
"expl": "Remember the sin⁻⁴(θ/2) law. It falls steeply with angle.",
"bn": "রাদারফোর্ড বিক্ষেপণে dσ/dΩ ∝ 1/sin⁴(θ/2), তাই 60° ও 90° এর অনুপাত 4।"
},
{
"id": "CM232",
"topic": "cm",
"diff": 3,
"q": "A point particle scatters elastically from a fixed hard sphere of radius R. The differential cross section dσ/dΩ is",
"opts": [
"πR², the same at all angles",
"R²/2, the same at all angles",
"R² cos²(θ/2)",
"(R²/4)/sin⁴(θ/2)",
"R²/4, the same at all angles"
],
"ans": 4,
"solve": "Reflection gives b = R cos(θ/2). dσ/dΩ = (b/sin θ)|db/dθ| = R cos(θ/2)(R/2)sin(θ/2)/sin θ = R²/4. Integrating over 4π gives σ = πR².",
"expl": "Hard-sphere scattering is isotropic. The total cross section is the geometric area.",
"bn": "শক্ত গোলকে b = R cos(θ/2), তাই dσ/dΩ = R²/4, সব কোণে সমান, মোট πR²।"
},
{
"id": "CM233",
"topic": "cm",
"diff": 2,
"q": "Two hard spheres of radii R₁ and R₂ collide. The total collision cross section is",
"opts": [
"π(R₁² + R₂²)",
"π(R₁ + R₂)²/4",
"πR₁²",
"π(R₁ + R₂)²",
"4π(R₁ + R₂)²"
],
"ans": 3,
"solve": "They touch whenever the impact parameter between centers is less than R₁ + R₂. σ = π(R₁ + R₂)².",
"expl": "This is the cross section used for mean free paths in kinetic theory, σ = πd².",
"bn": "কেন্দ্রের দূরত্ব R₁ + R₂ এর কম হলে সংঘর্ষ হয়, তাই σ = π(R₁ + R₂)²।"
},
{
"id": "CM234",
"topic": "cm",
"diff": 3,
"q": "A charged particle of kinetic energy E approaches a fixed repelling charge. In a head-on approach it would stop at distance d. If instead its impact parameter is b = d, its distance of closest approach is",
"opts": [
"(1 + √5)d/2",
"d",
"√2 d",
"2d",
"(1 + √2)d"
],
"ans": 0,
"solve": "At closest approach the velocity is perpendicular to r, so angular momentum gives v = v₀b/r. Energy gives E = E b²/r² + Ed/r. So r² − dr − b² = 0 and r = (d + √(d² + 4b²))/2 = (1 + √5)d/2.",
"expl": "Use both conservation laws. Check b = 0 gives d.",
"bn": "কৌণিক ভরবেগ ও শক্তি সংরক্ষণে r² − dr − b² = 0, তাই b = d হলে r = (1 + √5)d/2।"
},
{
"id": "CM235",
"topic": "cm",
"diff": 3,
"q": "A particle moves in the potential U = −k/r with the angular momentum of a circular orbit of radius r₀, but with energy −3k/(8r₀) (the circular orbit would have −k/(2r₀)). The ratio of its largest to smallest distance from the center is",
"opts": [
"3/2",
"2",
"5/2",
"3",
"4"
],
"ans": 3,
"solve": "At the turning points E = −k/r + ℓ²/(2mr²) with ℓ² = mkr₀. With u = r₀/r, −3/8 = −u + u²/2, so u² − 2u + 3/4 = 0 and u = 1/2 or 3/2. r ranges from 2r₀/3 to 2r₀, ratio 3.",
"expl": "Turning points are where E equals the effective potential.",
"bn": "কার্যকর বিভব ও শক্তি সমান ধরে r = 2r₀/3 ও 2r₀, তাই অনুপাত 3।"
},
{
"id": "CM236",
"topic": "cm",
"diff": 3,
"q": "A particle moves under a central force along the spiral r = a/θ (θ &gt; 0). The force must vary with distance as",
"opts": [
"1/r⁴",
"1/r³",
"1/r²",
"1/r⁵",
"r"
],
"ans": 1,
"solve": "The Binet equation gives F = −(ℓ²u²/m)(d²u/dθ² + u), with u = 1/r. Here u = θ/a, so d²u/dθ² = 0 and F = −(ℓ²/m)u³ ∝ −1/r³.",
"expl": "An inverse-cube force is special. It can be balanced exactly by the centrifugal term, giving spirals.",
"bn": "বিনে সমীকরণে u = θ/a হলে u″ = 0, তাই F ∝ u³ = 1/r³।"
},
{
"id": "CM237",
"topic": "cm",
"diff": 2,
"q": "If the Moon were twice as far from Earth, the tidal acceleration it produces across Earth would be multiplied by",
"opts": [
"1/32",
"1/16",
"1/8",
"1/4",
"1/2"
],
"ans": 2,
"solve": "Tidal acceleration is the difference of GM/d² across Earth's size, about 2GMR/d³. Doubling d divides it by 8.",
"expl": "Tides go as 1/d³, not 1/d². That is why the nearby Moon beats the massive Sun.",
"bn": "জোয়ার-ভাটার ত্বরণ ∝ 1/d³, তাই দূরত্ব দ্বিগুণ হলে 1/8 গুণ।"
},
{
"id": "CM238",
"topic": "cm",
"diff": 3,
"q": "A particle moves in a bound orbit in the central potential U = ar⁴ (a &gt; 0). Using the virial theorem, the ratio of the time-averaged potential energy to the total energy, ⟨U⟩/E, is",
"opts": [
"1/3",
"1/2",
"2/3",
"3/4",
"4/5"
],
"ans": 0,
"solve": "For U ∝ rⁿ, 2⟨T⟩ = n⟨U⟩. With n = 4, ⟨T⟩ = 2⟨U⟩, so E = 3⟨U⟩ and ⟨U⟩/E = 1/3.",
"expl": "Check with n = 2 (oscillator), where ⟨T⟩ = ⟨U⟩, each half of E.",
"bn": "ভাইরিয়াল উপপাদ্যে n = 4 হলে ⟨T⟩ = 2⟨U⟩, E = 3⟨U⟩, তাই অনুপাত 1/3।"
},
{
"id": "CM239",
"topic": "cm",
"diff": 2,
"q": "The mass of a galaxy cluster is estimated from the virial theorem. If the measured velocity dispersion were twice as large for the same radius, the estimated mass would be multiplied by",
"opts": [
"1/2",
"1",
"2",
"4",
"8"
],
"ans": 3,
"solve": "2K = −U gives Mσ² ~ GM²/R, so M ~ σ²R/G. Doubling σ multiplies M by 4.",
"expl": "This is how dark matter in clusters was first inferred.",
"bn": "ভাইরিয়াল উপপাদ্যে M ∝ σ²R, তাই বেগ বিচ্ছুরণ দ্বিগুণ হলে ভর 4 গুণ।"
},
{
"id": "CM240",
"topic": "cm",
"diff": 3,
"q": "A uniform sphere of density ρ contains a spherical cavity whose center is a distance d from the sphere's center. Inside the cavity, the gravitational field is",
"opts": [
"uniform, of magnitude (4/3)πGρd, pointing from the cavity center toward the sphere center",
"proportional to the distance from the cavity center",
"uniform, of magnitude 4πGρd, pointing away from the sphere center",
"zero",
"proportional to the distance from the sphere center, pointing toward it"
],
"ans": 0,
"solve": "Superpose a full sphere (field −(4/3)πGρ r) and a negative-density sphere filling the cavity (field +(4/3)πGρ(r − d)). The sum is −(4/3)πGρ d, a constant vector toward the sphere center.",
"expl": "Superposition with negative mass. Same trick works for a charged sphere with a hole.",
"bn": "পূর্ণ গোলক ও ঋণাত্মক ঘনত্বের গহ্বর যোগ করলে গহ্বরে ক্ষেত্র সুষম, মান (4/3)πGρd।"
},
{
"id": "CM241",
"topic": "cm",
"diff": 2,
"q": "Stars move on circular orbits in a galaxy where the gravitational potential energy per unit mass is k ln r. How does the orbital speed depend on r?",
"opts": [
"v is independent of r",
"v ∝ r^(−1/2)",
"v ∝ r",
"v ∝ 1/r",
"v ∝ r^(1/2)"
],
"ans": 0,
"solve": "The force per unit mass is k/r inward. v²/r = k/r gives v = √k, the same at every radius.",
"expl": "Flat rotation curves point to mass growing as M(r) ∝ r, which is evidence for dark matter halos.",
"bn": "k ln r বিভবে বল k/r, তাই v² = k এবং কক্ষপথ বেগ r এর উপর নির্ভর করে না।"
},
{
"id": "CM242",
"topic": "cm",
"diff": 2,
"q": "A particle moves on circular orbits of different radii in the potential U = ½kr². How does the orbital period T depend on the radius?",
"opts": [
"T ∝ r²",
"T ∝ r",
"T ∝ 1/r",
"T ∝ r^(3/2)",
"T does not depend on r"
],
"ans": 4,
"solve": "mω²r = kr, so ω = √(k/m) for every radius.",
"expl": "Compare gravity, where T ∝ r^(3/2). For a harmonic force all orbits have the same period.",
"bn": "U = ½kr² বিভবে mω²r = kr, তাই সব কক্ষপথের পর্যায়কাল একই।"
},
{
"id": "CM243",
"topic": "cm",
"diff": 2,
"q": "A very large flat sheet has uniform mass per unit area σ. The gravitational field at a distance z from it is",
"opts": [
"Gσ/z²",
"4πGσ, independent of z",
"2πGσ/z",
"2πGσ, independent of z",
"πGσ, independent of z"
],
"ans": 3,
"solve": "Gauss's law for gravity with a pillbox gives 2gA = 4πGσA, so g = 2πGσ toward the sheet.",
"expl": "Same as E = σ/(2ε₀) for a charged sheet, with 1/(4πε₀) → G.",
"bn": "গাউসের সূত্রে অসীম পাতের মহাকর্ষ ক্ষেত্র 2πGσ, দূরত্বের উপর নির্ভর করে না।"
},
{
"id": "CM244",
"topic": "cm",
"diff": 3,
"q": "A thin uniform ring has radius R. At what distance from its center, along its axis, is its gravitational field strongest?",
"opts": [
"2R",
"R/2",
"R/√2",
"√2 R",
"R"
],
"ans": 2,
"solve": "g(z) = GMz/(z² + R²)^(3/2). dg/dz = 0 gives (z² + R²) − 3z² = 0, so z = R/√2.",
"expl": "The field is zero at the center and falls off far away, so it has a maximum in between.",
"bn": "রিংয়ের অক্ষে g ∝ z/(z² + R²)^(3/2), সর্বোচ্চ হয় z = R/√2 এ।"
},
{
"id": "CM245",
"topic": "cm",
"diff": 2,
"q": "A small mass sits at the center of a thin ring of mass M and radius R, far from all other bodies. The minimum speed it needs to escape to infinity is",
"opts": [
"√(2GM/R)",
"2√(GM/R)",
"0",
"√(GM/(2R))",
"√(GM/R)"
],
"ans": 0,
"solve": "The field at the center is zero, but the potential is −GM/R. ½v² = GM/R gives v = √(2GM/R).",
"expl": "Zero field does not mean zero potential.",
"bn": "রিংয়ের কেন্দ্রে ক্ষেত্র শূন্য কিন্তু বিভব −GM/R, তাই মুক্তিবেগ √(2GM/R)।"
},
{
"id": "CM246",
"topic": "cm",
"diff": 2,
"q": "A thin uniform rod of mass M and length L lies along a line. A point mass m is on the same line, a distance d from the near end. The gravitational force between them is",
"opts": [
"GMm/d²",
"GMm/(d + L)²",
"GMm/(d + L/2)²",
"GMm/(d(d + L))",
"GMm/(L(d + L))"
],
"ans": 3,
"solve": "F = ∫ Gm(M/L)dx/x² from d to d + L = (GMm/L)(1/d − 1/(d + L)) = GMm/(d(d + L)).",
"expl": "Limit L → 0 gives GMm/d². The pull is stronger than putting all mass at the center.",
"bn": "দণ্ডের উপর সমাকলন করলে বল GMm/(d(d + L)), L → 0 এ GMm/d²।"
},
{
"id": "CM247",
"topic": "cm",
"diff": 3,
"q": "An astronaut in a circular orbit wants to catch up with a space station 1 km ahead in the same orbit, using one short burn now and one later. The first burn should",
"opts": [
"push forward, to rise into a faster orbit",
"push forward to speed up, so the craft moves ahead at once",
"push toward the planet",
"push backward to slow down, dropping into a smaller orbit with a shorter period",
"push away from the planet"
],
"ans": 3,
"solve": "Slowing down puts the craft on an ellipse with a smaller semi-major axis and a shorter period. After one such orbit it returns to the same point earlier than the station and meets it. Speeding up would raise the orbit and lengthen the period.",
"expl": "In orbit, slower burns make you faster on average. T depends only on a.",
"bn": "পিছনে ধাক্কা দিয়ে গতি কমালে ছোট ও দ্রুত কক্ষপথে যায়, তাই স্টেশনকে ধরা যায়।"
},
{
"id": "CM248",
"topic": "cm",
"diff": 2,
"q": "A simple pendulum is released from rest with its string horizontal. At the lowest point, the tension in the string is",
"opts": [
"5mg",
"2mg",
"3mg/2",
"mg",
"3mg"
],
"ans": 4,
"solve": "v² = 2gL at the bottom. T − mg = mv²/L = 2mg, so T = 3mg.",
"expl": "This holds for any length L.",
"bn": "অনুভূমিক থেকে ছাড়লে নিচে v² = 2gL, তাই টান mg + 2mg = 3mg।"
},
{
"id": "CM249",
"topic": "cm",
"diff": 2,
"q": "Three point masses m sit at the corners of an equilateral triangle of side a. The moment of inertia about an axis through the centroid perpendicular to the triangle is",
"opts": [
"ma²/2",
"ma²",
"ma²/3",
"3ma²",
"3ma²/2"
],
"ans": 1,
"solve": "Each mass is a/√3 from the centroid. I = 3m(a²/3) = ma².",
"expl": "Distance from a vertex to the centroid of an equilateral triangle is a/√3.",
"bn": "প্রতিটি ভর কেন্দ্র থেকে a/√3 দূরে, তাই I = 3m(a²/3) = ma²।"
},
{
"id": "CM250",
"topic": "cm",
"diff": 1,
"q": "A tank of water is accelerated horizontally with constant acceleration a. The water surface makes angle θ with the horizontal, where",
"opts": [
"sin θ = a/g",
"cos θ = a/g",
"tan θ = g/a",
"θ = 0",
"tan θ = a/g"
],
"ans": 4,
"solve": "In the tank's frame the effective gravity has components g down and a backward. The surface is perpendicular to it, so tan θ = a/g.",
"expl": "A free surface is always perpendicular to the effective gravity.",
"bn": "ত্বরিত ট্যাংকে পানির তল কার্যকর অভিকর্ষের লম্ব, তাই tan θ = a/g।"
},
{
"id": "CM251",
"topic": "cm",
"diff": 3,
"q": "At the equator, an object moves due east along the ground. The Coriolis force on it points",
"opts": [
"upward",
"north",
"downward",
"south",
"nowhere, it is zero"
],
"ans": 0,
"solve": "Earth's angular velocity ω points north. F = −2m ω × v with v east gives −2m(north × east) = −2m(−up) = upward.",
"expl": "At the equator, horizontal motion north or south gives no Coriolis force, but east-west motion gives a vertical one (the Eötvös effect).",
"bn": "বিষুবরেখায় পূর্বমুখী গতিতে কোরিওলিস বল −2m ω × v উপরের দিকে।"
},
{
"id": "CM252",
"topic": "cm",
"diff": 2,
"q": "Because of Earth's rotation (Ω ≈ 7.3 × 10⁻⁵ rad/s, R ≈ 6.4 × 10⁶ m), the effective gravity at the equator is smaller than at the poles by about",
"opts": [
"0.0034 m/s²",
"0.034 m/s²",
"0.34 m/s²",
"3.4 m/s²",
"9.8 m/s²"
],
"ans": 1,
"solve": "The centrifugal term at the equator is Ω²R ≈ (5.3 × 10⁻⁹)(6.4 × 10⁶) ≈ 0.034 m/s².",
"expl": "About 0.3% of g. Earth's flattening adds a similar amount.",
"bn": "বিষুবরেখায় কেন্দ্রাতিগ ত্বরণ Ω²R ≈ 0.034 m/s², তাই কার্যকর g এটুকু কম।"
},
{
"id": "CM253",
"topic": "cm",
"diff": 2,
"q": "How long would a day have to be for objects at Earth's equator to be weightless? (R = 6.4 × 10⁶ m, g ≈ 10 m/s².)",
"opts": [
"0.22 h",
"0.45 h",
"0.7 h",
"1.0 h",
"1.4 h"
],
"ans": 4,
"solve": "Need Ω²R = g, so T = 2π√(R/g) = 2π × 800 s ≈ 5000 s ≈ 1.4 h.",
"expl": "This equals the period of a low circular orbit.",
"bn": "Ω²R = g হলে দিন T = 2π√(R/g) ≈ 5000 s ≈ 1.4 ঘণ্টা।"
},
{
"id": "CM254",
"topic": "cm",
"diff": 1,
"q": "A pendulum in an elevator is pulled aside and held at rest relative to the elevator. At the instant the elevator cable breaks and the elevator falls freely, the pendulum is released. Relative to the elevator, the pendulum",
"opts": [
"swings to the bottom and stops",
"stays at its displaced angle",
"oscillates faster",
"oscillates more slowly",
"oscillates with its usual period"
],
"ans": 1,
"solve": "In free fall the effective gravity is zero, so there is no restoring torque. Released at rest, it stays where it is.",
"expl": "In a freely falling frame, gravity seems to disappear.",
"bn": "মুক্তভাবে পড়া লিফটে কার্যকর অভিকর্ষ শূন্য, তাই দোলক যেখানে ছাড়া হয় সেখানেই থাকে।"
},
{
"id": "CM255",
"topic": "cm",
"diff": 2,
"q": "A long-range shell is fired due south from latitude 45° N. Ignoring air resistance, the Coriolis effect makes it land slightly",
"opts": [
"south of its aim",
"exactly on target",
"west of its aim",
"east of its aim",
"north of its aim"
],
"ans": 2,
"solve": "In the Northern Hemisphere, horizontal motion is deflected to the right. Facing south, right is west.",
"expl": "Coriolis deflects to the right in the north and to the left in the south.",
"bn": "উত্তর গোলার্ধে গতি ডানে বাঁকে, দক্ষিণমুখী গোলার ডান দিক পশ্চিম।"
},
{
"id": "CM256",
"topic": "cm",
"diff": 1,
"q": "In a hydraulic lift, the large piston has 10 times the diameter of the small one. What force on the small piston can hold up a 10 000 N car?",
"opts": [
"100 N",
"316 N",
"1000 N",
"3160 N",
"10 000 N"
],
"ans": 0,
"solve": "Pressure is the same on both pistons, so force scales with area, which scales as diameter². The ratio is 100, so F = 100 N.",
"expl": "Area goes as diameter squared.",
"bn": "ব্যাস 10 গুণ হলে ক্ষেত্রফল 100 গুণ, তাই 10 000 N তুলতে 100 N লাগে।"
},
{
"id": "CM257",
"topic": "cm",
"diff": 3,
"q": "A cube of ice made from fresh water floats in a glass of salt water. When the ice melts completely, the level in the glass",
"opts": [
"falls",
"depends on the size of the cube",
"first falls, then rises",
"rises",
"stays the same"
],
"ans": 3,
"solve": "Floating ice displaces salt water of its own weight W, a volume W/(ρ_salt g). The meltwater has volume W/(ρ_fresh g), which is larger because ρ_fresh &lt; ρ_salt. So the level rises.",
"expl": "In fresh water the level would stay the same. The density difference decides.",
"bn": "মিঠা পানির বরফ লবণ পানিতে গললে গলিত পানির আয়তন অপসারিত আয়তনের বেশি, তাই পানির তল ওঠে।"
},
{
"id": "CM258",
"topic": "cm",
"diff": 3,
"q": "A tall open tank drains through a small hole in its bottom. What fraction of the total draining time is needed for the water level to fall from height H to H/2?",
"opts": [
"0.21",
"0.29",
"0.50",
"0.71",
"0.79"
],
"ans": 1,
"solve": "A dh/dt = −a√(2gh) gives √h falling linearly in time. Time from H to h ∝ √H − √h. The fraction is (√H − √(H/2))/√H = 1 − 1/√2 ≈ 0.29.",
"expl": "The top half drains fastest because the outflow speed is largest then.",
"bn": "√h সময়ের সাথে রৈখিকভাবে কমে, তাই অর্ধেক উচ্চতায় নামতে মোট সময়ের 1 − 1/√2 ≈ 0.29 অংশ লাগে।"
},
{
"id": "CM259",
"topic": "cm",
"diff": 2,
"q": "A small sphere falls through a viscous liquid at its terminal speed, with Stokes drag 6πηrv. A sphere of the same material with twice the radius has terminal speed",
"opts": [
"4 times as large",
"the same",
"√2 times as large",
"2 times as large",
"1/2 as large"
],
"ans": 0,
"solve": "Net weight ∝ r³ and drag ∝ rv. Setting them equal gives v = 2(ρ − ρ_f)gr²/(9η), so v ∝ r². Doubling r gives 4 times.",
"expl": "Bigger drops fall faster, which is why rain drops grow and fall.",
"bn": "স্টোকসের সূত্রে প্রান্তিক বেগ ∝ r², তাই ব্যাসার্ধ দ্বিগুণ হলে বেগ 4 গুণ।"
},
{
"id": "CM260",
"topic": "cm",
"diff": 1,
"q": "An object weighs 30 N in air and 20 N when fully submerged in water. Its density is",
"opts": [
"1000 kg/m³",
"1500 kg/m³",
"2000 kg/m³",
"2500 kg/m³",
"3000 kg/m³"
],
"ans": 4,
"solve": "Buoyant force = 10 N = weight of displaced water. ρ/ρ_water = 30/10 = 3, so ρ = 3000 kg/m³.",
"expl": "Density ratio = weight in air / loss of weight in water.",
"bn": "প্লবতা 10 N, তাই ঘনত্ব = 30/10 × 1000 = 3000 kg/m³।"
},
{
"id": "CM261",
"topic": "cm",
"diff": 2,
"q": "An open tank on the floor is filled with water to height H. A small hole can be drilled in its side at any height. What is the largest horizontal distance the jet can reach on the floor?",
"opts": [
"H/√2",
"2H",
"H",
"√2 H",
"H/2"
],
"ans": 2,
"solve": "For a hole at height y, the exit speed is √(2g(H − y)), fall time √(2y/g), range x = 2√(y(H − y)). It is largest at y = H/2, where x = H.",
"expl": "The answer is symmetric in y and H − y, so the best hole is in the middle.",
"bn": "ছিদ্র উচ্চতা y হলে পাল্লা 2√(y(H − y)), সর্বোচ্চ y = H/2 এ, পাল্লা H।"
},
{
"id": "CM262",
"topic": "cm",
"diff": 2,
"q": "A liquid drop of density ρ, radius R and surface tension σ oscillates in shape. By dimensional analysis, its period is proportional to",
"opts": [
"√(ρR³/σ)",
"ρR²/σ",
"√(ρR²/σ)",
"√(ρR/σ)",
"√(σ/(ρR³))"
],
"ans": 0,
"solve": "σ has units kg/s², ρR³ has units kg. So ρR³/σ has units s², and T ∝ √(ρR³/σ).",
"expl": "Use units to find the only combination that gives time.",
"bn": "মাত্রা বিশ্লেষণে σ এর একক kg/s², তাই T ∝ √(ρR³/σ)।"
},
{
"id": "CM263",
"topic": "cm",
"diff": 3,
"q": "A block of mass m slides on the frictionless sloping face (angle θ) of a wedge of mass M, which itself slides on a frictionless floor. The magnitude of the wedge's acceleration is",
"opts": [
"mg sin θ cos θ/(M − m sin²θ)",
"Mg sin θ cos θ/(M + m sin²θ)",
"mg sin θ cos θ/(M + m sin²θ)",
"mg tan θ/(M + m)",
"mg sin θ cos θ/(M + m)"
],
"ans": 2,
"solve": "Let the wedge accelerate at A and the block slide at a′ relative to it. Horizontal momentum gives MA = m(a′ cos θ − A). Perpendicular to the face in the wedge frame, N = m(g cos θ − A sin θ), and MA = N sin θ. Solving, A = mg sin θ cos θ/(M + m sin²θ).",
"expl": "Check limits. M → ∞ gives 0. θ = 90° gives 0. The tan θ option blows up at 90°, the M − m sin²θ option can blow up, and the Mg option does not vanish as M → ∞.",
"bn": "ঘর্ষণহীন ক্ষুদ্র ব্লক ও মুক্ত কীলকে কীলকের ত্বরণ mg sin θ cos θ/(M + m sin²θ)।"
},
{
"id": "CM264",
"topic": "cm",
"diff": 2,
"q": "A block of mass m on a frictionless 30° incline is tied by a string over a pulley at the top of the incline to a hanging block of mass m. The acceleration of the blocks is",
"opts": [
"3g/4",
"g/8",
"g/4",
"g/3",
"g/2"
],
"ans": 2,
"solve": "Net force = mg − mg sin 30° = mg/2 on a total mass 2m, so a = g/4.",
"expl": "Atwood on an incline. Only the component along the slope opposes the hanging weight.",
"bn": "নিট বল mg − mg sin 30° = mg/2, মোট ভর 2m, তাই ত্বরণ g/4।"
},
{
"id": "CM265",
"topic": "cm",
"diff": 2,
"q": "A thick-walled uniform cylindrical pipe of mass M has inner radius R₁ and outer radius R₂. Its moment of inertia about its axis is",
"opts": [
"MR₂²/2",
"M(R₁² + R₂²)",
"M(R₁² + R₂²)/2",
"M(R₂² − R₁²)/2",
"M(R₁ + R₂)²/4"
],
"ans": 2,
"solve": "I = (M/(π(R₂² − R₁²)L)) ∫ r² 2πrL dr = M(R₂⁴ − R₁⁴)/(2(R₂² − R₁²)) = M(R₁² + R₂²)/2.",
"expl": "Limits. R₁ = 0 gives MR²/2 (solid). R₁ = R₂ gives MR² (thin tube).",
"bn": "ফাঁপা পুরু সিলিন্ডারের I = M(R₁² + R₂²)/2, দুই সীমায় সঠিক ফল দেয়।"
},
{
"id": "CM266",
"topic": "cm",
"diff": 2,
"q": "A uniform rope of length L hangs over a small frictionless peg, with 2L/3 on one side and L/3 on the other. It is released from rest. Its initial acceleration is",
"opts": [
"2g/3",
"g/2",
"g/3",
"g",
"g/6"
],
"ans": 2,
"solve": "The unbalanced weight is that of L/3 of rope, (M/3)g, acting on the whole mass M. a = g/3.",
"expl": "Like an Atwood machine where the two masses are the two hanging lengths.",
"bn": "অসমান অংশের ওজন Mg/3 পুরো ভর M কে টানে, তাই ত্বরণ g/3।"
},
{
"id": "CM267",
"topic": "cm",
"diff": 2,
"q": "A bead slides without friction down a helical wire whose pitch angle (the angle of the wire with the horizontal) is α. Starting from rest, how long does it take to descend a height h?",
"opts": [
"(1/sin α)√(2h/g)",
"√(2h/g)",
"sin α √(2h/g)",
"(1/sin²α)√(2h/g)",
"√(2h/(g sin α))"
],
"ans": 0,
"solve": "Along the wire the acceleration is g sin α and the path length is h/sin α. t = √(2s/a) = √(2h/(g sin²α)) = (1/sin α)√(2h/g).",
"expl": "The helix is just an incline wrapped around a cylinder.",
"bn": "সর্পিল তার আসলে মোড়ানো ঢাল, তাই সময় (1/sin α)√(2h/g)।"
},
{
"id": "CM268",
"topic": "cm",
"diff": 3,
"q": "Three equal masses m lie on a line between two walls, joined to each other and to the walls by four identical springs of constant k. In one normal mode the middle mass stays at rest. Its angular frequency is",
"opts": [
"√((2 − √2)k/m)",
"√(3k/m)",
"√((2 + √2)k/m)",
"√(k/m)",
"√(2k/m)"
],
"ans": 4,
"solve": "With the middle mass fixed, each outer mass is held by its wall spring and by the spring to the fixed middle mass, a total of 2k. The outer masses move opposite each other, so their forces on the middle mass cancel. ω = √(2k/m).",
"expl": "The other two modes have ω² = (2 ∓ √2)k/m.",
"bn": "মাঝের ভর স্থির থাকলে প্রতিটি বাইরের ভরে কার্যকর স্প্রিং 2k, তাই ω = √(2k/m)।"
},
{
"id": "CM269",
"topic": "cm",
"diff": 3,
"q": "A uniform chain with mass per unit length λ lies in a heap on the floor. One end is lifted straight up at constant speed v. When the lifted length is x, the upward force needed is",
"opts": [
"λ(g + v²)x",
"λgx − λv²",
"λgx + ½λv²",
"λgx + λv²",
"λgx"
],
"ans": 3,
"solve": "The force must support the weight λgx and also give momentum to new links at the rate λv × v = λv². F = λgx + λv².",
"expl": "Variable mass. F = dp/dt includes v dm/dt even at constant speed.",
"bn": "স্তূপ থেকে শিকল তুলতে ওজন λgx ছাড়াও নতুন অংশে ভরবেগ দিতে λv² লাগে।"
},
{
"id": "CM270",
"topic": "cm",
"diff": 2,
"q": "A rocket of mass 1000 kg stands on its launch pad. Its engine ejects 15 kg of gas per second at 2000 m/s relative to the rocket. Taking g = 10 m/s², its initial upward acceleration is",
"opts": [
"5 m/s²",
"10 m/s²",
"15 m/s²",
"20 m/s²",
"30 m/s²"
],
"ans": 3,
"solve": "Thrust = u|dm/dt| = 2000 × 15 = 30 000 N. Net force = 30 000 − 10 000 = 20 000 N. a = 20 m/s².",
"expl": "Thrust minus weight, divided by the current mass.",
"bn": "ধাক্কা 30 000 N, ওজন 10 000 N, তাই প্রাথমিক ত্বরণ 20 m/s²।"
},
{
"id": "CM271",
"topic": "cm",
"diff": 3,
"q": "A small mass on a frictionless horizontal table is tied to a string whose other end is fixed to a thick vertical post. The mass circles the post, and the string winds onto it. As the string shortens,",
"opts": [
"its linear momentum is conserved",
"only its kinetic energy is conserved",
"neither is conserved",
"both its kinetic energy and its angular momentum about the post's axis are conserved",
"only its angular momentum about the post's axis is conserved"
],
"ans": 1,
"solve": "The string is tangent to the post, and the velocity is perpendicular to the string, so tension does no work and KE stays constant. But the tension's line misses the post's axis by the post radius, so it exerts a torque and angular momentum changes.",
"expl": "Compare the puck through a hole, where the force is central (L conserved) but the pulling hand does work.",
"bn": "দড়ি খুঁটিতে পেঁচালে টান বেগের লম্ব, তাই গতিশক্তি সংরক্ষিত, কিন্তু টর্ক থাকায় কৌণিক ভরবেগ নয়।"
},
{
"id": "CM272",
"topic": "cm",
"diff": 3,
"q": "Ball 1 (mass m₁) moving at speed v hits ball 2 at rest, which then hits ball 3 (mass m₃) at rest. All collisions are elastic and head-on. For fixed m₁ and m₃, the energy given to ball 3 is largest when m₂ equals",
"opts": [
"m₃",
"2m₁m₃/(m₁ + m₃)",
"m₁",
"(m₁ + m₃)/2",
"√(m₁m₃)"
],
"ans": 4,
"solve": "v₂ = 2m₁v/(m₁ + m₂) and v₃ = 2m₂v₂/(m₂ + m₃). So K₃ ∝ m₂²/((m₁ + m₂)²(m₂ + m₃)²). Maximizing m₂/((m₁ + m₂)(m₂ + m₃)) gives m₂² = m₁m₃.",
"expl": "A geometric mean step-down is the best impedance match.",
"bn": "মাঝের ভর m₂ = √(m₁m₃) হলে তৃতীয় বলে শক্তি স্থানান্তর সর্বোচ্চ।"
},
{
"id": "CM273",
"topic": "cm",
"diff": 3,
"q": "A uniform solid cube of mass M and side a rotates about one of its body diagonals. Its moment of inertia about this axis is",
"opts": [
"Ma²/12",
"2Ma²/3",
"Ma²/6",
"Ma²/4",
"Ma²/3"
],
"ans": 2,
"solve": "About each axis through the center parallel to an edge, I = Ma²/6. By the cube's symmetry the three principal moments are equal, so the inertia tensor is a multiple of the identity, and every axis through the center has I = Ma²/6.",
"expl": "When all three principal moments are equal, every axis through the center is a principal axis.",
"bn": "ঘনকের তিনটি প্রধান জড়তা সমান, তাই কর্ণ বরাবর অক্ষেও I = Ma²/6।"
},
{
"id": "CM274",
"topic": "cm",
"diff": 2,
"q": "A uniform solid sphere rolls without slipping on level ground at speed v and then rolls up an incline. How high does it rise?",
"opts": [
"7v²/(10g)",
"v²/(2g)",
"3v²/(4g)",
"v²/g",
"7v²/(5g)"
],
"ans": 0,
"solve": "Total KE = ½mv² + ½(2/5)mv² = (7/10)mv² = mgh, so h = 7v²/(10g).",
"expl": "Rotational energy also turns into height, since static friction does no work.",
"bn": "গড়ানো গোলকের মোট গতিশক্তি (7/10)mv², তাই উচ্চতা 7v²/(10g)।"
},
{
"id": "CM275",
"topic": "cm",
"diff": 2,
"q": "A particle of mass m with angular momentum ℓ moves in the potential U = −k/r. The lowest energy it can have is",
"opts": [
"−k²/(2mℓ²)",
"0",
"−mk²/(2ℓ²)",
"−mk²/ℓ²",
"−mk/(2ℓ²)"
],
"ans": 2,
"solve": "U_eff = −k/r + ℓ²/(2mr²) has its minimum at r = ℓ²/(mk), where U_eff = −mk²/(2ℓ²). That is the circular orbit.",
"expl": "Check units with the hydrogen atom form, E = −mk²/(2ℓ²) with ℓ = ħ.",
"bn": "কার্যকর বিভবের সর্বনিম্ন মান −mk²/(2ℓ²), যা বৃত্তাকার কক্ষপথের শক্তি।"
},
{
"id": "CM276",
"topic": "cm",
"diff": 3,
"q": "A thin uniform disk spins freely in space with no torque. Its angular velocity makes a small angle with the symmetry axis, with component ω₃ along it. Viewed from the disk (body frame), the angular velocity vector precesses about the symmetry axis at the rate",
"opts": [
"ω₃",
"2ω₃",
"ω₃/2",
"0",
"3ω₃"
],
"ans": 0,
"solve": "Euler's equations for I₁ = I₂ give a body-frame precession rate Ω = (I₃ − I₁)ω₃/I₁. For a thin disk I₃ = 2I₁, so Ω = ω₃.",
"expl": "For a nearly spherical body (I₃ ≈ I₁) the wobble is slow, as in Earth's free nutation.",
"bn": "অয়লারের সমীকরণে Ω = (I₃ − I₁)ω₃/I₁, পাতলা চাকতিতে I₃ = 2I₁, তাই Ω = ω₃।"
},
{
"id": "CM277",
"topic": "cm",
"diff": 2,
"q": "A particle moves along the x-axis with velocity v = kx, where k is a positive constant. Its acceleration is",
"opts": [
"k",
"k/x",
"k²x",
"k²x²",
"kx"
],
"ans": 2,
"solve": "a = dv/dt = (dv/dx)(dx/dt) = k × kx = k²x.",
"expl": "Use the chain rule a = v dv/dx.",
"bn": "a = v dv/dx = kx × k = k²x।"
},
{
"id": "CM278",
"topic": "cm",
"diff": 2,
"q": "A uniform disk of radius R hangs from a nail through a point on its rim and swings in its own plane with small amplitude. The period is",
"opts": [
"2π√(R/(2g))",
"2π√(R/g)",
"2π√(5R/(4g))",
"2π√(3R/(2g))",
"2π√(2R/g)"
],
"ans": 3,
"solve": "I about the rim point = MR²/2 + MR² = 3MR²/2, and the center of mass is R below the pivot. T = 2π√(I/(MgR)) = 2π√(3R/(2g)).",
"expl": "Equivalent simple pendulum length is I/(Md) = 3R/2.",
"bn": "কিনারায় ঝোলানো চাকতির I = 3MR²/2, তাই দোলনকাল 2π√(3R/(2g))।"
},
{
"id": "CM279",
"topic": "cm",
"diff": 3,
"q": "A particle of mass m with angular momentum ℓ moves in the attractive potential U = −k/r² (k &gt; 0). It can reach r = 0 (fall into the center) if",
"opts": [
"ℓ² &lt; mk",
"ℓ² &lt; 2mk",
"ℓ² &gt; mk",
"only if ℓ = 0",
"ℓ² &gt; 2mk"
],
"ans": 1,
"solve": "U_eff = (ℓ²/(2m) − k)/r². If ℓ²/(2m) &lt; k the effective potential is attractive and goes to −∞ at r = 0, so the particle falls in.",
"expl": "An inverse-square potential has the same r dependence as the centrifugal barrier, so they compete directly.",
"bn": "U_eff = (ℓ²/(2m) − k)/r², তাই ℓ² &lt; 2mk হলে কণা কেন্দ্রে পড়ে যায়।"
},
{
"id": "CM280",
"topic": "cm",
"diff": 2,
"q": "A ball moving at speed v hits a massive wall head-on and elastically. The wall moves toward the ball at speed u. The ball rebounds with speed",
"opts": [
"2v + u",
"v + u",
"v + 4u",
"v",
"v + 2u"
],
"ans": 4,
"solve": "In the wall's frame the ball comes in at v + u and leaves at v + u. Back in the ground frame it moves at v + u + u = v + 2u.",
"expl": "This is the gravitational slingshot. A moving planet acts like a moving wall.",
"bn": "দেয়ালের কাঠামোয় বল v + u তে আসে ও যায়, মাটির সাপেক্ষে v + 2u।"
},
{
"id": "CM281",
"topic": "cm",
"diff": 2,
"q": "A rocket rises vertically from rest in uniform gravity g, ejecting gas at speed u relative to itself. It burns from mass m₀ to m<sub>f</sub> in a time t<sub>b</sub>. Ignoring air drag, its speed at burnout is",
"opts": [
"u ln(m₀/m<sub>f</sub>) − g t<sub>b</sub>",
"u ln(m₀/m<sub>f</sub>) + g t<sub>b</sub>",
"u ln(m<sub>f</sub>/m₀) − g t<sub>b</sub>",
"u ln(m₀/m<sub>f</sub>)",
"u(m₀ − m<sub>f</sub>)/m₀ − g t<sub>b</sub>"
],
"ans": 0,
"solve": "m dv/dt = u|dm/dt| − mg. Dividing by m and integrating gives v = u ln(m₀/m<sub>f</sub>) − g t<sub>b</sub>.",
"expl": "Gravity just subtracts gt, whatever the burn profile. A fast burn wastes less to gravity.",
"bn": "অভিকর্ষে রকেটের বেগ u ln(m₀/m<sub>f</sub>) − g t<sub>b</sub>।"
},
{
"id": "CM282",
"topic": "cm",
"diff": 3,
"q": "An ensemble of identical systems starts in a small region of phase space. For which system does the area (volume) of this region shrink with time?",
"opts": [
"A particle moving freely",
"A pendulum with large amplitude",
"A damped harmonic oscillator",
"A simple harmonic oscillator",
"A planet orbiting a star"
],
"ans": 2,
"solve": "Liouville's theorem says phase-space volume is conserved for Hamiltonian systems. Friction is not Hamiltonian. For the damped oscillator the area falls as e^(−bt/m).",
"expl": "Conservative systems preserve phase-space volume, even if the region is stretched and distorted.",
"bn": "লিউভিলের উপপাদ্যে হ্যামিল্টনীয় ব্যবস্থায় দশা-স্থানের আয়তন সংরক্ষিত, অবমন্দিত দোলকে তা কমে।"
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
"2σ/ε₀",
"σ/(2ε₀)",
"σ/(4πε₀)",
"σ/ε₀"
],
"ans": 2,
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
"on the outer surface only",
"on the inner surface only",
"half on each surface",
"uniformly throughout the metal",
"at the center"
],
"ans": 0,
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
"proportional to r",
"constant",
"proportional to 1/r",
"zero",
"proportional to 1/r²"
],
"ans": 0,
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
"kQq/r²",
"kQq/r",
"2kQq/r",
"kQ/r",
"zero"
],
"ans": 1,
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
"is unchanged",
"doubles",
"is quartered",
"quadruples",
"is halved"
],
"ans": 4,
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
"decreases by a factor of κ²",
"decreases by a factor of κ",
"stays the same",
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
"C/4",
"2C",
"C",
"C/2",
"4C"
],
"ans": 3,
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
"L/C",
"1/(2π LC)",
"1/√(LC)",
"√(LC)",
"√(L/C)"
],
"ans": 2,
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
"L/R",
"1/(RL)",
"RL",
"R/L",
"√(L/R)"
],
"ans": 0,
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
"μ₀I/(2r)",
"μ₀I/(2πr)",
"μ₀I r",
"μ₀I/(4πr²)",
"μ₀I/r²"
],
"ans": 1,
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
"μ₀I/(4R)",
"μ₀I/R²",
"μ₀I/(2R)",
"μ₀IR/2",
"μ₀I/(2πR)"
],
"ans": 2,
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
"μ₀nI/2",
"μ₀I/n",
"μ₀n²I",
"μ₀nI",
"zero"
],
"ans": 3,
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
"μ₀I₁I₂/(4πd²), attractive",
"μ₀I₁I₂/d, repulsive",
"μ₀I₁I₂/(2πd), attractive",
"μ₀I₁I₂/(2πd), repulsive",
"zero"
],
"ans": 2,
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
"is unchanged",
"is quartered",
"quadruples",
"is halved",
"doubles"
],
"ans": 0,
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
"√(E/B)",
"B/E",
"E/B",
"E²/B",
"EB"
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
"B₀A/ω",
"B₀Aω",
"B₀Aω²",
"B₀A",
"B₀ω/A"
],
"ans": 1,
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
"is pushed upward out of the pipe",
"falls much more slowly",
"falls at the same rate",
"falls faster",
"stops completely"
],
"ans": 1,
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
"Bv/L",
"zero",
"BL/v",
"BLv",
"BLv²"
],
"ans": 3,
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
"½L²I",
"½LI",
"LI²",
"LI",
"½LI²"
],
"ans": 4,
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
"∇×B = μ₀J + μ₀ε₀ ∂E/∂t",
"∇·E = ρ/ε₀",
"∇·B = 0",
"∇×E = −∂B/∂t",
"∇·J = −∂ρ/∂t"
],
"ans": 2,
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
"ε₀ ∂B/∂t",
"μ₀ε₀ ∂E/∂t",
"μ₀J",
"∂ρ/∂t",
"ε₀∇·E"
],
"ans": 1,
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
"1/(μ₀ε₀)",
"μ₀ε₀",
"1/√(μ₀ε₀)",
"√(μ₀ε₀)",
"√(μ₀/ε₀)"
],
"ans": 2,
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
"B₀ = E₀/c",
"B₀ = √(E₀/c)",
"B₀ = E₀",
"B₀ = E₀/c²"
],
"ans": 1,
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
"½ε₀E²",
"(1/μ₀) E · B",
"ε₀ E × B",
"(1/μ₀) E × B",
"μ₀ E × B"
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
"I/(2c)",
"I/c",
"Ic",
"2I/c",
"I/c²"
],
"ans": 3,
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
"tangential component of E",
"both components of E",
"tangential component of D",
"normal component of E",
"normal component of D"
],
"ans": 0,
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
"1/r³",
"1/r⁴",
"e^(−r)",
"1/r²",
"1/r"
],
"ans": 0,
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
"p/(4πε₀r³)",
"p cos θ/(4πε₀r)",
"p sin θ/(4πε₀r²)",
"p cos θ/(4πε₀r²)",
"p cos θ/(4πε₀r³)"
],
"ans": 3,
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
"zero",
"q²/(16πε₀d²), attractive",
"q²/(4πε₀d²), repulsive",
"q²/(4πε₀d²), attractive",
"q²/(8πε₀d²), attractive"
],
"ans": 1,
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
"ε₀E",
"ε₀E²",
"½ε₀E",
"E²/(2μ₀)",
"½ε₀E²"
],
"ans": 4,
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
"qa²",
"qa",
"q²/a",
"q²a",
"q²a²"
],
"ans": 4,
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
"independent of ω",
"1/√ω",
"√ω",
"1/ω",
"ω"
],
"ans": 1,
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
"IA",
"I²A",
"IA²",
"μ₀IA",
"I/A"
],
"ans": 0,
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
"½ m·B",
"−m × B",
"m × B",
"−m·B",
"m·B"
],
"ans": 3,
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
"zero",
"√(R² + (ωL)²)",
"R",
"ωL",
"1/(ωC)"
],
"ans": 2,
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
"A = ½B₀ (−y, x, 0)",
"A = B₀ (x, 0, 0)",
"A = B₀ (0, 0, z)",
"A = ½B₀ (y, x, 0)",
"A = B₀ (x, y, 0)"
],
"ans": 0,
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
"kε₀",
"0",
"kε₀/r",
"3kε₀",
"2kε₀"
],
"ans": 3,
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
"0",
"kQ/R",
"kQ/(2R)",
"3kQ/(2R)",
"infinite"
],
"ans": 1,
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
"qE·d",
"−qV",
"zero",
"It depends on the path"
],
"ans": 3,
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
"the sign of the charge carriers",
"the magnitude of B only"
],
"ans": 3,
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
"BV/(2μ₀)",
"μ₀B²V/2",
"B²V/(2μ₀)",
"B²V/μ₀",
"ε₀B²V/2"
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
"μ₀I/(2πr)",
"μ₀Ir/(2πa²)",
"μ₀Ir²/(2πa³)"
],
"ans": 3,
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
"None of these",
"The plate separation",
"The charge on the plates",
"The potential difference",
"The electric field between the plates"
],
"ans": 2,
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
"kq²/a",
"kq²/(3a)",
"3kq²/a",
"6kq²/a",
"2kq²/a"
],
"ans": 2,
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
"Lenz's law",
"Coulomb's law",
"Gauss's law",
"Biot-Savart law",
"Faraday's law"
],
"ans": 3,
"solve": "dB = (μ₀/4π) I dl × r̂ / r².",
"expl": "Ampère's law is easier only for highly symmetric cases.",
"bn": "ছোট প্রবাহ উপাদান থেকে চৌম্বক ক্ষেত্র বের করার সূত্র বায়ো-সাভার সূত্র।"
},
{
"id": "EM54",
"topic": "em",
"diff": 2,
"q": "A point charge +q is at x = 0 and a point charge −4q is at x = d. At what finite point on the x-axis is the electric field zero?",
"opts": [
"x = 2d",
"x = −2d",
"x = d/3",
"x = d/5",
"x = −d"
],
"ans": 4,
"solve": "Between the charges both fields point toward +x (away from +q and toward −4q), so they cannot cancel there. The null point lies outside, next to the smaller charge, at x = −s. Then kq/s² = 4kq/(s + d)², so s + d = 2s and s = d. The point is x = −d.",
"expl": "Opposite charges give a null point outside, beside the smaller magnitude. Like charges give one between them.",
"bn": "x = 0 তে +q ও x = d তে −4q থাকলে তড়িৎক্ষেত্র শূন্য হয় x = −d বিন্দুতে, ছোট আধানের বাইরের দিকে।"
},
{
"id": "EM55",
"topic": "em",
"diff": 2,
"q": "Four identical point charges +q sit at the corners of a square of side a. Taking V = 0 at infinity, the electric potential at the center of the square is (k = 1/(4πε₀))",
"opts": [
"4 kq/a",
"0",
"4√2 kq/a",
"kq/a",
"2√2 kq/a"
],
"ans": 2,
"solve": "Each corner is a/√2 from the center. V = 4 × kq/(a/√2) = 4√2 kq/a. The field at the center is zero by symmetry, but potential is a scalar and the four terms simply add.",
"expl": "Potentials add as numbers, fields add as vectors. Zero field does not mean zero potential.",
"bn": "বর্গের চার কোণে +q থাকলে কেন্দ্রে তড়িৎক্ষেত্র শূন্য, কিন্তু বিভব V = 4√2 kq/a।"
},
{
"id": "EM56",
"topic": "em",
"diff": 3,
"q": "A point charge q is placed at one corner of a cube. What is the electric flux through one of the three faces that do NOT touch that corner?",
"opts": [
"q/(8ε₀)",
"q/(6ε₀)",
"q/(48ε₀)",
"zero",
"q/(24ε₀)"
],
"ans": 4,
"solve": "Eight such cubes fit around the corner and together enclose q, so one cube receives q/(8ε₀). The three faces that meet at the charge contain the field lines (E lies in their planes), so they carry no flux. The three far faces share q/(8ε₀) equally, q/(24ε₀) each.",
"expl": "Use symmetry. Build a larger closed surface with the charge at its center.",
"bn": "ঘনকের এক কোণে আধান q থাকলে দূরের প্রতিটি তলের মধ্য দিয়ে ফ্লাক্স q/(24ε₀)।"
},
{
"id": "EM57",
"topic": "em",
"diff": 2,
"q": "An infinite slab of thickness 2d, centered on the plane x = 0, carries a uniform charge density ρ. For |x| &lt; d, the magnitude of the electric field is",
"opts": [
"ρd/ε₀",
"ρx/ε₀",
"ρd/(2ε₀)",
"ρx²/(2ε₀d)",
"ρx/(2ε₀)"
],
"ans": 1,
"solve": "By symmetry E = 0 on the midplane. Take a pillbox from the midplane to x with face area A. Then EA = ρxA/ε₀, so E = ρx/ε₀. Outside the slab the field is the constant ρd/ε₀.",
"expl": "Inside a thick slab the field grows linearly from zero at the midplane. Outside it is uniform.",
"bn": "পুরু আধানযুক্ত পাতের ভেতরে মধ্যতল থেকে x দূরত্বে তড়িৎক্ষেত্র E = ρx/ε₀।"
},
{
"id": "EM58",
"topic": "em",
"diff": 2,
"q": "In a region of space the electric potential is V(x, y) = 3x²y − y³, with V in volts and x, y in meters. The magnitude of the electric field at the point (1 m, 2 m) is",
"opts": [
"3 V/m",
"9 V/m",
"12 V/m",
"15 V/m",
"21 V/m"
],
"ans": 3,
"solve": "E = −∇V. E_x = −6xy = −12 V/m. E_y = −(3x² − 3y²) = −(3 − 12) = 9 V/m. |E| = √(144 + 81) = 15 V/m.",
"expl": "Take the negative gradient, then the magnitude. This V obeys Laplace's equation (∇²V = 6y − 6y = 0), so the region is free of charge.",
"bn": "V = 3x²y − y³ হলে (1, 2) বিন্দুতে E = −∇V এর মান 15 V/m।"
},
{
"id": "EM59",
"topic": "em",
"diff": 3,
"q": "A thin ring of radius R carries total charge Q spread uniformly. Along its axis, the magnitude of the electric field is greatest at a distance from the center equal to",
"opts": [
"R/√2",
"2R",
"√2 R",
"R/2",
"R"
],
"ans": 0,
"solve": "E(z) = kQz/(R² + z²)^(3/2). Setting dE/dz = 0 gives (R² + z²) − 3z² = 0, so z = R/√2. E is zero at the center and falls as 1/z² far away, so a maximum must exist in between.",
"expl": "Zero at the center, zero at infinity, so look for the maximum with one derivative.",
"bn": "আধানযুক্ত বলয়ের অক্ষ বরাবর তড়িৎক্ষেত্র সর্বোচ্চ হয় কেন্দ্র থেকে R/√2 দূরত্বে।"
},
{
"id": "EM60",
"topic": "em",
"diff": 2,
"q": "A solid sphere of radius R has charge density ρ(r) = ρ₀r/R. Inside the sphere, the magnitude of the electric field is proportional to",
"opts": [
"1/r²",
"1/r",
"r³",
"r²",
"r"
],
"ans": 3,
"solve": "Q_enc = ∫₀ʳ (ρ₀r′/R) 4πr′² dr′ = πρ₀r⁴/R. Gauss's law gives E(4πr²) = Q_enc/ε₀, so E = ρ₀r²/(4ε₀R), which is proportional to r².",
"expl": "If ρ ∝ rⁿ, then Q_enc ∝ r^(n+3) and the field inside goes as r^(n+1).",
"bn": "ρ ∝ r এমন গোলকের ভেতরে E = ρ₀r²/(4ε₀R), অর্থাৎ E ∝ r²।"
},
{
"id": "EM61",
"topic": "em",
"diff": 1,
"q": "A hemisphere of radius R sits in a uniform electric field E that is parallel to its symmetry axis. The magnitude of the electric flux through the curved surface is",
"opts": [
"πR²E",
"2πR²E",
"zero",
"πR²E/2",
"4πR²E"
],
"ans": 0,
"solve": "There is no charge inside the closed hemisphere, so the flux entering through the flat disk equals the flux leaving through the curved surface. The disk flux is E × πR².",
"expl": "Any two surfaces with the same rim (and no charge between them) carry the same flux. Use the easiest one.",
"bn": "সুষম ক্ষেত্রে অর্ধগোলকের বাঁকা পৃষ্ঠের ফ্লাক্স πR²E, যা সমতল ভিত্তির ফ্লাক্সের সমান।"
},
{
"id": "EM62",
"topic": "em",
"diff": 3,
"q": "A charge Q is placed on a conducting sphere of radius R. In a second case the same charge Q is spread uniformly through the volume of an insulating sphere of the same radius. The ratio of the electrostatic energy of the insulating sphere to that of the conducting sphere is",
"opts": [
"1/2",
"3/5",
"5/6",
"1",
"6/5"
],
"ans": 4,
"solve": "Conducting sphere U = Q²/(8πε₀R) = ½kQ²/R. Uniformly charged ball U = 3Q²/(20πε₀R) = (3/5)kQ²/R. The ratio is (3/5)/(1/2) = 6/5. The ball stores extra energy in the field inside it.",
"expl": "Remember U = (3/5)kQ²/R for a uniform ball. A shell has field only outside and U = ½kQ²/R.",
"bn": "আয়তনে সুষমভাবে ছড়ানো আধানের শক্তি (3/5)kQ²/R, পরিবাহী গোলকের ½kQ²/R, তাই অনুপাত 6/5।"
},
{
"id": "EM63",
"topic": "em",
"diff": 3,
"q": "A small electric dipole p is a distance r from a point charge q, with p pointing directly away from q along the line joining them. The magnitude of the force on the dipole is (k = 1/(4πε₀))",
"opts": [
"3kqp/r⁴",
"zero",
"kqp/r³",
"kqp/r²",
"2kqp/r³"
],
"ans": 4,
"solve": "The force on a dipole is F = (p·∇)E. Along the radial line E = kq/r², so F = p dE/dr = −2kqp/r³, magnitude 2kqp/r³. Newton's third law gives the same answer, because the dipole's axial field at q is 2kp/r³.",
"expl": "A dipole feels a force only in a nonuniform field, F = ∇(p·E). Its size is p times the field gradient.",
"bn": "বিন্দু আধান q থেকে r দূরে অরীয় দিকে থাকা দ্বিমেরুর উপর বলের মান 2kqp/r³।"
},
{
"id": "EM64",
"topic": "em",
"diff": 3,
"q": "Charges +q at x = −a, −2q at x = 0 and +q at x = +a form a linear quadrupole. Far away (r ≫ a), the magnitude of the electric field falls off as",
"opts": [
"1/r",
"1/r²",
"1/r³",
"1/r⁴",
"1/r⁵"
],
"ans": 3,
"solve": "The total charge is zero. The dipole moment is (+q)(−a) + (+q)(a) = 0. The first surviving term is the quadrupole term, with V ∝ 1/r³, so E ∝ 1/r⁴.",
"expl": "Monopole V ∝ 1/r, dipole 1/r², quadrupole 1/r³. The field always falls one power faster than the potential.",
"bn": "রৈখিক চতুর্মেরুর মোট আধান ও দ্বিমেরু ভ্রামক শূন্য, তাই দূরে E ∝ 1/r⁴।"
},
{
"id": "EM65",
"topic": "em",
"diff": 2,
"q": "A neutral thick conducting spherical shell has inner radius a and outer radius b. A point charge +q is placed at its center. The surface charge density on the outer surface is",
"opts": [
"zero",
"q/(4πa²)",
"−q/(4πb²)",
"q/(4πb²)",
"−q/(4πa²)"
],
"ans": 3,
"solve": "E = 0 inside the metal, so a Gaussian surface within the metal encloses zero net charge, and −q collects on the inner surface. The shell is neutral, so +q is left on the outer surface, spread uniformly, σ = q/(4πb²).",
"expl": "Inner surface always carries minus the enclosed charge. The outer charge is uniform for a spherical shell.",
"bn": "নিরপেক্ষ পরিবাহী খোলের কেন্দ্রে +q রাখলে বাইরের পৃষ্ঠে আধান ঘনত্ব q/(4πb²)।"
},
{
"id": "EM66",
"topic": "em",
"diff": 3,
"q": "A conductor carries surface charge density σ. The outward electrostatic force per unit area (the electrostatic pressure) on its surface is",
"opts": [
"2σ²/ε₀",
"σ²/(4ε₀)",
"σ²/ε₀",
"σ/(2ε₀)",
"σ²/(2ε₀)"
],
"ans": 4,
"solve": "The field just outside is σ/ε₀ and the field inside is zero. A surface charge does not push on itself, so it feels the average field σ/(2ε₀). The force per area is σ × σ/(2ε₀) = σ²/(2ε₀), the same as the field energy density ½ε₀E² just outside.",
"expl": "A surface charge feels the average of the fields on its two sides.",
"bn": "পরিবাহীর পৃষ্ঠে স্থিরবৈদ্যুতিক চাপ σ²/(2ε₀), যা বাইরের ক্ষেত্রের শক্তি ঘনত্বের সমান।"
},
{
"id": "EM67",
"topic": "em",
"diff": 2,
"q": "Two metal spheres, of radii R and 2R, are far apart and joined by a thin wire. The system carries total charge Q. The ratio σ_large/σ_small of their surface charge densities is",
"opts": [
"1/4",
"1/2",
"1",
"2",
"4"
],
"ans": 1,
"solve": "The spheres share one potential, so kQ₁/R = kQ₂/(2R), giving Q₂ = 2Q₁. Since σ = Q/(4πr²), σ_large/σ_small = (2Q₁/4R²)/(Q₁/R²) = 1/2.",
"expl": "Connected conductors share a potential, so σ ∝ 1/r. This is why charge piles up at sharp points.",
"bn": "তার দিয়ে যুক্ত গোলকের বিভব সমান, তাই বড় গোলকের পৃষ্ঠ আধান ঘনত্ব ছোটটির অর্ধেক।"
},
{
"id": "EM68",
"topic": "em",
"diff": 3,
"q": "A point charge q is at height d above an infinite grounded conducting plane. The induced surface charge density on the plane at the point directly below the charge is",
"opts": [
"zero",
"−q/(πd²)",
"−q/(2πd²)",
"−q/(8πd²)",
"−q/(4πd²)"
],
"ans": 2,
"solve": "With the image charge −q at depth d, the field just above the plane at the foot is 2kq/d², pointing down (both charges contribute equally). σ = ε₀E_n = −2ε₀kq/d² = −q/(2πd²).",
"expl": "σ = ε₀ × (normal field just outside). Integrated over the whole plane, the induced charge is exactly −q.",
"bn": "ভূসংযুক্ত সমতলের উপরে d উচ্চতায় q থাকলে ঠিক নিচে প্ররোচিত আধান ঘনত্ব −q/(2πd²)।"
},
{
"id": "EM69",
"topic": "em",
"diff": 3,
"q": "A point charge q is at distance D from the center of a grounded conducting sphere of radius R (D &gt; R). The image charge that gives the correct field outside the sphere is",
"opts": [
"−qR/D at distance R/D from the center",
"−qR/D at distance R²/D from the center",
"−q at distance R²/D from the center",
"−qR/D at distance D − R from the center",
"−qD/R at distance R²/D from the center"
],
"ans": 1,
"solve": "Put q′ on the line to q at distance b from the center. V = 0 on the whole sphere requires q′ = −qR/D and b = R²/D, a point inside the sphere. At the nearest point of the sphere, kq/(D − R) + kq′/(R − R²/D) = 0 indeed gives q′ = −qR/D.",
"expl": "Test any trial image with the nearest and farthest points of the sphere.",
"bn": "ভূসংযুক্ত গোলকের জন্য প্রতিবিম্ব আধান −qR/D, কেন্দ্র থেকে R²/D দূরত্বে।"
},
{
"id": "EM70",
"topic": "em",
"diff": 3,
"q": "A point charge q is brought slowly from infinity to a distance d from an infinite grounded conducting plane. The work done by the external agent is",
"opts": [
"−q²/(32πε₀d)",
"−q²/(8πε₀d)",
"−q²/(16πε₀d)",
"zero",
"−q²/(4πε₀d)"
],
"ans": 2,
"solve": "At distance x the attraction toward the plane is q²/(4πε₀(2x)²) = q²/(16πε₀x²). The agent holds the charge back, so W = ∫ from ∞ to d of q²/(16πε₀x²) dx = −q²/(16πε₀d). This is half of −q²/(8πε₀d), the energy of two real charges 2d apart, because only one real charge moves and the field fills only one side.",
"expl": "Energy with an image charge is half of the naive two-charge energy.",
"bn": "ভূসংযুক্ত সমতলের কাছে q আনতে বাহ্যিক কাজ −q²/(16πε₀d), সাধারণ দুই আধানের শক্তির অর্ধেক।"
},
{
"id": "EM71",
"topic": "em",
"diff": 2,
"q": "A point charge sits between two grounded conducting half-planes that meet at an angle of 60°. How many image charges are needed to satisfy the boundary conditions?",
"opts": [
"5",
"6",
"8",
"11",
"12"
],
"ans": 0,
"solve": "For a wedge of angle π/n (n an integer) the method of images needs 2n − 1 images. Here n = 3, so 5 images of alternating sign sit on a circle around the edge.",
"expl": "Check with n = 2, the familiar 90° corner, which needs 3 images.",
"bn": "60° কোণে মিলিত দুই ভূসংযুক্ত সমতলের মাঝে আধানের জন্য 5টি প্রতিবিম্ব আধান লাগে।"
},
{
"id": "EM72",
"topic": "em",
"diff": 3,
"q": "Free charge is placed inside an ohmic conductor with conductivity σ and permittivity ε. The charge density inside decays as e^(−t/τ) with τ equal to",
"opts": [
"ε/σ",
"σ/ε",
"εσ",
"1/(εσ)",
"√(ε/σ)"
],
"ans": 0,
"solve": "Continuity gives ∂ρ/∂t = −∇·J = −σ∇·E = −(σ/ε)ρ. So ρ(t) = ρ₀e^(−σt/ε) and τ = ε/σ. For copper τ is about 10⁻¹⁹ s, essentially instant.",
"expl": "Combine J = σE, Gauss's law and charge continuity.",
"bn": "পরিবাহীর ভেতরে মুক্ত আধান ε/σ সময় ধ্রুবকে সূচকীয়ভাবে ক্ষয় হয়।"
},
{
"id": "EM73",
"topic": "em",
"diff": 2,
"q": "A capacitor consists of two concentric thin conducting spherical shells of radii a and b (a &lt; b), with vacuum between them. Its capacitance is",
"opts": [
"4πε₀(b − a)",
"4πε₀b²/(b − a)",
"2πε₀ab/(b − a)",
"4πε₀a",
"4πε₀ab/(b − a)"
],
"ans": 4,
"solve": "With ±Q on the shells, V = kQ(1/a − 1/b) = Q(b − a)/(4πε₀ab). So C = Q/V = 4πε₀ab/(b − a).",
"expl": "Check limits. b → ∞ gives 4πε₀a, an isolated sphere. b − a = d ≪ a gives ε₀(4πa²)/d, a parallel-plate capacitor.",
"bn": "এককেন্দ্রিক গোলীয় ধারকের ধারকত্ব 4πε₀ab/(b − a)।"
},
{
"id": "EM74",
"topic": "em",
"diff": 2,
"q": "A long coaxial capacitor has inner radius a, outer radius b, and vacuum between the conductors. Its capacitance per unit length is",
"opts": [
"2πε₀a/(b − a)",
"2πε₀/ln(b/a)",
"2πε₀ ln(b/a)",
"πε₀/ln(b/a)",
"4πε₀/ln(b/a)"
],
"ans": 1,
"solve": "Between the conductors E = λ/(2πε₀r). Then V = (λ/(2πε₀)) ln(b/a) and C/L = λ/V = 2πε₀/ln(b/a).",
"expl": "Cylinders give logarithms, spheres give 1/a − 1/b.",
"bn": "সমাক্ষ বেলনাকার ধারকের একক দৈর্ঘ্যের ধারকত্ব 2πε₀/ln(b/a)।"
},
{
"id": "EM75",
"topic": "em",
"diff": 2,
"q": "A capacitor C is charged to voltage V and disconnected from the battery. It is then connected to an uncharged capacitor of capacitance 2C. What fraction of the original stored energy remains stored?",
"opts": [
"1/3",
"4/9",
"1/2",
"2/3",
"8/9"
],
"ans": 0,
"solve": "Charge is conserved, CV = (3C)V′, so V′ = V/3. The final energy is ½(3C)(V/3)² = CV²/6, which is one third of ½CV². The other two thirds is lost in the wires (heat and radiation).",
"expl": "Charge is conserved when capacitors share charge. Energy is not.",
"bn": "C ধারক থেকে অচার্জিত 2C ধারকে আধান ভাগ হলে মূল শক্তির কেবল 1/3 অংশ সঞ্চিত থাকে।"
},
{
"id": "EM76",
"topic": "em",
"diff": 2,
"q": "A dielectric slab with κ = 3 fills the whole gap of a parallel-plate capacitor over half of the plate area, and the other half is vacuum. If the capacitance with no slab is C₀, the new capacitance is",
"opts": [
"0.67 C₀",
"0.75 C₀",
"1.33 C₀",
"1.5 C₀",
"2 C₀"
],
"ans": 4,
"solve": "The two halves are capacitors in parallel, each with half the area. C = (C₀/2)(1) + (C₀/2)(3) = 2C₀. (Filling half the gap thickness instead would give the series result 1.5 C₀.)",
"expl": "Side by side means parallel, so capacitances add. Stacked layers mean series.",
"bn": "অর্ধেক ক্ষেত্রফলে κ = 3 ডাইইলেকট্রিক থাকলে দুই অংশ সমান্তরাল, মোট ধারকত্ব 2C₀।"
},
{
"id": "EM77",
"topic": "em",
"diff": 3,
"q": "A parallel-plate capacitor with free charge density ±σ on its plates is filled with a linear dielectric of constant κ. The bound surface charge density on the dielectric face next to the positive plate is",
"opts": [
"−σ/κ",
"−σκ",
"σ(1 − 1/κ)",
"−σ(κ − 1)",
"−σ(1 − 1/κ)"
],
"ans": 4,
"solve": "D = σ, so E = σ/(κε₀) and P = ε₀(κ − 1)E = σ(1 − 1/κ). The bound charge is σ_b = P·n̂. At the face touching the positive plate the outward normal points against P, so σ_b = −σ(1 − 1/κ). The net charge there is σ/κ, which gives the reduced field.",
"expl": "Bound charge partly cancels the free charge, leaving σ_free + σ_bound = σ/κ.",
"bn": "ধনাত্মক পাতের পাশে ডাইইলেকট্রিকের বদ্ধ আধান ঘনত্ব −σ(1 − 1/κ)।"
},
{
"id": "EM78",
"topic": "em",
"diff": 3,
"q": "A parallel-plate capacitor C stays connected to a battery of voltage V while its plate separation is slowly doubled. The change in the energy stored in the capacitor is",
"opts": [
"zero",
"−CV²/2",
"−CV²/4",
"+CV²/4",
"+CV²/2"
],
"ans": 2,
"solve": "C becomes C/2 while V stays fixed, so U goes from ½CV² to ¼CV² and ΔU = −CV²/4. The charge drops by CV/2, so the battery absorbs CV²/2. The work you do pulling the plates apart is ΔU + CV²/2 = +CV²/4.",
"expl": "Fixed V means use U = ½CV². Fixed Q means use U = Q²/(2C).",
"bn": "ব্যাটারি যুক্ত রেখে পাতের দূরত্ব দ্বিগুণ করলে সঞ্চিত শক্তি CV²/4 কমে যায়।"
},
{
"id": "EM79",
"topic": "em",
"diff": 3,
"q": "A static electric field crosses a flat boundary from vacuum into a linear dielectric with κ = 3. There is no free charge on the boundary. In vacuum the field makes an angle of 45° with the normal. If θ₂ is the angle from the normal inside the dielectric, tan θ₂ equals",
"opts": [
"1/3",
"√3",
"1/√3",
"1",
"3"
],
"ans": 4,
"solve": "Tangential E is continuous, E₁ sin θ₁ = E₂ sin θ₂. Normal D is continuous, ε₀E₁ cos θ₁ = 3ε₀E₂ cos θ₂. Dividing the two gives tan θ₂ = 3 tan θ₁ = 3.",
"expl": "tan θ₂/tan θ₁ = ε₂/ε₁. Field lines bend away from the normal in the medium with larger permittivity.",
"bn": "সীমানায় E এর স্পর্শক ও D এর লম্ব উপাংশ অবিচ্ছিন্ন, তাই tan θ₂ = κ tan θ₁ = 3।"
},
{
"id": "EM80",
"topic": "em",
"diff": 1,
"q": "Capacitors of 2 μF and 4 μF are connected in series across a 12 V battery. The voltage across the 4 μF capacitor is",
"opts": [
"4 V",
"6 V",
"8 V",
"9 V",
"12 V"
],
"ans": 0,
"solve": "In series both carry the same charge. C_eq = (2 × 4)/(2 + 4) = 4/3 μF, so Q = 16 μC. V = Q/C = 16/4 = 4 V across the 4 μF capacitor (and 8 V across the 2 μF one).",
"expl": "In series the larger capacitor takes the smaller voltage.",
"bn": "শ্রেণিতে 2 μF ও 4 μF ধারক 12 V এ যুক্ত হলে 4 μF ধারকে বিভব 4 V।"
},
{
"id": "EM81",
"topic": "em",
"diff": 3,
"q": "Twelve identical resistors R form the edges of a cube. The equivalent resistance between two diagonally opposite corners is",
"opts": [
"3R/4",
"R",
"5R/6",
"2R/3",
"R/2"
],
"ans": 2,
"solve": "By symmetry the current I splits into three equal parts (I/3) on the first three edges, six parts (I/6) on the six middle edges, and three parts (I/3) on the last edges. V = R(I/3) + R(I/6) + R(I/3) = 5IR/6.",
"expl": "Points at the same potential by symmetry can be joined without changing anything.",
"bn": "ঘনকের ১২টি সমান রোধের ক্ষেত্রে বিপরীত কর্ণ কোণদ্বয়ের মধ্যে তুল্য রোধ 5R/6।"
},
{
"id": "EM82",
"topic": "em",
"diff": 3,
"q": "An infinite ladder is built from identical resistors R. Each section has one resistor R along the top rail followed by one resistor R across the two rails. The input resistance of the ladder is",
"opts": [
"R√2",
"R(1 + √5)/2",
"R(1 + √3)",
"R",
"2R"
],
"ans": 1,
"solve": "Adding one more section in front does not change an infinite ladder, so R_in = R + R·R_in/(R + R_in). This gives R_in² − R·R_in − R² = 0, so R_in = R(1 + √5)/2 ≈ 1.62R.",
"expl": "For infinite networks, use self-similarity.",
"bn": "অসীম রোধ-মই নেটওয়ার্কের ইনপুট রোধ R(1 + √5)/2, অর্থাৎ প্রায় 1.62R।"
},
{
"id": "EM83",
"topic": "em",
"diff": 2,
"q": "Two batteries, of emf 12 V and 6 V, each have internal resistance 2 Ω. They are connected in parallel (positive terminals together) across a 1 Ω load resistor. The current through the load is",
"opts": [
"0.75 A",
"1.5 A",
"3.0 A",
"3.75 A",
"4.5 A"
],
"ans": 4,
"solve": "Let V be the voltage across the load. Current balance at the top node gives (12 − V)/2 + (6 − V)/2 = V/1, so 9 − V = V and V = 4.5 V. The load current is 4.5 A. The 12 V battery supplies 3.75 A and the 6 V battery 0.75 A.",
"expl": "Use the node-voltage method. One unknown, one equation.",
"bn": "12 V ও 6 V ব্যাটারি সমান্তরালে 1 Ω লোডে যুক্ত হলে লোডে প্রবাহ 4.5 A।"
},
{
"id": "EM84",
"topic": "em",
"diff": 2,
"q": "A battery has emf 12 V and internal resistance 3 Ω. The maximum power it can deliver to an external load resistor is",
"opts": [
"12 W",
"16 W",
"24 W",
"36 W",
"48 W"
],
"ans": 0,
"solve": "Maximum power transfer occurs when the load equals the internal resistance, R = 3 Ω. Then I = 12/6 = 2 A and P = I²R = 4 × 3 = 12 W. In general P_max = ε²/(4r).",
"expl": "Match the load to the internal resistance. The efficiency at that point is only 50%.",
"bn": "তড়িৎচালক বল 12 V ও অভ্যন্তরীণ রোধ 3 Ω হলে লোডে সর্বোচ্চ ক্ষমতা ε²/(4r) = 12 W।"
},
{
"id": "EM85",
"topic": "em",
"diff": 2,
"q": "A copper wire carries a fixed current. It is replaced by a copper wire of half the diameter carrying the same current. The electron drift speed changes by a factor of",
"opts": [
"1/4",
"1/2",
"1",
"2",
"4"
],
"ans": 4,
"solve": "I = nqAv_d. The carrier density n, the charge q and the current I are unchanged. Half the diameter makes A one quarter as large, so v_d becomes 4 times larger.",
"expl": "Same current through a smaller cross section means faster drift.",
"bn": "একই প্রবাহে তারের ব্যাস অর্ধেক হলে ইলেকট্রনের সঞ্চরণ বেগ 4 গুণ হয়।"
},
{
"id": "EM86",
"topic": "em",
"diff": 3,
"q": "A capacitor discharges through a resistor with time constant τ = RC. The stored energy falls to half its initial value at time",
"opts": [
"τ ln 2",
"τ/2",
"(τ/2) ln 2",
"τ",
"2τ ln 2"
],
"ans": 2,
"solve": "Q ∝ e^(−t/τ), so U ∝ Q² ∝ e^(−2t/τ). Setting e^(−2t/τ) = ½ gives t = (τ/2) ln 2 ≈ 0.35τ.",
"expl": "Energy decays twice as fast as charge or voltage.",
"bn": "RC নির্গমনে সঞ্চিত শক্তি অর্ধেক হয় t = (τ/2) ln 2 সময়ে, কারণ U ∝ Q²।"
},
{
"id": "EM87",
"topic": "em",
"diff": 2,
"q": "An ideal 9 V battery is connected in series with a 1 kΩ resistor and a 2 kΩ resistor. A capacitor is connected in parallel with the 2 kΩ resistor. Long after the circuit is closed, the voltage across the capacitor is",
"opts": [
"0 V",
"3 V",
"4.5 V",
"6 V",
"9 V"
],
"ans": 3,
"solve": "In steady state no current flows into the capacitor, so it acts as an open circuit. The two resistors form a voltage divider and V_C = 9 × 2/3 = 6 V.",
"expl": "In DC steady state a capacitor is an open circuit and an inductor a short. Just after switching, an uncharged capacitor acts as a short and an inductor as an open circuit.",
"bn": "দীর্ঘ সময় পর ধারক খোলা বর্তনীর মতো আচরণ করে, তাই 2 kΩ রোধের সমান্তরাল ধারকে বিভব 6 V।"
},
{
"id": "EM88",
"topic": "em",
"diff": 2,
"q": "An ideal 10 V battery and a switch are in series with a 5 Ω resistor R₁ and a parallel combination of a second 5 Ω resistor R₂ and an ideal inductor L. What is the battery current just after the switch closes, and long after?",
"opts": [
"Just after: 1 A. Long after: 1 A.",
"Just after: 2 A. Long after: 1 A.",
"Just after: 0. Long after: 2 A.",
"Just after: 0. Long after: 1 A.",
"Just after: 1 A. Long after: 2 A."
],
"ans": 4,
"solve": "Just after closing, the inductor current is still zero, so the inductor acts as an open circuit. The current flows through R₁ and R₂ in series, I = 10/10 = 1 A. Long after, the ideal inductor shorts out R₂, so I = 10/5 = 2 A.",
"expl": "An inductor keeps its current continuous. It starts open and ends as a short.",
"bn": "সুইচ বন্ধের ঠিক পরে আবেশক খোলা বর্তনীর মতো (1 A), দীর্ঘ সময় পরে শর্ট সার্কিটের মতো (2 A)।"
},
{
"id": "EM89",
"topic": "em",
"diff": 2,
"q": "A series RLC circuit has R = 30 Ω, inductive reactance X_L = 80 Ω and capacitive reactance X_C = 40 Ω. It is driven by a source of 100 V rms. The rms current is",
"opts": [
"0.67 A",
"1.0 A",
"1.25 A",
"2.0 A",
"3.3 A"
],
"ans": 3,
"solve": "Z = √(R² + (X_L − X_C)²) = √(900 + 1600) = 50 Ω. I = 100/50 = 2.0 A.",
"expl": "Reactances subtract, because the inductor and capacitor voltages are 180° out of phase.",
"bn": "R = 30 Ω ও X_L − X_C = 40 Ω হলে প্রতিবন্ধক 50 Ω, তাই rms প্রবাহ 2 A।"
},
{
"id": "EM90",
"topic": "em",
"diff": 2,
"q": "A series RLC circuit with R = 8 Ω, X_L = 10 Ω and X_C = 4 Ω is driven at 50 V rms. The average power delivered to the circuit is",
"opts": [
"150 W",
"200 W",
"250 W",
"312 W",
"625 W"
],
"ans": 1,
"solve": "Z = √(8² + 6²) = 10 Ω and I_rms = 5 A. Only the resistor absorbs power, P = I²R = 25 × 8 = 200 W. Check with P = V I cos φ = 50 × 5 × 0.8 = 200 W.",
"expl": "Average power = I_rms²R = V_rms I_rms cos φ, with cos φ = R/Z.",
"bn": "এই শ্রেণি RLC বর্তনীতে গড় ক্ষমতা I²R = 200 W, কারণ কেবল রোধ শক্তি শোষণ করে।"
},
{
"id": "EM91",
"topic": "em",
"diff": 1,
"q": "A series circuit has L = 0.1 H and C = 10 μF. Its resonant frequency f is about",
"opts": [
"16 Hz",
"50 Hz",
"100 Hz",
"160 Hz",
"1000 Hz"
],
"ans": 3,
"solve": "ω₀ = 1/√(LC) = 1/√(10⁻⁶ s²) = 1000 rad/s. f = ω₀/(2π) ≈ 160 Hz.",
"expl": "Do not forget the 2π. 1000 is the angular frequency in rad/s.",
"bn": "L = 0.1 H ও C = 10 μF হলে অনুনাদ কম্পাঙ্ক f = 1/(2π√(LC)) ≈ 160 Hz।"
},
{
"id": "EM92",
"topic": "em",
"diff": 3,
"q": "A series RLC circuit has R = 10 Ω, L = 10 mH and C = 1 μF. Its quality factor Q is",
"opts": [
"10",
"100",
"1000",
"10⁴",
"10⁵"
],
"ans": 0,
"solve": "ω₀ = 1/√(LC) = 1/√(10⁻⁸ s²) = 10⁴ rad/s. Q = ω₀L/R = (10⁴)(10⁻²)/10 = 10. The same follows from Q = (1/R)√(L/C) = 100/10.",
"expl": "For a series RLC circuit, Q = ω₀L/R = (1/R)√(L/C) = ω₀/Δω, with bandwidth Δω = R/L.",
"bn": "এই শ্রেণি RLC বর্তনীর গুণমান Q = (1/R)√(L/C) = 10।"
},
{
"id": "EM93",
"topic": "em",
"diff": 2,
"q": "In an ideal LC circuit the maximum charge on the capacitor is Q₀. When the charge is Q₀/2, the magnitude of the current is",
"opts": [
"(1/√2) Q₀/√(LC)",
"(√3/2) Q₀/√(LC)",
"Q₀/√(LC)",
"(3/4) Q₀/√(LC)",
"(1/2) Q₀/√(LC)"
],
"ans": 1,
"solve": "Energy conservation gives Q₀²/(2C) = q²/(2C) + ½LI². With q = Q₀/2, ½LI² = (3/4)Q₀²/(2C), so I = (√3/2)Q₀/√(LC).",
"expl": "q = Q₀ cos ωt and I = −ωQ₀ sin ωt. When cos ωt = ½, |sin ωt| = √3/2.",
"bn": "LC বর্তনীতে আধান Q₀/2 হলে প্রবাহ (√3/2)ωQ₀, যেখানে ω = 1/√(LC)।"
},
{
"id": "EM94",
"topic": "em",
"diff": 2,
"q": "A low-pass filter is made of a resistor R in series with a capacitor C, with the output taken across C. At angular frequency ω = 1/(RC), the output compared with the input has",
"opts": [
"amplitude ratio 1/2 and a 90° lag",
"amplitude ratio 1 and no phase shift",
"amplitude ratio 1/√2 and a 45° lag",
"amplitude ratio 1/2 and a 45° lag",
"amplitude ratio 1/√2 and a 45° lead"
],
"ans": 2,
"solve": "V_out/V_in = (1/(iωC))/(R + 1/(iωC)) = 1/(1 + iωRC) = 1/(1 + i) at ω = 1/(RC). The magnitude is 1/√2 and the phase is −45°, a lag.",
"expl": "At the corner frequency the output power is half the input power (−3 dB).",
"bn": "RC নিম্ন-পাস ফিল্টারে ω = 1/(RC) তে বিস্তার অনুপাত 1/√2 এবং আউটপুট 45° পিছিয়ে থাকে।"
},
{
"id": "EM95",
"topic": "em",
"diff": 3,
"q": "A sawtooth voltage rises linearly from 0 to V₀ and then drops instantly back to 0, repeating. Its rms value is",
"opts": [
"V₀/√3",
"V₀",
"V₀/2",
"V₀/√2",
"V₀/3"
],
"ans": 0,
"solve": "V_rms² = (1/T)∫₀ᵀ (V₀t/T)² dt = V₀²/3, so V_rms = V₀/√3 ≈ 0.58V₀. The average value is V₀/2.",
"expl": "rms means root of the mean of the square. For a sine it is V₀/√2, for a square wave V₀.",
"bn": "করাত-দাঁত তরঙ্গের rms মান V₀/√3, আর গড় মান V₀/2।"
},
{
"id": "EM96",
"topic": "em",
"diff": 3,
"q": "A square loop of side a carries current I. The magnitude of the magnetic field at its center is",
"opts": [
"√2 μ₀I/(πa)",
"μ₀I/(2a)",
"2√2 μ₀I/(πa)",
"2μ₀I/(πa)",
"4μ₀I/(πa)"
],
"ans": 2,
"solve": "Each side is a distance a/2 from the center and subtends ±45°. A finite straight segment gives B = (μ₀I/(4πd))(sin 45° + sin 45°) = √2 μ₀I/(2πa) with d = a/2. The four sides add, giving 2√2 μ₀I/(πa) ≈ 0.90 μ₀I/a.",
"expl": "A finite straight segment gives B = (μ₀I/(4πd))(sin θ₁ + sin θ₂), with angles measured from the perpendicular.",
"bn": "a বাহুর বর্গাকার লুপের কেন্দ্রে চৌম্বক ক্ষেত্র 2√2 μ₀I/(πa)।"
},
{
"id": "EM97",
"topic": "em",
"diff": 3,
"q": "A long wire is bent into a hairpin, two long parallel straight sections joined by a semicircle of radius R, and carries current I. The straight sections extend to infinity. The magnetic field at the center of the semicircle has magnitude",
"opts": [
"μ₀I(π + 1)/(2πR)",
"μ₀I/(2R)",
"μ₀I/(4R)",
"μ₀I/(2πR)",
"μ₀I(π + 2)/(4πR)"
],
"ans": 4,
"solve": "The semicircle is half a loop and gives μ₀I/(4R). Each straight section is a semi-infinite wire that ends level with the center at perpendicular distance R, giving μ₀I/(4πR). All three contributions point the same way. Total μ₀I/(4R) + μ₀I/(2πR) = μ₀I(π + 2)/(4πR).",
"expl": "A semi-infinite wire gives half the field of an infinite wire at a point level with its end.",
"bn": "হেয়ারপিন তারের অর্ধবৃত্তের কেন্দ্রে ক্ষেত্র μ₀I(π + 2)/(4πR), অর্ধবৃত্ত ও দুই সোজা অংশের যোগফল।"
},
{
"id": "EM98",
"topic": "em",
"diff": 2,
"q": "A circular loop of radius R carries current I. At a point on its axis a distance √3 R from the center, the magnetic field is what fraction of the field at the center?",
"opts": [
"1/8",
"1/4",
"1/3",
"1/2",
"3/4"
],
"ans": 0,
"solve": "B(z) = μ₀IR²/(2(R² + z²)^(3/2)). With z² = 3R², (R² + z²)^(3/2) = (4R²)^(3/2) = 8R³, so B = μ₀I/(16R). This is 1/8 of the center value μ₀I/(2R).",
"expl": "On the axis B(z)/B(0) = (1 + z²/R²)^(−3/2).",
"bn": "লুপের অক্ষে কেন্দ্র থেকে √3 R দূরত্বে চৌম্বক ক্ষেত্র কেন্দ্রের ক্ষেত্রের 1/8 অংশ।"
},
{
"id": "EM99",
"topic": "em",
"diff": 2,
"q": "A toroid of N turns carrying current I has a rectangular cross section with inner radius a and outer radius 2a. The ratio of the magnetic field just inside the outer wall to that just inside the inner wall is",
"opts": [
"1/4",
"1/2",
"1",
"2",
"4"
],
"ans": 1,
"solve": "Ampère's law around a circle of radius r inside the core gives B(2πr) = μ₀NI, so B = μ₀NI/(2πr) ∝ 1/r. The ratio is a/(2a) = 1/2.",
"expl": "The field of a toroid is not uniform. It falls as 1/r across the core and is zero outside.",
"bn": "টরয়েডের ভেতরে B ∝ 1/r, তাই বাইরের দেয়ালের কাছে ক্ষেত্র ভেতরের দেয়ালের কাছের ক্ষেত্রের অর্ধেক।"
},
{
"id": "EM100",
"topic": "em",
"diff": 3,
"q": "A long hollow conducting cylinder of inner radius a and outer radius b carries a current I spread uniformly over its cross section. For a &lt; r &lt; b, the magnitude of the magnetic field is",
"opts": [
"μ₀Ir/(2πb²)",
"μ₀I(r² − a²)/(2πr(b² − a²))",
"zero",
"μ₀I(r − a)/(2πr(b − a))",
"μ₀I/(2πr)"
],
"ans": 1,
"solve": "The current density is I/(π(b² − a²)), so the current enclosed by a circle of radius r is I(r² − a²)/(b² − a²). Ampère's law, B(2πr) = μ₀I_enc, gives the result. It rises from 0 at r = a to μ₀I/(2πb) at r = b.",
"expl": "Ampère's law needs only the enclosed current.",
"bn": "ফাঁপা পুরু বেলনের ভেতরে (a &lt; r &lt; b) B = μ₀I(r² − a²)/(2πr(b² − a²))।"
},
{
"id": "EM101",
"topic": "em",
"diff": 2,
"q": "A wire bent into a semicircle of radius R lies in a plane perpendicular to a uniform magnetic field B and carries current I. The magnitude of the net magnetic force on the semicircle is",
"opts": [
"IRB",
"πIRB",
"2IRB",
"zero",
"πIRB/2"
],
"ans": 2,
"solve": "In a uniform field the force on any wire depends only on the straight vector from its start to its end, F = I L × B. Here L is the diameter 2R, so F = 2IRB.",
"expl": "In a uniform field a closed loop feels zero net force, and any curved wire acts like the straight wire between its ends.",
"bn": "সুষম ক্ষেত্রে অর্ধবৃত্তাকার তারের উপর বল এর ব্যাসের সমান সোজা তারের মতো, F = 2IRB।"
},
{
"id": "EM102",
"topic": "em",
"diff": 1,
"q": "A rectangular coil of 100 turns and area 0.01 m² carries 2 A in a uniform 0.5 T field that lies in the plane of the coil. The torque on the coil is",
"opts": [
"1 N·m",
"2 N·m",
"5 N·m",
"10 N·m",
"100 N·m"
],
"ans": 0,
"solve": "τ = NIAB sin 90° = 100 × 2 × 0.01 × 0.5 = 1 N·m. The torque is largest when B lies in the plane of the coil, so the magnetic moment is perpendicular to B.",
"expl": "τ = m × B with m = NIA.",
"bn": "কয়েলের তলে চৌম্বক ক্ষেত্র থাকলে টর্ক NIAB = 1 N·m।"
},
{
"id": "EM103",
"topic": "em",
"diff": 2,
"q": "A proton (mass m, charge e) enters a uniform magnetic field B with speed v at 60° to the field direction. The pitch of its helical path, the distance it advances along B in one revolution, is",
"opts": [
"√3 πmv/(eB)",
"πmv/(2eB)",
"2πmv/(eB)",
"2πmv/(√3 eB)",
"πmv/(eB)"
],
"ans": 4,
"solve": "The period T = 2πm/(eB) does not depend on speed. The velocity component along B is v cos 60° = v/2. The pitch is (v/2)T = πmv/(eB).",
"expl": "Only v⊥ sets the radius and only v∥ sets the pitch. The period depends on neither.",
"bn": "60° কোণে প্রবেশ করা প্রোটনের সর্পিল পথের পিচ (v cos 60°)(2πm/eB) = πmv/(eB)।"
},
{
"id": "EM104",
"topic": "em",
"diff": 2,
"q": "An electron moves in a uniform 1.0 T magnetic field. Its cyclotron frequency f is closest to (e/m ≈ 1.76 × 10¹¹ C/kg)",
"opts": [
"28 MHz",
"280 MHz",
"2.8 GHz",
"28 GHz",
"176 GHz"
],
"ans": 3,
"solve": "ω = eB/m = 1.76 × 10¹¹ rad/s. f = ω/(2π) ≈ 2.8 × 10¹⁰ Hz = 28 GHz.",
"expl": "Electron cyclotron frequency is 28 GHz per tesla, a handy number in plasma physics.",
"bn": "1 T ক্ষেত্রে ইলেকট্রনের সাইক্লোট্রন কম্পাঙ্ক প্রায় 28 GHz।"
},
{
"id": "EM105",
"topic": "em",
"diff": 3,
"q": "Two small bar magnets (magnetic dipoles) lie along a common axis, separated by a distance r much larger than their size. The force between them varies as",
"opts": [
"1/r⁴",
"1/r³",
"1/r²",
"independent of r",
"1/r⁶"
],
"ans": 0,
"solve": "The field of one dipole falls as 1/r³. The force on the other dipole is F = ∇(m·B), which adds one more power of r, giving 1/r⁴. The interaction energy itself goes as 1/r³.",
"expl": "Each derivative adds one power of 1/r.",
"bn": "দুটি চৌম্বক দ্বিমেরুর মধ্যে বল 1/r⁴ অনুযায়ী কমে।"
},
{
"id": "EM106",
"topic": "em",
"diff": 3,
"q": "A charged particle starts from rest in uniform perpendicular fields, E along y and B along z. Ignoring gravity, the maximum speed it reaches is",
"opts": [
"E/B",
"√2 E/B",
"2E/B",
"unlimited, because it accelerates forever",
"E/(2B)"
],
"ans": 2,
"solve": "In a frame moving with the drift velocity E/B along x (the E × B direction), the particle simply circles with speed E/B. In the lab its velocity is drift plus circular motion, so its speed ranges from 0 to 2E/B along a cycloid.",
"expl": "Drift velocity v_d = E × B/B². On the cycloid the speed swings between 0 and 2v_d.",
"bn": "পরস্পর লম্ব E ও B ক্ষেত্রে স্থির অবস্থা থেকে শুরু করা কণা সাইক্লয়েড পথে চলে, সর্বোচ্চ বেগ 2E/B।"
},
{
"id": "EM107",
"topic": "em",
"diff": 3,
"q": "Which of the following could be a static magnetic field in a region of space that contains no currents? (k is a constant)",
"opts": [
"B = k(−y, x, 0)",
"B = k(x, −y, 0)",
"B = k(x, y, 0)",
"B = k(y, 0, 0)",
"B = k(0, 0, x)"
],
"ans": 1,
"solve": "B must satisfy ∇·B = 0 always and ∇×B = 0 where there is no current. k(x, −y, 0) has divergence k − k = 0 and zero curl. k(x, y, 0) has divergence 2k. k(−y, x, 0) has curl 2k ẑ. k(y, 0, 0) has curl −k ẑ. k(0, 0, x) has curl −k ŷ.",
"expl": "Check both the divergence and the curl.",
"bn": "স্রোতহীন অঞ্চলে ∇·B = 0 ও ∇×B = 0 দুটোই লাগবে, কেবল B = k(x, −y, 0) দুটি শর্ত মানে।"
},
{
"id": "EM108",
"topic": "em",
"diff": 3,
"q": "A long coaxial cable has an inner conductor of radius a and a thin outer conductor of radius b. Equal and opposite currents flow on the conductor surfaces. Its self-inductance per unit length is",
"opts": [
"(μ₀/π) ln(b/a)",
"(μ₀/2π) ln(b/a)",
"μ₀ ln(b/a)",
"μ₀(b − a)/(2πa)",
"(μ₀/4π) ln(b/a)"
],
"ans": 1,
"solve": "B = μ₀I/(2πr) only between the conductors. The energy per unit length is ∫ (B²/(2μ₀)) 2πr dr = (μ₀I²/(4π)) ln(b/a). Setting this equal to ½LI² gives L per length = (μ₀/(2π)) ln(b/a). The flux linkage method gives the same result.",
"expl": "Find inductance from energy, ½LI² = ∫ B²/(2μ₀) dV.",
"bn": "সমাক্ষ তারের একক দৈর্ঘ্যের স্বাবেশাঙ্ক (μ₀/2π) ln(b/a)।"
},
{
"id": "EM109",
"topic": "em",
"diff": 2,
"q": "A long solenoid with n turns per unit length carries current I and is filled with a linear magnetic material of permeability μ. Inside, the magnitudes of H and B are",
"opts": [
"H = nI and B = μ₀nI",
"H = μnI/μ₀ and B = μnI",
"H = nI/μ and B = nI",
"H = nI and B = μnI",
"H = μnI and B = μ₀nI"
],
"ans": 3,
"solve": "Ampère's law for H involves only free current, ∮H·dl = I_free, so H = nI whatever material fills the core. Then B = μH = μnI.",
"expl": "H is set by free currents. The material changes B through the magnetization.",
"bn": "চৌম্বক পদার্থে ভরা সলিনয়েডে H = nI (কেবল মুক্ত প্রবাহ থেকে), আর B = μnI।"
},
{
"id": "EM110",
"topic": "em",
"diff": 3,
"q": "A long cylinder has uniform magnetization M along its axis. The bound surface current density on its curved surface and the magnetic field B deep inside are",
"opts": [
"K_b = 0 and B = μ₀M",
"K_b = 2M around the axis and B = μ₀M/2",
"K_b = M along the axis and B = 0",
"K_b = M around the axis and B = 0",
"K_b = M around the axis and B = μ₀M"
],
"ans": 4,
"solve": "Inside, J_b = ∇×M = 0 because M is uniform. On the curved surface K_b = M × n̂, of magnitude M, circling the axis. This is exactly a solenoid with nI = M, so B = μ₀M inside (and H = 0 there).",
"expl": "A uniformly magnetized long rod is equivalent to a solenoid with surface current M.",
"bn": "অক্ষ বরাবর সুষম চুম্বকায়িত দীর্ঘ বেলনের পৃষ্ঠে বদ্ধ প্রবাহ K_b = M (অক্ষের চারদিকে) এবং ভেতরে B = μ₀M।"
},
{
"id": "EM111",
"topic": "em",
"diff": 2,
"q": "In the Meissner state, a type-I superconductor behaves like a material with magnetic susceptibility χ equal to",
"opts": [
"−1",
"−10⁻⁵",
"0",
"+10⁻⁵",
"+1"
],
"ans": 0,
"solve": "The Meissner effect expels B from the bulk. B = μ₀(H + M) = 0 means M = −H, so χ = −1. The superconductor is a perfect diamagnet.",
"expl": "Ordinary diamagnets have χ ≈ −10⁻⁵, paramagnets a small positive χ, ferromagnets a very large χ.",
"bn": "মাইসনার অবস্থায় অতিপরিবাহী নিখুঁত ডায়াচুম্বক, তার চৌম্বক প্রবণতা χ = −1।"
},
{
"id": "EM112",
"topic": "em",
"diff": 2,
"q": "A paramagnetic salt obeys Curie's law. When it is warmed from 100 K to 300 K, its magnetic susceptibility changes by a factor of",
"opts": [
"1/9",
"1/3",
"1",
"3",
"9"
],
"ans": 1,
"solve": "Curie's law is χ = C/T. Raising T by a factor of 3 lowers χ by a factor of 3.",
"expl": "Thermal agitation fights the alignment of the moments, so χ ∝ 1/T.",
"bn": "কুরি সূত্র χ = C/T অনুযায়ী 100 K থেকে 300 K এ গরম করলে চৌম্বক প্রবণতা 1/3 গুণ হয়।"
},
{
"id": "EM113",
"topic": "em",
"diff": 2,
"q": "A coil of 50 turns and area 0.02 m² rotates at 100 rad/s about an axis perpendicular to a uniform 0.5 T magnetic field. The peak emf is",
"opts": [
"50 V",
"71 V",
"100 V",
"157 V",
"314 V"
],
"ans": 0,
"solve": "The flux linkage is NBA cos ωt, so the emf is NBAω sin ωt. The peak is 50 × 0.5 × 0.02 × 100 = 50 V. The rms value is about 35 V.",
"expl": "Peak emf of a generator = NBAω.",
"bn": "ঘূর্ণায়মান কয়েলের সর্বোচ্চ তড়িৎচালক বল NBAω = 50 V।"
},
{
"id": "EM114",
"topic": "em",
"diff": 3,
"q": "A conducting bar of mass m slides without friction on two parallel rails a distance L apart, joined at one end by a resistor R. A uniform field B is perpendicular to the plane of the rails. The bar is given an initial speed v₀ and no other force acts. The total distance it travels before stopping is",
"opts": [
"mv₀R/(2B²L²)",
"mv₀²R/(B²L²)",
"mv₀/(BL)",
"mv₀R/(B²L²)",
"infinite, since the speed only decays exponentially"
],
"ans": 3,
"solve": "The emf is BLv, so I = BLv/R and the braking force is B²L²v/R. From m dv/dt = −B²L²v/R, m dv = −(B²L²/R) dx. Integrating from v₀ to 0 gives x = mv₀R/(B²L²). The speed decays exponentially in time, but the distance is finite.",
"expl": "A drag force proportional to v gives a finite stopping distance.",
"bn": "চৌম্বক ব্রেকিং বল বেগের সমানুপাতিক হওয়ায় দণ্ডটি সসীম দূরত্ব mv₀R/(B²L²) গিয়ে থামে।"
},
{
"id": "EM115",
"topic": "em",
"diff": 1,
"q": "The north pole of a bar magnet is pushed toward a closed wire loop along the loop's axis. Viewed from the magnet's side, the induced current in the loop is",
"opts": [
"zero, because the flux is not changing",
"clockwise, and the loop repels the magnet",
"counterclockwise, and the loop attracts the magnet",
"counterclockwise, and the loop repels the magnet",
"clockwise, and the loop attracts the magnet"
],
"ans": 3,
"solve": "The flux through the loop from the approaching north pole is increasing. The induced current opposes this by making the face toward the magnet a north pole. A current that looks counterclockwise to the viewer makes a field pointing toward the viewer, so that face is a north pole and the loop repels the magnet.",
"expl": "By Lenz's law the induced current always opposes the change, so an approaching magnet is pushed back.",
"bn": "লেনজের সূত্র অনুযায়ী চুম্বকের দিক থেকে দেখলে লুপে ঘড়ির কাঁটার বিপরীত দিকে প্রবাহ হয় এবং লুপ চুম্বককে বিকর্ষণ করে।"
},
{
"id": "EM116",
"topic": "em",
"diff": 3,
"q": "A long solenoid of radius R has a magnetic field inside that increases at a steady rate dB/dt. At a distance r &gt; R from the axis, the magnitude of the induced electric field is",
"opts": [
"(r/2) dB/dt",
"(R/2) dB/dt",
"zero, because B = 0 there",
"(R²/(2r)) dB/dt",
"(R²/r) dB/dt"
],
"ans": 3,
"solve": "Faraday's law around a circle of radius r gives E(2πr) = d/dt(πR²B). So E = (R²/(2r)) dB/dt, even though B itself is zero outside.",
"expl": "The induced E circles the changing flux. Inside (r &lt; R) it is (r/2) dB/dt.",
"bn": "সলিনয়েডের বাইরে B শূন্য হলেও আবিষ্ট তড়িৎক্ষেত্র E = (R²/2r) dB/dt।"
},
{
"id": "EM117",
"topic": "em",
"diff": 3,
"q": "A parallel-plate capacitor with circular plates of radius R is being charged by a current I in the wires. Between the plates, at a distance r &lt; R from the axis, the magnitude of the magnetic field is",
"opts": [
"μ₀I/(2πr)",
"μ₀I/(2πR)",
"μ₀Ir²/(2πR³)",
"zero, because no charge flows between the plates",
"μ₀Ir/(2πR²)"
],
"ans": 4,
"solve": "The total displacement current between the plates equals I and is spread uniformly over the plate area. A circle of radius r encloses Ir²/R². The Ampère-Maxwell law gives B(2πr) = μ₀Ir²/R², so B = μ₀Ir/(2πR²).",
"expl": "The displacement current ε₀ dΦ_E/dt keeps Ampère's law consistent across the gap.",
"bn": "চার্জ হতে থাকা ধারকের পাতের মাঝে r দূরত্বে সরণ প্রবাহের জন্য B = μ₀Ir/(2πR²)।"
},
{
"id": "EM118",
"topic": "em",
"diff": 2,
"q": "Taking the divergence of the Ampère-Maxwell law, ∇×B = μ₀J + μ₀ε₀ ∂E/∂t, and using Gauss's law gives",
"opts": [
"∇·J + ∂ρ/∂t = 0",
"∇·B = 0",
"∇·J = 0",
"∇×E = −∂B/∂t",
"∇²V = −ρ/ε₀"
],
"ans": 0,
"solve": "∇·(∇×B) = 0, so 0 = μ₀∇·J + μ₀ε₀ ∂(∇·E)/∂t = μ₀(∇·J + ∂ρ/∂t). This is charge conservation. Without the displacement current term the equation would wrongly force ∇·J = 0.",
"expl": "Maxwell added the displacement current to make Ampère's law agree with charge conservation.",
"bn": "অ্যাম্পিয়ার-ম্যাক্সওয়েল সূত্রের ডাইভারজেন্স নিলে আধান সংরক্ষণ সমীকরণ ∇·J + ∂ρ/∂t = 0 পাওয়া যায়।"
},
{
"id": "EM119",
"topic": "em",
"diff": 3,
"q": "Under the gauge transformation A → A + ∇λ, the scalar potential V must also change so that E and B stay the same. The new scalar potential is",
"opts": [
"V − ∇²λ",
"V",
"V + ∂λ/∂t",
"V − ∂λ/∂t",
"V + λ"
],
"ans": 3,
"solve": "B = ∇×A is unchanged because ∇×∇λ = 0. E = −∇V − ∂A/∂t picks up an extra −∇(∂λ/∂t). To cancel it, V must become V − ∂λ/∂t.",
"expl": "Potentials are not unique. Only E and B are measurable.",
"bn": "গেজ রূপান্তর A → A + ∇λ এর সাথে V → V − ∂λ/∂t করলে E ও B অপরিবর্তিত থাকে।"
},
{
"id": "EM120",
"topic": "em",
"diff": 3,
"q": "At a surface carrying surface current density K, with vacuum on both sides, which statement about B is correct?",
"opts": [
"The tangential component perpendicular to K jumps by K/μ₀",
"The normal component jumps by μ₀K/2",
"The tangential component perpendicular to K jumps by μ₀K and the normal component is continuous",
"Both components are continuous",
"The normal component jumps by μ₀K and the tangential component is continuous"
],
"ans": 2,
"solve": "∇·B = 0 applied to a thin pillbox makes the normal component continuous. Ampère's law around a thin rectangular loop gives a jump of μ₀K in the tangential component perpendicular to K (B_above − B_below = μ₀K × n̂).",
"expl": "Surface charge makes normal E jump by σ/ε₀. Surface current makes tangential B jump by μ₀K.",
"bn": "পৃষ্ঠ প্রবাহ K থাকলে B এর লম্ব উপাংশ অবিচ্ছিন্ন, কিন্তু স্পর্শক উপাংশ μ₀K পরিমাণ লাফ দেয়।"
},
{
"id": "EM121",
"topic": "em",
"diff": 2,
"q": "Which of the following CANNOT be an electrostatic field? (k is a nonzero constant)",
"opts": [
"E = k(y, x, 0)",
"E = k(x, y, 0)",
"E = k(y, −x, 0)",
"E = k(2x, −y, −z)",
"E = k(x, 0, 0)"
],
"ans": 2,
"solve": "An electrostatic field must have zero curl, since E = −∇V. For k(y, −x, 0), (∇×E)_z = ∂E_y/∂x − ∂E_x/∂y = −k − k = −2k, which is not zero. The others are curl free. For example k(y, x, 0) = ∇(kxy).",
"expl": "Static E is curl free. A swirling field needs a changing B.",
"bn": "স্থিরবৈদ্যুতিক ক্ষেত্রের কার্ল শূন্য হতে হয়, E = k(y, −x, 0) এর কার্ল −2k ẑ, তাই এটি সম্ভব নয়।"
},
{
"id": "EM122",
"topic": "em",
"diff": 2,
"q": "The electric field of a plane wave in vacuum is E = E₀ cos(kz + ωt) ŷ. The magnetic field of the wave is",
"opts": [
"−(E₀/c) cos(kz + ωt) x̂",
"(E₀/c) cos(kz + ωt) ẑ",
"(E₀/c) sin(kz + ωt) x̂",
"cE₀ cos(kz + ωt) x̂",
"(E₀/c) cos(kz + ωt) x̂"
],
"ans": 4,
"solve": "The phase kz + ωt means the wave travels toward −z. E × B must point along −ẑ, and ŷ × x̂ = −ẑ, so B is along +x̂, in phase with E, with amplitude E₀/c. Faraday's law, ∂B_x/∂t = ∂E_y/∂z, confirms the sign.",
"expl": "Find the direction of travel from the phase, then use E × B along that direction.",
"bn": "−z দিকে চলমান তরঙ্গে E ∥ ŷ হলে B = (E₀/c) cos(kz + ωt) x̂, যাতে E × B এর দিক −ẑ।"
},
{
"id": "EM123",
"topic": "em",
"diff": 2,
"q": "Sunlight at the Earth has an intensity of about 1000 W/m². The amplitude of its electric field is closest to (use Z₀ = 1/(ε₀c) ≈ 377 Ω)",
"opts": [
"30 V/m",
"300 V/m",
"610 V/m",
"870 V/m",
"1740 V/m"
],
"ans": 3,
"solve": "I = ½ε₀cE₀² = E₀²/(2Z₀). E₀ = √(2 × 377 × 1000) ≈ √(7.5 × 10⁵) ≈ 870 V/m. The rms value is about 610 V/m.",
"expl": "Intensity uses the time average of cos², which brings the factor ½.",
"bn": "1000 W/m² তীব্রতার সূর্যালোকে তড়িৎক্ষেত্রের বিস্তার প্রায় 870 V/m।"
},
{
"id": "EM124",
"topic": "em",
"diff": 3,
"q": "A plane wave in vacuum strikes, at normal incidence, the flat surface of a nonmagnetic dielectric with relative permittivity 9. The fraction of the incident intensity that is transmitted is",
"opts": [
"1/4",
"1/3",
"1/2",
"2/3",
"3/4"
],
"ans": 4,
"solve": "n = √9 = 3. The reflectance is R = ((n − 1)/(n + 1))² = (2/4)² = 1/4. The transmitted fraction is T = 1 − R = 3/4.",
"expl": "Use n = √ε_r for nonmagnetic media. Do not put ε_r itself into the Fresnel formula.",
"bn": "ε_r = 9 মাধ্যমে n = 3, প্রতিফলন 1/4, তাই সঞ্চালিত তীব্রতা 3/4।"
},
{
"id": "EM125",
"topic": "em",
"diff": 2,
"q": "An oscillating electric dipole at the origin is aligned with the z-axis. In the far zone, the radiated intensity is",
"opts": [
"greatest in the xy-plane and zero along the z-axis",
"zero everywhere, because the net charge is zero",
"the same in all directions",
"greatest along the z-axis and zero in the xy-plane",
"greatest at 45° to the z-axis"
],
"ans": 0,
"solve": "Dipole radiation has intensity proportional to sin²θ/r², where θ is measured from the dipole axis. It is zero along the axis (θ = 0) and largest at θ = 90°.",
"expl": "A dipole does not radiate along its own axis.",
"bn": "z-অক্ষ বরাবর দোলায়মান দ্বিমেরুর বিকিরণ তীব্রতা ∝ sin²θ, xy-তলে সর্বোচ্চ এবং অক্ষ বরাবর শূন্য।"
},
{
"id": "EM126",
"topic": "em",
"diff": 2,
"q": "An oscillating electric dipole has a fixed dipole amplitude p₀. If its frequency is doubled, the total radiated power changes by a factor of",
"opts": [
"2",
"4",
"8",
"16",
"32"
],
"ans": 3,
"solve": "P = μ₀p₀²ω⁴/(12πc). The charges' acceleration scales as ω², and radiated power goes as acceleration squared, so P ∝ ω⁴. Doubling ω multiplies P by 2⁴ = 16.",
"expl": "The ω⁴ law is behind Rayleigh scattering and the blue sky.",
"bn": "দোলায়মান দ্বিমেরুর বিকিরিত ক্ষমতা ∝ ω⁴, তাই কম্পাঙ্ক দ্বিগুণ হলে ক্ষমতা 16 গুণ।"
},
{
"id": "EM127",
"topic": "em",
"diff": 3,
"q": "A steady current I flows along a long straight cylindrical resistor of radius a, length L and resistance R. At the surface of the resistor, the Poynting vector",
"opts": [
"points along the wire, opposite to the current",
"points radially inward, with total inflow I²R",
"is zero because the fields are static",
"points along the wire, in the direction of the current",
"points radially outward, with total outflow I²R"
],
"ans": 1,
"solve": "E points along the wire with magnitude V/L, and B circles the wire with magnitude μ₀I/(2πa). S = E × B/μ₀ points radially inward with magnitude (V/L)(I/(2πa)). Multiplying by the surface area 2πaL gives VI = I²R. Field energy flows in from outside and becomes heat.",
"expl": "Energy in circuits travels through the fields around the wires, not inside them.",
"bn": "রোধের পৃষ্ঠে পয়েন্টিং ভেক্টর ভেতরের দিকে, মোট প্রবাহ I²R, যা তাপে রূপান্তরিত হয়।"
},
{
"id": "EM128",
"topic": "em",
"diff": 3,
"q": "In a plasma, electromagnetic waves obey the dispersion relation ω² = ω_p² + c²k². For ω &gt; ω_p, the product of the phase velocity and the group velocity is",
"opts": [
"ω_p²/k²",
"zero",
"c²(1 − ω_p²/ω²)",
"c²",
"c"
],
"ans": 3,
"solve": "v_p = ω/k. Differentiating, 2ω dω = 2c²k dk, so v_g = c²k/ω. The product is v_p v_g = c². Here v_p &gt; c while v_g &lt; c, so signals still travel slower than light.",
"expl": "A phase velocity above c is allowed, because the phase carries no information.",
"bn": "প্লাজমায় দশা বেগ ও দল বেগের গুণফল c², দশা বেগ c এর বেশি হলেও দল বেগ c এর কম।"
},
{
"id": "EM129",
"topic": "em",
"diff": 2,
"q": "A thin disk of radius R carries a uniform surface charge density σ. On the axis of the disk, at a distance z = R from its center, the magnitude of the electric field is",
"opts": [
"(σ/ε₀)(1 − 1/√2)",
"σ/(4ε₀)",
"σ/(2ε₀)",
"σ/(2√2 ε₀)",
"(σ/(2ε₀))(1 − 1/√2)"
],
"ans": 4,
"solve": "Build the disk from rings of radius r and width dr. Each ring gives dE = (σz/(2ε₀)) r dr/(z² + r²)^(3/2) along the axis. Integrating from 0 to R gives E = (σ/(2ε₀))[1 − z/√(z² + R²)]. At z = R this is (σ/(2ε₀))(1 − 1/√2) ≈ 0.15 σ/ε₀.",
"expl": "Check the limits. For z → 0 the result is the infinite-sheet value σ/(2ε₀). For z ≫ R it becomes kQ/z² with Q = πR²σ.",
"bn": "সুষম আধানযুক্ত চাকতির অক্ষে কেন্দ্র থেকে z = R দূরত্বে তড়িৎক্ষেত্রের মান (σ/(2ε₀))(1 − 1/√2)।"
},
{
"id": "EM130",
"topic": "em",
"diff": 2,
"q": "A nonconducting solid sphere of radius R carries total charge Q spread uniformly through its volume. Taking V = 0 at infinity, the potential at the center of the sphere is (k = 1/(4πε₀))",
"opts": [
"2kQ/R",
"kQ/R",
"3kQ/(2R)",
"kQ/(2R)",
"3kQ/(5R)"
],
"ans": 2,
"solve": "At the surface V(R) = kQ/R. Inside, E = kQr/R³. So V(0) − V(R) = ∫₀ᴿ (kQr/R³) dr = kQ/(2R). Hence V(0) = kQ/R + kQ/(2R) = 3kQ/(2R).",
"expl": "The potential keeps rising inside because the field there is not zero. For a conducting sphere V(0) would equal kQ/R.",
"bn": "সুষম আধানযুক্ত অপরিবাহী গোলকের কেন্দ্রে বিভব 3kQ/(2R), যা পৃষ্ঠের বিভবের দেড় গুণ।"
},
{
"id": "EM131",
"topic": "em",
"diff": 3,
"q": "A large sphere has uniform charge density ρ. A spherical cavity is cut out of it, and the center of the cavity is displaced by the vector d from the center of the sphere. Inside the cavity the electric field is",
"opts": [
"radial from the center of the large sphere, equal to ρr/(3ε₀)",
"zero everywhere in the cavity",
"zero at the center of the cavity and largest at its wall",
"uniform, equal to ρd/ε₀",
"uniform, equal to ρd/(3ε₀)"
],
"ans": 4,
"solve": "Treat the body as a full sphere of density ρ plus a small sphere of density −ρ filling the cavity. The full sphere gives ρr/(3ε₀), with r measured from its center. The small sphere gives −ρr′/(3ε₀), with r′ measured from the cavity center. Since r − r′ = d, the sum is ρd/(3ε₀), the same at every point of the cavity.",
"expl": "Superposing a positive and a negative uniform sphere gives a uniform field in their overlap.",
"bn": "গোলকের ভেতরের গহ্বরে তড়িৎক্ষেত্র সুষম, মান ρd/(3ε₀) এবং দিক d বরাবর।"
},
{
"id": "EM132",
"topic": "em",
"diff": 2,
"q": "A conducting sphere of radius R carries charge Q. What fraction of the total electrostatic field energy is stored in the region between r = R and r = 2R?",
"opts": [
"1/8",
"1/4",
"1/3",
"1/2",
"3/4"
],
"ans": 3,
"solve": "The field energy beyond radius r is ∫ (ε₀E²/2) 4πr′² dr′ from r to ∞, which equals kQ²/(2r). The total (beyond R) is kQ²/(2R). Beyond 2R it is kQ²/(4R), half of the total. So the shell R &lt; r &lt; 2R holds 1/2.",
"expl": "For a 1/r² field the energy stored beyond radius r goes as 1/r. Each doubling of the radius halves what is left.",
"bn": "পরিবাহী গোলকের মোট ক্ষেত্র-শক্তির অর্ধেক R থেকে 2R অঞ্চলে সঞ্চিত থাকে।"
},
{
"id": "EM133",
"topic": "em",
"diff": 1,
"q": "An infinitely long straight line carries uniform charge λ per unit length. The magnitude of the potential difference between points at distances a and b (b &gt; a) from the line is",
"opts": [
"(λ/(4πε₀)) ln(b/a)",
"(λ/(πε₀)) ln(b/a)",
"λ/(2πε₀(b − a))",
"λ(b − a)/(2πε₀ab)",
"(λ/(2πε₀)) ln(b/a)"
],
"ans": 4,
"solve": "Gauss's law gives E = λ/(2πε₀r). Then ΔV = ∫ₐᵇ E dr = (λ/(2πε₀)) ln(b/a).",
"expl": "A 1/r field integrates to a logarithm. That is why V cannot be set to zero at infinity for an infinite line.",
"bn": "অসীম রৈখিক আধানের জন্য a ও b দূরত্বের বিন্দুদ্বয়ের বিভবপার্থক্য (λ/(2πε₀)) ln(b/a)।"
},
{
"id": "EM134",
"topic": "em",
"diff": 1,
"q": "An infinitely long solid cylinder of radius R has uniform volume charge density ρ. At a distance r &lt; R from its axis, the magnitude of the electric field is",
"opts": [
"ρr/ε₀",
"ρR²/(2ε₀r)",
"ρr/(3ε₀)",
"ρr/(2ε₀)",
"ρR/(2ε₀)"
],
"ans": 3,
"solve": "Use a coaxial Gaussian cylinder of radius r and length ℓ. E(2πrℓ) = ρπr²ℓ/ε₀, so E = ρr/(2ε₀). Outside, E = ρR²/(2ε₀r).",
"expl": "Inside a uniform charge the field grows linearly with distance. The factor is 1/(3ε₀) for a sphere, 1/(2ε₀) for a cylinder and 1/ε₀ for a slab.",
"bn": "সুষম আধানযুক্ত অসীম সিলিন্ডারের ভেতরে অক্ষ থেকে r দূরত্বে E = ρr/(2ε₀)।"
},
{
"id": "EM135",
"topic": "em",
"diff": 2,
"q": "Two infinite parallel planes carry uniform surface charge densities +σ and −3σ. The magnitude of the electric field in the region between the planes is",
"opts": [
"4σ/ε₀",
"3σ/(2ε₀)",
"2σ/ε₀",
"σ/(2ε₀)",
"σ/ε₀"
],
"ans": 2,
"solve": "Each plane gives a field of magnitude |σᵢ|/(2ε₀) on either side. Between the planes, the field of +σ points away from it and the field of −3σ points toward it, so both point the same way. E = σ/(2ε₀) + 3σ/(2ε₀) = 2σ/ε₀. Outside the planes the two fields oppose and give σ/ε₀.",
"expl": "Superpose the sheet fields region by region, minding direction. Do not use σ/ε₀ unless there is a conductor.",
"bn": "+σ ও −3σ আধানযুক্ত দুই সমান্তরাল তলের মাঝে তড়িৎক্ষেত্র 2σ/ε₀।"
},
{
"id": "EM136",
"topic": "em",
"diff": 3,
"q": "In a plasma, the potential around a point charge Q is screened, V(r) = kQ e^(−r/a)/r. The total charge (point charge plus surrounding cloud) inside a sphere of radius r centered on Q is",
"opts": [
"Q(r/a) e^(−r/a)",
"Q(1 − r/a) e^(−r/a)",
"Q e^(−r/a)",
"Q(1 + r/a) e^(−r/a)",
"Q"
],
"ans": 3,
"solve": "E = −dV/dr = kQ e^(−r/a)(1/r² + 1/(ar)). Gauss's law gives Q_enc = 4πε₀r²E = Q(1 + r/a)e^(−r/a).",
"expl": "Check the limits. As r → 0 the result is Q, the bare charge. As r → ∞ it goes to zero, because the cloud cancels Q.",
"bn": "পর্দাকৃত বিভবের ক্ষেত্রে r ব্যাসার্ধের গোলকের ভেতরে মোট আধান Q(1 + r/a)e^(−r/a)।"
},
{
"id": "EM137",
"topic": "em",
"diff": 2,
"q": "Which of the following could be the electrostatic potential in a region of space that contains no charge? (k is a nonzero constant)",
"opts": [
"V = k(x² + y²)",
"V = kx²y",
"V = k(x² − y² + z²)",
"V = k(x² + y² − 2z²)",
"V = k(x² + y² + z²)"
],
"ans": 3,
"solve": "A charge-free region needs ∇²V = 0. For x² + y² − 2z² the second derivatives give 2 + 2 − 4 = 0. The others give 4, 6, 2y and 2, all nonzero.",
"expl": "Poisson's equation ∇²V = −ρ/ε₀ reduces to Laplace's equation where ρ = 0.",
"bn": "আধানহীন অঞ্চলে বিভবকে ল্যাপলাস সমীকরণ ∇²V = 0 মানতে হয়, তাই V = k(x² + y² − 2z²) গ্রহণযোগ্য।"
},
{
"id": "EM138",
"topic": "em",
"diff": 2,
"q": "A positive point charge is placed in a charge-free region where the electrostatic field comes only from fixed charges outside the region. The charge can be in stable equilibrium",
"opts": [
"only if the fixed charges are arranged with cubic symmetry",
"only if all the fixed charges are negative",
"only at a point where E = 0",
"at any local minimum of V, and one always exists",
"never, for any arrangement of the fixed charges"
],
"ans": 4,
"solve": "Stable equilibrium needs a local minimum of qV. In a charge-free region ∇²V = 0, so V equals its average over any small sphere around a point. A strict minimum is impossible. This is Earnshaw's theorem.",
"expl": "Laplace's equation forbids local maxima and minima of V in empty space.",
"bn": "আর্নশর উপপাদ্য অনুযায়ী কেবল স্থির তড়িৎক্ষেত্রে কোনো আধান স্থিতিশীল সাম্যে থাকতে পারে না।"
},
{
"id": "EM139",
"topic": "em",
"diff": 2,
"q": "A point charge q sits off-center inside a cavity in a neutral solid conducting sphere. Outside the sphere, the electric field is",
"opts": [
"kq/r² in magnitude but not spherically symmetric",
"kq/r², radial from the position of the point charge",
"kq/r², radial from the center of the conducting sphere",
"the field of a dipole",
"zero"
],
"ans": 2,
"solve": "Charge −q is induced on the cavity wall, which cancels the field of q everywhere in the metal. Charge +q goes to the outer surface. The metal shields the outer surface from the cavity, so this +q spreads uniformly over the sphere. Outside, the field is kq/r² from the sphere's center.",
"expl": "A conductor screens what happens inside a cavity. Only the shape of the outer surface sets how the outer charge spreads.",
"bn": "পরিবাহী গোলকের গহ্বরে আধান যেখানেই থাকুক, বাইরের ক্ষেত্র গোলকের কেন্দ্র থেকে kq/r²।"
},
{
"id": "EM140",
"topic": "em",
"diff": 3,
"q": "An infinitely long line charge λ runs parallel to an infinite grounded conducting plane at a height d above it. The magnitude of the force per unit length on the line charge is",
"opts": [
"λ²/(16πε₀d)",
"λ²/(4πε₀d)",
"λ²/(8πε₀d)",
"λ²/(4πε₀d²)",
"λ²/(2πε₀d)"
],
"ans": 1,
"solve": "The image is a line charge −λ at depth d below the plane, so 2d from the real line. Its field at the real line is λ/(2πε₀ · 2d). The force per unit length is λ²/(4πε₀d), attractive.",
"expl": "Replace the plane by the image, then use the field of a line charge at the distance 2d.",
"bn": "ভূমিসংযুক্ত পরিবাহী তলের উপরে রৈখিক আধানের প্রতি একক দৈর্ঘ্যে আকর্ষণ বল λ²/(4πε₀d)।"
},
{
"id": "EM141",
"topic": "em",
"diff": 1,
"q": "The capacitance of an isolated conducting sphere of radius 9 cm is about (1/(4πε₀) ≈ 9 × 10⁹ N·m²/C²)",
"opts": [
"1 pF",
"10 pF",
"100 pF",
"1 nF",
"10 nF"
],
"ans": 1,
"solve": "C = 4πε₀R = R/(9 × 10⁹) = 0.09/(9 × 10⁹) F = 1 × 10⁻¹¹ F = 10 pF.",
"expl": "An isolated sphere has C = 4πε₀R, about 1 pF per 9 mm of radius.",
"bn": "9 cm ব্যাসার্ধের বিচ্ছিন্ন পরিবাহী গোলকের ধারকত্ব 4πε₀R ≈ 10 pF।"
},
{
"id": "EM142",
"topic": "em",
"diff": 3,
"q": "A point charge q is held at distance D from the center of an isolated, uncharged conducting sphere of radius R (D &gt; R). The potential of the sphere (V = 0 at infinity) is",
"opts": [
"0",
"kq/R",
"kq/D",
"kqR/D²",
"kq/(D − R)"
],
"ans": 2,
"solve": "The sphere is an equipotential, so its potential equals the potential at its center. At the center, q contributes kq/D. The induced charges all lie at distance R from the center and add to zero, so they contribute k(0)/R = 0. Hence V = kq/D.",
"expl": "Evaluate the potential of a conductor at a convenient point. The center of a sphere makes the induced charge drop out.",
"bn": "নিরপেক্ষ বিচ্ছিন্ন পরিবাহী গোলকের বিভব তার কেন্দ্রের বিভবের সমান, অর্থাৎ kq/D।"
},
{
"id": "EM143",
"topic": "em",
"diff": 3,
"q": "Two large parallel conducting plates carry total charges +3Q and −Q. Edge effects are negligible. The charge on the outer face of the +3Q plate is",
"opts": [
"+Q",
"0",
"+3Q",
"+2Q",
"+3Q/2"
],
"ans": 0,
"solve": "The field inside each metal plate must vanish. This forces the two outer faces to carry equal charge, (3Q − Q)/2 = +Q each. The inner faces then carry +2Q and −2Q.",
"expl": "For parallel plates, each outer face carries half the total charge. The inner faces carry ±(Q₁ − Q₂)/2.",
"bn": "সমান্তরাল পরিবাহী পাতের বাইরের প্রতিটি তলে মোট আধানের অর্ধেক থাকে, এখানে +Q।"
},
{
"id": "EM144",
"topic": "em",
"diff": 2,
"q": "A thin conducting sphere of radius a carries charge q. It is surrounded by a concentric thin conducting shell of radius b carrying charge Q. The potential of the inner sphere (V = 0 at infinity) is",
"opts": [
"k(q + Q)/a",
"k(q/a − Q/b)",
"k(q/a + Q/b)",
"k(q + Q)/b",
"kq/a"
],
"ans": 2,
"solve": "The inner sphere's own charge gives kq/a at its surface. Inside the outer shell its charge gives the constant kQ/b. Superpose to get V = k(q/a + Q/b).",
"expl": "Inside a uniformly charged shell the potential is constant and equal to its surface value.",
"bn": "ভেতরের গোলকের বিভব k(q/a + Q/b), কারণ বাইরের খোলকের ভেতরে তার বিভব ধ্রুবক kQ/b।"
},
{
"id": "EM145",
"topic": "em",
"diff": 3,
"q": "A thin conducting sphere of radius a sits at the center of a thin conducting shell of radius b that carries charge Q. The inner sphere is then grounded through a fine insulated wire passing through a small hole in the shell. The charge on the inner sphere becomes",
"opts": [
"+Qa/b",
"−Qb/a",
"−Q",
"−Qa/b",
"0"
],
"ans": 3,
"solve": "Let q be the charge on the inner sphere. Its potential is k(q/a + Q/b). Grounding sets this to zero, so q = −Qa/b.",
"expl": "Grounding fixes the potential, not the charge. Write V of the grounded body and set it to zero.",
"bn": "ভেতরের গোলককে ভূমিসংযুক্ত করলে তার আধান হয় −Qa/b, যাতে তার বিভব শূন্য হয়।"
},
{
"id": "EM146",
"topic": "em",
"diff": 1,
"q": "A closed, hollow, uncharged metal box sits in a strong external electric field. There is no charge inside the cavity. The electric field inside the cavity is",
"opts": [
"zero only if the box is spherical",
"zero only if the box is grounded",
"smaller than the external field by a factor of ε₀",
"exactly zero",
"equal to the external field"
],
"ans": 3,
"solve": "Charges on the outer surface rearrange until the field in the metal is zero. With no charge in the cavity, the uniqueness theorem gives zero field in the cavity, whatever the shape of the box.",
"expl": "This is the Faraday cage. Grounding is not needed for shielding against outside fields.",
"bn": "ফ্যারাডে খাঁচার ভেতরে, ভেতরে আধান না থাকলে, তড়িৎক্ষেত্র ঠিক শূন্য।"
},
{
"id": "EM147",
"topic": "em",
"diff": 1,
"q": "On an isolated charged conductor with one blunt end and one sharply pointed end, the surface charge density is greatest",
"opts": [
"on the flat middle part",
"at the sharp point",
"nowhere, it is uniform",
"inside the conductor",
"at the blunt end"
],
"ans": 1,
"solve": "Model the ends as spheres of radius r at the same potential, V ≈ kq/r. Then q ∝ r and σ ∝ q/r² ∝ 1/r. The smallest radius of curvature has the largest σ.",
"expl": "This is why lightning rods are pointed and why corona discharge starts at sharp edges.",
"bn": "পরিবাহীর সবচেয়ে তীক্ষ্ণ অংশে পৃষ্ঠ আধান ঘনত্ব সবচেয়ে বেশি।"
},
{
"id": "EM148",
"topic": "em",
"diff": 3,
"q": "An uncharged conducting sphere of radius R is placed in a uniform external field E₀. The induced surface charge density is σ = σ_max cos θ, where θ is measured from the direction of E₀. σ_max equals",
"opts": [
"3ε₀E₀/2",
"2ε₀E₀",
"ε₀E₀",
"ε₀E₀/2",
"3ε₀E₀"
],
"ans": 4,
"solve": "Outside, V = −E₀(r − R³/r²) cos θ, which is zero on the sphere and tends to −E₀z far away. At r = R the radial field is E_r = −∂V/∂r = 3E₀ cos θ. So σ = ε₀E_r = 3ε₀E₀ cos θ.",
"expl": "The sphere triples the field at its poles. The induced dipole moment is 4πε₀R³E₀.",
"bn": "সুষম ক্ষেত্রে পরিবাহী গোলকে আবিষ্ট পৃষ্ঠ আধান σ = 3ε₀E₀ cos θ।"
},
{
"id": "EM149",
"topic": "em",
"diff": 3,
"q": "A coaxial cable has a fixed outer conductor radius b and holds a fixed voltage V between its conductors. To make the largest electric field anywhere in the cable as small as possible, the inner radius a should be",
"opts": [
"b/2",
"b/e",
"b/e²",
"b/√e",
"b/π"
],
"ans": 1,
"solve": "E(r) = V/(r ln(b/a)), largest at r = a, so E_max = V/(a ln(b/a)). Make a ln(b/a) as large as possible. Its derivative ln(b/a) − 1 = 0 gives a = b/e.",
"expl": "Too thin a core makes a large 1/r field. Too thick a core makes a narrow gap. The best ratio is b/a = e.",
"bn": "নির্দিষ্ট b ও V এর জন্য সর্বোচ্চ ক্ষেত্র সবচেয়ে কম হয় যখন ভেতরের ব্যাসার্ধ a = b/e।"
},
{
"id": "EM150",
"topic": "em",
"diff": 2,
"q": "A sphere of radius 10 cm is in air, which breaks down at a field of about 3 × 10⁶ V/m. The highest potential the sphere can hold before breakdown is about",
"opts": [
"3 kV",
"30 kV",
"300 kV",
"3 MV",
"30 MV"
],
"ans": 2,
"solve": "At the surface E = kQ/R² and V = kQ/R, so V = ER. V_max = (3 × 10⁶ V/m)(0.1 m) = 3 × 10⁵ V = 300 kV.",
"expl": "For a sphere V = ER, so large domes are used on Van de Graaff generators.",
"bn": "10 cm ব্যাসার্ধের গোলকে বায়ু ভেঙে পড়ার আগে সর্বোচ্চ বিভব V = ER ≈ 300 kV।"
},
{
"id": "EM151",
"topic": "em",
"diff": 2,
"q": "A thin rod bent into a semicircle of radius R carries charge Q spread uniformly. The magnitude of the electric field at the center of the semicircle is",
"opts": [
"kQ/(πR²)",
"4kQ/(πR²)",
"kQ/R²",
"zero",
"2kQ/(πR²)"
],
"ans": 4,
"solve": "λ = Q/(πR). By symmetry only the component along the axis of symmetry survives. E = ∫ (kλR dφ/R²) cos φ for φ from −π/2 to π/2, which is 2kλ/R = 2kQ/(πR²).",
"expl": "Integrate only the component that survives symmetry. A full ring gives zero at its center.",
"bn": "অর্ধবৃত্তাকার আধানযুক্ত দণ্ডের কেন্দ্রে তড়িৎক্ষেত্র 2kQ/(πR²)।"
},
{
"id": "EM152",
"topic": "em",
"diff": 3,
"q": "A semi-infinite straight line charge (uniform λ) starts at point O and extends to infinity in one direction. At a point P a distance d from O, on the perpendicular to the line at O, the electric field makes what angle with that perpendicular?",
"opts": [
"0°",
"30°",
"45°",
"60°",
"90°"
],
"ans": 2,
"solve": "With x along the line, the perpendicular component is ∫₀^∞ kλd dx/(x² + d²)^(3/2) = kλ/d. The parallel component is ∫₀^∞ kλx dx/(x² + d²)^(3/2) = kλ/d. They are equal, so the field is at 45° to the perpendicular.",
"expl": "The perpendicular part is half the infinite-line value 2kλ/d. The parallel part happens to have the same size.",
"bn": "অর্ধ-অসীম রৈখিক আধানের প্রান্তের লম্ব বরাবর বিন্দুতে তড়িৎক্ষেত্র লম্বের সাথে 45° কোণ করে।"
},
{
"id": "EM153",
"topic": "em",
"diff": 3,
"q": "A thin ring of radius R in the xy-plane carries line charge density λ = λ₀ cos φ, where φ is the azimuthal angle. The magnitude of the electric field at the center of the ring is",
"opts": [
"zero",
"λ₀/(4ε₀R)",
"λ₀/(8πε₀R)",
"λ₀/(2πε₀R)",
"λ₀/(2ε₀R)"
],
"ans": 1,
"solve": "The element at angle φ has charge λ₀ cos φ R dφ at distance R. Its field at the center points toward −(cos φ, sin φ) for positive charge. E_x = −(kλ₀/R)∫₀^2π cos²φ dφ = −πkλ₀/R, and E_y = −(kλ₀/R)∫ cos φ sin φ dφ = 0. So |E| = πkλ₀/R = λ₀/(4ε₀R).",
"expl": "The net charge is zero, but the ring has a dipole moment, so the field at the center is not zero.",
"bn": "λ₀ cos φ আধানযুক্ত বলয়ের কেন্দ্রে তড়িৎক্ষেত্রের মান λ₀/(4ε₀R)।"
},
{
"id": "EM154",
"topic": "em",
"diff": 3,
"q": "A thin ring of radius R carries positive charge Q. A particle of mass m and charge −q is released on the axis very close to the center. It oscillates with angular frequency",
"opts": [
"√(kQq/(mR²))",
"√(2kQq/(mR³))",
"zero, since the force at the center vanishes and the motion is not periodic",
"√(kQq/(mR³))",
"√(kQq/(2mR³))"
],
"ans": 3,
"solve": "On the axis E_z = kQz/(R² + z²)^(3/2) ≈ kQz/R³ for small z. The force on −q is −(kQq/R³)z, a linear restoring force. So ω = √(kQq/(mR³)).",
"expl": "Expand the force to first order in the displacement and read off the spring constant.",
"bn": "ধনাত্মক বলয়ের অক্ষে কেন্দ্রের কাছে ঋণাত্মক আধান ω = √(kQq/(mR³)) কম্পাঙ্কে দোলে।"
},
{
"id": "EM155",
"topic": "em",
"diff": 2,
"q": "Four point charges, +q, −q, +q, −q, sit in that order at the corners of a square of side a. The electrostatic potential energy of the configuration is",
"opts": [
"(4 − √2) kq²/a",
"−2√2 kq²/a",
"0",
"−4kq²/a",
"(√2 − 4) kq²/a"
],
"ans": 4,
"solve": "There are four side pairs of opposite charges, giving −4kq²/a. The two diagonal pairs have like charges at a√2, giving 2kq²/(a√2) = √2 kq²/a. Total U = (√2 − 4) kq²/a ≈ −2.6 kq²/a.",
"expl": "Count all N(N − 1)/2 pairs, here six, and keep track of signs and distances.",
"bn": "বর্গের কোণে পর্যায়ক্রমে ±q থাকলে মোট স্থিতিশক্তি (√2 − 4) kq²/a।"
},
{
"id": "EM156",
"topic": "em",
"diff": 1,
"q": "An electric dipole of moment p sits in a uniform field E. The work needed to turn it from alignment with the field to the opposite direction is",
"opts": [
"2pE",
"4pE",
"pE",
"zero",
"pE/2"
],
"ans": 0,
"solve": "U = −p·E. Aligned, U = −pE. Opposite, U = +pE. The work is ΔU = 2pE.",
"expl": "The torque pE sin θ integrated from 0 to π gives the same 2pE.",
"bn": "সুষম ক্ষেত্রে দ্বিমেরুকে সমান্তরাল থেকে বিপরীত দিকে ঘোরাতে কাজ লাগে 2pE।"
},
{
"id": "EM157",
"topic": "em",
"diff": 1,
"q": "An electric dipole p makes an angle of 30° with a uniform electric field E. The magnitude of the torque on it is",
"opts": [
"pE",
"2pE",
"pE/2",
"zero",
"(√3/2) pE"
],
"ans": 2,
"solve": "τ = pE sin θ = pE sin 30° = pE/2.",
"expl": "Torque is greatest at 90° and zero when p is parallel or antiparallel to E.",
"bn": "30° কোণে থাকা দ্বিমেরুর উপর টর্ক τ = pE sin 30° = pE/2।"
},
{
"id": "EM158",
"topic": "em",
"diff": 2,
"q": "At a point on the perpendicular bisector of a small electric dipole p, far from the dipole, the electric field points",
"opts": [
"perpendicular to both p and the line to the dipole",
"away from the dipole",
"antiparallel to p",
"parallel to p",
"toward the dipole"
],
"ans": 2,
"solve": "The dipole field is E = k[3(p·r̂)r̂ − p]/r³. On the bisector p·r̂ = 0, so E = −kp/r³, opposite to p. On the axis it is +2kp/r³, along p.",
"expl": "On the axis the field is twice as large and points along p. On the bisector it points against p.",
"bn": "দ্বিমেরুর লম্বসমদ্বিখণ্ডকে তড়িৎক্ষেত্র p এর বিপরীত দিকে এবং মান kp/r³।"
},
{
"id": "EM159",
"topic": "em",
"diff": 2,
"q": "Which statement about the electric dipole moment p = Σqᵢrᵢ of a charge distribution is correct?",
"opts": [
"It is zero for every distribution whose total charge is zero.",
"It is independent of origin only if the origin is at the center of mass.",
"It is independent of origin only if the quadrupole moment is zero.",
"It does not depend on the choice of origin if the total charge is zero.",
"It never depends on the choice of origin."
],
"ans": 3,
"solve": "Shift the origin by a. Then rᵢ → rᵢ − a and p → p − a Σqᵢ = p − Qa. The dipole moment is unchanged for every a only if Q = 0.",
"expl": "The lowest nonzero multipole moment does not depend on the origin. Higher ones generally do.",
"bn": "মোট আধান শূন্য হলে দ্বিমেরু ভ্রামক মূলবিন্দুর পছন্দের উপর নির্ভর করে না।"
},
{
"id": "EM160",
"topic": "em",
"diff": 3,
"q": "A point charge q sits on the axis of a flat circular disk of radius d, a distance d from its center. The electric flux through the disk is",
"opts": [
"q/(2√2 ε₀)",
"(q/ε₀)(1 − 1/√2)",
"q/(2ε₀)",
"(q/(2ε₀))(1 − 1/√2)",
"q/(4ε₀)"
],
"ans": 3,
"solve": "The flux equals q/ε₀ times the fraction of the full solid angle that the disk covers. The disk edge is at half-angle α with cos α = d/√(d² + d²) = 1/√2. Ω = 2π(1 − cos α), so Φ = (q/ε₀)(Ω/4π) = (q/(2ε₀))(1 − 1/√2).",
"expl": "Flux through a surface seen from a point charge is (q/ε₀)(Ω/4π).",
"bn": "আধান থেকে চাকতি যে ঘন কোণ তৈরি করে তার অনুপাতে ফ্লাক্স Φ = (q/(2ε₀))(1 − 1/√2)।"
},
{
"id": "EM161",
"topic": "em",
"diff": 2,
"q": "A long solid cylinder of radius R has uniform charge density ρ. The potential difference between its axis and its surface is",
"opts": [
"ρR/(2ε₀)",
"ρR²/(4ε₀)",
"ρR²/ε₀",
"ρR²/(2ε₀)",
"ρR²/(6ε₀)"
],
"ans": 1,
"solve": "Inside, E = ρr/(2ε₀). ΔV = ∫₀ᴿ ρr/(2ε₀) dr = ρR²/(4ε₀), with the axis at the higher potential for ρ &gt; 0.",
"expl": "Integrate the linear inside field. The sphere gives ρR²/(6ε₀) and the slab of half-thickness R gives ρR²/(2ε₀).",
"bn": "সুষম আধানযুক্ত সিলিন্ডারের অক্ষ ও পৃষ্ঠের বিভবপার্থক্য ρR²/(4ε₀)।"
},
{
"id": "EM162",
"topic": "em",
"diff": 2,
"q": "A thick spherical shell, a &lt; r &lt; b, has charge density ρ = K/r², where K is a constant. In the region a &lt; r &lt; b the magnitude of the electric field is",
"opts": [
"K/(ε₀r)",
"K(r − a)/(ε₀r)",
"K(r³ − a³)/(3ε₀r²)",
"K(r − a)/(ε₀r²)",
"K ln(r/a)/(ε₀r²)"
],
"ans": 3,
"solve": "Q_enc = ∫ₐʳ (K/r′²) 4πr′² dr′ = 4πK(r − a). Gauss's law gives E = Q_enc/(4πε₀r²) = K(r − a)/(ε₀r²).",
"expl": "A 1/r² density makes each thin shell carry the same charge, so the enclosed charge grows linearly with r.",
"bn": "ρ = K/r² খোলকের ভেতরে a &lt; r &lt; b অঞ্চলে E = K(r − a)/(ε₀r²)।"
},
{
"id": "EM163",
"topic": "em",
"diff": 2,
"q": "In a region the electric field is E = E₀(x/a)³ x̂, where E₀ and a are constants. The charge density there is",
"opts": [
"ε₀E₀x³/a³",
"6ε₀E₀x/a³",
"zero",
"3ε₀E₀x²/a³",
"3E₀x²/(ε₀a³)"
],
"ans": 3,
"solve": "Gauss's law in differential form gives ρ = ε₀∇·E = ε₀ dE_x/dx = 3ε₀E₀x²/a³.",
"expl": "Take the divergence and multiply by ε₀.",
"bn": "E = E₀(x/a)³ x̂ হলে ρ = ε₀∇·E = 3ε₀E₀x²/a³।"
},
{
"id": "EM164",
"topic": "em",
"diff": 2,
"q": "A thin rod of length L carries uniform charge λ per unit length. The potential at a point on the rod's axis, a distance d beyond one end, is (V = 0 at infinity)",
"opts": [
"kλ ln(L/d)",
"kλL/d",
"kλL/(d + L/2)",
"kλL/(d(d + L))",
"kλ ln((d + L)/d)"
],
"ans": 4,
"solve": "V = ∫ kλ dx/x with x from d to d + L, which is kλ ln((d + L)/d). For d ≫ L it becomes kλL/d, the point-charge result.",
"expl": "Always check that a distributed-charge answer reduces to kQ/r far away.",
"bn": "দণ্ডের অক্ষ বরাবর প্রান্ত থেকে d দূরত্বে বিভব kλ ln((d + L)/d)।"
},
{
"id": "EM165",
"topic": "em",
"diff": 3,
"q": "A large flat nonconducting sheet carries uniform surface charge σ but has a circular hole of radius R cut out of it. On the axis of the hole, at a distance z from its center, the magnitude of the field is",
"opts": [
"σR/(2ε₀√(z² + R²))",
"σz/(ε₀√(z² + R²))",
"σz/(2ε₀√(z² + R²))",
"(σ/(2ε₀))(1 − z/√(z² + R²))",
"σ/(2ε₀)"
],
"ans": 2,
"solve": "Treat the sheet with a hole as a full sheet minus a disk. The full sheet gives σ/(2ε₀). The disk gives (σ/(2ε₀))(1 − z/√(z² + R²)). The difference is σz/(2ε₀√(z² + R²)).",
"expl": "Fill the hole and subtract. The result goes to zero at the hole center and to σ/(2ε₀) far away.",
"bn": "ছিদ্রযুক্ত আধানতলের অক্ষে ক্ষেত্র σz/(2ε₀√(z² + R²)), যা পূর্ণ তল থেকে চাকতি বাদ দিয়ে পাওয়া যায়।"
},
{
"id": "EM166",
"topic": "em",
"diff": 1,
"q": "Two point charges are moved from air into water (dielectric constant about 80), with their separation unchanged. The force between them becomes",
"opts": [
"9 times smaller",
"80 times larger",
"80 times smaller",
"6400 times smaller",
"unchanged"
],
"ans": 2,
"solve": "In a linear dielectric Coulomb's law becomes F = q₁q₂/(4πκε₀r²). With κ = 80, the force drops by a factor of 80.",
"expl": "The polarized medium partly screens each charge.",
"bn": "পানিতে (κ ≈ 80) দুই আধানের মধ্যে বল বায়ুর তুলনায় 80 গুণ কমে যায়।"
},
{
"id": "EM167",
"topic": "em",
"diff": 2,
"q": "A dielectric slab with κ = 3 fills half of the gap of a parallel-plate capacitor, so that it covers the whole plate area but only half the plate separation. If the capacitance without the slab is C₀, the new capacitance is",
"opts": [
"3C₀/2",
"2C₀",
"3C₀",
"C₀",
"3C₀/4"
],
"ans": 0,
"solve": "The two layers act in series. The air layer (thickness d/2) has 2C₀ and the dielectric layer has 2κC₀ = 6C₀. C = (2C₀)(6C₀)/(8C₀) = 3C₀/2.",
"expl": "Layers stacked across the gap are in series. Side-by-side regions are in parallel. In general C = 2κC₀/(κ + 1) here.",
"bn": "অর্ধেক পুরুত্বের κ = 3 পাত সিরিজে কাজ করে, তাই নতুন ধারকত্ব 3C₀/2।"
},
{
"id": "EM168",
"topic": "em",
"diff": 3,
"q": "A parallel-plate capacitor with square plates of side w and separation d is held at fixed voltage V by a battery. A dielectric slab of constant κ, of thickness d and width w, is partly inserted between the plates. The magnitude of the force pulling the slab in is",
"opts": [
"ε₀(κ − 1)wV²/d",
"ε₀κwV²/(2d)",
"zero, because the field between the plates is perpendicular to the motion",
"ε₀(κ − 1)w²V²/(2d²)",
"ε₀(κ − 1)wV²/(2d)"
],
"ans": 4,
"solve": "With the slab in a distance x, C(x) = ε₀w[κx + (w − x)]/d. At constant V the force is F = (V²/2) dC/dx = ε₀(κ − 1)wV²/(2d), independent of x. The fringing field at the edge exerts this pull.",
"expl": "At constant V, F = +(V²/2) dC/dx. At constant Q, F = −dU/dx with U = Q²/(2C). Both give the same force at a given position.",
"bn": "স্থির বিভবে ডাইইলেকট্রিক পাতকে ভেতরে টানার বল ε₀(κ − 1)wV²/(2d), যা x এর উপর নির্ভর করে না।"
},
{
"id": "EM169",
"topic": "em",
"diff": 1,
"q": "Capacitors C and 2C are connected in parallel, and the pair is connected in series with a capacitor 3C. The equivalent capacitance is",
"opts": [
"C/2",
"6C",
"C",
"3C/2",
"2C"
],
"ans": 3,
"solve": "In parallel, C + 2C = 3C. Then 3C in series with 3C gives (3C)(3C)/(6C) = 3C/2.",
"expl": "Capacitors in parallel add. In series their reciprocals add.",
"bn": "C ও 2C সমান্তরালে 3C, তা 3C এর সাথে সিরিজে দিলে মোট 3C/2।"
},
{
"id": "EM170",
"topic": "em",
"diff": 2,
"q": "An uncharged capacitor C is charged by connecting it through a resistor R to an ideal battery of voltage V. When charging is complete, the total energy dissipated in the resistor is",
"opts": [
"CV²/2, for any value of R",
"CV², for any value of R",
"an amount that grows with R",
"zero, if R is very small",
"CV²/4, for any value of R"
],
"ans": 0,
"solve": "The battery moves charge CV through voltage V and does work CV². The capacitor stores CV²/2. The rest, CV²/2, is dissipated. The integral ∫I²R dt = (V²/R)(RC/2) also gives CV²/2.",
"expl": "Half the battery's work is always lost when charging through a resistor, whatever R is.",
"bn": "ব্যাটারি দিয়ে রোধের মাধ্যমে ধারক চার্জ করলে রোধে CV²/2 শক্তি তাপ হয়, R যাই হোক।"
},
{
"id": "EM171",
"topic": "em",
"diff": 3,
"q": "A capacitor C is charged through a resistor R from an ideal battery of voltage V, starting uncharged at t = 0, with τ = RC. The rate at which energy is stored in the capacitor is greatest at t equal to",
"opts": [
"τ ln 3",
"τ ln 2",
"τ",
"2τ",
"τ/2"
],
"ans": 1,
"solve": "With u = e^(−t/τ), V_C = V(1 − u) and I = (V/R)u. The power into C is V_C I = (V²/R)(u − u²), largest at u = 1/2. So t = τ ln 2, and the peak power is V²/(4R).",
"expl": "Write the power as a function of e^(−t/τ) and maximize a simple quadratic.",
"bn": "RC চার্জিং এ ধারকে শক্তি সঞ্চয়ের হার সর্বোচ্চ হয় t = τ ln 2 সময়ে।"
},
{
"id": "EM172",
"topic": "em",
"diff": 2,
"q": "A conducting slab of thickness t, with the same area as the plates, is inserted parallel to the plates into a parallel-plate capacitor of plate separation d (t &lt; d), without touching the plates. The capacitance becomes",
"opts": [
"ε₀A(d − t)/d²",
"ε₀A/(d − t)",
"ε₀At/d²",
"ε₀A/d",
"ε₀A/(d + t)"
],
"ans": 1,
"solve": "The field inside the metal is zero, so the voltage appears only across the remaining gap d − t. Two capacitors in series with gaps summing to d − t give C = ε₀A/(d − t), independent of where the slab sits.",
"expl": "A metal slab simply removes its thickness from the gap.",
"bn": "পাতের মাঝে t পুরু পরিবাহী পাত রাখলে ধারকত্ব হয় ε₀A/(d − t)।"
},
{
"id": "EM173",
"topic": "em",
"diff": 2,
"q": "An isolated parallel-plate capacitor holds charge Q and has capacitance C₀. The plates are slowly pulled apart from separation d to 2d. The work done by the external agent is",
"opts": [
"Q²/C₀",
"Q²/(4C₀)",
"zero, because the charge does not change",
"Q²/(2C₀)",
"2Q²/C₀"
],
"ans": 3,
"solve": "The charge stays Q, and C falls to C₀/2. U = Q²/(2C) rises from Q²/(2C₀) to Q²/C₀. The work is the increase, Q²/(2C₀). Equivalently, the plates attract with constant force Q²/(2ε₀A), and W = Fd.",
"expl": "At constant Q the energy rises as the plates separate. At constant V (battery attached) it falls.",
"bn": "বিচ্ছিন্ন ধারকের পাতের দূরত্ব দ্বিগুণ করতে কাজ লাগে Q²/(2C₀), যা প্রাথমিক শক্তির সমান।"
},
{
"id": "EM174",
"topic": "em",
"diff": 3,
"q": "A dielectric sphere of dielectric constant κ is placed in a uniform external electric field E₀. The electric field inside the sphere is uniform, with magnitude",
"opts": [
"3E₀/(2κ + 1)",
"E₀/κ",
"3E₀/(κ + 2)",
"E₀",
"(κ − 1)E₀/(κ + 2)"
],
"ans": 2,
"solve": "Solving Laplace's equation with the boundary conditions gives a uniform inside field E = 3E₀/(κ + 2). As a check, κ = 1 gives E₀ (no sphere), and κ → ∞ gives 0, the conductor limit.",
"expl": "Test each option with κ = 1 and κ → ∞. Only one passes both.",
"bn": "সুষম ক্ষেত্রে ডাইইলেকট্রিক গোলকের ভেতরে ক্ষেত্র 3E₀/(κ + 2)।"
},
{
"id": "EM175",
"topic": "em",
"diff": 3,
"q": "A dielectric has radial polarization P = (K/r) r̂ in spherical coordinates, where K is a constant. The bound volume charge density is",
"opts": [
"zero",
"−K/r²",
"−2K/r",
"K/r²",
"−3K"
],
"ans": 1,
"solve": "ρ_b = −∇·P = −(1/r²) d/dr (r² · K/r) = −(1/r²)K = −K/r².",
"expl": "Use the spherical divergence (1/r²) d/dr (r² P_r), not dP_r/dr.",
"bn": "P = (K/r) r̂ হলে বদ্ধ আয়তন আধান ঘনত্ব ρ_b = −∇·P = −K/r²।"
},
{
"id": "EM176",
"topic": "em",
"diff": 3,
"q": "A sphere carries a uniform, permanent polarization P (no free charge). The electric field inside the sphere is",
"opts": [
"−2P/(3ε₀)",
"−P/ε₀",
"zero",
"P/(3ε₀)",
"−P/(3ε₀)"
],
"ans": 4,
"solve": "The bound surface charge is σ_b = P cos θ, and ρ_b = 0. Equivalently, the sphere is two uniform spheres of charge ±ρ displaced by a small d with ρd = P. Each gives ρr/(3ε₀), so the net inside field is −ρd/(3ε₀) = −P/(3ε₀), uniform.",
"expl": "A uniformly polarized sphere has a uniform internal field opposite to P. Outside it looks like a pure dipole.",
"bn": "সুষমভাবে পোলারিত গোলকের ভেতরে ক্ষেত্র সুষম এবং E = −P/(3ε₀)।"
},
{
"id": "EM177",
"topic": "em",
"diff": 2,
"q": "An electron starts from rest and is accelerated through a potential difference of 100 V. Its final speed is about (e/m ≈ 1.8 × 10¹¹ C/kg)",
"opts": [
"6 × 10⁵ m/s",
"2 × 10⁶ m/s",
"6 × 10⁶ m/s",
"2 × 10⁷ m/s",
"6 × 10⁷ m/s"
],
"ans": 2,
"solve": "eV = mv²/2, so v = √(2(e/m)V) = √(2 × 1.8 × 10¹¹ × 100) = √(3.6 × 10¹³) ≈ 6 × 10⁶ m/s, about 2% of c, so the classical formula is fine.",
"expl": "100 eV electrons move at about 6000 km/s.",
"bn": "100 V বিভবে ত্বরিত ইলেকট্রনের বেগ প্রায় 6 × 10⁶ m/s।"
},
{
"id": "EM178",
"topic": "em",
"diff": 2,
"q": "An electron beam passes between two parallel deflecting plates, entering parallel to the plates. The voltage on the plates is fixed. If the accelerating voltage of the beam is doubled, the sideways deflection at the exit of the plates is multiplied by",
"opts": [
"2",
"1/4",
"√2",
"1/√2",
"1/2"
],
"ans": 4,
"solve": "Inside the plates y = (eE/2m)(L/v)² = eEL²/(2mv²) = eEL²/(4K). Doubling the kinetic energy K halves the deflection.",
"expl": "Deflection goes as 1/K. A faster beam spends less time in the field.",
"bn": "ত্বরক বিভব দ্বিগুণ করলে ইলেকট্রন রশ্মির বিচ্যুতি অর্ধেক হয়।"
},
{
"id": "EM179",
"topic": "em",
"diff": 1,
"q": "In a Wheatstone bridge, one branch has 10 Ω (top) and 20 Ω (bottom) in series. The parallel branch has 15 Ω (top) and an unknown resistor R (bottom). A galvanometer joins the two midpoints and reads zero when R equals",
"opts": [
"7.5 Ω",
"15 Ω",
"20 Ω",
"30 Ω",
"45 Ω"
],
"ans": 3,
"solve": "Zero galvanometer current means the midpoints are at the same potential. So 10/20 = 15/R and R = 30 Ω.",
"expl": "A balanced bridge has equal resistance ratios in its two branches.",
"bn": "সাম্য অবস্থায় হুইটস্টোন ব্রিজে 10/20 = 15/R, তাই R = 30 Ω।"
},
{
"id": "EM180",
"topic": "em",
"diff": 2,
"q": "A galvanometer has coil resistance 50 Ω and gives full-scale deflection at 1 mA. To use it as a voltmeter with a 10 V full scale, one should add a resistor of",
"opts": [
"50 Ω in parallel",
"950 Ω in series",
"9950 Ω in series",
"10 000 Ω in parallel",
"10 050 Ω in series"
],
"ans": 2,
"solve": "At full scale the total resistance must be V/I = 10 V/1 mA = 10 000 Ω. The coil supplies 50 Ω, so a series resistor of 9950 Ω is needed.",
"expl": "A voltmeter needs a large resistor in series. An ammeter needs a small shunt in parallel.",
"bn": "গ্যালভানোমিটারকে 10 V ভোল্টমিটার বানাতে সিরিজে 9950 Ω রোধ লাগে।"
},
{
"id": "EM181",
"topic": "em",
"diff": 1,
"q": "A copper wire is drawn out to twice its original length, keeping its volume constant. Its resistance changes by a factor of",
"opts": [
"1/4",
"1/2",
"2",
"4",
"8"
],
"ans": 3,
"solve": "R = ρL/A. Doubling L at fixed volume halves A. R grows by 2 × 2 = 4.",
"expl": "At constant volume, R ∝ L².",
"bn": "আয়তন স্থির রেখে তারের দৈর্ঘ্য দ্বিগুণ করলে রোধ 4 গুণ হয়।"
},
{
"id": "EM182",
"topic": "em",
"diff": 2,
"q": "A 60 W bulb and a 100 W bulb, both rated for 120 V, are connected in series across 120 V. Treat their resistances as constant. The ratio of the power in the 60 W bulb to that in the 100 W bulb is",
"opts": [
"9/25",
"3/5",
"1",
"5/3",
"25/9"
],
"ans": 3,
"solve": "R = V²/P, so R₆₀ = 240 Ω and R₁₀₀ = 144 Ω. In series the current is common, so P ∝ R. The ratio is 240/144 = 5/3. The 60 W bulb glows brighter.",
"expl": "In series the larger resistance takes more power. In parallel the smaller resistance does.",
"bn": "সিরিজে 60 W বাল্বের রোধ বেশি, তাই এটি 100 W বাল্বের 5/3 গুণ ক্ষমতা নেয়।"
},
{
"id": "EM183",
"topic": "em",
"diff": 3,
"q": "An infinite square grid is made of identical resistors R, one on each edge between neighboring nodes. The equivalent resistance between two neighboring nodes is",
"opts": [
"R/√2",
"R",
"R/2",
"2R/3",
"R/4"
],
"ans": 2,
"solve": "Inject current I at node A and let it spread to infinity. By symmetry I/4 flows through the link from A to its neighbor B. Now take I out at B with the source at infinity. Again I/4 flows from A to B. Superpose both. The link carries I/2, so V_AB = IR/2 and R_eq = R/2.",
"expl": "Superpose a symmetric injection and a symmetric extraction.",
"bn": "অসীম বর্গাকার রোধ জালিতে পাশাপাশি দুটি বিন্দুর মধ্যে সমতুল্য রোধ R/2।"
},
{
"id": "EM184",
"topic": "em",
"diff": 3,
"q": "An ideal 12 V battery is connected in series with a 4 Ω resistor and then a second 4 Ω resistor. A load resistor R_L is connected across the second 4 Ω resistor. The largest power that can be delivered to R_L is",
"opts": [
"3 W",
"4.5 W",
"6 W",
"9 W",
"18 W"
],
"ans": 1,
"solve": "Seen from the load, the circuit is a Thevenin source with V_th = 12 × 4/8 = 6 V and R_th = 4 ∥ 4 = 2 Ω. The maximum power is V_th²/(4R_th) = 36/8 = 4.5 W, at R_L = 2 Ω.",
"expl": "Reduce the network to a Thevenin source first. Then P_max = V_th²/(4R_th).",
"bn": "থেভেনিন সমতুল্য (6 V, 2 Ω) থেকে লোডে সর্বোচ্চ ক্ষমতা 4.5 W।"
},
{
"id": "EM185",
"topic": "em",
"diff": 3,
"q": "A coil with inductance L and resistance 2 Ω is connected across an ideal 10 V battery. A 200 Ω resistor is connected in parallel with the coil. After a long time the battery is suddenly disconnected. Just after that, the voltage across the 200 Ω resistor is",
"opts": [
"10 V",
"100 V",
"500 V",
"1000 V",
"2000 V"
],
"ans": 3,
"solve": "In steady state the coil carries 10/2 = 5 A. The inductor current cannot change instantly, so just after the battery is removed the 5 A must flow through the 200 Ω resistor. V = 5 × 200 = 1000 V.",
"expl": "The inductor keeps its current. A large resistor in its path turns that current into a large voltage spike.",
"bn": "ব্যাটারি সরালে কয়েলের 5 A প্রবাহ 200 Ω রোধে যায়, ফলে মুহূর্তে 1000 V তৈরি হয়।"
},
{
"id": "EM186",
"topic": "em",
"diff": 3,
"q": "A steady current density J flows normally across the flat interface from an ohmic material of conductivity σ₁ into one of conductivity σ₂. Both materials have permittivity ε₀. The free surface charge density on the interface is",
"opts": [
"ε₀J(1/σ₂ − 1/σ₁)",
"J(σ₂ − σ₁)/ε₀",
"ε₀J/(σ₁ + σ₂)",
"zero, since the current is steady",
"ε₀J(1/σ₁ − 1/σ₂)"
],
"ans": 0,
"solve": "In steady state the normal J is the same on both sides. So E₁ = J/σ₁ and E₂ = J/σ₂. Gauss's law across the interface gives σ_s = ε₀(E₂ − E₁) = ε₀J(1/σ₂ − 1/σ₁).",
"expl": "Continuity of current and Gauss's law together fix the charge that builds up at a junction of different conductors.",
"bn": "দুই ভিন্ন পরিবাহীর সংযোগতলে স্থির প্রবাহে আধান ঘনত্ব ε₀J(1/σ₂ − 1/σ₁)।"
},
{
"id": "EM187",
"topic": "em",
"diff": 3,
"q": "A resistor is a truncated cone of length L and resistivity ρ, with end radii a and b. Assuming the current flows nearly along the axis, its resistance is",
"opts": [
"4ρL/(π(a + b)²)",
"ρL/(πab)",
"ρL ln(b/a)/(π(b − a))",
"2ρL/(π(a² + b²))",
"ρL/(πa²)"
],
"ans": 1,
"solve": "The radius grows linearly, r = a + (b − a)x/L. dR = ρ dx/(πr²). R = (ρL/(π(b − a)))(1/a − 1/b) = ρL/(πab).",
"expl": "Check a = b, which gives ρL/(πa²).",
"bn": "কাটা শঙ্কু আকৃতির রোধের মান ρL/(πab)।"
},
{
"id": "EM188",
"topic": "em",
"diff": 3,
"q": "The space between two concentric conducting spheres of radii a and b (a &lt; b) is filled with a material of conductivity σ. The resistance between the spheres is",
"opts": [
"(1/(4πσ))(1/a + 1/b)",
"(b − a)/(4πσab²)",
"(b − a)/(σ · 4πa²)",
"(1/(4πσ))(1/a − 1/b)",
"(1/(2πσ)) ln(b/a)"
],
"ans": 3,
"solve": "A thin shell of radius r and thickness dr has resistance dr/(σ4πr²). Integrating from a to b gives R = (1/(4πσ))(1/a − 1/b).",
"expl": "Shells in series. A neat check is RC = ε/σ with C = 4πε ab/(b − a).",
"bn": "দুই সমকেন্দ্রিক গোলকের মাঝে পরিবাহী মাধ্যমের রোধ (1/(4πσ))(1/a − 1/b)।"
},
{
"id": "EM189",
"topic": "em",
"diff": 2,
"q": "Four resistors R form a square ABCD, and a fifth resistor R connects corners B and D. The equivalent resistance between corners A and C is",
"opts": [
"R",
"R/2",
"2R",
"3R/4",
"4R/3"
],
"ans": 0,
"solve": "By symmetry B and D are at the same potential, so no current flows in the BD resistor. Remove it. Two parallel paths of 2R each give R.",
"expl": "Look for a balanced bridge. Points at equal potential carry no current between them.",
"bn": "প্রতিসাম্যের কারণে BD রোধে প্রবাহ নেই, তাই A ও C এর মধ্যে সমতুল্য রোধ R।"
},
{
"id": "EM190",
"topic": "em",
"diff": 2,
"q": "A power line delivers a fixed power to a town. If the transmission voltage is raised by a factor of 10, the resistive power loss in the line changes by a factor of",
"opts": [
"1/1000",
"1/100",
"1/10",
"10",
"100"
],
"ans": 1,
"solve": "For fixed delivered power P, the line current is I = P/V. The loss is I²R = P²R/V², which falls by a factor of 100.",
"expl": "This is why long lines use very high voltage.",
"bn": "সঞ্চালন ভোল্টেজ 10 গুণ করলে লাইনে ক্ষমতা ক্ষতি 100 ভাগের 1 ভাগ হয়।"
},
{
"id": "EM191",
"topic": "em",
"diff": 2,
"q": "Two 10 kΩ resistors are in series across an ideal 10 V battery. A voltmeter with internal resistance 10 kΩ is connected across one of the resistors. It reads about",
"opts": [
"2.5 V",
"3.3 V",
"5.0 V",
"6.7 V",
"10 V"
],
"ans": 1,
"solve": "The meter in parallel with 10 kΩ gives 5 kΩ. The divider gives 10 × 5/(10 + 5) = 3.3 V, not the true 5 V.",
"expl": "A voltmeter whose resistance is comparable to the circuit resistance loads the circuit.",
"bn": "10 kΩ ভোল্টমিটার সমান্তরালে লাগালে লোডিংয়ের কারণে রিডিং 5 V এর বদলে প্রায় 3.3 V।"
},
{
"id": "EM192",
"topic": "em",
"diff": 3,
"q": "An ideal battery is connected through a resistor R₁ to a capacitor C, and a resistor R₂ is connected directly across C. The switch is closed at t = 0. The capacitor voltage approaches its final value with time constant",
"opts": [
"(R₁ + R₂)C/2",
"R₁C",
"R₂C",
"R₁R₂C/(R₁ + R₂)",
"(R₁ + R₂)C"
],
"ans": 3,
"solve": "Seen from C, the rest of the circuit is a Thevenin source with resistance R₁ ∥ R₂. So τ = (R₁R₂/(R₁ + R₂))C. The final voltage is VR₂/(R₁ + R₂).",
"expl": "The time constant uses the resistance seen by the capacitor with the battery replaced by a wire.",
"bn": "ধারকের দিক থেকে দেখা রোধ R₁ ও R₂ এর সমান্তরাল, তাই τ = R₁R₂C/(R₁ + R₂)।"
},
{
"id": "EM193",
"topic": "em",
"diff": 2,
"q": "A battery reads 1.50 V when no current flows. When it drives a 4.0 Ω resistor, its terminal voltage is 1.20 V. Its internal resistance is",
"opts": [
"0.25 Ω",
"0.50 Ω",
"1.0 Ω",
"1.5 Ω",
"4.0 Ω"
],
"ans": 2,
"solve": "The current is 1.20/4.0 = 0.30 A. The internal drop is 1.50 − 1.20 = 0.30 V, so r = 0.30/0.30 = 1.0 Ω.",
"expl": "Terminal voltage = emf − Ir.",
"bn": "অভ্যন্তরীণ রোধে 0.30 V পতন এবং প্রবাহ 0.30 A, তাই r = 1.0 Ω।"
},
{
"id": "EM194",
"topic": "em",
"diff": 2,
"q": "A battery with emf ε and internal resistance r delivers the largest possible power to an external resistor. The efficiency (power in the load divided by total power from the emf) is then",
"opts": [
"25%",
"50%",
"67%",
"75%",
"100%"
],
"ans": 1,
"solve": "Maximum power transfer occurs at R = r. The same current flows through r and R, so each takes half the power. Efficiency = R/(R + r) = 50%.",
"expl": "Matching the load gives the most power, not the best efficiency. Power grids use R ≫ r.",
"bn": "সর্বোচ্চ ক্ষমতা স্থানান্তরের সময় R = r, তাই দক্ষতা 50%।"
},
{
"id": "EM195",
"topic": "em",
"diff": 2,
"q": "A wire of cross-sectional area 1 mm² and resistivity 2 × 10⁻⁸ Ω·m carries a current of 2 A. The magnitude of the electric field inside the wire is",
"opts": [
"0.004 V/m",
"0.04 V/m",
"0.4 V/m",
"4 V/m",
"40 V/m"
],
"ans": 1,
"solve": "J = I/A = 2/10⁻⁶ = 2 × 10⁶ A/m². E = ρJ = (2 × 10⁻⁸)(2 × 10⁶) = 0.04 V/m.",
"expl": "Ohm's law in local form is J = σE, or E = ρJ.",
"bn": "E = ρJ = (2 × 10⁻⁸)(2 × 10⁶) = 0.04 V/m।"
},
{
"id": "EM196",
"topic": "em",
"diff": 3,
"q": "A capacitor C charged to voltage V₀ is connected through a resistor R to an identical, uncharged capacitor C. The charges approach their final equal values with time constant",
"opts": [
"RC/2",
"2RC",
"RC/4",
"RC",
"RC ln 2"
],
"ans": 0,
"solve": "Let q₁ + q₂ = Q stay fixed. The current is I = (q₁ − q₂)/(CR). The difference D = q₁ − q₂ obeys dD/dt = −2I = −2D/(RC). So D decays with τ = RC/2, the resistor seeing two capacitors in series, C/2.",
"expl": "The resistor sees the two capacitors in series, with C_eq = C/2.",
"bn": "দুটি সমান ধারক রোধের মাধ্যমে যুক্ত হলে সময় ধ্রুবক RC/2, কারণ ধারক দুটি সিরিজে থাকে।"
},
{
"id": "EM197",
"topic": "em",
"diff": 2,
"q": "A wire loop is made of a quarter circle of radius R and the two radii that close it, and it carries current I. The magnitude of the magnetic field at the center of the quarter circle is",
"opts": [
"μ₀I/(4R)",
"μ₀I/(8πR)",
"μ₀I/(8R)",
"μ₀I/(2R)",
"μ₀I/(16R)"
],
"ans": 2,
"solve": "The straight radial segments point at the center, so dl × r̂ = 0 and they give no field. An arc of angle θ gives B = μ₀Iθ/(4πR). With θ = π/2, B = μ₀I/(8R).",
"expl": "Only the arc contributes. A full circle gives μ₀I/(2R), so a quarter gives one fourth of that.",
"bn": "চতুর্থাংশ বৃত্তের কেন্দ্রে চৌম্বক ক্ষেত্র μ₀I/(8R), কারণ সরল ব্যাসার্ধ অংশগুলো কোনো ক্ষেত্র দেয় না।"
},
{
"id": "EM198",
"topic": "em",
"diff": 3,
"q": "A wire bent into an equilateral triangle of side a carries current I. The magnitude of the magnetic field at the center of the triangle is",
"opts": [
"3μ₀I/(2πa)",
"9μ₀I/(4πa)",
"3√3 μ₀I/(2πa)",
"2√2 μ₀I/(πa)",
"9μ₀I/(2πa)"
],
"ans": 4,
"solve": "The center is d = a/(2√3) from each side, and each side subtends ±60°. One side gives B = (μ₀I/(4πd))(sin 60° + sin 60°) = √3μ₀I/(4πd) = 3μ₀I/(2πa). Three sides add, so B = 9μ₀I/(2πa).",
"expl": "Use the finite-wire result B = (μ₀I/(4πd))(sin θ₁ + sin θ₂) for each side.",
"bn": "সমবাহু ত্রিভুজাকার লুপের কেন্দ্রে চৌম্বক ক্ষেত্র 9μ₀I/(2πa)।"
},
{
"id": "EM199",
"topic": "em",
"diff": 2,
"q": "Two identical coaxial circular coils of radius R carry equal currents in the same direction. The field near the midpoint between them is most nearly uniform when their separation is",
"opts": [
"√2 R",
"R",
"2R",
"R/√2",
"R/2"
],
"ans": 1,
"solve": "By symmetry the first and third derivatives of B vanish at the midpoint. The second derivative also vanishes when the separation equals R. This is the Helmholtz condition.",
"expl": "Helmholtz coils are spaced one radius apart.",
"bn": "হেল্মহোল্টজ কয়েলে দুই কয়েলের দূরত্ব ব্যাসার্ধ R হলে মাঝের ক্ষেত্র সবচেয়ে সুষম হয়।"
},
{
"id": "EM200",
"topic": "em",
"diff": 2,
"q": "Two infinite parallel planes carry uniform surface currents of equal magnitude K in opposite directions. The magnitude of the magnetic field between the planes and outside them is",
"opts": [
"μ₀K/2 between, zero outside",
"2μ₀K between, μ₀K outside",
"zero between, μ₀K outside",
"μ₀K/2 everywhere",
"μ₀K between, zero outside"
],
"ans": 4,
"solve": "One sheet gives μ₀K/2, parallel to the sheet and perpendicular to K, in opposite directions on its two sides. For opposite currents the fields add between the planes, μ₀K, and cancel outside.",
"expl": "This is the magnetic analog of a parallel-plate capacitor, and a long solenoid works the same way.",
"bn": "বিপরীত দিকের দুটি সমান পৃষ্ঠ প্রবাহের মাঝে চৌম্বক ক্ষেত্র μ₀K, বাইরে শূন্য।"
},
{
"id": "EM201",
"topic": "em",
"diff": 1,
"q": "A closed rigid loop of any shape carries current I in a uniform magnetic field B. The net magnetic force on the loop is",
"opts": [
"IB times the perimeter",
"zero",
"IB times the area",
"nonzero unless the loop is planar",
"IB times the longest chord"
],
"ans": 1,
"solve": "F = I∮dl × B = I(∮dl) × B. For a closed loop ∮dl = 0, so F = 0. There can still be a torque.",
"expl": "A uniform field gives no net force on a current loop, only a torque.",
"bn": "সুষম চৌম্বক ক্ষেত্রে বন্ধ প্রবাহ লুপের উপর মোট বল শূন্য, তবে টর্ক থাকতে পারে।"
},
{
"id": "EM202",
"topic": "em",
"diff": 3,
"q": "A thin disk of radius R carries uniform surface charge σ and spins about its axis with angular speed ω. Its magnetic dipole moment has magnitude",
"opts": [
"πσωR⁴/4",
"πσωR³/3",
"σωR²/2",
"πσωR⁴",
"πσωR⁴/2"
],
"ans": 0,
"solve": "A ring of radius r and width dr carries current dI = σω r dr and has moment dm = πr² dI = πσωr³ dr. Integrating gives m = πσωR⁴/4.",
"expl": "Slice a rotating charged body into current loops and add their moments.",
"bn": "ঘূর্ণায়মান আধানযুক্ত চাকতির চৌম্বক দ্বিমেরু ভ্রামক πσωR⁴/4।"
},
{
"id": "EM203",
"topic": "em",
"diff": 2,
"q": "A body of mass M and charge Q rotates about a fixed axis. Its charge and mass have the same spatial distribution. The ratio of its magnetic dipole moment to its angular momentum is",
"opts": [
"it depends on the shape of the body",
"Q/(2M)",
"Q/M",
"Q/(4M)",
"2Q/M"
],
"ans": 1,
"solve": "For each small element, dm = (dq/2)r²ω and dL = dM r²ω. With dq/dM = Q/M everywhere, m/L = Q/(2M) for any shape.",
"expl": "The classical gyromagnetic ratio is q/(2m). The electron spin has twice this value (g ≈ 2).",
"bn": "আধান ও ভরের বণ্টন একই হলে চৌম্বক ভ্রামক ও কৌণিক ভরবেগের অনুপাত Q/(2M)।"
},
{
"id": "EM204",
"topic": "em",
"diff": 3,
"q": "A thin spherical shell of radius R carries uniform surface charge σ and spins with angular speed ω about a diameter. Its surface current equals that of a uniformly magnetized sphere with M = σωR. The magnetic field inside the shell is",
"opts": [
"largest at the center and falling toward the surface",
"uniform, 2μ₀σωR/3",
"uniform, μ₀σωR",
"uniform, μ₀σωR/3",
"zero"
],
"ans": 1,
"solve": "The surface current is K = σωR sin θ φ̂. A uniformly magnetized sphere has bound current K_b = M sin θ φ̂, so M = σωR. Inside such a sphere B = 2μ₀M/3, uniform. So B = 2μ₀σωR/3 along the rotation axis.",
"expl": "Match the surface current to a known problem, here the uniformly magnetized sphere.",
"bn": "ঘূর্ণায়মান আধানযুক্ত গোলীয় খোলকের ভেতরে চৌম্বক ক্ষেত্র সুষম, মান 2μ₀σωR/3।"
},
{
"id": "EM205",
"topic": "em",
"diff": 3,
"q": "A long ideal solenoid of radius R carries magnetic flux Φ. Outside the solenoid B = 0. At distance r &gt; R from the axis, the vector potential (in a symmetric gauge) has magnitude",
"opts": [
"Φr/(2πR²)",
"zero",
"Φ/(πr²)",
"Φ/(2πr)",
"Φ/(2πR)"
],
"ans": 3,
"solve": "∮A·dl = Φ_enclosed. Around a circle of radius r &gt; R, A(2πr) = Φ, so A = Φ/(2πr), in the azimuthal direction. It has zero curl there, consistent with B = 0.",
"expl": "A can be nonzero where B is zero. Electrons feel it through the Aharonov-Bohm effect.",
"bn": "সলিনয়েডের বাইরে B শূন্য হলেও ভেক্টর বিভব A = Φ/(2πr)।"
},
{
"id": "EM206",
"topic": "em",
"diff": 2,
"q": "The vector potential in a region is A = (0, 0, kxy), where k is a constant. The magnetic field is",
"opts": [
"B = k(y, x, 0)",
"B = k(x, y, 0)",
"B = k(0, 0, x + y)",
"B = k(−x, y, 0)",
"B = k(x, −y, 0)"
],
"ans": 4,
"solve": "B = ∇ × A. B_x = ∂A_z/∂y = kx. B_y = −∂A_z/∂x = −ky. B_z = 0. So B = k(x, −y, 0), which has zero divergence as required.",
"expl": "Compute the curl component by component. Check ∇·B = 0.",
"bn": "A = (0, 0, kxy) হলে B = ∇ × A = k(x, −y, 0)।"
},
{
"id": "EM207",
"topic": "em",
"diff": 2,
"q": "A charged particle moves in a circle in a uniform magnetic field. Its kinetic energy is doubled (nonrelativistically). The radius of its orbit is multiplied by",
"opts": [
"√2",
"1/2",
"1/√2",
"4",
"2"
],
"ans": 1,
"solve": "r = mv/(qB) = √(2mK)/(qB). Doubling K multiplies r by √2.",
"expl": "The radius follows momentum, and momentum goes as √K.",
"bn": "গতিশক্তি দ্বিগুণ করলে চৌম্বক ক্ষেত্রে বৃত্তীয় পথের ব্যাসার্ধ √2 গুণ হয়।"
},
{
"id": "EM208",
"topic": "em",
"diff": 2,
"q": "Protons and alpha particles leave a velocity selector with the same speed and enter the same uniform magnetic field perpendicular to their velocity. The ratio of the alpha orbit radius to the proton orbit radius is",
"opts": [
"2",
"√2",
"1/2",
"1",
"4"
],
"ans": 0,
"solve": "r = mv/(qB). The alpha has 4 times the mass and 2 times the charge. At equal speed, r_α/r_p = 4/2 = 2.",
"expl": "At equal speed r ∝ m/q. At equal accelerating voltage r ∝ √(m/q).",
"bn": "একই বেগে আলফা কণার কক্ষপথের ব্যাসার্ধ প্রোটনের দ্বিগুণ।"
},
{
"id": "EM209",
"topic": "em",
"diff": 2,
"q": "A copper strip 0.1 mm thick carries 10 A in a 1 T field perpendicular to its face. Copper has about 8.5 × 10²⁸ free electrons per m³. The Hall voltage is about",
"opts": [
"0.74 μV",
"7.4 μV",
"74 μV",
"0.74 mV",
"7.4 mV"
],
"ans": 1,
"solve": "V_H = IB/(net) = (10 × 1)/(8.5 × 10²⁸ × 1.6 × 10⁻¹⁹ × 10⁻⁴) = 10/(1.36 × 10⁶) ≈ 7.4 × 10⁻⁶ V.",
"expl": "V_H = IB/(nqt). Metals have huge n, so Hall voltages are tiny. Semiconductors give much larger ones.",
"bn": "তামার পাতে হল ভোল্টেজ V_H = IB/(net) ≈ 7.4 μV।"
},
{
"id": "EM210",
"topic": "em",
"diff": 2,
"q": "Earth's field is roughly that of a magnetic dipole. At the same distance from the center, the ratio of the field strength at a magnetic pole to that at the magnetic equator is",
"opts": [
"3",
"1/2",
"2",
"1",
"√2"
],
"ans": 2,
"solve": "A dipole field is B = (μ₀m/4πr³)√(3cos²θ + 1). At the pole θ = 0 this is 2, at the equator θ = 90° it is 1. The ratio is 2.",
"expl": "On the axis a dipole field is twice its value on the equator at the same distance.",
"bn": "দ্বিমেরু ক্ষেত্র মেরুতে বিষুবরেখার দ্বিগুণ।"
},
{
"id": "EM211",
"topic": "em",
"diff": 3,
"q": "A long cylinder carries a uniform current density J along its axis. A cylindrical hole, parallel to the axis, is drilled through it, with the hole axis displaced by vector d from the cylinder axis. Inside the hole, the magnetic field is",
"opts": [
"uniform, of magnitude μ₀Jd/2, parallel to d",
"zero",
"uniform, of magnitude μ₀Jd/2, perpendicular to d",
"azimuthal about the hole axis, growing with distance from it",
"uniform, of magnitude μ₀Jd, parallel to d"
],
"ans": 2,
"solve": "A full cylinder with current density J gives B = (μ₀/2)J × r. The hole is a cylinder with −J, giving −(μ₀/2)J × r′. With r − r′ = d, the sum is (μ₀/2)J × d, uniform and perpendicular to d.",
"expl": "Superpose a full current and a negative current filling the hole, like the charged sphere with a cavity.",
"bn": "ছিদ্রযুক্ত প্রবাহবাহী সিলিন্ডারের ছিদ্রে চৌম্বক ক্ষেত্র সুষম, মান μ₀Jd/2।"
},
{
"id": "EM212",
"topic": "em",
"diff": 1,
"q": "For a ferromagnetic material taken once around its hysteresis loop (B plotted against H), the area enclosed by the loop equals",
"opts": [
"the work needed to demagnetize it once",
"the energy lost as heat per unit volume per cycle",
"the remanent field",
"the permeability of the material",
"the saturation magnetization"
],
"ans": 1,
"solve": "The work done on the material per unit volume is ∮H dB, the loop area. Over a full cycle the material returns to its starting state, so this work becomes heat.",
"expl": "Transformer cores use soft magnetic materials with narrow loops to keep this loss small.",
"bn": "হিস্টেরেসিস লুপের ক্ষেত্রফল প্রতি চক্রে প্রতি একক আয়তনে তাপে রূপান্তরিত শক্তি।"
},
{
"id": "EM213",
"topic": "em",
"diff": 1,
"q": "A long solenoid is rewound with twice as many turns over the same length and the same cross section. Its self-inductance is multiplied by",
"opts": [
"1/2",
"√2",
"2",
"8",
"4"
],
"ans": 4,
"solve": "L = μ₀N²A/ℓ. Doubling N multiplies L by 4. The field doubles and the number of turns linking it doubles.",
"expl": "Self-inductance goes as N².",
"bn": "একই দৈর্ঘ্যে পাক সংখ্যা দ্বিগুণ করলে সলিনয়েডের স্বাবেশ 4 গুণ হয়।"
},
{
"id": "EM214",
"topic": "em",
"diff": 2,
"q": "A long solenoid of cross-sectional area A has n turns per unit length. A coil of N turns and larger area A′ is wound tightly around its middle. The mutual inductance is",
"opts": [
"μ₀nNA′",
"μ₀n²NA",
"μ₀nN(A′ − A)",
"μ₀NA/n",
"μ₀nNA"
],
"ans": 4,
"solve": "Current I in the solenoid gives B = μ₀nI inside it and almost zero outside. The flux through the coil is Nμ₀nIA, using only the solenoid's area. M = μ₀nNA.",
"expl": "Only the area where the field exists counts. It is easiest to drive current in the coil that makes the simple field.",
"bn": "সলিনয়েড ও তার উপর জড়ানো কয়েলের পারস্পরিক আবেশ μ₀nNA, যেখানে A সলিনয়েডের ক্ষেত্রফল।"
},
{
"id": "EM215",
"topic": "em",
"diff": 3,
"q": "A rectangular loop with sides a (parallel to a long straight wire) and b (perpendicular to it) lies in the same plane as the wire, with its near side a distance d from the wire. The mutual inductance is",
"opts": [
"μ₀ab/(2π(d + b))",
"(μ₀b/(2π)) ln((d + a)/d)",
"(μ₀a/(2π)) ln((d + b)/d)",
"μ₀ab/(2πd)",
"(μ₀a/(2π)) ln(b/d)"
],
"ans": 2,
"solve": "The wire's field is μ₀I/(2πr). The flux through the loop is ∫_d^(d+b) (μ₀I/(2πr)) a dr = (μ₀Ia/(2π)) ln((d + b)/d). Divide by I.",
"expl": "For d ≫ b this reduces to μ₀ab/(2πd), the field at the loop times its area.",
"bn": "দীর্ঘ তার ও আয়তাকার লুপের পারস্পরিক আবেশ (μ₀a/(2π)) ln((d + b)/d)।"
},
{
"id": "EM216",
"topic": "em",
"diff": 2,
"q": "Two coils have self-inductances 4 mH and 9 mH and are perfectly coupled. They are connected in series so that their fluxes add. The total inductance is",
"opts": [
"1 mH",
"5 mH",
"13 mH",
"19 mH",
"25 mH"
],
"ans": 4,
"solve": "Perfect coupling gives M = √(L₁L₂) = 6 mH. Series aiding gives L = L₁ + L₂ + 2M = 4 + 9 + 12 = 25 mH. Series opposing would give 1 mH.",
"expl": "L = L₁ + L₂ ± 2M, and M ≤ √(L₁L₂).",
"bn": "পূর্ণ যুগ্মিত দুই কয়েল সিরিজে যুক্ত করলে মোট আবেশ L₁ + L₂ + 2M = 25 mH।"
},
{
"id": "EM217",
"topic": "em",
"diff": 3,
"q": "A toroid of N turns has a rectangular cross section of height h, inner radius a and outer radius b. Its self-inductance is",
"opts": [
"μ₀N²h(b − a)/(2πa)",
"μ₀N²(b − a)²/(2πh)",
"(μ₀Nh/(2π)) ln(b/a)",
"(μ₀N²h/(2π)) ln(b/a)",
"μ₀N²h(b − a)/(2π(a + b))"
],
"ans": 3,
"solve": "Inside, B = μ₀NI/(2πr). The flux through one turn is ∫ₐᵇ (μ₀NI/(2πr)) h dr = (μ₀NIh/(2π)) ln(b/a). Multiply by N turns and divide by I.",
"expl": "Integrate the 1/r field across the cross section, then multiply by N.",
"bn": "আয়তাকার প্রস্থচ্ছেদের টরয়েডের স্বাবেশ (μ₀N²h/(2π)) ln(b/a)।"
},
{
"id": "EM218",
"topic": "em",
"diff": 3,
"q": "A long straight wire of radius a carries current I spread uniformly over its cross section. The magnetic energy stored per unit length inside the wire (r &lt; a) is",
"opts": [
"μ₀I² ln 2/(4π)",
"μ₀I²/(8π)",
"μ₀I²/(4π)",
"μ₀I²/(16πa²)",
"μ₀I²/(16π)"
],
"ans": 4,
"solve": "Inside, B = μ₀Ir/(2πa²). Energy per length = ∫₀ᵃ (B²/(2μ₀)) 2πr dr = (μ₀I²/(4πa⁴)) ∫₀ᵃ r³ dr = μ₀I²/(16π). This is (1/2)L′I² with internal inductance L′ = μ₀/(8π), independent of a.",
"expl": "The internal inductance per length of a round wire is μ₀/(8π), whatever its radius.",
"bn": "তারের ভেতরে প্রতি একক দৈর্ঘ্যে চৌম্বক শক্তি μ₀I²/(16π), ব্যাসার্ধের উপর নির্ভর করে না।"
},
{
"id": "EM219",
"topic": "em",
"diff": 3,
"q": "A square loop of side a carries current I₂ and lies in the plane of a long straight wire carrying I₁. The near side of the loop is parallel to the wire at a distance a from it, and its current there is parallel to I₁. The magnitude of the net force on the loop is",
"opts": [
"μ₀I₁I₂/π",
"3μ₀I₁I₂/(4π)",
"zero, since the field is static",
"μ₀I₁I₂/(2π)",
"μ₀I₁I₂/(4π)"
],
"ans": 4,
"solve": "Near side (distance a, parallel currents) is attracted with μ₀I₁I₂a/(2πa) = μ₀I₁I₂/(2π). Far side (distance 2a, antiparallel) is repelled with μ₀I₁I₂/(4π). The forces on the two perpendicular sides cancel. Net attraction μ₀I₁I₂/(4π).",
"expl": "In a nonuniform field a loop feels a net force. The sides nearer the wire dominate.",
"bn": "তারের কাছে রাখা বর্গাকার লুপে মোট আকর্ষণ বল μ₀I₁I₂/(4π)।"
},
{
"id": "EM220",
"topic": "em",
"diff": 3,
"q": "The windings of a long solenoid produce a field of 10 T inside it. The outward magnetic pressure on the windings is about (μ₀ = 4π × 10⁻⁷ T·m/A)",
"opts": [
"4 × 10³ Pa",
"4 × 10⁵ Pa",
"4 × 10⁷ Pa",
"4 × 10⁹ Pa",
"4 × 10¹¹ Pa"
],
"ans": 2,
"solve": "The pressure equals the field energy density, B²/(2μ₀) = 100/(2 × 4π × 10⁻⁷) ≈ 4 × 10⁷ Pa, about 400 atmospheres.",
"expl": "Magnetic pressure B²/(2μ₀) is why strong magnets need heavy mechanical support.",
"bn": "10 T সলিনয়েডের উপর চৌম্বক চাপ B²/(2μ₀) ≈ 4 × 10⁷ Pa।"
},
{
"id": "EM221",
"topic": "em",
"diff": 3,
"q": "A square wire loop of side L, mass m and resistance R falls with its plane vertical. Its lower edge is out of a region of uniform horizontal field B (perpendicular to the loop), while its upper edge is still inside the field. The terminal speed while the loop leaves the field is",
"opts": [
"mgR/(B²L²)",
"√(mgR/(B²L²))",
"mgR/(BL)",
"2mgR/(B²L²)",
"mgR/(B²L)"
],
"ans": 0,
"solve": "Only the upper edge cuts field lines, so emf = BLv and I = BLv/R. The magnetic force on that edge is ILB = B²L²v/R, upward. Terminal speed when B²L²v/R = mg, so v = mgR/(B²L²).",
"expl": "Set the magnetic drag equal to the weight. The drag is proportional to v.",
"bn": "ক্ষেত্র থেকে বেরোনো লুপের প্রান্তিক বেগ v = mgR/(B²L²)।"
},
{
"id": "EM222",
"topic": "em",
"diff": 2,
"q": "A metal disk of radius 0.2 m spins at 100 rad/s about its axis in a uniform 0.5 T field parallel to the axis. The emf between the axle and the rim is",
"opts": [
"0.25 V",
"0.5 V",
"1 V",
"2 V",
"4 V"
],
"ans": 2,
"solve": "A radial element at r moves with speed ωr, so dε = Bωr dr. ε = BωR²/2 = 0.5 × 100 × 0.04/2 = 1 V.",
"expl": "The Faraday disk emf is BωR²/2, the same as for a rod rotating about one end.",
"bn": "ফ্যারাডে চাকতির কেন্দ্র ও কিনারার মধ্যে তড়িচ্চালক বল BωR²/2 = 1 V।"
},
{
"id": "EM223",
"topic": "em",
"diff": 3,
"q": "A thin nonconducting ring of radius R and mass m carries charge Q and is free to rotate about its axis. A uniform magnetic field B along the axis is switched off. The ring ends up with angular momentum of magnitude",
"opts": [
"zero, since the magnetic field does no work",
"QBR/2",
"QBR²/2",
"QBR²/4",
"QBR²"
],
"ans": 2,
"solve": "The changing flux gives an induced azimuthal field E(2πR) = πR² |dB/dt|. The torque is QER = (QR²/2)|dB/dt|. Integrating while B falls to zero gives L = QBR²/2.",
"expl": "The angular momentum comes from the electromagnetic field. It does not depend on how fast B is switched off.",
"bn": "চৌম্বক ক্ষেত্র বন্ধ করলে আবিষ্ট তড়িৎক্ষেত্র আধানযুক্ত বলয়কে QBR²/2 কৌণিক ভরবেগ দেয়।"
},
{
"id": "EM224",
"topic": "em",
"diff": 1,
"q": "In the jumping-ring demonstration, an aluminum ring on an iron core flies up when an AC coil below it is switched on. If the ring has a narrow cut through it, the ring",
"opts": [
"jumps the same height",
"is attracted down to the coil",
"barely moves, since no current can circulate",
"jumps higher, since its mass is smaller",
"heats up strongly but does not jump"
],
"ans": 2,
"solve": "The ring jumps because the induced current opposes the coil's changing flux and is repelled (Lenz's law). A cut breaks the circuit, so only a tiny current flows and the force nearly vanishes.",
"expl": "Induced forces need induced currents, which need a closed path.",
"bn": "কাটা বলয়ে প্রবাহ চলতে পারে না, তাই বলয়টি প্রায় লাফায় না।"
},
{
"id": "EM225",
"topic": "em",
"diff": 3,
"q": "An ideal transformer with a 10:1 turns ratio (primary to secondary) steps down the voltage for an 8 Ω loudspeaker. The resistance seen looking into the primary is",
"opts": [
"0.08 Ω",
"0.8 Ω",
"80 Ω",
"800 Ω",
"8000 Ω"
],
"ans": 3,
"solve": "V₁ = 10V₂ and I₁ = I₂/10. So V₁/I₁ = 100 V₂/I₂ = 100 × 8 = 800 Ω.",
"expl": "A transformer scales impedance by the square of the turns ratio. This is used for impedance matching.",
"bn": "10:1 ট্রান্সফর্মারে 8 Ω লোড প্রাইমারি থেকে 100 × 8 = 800 Ω দেখায়।"
},
{
"id": "EM226",
"topic": "em",
"diff": 2,
"q": "A dc motor with armature resistance 2 Ω runs on 120 V and draws 10 A at full speed. At the instant of starting, before the armature turns, it draws about",
"opts": [
"10 A",
"50 A",
"60 A",
"100 A",
"120 A"
],
"ans": 2,
"solve": "At full speed 120 = ε_back + IR, so ε_back = 120 − 20 = 100 V. At rest there is no back emf, so I = 120/2 = 60 A.",
"expl": "The back emf grows with speed and limits the running current.",
"bn": "চলন্ত মোটরের বিপরীত তড়িচ্চালক বল 100 V, কিন্তু শুরুতে তা শূন্য, তাই প্রবাহ 60 A।"
},
{
"id": "EM227",
"topic": "em",
"diff": 2,
"q": "The radius r of a circular wire loop increases at a constant rate v in a uniform magnetic field B perpendicular to the loop. The induced emf at the instant the radius is r has magnitude",
"opts": [
"2πr²vB",
"πvB",
"2πrvB",
"πrvB",
"πr²B"
],
"ans": 2,
"solve": "Φ = πr²B. dΦ/dt = 2πr (dr/dt) B = 2πrvB.",
"expl": "Only the rate of change of flux matters, here through a changing area.",
"bn": "বৃত্তাকার লুপের ব্যাসার্ধ v হারে বাড়লে আবিষ্ট তড়িচ্চালক বল 2πrvB।"
},
{
"id": "EM228",
"topic": "em",
"diff": 2,
"q": "A bar magnet is dropped along the axis of a horizontal copper ring. Compared with free fall, the magnet's acceleration is",
"opts": [
"less than g while approaching and greater than g while leaving",
"greater than g while approaching and less than g while leaving",
"less than g only at the moment it passes through the ring",
"less than g both while approaching and while leaving the ring",
"equal to g, since the ring is not magnetic"
],
"ans": 3,
"solve": "While approaching, the ring's current repels the magnet. While leaving, the reversed current attracts it back. Both forces point upward, opposing the motion, so a &lt; g on both sides.",
"expl": "Lenz's law opposes the relative motion, not the direction of the field.",
"bn": "লেঞ্জের সূত্র অনুযায়ী চুম্বক বলয়ের দিকে আসা ও চলে যাওয়া দুই সময়েই ত্বরণ g এর কম।"
},
{
"id": "EM229",
"topic": "em",
"diff": 3,
"q": "A superconducting ring is cooled below its critical temperature with no magnetic field present. A uniform field B is then applied perpendicular to the ring. Afterward,",
"opts": [
"the ring is pushed into the region of strongest field",
"the ring loses its superconductivity at any nonzero B",
"a current flows only while B is changing",
"the flux through the ring equals B times its area and no current flows",
"a persistent current flows that keeps the total flux through the ring zero"
],
"ans": 4,
"solve": "A superconducting loop has zero resistance, so the emf around it must be zero and the flux through it cannot change. It started at zero, so a current appears whose own flux cancels the applied flux, and it persists.",
"expl": "Zero resistance means ∮E·dl = 0, so dΦ/dt = 0.",
"bn": "অতিপরিবাহী বলয়ে চৌম্বক ফ্লাক্স স্থির থাকে, তাই স্থায়ী প্রবাহ ফ্লাক্সকে শূন্য রাখে।"
},
{
"id": "EM230",
"topic": "em",
"diff": 2,
"q": "A small coil sits on the axis of a large coil, with the two coils parallel. The current in the large coil is increased steadily. The small coil is",
"opts": [
"made to rotate but not pushed",
"not pushed either way",
"repelled from the large coil",
"attracted only if its resistance is large",
"attracted toward the large coil"
],
"ans": 2,
"solve": "The induced current in the small coil opposes the increasing flux, so it circulates opposite to the current in the large coil. Antiparallel loops repel.",
"expl": "Lenz's law gives opposite currents for growing flux, and opposite currents repel.",
"bn": "বড় কয়েলের প্রবাহ বাড়লে ছোট কয়েলে বিপরীত প্রবাহ আবিষ্ট হয় এবং তা বিকর্ষিত হয়।"
},
{
"id": "EM231",
"topic": "em",
"diff": 1,
"q": "The capacitive reactance of a 10 μF capacitor at 60 Hz is about",
"opts": [
"2.65 Ω",
"26.5 Ω",
"265 Ω",
"2.65 kΩ",
"26.5 kΩ"
],
"ans": 2,
"solve": "X_C = 1/(2πfC) = 1/(2π × 60 × 10⁻⁵) = 1/(3.77 × 10⁻³) ≈ 265 Ω.",
"expl": "X_C falls with frequency, while X_L = 2πfL rises.",
"bn": "60 Hz এ 10 μF ধারকের বিক্রিয়া X_C = 1/(2πfC) ≈ 265 Ω।"
},
{
"id": "EM232",
"topic": "em",
"diff": 2,
"q": "A series RC circuit has R equal to the capacitive reactance X_C. It is driven by a sinusoidal voltage. The current",
"opts": [
"leads the source voltage by 45°",
"leads the source voltage by 90°",
"lags the source voltage by 90°",
"is in phase with the source voltage",
"lags the source voltage by 45°"
],
"ans": 0,
"solve": "Z = R − iX_C. The phase of the current relative to the voltage is arctan(X_C/R) = 45°, with the current leading because the circuit is capacitive.",
"expl": "Capacitive circuits have current leading (ICE), inductive ones have current lagging (ELI).",
"bn": "R = X_C হলে সিরিজ RC বর্তনীতে প্রবাহ উৎস ভোল্টেজের চেয়ে 45° এগিয়ে থাকে।"
},
{
"id": "EM233",
"topic": "em",
"diff": 2,
"q": "In a series RLC circuit with a high quality factor, the full width of the resonance curve between the half-power points, in angular frequency, is",
"opts": [
"R/(2L)",
"1/√(LC)",
"√(L/C)/R",
"R/L",
"1/(RC)"
],
"ans": 3,
"solve": "Near resonance |Z|² = R² + (ωL − 1/(ωC))² ≈ R² + 4L²(ω − ω₀)². Half power occurs where 2L|ω − ω₀| = R, so the full width is Δω = R/L, and Q = ω₀/Δω = ω₀L/R.",
"expl": "Less resistance gives a sharper resonance.",
"bn": "সিরিজ RLC বর্তনীর অর্ধ-ক্ষমতা বিন্দুর মধ্যে পূর্ণ প্রস্থ Δω = R/L।"
},
{
"id": "EM234",
"topic": "em",
"diff": 2,
"q": "An ideal inductor L and ideal capacitor C are connected in parallel and driven by an AC source at ω = 1/√(LC). The current drawn from the source is",
"opts": [
"equal to the current in the inductor",
"as large as the source allows",
"in phase with the voltage and nonzero",
"half the current in the capacitor",
"zero"
],
"ans": 4,
"solve": "The branch currents are V/(iωL) and iωCV. At ω₀ they are equal and opposite, so the source current is zero. The impedance of the ideal parallel LC is infinite.",
"expl": "A series LC at resonance is a short, a parallel LC at resonance is an open circuit.",
"bn": "অনুনাদে সমান্তরাল LC বর্তনী উৎস থেকে কোনো প্রবাহ নেয় না, রোধ অসীম।"
},
{
"id": "EM235",
"topic": "em",
"diff": 3,
"q": "A series circuit has R = 5 Ω, L = 0.2 H and C = 5 μF, driven at its resonant frequency by a source of 2 V rms. The rms voltage across the inductor is",
"opts": [
"2 V",
"10 V",
"40 V",
"80 V",
"200 V"
],
"ans": 3,
"solve": "ω₀ = 1/√(LC) = 1/√(10⁻⁶) = 1000 rad/s. At resonance I = V/R = 0.4 A. X_L = ω₀L = 200 Ω, so V_L = 0.4 × 200 = 80 V. This is Q = 40 times the source voltage.",
"expl": "At resonance the inductor and capacitor voltages are each Q times the source voltage, and they cancel each other.",
"bn": "অনুনাদে আবেশকের ভোল্টেজ উৎসের Q = 40 গুণ, অর্থাৎ 80 V।"
},
{
"id": "EM236",
"topic": "em",
"diff": 3,
"q": "A half-wave rectified sine wave equals V₀ sin ωt during half of each period and zero during the other half. Its rms value is",
"opts": [
"V₀/2",
"V₀/4",
"V₀/π",
"V₀/(2√2)",
"V₀/√2"
],
"ans": 0,
"solve": "The mean of sin² over a full period is 1/2. Here it is present only half the time, so the mean of V² is V₀²/4 and V_rms = V₀/2.",
"expl": "Switching off half the time halves the mean square, so the rms drops by √2 from V₀/√2.",
"bn": "অর্ধতরঙ্গ একমুখীকৃত সাইন তরঙ্গের rms মান V₀/2।"
},
{
"id": "EM237",
"topic": "em",
"diff": 2,
"q": "A resistor R₁ is in series with a parallel combination of a resistor R₂ and a capacitor C. It is driven by an AC source of fixed amplitude V. At very high frequency, the current from the source approaches",
"opts": [
"V/R₁",
"V/(R₁ + R₂)",
"zero",
"V/R₂",
"V(R₁ + R₂)/(R₁R₂)"
],
"ans": 0,
"solve": "At high frequency X_C → 0, so the capacitor shorts out R₂. The only impedance left is R₁, and the current is V/R₁. At low frequency it would be V/(R₁ + R₂).",
"expl": "Capacitors act as shorts at high frequency and as opens at dc. Inductors do the reverse.",
"bn": "খুব উচ্চ কম্পাঙ্কে ধারক R₂ কে শর্ট করে, তাই প্রবাহ V/R₁।"
},
{
"id": "EM238",
"topic": "em",
"diff": 2,
"q": "A series RLC circuit is critically damped when R equals",
"opts": [
"√(L/C)",
"√(L/C)/2",
"2√(L/C)",
"2/√(LC)",
"1/√(LC)"
],
"ans": 2,
"solve": "The charge obeys Lq̈ + Rq̇ + q/C = 0. The characteristic roots are real and equal when R² = 4L/C, so R = 2√(L/C).",
"expl": "Smaller R gives underdamped ringing, larger R gives overdamped decay.",
"bn": "সিরিজ RLC বর্তনী ক্রান্তিক অবমন্দিত হয় যখন R = 2√(L/C)।"
},
{
"id": "EM239",
"topic": "em",
"diff": 3,
"q": "A lightly damped series RLC circuit has quality factor Q. During one cycle of free oscillation, the fraction of the stored energy that is lost is about",
"opts": [
"1/Q",
"1/(2πQ)",
"π/Q",
"2π/Q",
"1/Q²"
],
"ans": 3,
"solve": "The energy decays as e^(−Rt/L). In one period T = 2π/ω₀ the fractional loss is RT/L = 2πR/(ω₀L) = 2π/Q.",
"expl": "Q = 2π × (energy stored)/(energy lost per cycle).",
"bn": "প্রতি চক্রে সঞ্চিত শক্তির 2π/Q ভগ্নাংশ হারায়।"
},
{
"id": "EM240",
"topic": "em",
"diff": 3,
"q": "A transmission line with characteristic impedance 50 Ω is terminated by a 150 Ω resistor. The ratio of the reflected voltage amplitude to the incident voltage amplitude at the load is",
"opts": [
"−1/2",
"0",
"1/3",
"1/2",
"2/3"
],
"ans": 3,
"solve": "Γ = (Z_L − Z₀)/(Z_L + Z₀) = (150 − 50)/(150 + 50) = 1/2. A matched load (Z_L = Z₀) would give no reflection.",
"expl": "Open end gives Γ = +1, short gives −1, matched load gives 0.",
"bn": "50 Ω লাইনের শেষে 150 Ω লোড থাকলে প্রতিফলন গুণাঙ্ক (150 − 50)/(150 + 50) = 1/2।"
},
{
"id": "EM241",
"topic": "em",
"diff": 2,
"q": "A coaxial cable has inductance 250 nH per meter and capacitance 100 pF per meter. Its characteristic impedance is",
"opts": [
"25 Ω",
"50 Ω",
"75 Ω",
"100 Ω",
"2500 Ω"
],
"ans": 1,
"solve": "Z₀ = √(L′/C′) = √(2.5 × 10⁻⁷/10⁻¹⁰) = √2500 = 50 Ω. The wave speed is 1/√(L′C′) = 2 × 10⁸ m/s.",
"expl": "Z₀ = √(L′/C′) and v = 1/√(L′C′).",
"bn": "কোঅক্সিয়াল তারের বৈশিষ্ট্যসূচক রোধ √(L′/C′) = 50 Ω।"
},
{
"id": "EM242",
"topic": "em",
"diff": 1,
"q": "An ideal inductor L is connected in a closed loop with two identical capacitors C₁ in series. The angular frequency of oscillation is",
"opts": [
"√(LC₁/2)",
"1/√(2LC₁)",
"2/√(LC₁)",
"1/√(LC₁)",
"√(2/(LC₁))"
],
"ans": 4,
"solve": "Two equal capacitors in series give C₁/2. ω = 1/√(L C₁/2) = √(2/(LC₁)).",
"expl": "Reduce the capacitors first, then use ω = 1/√(LC).",
"bn": "দুটি সমান ধারক সিরিজে C₁/2, তাই কম্পাঙ্ক ω = √(2/(LC₁))।"
},
{
"id": "EM243",
"topic": "em",
"diff": 1,
"q": "A nonmagnetic medium has relative permittivity 4. Electromagnetic waves travel in it at",
"opts": [
"0.75 × 10⁸ m/s",
"1.5 × 10⁸ m/s",
"2.0 × 10⁸ m/s",
"3.0 × 10⁸ m/s",
"6.0 × 10⁸ m/s"
],
"ans": 1,
"solve": "v = 1/√(με) = c/√(ε_r μ_r) = c/√4 = 1.5 × 10⁸ m/s. The refractive index is n = √(ε_r μ_r) = 2.",
"expl": "n = √(ε_r μ_r) for a nondispersive medium.",
"bn": "ε_r = 4 মাধ্যমে তড়িৎচৌম্বক তরঙ্গের বেগ c/2 = 1.5 × 10⁸ m/s।"
},
{
"id": "EM244",
"topic": "em",
"diff": 1,
"q": "In a plane electromagnetic wave in vacuum, the ratio of the electric energy density to the magnetic energy density is",
"opts": [
"1/c",
"c²",
"ε₀/μ₀",
"1",
"c"
],
"ans": 3,
"solve": "u_E = ε₀E²/2 and u_B = B²/(2μ₀). With B = E/c and c² = 1/(μ₀ε₀), u_B = ε₀E²/2 = u_E.",
"expl": "The energy of a light wave is shared equally between its electric and magnetic fields.",
"bn": "শূন্যস্থানে তড়িৎচৌম্বক তরঙ্গে তড়িৎ ও চৌম্বক শক্তি ঘনত্ব সমান।"
},
{
"id": "EM245",
"topic": "em",
"diff": 2,
"q": "The electric field of a wave in vacuum is E = E₀[x̂ cos(kz − ωt) + ŷ sin(kz − ωt)]. The wave is",
"opts": [
"linearly polarized at 45° and traveling in +z",
"elliptically polarized with axis ratio 2",
"circularly polarized and traveling in −z",
"a standing wave",
"circularly polarized and traveling in +z"
],
"ans": 4,
"solve": "The phase depends on kz − ωt, so the wave moves in +z. The two components have equal amplitude and a 90° phase difference, so at each point E rotates with constant length. That is circular polarization.",
"expl": "Equal amplitudes and a 90° phase difference give circular polarization.",
"bn": "সমান বিস্তার ও 90° দশা পার্থক্যের দুই উপাংশ থাকায় তরঙ্গটি বৃত্তীয় পোলারিত এবং +z দিকে চলে।"
},
{
"id": "EM246",
"topic": "em",
"diff": 2,
"q": "A plane wave of wavelength λ reflects at normal incidence from a perfectly conducting flat mirror and forms a standing wave. The electric field amplitude is largest at a distance from the mirror of",
"opts": [
"λ/2",
"λ/8",
"zero (at the mirror surface)",
"λ",
"λ/4"
],
"ans": 4,
"solve": "Tangential E must vanish on a perfect conductor, so the mirror is a node of E. The nearest antinode is a quarter wavelength away, at λ/4. The magnetic field has its antinode at the mirror.",
"expl": "E has a node at a conductor and B has an antinode there.",
"bn": "পরিবাহী দর্পণে E এর নোড থাকে, তাই প্রথম সর্বোচ্চ E দর্পণ থেকে λ/4 দূরত্বে।"
},
{
"id": "EM247",
"topic": "em",
"diff": 2,
"q": "The skin depth of copper is about 8 mm at 60 Hz. At 6 MHz it is about",
"opts": [
"0.8 μm",
"2.5 μm",
"25 μm",
"80 μm",
"250 μm"
],
"ans": 2,
"solve": "δ = √(2/(μσω)) ∝ 1/√ω. The frequency rises by 10⁵, so δ falls by √(10⁵) ≈ 316. 8 mm/316 ≈ 25 μm.",
"expl": "Skin depth scales as 1/√f, so a factor 100 in frequency gives a factor 10 in depth.",
"bn": "কম্পাঙ্ক 10⁵ গুণ বাড়লে ত্বক-গভীরতা √(10⁵) গুণ কমে প্রায় 25 μm হয়।"
},
{
"id": "EM248",
"topic": "em",
"diff": 3,
"q": "An electromagnetic wave travels inside a good conductor. Compared with the electric field, the magnetic field",
"opts": [
"lags by 45° and is much larger than E/c",
"is in phase and much smaller than E/c",
"is in phase and equal to E/c",
"lags by 90° and equals E/c",
"leads by 45° and is much smaller than E/c"
],
"ans": 0,
"solve": "In a good conductor k = (1 + i)/δ. From Faraday's law B = (k/ω)E, so B has the phase of (1 + i), lagging E by 45°. |k|/ω = √2/(δω), which is much greater than 1/c, so B ≫ E/c.",
"expl": "In a good conductor the wave is mostly magnetic, and B lags E by 45°.",
"bn": "ভালো পরিবাহীতে চৌম্বক ক্ষেত্র তড়িৎক্ষেত্রের চেয়ে 45° পিছিয়ে থাকে এবং E/c এর চেয়ে অনেক বড়।"
},
{
"id": "EM249",
"topic": "em",
"diff": 2,
"q": "Radio waves below the plasma frequency of the ionosphere are reflected. If the electron density of the ionosphere increases by a factor of 4, the lowest frequency that can pass through it",
"opts": [
"is unchanged",
"doubles",
"increases by a factor of 16",
"quadruples",
"is halved"
],
"ans": 1,
"solve": "ω_p = √(ne²/(ε₀m)) ∝ √n. Four times the density doubles the plasma frequency, and waves must be above ω_p to propagate.",
"expl": "Plasma frequency goes as the square root of the electron density.",
"bn": "ইলেকট্রন ঘনত্ব 4 গুণ হলে প্লাজমা কম্পাঙ্ক দ্বিগুণ হয়।"
},
{
"id": "EM250",
"topic": "em",
"diff": 2,
"q": "A hollow rectangular metal waveguide has inner dimensions 2.5 cm × 1.0 cm. The cutoff frequency of its lowest mode (TE₁₀) is",
"opts": [
"1.5 GHz",
"3 GHz",
"6 GHz",
"12 GHz",
"15 GHz"
],
"ans": 2,
"solve": "For TE₁₀, λ_c = 2a = 5 cm, so f_c = c/(2a) = (3 × 10⁸)/(0.05) = 6 GHz.",
"expl": "The lowest mode fits half a wavelength across the wider side.",
"bn": "2.5 cm চওড়া তরঙ্গপথে TE₁₀ মোডের ছেদ কম্পাঙ্ক c/(2a) = 6 GHz।"
},
{
"id": "EM251",
"topic": "em",
"diff": 3,
"q": "A hollow waveguide is driven at twice the cutoff angular frequency of the mode in use, ω = 2ω_c. The group velocity of the signal is",
"opts": [
"c/4",
"(√3/2)c",
"c/2",
"c",
"2c/√3"
],
"ans": 1,
"solve": "The dispersion relation is ω² = ω_c² + c²k². So v_g = dω/dk = c²k/ω = c√(1 − ω_c²/ω²) = c√(3/4) = (√3/2)c. The phase velocity is 2c/√3, and v_p v_g = c².",
"expl": "In a waveguide v_g = c√(1 − (ω_c/ω)²) &lt; c and v_p &gt; c.",
"bn": "ω = 2ω_c হলে তরঙ্গপথে গ্রুপ বেগ (√3/2)c।"
},
{
"id": "EM252",
"topic": "em",
"diff": 3,
"q": "Which statement about a hollow metal pipe waveguide (one conductor, no inner conductor) is correct?",
"opts": [
"Its cutoff frequency rises as the pipe is made wider.",
"Its lowest mode has no cutoff if the pipe is circular.",
"It cannot carry a TEM mode, so it passes nothing below some cutoff frequency.",
"It carries a TEM mode at all frequencies.",
"Its group velocity exceeds c above cutoff."
],
"ans": 2,
"solve": "A TEM mode would need a transverse E that is curl-free and divergence-free in the cross section, with the wall as one equipotential. Then E = 0. So a hollow pipe has only TE and TM modes, each with a cutoff. A coaxial line can carry TEM at any frequency.",
"expl": "TEM needs at least two separate conductors.",
"bn": "ফাঁপা ধাতব নলে TEM মোড থাকতে পারে না, তাই প্রতিটি মোডের ছেদ কম্পাঙ্ক আছে।"
},
{
"id": "EM253",
"topic": "em",
"diff": 3,
"q": "A rectangular waveguide has width a and height b = a/2. It is driven at f = 1.5 × c/(2a). How many modes can propagate?",
"opts": [
"0",
"1",
"2",
"3",
"4"
],
"ans": 1,
"solve": "Cutoffs are f_mn = (c/2)√((m/a)² + (n/b)²). TE₁₀ has c/(2a), below f. TE₂₀ and TE₀₁ both have c/a = 2 × c/(2a), above f. So only TE₁₀ propagates.",
"expl": "List the cutoffs in order and count those below the driving frequency.",
"bn": "এই কম্পাঙ্কে শুধু TE₁₀ মোড চলতে পারে, কারণ পরের মোডগুলোর ছেদ কম্পাঙ্ক বেশি।"
},
{
"id": "EM254",
"topic": "em",
"diff": 1,
"q": "Far from an oscillating electric dipole (in the radiation zone), the amplitude of the electric field falls with distance r as",
"opts": [
"1/r",
"1/r²",
"e^(−r)",
"1/√r",
"1/r³"
],
"ans": 0,
"solve": "The radiation fields go as 1/r, so the intensity goes as 1/r² and the power through a large sphere is constant. The 1/r³ static dipole field dominates only near the dipole.",
"expl": "Radiation fields carry energy to infinity, so they must fall as 1/r.",
"bn": "বিকিরণ অঞ্চলে দোলায়মান দ্বিমেরুর তড়িৎক্ষেত্র 1/r হারে কমে।"
},
{
"id": "EM255",
"topic": "em",
"diff": 2,
"q": "An oscillating electric dipole points along z. At a fixed large distance, the radiated intensity at 30° from the z-axis, as a fraction of the maximum intensity, is",
"opts": [
"0",
"1/4",
"1/2",
"3/4",
"1"
],
"ans": 1,
"solve": "The intensity goes as sin²θ. At θ = 30°, sin²θ = 1/4. The maximum is at θ = 90°.",
"expl": "Dipole radiation has a sin²θ pattern, zero along the axis.",
"bn": "দ্বিমেরু বিকিরণের তীব্রতা sin²θ এর সমানুপাতিক, তাই 30° তে সর্বোচ্চের 1/4।"
},
{
"id": "EM256",
"topic": "em",
"diff": 3,
"q": "In a classical model, an electron orbits a nucleus in a circle of radius r under the Coulomb force. The power it radiates is proportional to",
"opts": [
"r⁻³",
"r⁻²",
"r⁻⁴",
"r⁻⁶",
"r⁻¹"
],
"ans": 2,
"solve": "The Larmor power is P ∝ a². The Coulomb acceleration is a ∝ 1/r², so P ∝ r⁻⁴. The radiation would make a classical atom collapse quickly.",
"expl": "Combine Larmor's P ∝ a² with the inverse-square force.",
"bn": "বৃত্তাকার কক্ষপথের ইলেকট্রনের বিকিরিত ক্ষমতা r⁻⁴ এর সমানুপাতিক।"
},
{
"id": "EM257",
"topic": "em",
"diff": 1,
"q": "A half-wave dipole antenna is designed for 100 MHz. Its length is about",
"opts": [
"0.75 m",
"1.5 m",
"3 m",
"6 m",
"30 m"
],
"ans": 1,
"solve": "λ = c/f = 3 m. A half-wave dipole is λ/2 = 1.5 m long.",
"expl": "λ in meters is 300 divided by f in MHz.",
"bn": "100 MHz এর জন্য অর্ধতরঙ্গ ডাইপোল অ্যান্টেনার দৈর্ঘ্য 1.5 m।"
},
{
"id": "EM258",
"topic": "em",
"diff": 3,
"q": "A short dipole antenna (length much less than λ) is fed with a current of fixed amplitude. If the frequency is doubled, its radiation resistance is multiplied by",
"opts": [
"1/4",
"1/2",
"2",
"4",
"16"
],
"ans": 3,
"solve": "The radiated power of a short dipole is P = (1/2)R_rad I₀² with R_rad ∝ (ℓ/λ)². Doubling f halves λ, so R_rad grows by 4. (At fixed dipole moment amplitude the power would grow by 16, since p₀ = I₀ℓ/ω.)",
"expl": "At fixed current, P ∝ ω². At fixed dipole moment, P ∝ ω⁴.",
"bn": "নির্দিষ্ট প্রবাহে কম্পাঙ্ক দ্বিগুণ করলে ছোট ডাইপোলের বিকিরণ রোধ 4 গুণ হয়।"
},
{
"id": "EM259",
"topic": "em",
"diff": 3,
"q": "In frame S there is a uniform electric field E along y and no magnetic field. In frame S′, moving with speed v along x relative to S, the magnetic field has magnitude",
"opts": [
"vE/c",
"vE/c²",
"γE/c",
"zero",
"γvE/c²"
],
"ans": 4,
"solve": "The transformation B′ = γ(B − v × E/c²) gives B′ = −γ v × E/c². With v ⊥ E, |B′| = γvE/c², along z.",
"expl": "Fields mix under boosts. A pure E field in one frame has a B part in a moving frame.",
"bn": "চলমান কাঠামোতে বিশুদ্ধ তড়িৎক্ষেত্রের সাথে চৌম্বক ক্ষেত্র γvE/c² দেখা দেয়।"
},
{
"id": "EM260",
"topic": "em",
"diff": 3,
"q": "In one inertial frame, the fields E and B are perpendicular and |E| &lt; c|B|. Which statement is correct?",
"opts": [
"There is a frame in which E = 0.",
"The angle between E and B differs in other frames.",
"There is a frame in which E and B are parallel and both nonzero.",
"There is a frame in which B = 0.",
"In every frame, |E| = c|B|."
],
"ans": 0,
"solve": "E·B = 0 and E² − c²B² are Lorentz invariant. Here E·B = 0 and E² − c²B² &lt; 0. A frame moving at v = E × B/B² has E′ = 0 and keeps a pure magnetic field.",
"expl": "Use the invariants E·B and E² − c²B².",
"bn": "E ⊥ B এবং |E| &lt; c|B| হলে এমন কাঠামো আছে যেখানে E = 0।"
},
{
"id": "EM261",
"topic": "em",
"diff": 2,
"q": "If magnetic monopoles existed with charge density ρ_m and current density J_m, which two of Maxwell's equations would gain new source terms?",
"opts": [
"Gauss's law and the Ampère-Maxwell law",
"Gauss's law and Faraday's law",
"Gauss's law for magnetism and Faraday's law",
"All four equations",
"Gauss's law for magnetism and the Ampère-Maxwell law"
],
"ans": 2,
"solve": "Monopoles would source B, so ∇·B = μ₀ρ_m. Magnetic charge conservation then needs a current term in the curl of E, ∇ × E = −μ₀J_m − ∂B/∂t.",
"expl": "The equations become symmetric between electric and magnetic charge.",
"bn": "চৌম্বক একমেরু থাকলে চৌম্বক গাউসের সূত্র ও ফ্যারাডের সূত্রে নতুন উৎস পদ যুক্ত হতো।"
},
{
"id": "EM262",
"topic": "em",
"diff": 2,
"q": "A charged particle moves in a circle in a uniform magnetic field with a speed close to c. Compared with its nonrelativistic cyclotron frequency qB/m, its angular frequency is",
"opts": [
"larger by a factor of γ²",
"smaller by a factor of γ²",
"smaller by a factor of γ",
"larger by a factor of γ",
"the same"
],
"ans": 2,
"solve": "The relativistic equation of motion is d(γmv)/dt = qv × B with γ constant, so ω = qB/(γm). The frequency drops as the energy grows, which limits the classical cyclotron.",
"expl": "Use the relativistic momentum γmv in r = p/(qB).",
"bn": "আপেক্ষিক বেগে সাইক্লোট্রন কম্পাঙ্ক γ গুণ কমে যায়, ω = qB/(γm)।"
},
{
"id": "EM263",
"topic": "em",
"diff": 1,
"q": "The ratio of the electric field amplitude to the magnetic H-field amplitude (E₀/H₀) of a plane wave in vacuum is about",
"opts": [
"8.85 × 10⁻¹² Ω",
"1 Ω",
"120 Ω",
"377 Ω",
"3 × 10⁸ Ω"
],
"ans": 3,
"solve": "H = B/μ₀ and B = E/c, so E/H = μ₀c = √(μ₀/ε₀) ≈ 377 Ω, the impedance of free space.",
"expl": "Z₀ = √(μ₀/ε₀) = μ₀c ≈ 120π Ω.",
"bn": "শূন্যস্থানে সমতল তরঙ্গের E₀/H₀ = √(μ₀/ε₀) ≈ 377 Ω।"
},
{
"id": "QM01",
"topic": "qm",
"diff": 1,
"q": "The kinetic energy of a nonrelativistic electron is increased by a factor of 4. Its de Broglie wavelength",
"opts": [
"is unchanged",
"decreases by a factor of 2",
"increases by a factor of 4",
"increases by a factor of 2",
"decreases by a factor of 4"
],
"ans": 1,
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
"doubles",
"is reduced to one-fourth",
"is halved",
"is unchanged",
"quadruples"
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
"ħω/n²",
"nħω",
"(n + 1)ħω"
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
"ΔxΔp = 0",
"Δx + Δp ≥ ħ",
"ΔxΔp ≤ ħ/2",
"ΔxΔp ≥ 2ħ",
"ΔxΔp ≥ ħ/2"
],
"ans": 4,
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
"0",
"iħ",
"ħ²",
"ħ",
"−iħ"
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
"undefined",
"positive",
"0",
"negative"
],
"ans": 3,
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
"1/a",
"√(2/a)",
"2/a",
"1/√(2a)",
"1/√a"
],
"ans": 4,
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
"2/3",
"1/2",
"1/3",
"1",
"√(2/3)"
],
"ans": 0,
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
"√(E₁E₂)",
"E₂",
"(E₁ + E₂)/2",
"(E₁ + 2E₂)/3"
],
"ans": 4,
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
"they commute with each other",
"they conserve energy",
"their eigenvalues are real",
"their eigenvectors are complex",
"they are always diagonal"
],
"ans": 2,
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
"⟨x⟩",
"The probability of measuring the energy E",
"The probability density |ψ|²",
"⟨H⟩",
"The overall phase of ψ"
],
"ans": 4,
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
"(E₂ − E₁)/ħ",
"(E₁ + E₂)/ħ",
"E₂/ħ",
"(E₂ − E₁)/(2ħ)",
"E₁/ħ"
],
"ans": 0,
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
"Decreasing the barrier width",
"Decreasing the barrier height",
"Using a lighter particle",
"Increasing the particle's energy toward V₀",
"Increasing the particle's mass"
],
"ans": 4,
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
"ħL_z",
"0",
"iħL_z",
"iħL²",
"−iħL_z"
],
"ans": 2,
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
"±ħ/2",
"±i",
"±1",
"0 and 1",
"1 and −i"
],
"ans": 2,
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
"two triplets",
"one quartet",
"two doublets",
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
"½ only",
"3/2 only",
"1 only",
"0, 1, 2",
"½ and 3/2"
],
"ans": 4,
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
"(n + 1)|n + 1⟩",
"√n |n + 1⟩",
"|n + 1⟩",
"√(n + 1) |n + 1⟩",
"√n |n − 1⟩"
],
"ans": 3,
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
"ħω/(2m)",
"ħ/(mω)",
"ħ/(2mω)",
"mω/(2ħ)",
"2ħ/(mω)"
],
"ans": 2,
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
"Exactly one",
"None",
"It depends on α",
"Exactly two",
"Infinitely many"
],
"ans": 0,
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
"2",
"√2",
"1",
"4",
"½"
],
"ans": 0,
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
"the particle's energy changes",
"it is always reflected",
"it is always transmitted",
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
"0",
"n²V₀",
"V₀",
"2V₀",
"V₀/2"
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
"0",
"λ²",
"λ",
"λħ/(mω)",
"−λ²/(2mω²)"
],
"ans": 0,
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
"a lower bound on the ground-state energy",
"an upper bound on the ground-state energy",
"the exact ground-state energy",
"the energy spacing",
"the first excited-state energy"
],
"ans": 1,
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
"symmetric under exchange",
"antisymmetric under exchange",
"real",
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
"imaginary",
"infinite",
"ħk",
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
"complex",
"neither even nor odd",
"zero at x = 0",
"even",
"odd"
],
"ans": 3,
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
"0",
"−dV(⟨x⟩)/dx always",
"⟨p⟩/m",
"⟨H⟩",
"−⟨dV/dx⟩"
],
"ans": 4,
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
"parallel",
"orthogonal",
"always degenerate",
"not normalizable",
"identical up to a phase"
],
"ans": 1,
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
"x d/dx",
"−iħ d/dx",
"ħ d/dx",
"−ħ² d²/dx²",
"iħ x"
],
"ans": 1,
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
"|A|²ħ/m",
"A ħk/m",
"|A|²ħk/m",
"0",
"|A|²k"
],
"ans": 2,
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
"2 beams",
"a continuous band",
"1 beam",
"4 beams",
"3 beams"
],
"ans": 0,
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
"anticommute",
"are both Hermitian",
"are both diagonal in position space",
"commute",
"have the same eigenvalues"
],
"ans": 3,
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
"3a₀/2",
"a₀",
"a₀/2",
"0",
"2a₀"
],
"ans": 1,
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
"a₀",
"3a₀/2",
"3a₀",
"2a₀",
"a₀/2"
],
"ans": 1,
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
"Hamiltonian",
"Parity",
"Position",
"Momentum",
"Angular momentum"
],
"ans": 0,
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
"the Pauli principle",
"relativity",
"the uncertainty principle",
"spin",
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
"γB/2",
"γB",
"B/γ",
"2γB",
"γ/B"
],
"ans": 1,
"solve": "H = −γBS_z. The two energies differ by γBħ, so ⟨S_x⟩ oscillates at ω = γB (Larmor frequency).",
"expl": "Larmor precession: ω = γB, as in classical mechanics.",
"bn": "চৌম্বক ক্ষেত্রে স্পিন-½ কণার ⟨S_x⟩ লারমোর কম্পাঙ্ক ω = γB তে ঘোরে।"
},
{
"id": "QM53",
"topic": "qm",
"diff": 2,
"q": "The wave function ψ(x) = A x(a − x) for 0 ≤ x ≤ a (and zero elsewhere) is normalized when A equals",
"opts": [
"√(30/a⁵)",
"√(12/a⁵)",
"√(2/a)",
"30/a⁵",
"√(30/a³)"
],
"ans": 0,
"solve": "∫₀ᵃ x²(a − x)² dx = a⁵(1/3 − 1/2 + 1/5) = a⁵/30. So A²a⁵/30 = 1 and A = √(30/a⁵).",
"expl": "Check units. In one dimension |ψ|² has units of 1/length, so A must have units of length^(−5/2).",
"bn": "ψ = Ax(a − x) তরঙ্গফাংশনকে নরমালাইজ করলে A = √(30/a⁵)।"
},
{
"id": "QM54",
"topic": "qm",
"diff": 3,
"q": "The trial function ψ = √(30/a⁵) x(a − x) is used for a particle of mass m in an infinite square well from x = 0 to x = a. The expectation value of the energy is",
"opts": [
"10ħ²/(ma²)",
"5ħ²/(ma²)",
"3ħ²/(ma²)",
"π²ħ²/(2ma²)",
"6ħ²/(ma²)"
],
"ans": 1,
"solve": "ψ″ = −2A. ⟨H⟩ = −(ħ²/2m)∫ψψ″ dx = (ħ²/m)A²∫₀ᵃ x(a − x) dx = (ħ²/m)(30/a⁵)(a³/6) = 5ħ²/(ma²). This is about 1.3% above the exact value π²ħ²/(2ma²) ≈ 4.93ħ²/(ma²), as the variational principle requires.",
"expl": "A trial function always gives an energy at or above the true ground-state energy.",
"bn": "x(a − x) ট্রায়াল ফাংশনে শক্তির প্রত্যাশিত মান 5ħ²/(ma²), যা সঠিক ভূমি শক্তির চেয়ে সামান্য বেশি।"
},
{
"id": "QM55",
"topic": "qm",
"diff": 3,
"q": "A particle is in the ground state of an infinite square well from x = 0 to x = a. The probability of finding it between x = 0 and x = a/4 is about",
"opts": [
"0.09",
"0.18",
"0.25",
"0.41",
"0.50"
],
"ans": 0,
"solve": "P = (2/a)∫₀^(a/4) sin²(πx/a) dx = (2/a)[x/2 − (a/(4π)) sin(2πx/a)] from 0 to a/4 = 1/4 − 1/(2π) ≈ 0.25 − 0.16 = 0.09. It is well below 1/4 because the wave function is small near the wall.",
"expl": "Use sin² = (1 − cos 2θ)/2 for well integrals.",
"bn": "অসীম কূপের ভূমি অবস্থায় 0 থেকে a/4 অঞ্চলে কণাটি পাওয়ার সম্ভাবনা প্রায় 0.09।"
},
{
"id": "QM56",
"topic": "qm",
"diff": 3,
"q": "A particle is in the ground state of an infinite square well with walls at x = 0 and x = a. The right wall is suddenly moved to x = 2a. The probability that an energy measurement then finds the particle in the ground state of the new well is",
"opts": [
"32/(9π²)",
"1/2",
"64/(9π²)",
"8/9",
"1"
],
"ans": 0,
"solve": "The wave function does not change during a sudden change. The overlap is c₁ = ∫₀ᵃ √(2/a) sin(πx/a) · √(1/a) sin(πx/(2a)) dx = (√2/π)∫₀^π sin u sin(u/2) du = (√2/π)(4/3) = 4√2/(3π). The probability is |c₁|² = 32/(9π²) ≈ 0.36.",
"expl": "In the sudden approximation, keep the old ψ and expand it in the new eigenstates.",
"bn": "দেয়াল হঠাৎ 2a তে সরালে নতুন কূপের ভূমি অবস্থায় পাওয়ার সম্ভাবনা 32/(9π²) ≈ 0.36।"
},
{
"id": "QM57",
"topic": "qm",
"diff": 3,
"q": "A one-dimensional finite square well has width a and depth V₀, with z₀ = (a/2)√(2mV₀)/ħ = 7. How many bound states does it have?",
"opts": [
"1",
"2",
"3",
"4",
"5"
],
"ans": 4,
"solve": "The number of bound states is the integer part of 2z₀/π, plus one. Here 2z₀/π = 14/π ≈ 4.46, so there are 5 bound states, 3 even and 2 odd.",
"expl": "A one-dimensional attractive well always has at least one bound state. A new state appears each time z₀ passes a multiple of π/2.",
"bn": "z₀ = 7 হলে সসীম কূপে বদ্ধ অবস্থার সংখ্যা 14/π এর পূর্ণসংখ্যা অংশ যোগ ১, অর্থাৎ 5।"
},
{
"id": "QM58",
"topic": "qm",
"diff": 2,
"q": "Compare a finite square well of depth V₀ with an infinite square well of the same width. The ground-state energy, measured from the bottom of the well, is",
"opts": [
"the same in both, because the width is the same",
"lower in the finite well only if V₀ is very small",
"lower in the finite well, because the wave function leaks into the walls",
"zero in the finite well",
"higher in the finite well, because its walls are lower"
],
"ans": 2,
"solve": "In the finite well ψ continues past the walls as a decaying exponential. The effective width is larger and the curvature (kinetic energy) smaller, so the energy is lower than π²ħ²/(2ma²).",
"expl": "More room for the wave function means lower kinetic energy.",
"bn": "সসীম কূপে তরঙ্গফাংশন দেয়ালের ভেতরে ছড়িয়ে যায়, তাই ভূমি শক্তি অসীম কূপের চেয়ে কম।"
},
{
"id": "QM59",
"topic": "qm",
"diff": 2,
"q": "A particle is in a cubical infinite well, with energies E = E₀(n_x² + n_y² + n_z²). The energy level E = 27E₀ has degeneracy",
"opts": [
"1",
"2",
"3",
"4",
"9"
],
"ans": 3,
"solve": "27 = 9 + 9 + 9 = 25 + 1 + 1, and no other sum of three positive squares works. (3, 3, 3) gives one state and (5, 1, 1) gives three permutations, for a degeneracy of 4.",
"expl": "Look for accidental degeneracy, different sets of quantum numbers with the same sum of squares.",
"bn": "ঘনক কূপে 27E₀ স্তর (3, 3, 3) ও (5, 1, 1) এর বিন্যাস থেকে আসে, তাই অবক্ষয় 4।"
},
{
"id": "QM60",
"topic": "qm",
"diff": 2,
"q": "An electron is in a one-dimensional infinite well of width 0.1 nm. Its ground-state energy is about (hc ≈ 1240 eV·nm, m_ec² ≈ 511 keV)",
"opts": [
"0.38 eV",
"3.8 eV",
"19 eV",
"38 eV",
"380 eV"
],
"ans": 3,
"solve": "E₁ = h²/(8ma²) = (hc)²/(8mc²a²) = (1240 eV·nm)²/(8 × 5.11 × 10⁵ eV × 0.01 nm²) ≈ 1.54 × 10⁶/4.1 × 10⁴ ≈ 38 eV.",
"expl": "Write energies with hc and mc² to avoid SI units. The trap 3.8 eV comes from using ħ²/(2ma²) without the π².",
"bn": "0.1 nm চওড়া অসীম কূপে ইলেকট্রনের ভূমি শক্তি h²/(8ma²) ≈ 38 eV।"
},
{
"id": "QM61",
"topic": "qm",
"diff": 2,
"q": "For a wide rectangular barrier (κa ≫ 1) the transmission probability is about 10⁻⁴. If the barrier width is doubled, with the same height and particle energy, the transmission probability becomes about",
"opts": [
"10⁻⁸",
"10⁻⁶",
"2.5 × 10⁻⁵",
"5 × 10⁻⁵",
"2 × 10⁻⁴"
],
"ans": 0,
"solve": "For a wide barrier T ≈ e^(−2κa) up to a prefactor of order one. Doubling a squares the exponential, so T goes from 10⁻⁴ to about (10⁻⁴)² = 10⁻⁸.",
"expl": "Tunneling depends exponentially on width, not linearly.",
"bn": "চওড়া বাধায় T ≈ e^(−2κa), তাই প্রস্থ দ্বিগুণ হলে T প্রায় বর্গ হয়, 10⁻⁴ থেকে 10⁻⁸।"
},
{
"id": "QM62",
"topic": "qm",
"diff": 3,
"q": "A particle with energy E meets a potential step of height V₀ = 8E/9 (so E &gt; V₀). The probability of transmission is",
"opts": [
"1/4",
"1/3",
"1/2",
"2/3",
"3/4"
],
"ans": 4,
"solve": "k₂/k₁ = √((E − V₀)/E) = 1/3. R = ((k₁ − k₂)/(k₁ + k₂))² = ((1 − 1/3)/(1 + 1/3))² = (1/2)² = 1/4. T = 1 − R = 3/4.",
"expl": "T is not |t|². It includes the speed ratio, T = (k₂/k₁)|t|². Finding R first avoids that trap.",
"bn": "V₀ = 8E/9 উচ্চতার ধাপে প্রতিফলন 1/4, তাই সঞ্চালন সম্ভাবনা 3/4।"
},
{
"id": "QM63",
"topic": "qm",
"diff": 2,
"q": "A particle of mass m is bound by the attractive delta potential V(x) = −αδ(x). The energy of the bound state is",
"opts": [
"−mα²/ħ²",
"−mα²/(2ħ²)",
"−mα/(2ħ²)",
"−α²/(2mħ²)",
"−2mα²/ħ²"
],
"ans": 1,
"solve": "ψ = √κ e^(−κ|x|). Integrating the Schrödinger equation across x = 0 gives a jump in ψ′ of −(2mα/ħ²)ψ(0), so −2κ = −2mα/ħ² and κ = mα/ħ². Then E = −ħ²κ²/(2m) = −mα²/(2ħ²).",
"expl": "A delta function makes ψ′ jump while ψ stays continuous.",
"bn": "আকর্ষী ডেল্টা বিভবের একমাত্র বদ্ধ অবস্থার শক্তি −mα²/(2ħ²)।"
},
{
"id": "QM64",
"topic": "qm",
"diff": 3,
"q": "A particle with energy E &gt; 0 passes over a finite square well of depth V₀ and width a. The transmission probability is exactly 1 when",
"opts": [
"ka = π/2, where k is the wave number outside the well",
"E = V₀",
"k′a = (n + ½)π",
"the wave number inside the well, k′ = √(2m(E + V₀))/ħ, satisfies k′a = nπ",
"never, because some reflection always occurs"
],
"ans": 3,
"solve": "Waves reflected from the two edges cancel when the well holds a whole number of half wavelengths, k′a = nπ. This transmission resonance explains the Ramsauer-Townsend effect for slow electrons on noble-gas atoms.",
"expl": "Same physics as a thin film with zero reflection.",
"bn": "সসীম কূপের উপর দিয়ে যাওয়ার সময় k′a = nπ হলে প্রতিফলন শূন্য, সঞ্চালন 1 (রামসাওয়ার-টাউনসেন্ড প্রভাব)।"
},
{
"id": "QM65",
"topic": "qm",
"diff": 2,
"q": "The commutator [x, p²] equals",
"opts": [
"0",
"2iħx",
"2iħp",
"−2iħp",
"iħp"
],
"ans": 2,
"solve": "[x, p²] = p[x, p] + [x, p]p = 2iħp.",
"expl": "Use [A, BC] = B[A, C] + [A, B]C.",
"bn": "কমিউটেটর [x, p²] = 2iħp।"
},
{
"id": "QM66",
"topic": "qm",
"diff": 3,
"q": "The commutator [L_z, x], with L_z = xp_y − yp_x, equals",
"opts": [
"iħy",
"−iħx",
"−iħy",
"iħx",
"0"
],
"ans": 0,
"solve": "[xp_y − yp_x, x] = x[p_y, x] − y[p_x, x] = 0 − y(−iħ) = iħy.",
"expl": "In general [L_i, r_j] = iħ ε_ijk r_k. A rotation about z turns x into y.",
"bn": "[L_z, x] = iħy, কারণ z-অক্ষের চারদিকে ঘূর্ণন x কে y এর দিকে নেয়।"
},
{
"id": "QM67",
"topic": "qm",
"diff": 2,
"q": "Which of the following operators is NOT Hermitian? (x and p are the position and momentum operators)",
"opts": [
"−iħ d/dx",
"x²",
"p²/(2m) + x",
"(xp + px)/2",
"xp"
],
"ans": 4,
"solve": "(xp)† = p†x† = px = xp − iħ, which is not xp. The symmetric combination (xp + px)/2 is Hermitian. A product of two Hermitian operators is Hermitian only if they commute.",
"expl": "Take the adjoint, reverse the order and conjugate the numbers.",
"bn": "xp হার্মিশিয়ান নয়, কারণ (xp)† = px ≠ xp, কিন্তু (xp + px)/2 হার্মিশিয়ান।"
},
{
"id": "QM68",
"topic": "qm",
"diff": 1,
"q": "For which one-dimensional wave function is the product ΔxΔp exactly ħ/2?",
"opts": [
"The ground state of an infinite square well",
"The first excited state of a harmonic oscillator",
"A Gaussian, ψ ∝ e^(−x²/(4σ²))",
"A plane wave e^(ikx)",
"ψ ∝ e^(−|x|/a)"
],
"ans": 2,
"solve": "Only Gaussians reach the minimum uncertainty. The infinite-well ground state has ΔxΔp ≈ 0.57ħ, e^(−|x|/a) gives ħ/√2, the oscillator first excited state gives 3ħ/2, and a plane wave has infinite Δx.",
"expl": "The harmonic oscillator ground state is a Gaussian, so it is a minimum-uncertainty state.",
"bn": "কেবল গাউসীয় তরঙ্গফাংশনে ΔxΔp = ħ/2, অর্থাৎ ন্যূনতম অনিশ্চয়তা।"
},
{
"id": "QM69",
"topic": "qm",
"diff": 1,
"q": "A spin-½ particle is in the normalized state χ = (1/√5)(1, 2)ᵀ in the S_z basis (upper component = spin up). The probability that a measurement of S_z gives −ħ/2 is",
"opts": [
"1/5",
"2/5",
"1/2",
"3/5",
"4/5"
],
"ans": 4,
"solve": "P(spin down) = |2/√5|² = 4/5.",
"expl": "Probability = |amplitude|², with the state normalized first.",
"bn": "χ = (1, 2)/√5 অবস্থায় S_z = −ħ/2 পাওয়ার সম্ভাবনা 4/5।"
},
{
"id": "QM70",
"topic": "qm",
"diff": 3,
"q": "A spin-½ particle is in the state χ = (1/√5)(1, 2)ᵀ in the S_z basis. The expectation value ⟨S_x⟩ is",
"opts": [
"0",
"ħ/2",
"4ħ/5",
"2ħ/5",
"ħ/5"
],
"ans": 3,
"solve": "S_x = (ħ/2)σ_x, and σ_x swaps the components, σ_xχ = (1/√5)(2, 1)ᵀ. ⟨σ_x⟩ = (1 × 2 + 2 × 1)/5 = 4/5, so ⟨S_x⟩ = (ħ/2)(4/5) = 2ħ/5.",
"expl": "For χ = (a, b)ᵀ, ⟨σ_x⟩ = 2 Re(a*b).",
"bn": "χ = (1, 2)/√5 অবস্থায় ⟨S_x⟩ = (ħ/2)(4/5) = 2ħ/5।"
},
{
"id": "QM71",
"topic": "qm",
"diff": 2,
"q": "An electron is in the spin-up state along z. Its spin is then measured along an axis in the xz-plane at 120° from the z-axis. The probability of the result +ħ/2 is",
"opts": [
"1/8",
"1/4",
"1/2",
"2/3",
"3/4"
],
"ans": 1,
"solve": "The up state along an axis at angle θ is cos(θ/2)|↑⟩ + e^(iφ) sin(θ/2)|↓⟩. The probability is cos²(θ/2) = cos²60° = 1/4.",
"expl": "Spin-½ uses half angles. At 90° the probability is 1/2 and at 180° it is 0.",
"bn": "z বরাবর spin-up ইলেকট্রনকে 120° কোণের অক্ষে মাপলে +ħ/2 পাওয়ার সম্ভাবনা cos²60° = 1/4।"
},
{
"id": "QM72",
"topic": "qm",
"diff": 2,
"q": "Two spin-1 particles are combined. The possible values of the total spin quantum number S are",
"opts": [
"0 and 1 only",
"0 and 2 only",
"1 and 2 only",
"2 only",
"0, 1 and 2"
],
"ans": 4,
"solve": "S runs from |s₁ − s₂| to s₁ + s₂ in integer steps, so S = 0, 1, 2. Check the count, 1 + 3 + 5 = 9 = 3 × 3 states.",
"expl": "Always check that the number of states matches before and after combining.",
"bn": "দুটি spin-1 কণা যুক্ত করলে মোট স্পিন S = 0, 1, 2 (মোট 9টি অবস্থা)।"
},
{
"id": "QM73",
"topic": "qm",
"diff": 3,
"q": "Two spin-½ particles are in the singlet state. The expectation value of S₁·S₂ is",
"opts": [
"0",
"ħ²/4",
"3ħ²/4",
"−ħ²/4",
"−3ħ²/4"
],
"ans": 4,
"solve": "S₁·S₂ = ½(S² − S₁² − S₂²) = ½[S(S + 1) − 3/4 − 3/4]ħ². For S = 0 this is −3ħ²/4. For the triplet, S = 1, it is +ħ²/4.",
"expl": "Write S₁·S₂ through total S², a trick used again in spin-orbit coupling.",
"bn": "সিঙ্গলেট অবস্থায় ⟨S₁·S₂⟩ = −3ħ²/4, আর ট্রিপলেট অবস্থায় +ħ²/4।"
},
{
"id": "QM74",
"topic": "qm",
"diff": 3,
"q": "A particle on a ring has the wave function ψ(φ) = A cos²φ. A measurement of L_z gives +2ħ with probability",
"opts": [
"1/6",
"1/4",
"1/3",
"1/2",
"2/3"
],
"ans": 0,
"solve": "cos²φ = ½ + ¼e^(2iφ) + ¼e^(−2iφ). The amplitudes for m = 0, +2 and −2 are in the ratio 2 to 1 to 1, so the probabilities are in the ratio 4 to 1 to 1. P(L_z = +2ħ) = 1/6.",
"expl": "Expand in e^(imφ), the eigenfunctions of L_z = −iħ ∂/∂φ.",
"bn": "ψ ∝ cos²φ কে e^(imφ) তে ভাঙলে L_z = +2ħ পাওয়ার সম্ভাবনা 1/6।"
},
{
"id": "QM75",
"topic": "qm",
"diff": 2,
"q": "For orbital angular momentum, the raising operator L₊ acting on |ℓ = 1, m = 0⟩ gives",
"opts": [
"√2 ħ|1, 1⟩",
"2ħ|1, 1⟩",
"ħ|1, 1⟩",
"√2 ħ|1, −1⟩",
"0"
],
"ans": 0,
"solve": "L₊|ℓ, m⟩ = ħ√(ℓ(ℓ + 1) − m(m + 1)) |ℓ, m + 1⟩ = ħ√(2 − 0)|1, 1⟩ = √2 ħ|1, 1⟩.",
"expl": "The ladder coefficient vanishes at the top, m = ℓ.",
"bn": "উত্থাপক অপারেটর L₊ প্রয়োগে L₊|1, 0⟩ = √2 ħ|1, 1⟩ পাওয়া যায়।"
},
{
"id": "QM76",
"topic": "qm",
"diff": 2,
"q": "In the state |ℓ = 2, m = 2⟩, the semiclassical angle θ between the angular momentum vector and the z-axis satisfies cos θ =",
"opts": [
"1/√6",
"1/2",
"2/3",
"2/√6",
"1"
],
"ans": 3,
"solve": "|L| = √(ℓ(ℓ + 1)) ħ = √6 ħ and L_z = mħ = 2ħ. cos θ = 2/√6 ≈ 0.82, so θ ≈ 35°. L can never point exactly along z.",
"expl": "|L| uses √(ℓ(ℓ + 1)), not ℓ.",
"bn": "|2, 2⟩ অবস্থায় cos θ = m/√(ℓ(ℓ + 1)) = 2/√6, তাই L কখনো ঠিক z বরাবর থাকে না।"
},
{
"id": "QM77",
"topic": "qm",
"diff": 3,
"q": "A particle is in the simultaneous eigenstate |ℓ = 2, m = 1⟩ of L² and L_z. The expectation value ⟨L_x²⟩ is",
"opts": [
"5ħ²",
"3ħ²",
"ħ²/2",
"0",
"5ħ²/2"
],
"ans": 4,
"solve": "By symmetry ⟨L_x²⟩ = ⟨L_y²⟩ = ½(⟨L²⟩ − ⟨L_z²⟩) = ½(6 − 1)ħ² = 5ħ²/2.",
"expl": "⟨L_x⟩ = 0 in an L_z eigenstate, but ⟨L_x²⟩ is not zero.",
"bn": "|2, 1⟩ অবস্থায় ⟨L_x²⟩ = ½(ℓ(ℓ + 1) − m²)ħ² = 5ħ²/2।"
},
{
"id": "QM78",
"topic": "qm",
"diff": 2,
"q": "How many radial nodes (not counting r = 0 or r → ∞) does the hydrogen wave function with n = 5 and ℓ = 2 have?",
"opts": [
"2",
"3",
"4",
"5",
"6"
],
"ans": 0,
"solve": "Radial nodes = n − ℓ − 1 = 5 − 2 − 1 = 2. The angular part adds ℓ = 2 nodal surfaces, for n − 1 = 4 in total.",
"expl": "Total nodes n − 1 = radial (n − ℓ − 1) + angular (ℓ).",
"bn": "n = 5, ℓ = 2 অবস্থায় হাইড্রোজেনের অরীয় নোড সংখ্যা n − ℓ − 1 = 2।"
},
{
"id": "QM79",
"topic": "qm",
"diff": 2,
"q": "For a hydrogen atom in an n = 2 state, the expectation value of the kinetic energy is",
"opts": [
"−6.8 eV",
"−3.4 eV",
"0",
"+1.7 eV",
"+3.4 eV"
],
"ans": 4,
"solve": "For the Coulomb potential the virial theorem gives 2⟨T⟩ = −⟨V⟩. So ⟨T⟩ = −E₂ = +3.4 eV and ⟨V⟩ = 2E₂ = −6.8 eV.",
"expl": "For the Coulomb potential ⟨T⟩ = −E and ⟨V⟩ = 2E.",
"bn": "ভিরিয়াল উপপাদ্য অনুযায়ী হাইড্রোজেনের n = 2 অবস্থায় গতিশক্তির প্রত্যাশিত মান −E₂ = +3.4 eV।"
},
{
"id": "QM80",
"topic": "qm",
"diff": 2,
"q": "Positronium is a bound electron-positron pair. The energy of its n = 2 level is about",
"opts": [
"−13.6 eV",
"−6.8 eV",
"−3.4 eV",
"−1.7 eV",
"−0.85 eV"
],
"ans": 3,
"solve": "The reduced mass is m_e/2, so every hydrogen energy is halved, E_n = −6.8 eV/n². For n = 2 this is −1.7 eV.",
"expl": "Hydrogen-like energies scale with the reduced mass.",
"bn": "পজিট্রোনিয়ামে হ্রাসকৃত ভর m_e/2, তাই n = 2 স্তরের শক্তি −6.8/4 = −1.7 eV।"
},
{
"id": "QM81",
"topic": "qm",
"diff": 3,
"q": "For the hydrogen ground state ψ ∝ e^(−r/a₀), the probability that the electron is within r = a₀ of the nucleus is about (e⁻² ≈ 0.135)",
"opts": [
"0.32",
"0.50",
"0.63",
"0.68",
"0.86"
],
"ans": 0,
"solve": "P = (4/a₀³)∫₀^(a₀) r²e^(−2r/a₀) dr. With x = 2r/a₀ this is ½∫₀² x²e^(−x) dx = ½[2 − e⁻²(4 + 4 + 2)] = 1 − 5e⁻² ≈ 1 − 0.68 = 0.32.",
"expl": "Radial probability density is 4πr²|ψ|², not |ψ|² alone.",
"bn": "হাইড্রোজেনের ভূমি অবস্থায় a₀ এর ভেতরে ইলেকট্রন পাওয়ার সম্ভাবনা 1 − 5e⁻² ≈ 0.32।"
},
{
"id": "QM82",
"topic": "qm",
"diff": 2,
"q": "A perturbation H′ = V₀ for 0 &lt; x &lt; a/2 (and zero elsewhere) is added to an infinite square well from 0 to a. The first-order energy shift of the nth level is",
"opts": [
"V₀/(2n²)",
"V₀ for every n",
"V₀/2 for every n",
"V₀/4 for every n",
"V₀/2 for odd n and 0 for even n"
],
"ans": 2,
"solve": "E⁽¹⁾ = V₀∫₀^(a/2)|ψₙ|² dx. Every |ψₙ|² = (2/a) sin²(nπx/a) is symmetric about the center of the well, so half the probability lies in the left half and E⁽¹⁾ = V₀/2.",
"expl": "First-order shift = average of H′ in the unperturbed state.",
"bn": "অসীম কূপের বাম অর্ধেকে V₀ বিক্ষোভ দিলে প্রতিটি স্তরের প্রথম ক্রমের শক্তি পরিবর্তন V₀/2।"
},
{
"id": "QM83",
"topic": "qm",
"diff": 2,
"q": "A harmonic oscillator of mass m and frequency ω is perturbed by H′ = λx². The first-order shift of the ground-state energy is",
"opts": [
"λħω/2",
"0",
"λħ/(4mω)",
"λħ/(2mω)",
"λħ/(mω)"
],
"ans": 3,
"solve": "E⁽¹⁾ = λ⟨0|x²|0⟩ = λħ/(2mω). Check with the exact answer. The new frequency is ω√(1 + 2λ/(mω²)), and expanding ħω′/2 to first order in λ gives the same shift.",
"expl": "When an exact solution exists, use it to check perturbation theory.",
"bn": "λx² বিক্ষোভে দোলকের ভূমি শক্তির প্রথম ক্রমের পরিবর্তন λ⟨x²⟩ = λħ/(2mω)।"
},
{
"id": "QM84",
"topic": "qm",
"diff": 3,
"q": "A two-level system has a Hamiltonian whose matrix, in eV, has rows (0, 4) and (4, 6). Its lowest energy eigenvalue is",
"opts": [
"−2 eV",
"−1 eV",
"0",
"2 eV",
"3 eV"
],
"ans": 0,
"solve": "E = (0 + 6)/2 ± √(3² + 4²) = 3 ± 5 eV, so the eigenvalues are −2 eV and 8 eV. The coupling pushes the two levels apart.",
"expl": "For a 2×2 Hermitian matrix, E = mean ± √((half difference)² + |coupling|²).",
"bn": "দ্বিস্তর হ্যামিল্টোনিয়ানের আইগেনমান 3 ± 5 eV, তাই সর্বনিম্ন শক্তি −2 eV।"
},
{
"id": "QM85",
"topic": "qm",
"diff": 2,
"q": "In nondegenerate perturbation theory, the second-order correction to the ground-state energy is",
"opts": [
"never positive",
"always zero",
"equal to the square of the first-order correction",
"never negative",
"positive whenever the perturbation is positive"
],
"ans": 0,
"solve": "E₀⁽²⁾ = Σ over n ≠ 0 of |⟨n|H′|0⟩|²/(E₀ − Eₙ). Every numerator is zero or positive and every denominator is negative for the ground state, so E₀⁽²⁾ ≤ 0.",
"expl": "Second order always pushes the ground state down (level repulsion).",
"bn": "ভূমি অবস্থার দ্বিতীয় ক্রমের শক্তি সংশোধন কখনো ধনাত্মক হয় না, কারণ সব হর ঋণাত্মক।"
},
{
"id": "QM86",
"topic": "qm",
"diff": 3,
"q": "A harmonic oscillator of mass m and frequency ω starts in the state (|0⟩ + |1⟩)/√2 at t = 0. The expectation value ⟨x⟩(t) is",
"opts": [
"√(ħ/(mω)) cos ωt",
"√(ħ/(2mω)) cos ωt",
"√(ħ/(2mω)) cos 2ωt",
"0 at all times",
"√(ħ/(2mω)) cos(3ωt/2)"
],
"ans": 1,
"solve": "x = √(ħ/(2mω))(a + a†), so ⟨0|x|1⟩ = √(ħ/(2mω)). The relative phase of |1⟩ and |0⟩ is e^(−i(E₁ − E₀)t/ħ) = e^(−iωt). Then ⟨x⟩ = 2 × ½ × √(ħ/(2mω)) cos ωt = √(ħ/(2mω)) cos ωt.",
"expl": "Expectation values oscillate at the Bohr frequencies (Eₙ − Eₘ)/ħ.",
"bn": "(|0⟩ + |1⟩)/√2 অবস্থায় ⟨x⟩ = √(ħ/2mω) cos ωt, অর্থাৎ ধ্রুপদী কম্পাঙ্ক ω তে দোলে।"
},
{
"id": "QM87",
"topic": "qm",
"diff": 2,
"q": "For a harmonic oscillator in the energy eigenstate n = 2, the expectation value of the potential energy is",
"opts": [
"5ħω/2",
"3ħω/4",
"2ħω",
"ħω",
"5ħω/4"
],
"ans": 4,
"solve": "E₂ = (5/2)ħω. For a quadratic potential the virial theorem gives ⟨T⟩ = ⟨V⟩ = E/2 = 5ħω/4.",
"expl": "For V ∝ x², kinetic and potential energy share each eigenstate's energy equally on average.",
"bn": "দোলকের n = 2 অবস্থায় স্থিতিশক্তির প্রত্যাশিত মান E₂/2 = 5ħω/4 (ভিরিয়াল উপপাদ্য)।"
},
{
"id": "QM88",
"topic": "qm",
"diff": 3,
"q": "In the ground state of a harmonic oscillator, the probability of finding the particle outside the classically allowed region is about",
"opts": [
"0.16",
"0.32",
"0.50",
"0.68",
"0.84"
],
"ans": 0,
"solve": "The classical turning point obeys ½mω²x₀² = ½ħω, so x₀ = √(ħ/(mω)). |ψ₀|² ∝ e^(−x²/x₀²) is a Gaussian with σ = x₀/√2, so the turning points sit at ±1.41σ. The two tails beyond 1.41σ hold about 16% (erfc(1) ≈ 0.157).",
"expl": "Compare with the normal distribution, 32% beyond ±1σ and 5% beyond ±2σ.",
"bn": "দোলকের ভূমি অবস্থায় ধ্রুপদীভাবে নিষিদ্ধ অঞ্চলে কণা পাওয়ার সম্ভাবনা প্রায় 0.16।"
},
{
"id": "QM89",
"topic": "qm",
"diff": 3,
"q": "Two identical non-interacting spin-½ fermions are in a one-dimensional harmonic oscillator, in a spin-triplet state. The lowest possible total energy is",
"opts": [
"ħω/2",
"ħω",
"2ħω",
"3ħω",
"3ħω/2"
],
"ans": 2,
"solve": "A triplet spin state is symmetric, so the spatial state must be antisymmetric. The two particles cannot both be in n = 0, so the lowest choice is n = 0 and n = 1, giving ħω/2 + 3ħω/2 = 2ħω. The singlet would allow both in n = 0, giving ħω.",
"expl": "Total fermion state antisymmetric means symmetric spin with antisymmetric space, or the reverse.",
"bn": "ট্রিপলেট অবস্থায় স্থানিক অংশ প্রতিসমবিরোধী, তাই কণা দুটি n = 0 ও 1 দখল করে, মোট শক্তি 2ħω।"
},
{
"id": "QM90",
"topic": "qm",
"diff": 2,
"q": "Five identical non-interacting spin-½ fermions are in a one-dimensional infinite square well with single-particle energies Eₙ = n²E₁. The ground-state energy of the system is",
"opts": [
"5E₁",
"10E₁",
"14E₁",
"19E₁",
"55E₁"
],
"ans": 3,
"solve": "Each level holds two fermions (spin up and spin down). Fill n = 1, 1, 2, 2, 3 to get 2E₁ + 2(4E₁) + 9E₁ = 19E₁.",
"expl": "Spin doubles the capacity of each spatial level. Spinless fermions would give 1 + 4 + 9 + 16 + 25 = 55.",
"bn": "পাঁচটি স্পিন-½ ফার্মিয়ন n = 1, 1, 2, 2, 3 দখল করে, তাই মোট শক্তি 19E₁।"
},
{
"id": "QM91",
"topic": "qm",
"diff": 1,
"q": "The ket |ψ⟩ = (|1⟩ + i|2⟩)/√2, where |1⟩ and |2⟩ are orthonormal, corresponds to the bra",
"opts": [
"⟨ψ| = (⟨1| − i⟨2|)/√2",
"⟨ψ| = (⟨1| − ⟨2|)/√2",
"⟨ψ| = (i⟨1| + ⟨2|)/√2",
"⟨ψ| = (−⟨1| + i⟨2|)/√2",
"⟨ψ| = (⟨1| + i⟨2|)/√2"
],
"ans": 0,
"solve": "Forming the bra complex-conjugates every coefficient, i → −i. Check that ⟨ψ|ψ⟩ = (1 + 1)/2 = 1.",
"expl": "Ket to bra means transpose and complex conjugate.",
"bn": "|ψ⟩ = (|1⟩ + i|2⟩)/√2 এর ব্রা ⟨ψ| = (⟨1| − i⟨2|)/√2, সহগগুলোর জটিল অনুবন্ধী নিতে হয়।"
},
{
"id": "QM92",
"topic": "qm",
"diff": 2,
"q": "The eigenvalues of the 3×3 matrix with rows (0, 1, 0), (1, 0, 1) and (0, 1, 0) are",
"opts": [
"0, 1, 2",
"−2, 0, 2",
"−1, 0, 1",
"−2, 1, 1",
"−√2, 0, √2"
],
"ans": 4,
"solve": "det(M − λI) = −λ³ + 2λ = 0, so λ = 0 and ±√2. As checks, the trace is 0 and the sum of the squared eigenvalues equals the sum of the squared entries, 4. The matrix is √2 L_x/ħ for ℓ = 1.",
"expl": "Use trace = sum of eigenvalues as a quick check.",
"bn": "এই 3×3 ম্যাট্রিক্সের আইগেনমান 0 ও ±√2, যাদের যোগফল ট্রেসের সমান (0)।"
},
{
"id": "QM93",
"topic": "qm",
"diff": 3,
"q": "The commutator [x², p²] equals",
"opts": [
"4iħxp",
"2iħ(xp + px)",
"4iħpx",
"−ħ²",
"2iħ(xp − px)"
],
"ans": 1,
"solve": "[x², p²] = x[x, p²] + [x, p²]x. With [x, p²] = 2iħp this gives 2iħ(xp + px). Note that 4iħxp is wrong because xp ≠ px.",
"expl": "Use [AB, C] = A[B, C] + [A, C]B and keep the operator order.",
"bn": "[x², p²] = 2iħ(xp + px), কারণ x ও p বিনিময়যোগ্য নয়।"
},
{
"id": "QM94",
"topic": "qm",
"diff": 1,
"q": "Which pair of observables can always be given simultaneous definite values?",
"opts": [
"x and p_x",
"S_x and S_y",
"L² and L_z",
"L_x and L_z",
"L_z and x"
],
"ans": 2,
"solve": "L² commutes with every component of L, so it commutes with L_z and they share eigenstates |ℓ, m⟩. The other pairs have nonzero commutators, for example [L_z, x] = iħy.",
"expl": "Commuting operators have a common set of eigenstates.",
"bn": "L² ও L_z বিনিময়যোগ্য, তাই একই সাথে তাদের নির্দিষ্ট মান থাকতে পারে।"
},
{
"id": "QM95",
"topic": "qm",
"diff": 2,
"q": "The commutator [L_z, L₊], where L₊ = L_x + iL_y, equals",
"opts": [
"ħL₋",
"ħL₊",
"−ħL₊",
"0",
"2ħL_z"
],
"ans": 1,
"solve": "[L_z, L_x] = iħL_y and [L_z, L_y] = −iħL_x. So [L_z, L₊] = iħL_y + i(−iħL_x) = ħ(L_x + iL_y) = ħL₊.",
"expl": "This relation is why L₊ raises m by one.",
"bn": "[L_z, L₊] = ħL₊, তাই L₊ চৌম্বক কোয়ান্টাম সংখ্যা m এক বাড়ায়।"
},
{
"id": "QM96",
"topic": "qm",
"diff": 2,
"q": "For the harmonic oscillator ladder operators with [a, a†] = 1, the commutator [a, (a†)²] equals",
"opts": [
"2a",
"2a†",
"1",
"a†",
"(a†)²"
],
"ans": 1,
"solve": "[a, a†a†] = [a, a†]a† + a†[a, a†] = a† + a† = 2a†.",
"expl": "In general [a, (a†)ⁿ] = n(a†)^(n−1), so a acts like d/da†.",
"bn": "[a, (a†)²] = 2a†।"
},
{
"id": "QM97",
"topic": "qm",
"diff": 2,
"q": "For the harmonic oscillator H = ħω(a†a + 1/2), the commutator [H, a] equals",
"opts": [
"0",
"−ħωa",
"−ħωa†",
"ħωa†",
"ħωa"
],
"ans": 1,
"solve": "[a†a, a] = [a†, a]a = −a. So [H, a] = −ħωa. Hence H(a|n⟩) = (E_n − ħω)a|n⟩, and a lowers the energy by ħω.",
"expl": "[H, a] = −ħωa means a is a lowering operator.",
"bn": "[H, a] = −ħωa, তাই a শক্তি ħω কমায়।"
},
{
"id": "QM98",
"topic": "qm",
"diff": 3,
"q": "A particle is in the state |ℓ = 1, m = 1⟩. The product of uncertainties ΔL_x ΔL_y equals",
"opts": [
"ħ²/4",
"0",
"ħ²/2",
"ħ²",
"√2 ħ²"
],
"ans": 2,
"solve": "⟨L_x⟩ = ⟨L_y⟩ = 0. ⟨L_x²⟩ = ⟨L_y²⟩ = (⟨L²⟩ − ⟨L_z²⟩)/2 = (2ħ² − ħ²)/2 = ħ²/2. So ΔL_x = ΔL_y = ħ/√2 and the product is ħ²/2. This equals the bound |⟨[L_x, L_y]⟩|/2 = ħ|⟨L_z⟩|/2 = ħ²/2.",
"expl": "States with m = ±ℓ reach the minimum uncertainty for L_x and L_y.",
"bn": "|1, 1⟩ অবস্থায় ΔL_x ΔL_y = ħ²/2, যা অনিশ্চয়তার নিম্নসীমার সমান।"
},
{
"id": "QM99",
"topic": "qm",
"diff": 3,
"q": "A particle is bound in the potential V(x) = λx⁴. In any energy eigenstate with energy E, the expectation value of the potential energy is",
"opts": [
"E/3",
"2E/3",
"E/2",
"E/5",
"E/4"
],
"ans": 0,
"solve": "The virial theorem gives 2⟨T⟩ = ⟨x dV/dx⟩ = 4⟨V⟩, so ⟨T⟩ = 2⟨V⟩. Then E = ⟨T⟩ + ⟨V⟩ = 3⟨V⟩ and ⟨V⟩ = E/3.",
"expl": "For V ∝ xⁿ, 2⟨T⟩ = n⟨V⟩. The oscillator (n = 2) gives equal shares.",
"bn": "V = λx⁴ বিভবে ভিরিয়াল উপপাদ্য অনুযায়ী ⟨V⟩ = E/3।"
},
{
"id": "QM100",
"topic": "qm",
"diff": 1,
"q": "The parity operator P acts as Pψ(x) = ψ(−x). Its eigenvalues are",
"opts": [
"0 and 1",
"±i",
"+1 and −1",
"+1 only",
"any real number"
],
"ans": 2,
"solve": "P² = 1, so an eigenvalue π must satisfy π² = 1, giving π = ±1. Even functions have +1 and odd functions −1.",
"expl": "Applying parity twice gives back the original function.",
"bn": "প্যারিটি অপারেটরের আইগেনমান +1 ও −1।"
},
{
"id": "QM101",
"topic": "qm",
"diff": 3,
"q": "With p = −iħ d/dx, the operator exp(iap/ħ), for a real constant a, acting on a wave function ψ(x) gives",
"opts": [
"ψ(x + a)",
"ψ(ax)",
"e^(ia/ħ) ψ(x)",
"ψ(x) + aψ′(x) only",
"ψ(x − a)"
],
"ans": 0,
"solve": "iap/ħ = a d/dx. So exp(a d/dx)ψ = Σ (aⁿ/n!) ψ⁽ⁿ⁾(x) = ψ(x + a), by Taylor's theorem.",
"expl": "Momentum generates translations.",
"bn": "exp(iap/ħ) অপারেটর তরঙ্গফাংশনকে স্থানান্তরিত করে, ফল ψ(x + a)।"
},
{
"id": "QM102",
"topic": "qm",
"diff": 3,
"q": "For a harmonic oscillator of mass m and angular frequency ω, the Heisenberg-picture position operator is",
"opts": [
"x(t) = x(0) e^(−iωt)",
"x(t) = x(0) + p(0)t/m",
"x(t) = x(0) cos ωt − mω p(0) sin ωt",
"x(t) = x(0) cos ωt",
"x(t) = x(0) cos ωt + (p(0)/(mω)) sin ωt"
],
"ans": 4,
"solve": "dx/dt = (i/ħ)[H, x] = p/m and dp/dt = (i/ħ)[H, p] = −mω²x. These are the classical equations, with solution x(t) = x(0) cos ωt + (p(0)/(mω)) sin ωt.",
"expl": "For quadratic Hamiltonians, Heisenberg operators obey the classical equations of motion.",
"bn": "হাইজেনবার্গ চিত্রে দোলকের অবস্থান x(t) = x(0) cos ωt + (p(0)/(mω)) sin ωt।"
},
{
"id": "QM103",
"topic": "qm",
"diff": 3,
"q": "A free particle of mass m starts as a minimum-uncertainty Gaussian wave packet of width σ₀. At very late times its width grows as",
"opts": [
"ħt/(2mσ₀)",
"σ₀ + ħt/m",
"√(ħt/m)",
"ħt²/(2mσ₀)",
"σ₀"
],
"ans": 0,
"solve": "σ(t) = σ₀√(1 + (ħt/(2mσ₀²))²). For large t, σ ≈ ħt/(2mσ₀). The momentum spread ħ/(2σ₀) gives a velocity spread ħ/(2mσ₀), and the packet widens at that rate.",
"expl": "A narrower packet spreads faster, because it has a larger momentum spread.",
"bn": "মুক্ত গাউসীয় তরঙ্গগুচ্ছের প্রস্থ দীর্ঘ সময় পরে ħt/(2mσ₀) হারে বাড়ে।"
},
{
"id": "QM104",
"topic": "qm",
"diff": 2,
"q": "The commutator [x, H] for H = p²/(2m) + V(x) equals",
"opts": [
"−iħp/m",
"p²/(2m)",
"iħ dV/dx",
"0",
"iħp/m"
],
"ans": 4,
"solve": "[x, p²] = 2iħp, and x commutes with V(x). So [x, H] = 2iħp/(2m) = iħp/m. Then d⟨x⟩/dt = (i/ħ)⟨[H, x]⟩ = ⟨p⟩/m.",
"expl": "This commutator gives the quantum version of v = p/m.",
"bn": "[x, H] = iħp/m, যা থেকে d⟨x⟩/dt = ⟨p⟩/m পাওয়া যায়।"
},
{
"id": "QM105",
"topic": "qm",
"diff": 2,
"q": "If A and B are Hermitian operators, which of the following is also Hermitian?",
"opts": [
"AB",
"i[A, B]",
"iAB",
"[A, B]",
"A + iB"
],
"ans": 1,
"solve": "([A, B])† = [B, A] = −[A, B], so the commutator is anti-Hermitian. Multiplying by i gives (i[A, B])† = −i(−[A, B]) = i[A, B], which is Hermitian. AB is Hermitian only if A and B commute.",
"expl": "The commutator of two Hermitian operators is anti-Hermitian.",
"bn": "দুটি হারমিশিয়ান অপারেটরের জন্য i[A, B] হারমিশিয়ান।"
},
{
"id": "QM106",
"topic": "qm",
"diff": 2,
"q": "The eigenvalues of a unitary operator U (U†U = 1) always",
"opts": [
"are real",
"are positive",
"have modulus 1",
"are purely imaginary",
"are 0 or 1"
],
"ans": 2,
"solve": "If U|u⟩ = λ|u⟩, then ⟨u|U†U|u⟩ = |λ|²⟨u|u⟩ = ⟨u|u⟩, so |λ| = 1. They have the form e^(iθ).",
"expl": "Unitary operators preserve the norm, so they can only multiply eigenvectors by a phase.",
"bn": "ইউনিটারি অপারেটরের আইগেনমানের পরম মান সর্বদা 1।"
},
{
"id": "QM107",
"topic": "qm",
"diff": 1,
"q": "A projection operator P satisfies P² = P. Its possible eigenvalues are",
"opts": [
"1 only",
"any real number",
"0 and 1",
"±1",
"±i"
],
"ans": 2,
"solve": "If P|v⟩ = λ|v⟩, then P²|v⟩ = λ²|v⟩ = λ|v⟩, so λ² = λ and λ = 0 or 1.",
"expl": "A projector keeps or removes each component.",
"bn": "প্রজেকশন অপারেটরের আইগেনমান কেবল 0 ও 1।"
},
{
"id": "QM108",
"topic": "qm",
"diff": 1,
"q": "An observable A commutes with the Hamiltonian and has no explicit time dependence. Then",
"opts": [
"A must be the energy",
"A has zero expectation value",
"⟨A⟩ is constant in time for every state",
"A has a continuous spectrum",
"⟨A⟩ oscillates at frequency E/ħ"
],
"ans": 2,
"solve": "d⟨A⟩/dt = (i/ħ)⟨[H, A]⟩ + ⟨∂A/∂t⟩ = 0. So A is a constant of motion, and its eigenvalues are good quantum numbers.",
"expl": "Commuting with H means conserved.",
"bn": "H এর সাথে বিনিময়যোগ্য অপারেটরের প্রত্যাশিত মান সময়ের সাথে বদলায় না।"
},
{
"id": "QM109",
"topic": "qm",
"diff": 2,
"q": "A spin-½ particle is in the state χ = (1/√2)(1, i)ᵀ in the S_z basis. The expectation value of S_y is",
"opts": [
"ħ/√2",
"ħ/4",
"0",
"ħ/2",
"−ħ/2"
],
"ans": 3,
"solve": "σ_y has rows (0, −i) and (i, 0). σ_y(1, i)ᵀ = (−i · i, i)ᵀ = (1, i)ᵀ, so χ is the +1 eigenvector of σ_y. Then ⟨S_y⟩ = ħ/2.",
"expl": "(1, ±i)/√2 are the S_y eigenstates, as (1, ±1)/√2 are the S_x eigenstates.",
"bn": "(1, i)/√2 অবস্থাটি S_y এর আইগেনঅবস্থা, তাই ⟨S_y⟩ = ħ/2।"
},
{
"id": "QM110",
"topic": "qm",
"diff": 3,
"q": "A spin-½ particle starts in the spin-up state along z. A resonant oscillating field drives Rabi oscillations with Rabi angular frequency Ω, so that the probability of spin down is sin²(Ωt/2). The probability of finding spin down at t = π/(2Ω) is",
"opts": [
"0",
"1/4",
"1/2",
"3/4",
"1"
],
"ans": 2,
"solve": "sin²(Ωt/2) at t = π/(2Ω) is sin²(π/4) = 1/2. This is a π/2 pulse. A π pulse, t = π/Ω, flips the spin completely.",
"expl": "π pulse flips the spin, π/2 pulse makes an equal superposition.",
"bn": "t = π/(2Ω) সময়ে স্পিন উল্টানোর সম্ভাবনা sin²(π/4) = 1/2।"
},
{
"id": "QM111",
"topic": "qm",
"diff": 2,
"q": "An electron has total spin angular momentum quantum number s = ½. The matrix S_x² in the S_z basis is",
"opts": [
"zero",
"(ħ²/2) times the identity",
"(ħ/2)S_x",
"(ħ²/4)σ_z",
"(ħ²/4) times the identity"
],
"ans": 4,
"solve": "S_x = (ħ/2)σ_x and σ_x² = 1. So S_x² = (ħ²/4)·1. The same holds for S_y² and S_z², and S² = 3ħ²/4.",
"expl": "Each Pauli matrix squares to the identity.",
"bn": "স্পিন-½ এর জন্য S_x² = (ħ²/4) × একক ম্যাট্রিক্স।"
},
{
"id": "QM112",
"topic": "qm",
"diff": 2,
"q": "The anticommutator {σ_x, σ_y} = σ_xσ_y + σ_yσ_x of two Pauli matrices equals",
"opts": [
"2 times the identity",
"2σ_z",
"2iσ_z",
"zero (the 2 × 2 null matrix)",
"−2iσ_z"
],
"ans": 3,
"solve": "σ_xσ_y = iσ_z and σ_yσ_x = −iσ_z. They add to zero. In general {σᵢ, σⱼ} = 2δᵢⱼ.",
"expl": "Different Pauli matrices anticommute. Their commutator is [σ_x, σ_y] = 2iσ_z.",
"bn": "ভিন্ন দুটি পাউলি ম্যাট্রিক্সের অ্যান্টিকমিউটেটর শূন্য।"
},
{
"id": "QM113",
"topic": "qm",
"diff": 3,
"q": "For a real angle θ, the operator exp(iθσ_x) equals",
"opts": [
"cosh θ + σ_x sinh θ",
"1 + iθσ_x exactly",
"cos θ + iσ_x sin θ",
"cos θ σ_x + i sin θ",
"e^(iθ) σ_x"
],
"ans": 2,
"solve": "Since σ_x² = 1, the even powers of the series give cos θ and the odd powers give iσ_x sin θ. So exp(iθσ_x) = cos θ + iσ_x sin θ.",
"expl": "Any matrix with A² = 1 obeys exp(iθA) = cos θ + iA sin θ.",
"bn": "σ_x² = 1 হওয়ায় exp(iθσ_x) = cos θ + iσ_x sin θ।"
},
{
"id": "QM114",
"topic": "qm",
"diff": 3,
"q": "A spin-½ state is rotated by 2π about any axis, using the rotation operator exp(−iφS·n̂/ħ). The state is",
"opts": [
"unchanged",
"multiplied by i",
"turned into the orthogonal spin state",
"multiplied by e^(iπ/2)",
"multiplied by −1"
],
"ans": 4,
"solve": "exp(−iφσ·n̂/2) = cos(φ/2) − iσ·n̂ sin(φ/2). At φ = 2π this is cos π = −1. A rotation by 4π is needed to return the state exactly. Neutron interferometry has confirmed this sign.",
"expl": "Spinors change sign under a 2π rotation.",
"bn": "2π ঘূর্ণনে স্পিন-½ অবস্থা −1 দিয়ে গুণিত হয়, পুরো ফিরে আসতে 4π লাগে।"
},
{
"id": "QM115",
"topic": "qm",
"diff": 2,
"q": "An electron's spin energy levels split in a magnetic field of 1 T. The splitting is about (μ_B ≈ 5.8 × 10⁻⁵ eV/T, g ≈ 2)",
"opts": [
"1.2 × 10⁻⁷ eV",
"5.8 × 10⁻⁵ eV",
"1.2 × 10⁻⁴ eV",
"5.8 × 10⁻² eV",
"1.2 eV"
],
"ans": 2,
"solve": "E = ±(g/2)μ_B B = ±μ_B B for g = 2. The splitting is 2μ_B B ≈ 1.2 × 10⁻⁴ eV, a microwave photon near 28 GHz.",
"expl": "The electron spin resonance frequency is about 28 GHz per tesla.",
"bn": "1 T চৌম্বক ক্ষেত্রে ইলেকট্রন স্পিন স্তরের ব্যবধান 2μ_B B ≈ 1.2 × 10⁻⁴ eV।"
},
{
"id": "QM116",
"topic": "qm",
"diff": 2,
"q": "Spin-½ atoms prepared with spin up along z pass through a Stern-Gerlach filter that transmits only spin up along x. The transmitted atoms then enter a z-oriented apparatus. What fraction of the original atoms emerges with spin down along z?",
"opts": [
"0",
"1/8",
"1/4",
"1/2",
"1"
],
"ans": 2,
"solve": "Half pass the x filter. An x eigenstate is an equal mix of z states, so half of those come out spin down. 1/2 × 1/2 = 1/4. Without the middle filter the answer would be 0.",
"expl": "A measurement of S_x erases the earlier S_z information.",
"bn": "মাঝের x ফিল্টার আগের z তথ্য মুছে দেয়, তাই মোটের 1/4 অংশ z বরাবর নিচু স্পিন নিয়ে বের হয়।"
},
{
"id": "QM117",
"topic": "qm",
"diff": 2,
"q": "Two spin-½ particles interact through H = (A/ħ²) S₁·S₂, where A is a constant. The energy difference between the triplet and the singlet states is",
"opts": [
"3A/4",
"A/2",
"A/4",
"A",
"2A"
],
"ans": 3,
"solve": "S₁·S₂ = (S² − S₁² − S₂²)/2 = (ħ²/2)[S(S + 1) − 3/2]. Triplet gives +ħ²/4 and singlet gives −3ħ²/4. The difference is ħ², so ΔE = A.",
"expl": "Write S₁·S₂ in terms of the total spin.",
"bn": "H = (A/ħ²)S₁·S₂ হলে ট্রিপলেট ও সিংলেটের শক্তির পার্থক্য A।"
},
{
"id": "QM118",
"topic": "qm",
"diff": 2,
"q": "Two spin-½ particles are in the singlet state. The spin of each is measured along the same axis. The results are",
"opts": [
"the same half of the time",
"always opposite",
"undetermined until both particles are measured along z",
"always the same",
"opposite only if the axis is z"
],
"ans": 1,
"solve": "The singlet has total spin zero along every axis. It has the same form (|↑↓⟩ − |↓↑⟩)/√2 in any basis, so measurements along the same axis always give opposite results.",
"expl": "The singlet is rotationally invariant, so the anticorrelation holds for every axis.",
"bn": "সিংলেট অবস্থায় একই অক্ষে মাপলে দুই কণার স্পিন সবসময় বিপরীত পাওয়া যায়।"
},
{
"id": "QM119",
"topic": "qm",
"diff": 3,
"q": "The density matrix of a spin-½ system is ρ = (1/2) × identity. The value of Tr(ρ²) is",
"opts": [
"0",
"1/4",
"1/2",
"1",
"2"
],
"ans": 2,
"solve": "ρ² = (1/4) × identity, whose trace is 2 × 1/4 = 1/2. A pure state has Tr(ρ²) = 1. Here the value is the minimum for a two-level system, a completely mixed state.",
"expl": "Tr(ρ²) = 1 for pure states and less than 1 for mixed states.",
"bn": "ρ = ½ × একক ম্যাট্রিক্স হলে Tr(ρ²) = 1/2, অর্থাৎ পূর্ণ মিশ্র অবস্থা।"
},
{
"id": "QM120",
"topic": "qm",
"diff": 2,
"q": "An orbital angular momentum ℓ = 2 is added to a spin s = 1. The possible values of the total angular momentum quantum number j are",
"opts": [
"j = 2 and 3",
"j = 1 and 3",
"j = 3 only",
"j = 1, 2 and 3",
"j = 0, 1, 2 and 3"
],
"ans": 3,
"solve": "j runs from |ℓ − s| to ℓ + s in integer steps, so j = 1, 2, 3. The count checks, 3 + 5 + 7 = 15 = 5 × 3.",
"expl": "Always check that Σ(2j + 1) equals (2ℓ + 1)(2s + 1).",
"bn": "ℓ = 2 ও s = 1 যোগ করলে j = 1, 2, 3 পাওয়া যায়।"
},
{
"id": "QM121",
"topic": "qm",
"diff": 3,
"q": "An electron with ℓ = 1 is in the state |j = 3/2, m_j = 1/2⟩. If L_z is measured, the probability of finding m_ℓ = 0 is",
"opts": [
"0",
"1/3",
"1/2",
"2/3",
"1"
],
"ans": 3,
"solve": "Apply J₋ = L₋ + S₋ to |3/2, 3/2⟩ = |1, 1⟩|↑⟩. J₋ gives √3 ħ|3/2, 1/2⟩. The right side gives √2 ħ|1, 0⟩|↑⟩ + ħ|1, 1⟩|↓⟩. So |3/2, 1/2⟩ = √(2/3)|1, 0⟩|↑⟩ + √(1/3)|1, 1⟩|↓⟩, and P(m_ℓ = 0) = 2/3.",
"expl": "Build coupled states by lowering from the top state.",
"bn": "|3/2, 1/2⟩ অবস্থায় m_ℓ = 0 পাওয়ার সম্ভাবনা 2/3।"
},
{
"id": "QM122",
"topic": "qm",
"diff": 3,
"q": "Three spin-½ particles are combined. The possible total spin quantum numbers are",
"opts": [
"S = 3/2 only",
"S = 3/2 once and S = 1/2 twice",
"S = 3/2 and S = 1/2, once each",
"S = 1/2 three times",
"S = 3/2, 1/2 and 0"
],
"ans": 1,
"solve": "First combine two spins to get 1 and 0. Adding the third spin to 1 gives 3/2 and 1/2, and adding it to 0 gives 1/2. The count checks, 4 + 2 + 2 = 8 = 2³.",
"expl": "Add spins one at a time and check the dimension.",
"bn": "তিনটি স্পিন-½ যোগ করলে মোট স্পিন একবার 3/2 এবং দুবার 1/2।"
},
{
"id": "QM123",
"topic": "qm",
"diff": 3,
"q": "An electron has ℓ = 1 and is in a state with j = 3/2. The eigenvalue of L·S is",
"opts": [
"ħ²",
"ħ²/2",
"3ħ²/2",
"ħ²/4",
"−ħ²"
],
"ans": 1,
"solve": "L·S = (J² − L² − S²)/2 = (ħ²/2)[j(j + 1) − ℓ(ℓ + 1) − s(s + 1)] = (ħ²/2)(15/4 − 2 − 3/4) = ħ²/2. For j = 1/2 it would be −ħ².",
"expl": "Express L·S through J², L² and S².",
"bn": "ℓ = 1, j = 3/2 অবস্থায় L·S এর মান ħ²/2।"
},
{
"id": "QM124",
"topic": "qm",
"diff": 2,
"q": "For a particle in the angular state Y₁⁰(θ, φ) ∝ cos θ, the probability of finding it in a given direction is zero",
"opts": [
"nowhere",
"along the z-axis",
"at θ = 45°",
"along the x-axis only",
"in the xy-plane (θ = 90°)"
],
"ans": 4,
"solve": "|Y₁⁰|² ∝ cos²θ, which vanishes at θ = 90°, the whole xy-plane. It is largest along ±z.",
"expl": "The m = 0 p orbital is the p_z orbital, with a nodal plane at z = 0.",
"bn": "Y₁⁰ অবস্থায় xy তলে কণাটি পাওয়ার সম্ভাবনা শূন্য।"
},
{
"id": "QM125",
"topic": "qm",
"diff": 2,
"q": "A rigid rotor has energies E_ℓ = ħ²ℓ(ℓ + 1)/(2I). The ratio E₂/E₁ is",
"opts": [
"2",
"3",
"4",
"6",
"9"
],
"ans": 1,
"solve": "E₁ = ħ²(2)/(2I) and E₂ = ħ²(6)/(2I). The ratio is 6/2 = 3.",
"expl": "ℓ(ℓ + 1) runs 0, 2, 6, 12, … so the rotational lines are evenly spaced.",
"bn": "ঘূর্ণক রোটরে E₂/E₁ = 6/2 = 3।"
},
{
"id": "QM126",
"topic": "qm",
"diff": 3,
"q": "A particle has orbital angular momentum ℓ = 1 and is in the eigenstate of L_x with eigenvalue +ħ. If L_z is measured, the probability of getting 0 is",
"opts": [
"0",
"1/4",
"1/3",
"1/2",
"1"
],
"ans": 3,
"solve": "In the L_z basis, L_x = (ħ/√2) times the matrix with rows (0, 1, 0), (1, 0, 1), (0, 1, 0). Its eigenvector for +ħ is (1/2, 1/√2, 1/2). The middle component gives P(m_z = 0) = 1/2.",
"expl": "Write L_x in the L_z basis using L_x = (L₊ + L₋)/2.",
"bn": "L_x = +ħ অবস্থায় L_z = 0 পাওয়ার সম্ভাবনা 1/2।"
},
{
"id": "QM127",
"topic": "qm",
"diff": 2,
"q": "The spherical harmonic Y_ℓ^m(θ, φ) under the parity operation r → −r",
"opts": [
"changes into Y_ℓ^(−m)",
"is multiplied by (−1)^(ℓ + m)",
"is multiplied by (−1)^m",
"is unchanged",
"is multiplied by (−1)^ℓ"
],
"ans": 4,
"solve": "Parity sends θ → π − θ and φ → φ + π. Y_ℓ^m picks up (−1)^(ℓ − m) from the θ part and (−1)^m from the φ part. The total is (−1)^ℓ.",
"expl": "Orbital parity is (−1)^ℓ. This is the basis of the Δℓ = ±1 rule for dipole transitions.",
"bn": "প্যারিটি রূপান্তরে Y_ℓ^m এর চিহ্ন (−1)^ℓ দিয়ে গুণিত হয়।"
},
{
"id": "QM128",
"topic": "qm",
"diff": 2,
"q": "For a particle in the ground state of an infinite square well of width a, the momentum uncertainty Δp is",
"opts": [
"πħ/a",
"2πħ/a",
"ħ/(2a)",
"0",
"ħ/a"
],
"ans": 0,
"solve": "⟨p⟩ = 0 by symmetry. ⟨p²⟩ = 2mE₁ = π²ħ²/a². So Δp = πħ/a.",
"expl": "Δp² = ⟨p²⟩ − ⟨p⟩², and ⟨p²⟩ = 2mE inside a flat-bottomed well.",
"bn": "অসীম কূপের ভূমি অবস্থায় ভরবেগের অনিশ্চয়তা Δp = πħ/a।"
},
{
"id": "QM129",
"topic": "qm",
"diff": 3,
"q": "A particle is in the state (ψ₁ + ψ₂)/√2 of an infinite square well, where E₂ = 4E₁. The energy uncertainty ΔE is",
"opts": [
"5E₁/2",
"E₁/2",
"E₁",
"3E₁",
"3E₁/2"
],
"ans": 4,
"solve": "⟨E⟩ = (E₁ + 4E₁)/2 = 5E₁/2. ⟨E²⟩ = (E₁² + 16E₁²)/2 = 17E₁²/2. ΔE² = 17/2 − 25/4 = 9/4 times E₁², so ΔE = 3E₁/2.",
"expl": "For an equal two-state mix, ΔE is half the level spacing.",
"bn": "দুই সমান অবস্থার মিশ্রণে শক্তির অনিশ্চয়তা স্তর ব্যবধানের অর্ধেক, এখানে 3E₁/2।"
},
{
"id": "QM130",
"topic": "qm",
"diff": 3,
"q": "A particle moves in a half harmonic oscillator, V = mω²x²/2 for x &gt; 0 and V = ∞ for x &lt; 0. Its ground-state energy is",
"opts": [
"ħω/2",
"7ħω/2",
"ħω",
"5ħω/2",
"3ħω/2"
],
"ans": 4,
"solve": "The wall forces ψ(0) = 0. The full-oscillator eigenfunctions that vanish at x = 0 are the odd ones, n = 1, 3, 5, …. The lowest is n = 1, with E = 3ħω/2.",
"expl": "Impose the new boundary condition and keep only the solutions that satisfy it.",
"bn": "অর্ধ হারমোনিক দোলকে কেবল বিজোড় অবস্থা টেকে, তাই ভূমি শক্তি 3ħω/2।"
},
{
"id": "QM131",
"topic": "qm",
"diff": 3,
"q": "A harmonic oscillator of mass m, charge q and angular frequency ω is placed in a uniform electric field E along its axis, adding H′ = −qEx. The exact shift of every energy level is",
"opts": [
"−qE√(ħ/(2mω))",
"−q²E²/(2mω²)",
"−q²E²/(mω²)",
"+q²E²/(2mω²)",
"0"
],
"ans": 1,
"solve": "Complete the square. mω²x²/2 − qEx = (mω²/2)(x − x₀)² − q²E²/(2mω²), with x₀ = qE/(mω²). The oscillator is shifted in space and every level moves down by q²E²/(2mω²). First-order perturbation theory gives zero, and second order gives this exact result.",
"expl": "A linear term only moves the center of the parabola and lowers its minimum.",
"bn": "সুষম তড়িৎক্ষেত্রে দোলকের প্রতিটি স্তর −q²E²/(2mω²) পরিমাণ সরে যায়।"
},
{
"id": "QM132",
"topic": "qm",
"diff": 2,
"q": "For a one-dimensional harmonic oscillator, the matrix element ⟨n|x|m⟩ is nonzero only when",
"opts": [
"m = n",
"m = n ± 2",
"m = n ± 1",
"m = 0",
"m and n are both even"
],
"ans": 2,
"solve": "x = √(ħ/(2mω))(a + a†). a lowers and a† raises by one, so x connects only neighboring levels.",
"expl": "This gives the Δn = ±1 selection rule for dipole transitions of an oscillator.",
"bn": "হারমোনিক দোলকে ⟨n|x|m⟩ শূন্য নয় কেবল যখন m = n ± 1।"
},
{
"id": "QM133",
"topic": "qm",
"diff": 3,
"q": "A harmonic oscillator is in the coherent state |α⟩ with α = 2, an eigenstate of the lowering operator a. The mean number of quanta ⟨n⟩ is",
"opts": [
"1",
"2",
"4",
"8",
"16"
],
"ans": 2,
"solve": "⟨n⟩ = ⟨α|a†a|α⟩ = α*α = |α|² = 4. The distribution over n is Poisson with mean 4.",
"expl": "Coherent states have Poisson number distributions with mean |α|².",
"bn": "α = 2 কোহেরেন্ট অবস্থায় গড় কোয়ান্টা সংখ্যা |α|² = 4।"
},
{
"id": "QM134",
"topic": "qm",
"diff": 1,
"q": "The nth energy eigenfunction of the one-dimensional harmonic oscillator (n = 0, 1, 2, …) has how many nodes?",
"opts": [
"n − 1",
"2n",
"none",
"n + 1",
"n"
],
"ans": 4,
"solve": "ψ_n is a Hermite polynomial of degree n times a Gaussian, with n real zeros. The ground state (n = 0) has none.",
"expl": "In one dimension each higher bound state adds one node.",
"bn": "হারমোনিক দোলকের n তম অবস্থায় n টি নোড থাকে।"
},
{
"id": "QM135",
"topic": "qm",
"diff": 2,
"q": "For a harmonic oscillator in state n, the classical turning points are at x = ±",
"opts": [
"√((2n + 1)ħ/(mω))",
"√(nħ/(mω))",
"√((n + 1)ħ/(mω))",
"(n + 1/2)√(ħ/(mω))",
"√((2n + 1)ħ/(2mω))"
],
"ans": 0,
"solve": "Set (n + 1/2)ħω = mω²x²/2. Then x² = (2n + 1)ħ/(mω).",
"expl": "Turning points are where E = V.",
"bn": "n তম অবস্থায় চিরায়ত প্রত্যাবর্তন বিন্দু x = ±√((2n + 1)ħ/(mω))।"
},
{
"id": "QM136",
"topic": "qm",
"diff": 3,
"q": "In a two-dimensional square infinite well, E = E₀(n_x² + n_y²). The degeneracy of the level E = 50E₀ is",
"opts": [
"1",
"2",
"3",
"4",
"6"
],
"ans": 2,
"solve": "50 = 1 + 49 = 25 + 25. The pairs (1, 7), (7, 1) and (5, 5) give 3 states.",
"expl": "Count ordered pairs of positive integers whose squares add to the value.",
"bn": "E = 50E₀ স্তরের জন্য (1, 7), (7, 1), (5, 5), মোট 3টি অবস্থা।"
},
{
"id": "QM137",
"topic": "qm",
"diff": 2,
"q": "The energy levels of a three-dimensional isotropic harmonic oscillator are E = (N + 3/2)ħω. The degeneracy of the level N = 2 is",
"opts": [
"3",
"4",
"5",
"6",
"9"
],
"ans": 3,
"solve": "N = n_x + n_y + n_z = 2 has (2,0,0) three ways and (1,1,0) three ways, 6 in total. In general the degeneracy is (N + 1)(N + 2)/2.",
"expl": "Count the ways to share N quanta among three directions.",
"bn": "ত্রিমাত্রিক সমদৈশিক দোলকে N = 2 স্তরের অধঃপতন 6।"
},
{
"id": "QM138",
"topic": "qm",
"diff": 3,
"q": "A particle of mass m is in an infinite spherical well of radius a (V = 0 for r &lt; a, V = ∞ outside). Its ground-state energy is",
"opts": [
"π²ħ²/(8ma²)",
"ħ²/(2ma²)",
"2π²ħ²/(ma²)",
"π²ħ²/(2ma²)",
"3π²ħ²/(2ma²)"
],
"ans": 3,
"solve": "For ℓ = 0, u = rR obeys −(ħ²/2m)u″ = Eu with u(0) = 0 and u(a) = 0. So u = sin(kr) with ka = π and E = π²ħ²/(2ma²), the same as a 1D well of width a.",
"expl": "The ℓ = 0 radial equation for u = rR is a 1D problem with a wall at r = 0.",
"bn": "গোলীয় অসীম কূপের ভূমি শক্তি π²ħ²/(2ma²)।"
},
{
"id": "QM139",
"topic": "qm",
"diff": 3,
"q": "A particle of mass m is in a three-dimensional spherical square well of depth V₀ and radius a. A bound state exists only if V₀ exceeds",
"opts": [
"ħ²/(2ma²)",
"π²ħ²/(8ma²)",
"π²ħ²/(4ma²)",
"π²ħ²/(2ma²)",
"zero, since any attractive well binds"
],
"ans": 1,
"solve": "With u = rR and u(0) = 0, the ℓ = 0 problem is the odd sector of a 1D well of width 2a. The first odd state appears when the inside solution sin(kr) reaches a quarter wave, ka = π/2, with k² = 2mV₀/ħ². So V₀ &gt; π²ħ²/(8ma²).",
"expl": "In 3D a shallow well may not bind, unlike in 1D.",
"bn": "ত্রিমাত্রিক গোলীয় কূপে বদ্ধ অবস্থার জন্য V₀ &gt; π²ħ²/(8ma²) হতে হয়।"
},
{
"id": "QM140",
"topic": "qm",
"diff": 2,
"q": "Which statement about bound states in one dimension is correct?",
"opts": [
"Only wells with infinite walls have bound states.",
"A well must be deeper than ħ²/(ma²) to bind.",
"A shallow well has no bound state unless it is wide.",
"Bound states in 1D are always doubly degenerate.",
"Any attractive potential well, however shallow, has at least one bound state."
],
"ans": 4,
"solve": "In 1D the even ground state of a finite well always exists, for any depth. In 3D a minimum depth is needed. One-dimensional bound states are nondegenerate.",
"expl": "One dimension always binds, three dimensions may not.",
"bn": "একমাত্রিক যেকোনো আকর্ষী কূপে অন্তত একটি বদ্ধ অবস্থা থাকে।"
},
{
"id": "QM141",
"topic": "qm",
"diff": 2,
"q": "The radial equation for u(r) = rR(r) in a central potential contains an effective potential. For ℓ ≠ 0 the extra term is",
"opts": [
"−ħ²ℓ(ℓ + 1)/(2mr²)",
"ħℓ/(mr²)",
"ħ²ℓ(ℓ + 1)/(2mr²)",
"ħ²ℓ(ℓ + 1)/(2mr)",
"ħ²ℓ²/(2mr²)"
],
"ans": 2,
"solve": "The angular part of the Laplacian gives L²/(2mr²) = ħ²ℓ(ℓ + 1)/(2mr²), a repulsive centrifugal barrier.",
"expl": "The centrifugal term keeps states with ℓ &gt; 0 away from the origin.",
"bn": "কেন্দ্রীয় বিভবে কার্যকর বিভবের অতিরিক্ত পদ ħ²ℓ(ℓ + 1)/(2mr²)।"
},
{
"id": "QM142",
"topic": "qm",
"diff": 2,
"q": "For a wave function R(r) = u(r)/r to stay finite at the origin, the radial function u(r) must satisfy",
"opts": [
"u(0) = 1",
"no condition at r = 0",
"u(0) = 0",
"u′(0) = 0",
"u(r) → 0 only as r → ∞"
],
"ans": 2,
"solve": "If u(0) ≠ 0, then R ≈ u(0)/r blows up. Worse, ∇²(1/r) = −4πδ³(r), so it would not solve the equation. Hence u(0) = 0.",
"expl": "The ℓ = 0 radial problem acts like a 1D problem with a hard wall at r = 0.",
"bn": "মূলবিন্দুতে তরঙ্গফাংশন সসীম রাখতে u(0) = 0 হতে হয়।"
},
{
"id": "QM143",
"topic": "qm",
"diff": 2,
"q": "The hydrogen 2s radial wave function is R₂₀ ∝ (2 − r/a₀)e^(−r/(2a₀)). Its radial node is at",
"opts": [
"r = 3a₀",
"r = 4a₀",
"r = a₀/2",
"r = a₀",
"r = 2a₀"
],
"ans": 4,
"solve": "R₂₀ = 0 when 2 − r/a₀ = 0, so r = 2a₀. The number of radial nodes is n − ℓ − 1 = 1.",
"expl": "Radial nodes come from zeros of the polynomial factor.",
"bn": "হাইড্রোজেনের 2s অবস্থার রেডিয়াল নোড r = 2a₀ তে।"
},
{
"id": "QM144",
"topic": "qm",
"diff": 2,
"q": "In muonic hydrogen a muon (mass about 207 m_e) replaces the electron. Its ground-state binding energy is about (m_p ≈ 1836 m_e)",
"opts": [
"13.6 eV",
"0.68 keV",
"2.5 keV",
"2.8 keV",
"25 keV"
],
"ans": 2,
"solve": "The binding energy scales with the reduced mass. μ = (207)(1836)/(207 + 1836) m_e ≈ 186 m_e. E ≈ 186 × 13.6 eV ≈ 2.5 keV. Ignoring the reduced mass would give 2.8 keV.",
"expl": "E_n ∝ μ, and for a heavy orbiting particle the reduced mass correction is large.",
"bn": "মিউয়নিক হাইড্রোজেনের বন্ধন শক্তি হ্রাসকৃত ভর অনুযায়ী প্রায় 186 × 13.6 eV ≈ 2.5 keV।"
},
{
"id": "QM145",
"topic": "qm",
"diff": 2,
"q": "For the hydrogen ground state, ψ ∝ e^(−r/a₀), the expectation value ⟨1/r⟩ is",
"opts": [
"1/(2a₀)",
"2/(3a₀)",
"1/a₀",
"3/(2a₀)",
"2/a₀"
],
"ans": 2,
"solve": "⟨1/r⟩ = ∫ (1/r)|ψ|² 4πr² dr with |ψ|² = e^(−2r/a₀)/(πa₀³). The integral is (4/a₀³)∫ r e^(−2r/a₀) dr = (4/a₀³)(a₀²/4) = 1/a₀. This fits the virial theorem, ⟨V⟩ = −e²/(4πε₀a₀) = 2E₁.",
"expl": "⟨1/r⟩ = 1/(n²a₀) for hydrogen. Note ⟨1/r⟩ ≠ 1/⟨r⟩.",
"bn": "হাইড্রোজেনের ভূমি অবস্থায় ⟨1/r⟩ = 1/a₀।"
},
{
"id": "QM146",
"topic": "qm",
"diff": 1,
"q": "Which set of hydrogen quantum numbers (n, ℓ, m) is NOT allowed?",
"opts": [
"(3, 2, 2)",
"(4, 3, −3)",
"(2, 1, −1)",
"(1, 0, 0)",
"(2, 2, 0)"
],
"ans": 4,
"solve": "ℓ must satisfy 0 ≤ ℓ ≤ n − 1, and |m| ≤ ℓ. For n = 2, ℓ can be only 0 or 1, so (2, 2, 0) is forbidden.",
"expl": "ℓ &lt; n and |m| ≤ ℓ.",
"bn": "n = 2 এর জন্য ℓ = 2 অনুমোদিত নয়, কারণ ℓ ≤ n − 1।"
},
{
"id": "QM147",
"topic": "qm",
"diff": 3,
"q": "A hydrogen atom in its n = 2 level is placed in a weak uniform electric field. Ignoring spin and fine structure, the first-order (linear) Stark effect splits the level into how many distinct energies?",
"opts": [
"1",
"2",
"3",
"4",
"5"
],
"ans": 2,
"solve": "The field mixes 2s and 2p(m = 0), giving shifts ±3eEa₀. The 2p states with m = ±1 are not shifted at first order. So there are 3 distinct energies, +3eEa₀, 0 (twice) and −3eEa₀.",
"expl": "Degenerate perturbation theory inside the n = 2 level. Only states with the same m mix.",
"bn": "n = 2 স্তরে রৈখিক স্টার্ক প্রভাবে 3টি ভিন্ন শক্তি পাওয়া যায়।"
},
{
"id": "QM148",
"topic": "qm",
"diff": 3,
"q": "An electron moves in the plane perpendicular to a uniform magnetic field B. Its allowed energies for that motion are (ω_c = eB/m)",
"opts": [
"ħω_c n",
"continuous, since the electron is free",
"ħω_c(n + 1/2)",
"ħω_c(n + 1/2)/2",
"ħω_c n²"
],
"ans": 2,
"solve": "In a suitable gauge the Hamiltonian becomes a harmonic oscillator of frequency ω_c. The Landau levels are E_n = ħω_c(n + 1/2), each highly degenerate.",
"expl": "A charged particle in a uniform B field has quantized Landau levels, like an oscillator.",
"bn": "চৌম্বক ক্ষেত্রে ইলেকট্রনের ল্যান্ডাউ স্তর E = ħω_c(n + 1/2)।"
},
{
"id": "QM149",
"topic": "qm",
"diff": 3,
"q": "Electrons pass on both sides of a long, thin, shielded solenoid and interfere on a screen. The electrons never enter the field region. As the flux Φ in the solenoid is increased, the interference pattern",
"opts": [
"does not change, since B = 0 along the paths",
"shifts, repeating each time Φ changes by h/e",
"shifts in proportion to B at the paths",
"loses contrast steadily",
"shifts, repeating each time Φ changes by h/(2e)"
],
"ans": 1,
"solve": "The two paths differ in phase by (e/ħ)∮A·dl = eΦ/ħ. The pattern returns to itself when eΦ/ħ changes by 2π, so when Φ changes by h/e. This is the Aharonov-Bohm effect.",
"expl": "The vector potential has physical effects through phases even where B = 0.",
"bn": "আহারোনভ-বোম প্রভাবে ফ্লাক্স h/e পরিমাণ বদলালে ব্যতিচার নকশা একবার পুনরাবৃত্তি হয়।"
},
{
"id": "QM150",
"topic": "qm",
"diff": 2,
"q": "A particle is confined to a ring of radius R. Its energy levels E_m = ħ²m²/(2MR²), with integer m, have degeneracy",
"opts": [
"2m + 1",
"m + 1",
"2 for all levels",
"1 for m = 0 and 2 for every m ≠ 0",
"1 for all levels"
],
"ans": 3,
"solve": "The states e^(imφ) and e^(−imφ) have the same energy but opposite angular momentum. Only m = 0 is single.",
"expl": "Motion clockwise and counterclockwise has the same energy.",
"bn": "বলয়ের কণার m ≠ 0 স্তর দ্বিগুণ অধঃপতিত, m = 0 স্তর একক।"
},
{
"id": "QM151",
"topic": "qm",
"diff": 3,
"q": "A harmonic oscillator of mass m and angular frequency ω is perturbed by H′ = λx⁴. The first-order shift of the ground-state energy is",
"opts": [
"3λħ²/(4m²ω²)",
"λħ/(2mω)",
"λħ²/(4m²ω²)",
"3λħ²/(2m²ω²)",
"0"
],
"ans": 0,
"solve": "For a Gaussian ⟨x⁴⟩ = 3⟨x²⟩². With ⟨x²⟩ = ħ/(2mω), ⟨x⁴⟩ = 3ħ²/(4m²ω²). So ΔE = 3λħ²/(4m²ω²).",
"expl": "For a Gaussian distribution the fourth moment is three times the square of the second.",
"bn": "λx⁴ বিক্ষোভে দোলকের ভূমি শক্তির প্রথম ক্রম সরণ 3λħ²/(4m²ω²)।"
},
{
"id": "QM152",
"topic": "qm",
"diff": 3,
"q": "A perturbation H′ = αδ(x − a/2) is added at the center of an infinite square well from x = 0 to x = a. The first-order energy shifts of the n = 1 and n = 2 levels are",
"opts": [
"2α/a for both",
"α/(2a) for n = 1 and α/a for n = 2",
"0 for n = 1 and 2α/a for n = 2",
"α/a for both",
"2α/a for n = 1 and 0 for n = 2"
],
"ans": 4,
"solve": "ΔE_n = α|ψ_n(a/2)|² = (2α/a) sin²(nπ/2). This is 2α/a for odd n and zero for even n, since even states have a node at the center.",
"expl": "A delta perturbation samples |ψ|² at one point.",
"bn": "কূপের কেন্দ্রে ডেল্টা বিক্ষোভে n = 1 স্তর 2α/a সরে, n = 2 স্তর সরে না।"
},
{
"id": "QM153",
"topic": "qm",
"diff": 2,
"q": "The bottom of an infinite square well (0 &lt; x &lt; a) is tilted by the perturbation H′ = εx. The first-order shift of the nth level is",
"opts": [
"εa/2 only for odd n",
"εa/n",
"εa/2 for every n",
"εa n²/2",
"zero for every n"
],
"ans": 2,
"solve": "ΔE_n = ε⟨x⟩. Every |ψ_n|² is symmetric about the center, so ⟨x⟩ = a/2 and ΔE_n = εa/2.",
"expl": "Symmetric probability densities put ⟨x⟩ at the center of the well.",
"bn": "কাত হওয়া কূপে প্রতিটি স্তরের প্রথম ক্রম সরণ εa/2।"
},
{
"id": "QM154",
"topic": "qm",
"diff": 3,
"q": "The variational method with the normalized trial function ψ = (2b/π)^(1/4) e^(−bx²) is applied to the attractive delta potential V = −αδ(x). The best variational energy is",
"opts": [
"−2mα²/(πħ²)",
"−mα²/(4ħ²)",
"−mα²/(πħ²)",
"−mα²/ħ²",
"−mα²/(2ħ²)"
],
"ans": 2,
"solve": "⟨T⟩ = ħ²b/(2m) and ⟨V⟩ = −α|ψ(0)|² = −α√(2b/π). Minimizing over b gives √b = √2 mα/(√π ħ²) and E = −mα²/(πħ²). This is above the exact value −mα²/(2ħ²), as it must be, since 1/π &lt; 1/2.",
"expl": "The variational energy lies above the true ground state.",
"bn": "গাউসীয় পরীক্ষণ ফাংশনে ডেল্টা বিভবের সেরা শক্তি −mα²/(πħ²), যা প্রকৃত মানের চেয়ে বেশি।"
},
{
"id": "QM155",
"topic": "qm",
"diff": 2,
"q": "In first-order perturbation theory for a degenerate energy level, the correct zeroth-order states are",
"opts": [
"the combinations that diagonalize H′ within the degenerate subspace",
"the states with the lowest energy",
"the states that make H′ zero",
"any basis of the degenerate subspace",
"the eigenstates of the unperturbed Hamiltonian outside the subspace"
],
"ans": 0,
"solve": "The first-order shifts are the eigenvalues of the matrix of H′ in the degenerate subspace, and the good states are its eigenvectors. Other bases make the nondegenerate formulas divide by zero.",
"expl": "Look for an operator that commutes with both H₀ and H′ to find the good states quickly.",
"bn": "অধঃপতিত স্তরে H′ কে উপস্থানে কর্ণীকরণ করে সঠিক শূন্য ক্রম অবস্থা পাওয়া যায়।"
},
{
"id": "QM156",
"topic": "qm",
"diff": 2,
"q": "According to Fermi's golden rule, the transition rate from a discrete state into a continuum of final states is proportional to",
"opts": [
"|⟨f|H′|i⟩|² times the density of final states",
"the time elapsed since the perturbation began",
"the square of the density of final states",
"|⟨f|H′|i⟩|² divided by the density of final states",
"|⟨f|H′|i⟩| times the density of final states"
],
"ans": 0,
"solve": "Γ = (2π/ħ)|⟨f|H′|i⟩|² ρ(E_f). The rate is constant in time, so the probability grows linearly.",
"expl": "The golden rule gives a constant rate, with the matrix element squared.",
"bn": "ফার্মির সোনালি নিয়মে উত্তরণ হার |⟨f|H′|i⟩|² ও চূড়ান্ত অবস্থার ঘনত্বের গুণফলের সমানুপাতিক।"
},
{
"id": "QM157",
"topic": "qm",
"diff": 3,
"q": "A tritium atom (Z = 1) in its ground state suddenly becomes a He⁺ ion (Z = 2) by beta decay. The probability that the electron ends up in the ground state of He⁺ is about",
"opts": [
"0.25",
"0.50",
"0.70",
"0.84",
"1.00"
],
"ans": 2,
"solve": "In the sudden approximation the wave function does not change. The overlap of 1s states with Z = 1 and Z = 2 is (2√(Z₁Z₂)/(Z₁ + Z₂))³ = (2√2/3)³. Its square is 512/729 ≈ 0.70.",
"expl": "In a sudden change, project the old state onto the new eigenstates.",
"bn": "আকস্মিক পরিবর্তনে ইলেকট্রন He⁺ এর ভূমি অবস্থায় থাকার সম্ভাবনা 512/729 ≈ 0.70।"
},
{
"id": "QM158",
"topic": "qm",
"diff": 2,
"q": "A system starts in the nth eigenstate of H(0). The Hamiltonian is then changed very slowly, with no level crossings. At the end the system is",
"opts": [
"in an equal superposition of all final eigenstates",
"in the ground state of the final Hamiltonian",
"in the nth eigenstate of the final Hamiltonian",
"in a state that depends on the total time taken",
"in the nth eigenstate of H(0)"
],
"ans": 2,
"solve": "This is the adiabatic theorem. A slow change keeps the system in the instantaneous eigenstate with the same label, apart from a phase.",
"expl": "Sudden changes keep the wave function, slow changes keep the quantum number.",
"bn": "অ্যাডিয়াবেটিক উপপাদ্য অনুযায়ী ধীর পরিবর্তনে সিস্টেম চূড়ান্ত n তম আইগেনঅবস্থায় থাকে।"
},
{
"id": "QM159",
"topic": "qm",
"diff": 3,
"q": "A two-state system has degenerate states |1⟩ and |2⟩ of energy E₀, coupled by a matrix element −Δ (Δ &gt; 0). It starts in |1⟩. The shortest time after which it is certainly in |2⟩ is",
"opts": [
"πħ/(2Δ)",
"πħ/(4Δ)",
"πħ/Δ",
"ħ/Δ",
"2πħ/Δ"
],
"ans": 0,
"solve": "The eigenstates (|1⟩ ± |2⟩)/√2 have energies E₀ ∓ Δ. The probability of |2⟩ is sin²(Δt/ħ), which first reaches 1 at t = πħ/(2Δ).",
"expl": "The system oscillates between the two states at the angular frequency set by the splitting 2Δ/ħ.",
"bn": "যুগ্মিত দুই-অবস্থা সিস্টেম t = πħ/(2Δ) সময়ে সম্পূর্ণ |2⟩ তে পৌঁছায়।"
},
{
"id": "QM160",
"topic": "qm",
"diff": 3,
"q": "In the WKB approximation, the bound-state energies in the potential V(x) = α|x| scale with quantum number n as",
"opts": [
"(n + 1/2)^(4/3)",
"(n + 1/2)^(2/3)",
"(n + 1/2)²",
"(n + 1/2)^(1/2)",
"(n + 1/2)"
],
"ans": 1,
"solve": "The quantization rule is ∮p dx = (n + 1/2)h. Here ∮p dx = 4∫₀^(E/α) √(2m(E − αx)) dx = (8√(2m)/(3α))E^(3/2). So E^(3/2) ∝ n + 1/2 and E ∝ (n + 1/2)^(2/3).",
"expl": "For V ∝ |x|^k, WKB gives E ∝ n^(2k/(k + 2)). k = 2 gives the oscillator, k → ∞ the square well.",
"bn": "V = α|x| বিভবে WKB অনুযায়ী শক্তি (n + 1/2)^(2/3) এর সমানুপাতিক।"
},
{
"id": "QM161",
"topic": "qm",
"diff": 2,
"q": "The WKB approximation is reliable when",
"opts": [
"the particle energy is close to a turning point",
"the potential has a discontinuous step",
"the potential changes quickly compared with the wavelength",
"the local de Broglie wavelength changes little over one wavelength",
"the quantum number is small"
],
"ans": 3,
"solve": "WKB needs |dλ/dx| ≪ 1, a slowly varying potential. It fails near classical turning points, where λ diverges, and needs connection formulas there. It gets better at large n.",
"expl": "WKB is a short-wavelength, semiclassical method.",
"bn": "স্থানীয় দ্য ব্রয় তরঙ্গদৈর্ঘ্য ধীরে বদলালে WKB পদ্ধতি নির্ভরযোগ্য।"
},
{
"id": "QM162",
"topic": "qm",
"diff": 3,
"q": "An electron tunnels out of a metal through a triangular barrier of height φ created by a uniform field F (V = φ − eFx above the Fermi energy). In the WKB approximation, if F is doubled, the logarithm of the tunneling probability, ln T,",
"opts": [
"is doubled in magnitude",
"grows by a factor of √2 in magnitude",
"is halved in magnitude",
"does not change",
"falls by a factor of 4 in magnitude"
],
"ans": 2,
"solve": "ln T ≈ −2∫κ dx with κ = √(2m(φ − eFx))/ħ from x = 0 to φ/(eF). The integral is (4√(2m)/(3ħeF))φ^(3/2), so ln T ∝ −1/F. Doubling F halves |ln T|, so T becomes √T, a huge increase.",
"expl": "Field emission depends exponentially on 1/F.",
"bn": "ত্রিভুজাকার বাধায় ক্ষেত্র দ্বিগুণ হলে ln T এর মান অর্ধেক হয়।"
},
{
"id": "QM163",
"topic": "qm",
"diff": 3,
"q": "A particle of mass m and energy E is incident on a repulsive delta barrier V = αδ(x). The transmission probability is",
"opts": [
"1 − e^(−2mα/ħ²)",
"1/(1 + 2ħ²E/(mα²))",
"e^(−mα²/(2ħ²E))",
"1/(1 + mα²/(2ħ²E))",
"mα²/(2ħ²E)"
],
"ans": 3,
"solve": "Match ψ at x = 0 and the jump in ψ′ = (2mα/ħ²)ψ(0). This gives the reflection amplitude r = −iβ/(1 + iβ) with β = mα/(ħ²k). T = 1/(1 + β²) = 1/(1 + mα²/(2ħ²E)).",
"expl": "High energy goes through, low energy reflects. The same T holds for the attractive delta.",
"bn": "ডেল্টা বাধায় সঞ্চালন সম্ভাবনা T = 1/(1 + mα²/(2ħ²E))।"
},
{
"id": "QM164",
"topic": "qm",
"diff": 2,
"q": "A particle of energy E meets a potential step of height V₀ &gt; E. Inside the step, the wave function decays over a characteristic length (for the amplitude) of",
"opts": [
"ħ/√(2mE)",
"ħ/√(2mV₀)",
"√(2m(V₀ − E))/ħ",
"ħ/√(2m(V₀ − E))",
"h/√(2m(V₀ − E))"
],
"ans": 3,
"solve": "Inside, ψ ∝ e^(−κx) with κ = √(2m(V₀ − E))/ħ. The amplitude falls by 1/e over 1/κ = ħ/√(2m(V₀ − E)). The reflection is total, R = 1.",
"expl": "Evanescent penetration is short when the particle is heavy or the barrier is high.",
"bn": "ধাপের ভেতরে তরঙ্গফাংশন ħ/√(2m(V₀ − E)) দৈর্ঘ্যে ক্ষয়প্রাপ্ত হয়।"
},
{
"id": "QM165",
"topic": "qm",
"diff": 2,
"q": "A particle with kinetic energy E moves toward a sudden drop in potential of depth V₀ = 3E. The probability that it is reflected is",
"opts": [
"0",
"1/9",
"1/4",
"1/3",
"4/9"
],
"ans": 1,
"solve": "k₂/k₁ = √((E + V₀)/E) = 2. R = ((k₁ − k₂)/(k₁ + k₂))² = (1/3)² = 1/9. Classically the particle would never reflect.",
"expl": "Quantum waves reflect at any sudden change in k, even a downward step.",
"bn": "নিচের দিকে ধাপেও কোয়ান্টাম কণার প্রতিফলন সম্ভাবনা আছে, এখানে 1/9।"
},
{
"id": "QM166",
"topic": "qm",
"diff": 2,
"q": "In the first Born approximation, the scattering amplitude f(θ) is proportional to",
"opts": [
"the Fourier transform of the potential at the momentum transfer",
"the derivative of the potential at the classical turning point",
"the square of the potential",
"the integral of the potential over all space only",
"the potential at the origin"
],
"ans": 0,
"solve": "f(q) = −(m/(2πħ²))∫ e^(−iq·r)V(r) d³r, with ħq the momentum transfer. It is the Fourier transform of V.",
"expl": "Born scattering maps the potential into momentum space.",
"bn": "প্রথম বর্ন আসন্নতায় বিক্ষেপ বিস্তার বিভবের ফুরিয়ার রূপান্তরের সমানুপাতিক।"
},
{
"id": "QM167",
"topic": "qm",
"diff": 3,
"q": "In the Born approximation, the Yukawa potential V(r) = V₀e^(−μr)/r gives a scattering amplitude proportional to (q is the momentum transfer, q = 2k sin(θ/2))",
"opts": [
"1/q²",
"q²/(μ² + q²)",
"1/(μ + q)",
"e^(−μq)",
"1/(μ² + q²)"
],
"ans": 4,
"solve": "∫ e^(−iq·r) e^(−μr)/r d³r = 4π/(μ² + q²). Setting μ → 0 gives the Coulomb 1/q², which leads to the Rutherford 1/sin⁴(θ/2) cross section.",
"expl": "The screened Coulomb potential gives a Lorentzian in q.",
"bn": "ইউকাওয়া বিভবের বর্ন বিস্তার 1/(μ² + q²) এর সমানুপাতিক।"
},
{
"id": "QM168",
"topic": "qm",
"diff": 2,
"q": "A short-range potential scatters particles of very low energy (ka ≪ 1, a = range). The angular distribution of the scattered particles is",
"opts": [
"isotropic, because only the s-wave (ℓ = 0) contributes",
"peaked forward, because the p-wave dominates",
"proportional to 1/sin⁴(θ/2)",
"zero at 90°",
"proportional to cos²θ"
],
"ans": 0,
"solve": "Partial waves with ℓ ≥ 1 are kept out of the potential by the centrifugal barrier at low energy, with phase shifts δ_ℓ ∝ (ka)^(2ℓ + 1). Only ℓ = 0 survives, and it has no angular dependence.",
"expl": "At low energy, s-wave scattering dominates and is isotropic.",
"bn": "খুব কম শক্তিতে কেবল s তরঙ্গ বিক্ষেপ ঘটে, তাই বিক্ষেপ সমদৈশিক।"
},
{
"id": "QM169",
"topic": "qm",
"diff": 3,
"q": "Very slow particles (ka ≪ 1) scatter from an impenetrable hard sphere of radius a. The total cross section is",
"opts": [
"8πa²",
"πa²/4",
"4πa²",
"πa²",
"2πa²"
],
"ans": 2,
"solve": "For ℓ = 0 the wave must vanish at r = a, so the phase shift is δ₀ = −ka. σ = (4π/k²)sin²δ₀ ≈ 4πa², four times the geometric cross section.",
"expl": "Quantum low-energy scattering from a hard sphere gives 4πa², not πa².",
"bn": "খুব কম শক্তিতে কঠিন গোলকের মোট বিক্ষেপ প্রস্থচ্ছেদ 4πa², জ্যামিতিক মানের চার গুণ।"
},
{
"id": "QM170",
"topic": "qm",
"diff": 2,
"q": "In Rutherford (Coulomb) scattering, the ratio of the differential cross section at 90° to that at 60° is",
"opts": [
"1/16",
"1/4",
"1/2",
"2",
"4"
],
"ans": 1,
"solve": "dσ/dΩ ∝ 1/sin⁴(θ/2). At 60°, sin 30° = 1/2, giving 16. At 90°, sin 45° = 1/√2, giving 4. The ratio is 4/16 = 1/4.",
"expl": "The Rutherford cross section falls steeply with angle.",
"bn": "রাদারফোর্ড বিক্ষেপে 90° ও 60° এর প্রস্থচ্ছেদের অনুপাত 1/4।"
},
{
"id": "QM171",
"topic": "qm",
"diff": 3,
"q": "The optical theorem relates the total scattering cross section to",
"opts": [
"the integral of the potential",
"the real part of the backward scattering amplitude",
"the square of the s-wave phase shift",
"the number of bound states of the potential",
"the imaginary part of the forward scattering amplitude"
],
"ans": 4,
"solve": "σ_tot = (4π/k) Im f(0). It follows from probability conservation. The scattered wave must remove flux from the forward direction by interfering with the incident wave.",
"expl": "Flux conservation links the forward amplitude to total loss from the beam.",
"bn": "অপটিক্যাল উপপাদ্য অনুযায়ী মোট প্রস্থচ্ছেদ সম্মুখ বিক্ষেপ বিস্তারের কাল্পনিক অংশের সাথে যুক্ত।"
},
{
"id": "QM172",
"topic": "qm",
"diff": 2,
"q": "Two identical spinless bosons are in a one-dimensional infinite square well with single-particle energies Eₙ = n²E₁. The energy of the first excited state of the pair is",
"opts": [
"2E₁",
"4E₁",
"5E₁",
"8E₁",
"10E₁"
],
"ans": 2,
"solve": "The ground state puts both in n = 1, 2E₁. The first excited state puts one in n = 1 and one in n = 2, with symmetric spatial wave function, giving E₁ + 4E₁ = 5E₁.",
"expl": "Bosons may share a level. The first excitation lifts one particle.",
"bn": "দুটি স্পিনহীন বোসনের প্রথম উত্তেজিত অবস্থার শক্তি E₁ + 4E₁ = 5E₁।"
},
{
"id": "QM173",
"topic": "qm",
"diff": 2,
"q": "Two identical particles are in an antisymmetric spatial state ψ(x₁, x₂) = −ψ(x₂, x₁). The probability density for finding both at the same position",
"opts": [
"is twice that for distinguishable particles",
"is largest",
"depends only on the spin state",
"equals that for distinguishable particles",
"is zero"
],
"ans": 4,
"solve": "Setting x₁ = x₂ = x gives ψ(x, x) = −ψ(x, x), so ψ(x, x) = 0.",
"expl": "An antisymmetric spatial function vanishes at coincident points.",
"bn": "প্রতিসম-বিরোধী স্থানিক অবস্থায় দুই কণার একই স্থানে থাকার সম্ভাবনা শূন্য।"
},
{
"id": "QM174",
"topic": "qm",
"diff": 3,
"q": "Two non-interacting particles occupy two different orthogonal single-particle states. Compared with distinguishable particles, the mean square separation ⟨(x₁ − x₂)²⟩ is",
"opts": [
"larger for bosons and smaller for fermions",
"smaller for identical bosons and larger for identical fermions (spatially antisymmetric)",
"smaller for both bosons and fermions",
"larger for both bosons and fermions",
"the same in all three cases"
],
"ans": 1,
"solve": "⟨(x₁ − x₂)²⟩ = ⟨x²⟩_a + ⟨x²⟩_b − 2⟨x⟩_a⟨x⟩_b ∓ 2|⟨x⟩_ab|², with − for the symmetric and + for the antisymmetric spatial state. Bosons bunch and fermions spread apart. This is the exchange effect.",
"expl": "Symmetrization produces an effective exchange attraction or repulsion.",
"bn": "অভিন্ন বোসন কাছাকাছি থাকে এবং স্থানিকভাবে প্রতিসম-বিরোধী ফার্মিয়ন দূরে থাকে।"
},
{
"id": "QM175",
"topic": "qm",
"diff": 3,
"q": "Three identical non-interacting spin-½ fermions are in a three-dimensional isotropic harmonic oscillator of angular frequency ω. The ground-state energy is",
"opts": [
"7ħω/2",
"9ħω/2",
"11ħω/2",
"13ħω/2",
"15ħω/2"
],
"ans": 2,
"solve": "The N = 0 level (3ħω/2) holds two fermions with opposite spins. The third goes into N = 1 (5ħω/2). Total 2 × 3/2 + 5/2 = 11/2 times ħω.",
"expl": "Fill levels from the bottom, two spin states per spatial orbital.",
"bn": "তিনটি স্পিন-½ ফার্মিয়নের ভূমি শক্তি 2 × (3/2)ħω + (5/2)ħω = 11ħω/2।"
},
{
"id": "QM176",
"topic": "qm",
"diff": 2,
"q": "Six identical non-interacting spin-3/2 fermions are in a one-dimensional infinite square well with Eₙ = n²E₁. The ground-state energy is",
"opts": [
"6E₁",
"12E₁",
"14E₁",
"19E₁",
"28E₁"
],
"ans": 1,
"solve": "Spin 3/2 has 4 spin states, so each level holds 4 particles. Four go into n = 1 (4E₁) and two into n = 2 (2 × 4E₁). Total 12E₁. For spin ½ it would be 28E₁.",
"expl": "The number of particles per spatial level is 2s + 1.",
"bn": "স্পিন-3/2 হওয়ায় প্রতি স্তরে 4টি কণা থাকে, মোট ভূমি শক্তি 12E₁।"
},
{
"id": "QM177",
"topic": "qm",
"diff": 3,
"q": "Two identical spin-1 particles are in the same spatial orbital. The allowed values of the total spin S are",
"opts": [
"S = 0 and S = 1",
"S = 0 and S = 2",
"S = 0, 1 and 2",
"S = 2 only",
"S = 1 only"
],
"ans": 1,
"solve": "Spin-1 particles are bosons, so the total state must be symmetric. The spatial part is symmetric, so the spin part must be symmetric too. For two spin-1 particles the S = 2 and S = 0 states are symmetric and S = 1 is antisymmetric.",
"expl": "For two equal spins s, the state with total S has exchange symmetry (−1)^(2s − S).",
"bn": "একই কক্ষকে দুটি স্পিন-1 বোসনের মোট স্পিন কেবল 0 বা 2 হতে পারে।"
},
{
"id": "QM178",
"topic": "qm",
"diff": 2,
"q": "The wave function ψ(x) = A/(x² + a²), for all real x, is normalized when A equals",
"opts": [
"√(a³/π)",
"a/√π",
"√(2a³/π)",
"√(a/π)",
"√(2a/π)"
],
"ans": 2,
"solve": "∫ dx/(x² + a²)² over all x equals π/(2a³). So A²π/(2a³) = 1 and A = √(2a³/π).",
"expl": "Units check. A must have units of length^(3/2) so that |ψ|² has units of 1/length.",
"bn": "ψ = A/(x² + a²) নরমালাইজ করলে A = √(2a³/π)।"
},
{
"id": "QM179",
"topic": "qm",
"diff": 3,
"q": "A particle has the normalized wave function ψ(x) = (1/√a) e^(−|x|/a). The expectation value ⟨p²⟩ is",
"opts": [
"ħ²/a²",
"2ħ²/a²",
"ħ²/(2a²)",
"infinite, because of the cusp at x = 0",
"0"
],
"ans": 0,
"solve": "⟨p²⟩ = ħ²∫|ψ′|² dx. Here |ψ′| = |ψ|/a everywhere except x = 0, so ⟨p²⟩ = (ħ²/a²)∫|ψ|² dx = ħ²/a². The cusp adds a delta in ψ″, which the −ψ*ψ″ form picks up, giving the same finite result.",
"expl": "Use ∫|ψ′|² for ⟨p²⟩/ħ², which avoids handling the delta function in ψ″.",
"bn": "ψ = e^(−|x|/a)/√a তরঙ্গফাংশনে ⟨p²⟩ = ħ²/a²।"
},
{
"id": "QM180",
"topic": "qm",
"diff": 3,
"q": "The normalized function ψ = √(30/a⁵) x(a − x) describes a particle in an infinite square well from 0 to a. A measurement of the energy gives the ground-state value E₁ with probability",
"opts": [
"0.50",
"0.81",
"0.90",
"0.97",
"0.999"
],
"ans": 4,
"solve": "c₁ = ∫ √(2/a) sin(πx/a) √(30/a⁵) x(a − x) dx = √60 (4/π³) = 8√15/π³. So |c₁|² = 960/π⁶ ≈ 0.9986.",
"expl": "A parabola is very close in shape to the ground-state sine.",
"bn": "x(a − x) অবস্থায় ভূমি শক্তি মাপার সম্ভাবনা 960/π⁶ ≈ 0.999।"
},
{
"id": "QM181",
"topic": "qm",
"diff": 1,
"q": "A free-particle momentum eigenstate ψ = e^(ikx) over all space",
"opts": [
"has zero momentum uncertainty and zero position uncertainty",
"has a probability density that oscillates in x",
"is an energy eigenstate only if k = 0",
"cannot be normalized, so it is an idealization of a wave packet",
"is normalized with A = 1"
],
"ans": 3,
"solve": "|ψ|² = 1 everywhere, so ∫|ψ|² dx diverges. Physical states are wave packets built from such plane waves.",
"expl": "Plane waves are not in the Hilbert space, but they are useful as a basis.",
"bn": "মুক্ত কণার ভরবেগ আইগেনঅবস্থা e^(ikx) নরমালাইজ করা যায় না।"
},
{
"id": "QM182",
"topic": "qm",
"diff": 1,
"q": "An energy measurement on a particle gives E₂. An identical measurement is made immediately afterward. The second result is",
"opts": [
"zero",
"the expectation value of H",
"E₁ or E₂ with equal probability",
"any eigenvalue, with the original probabilities",
"E₂ with certainty"
],
"ans": 4,
"solve": "The first measurement collapses the state onto the E₂ eigenstate. Measured again at once, it gives E₂ with certainty. Energy eigenstates are stationary, so this even holds later.",
"expl": "A measurement leaves the system in an eigenstate of the measured observable.",
"bn": "শক্তি মাপার পরপরই আবার মাপলে নিশ্চিতভাবে একই মান E₂ পাওয়া যায়।"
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
"nRT",
"equal to the work done",
"negative",
"zero",
"equal to the heat added"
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
"nRT ln(1/2)",
"2nRT",
"nRT ln 2",
"nRT/2"
],
"ans": 3,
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
"nR ln 2",
"0",
"2nR",
"nR/2"
],
"ans": 1,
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
"T is unchanged and S decreases",
"T rises and S is unchanged",
"T and S are unchanged",
"T falls and S increases",
"T is unchanged and S increases"
],
"ans": 4,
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
"R/2",
"3R",
"3R/2",
"R"
],
"ans": 3,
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
"doubles",
"quadruples",
"halves",
"is unchanged",
"increases 16 times"
],
"ans": 0,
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
"v_rms &lt; ⟨v⟩ &lt; v_p",
"⟨v⟩ &lt; v_p &lt; v_rms",
"v_p &lt; ⟨v⟩ &lt; v_rms",
"v_p = ⟨v⟩ = v_rms",
"v_p &lt; v_rms &lt; ⟨v⟩"
],
"ans": 2,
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
"e^(−ΔE/kT)",
"1 − ΔE/kT",
"e^(ΔE/kT)",
"kT/ΔE",
"ΔE/kT"
],
"ans": 0,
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
"ε e^(−ε/kT)",
"ε/(e^(ε/kT) + 1)",
"kT",
"ε/2"
],
"ans": 2,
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
"S = k ln Ω",
"S = kΩ",
"S = Ω/k",
"S = k e^Ω",
"S = −k Ω ln Ω"
],
"ans": 0,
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
"quadruples",
"doubles",
"increases 16 times",
"increases 8 times",
"is unchanged"
],
"ans": 2,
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
"u/2",
"u",
"u/3",
"2u/3",
"3u"
],
"ans": 2,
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
"0",
"e⁻¹",
"1",
"1/4"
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
"1/(e^((E − μ)/kT) − 1)",
"kT/(E − μ)",
"1/(e^((E − μ)/kT) + 1)",
"e^(−(E − μ)/kT)",
"1/(e^(E/kT))"
],
"ans": 0,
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
"has all electrons in the lowest state",
"has zero total energy",
"fills all states up to the Fermi energy",
"has a Maxwell distribution",
"has no electrons in motion"
],
"ans": 2,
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
"e^(−1/T)",
"constant",
"T³",
"T",
"T²"
],
"ans": 2,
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
"dP/dT = LΔV/T",
"dP/dT = LT/ΔV",
"dP/dT = L/(TΔV)",
"dP/dT = L/T",
"dP/dT = TΔV/L"
],
"ans": 2,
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
"C_P = C_V",
"C_P/C_V = R",
"C_P − C_V = R",
"C_P + C_V = R",
"C_V − C_P = R"
],
"ans": 2,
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
"the number density times the collision cross section",
"the molecular mass",
"the molecular speed",
"temperature only",
"the container volume"
],
"ans": 0,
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
"is halved",
"doubles",
"is quartered",
"is unchanged",
"quadruples"
],
"ans": 0,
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
"Helmholtz free energy F = U − TS",
"entropy S",
"Gibbs free energy G",
"internal energy U",
"enthalpy H"
],
"ans": 0,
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
"H",
"U",
"G = H − TS",
"S",
"F"
],
"ans": 2,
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
"(∂S/∂P)_T = −(∂V/∂T)_P",
"(∂S/∂V)_T = (∂P/∂T)_V",
"(∂T/∂P)_S = (∂V/∂S)_P",
"(∂T/∂V)_S = −(∂P/∂S)_V",
"(∂S/∂T)_V = (∂P/∂V)_T"
],
"ans": 1,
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
"stays the same",
"drops to zero",
"decreases",
"increases",
"first decreases then increases"
],
"ans": 3,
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
"nRΔT",
"zero",
"PV",
"nR ln 2",
"nC_VΔT"
],
"ans": 1,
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
"½kT",
"kT",
"3/2 kT",
"0",
"3kT"
],
"ans": 1,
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
"T",
"e^(−1/T)",
"1/T",
"constant",
"T²"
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
"R/2",
"4R ln 2",
"2R ln 2"
],
"ans": 4,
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
"hf",
"0",
"infinite",
"kT",
"−kT"
],
"ans": 1,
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
"ε/4",
"∞",
"0",
"ε/2",
"ε"
],
"ans": 3,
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
"the finite volume of the molecules",
"attractive forces between molecules",
"molecular rotation",
"the container walls",
"quantum effects"
],
"ans": 0,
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
"⅓nmv²",
"⅔nmv²",
"½nmv²",
"nmv²",
"nmv"
],
"ans": 0,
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
"approaches 3R",
"goes to zero exponentially",
"is constant",
"becomes negative",
"diverges"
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
"the first law",
"the third law",
"Newton's law of cooling"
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
"does not change",
"drops to absolute zero",
"rises",
"oscillates",
"falls"
],
"ans": 0,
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
"approaches a constant (taken as zero)",
"becomes negative",
"equals k ln 2",
"diverges",
"equals the heat capacity"
],
"ans": 0,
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
"the heat absorbed",
"the net work done in one cycle",
"the change in internal energy",
"the entropy change"
],
"ans": 2,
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
"include spin",
"account for interactions",
"make the energy extensive",
"normalize probabilities to 1",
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
"C = ⟨ΔE²⟩/(kT²)",
"C = ⟨E⟩/T",
"C = kT²/⟨ΔE²⟩",
"C = k⟨ΔE²⟩",
"C = ⟨ΔE²⟩"
],
"ans": 0,
"solve": "⟨ΔE²⟩ = kT²C_V.",
"expl": "A response (heat capacity) is linked to fluctuations: fluctuation-dissipation idea.",
"bn": "ক্যানোনিকাল এনসেম্বলে তাপধারকত্ব ও শক্তির ওঠানামার সম্পর্ক C = ⟨ΔE²⟩/(kT²)।"
},
{
"id": "TH54",
"topic": "th",
"diff": 2,
"q": "A monatomic ideal gas is compressed reversibly and adiabatically to one-eighth of its initial volume. The final pressure divided by the initial pressure is",
"opts": [
"4",
"8",
"16",
"18",
"32"
],
"ans": 4,
"solve": "For a reversible adiabat PV^γ = constant, with γ = 5/3 for a monatomic gas. So P_f/P_i = 8^(5/3) = (2³)^(5/3) = 2⁵ = 32.",
"expl": "4 is the temperature ratio (TV^(γ−1) = constant) and 8 would be the isothermal answer.",
"bn": "এক-পরমাণুক আদর্শ গ্যাসকে রুদ্ধতাপীয়ভাবে আয়তনের 1/8 অংশে সংকুচিত করলে চাপ 8^(5/3) = 32 গুণ হয়।"
},
{
"id": "TH55",
"topic": "th",
"diff": 2,
"q": "Two moles of a monatomic ideal gas expand reversibly and adiabatically, and the temperature falls from 400 K to 300 K. The work done by the gas is about (R ≈ 8.3 J/(mol·K))",
"opts": [
"0",
"830 J",
"1.7 kJ",
"2.5 kJ",
"4.2 kJ"
],
"ans": 3,
"solve": "No heat flows, so W = −ΔU = n C_V (T_i − T_f) = 2 × (3/2)(8.3)(100) ≈ 2.5 × 10³ J.",
"expl": "Adiabatic work comes only from internal energy. Use C_V, not C_P (4.2 kJ) or R (1.7 kJ).",
"bn": "রুদ্ধতাপীয় প্রসারণে কাজ = অন্তর্নিহিত শক্তির হ্রাস = n C_V ΔT ≈ 2.5 kJ।"
},
{
"id": "TH56",
"topic": "th",
"diff": 3,
"q": "Two Carnot engines run in series. The first takes heat from a reservoir at 900 K and rejects it to an intermediate reservoir at temperature T. The second takes that heat and rejects heat to a reservoir at 400 K. If the two engines have equal efficiencies, T is",
"opts": [
"600 K",
"625 K",
"650 K",
"675 K",
"700 K"
],
"ans": 0,
"solve": "Equal efficiencies mean 1 − T/900 = 1 − 400/T. So T² = 900 × 400 = 360000 and T = 600 K.",
"expl": "Equal efficiency gives the geometric mean. Equal work would give the arithmetic mean (650 K).",
"bn": "দুটি কার্নো ইঞ্জিনের দক্ষতা সমান হলে মধ্যবর্তী তাপমাত্রা জ্যামিতিক গড় √(900 × 400) = 600 K।"
},
{
"id": "TH57",
"topic": "th",
"diff": 3,
"q": "Two identical blocks, each with constant heat capacity C, start at temperatures T₁ and T₂. They are placed in thermal contact inside an insulated box and reach equilibrium. The total entropy change is",
"opts": [
"C ln[(T₁ + T₂)²/(4T₁T₂)]",
"0",
"C ln[(T₁ + T₂)/(2T₁T₂)]",
"C (T₁ − T₂)²/(T₁T₂)",
"C ln(T₂/T₁)"
],
"ans": 0,
"solve": "The final temperature is T_f = (T₁ + T₂)/2. Each block has ΔS = C ln(T_f/T_i). The sum is C ln[T_f²/(T₁T₂)] = C ln[(T₁ + T₂)²/(4T₁T₂)].",
"expl": "The result is positive because the arithmetic mean exceeds the geometric mean. The last option is not dimensionless inside the log.",
"bn": "দুটি একই রকম বস্তু তাপীয় সাম্যে এলে মোট এনট্রপি পরিবর্তন C ln[(T₁ + T₂)²/(4T₁T₂)], যা সর্বদা ধনাত্মক।"
},
{
"id": "TH58",
"topic": "th",
"diff": 2,
"q": "n moles of a monatomic ideal gas are heated at constant pressure from temperature T to 2T. The entropy change of the gas is",
"opts": [
"(5/2)nR",
"(3/2)nR ln 2",
"(3/2)nR ln 4",
"(5/2)nR ln 2",
"nR ln 2"
],
"ans": 3,
"solve": "At constant pressure dS = n C_P dT/T, so ΔS = n C_P ln 2 with C_P = 5R/2.",
"expl": "Constant volume would use C_V = 3R/2. Constant pressure uses C_P = C_V + R.",
"bn": "স্থির চাপে তাপমাত্রা দ্বিগুণ করলে এনট্রপি পরিবর্তন n C_P ln 2 = (5/2)nR ln 2।"
},
{
"id": "TH59",
"topic": "th",
"diff": 3,
"q": "N independent spin-1/2 particles, each with magnetic moment μ, sit in a magnetic field B at temperature T. Each moment can point only parallel or antiparallel to B. The total magnetization is",
"opts": [
"Nμ coth(μB/kT)",
"Nμ²B/kT",
"Nμ e^(−μB/kT)",
"Nμ tanh(μB/kT)",
"Nμ"
],
"ans": 3,
"solve": "The two energies are ∓μB. The mean moment is μ(e^x − e^(−x))/(e^x + e^(−x)) = μ tanh x with x = μB/kT.",
"expl": "For small x, tanh x ≈ x gives Curie's law Nμ²B/kT. For large x the moments saturate at Nμ.",
"bn": "দুই-অবস্থার স্পিন চুম্বকের চুম্বকায়ন Nμ tanh(μB/kT)। দুর্বল ক্ষেত্রে এটি কুরির সূত্র দেয়।"
},
{
"id": "TH60",
"topic": "th",
"diff": 2,
"q": "A system consists of N independent particles, each with two nondegenerate energy levels 0 and ε. As T → ∞, the entropy of the system approaches",
"opts": [
"Nk ln 2",
"0",
"Nk",
"Nk ln N",
"2Nk"
],
"ans": 0,
"solve": "At very high temperature both levels are equally likely. Each particle then has 2 equally likely states, so S = k ln 2ᴺ = Nk ln 2.",
"expl": "Entropy of a system with a finite number of states per particle stays bounded.",
"bn": "অসীম তাপমাত্রায় প্রতিটি কণার দুটি অবস্থা সমান সম্ভাব্য, তাই এনট্রপি Nk ln 2।"
},
{
"id": "TH61",
"topic": "th",
"diff": 2,
"q": "A collection of two-level atoms has more atoms in the upper level than in the lower level (population inversion). In statistical mechanics this state is described by",
"opts": [
"a temperature of exactly 0 K",
"a negative absolute temperature, hotter than any positive temperature",
"a negative absolute temperature, colder than any positive temperature",
"an infinite positive temperature",
"a very small positive temperature"
],
"ans": 1,
"solve": "The Boltzmann ratio N_upper/N_lower = e^(−ε/kT) exceeds 1 only if T &lt; 0. Heat flows from such a system to any system at positive temperature, so it is hotter.",
"expl": "Temperature order from cold to hot is +0 K, …, +∞, −∞, …, −0 K.",
"bn": "জনসংখ্যা উল্টানো অবস্থা ঋণাত্মক পরম তাপমাত্রা নির্দেশ করে, যা যেকোনো ধনাত্মক তাপমাত্রার চেয়ে বেশি গরম।"
},
{
"id": "TH62",
"topic": "th",
"diff": 2,
"q": "Treat the atmosphere as isothermal at 300 K and made of N₂ (molecular mass 28 u). The height over which the density falls by a factor of e is about (k = 1.38 × 10⁻²³ J/K, 1 u = 1.66 × 10⁻²⁷ kg, g = 9.8 m/s²)",
"opts": [
"0.09 km",
"0.3 km",
"0.9 km",
"3 km",
"9 km"
],
"ans": 4,
"solve": "Boltzmann factor e^(−mgh/kT) gives scale height H = kT/(mg). kT ≈ 4.1 × 10⁻²¹ J and mg ≈ 28 × 1.66 × 10⁻²⁷ × 9.8 ≈ 4.6 × 10⁻²⁵ N. So H ≈ 9 × 10³ m.",
"expl": "The barometric formula is just the Boltzmann distribution in a gravitational field.",
"bn": "সমতাপীয় বায়ুমণ্ডলের স্কেল উচ্চতা kT/(mg) ≈ 9 km।"
},
{
"id": "TH63",
"topic": "th",
"diff": 2,
"q": "One mole of helium and one mole of nitrogen (N₂) are mixed at room temperature. Treating both as ideal gases, the molar heat capacity at constant volume of the mixture (per mole of mixture) is",
"opts": [
"3R/2",
"2R",
"5R/2",
"3R",
"4R"
],
"ans": 1,
"solve": "Total C_V = (3/2)R + (5/2)R = 4R for 2 moles, so 2R per mole.",
"expl": "Heat capacities of ideal gases simply add. Divide by the total number of moles.",
"bn": "এক মোল হিলিয়াম ও এক মোল নাইট্রোজেনের মিশ্রণের প্রতি মোলে C_V = 4R/2 = 2R।"
},
{
"id": "TH64",
"topic": "th",
"diff": 3,
"q": "For a two-dimensional gas of free electrons at T = 0, the areal number density is doubled. The Fermi energy is multiplied by",
"opts": [
"2^(1/3)",
"2^(1/2)",
"2^(2/3)",
"2",
"2^(3/2)"
],
"ans": 3,
"solve": "In 2D the number of states inside a Fermi circle is ∝ k_F² ∝ E_F. So n ∝ E_F and E_F doubles.",
"expl": "Fermi energy scales as n^(2/d). In 3D it is n^(2/3), in 2D it is n.",
"bn": "দ্বিমাত্রিক ইলেকট্রন গ্যাসে E_F ∝ n, তাই ঘনত্ব দ্বিগুণ হলে ফার্মি শক্তিও দ্বিগুণ।"
},
{
"id": "TH65",
"topic": "th",
"diff": 2,
"q": "In a three-dimensional ideal Fermi gas at T = 0, the average kinetic energy per particle is",
"opts": [
"E_F/2",
"2E_F/3",
"3E_F/4",
"3E_F/5",
"E_F"
],
"ans": 3,
"solve": "The density of states is ∝ E^(1/2). ⟨E⟩ = ∫E·E^(1/2) dE / ∫E^(1/2) dE from 0 to E_F = (2/5)/(2/3) E_F = 3E_F/5.",
"expl": "In 3D the states are weighted toward the top of the Fermi sea, so ⟨E⟩ is above E_F/2.",
"bn": "ত্রিমাত্রিক ফার্মি গ্যাসে T = 0 তে প্রতি কণার গড় শক্তি 3E_F/5।"
},
{
"id": "TH66",
"topic": "th",
"diff": 3,
"q": "A cavity filled with blackbody radiation expands slowly and adiabatically until its volume is 8 times larger. The temperature becomes how many times its initial value?",
"opts": [
"1/8",
"1/4",
"1/(2√2)",
"1/2",
"1/∛2"
],
"ans": 3,
"solve": "Photon gas entropy S ∝ VT³. Reversible adiabatic means S constant, so T ∝ V^(−1/3) = 8^(−1/3) = 1/2.",
"expl": "This is why the CMB temperature falls as 1/a while the universe expands.",
"bn": "কৃষ্ণবস্তু বিকিরণের রুদ্ধতাপীয় প্রসারণে VT³ ধ্রুব, তাই আয়তন 8 গুণ হলে তাপমাত্রা অর্ধেক হয়।"
},
{
"id": "TH67",
"topic": "th",
"diff": 2,
"q": "A system has a nondegenerate ground level and an excited level that is 3-fold degenerate. As T → ∞, the probability of finding the system in the excited level approaches",
"opts": [
"1/4",
"1/3",
"1/2",
"2/3",
"3/4"
],
"ans": 4,
"solve": "P_exc = 3e^(−ε/kT)/(1 + 3e^(−ε/kT)). As T → ∞ the exponential → 1, so P_exc → 3/4.",
"expl": "At infinite temperature every single state is equally likely, so count states, not levels.",
"bn": "অসীম তাপমাত্রায় প্রতিটি অবস্থা সমান সম্ভাব্য, তাই 3-গুণ অপভ্রষ্ট উত্তেজিত স্তরের সম্ভাবনা 3/4।"
},
{
"id": "TH68",
"topic": "th",
"diff": 2,
"q": "Ice is less dense than liquid water. According to the Clausius-Clapeyron equation, increasing the pressure on ice at 0 °C",
"opts": [
"does not change its melting temperature",
"raises its melting temperature",
"turns it directly into vapor",
"lowers its melting temperature",
"makes the latent heat of fusion negative"
],
"ans": 3,
"solve": "dP/dT = L/(TΔV). On melting L &gt; 0 but ΔV = V_liquid − V_ice &lt; 0. The slope is negative, so higher P means lower melting T.",
"expl": "Water is unusual. Most substances expand on melting and their melting point rises with pressure.",
"bn": "বরফ পানির চেয়ে কম ঘন, তাই চাপ বাড়ালে বরফের গলনাঙ্ক কমে।"
},
{
"id": "TH69",
"topic": "th",
"diff": 2,
"q": "A dye molecule diffusing in water moves a root-mean-square distance of 1 mm in 1 s. The time for its rms displacement to reach 1 cm is about",
"opts": [
"100 s",
"300 s",
"1000 s",
"3000 s",
"10⁴ s"
],
"ans": 0,
"solve": "For a random walk x_rms ∝ √t, so t ∝ x². Ten times the distance takes 100 times as long.",
"expl": "Diffusion is slow over long distances because time grows as distance squared.",
"bn": "ব্যাপনে দূরত্ব √t এর সমানুপাতিক, তাই 10 গুণ দূরত্বে 100 গুণ সময় লাগে।"
},
{
"id": "TH70",
"topic": "th",
"diff": 2,
"q": "An ideal gas has number density n and mean molecular speed ⟨v⟩. The number of molecules striking a unit area of the container wall per unit time is",
"opts": [
"n⟨v⟩/4",
"n⟨v⟩/3",
"n⟨v⟩/2",
"n⟨v⟩",
"n⟨v⟩/6"
],
"ans": 0,
"solve": "Average n v cos θ over the hemisphere of directions moving toward the wall. ∫cos θ sin θ dθ dφ/(4π) over the hemisphere = 1/4.",
"expl": "The naive \"one sixth move toward each wall\" picture gives 1/6, which is wrong for a Maxwell distribution.",
"bn": "দেয়ালের প্রতি একক ক্ষেত্রফলে প্রতি সেকেন্ডে আঘাতকারী অণুর সংখ্যা n⟨v⟩/4।"
},
{
"id": "TH71",
"topic": "th",
"diff": 2,
"q": "The canonical partition function of a gas of N molecules is Z = C V^N T^(5N/2), where C is a constant. The mean energy of the gas is",
"opts": [
"(5/2)NkT",
"5NkT",
"(7/2)NkT",
"2NkT",
"(3/2)NkT"
],
"ans": 0,
"solve": "⟨E⟩ = kT² ∂(ln Z)/∂T = kT² × (5N/2)/T = (5/2)NkT.",
"expl": "This Z describes rigid diatomic molecules (3 translational + 2 rotational degrees of freedom).",
"bn": "Z = C V^N T^(5N/2) হলে গড় শক্তি kT² ∂(ln Z)/∂T = (5/2)NkT।"
},
{
"id": "TH72",
"topic": "th",
"diff": 3,
"q": "An ideal Bose gas is held at temperature T = T_c/4, where T_c is its Bose-Einstein condensation temperature. The fraction of particles in the ground state is",
"opts": [
"1/8",
"1/4",
"1/2",
"3/4",
"7/8"
],
"ans": 4,
"solve": "Below T_c, N₀/N = 1 − (T/T_c)^(3/2) = 1 − (1/4)^(3/2) = 1 − 1/8 = 7/8.",
"expl": "The excited-state population of a 3D Bose gas below T_c grows as T^(3/2).",
"bn": "T = T_c/4 তে বোস গ্যাসের ভূমি অবস্থায় কণার ভগ্নাংশ 1 − (1/4)^(3/2) = 7/8।"
},
{
"id": "TH73",
"topic": "th",
"diff": 3,
"q": "An Otto cycle (two adiabats and two constant-volume steps) uses a monatomic ideal gas (γ = 5/3) with compression ratio V_max/V_min = 8. Its efficiency is",
"opts": [
"25%",
"50%",
"67%",
"75%",
"87.5%"
],
"ans": 3,
"solve": "Along each adiabat T ∝ V^(1−γ), so the temperature ratio is 8^(2/3) = 4 at both ends. η = 1 − 1/4 = 75%.",
"expl": "Otto efficiency η = 1 − r^(1−γ) depends only on the compression ratio and γ.",
"bn": "অটো চক্রের দক্ষতা 1 − r^(1−γ) = 1 − 8^(−2/3) = 75%।"
},
{
"id": "TH74",
"topic": "th",
"diff": 3,
"q": "One mole of a monatomic ideal gas follows a reversible process in which PV² stays constant. The molar heat capacity of the gas along this process is",
"opts": [
"−R/2",
"R/2",
"2R",
"3R/2",
"5R/2"
],
"ans": 1,
"solve": "For PV^n = constant with one mole, TV^(n−1) = constant, so P dV = RT dV/V = −R dT/(n − 1). Then dQ = C_V dT + P dV = [C_V − R/(n − 1)] dT. With n = 2 and C_V = 3R/2, C = 3R/2 − R = R/2.",
"expl": "Polytropic heat capacity: C = C_V − R/(n − 1). It is C_P for n = 0, C_V for n → ∞ and 0 for n = γ.",
"bn": "PV² = ধ্রুবক প্রক্রিয়ায় এক-পরমাণুক গ্যাসের মোলার তাপধারকত্ব C_V − R/(n − 1) = R/2।"
},
{
"id": "TH75",
"topic": "th",
"diff": 3,
"q": "One mole of a monatomic ideal gas is heated so that its pressure stays proportional to its volume (P = αV). The molar heat capacity along this path is",
"opts": [
"R/2",
"5R/2",
"3R/2",
"3R",
"2R"
],
"ans": 4,
"solve": "P ∝ V is a polytrope with n = −1. Then C = C_V − R/(n − 1) = 3R/2 + R/2 = 2R. Check: W = ∫P dV = α(V₂² − V₁²)/2 = R ΔT/2, and ΔU = (3/2)R ΔT, so Q = 2R ΔT.",
"expl": "Along P = αV the work is exactly half of R ΔT, because PV = αV² = RT.",
"bn": "P ∝ V পথে এক-পরমাণুক গ্যাসের মোলার তাপধারকত্ব C_V + R/2 = 2R।"
},
{
"id": "TH76",
"topic": "th",
"diff": 2,
"q": "A Carnot engine runs between 400 K and 300 K. Which single change raises its efficiency more?",
"opts": [
"Lowering the cold reservoir by 50 K, which gives 33%",
"Raising the hot reservoir by 50 K, which gives 33%",
"Raising the hot reservoir by 50 K, which gives 37.5%",
"Both changes give the same efficiency, 35%",
"Lowering the cold reservoir by 50 K, which gives 37.5%"
],
"ans": 4,
"solve": "Originally η = 1 − 300/400 = 25%. With T_h = 450 K, η = 1 − 300/450 = 33%. With T_c = 250 K, η = 1 − 250/400 = 37.5%.",
"expl": "∂η/∂T_c = −1/T_h is larger in size than ∂η/∂T_h = T_c/T_h², because T_c &lt; T_h.",
"bn": "কার্নো ইঞ্জিনে শীতল আধারের তাপমাত্রা কমানো উষ্ণ আধারের তাপমাত্রা সমান পরিমাণ বাড়ানোর চেয়ে বেশি দক্ষতা বাড়ায়।"
},
{
"id": "TH77",
"topic": "th",
"diff": 2,
"q": "An ideal heat pump keeps a house at 300 K while the outside air is at 270 K. To deliver heat to the house at 3.0 kW, the minimum electrical power needed is",
"opts": [
"0.03 kW",
"0.10 kW",
"0.27 kW",
"0.30 kW",
"2.7 kW"
],
"ans": 3,
"solve": "For a reversible heat pump Q_h/W = T_h/(T_h − T_c) = 300/30 = 10. So W = 3.0 kW/10 = 0.30 kW.",
"expl": "Heat pump COP = T_h/(T_h − T_c). A small temperature lift makes it very efficient.",
"bn": "আদর্শ তাপ পাম্পের COP = 300/30 = 10, তাই 3 kW তাপ দিতে ন্যূনতম 0.30 kW শক্তি লাগে।"
},
{
"id": "TH78",
"topic": "th",
"diff": 3,
"q": "Two bodies, each with the same constant heat capacity C, start at 400 K and 100 K. A reversible engine runs between them until they reach a common temperature. The total work delivered is",
"opts": [
"0",
"50C",
"100C",
"150C",
"250C"
],
"ans": 2,
"solve": "Reversible means total ΔS = 0: C ln(T_f/400) + C ln(T_f/100) = 0, so T_f = √(400 × 100) = 200 K. Energy: W = C(400 − 200) − C(200 − 100) = 200C − 100C = 100C.",
"expl": "Reversible operation gives the geometric mean temperature. Direct contact (no work) would give the arithmetic mean, 250 K.",
"bn": "দুটি বস্তুর মধ্যে প্রত্যাবর্তী ইঞ্জিন চালালে শেষ তাপমাত্রা জ্যামিতিক গড় 200 K এবং কাজ 100C।"
},
{
"id": "TH79",
"topic": "th",
"diff": 3,
"q": "A body with constant heat capacity C, initially at temperature T₀, is placed in a large reservoir at 2T₀ and comes to equilibrium. The entropy change of the universe is",
"opts": [
"C/2",
"0",
"C(1 − ln 2)",
"C ln 2",
"C(ln 2 − 1/2)"
],
"ans": 4,
"solve": "The body gains ΔS = C ln(2T₀/T₀) = C ln 2. The reservoir gives up heat Q = C T₀ at fixed temperature 2T₀, so ΔS = −CT₀/(2T₀) = −C/2. Total = C(ln 2 − 1/2) ≈ 0.19C.",
"expl": "The total is positive, as it must be for irreversible heat flow. C(1 − ln 2) would be the answer for a reservoir at T₀/2.",
"bn": "T₀ তাপমাত্রার বস্তু 2T₀ আধারে রাখলে মহাবিশ্বের এনট্রপি পরিবর্তন C(ln 2 − 1/2), যা ধনাত্মক।"
},
{
"id": "TH80",
"topic": "th",
"diff": 2,
"q": "For a system taken around any closed cycle, the Clausius inequality states that",
"opts": [
"∮ dQ = 0 for every cycle",
"∮ T dS = 0 for every cycle",
"∮ dQ/T ≥ 0, with equality only for irreversible cycles",
"∮ dQ/T ≤ 0, with equality only for reversible cycles",
"∮ dQ/T = 0 for every cycle"
],
"ans": 3,
"solve": "Here dQ is the heat absorbed at boundary temperature T. For a reversible cycle ∮ dQ/T = ∮ dS = 0. Any irreversibility makes the integral negative.",
"expl": "The Clausius inequality is the second law in integral form. It leads directly to ΔS ≥ ∫dQ/T.",
"bn": "ক্লসিয়াস অসমতা: যেকোনো চক্রে ∮ dQ/T ≤ 0, এবং প্রত্যাবর্তী চক্রে সমান শূন্য।"
},
{
"id": "TH81",
"topic": "th",
"diff": 2,
"q": "A van der Waals gas expands freely into a vacuum inside a rigid, insulated container. Its temperature",
"opts": [
"changes in a direction set by the constant b only",
"increases",
"first decreases, then returns to its initial value",
"stays the same",
"decreases"
],
"ans": 4,
"solve": "No heat and no work, so U is constant. For a van der Waals gas U = C_V T − an²/V. As V grows, −an²/V rises, so C_V T must fall.",
"expl": "The attractive term a makes the gas do work against its own cohesion. An ideal gas (a = 0) would not change temperature.",
"bn": "ভ্যান ডার ওয়ালস গ্যাসের মুক্ত প্রসারণে আকর্ষণ বলের বিরুদ্ধে শক্তি খরচ হয়, তাই তাপমাত্রা কমে।"
},
{
"id": "TH82",
"topic": "th",
"diff": 2,
"q": "The isothermal compressibility κ_T = −(1/V)(∂V/∂P)_T of an ideal gas at pressure P is",
"opts": [
"1/(γP)",
"γ/P",
"P/T",
"1/P",
"nR/V"
],
"ans": 3,
"solve": "V = nRT/P, so (∂V/∂P)_T = −nRT/P² = −V/P. Then κ_T = 1/P.",
"expl": "The adiabatic compressibility is 1/(γP), smaller because the gas heats up when squeezed.",
"bn": "আদর্শ গ্যাসের সমতাপীয় সংনম্যতা κ_T = 1/P।"
},
{
"id": "TH83",
"topic": "th",
"diff": 3,
"q": "For any simple substance, with volume expansion coefficient β = (1/V)(∂V/∂T)_P and isothermal compressibility κ_T, the difference of heat capacities C_P − C_V equals",
"opts": [
"TVκ_T/β²",
"nR, for every substance",
"TVβκ_T",
"Vβ/κ_T",
"TVβ²/κ_T"
],
"ans": 4,
"solve": "The general thermodynamic identity is C_P − C_V = TVβ²/κ_T. For an ideal gas β = 1/T and κ_T = 1/P, which gives PV/T = nR.",
"expl": "Since κ_T &gt; 0 for any stable substance, C_P ≥ C_V always. For water at 4 °C (β = 0) they are equal.",
"bn": "যেকোনো পদার্থে C_P − C_V = TVβ²/κ_T। আদর্শ গ্যাসে এটি nR দেয়।"
},
{
"id": "TH84",
"topic": "th",
"diff": 3,
"q": "At the same temperature, the speed of sound in helium (γ = 5/3, molar mass 4 g/mol) divided by that in air (γ = 7/5, molar mass 29 g/mol) is about",
"opts": [
"1.1",
"1.6",
"2.4",
"2.7",
"2.9"
],
"ans": 4,
"solve": "v = √(γRT/M). The ratio is √[(5/3)/(7/5) × 29/4] = √[(25/21) × 7.25] ≈ √8.6 ≈ 2.9.",
"expl": "2.7 = √(29/4) forgets that γ also differs. Monatomic helium has the larger γ.",
"bn": "একই তাপমাত্রায় হিলিয়ামে শব্দের বেগ বায়ুর চেয়ে প্রায় 2.9 গুণ, কারণ v = √(γRT/M)।"
},
{
"id": "TH85",
"topic": "th",
"diff": 3,
"q": "A classical ideal gas is so hot that every particle is ultrarelativistic, with energy E = pc. The mean energy per particle is",
"opts": [
"2kT",
"kT/2",
"kT",
"3kT/2",
"3kT"
],
"ans": 4,
"solve": "The Boltzmann weight is p² e^(−pc/kT) dp in three dimensions. Then ⟨E⟩ = c⟨p⟩ = c × 3!/2! × (kT/c) = 3kT.",
"expl": "Equipartition in the form ⟨p ∂H/∂p⟩ = kT per direction gives ⟨pc⟩ = 3kT, twice the nonrelativistic value.",
"bn": "অতি-আপেক্ষিক ধ্রুপদী গ্যাসে প্রতি কণার গড় শক্তি 3kT।"
},
{
"id": "TH86",
"topic": "th",
"diff": 3,
"q": "A classical particle moves in one dimension in the potential V(x) = bx⁴ and is in equilibrium at temperature T. Its mean potential energy is",
"opts": [
"4kT",
"kT/4",
"kT",
"2kT",
"kT/2"
],
"ans": 1,
"solve": "The generalized equipartition theorem gives ⟨x ∂V/∂x⟩ = kT. Since x ∂V/∂x = 4bx⁴ = 4V, ⟨V⟩ = kT/4.",
"expl": "For V ∝ |x|ⁿ, ⟨V⟩ = kT/n. The harmonic case n = 2 gives the familiar kT/2.",
"bn": "V = bx⁴ বিভবে কণার গড় বিভব শক্তি kT/4, কারণ ⟨x dV/dx⟩ = kT।"
},
{
"id": "TH87",
"topic": "th",
"diff": 3,
"q": "A quantum harmonic oscillator of angular frequency ω is in equilibrium at a temperature where kT = ħω/ln 2. Its mean energy, including the zero-point energy, is",
"opts": [
"ħω/ln 2",
"2ħω",
"ħω/2",
"3ħω/2",
"ħω"
],
"ans": 3,
"solve": "⟨E⟩ = ħω/2 + ħω/(e^(ħω/kT) − 1). Here e^(ħω/kT) = e^(ln 2) = 2, so the mean quantum number is 1 and ⟨E⟩ = ħω/2 + ħω = 3ħω/2.",
"expl": "ħω/ln 2 is the classical value kT. The quantum oscillator has less energy than kT plus zero point at moderate T.",
"bn": "kT = ħω/ln 2 হলে কোয়ান্টাম দোলকের গড় কোয়ান্টাম সংখ্যা 1, তাই গড় শক্তি 3ħω/2।"
},
{
"id": "TH88",
"topic": "th",
"diff": 2,
"q": "A system has nondegenerate energy levels E_n = nε, n = 0, 1, 2, … (no upper limit). Its partition function at temperature T is",
"opts": [
"1 + e^(−ε/kT)",
"1/(1 − e^(−ε/kT))",
"1/(1 + e^(−ε/kT))",
"e^(−ε/kT)/(1 − e^(−ε/kT))",
"kT/ε"
],
"ans": 1,
"solve": "Z = Σ e^(−nε/kT) = Σ xⁿ with x = e^(−ε/kT) &lt; 1. The geometric series gives 1/(1 − x).",
"expl": "This is the harmonic oscillator without zero-point energy. For kT ≫ ε it tends to the classical kT/ε.",
"bn": "সমদূরবর্তী অসীম শক্তিস্তরের বিভাজন অপেক্ষক জ্যামিতিক ধারা 1/(1 − e^(−ε/kT))।"
},
{
"id": "TH89",
"topic": "th",
"diff": 2,
"q": "A diatomic ideal gas is heated to a temperature high enough that its vibrational mode is fully excited, but the molecules do not dissociate. Its molar heat capacity at constant volume approaches",
"opts": [
"3R/2",
"5R/2",
"3R",
"7R/2",
"9R/2"
],
"ans": 3,
"solve": "Translation gives 3R/2, two rotations give R, and one vibration gives R (kinetic plus potential). Total 7R/2.",
"expl": "Each vibrational mode carries two quadratic terms, so it adds R, not R/2.",
"bn": "উচ্চ তাপমাত্রায় কম্পন সক্রিয় হলে দ্বি-পরমাণুক গ্যাসের C_V = 7R/2।"
},
{
"id": "TH90",
"topic": "th",
"diff": 2,
"q": "N distinguishable, independent two-level systems with energies 0 and ε are in equilibrium at temperature T. The Helmholtz free energy of the system is",
"opts": [
"−NkT ln 2",
"Nε/(e^(ε/kT) + 1)",
"−kT ln(1 + e^(−ε/kT))",
"−NkT ln(1 + e^(−ε/kT))",
"NkT ln(1 + e^(−ε/kT))"
],
"ans": 3,
"solve": "Z = z₁ᴺ with z₁ = 1 + e^(−ε/kT). F = −kT ln Z = −NkT ln(1 + e^(−ε/kT)).",
"expl": "Nε/(e^(ε/kT) + 1) is the mean energy U, not F. F = U − TS.",
"bn": "N টি দুই-স্তর ব্যবস্থার মুক্ত শক্তি F = −kT ln Z = −NkT ln(1 + e^(−ε/kT))।"
},
{
"id": "TH91",
"topic": "th",
"diff": 2,
"q": "The canonical partition function of a gas is Z = (V − Nb)ᴺ f(T)/N!, where b is a constant and f depends only on T. The pressure of the gas is",
"opts": [
"kT/(V − Nb)",
"NkT/(V + Nb)",
"NkT/V",
"NkT(V − Nb)/V²",
"NkT/(V − Nb)"
],
"ans": 4,
"solve": "P = kT (∂ ln Z/∂V)_T = kT × N/(V − Nb).",
"expl": "Excluded volume Nb reduces the free volume. This is the repulsive part of the van der Waals equation.",
"bn": "P = kT ∂(ln Z)/∂V থেকে চাপ NkT/(V − Nb), যা বর্জিত আয়তনের প্রভাব দেখায়।"
},
{
"id": "TH92",
"topic": "th",
"diff": 3,
"q": "A monatomic ideal gas of N atoms is in the canonical ensemble at temperature T. The relative rms fluctuation of its energy, ΔE/⟨E⟩, is",
"opts": [
"2/(3N)",
"√N",
"√(2/(3N))",
"1/N",
"√(3/(2N))"
],
"ans": 2,
"solve": "⟨ΔE²⟩ = kT²C_V = (3/2)Nk²T². With ⟨E⟩ = (3/2)NkT, (ΔE/⟨E⟩)² = (3N/2)/(9N²/4) = 2/(3N).",
"expl": "Relative fluctuations fall as 1/√N, which is why thermodynamics works for large systems.",
"bn": "ক্যানোনিকাল সংগ্রহে এক-পরমাণুক আদর্শ গ্যাসের আপেক্ষিক শক্তি বিচলন √(2/(3N))।"
},
{
"id": "TH93",
"topic": "th",
"diff": 2,
"q": "A small, open region inside a large volume of ideal gas contains on average 10⁶ molecules. The relative rms fluctuation in the number of molecules in the region is about",
"opts": [
"10⁻⁶",
"10⁻³",
"10⁻²",
"0.1",
"1"
],
"ans": 1,
"solve": "For an ideal gas the count in a small open region is Poisson distributed, so ΔN = √⟨N⟩ = 10³. The relative fluctuation is 10³/10⁶ = 10⁻³.",
"expl": "Number fluctuations scale as √N, relative fluctuations as 1/√N.",
"bn": "গড়ে 10⁶ অণুর অঞ্চলে সংখ্যার আপেক্ষিক বিচলন 1/√N = 10⁻³।"
},
{
"id": "TH94",
"topic": "th",
"diff": 3,
"q": "Gas molecules at temperature T leak (effuse) through a tiny hole into a vacuum. The mean kinetic energy of the molecules that escape is",
"opts": [
"3kT",
"5kT/2",
"kT",
"3kT/2",
"2kT"
],
"ans": 4,
"solve": "The escape rate in a speed interval is weighted by v, so the escaping molecules have distribution ∝ v³ e^(−mv²/2kT). Then ⟨mv²/2⟩ = 2kT.",
"expl": "Fast molecules hit the hole more often, so the effusing beam is hotter than the gas (2kT vs 3kT/2).",
"bn": "ছোট ছিদ্র দিয়ে বেরোনো অণুগুলোর গড় গতিশক্তি 2kT, কারণ দ্রুত অণু বেশি বার ছিদ্রে আঘাত করে।"
},
{
"id": "TH95",
"topic": "th",
"diff": 2,
"q": "Uranium is enriched by effusion of UF₆ gas. The molecular masses of ²³⁵UF₆ and ²³⁸UF₆ are 349 and 352. The ratio of their effusion rates at the same temperature and partial pressure is about",
"opts": [
"1.0009",
"1.0043",
"1.0086",
"1.017",
"1.04"
],
"ans": 1,
"solve": "Effusion rate ∝ n⟨v⟩ ∝ 1/√m (Graham's law). Ratio = √(352/349) = √(1.0086) ≈ 1.0043.",
"expl": "1.0086 forgets the square root. The tiny ratio is why enrichment needs many stages.",
"bn": "গ্রাহামের সূত্রে নিঃসরণ হার 1/√m এর সমানুপাতিক, তাই অনুপাত √(352/349) ≈ 1.0043।"
},
{
"id": "TH96",
"topic": "th",
"diff": 2,
"q": "Nitrogen gas at standard conditions has number density n ≈ 2.5 × 10²⁵ m⁻³ and molecular diameter d ≈ 0.37 nm. The mean free path is closest to",
"opts": [
"0.7 nm",
"7 nm",
"70 nm",
"0.7 μm",
"7 μm"
],
"ans": 2,
"solve": "λ = 1/(√2 π d² n). πd² ≈ 4.3 × 10⁻¹⁹ m², so √2 πd² n ≈ 1.5 × 10⁷ m⁻¹ and λ ≈ 7 × 10⁻⁸ m.",
"expl": "At room conditions the mean free path is a few hundred molecular diameters.",
"bn": "প্রমাণ অবস্থায় নাইট্রোজেনের গড় মুক্ত পথ 1/(√2 π d² n) ≈ 70 nm।"
},
{
"id": "TH97",
"topic": "th",
"diff": 3,
"q": "According to the kinetic theory of a dilute gas, if the pressure of the gas is doubled at fixed temperature, its viscosity",
"opts": [
"halves",
"increases by √2",
"doubles",
"stays the same",
"decreases by √2"
],
"ans": 3,
"solve": "η ≈ (1/3) n m ⟨v⟩ λ with λ ∝ 1/n. The density cancels, so η depends only on T (as √T for hard spheres).",
"expl": "More molecules carry momentum, but each travels a shorter distance between collisions. Maxwell verified this surprising result.",
"bn": "পাতলা গ্যাসের সান্দ্রতা চাপের উপর নির্ভর করে না, কারণ n বাড়লে গড় মুক্ত পথ সমানুপাতে কমে।"
},
{
"id": "TH98",
"topic": "th",
"diff": 2,
"q": "A spherical particle undergoes Brownian motion in water. If its radius is doubled at the same temperature, the rms displacement it covers in a fixed time is multiplied by",
"opts": [
"1/√2",
"√2",
"1",
"2",
"1/2"
],
"ans": 0,
"solve": "Stokes-Einstein: D = kT/(6πηa), so D halves. The rms displacement in time t is √(2Dt) per axis, so it falls by 1/√2.",
"expl": "Diffusion constant ∝ 1/radius, displacement ∝ √D.",
"bn": "ব্যাসার্ধ দ্বিগুণ হলে D অর্ধেক হয় এবং নির্দিষ্ট সময়ে rms সরণ 1/√2 গুণ হয়।"
},
{
"id": "TH99",
"topic": "th",
"diff": 2,
"q": "A small mirror hangs on a torsion fiber of torsion constant κ in a gas at temperature T. The mean square angular deflection caused by thermal agitation is",
"opts": [
"kT/κ",
"kT/(2κ)",
"κ/(kT)",
"√(kT/κ)",
"2kT/κ"
],
"ans": 0,
"solve": "The potential energy is κθ²/2. Equipartition gives ⟨κθ²/2⟩ = kT/2, so ⟨θ²⟩ = kT/κ.",
"expl": "Any quadratic energy term holds kT/2 on average. This sets the noise limit of torsion balances.",
"bn": "সমবিভাজন থেকে ⟨κθ²/2⟩ = kT/2, তাই তাপীয় কৌণিক বিচ্যুতি ⟨θ²⟩ = kT/κ।"
},
{
"id": "TH100",
"topic": "th",
"diff": 2,
"q": "In blackbody radiation at temperature T, the mean energy of a photon is about",
"opts": [
"4.9kT",
"2.7kT",
"1.5kT",
"0.5kT",
"kT"
],
"ans": 1,
"solve": "Energy density ∝ T⁴ and photon number density ∝ T³. The exact ratio is [π⁴/15]/[2ζ(3)] kT ≈ 2.70 kT.",
"expl": "The peak of the frequency spectrum is at hν ≈ 2.8 kT, close to the mean.",
"bn": "কৃষ্ণবস্তু বিকিরণে ফোটনের গড় শক্তি প্রায় 2.7kT।"
},
{
"id": "TH101",
"topic": "th",
"diff": 2,
"q": "In the low-frequency limit hν ≪ kT, the spectral energy density of blackbody radiation varies as",
"opts": [
"T⁴",
"ν²T",
"ν³/T",
"ν³ e^(−hν/kT)",
"νT²"
],
"ans": 1,
"solve": "Planck: u(ν) = (8πhν³/c³)/(e^(hν/kT) − 1). For hν ≪ kT the denominator is hν/kT, giving 8πν²kT/c³ (Rayleigh-Jeans).",
"expl": "The Rayleigh-Jeans law is classical equipartition, kT per mode with mode density ∝ ν².",
"bn": "নিম্ন কম্পাঙ্কে কৃষ্ণবস্তু বর্ণালি রেইলি-জিন্স সূত্র মানে, u(ν) ∝ ν²T।"
},
{
"id": "TH102",
"topic": "th",
"diff": 3,
"q": "A thin black plate sits between two large parallel black plates in vacuum. One outer plate is held at temperature T and the other at 0 K. In equilibrium, the middle plate's temperature is about",
"opts": [
"0.84T",
"T",
"0.71T",
"0.59T",
"0.50T"
],
"ans": 0,
"solve": "The middle plate absorbs σT⁴ per unit area from one side and emits σT_p⁴ from each of its two faces. So 2σT_p⁴ = σT⁴ and T_p = T/2^(1/4) ≈ 0.84T.",
"expl": "In radiative balance the fourth powers average, not the temperatures.",
"bn": "মাঝের প্লেট দুই পৃষ্ঠ থেকে বিকিরণ করে, তাই 2σT_p⁴ = σT⁴ এবং T_p ≈ 0.84T।"
},
{
"id": "TH103",
"topic": "th",
"diff": 2,
"q": "At room temperature, the heat capacity of the conduction electrons in a metal, compared with the classical value (3/2)Nk, is",
"opts": [
"smaller by a factor of about 10⁶",
"larger by a factor of about 100",
"smaller by a factor of about 100",
"smaller by a factor of about 2",
"about the same"
],
"ans": 2,
"solve": "Only electrons within about kT of the Fermi level can be excited, a fraction of order T/T_F. With T_F ~ 5 × 10⁴ K, C_el ~ (π²/2)(T/T_F)Nk ≈ 0.03 Nk, about 1/100 of the classical value.",
"expl": "This solved the classical puzzle of the missing electronic heat capacity in metals.",
"bn": "কক্ষ তাপমাত্রায় ধাতুর ইলেকট্রনের তাপধারকত্ব ধ্রুপদী মানের প্রায় শতভাগের এক ভাগ, কারণ শুধু ফার্মি স্তরের কাছের ইলেকট্রন উত্তেজিত হয়।"
},
{
"id": "TH104",
"topic": "th",
"diff": 3,
"q": "An ideal Fermi gas at T = 0 has number density n and Fermi energy E_F. Its pressure is",
"opts": [
"nE_F",
"(3/5)nE_F",
"(2/5)nE_F",
"(1/3)nE_F",
"(2/3)nE_F"
],
"ans": 2,
"solve": "For a nonrelativistic ideal gas P = (2/3)(U/V). At T = 0, U/N = (3/5)E_F. So P = (2/3)(3/5)nE_F = (2/5)nE_F.",
"expl": "This degeneracy pressure exists even at zero temperature and supports white dwarfs.",
"bn": "শূন্য তাপমাত্রায় ফার্মি গ্যাসের অবক্ষয় চাপ P = (2/5)nE_F।"
},
{
"id": "TH105",
"topic": "th",
"diff": 3,
"q": "For a degenerate, nonrelativistic electron gas (as in a low-mass white dwarf), the degeneracy pressure scales with mass density ρ as",
"opts": [
"ρ^(2/3)",
"ρ",
"ρ^(5/3)",
"ρ^(4/3)",
"ρ²"
],
"ans": 2,
"solve": "P ∝ nE_F with E_F ∝ n^(2/3), so P ∝ n^(5/3) ∝ ρ^(5/3).",
"expl": "In the ultrarelativistic limit E_F ∝ n^(1/3) and P ∝ ρ^(4/3). This softening leads to the Chandrasekhar limit.",
"bn": "অ-আপেক্ষিক অবক্ষয়ী ইলেকট্রন গ্যাসের চাপ ρ^(5/3) এর সমানুপাতিক।"
},
{
"id": "TH106",
"topic": "th",
"diff": 2,
"q": "In a Fermi-Dirac system at temperature T and chemical potential μ, the mean occupation of a single-particle state with energy E = μ + kT ln 3 is",
"opts": [
"1/8",
"1/4",
"1/3",
"1/2",
"3/4"
],
"ans": 1,
"solve": "f = 1/(e^((E−μ)/kT) + 1) = 1/(e^(ln 3) + 1) = 1/(3 + 1) = 1/4.",
"expl": "Each kT ln 3 step above μ makes e^((E−μ)/kT) equal 3.",
"bn": "E = μ + kT ln 3 শক্তির অবস্থার ফার্মি-ডিরাক দখল 1/(3 + 1) = 1/4।"
},
{
"id": "TH107",
"topic": "th",
"diff": 2,
"q": "For the Fermi-Dirac distribution at any temperature, which statement is true?",
"opts": [
"The occupation of a state at μ + Δ equals that of a state at μ − Δ",
"The occupation can exceed 1 for states far below μ",
"The probability that a state at μ − Δ is empty equals the probability that a state at μ + Δ is occupied",
"Every state below μ is completely filled at any temperature",
"The occupation of a state at μ is 0 at every temperature"
],
"ans": 2,
"solve": "1 − f(μ − Δ) = 1 − 1/(e^(−Δ/kT) + 1) = 1/(e^(Δ/kT) + 1) = f(μ + Δ).",
"expl": "This particle-hole symmetry about μ explains why holes behave like particles near the Fermi level.",
"bn": "ফার্মি-ডিরাক বণ্টনে μ − Δ অবস্থা খালি থাকার সম্ভাবনা μ + Δ অবস্থা ভরা থাকার সম্ভাবনার সমান।"
},
{
"id": "TH108",
"topic": "th",
"diff": 2,
"q": "An ideal Bose gas of atoms with mass m condenses below T_c at number density n. A second gas with the same n but atoms of mass 2m has a condensation temperature of",
"opts": [
"T_c",
"2T_c",
"T_c/4",
"T_c/√2",
"T_c/2"
],
"ans": 4,
"solve": "Condensation sets in when nλ³ ≈ 2.6, with λ = h/√(2πmkT). So T_c ∝ n^(2/3)/m. Doubling m halves T_c.",
"expl": "Heavier atoms have shorter thermal wavelength, so they must be colder to overlap.",
"bn": "বসু-আইনস্টাইন ঘনীভবন তাপমাত্রা T_c ∝ n^(2/3)/m, তাই ভর দ্বিগুণ হলে T_c অর্ধেক হয়।"
},
{
"id": "TH109",
"topic": "th",
"diff": 3,
"q": "Does an ideal Bose gas of free particles confined to a large two-dimensional box undergo Bose-Einstein condensation at a finite temperature?",
"opts": [
"Yes, at the same T_c as in three dimensions",
"Yes, but only if the particles have spin 1",
"No, because bosons cannot exist in two dimensions",
"Yes, at a T_c twice the three-dimensional value",
"No, because with a constant density of states the excited states can hold any number of particles as μ → 0"
],
"ans": 4,
"solve": "In 2D the density of states is constant, so N_excited = ∫ g dE/(e^((E−μ)/kT) − 1) diverges logarithmically as μ → 0. Any N fits into excited states at T &gt; 0, so no macroscopic ground-state occupation appears.",
"expl": "In 3D, g(E) ∝ √E makes the integral finite at μ = 0, which forces condensation.",
"bn": "দ্বিমাত্রিক মুক্ত বসু গ্যাসে অবস্থা-ঘনত্ব ধ্রুবক, তাই উত্তেজিত অবস্থাগুলো সব কণা ধরে রাখে এবং সসীম তাপমাত্রায় ঘনীভবন হয় না।"
},
{
"id": "TH110",
"topic": "th",
"diff": 2,
"q": "Copper has a molar mass of 63.5 g/mol. According to the Dulong-Petit law, its specific heat is about (R ≈ 8.3 J/(mol·K))",
"opts": [
"130 J/(kg·K)",
"200 J/(kg·K)",
"390 J/(kg·K)",
"1200 J/(kg·K)",
"3900 J/(kg·K)"
],
"ans": 2,
"solve": "Molar heat capacity 3R ≈ 25 J/(mol·K). Divide by 0.0635 kg/mol: c ≈ 390 J/(kg·K).",
"expl": "The measured value is 385 J/(kg·K), close to Dulong-Petit at room temperature.",
"bn": "ডুলং-পেটি সূত্রে তামার আপেক্ষিক তাপ 3R/M ≈ 390 J/(kg·K)।"
},
{
"id": "TH111",
"topic": "th",
"diff": 3,
"q": "A star in hydrostatic equilibrium, treated as an ideal gas held together by its own gravity, slowly radiates energy into space. According to the virial theorem, its mean internal temperature",
"opts": [
"stays constant until nuclear burning stops",
"rises only if nuclear reactions are going on",
"falls in proportion to the energy lost",
"falls, because the potential energy rises",
"rises, because its total energy E = −K and losing energy increases the kinetic energy"
],
"ans": 4,
"solve": "Virial theorem: 2K + U = 0, so E = K + U = −K. Losing energy makes E more negative, so K, and hence T, increases while the star contracts.",
"expl": "Self-gravitating systems have negative heat capacity. Half the released gravitational energy is radiated, half heats the gas.",
"bn": "ভিরিয়াল উপপাদ্যে E = −K, তাই তারা শক্তি হারালে সংকুচিত হয় এবং তার তাপমাত্রা বাড়ে।"
},
{
"id": "TH112",
"topic": "th",
"diff": 2,
"q": "Quantum statistics matter when the thermal de Broglie wavelength λ = h/√(2πmkT) becomes comparable to the spacing between particles. For a given gas, quantum effects become more important if",
"opts": [
"the atoms are replaced by heavier atoms",
"the temperature is lowered at fixed density",
"the temperature is raised at fixed density",
"the container is made larger at fixed particle number",
"the density is lowered at fixed temperature"
],
"ans": 1,
"solve": "Degeneracy is measured by nλ³. Lowering T makes λ longer, so nλ³ grows.",
"expl": "High density, low temperature and small mass all push a gas into the quantum regime.",
"bn": "তাপমাত্রা কমালে তাপীয় তরঙ্গদৈর্ঘ্য বাড়ে, তাই nλ³ বাড়ে এবং কোয়ান্টাম প্রভাব গুরুত্বপূর্ণ হয়।"
},
{
"id": "TH113",
"topic": "th",
"diff": 3,
"q": "Water boils at 373 K at 1 atm with molar latent heat 41 kJ/mol. Treat the vapor as an ideal gas and neglect the liquid volume. If the pressure is reduced by 10%, the boiling point falls by about (R ≈ 8.3 J/(mol·K))",
"opts": [
"0.3 K",
"1 K",
"3 K",
"10 K",
"30 K"
],
"ans": 2,
"solve": "Clausius-Clapeyron with V_vap = RT/P: dP/dT = LP/(RT²). So ΔT ≈ (RT²/L)(ΔP/P) = (8.3 × 373²/41000) × 0.1 ≈ 28 × 0.1 ≈ 2.8 K.",
"expl": "RT²/L ≈ 28 K sets the scale: each 1% of pressure shifts the boiling point by about 0.3 K.",
"bn": "ক্লসিয়াস-ক্ল্যাপেরন সমীকরণে চাপ 10% কমলে পানির স্ফুটনাঙ্ক প্রায় 3 K কমে।"
},
{
"id": "TH114",
"topic": "th",
"diff": 2,
"q": "At the triple point of a pure substance, the number of intensive variables that can be changed independently while all three phases still coexist is",
"opts": [
"0",
"1",
"2",
"3",
"4"
],
"ans": 0,
"solve": "Gibbs phase rule: F = C − P + 2 = 1 − 3 + 2 = 0. The triple point is a single point in the P-T plane.",
"expl": "Two-phase coexistence (F = 1) is a curve. Three phases fix both T and P.",
"bn": "গিবসের দশা নিয়মে বিশুদ্ধ পদার্থের ত্রৈধ বিন্দুতে স্বাধীনতার মাত্রা 1 − 3 + 2 = 0।"
},
{
"id": "TH115",
"topic": "th",
"diff": 3,
"q": "For a van der Waals gas, the critical compressibility factor P_cV_c/(RT_c) (per mole) equals",
"opts": [
"1/3",
"3/8",
"1/2",
"2/3",
"1"
],
"ans": 1,
"solve": "The critical constants are V_c = 3b, P_c = a/(27b²), T_c = 8a/(27Rb). Then P_cV_c/(RT_c) = (3a/27b)/(8a/27b) = 3/8.",
"expl": "The value is universal for the van der Waals model. Real gases give about 0.29.",
"bn": "ভ্যান ডার ওয়ালস গ্যাসের ক্রান্তিক সংনম্যতা গুণক P_cV_c/(RT_c) = 3/8।"
},
{
"id": "TH116",
"topic": "th",
"diff": 2,
"q": "At a continuous (second-order) phase transition, such as a ferromagnet at its Curie point in zero field,",
"opts": [
"two phases with different densities coexist over a range of temperatures",
"the entropy is discontinuous",
"there is a latent heat and a jump in volume",
"the order parameter jumps discontinuously from a finite value to zero",
"there is no latent heat, but the heat capacity shows a singularity or jump"
],
"ans": 4,
"solve": "The first derivatives of the free energy (entropy, volume, magnetization) are continuous, so no latent heat. Second derivatives such as C or susceptibility jump or diverge.",
"expl": "First-order transitions have latent heat and coexisting phases. Continuous ones have a smoothly vanishing order parameter.",
"bn": "দ্বিতীয় ক্রমের দশা রূপান্তরে লীন তাপ নেই, কিন্তু তাপধারকত্বে লাফ বা অসীমতা দেখা যায়।"
},
{
"id": "TH117",
"topic": "th",
"diff": 3,
"q": "In mean-field theory, the Ising model H = −J Σ sᵢsⱼ (sᵢ = ±1, sum over nearest-neighbor pairs) on a square lattice has a critical temperature of",
"opts": [
"4J/k",
"2.27J/k",
"J/k",
"8J/k",
"2J/k"
],
"ans": 0,
"solve": "Each spin feels an effective field zJ⟨s⟩. Self-consistency ⟨s⟩ = tanh(zJ⟨s⟩/kT) has a nonzero solution only for kT &lt; zJ. With z = 4, kT_c = 4J.",
"expl": "The exact (Onsager) result is 2.27J/k. Mean field overestimates T_c because it ignores fluctuations.",
"bn": "গড়-ক্ষেত্র তত্ত্বে বর্গ জালিকায় আইজিং মডেলের ক্রান্তিক তাপমাত্রা kT_c = zJ = 4J।"
},
{
"id": "TH118",
"topic": "th",
"diff": 2,
"q": "The one-dimensional Ising model with nearest-neighbor coupling, in zero field,",
"opts": [
"orders below the same T_c as the two-dimensional model",
"has a first-order transition at J/k",
"is ordered at every temperature",
"orders below T_c = 2J/k",
"has no ordered phase at any temperature above 0 K"
],
"ans": 4,
"solve": "Creating one domain wall costs only 2J but gains entropy k ln N. At any T &gt; 0 the free energy favors walls, so long-range order is destroyed.",
"expl": "Ising order needs at least two dimensions. Onsager solved the 2D case exactly.",
"bn": "এক-মাত্রিক আইজিং মডেলে শূন্যের বেশি কোনো তাপমাত্রায় দীর্ঘ-পাল্লার শৃঙ্খলা থাকে না।"
},
{
"id": "TH119",
"topic": "th",
"diff": 2,
"q": "An Einstein solid has 3 oscillators that share 3 identical energy quanta. The number of microstates is",
"opts": [
"3",
"6",
"9",
"10",
"27"
],
"ans": 3,
"solve": "The number of ways to put q identical quanta into N oscillators is C(q + N − 1, q) = C(5, 3) = 10.",
"expl": "Stars and bars: 3 quanta and 2 dividers can be arranged in 5!/(3! 2!) = 10 ways.",
"bn": "3 টি দোলকে 3 টি অভিন্ন কোয়ান্টা ভাগ করার উপায় C(5, 3) = 10।"
},
{
"id": "TH120",
"topic": "th",
"diff": 2,
"q": "Two identical bosons are placed in a system with three available single-particle states. The number of distinct two-particle states is",
"opts": [
"3",
"6",
"8",
"9",
"12"
],
"ans": 1,
"solve": "Both in the same state: 3 ways. In different states: C(3, 2) = 3 ways. Total 6.",
"expl": "Distinguishable particles give 3² = 9 and identical fermions give 3.",
"bn": "তিনটি অবস্থায় দুটি অভিন্ন বোসন রাখার স্বতন্ত্র উপায় 6 টি।"
},
{
"id": "TH121",
"topic": "th",
"diff": 2,
"q": "The minimum heat that must be released to the environment at 300 K when one bit of information is erased is about (k = 1.38 × 10⁻²³ J/K)",
"opts": [
"2.9 × 10⁻²³ J",
"2.9 × 10⁻²¹ J",
"4.1 × 10⁻²¹ J",
"1.6 × 10⁻¹⁹ J",
"4.1 × 10⁻¹⁹ J"
],
"ans": 1,
"solve": "Landauer's principle: erasing one bit lowers the entropy of the memory by k ln 2, so at least kT ln 2 = 4.14 × 10⁻²¹ × 0.693 ≈ 2.9 × 10⁻²¹ J of heat is released.",
"expl": "kT alone is 4.1 × 10⁻²¹ J. The ln 2 comes from two possible states per bit.",
"bn": "ল্যান্ডাওয়ার নীতি অনুযায়ী একটি বিট মুছতে কমপক্ষে kT ln 2 ≈ 2.9 × 10⁻²¹ J তাপ নির্গত হয়।"
},
{
"id": "TH122",
"topic": "th",
"diff": 2,
"q": "A system is in thermal contact with a reservoir at constant temperature T. The maximum work that the system can deliver in a change between two equilibrium states equals",
"opts": [
"the increase of its entropy times T",
"the decrease of its internal energy U",
"the decrease of its Helmholtz free energy F",
"the decrease of its enthalpy H",
"the decrease of its Gibbs free energy plus PV"
],
"ans": 2,
"solve": "At constant T, W ≤ −ΔU + TΔS = −ΔF, with equality for a reversible process.",
"expl": "That is why F is called the free energy: the energy free to do work at fixed T.",
"bn": "স্থির তাপমাত্রায় একটি ব্যবস্থা সর্বোচ্চ যে কাজ দিতে পারে তা হেলমহোল্টজ মুক্ত শক্তির হ্রাসের সমান।"
},
{
"id": "TH123",
"topic": "th",
"diff": 1,
"q": "When a system is heated at constant pressure and does only pressure-volume work, the heat it absorbs equals the change in its",
"opts": [
"Gibbs free energy",
"entropy",
"internal energy",
"Helmholtz free energy",
"enthalpy"
],
"ans": 4,
"solve": "dH = dU + P dV + V dP. At constant P with only PV work, dQ = dU + P dV = dH.",
"expl": "That is why latent heats and reaction heats at fixed pressure are enthalpy changes.",
"bn": "স্থির চাপে শোষিত তাপ এনথালপির পরিবর্তনের সমান।"
},
{
"id": "TH124",
"topic": "th",
"diff": 3,
"q": "A reversible engine runs a cycle that is a right triangle in the T-S plane: an isothermal step at T_h = 600 K from S₁ to S₂, then a straight line from (S₂, 600 K) to (S₁, 300 K), then an adiabatic step back to (S₁, 600 K). Its efficiency is",
"opts": [
"12.5%",
"25%",
"33%",
"50%",
"75%"
],
"ans": 1,
"solve": "Heat in = T_h ΔS = 600ΔS. Along the sloped line heat leaves, equal to the area under it: ΔS × (600 + 300)/2 = 450ΔS. η = 1 − 450/600 = 25%.",
"expl": "In a T-S diagram heat is area. The Carnot value (50%) needs all heat rejected at the lowest temperature.",
"bn": "T-S চিত্রে ত্রিভুজ চক্রে শোষিত তাপ 600ΔS এবং বর্জিত 450ΔS, তাই দক্ষতা 25%।"
},
{
"id": "TH125",
"topic": "th",
"diff": 3,
"q": "An ideal rubber band has an internal energy that depends only on temperature, and its entropy decreases as it is stretched. If it is stretched quickly (adiabatically), its temperature",
"opts": [
"falls",
"rises",
"falls at first and then rises",
"rises only if its heat capacity is negative",
"stays the same"
],
"ans": 1,
"solve": "Adiabatic and reversible means total S is constant. Stretching lowers the configurational entropy, so the thermal entropy, and hence T, must rise.",
"expl": "You can feel this by stretching a rubber band against your lip. It is the reverse of gas expansion cooling.",
"bn": "রাবার ব্যান্ড দ্রুত টানলে বিন্যাসগত এনট্রপি কমে, তাই এনট্রপি স্থির রাখতে তাপমাত্রা বাড়ে।"
},
{
"id": "TH126",
"topic": "th",
"diff": 3,
"q": "An ideal paramagnetic salt at 1 K in a field of 1 T is isolated thermally, and the field is then reduced slowly to 0.01 T. Its final temperature is about (ignore internal fields between the ions)",
"opts": [
"10⁻⁴ K",
"10⁻² K",
"0.1 K",
"0.5 K",
"1 K"
],
"ans": 1,
"solve": "For ideal non-interacting moments the entropy depends only on B/T. Constant S means B/T is constant, so T_f = 1 K × (0.01/1) = 0.01 K.",
"expl": "This is adiabatic demagnetization. In real salts the internal fields set a floor.",
"bn": "আদর্শ প্যারাচুম্বকের এনট্রপি শুধু B/T এর উপর নির্ভর করে, তাই রুদ্ধতাপীয়ভাবে B কমালে T সমানুপাতে কমে।"
},
{
"id": "TH127",
"topic": "th",
"diff": 2,
"q": "A wall is made of two slabs of equal thickness in series. The slab facing the hot side (100 °C) has thermal conductivity k, and the slab facing the cold side (0 °C) has conductivity 3k. In steady state, the temperature at the interface is",
"opts": [
"25 °C",
"33 °C",
"50 °C",
"67 °C",
"75 °C"
],
"ans": 0,
"solve": "The heat flux is the same in both slabs: k(100 − T)/L = 3k(T − 0)/L. So 100 − T = 3T and T = 25 °C.",
"expl": "Most of the temperature drop occurs across the poorer conductor.",
"bn": "শ্রেণিতে যুক্ত দুটি স্তরে তাপপ্রবাহ সমান, তাই সংযোগস্থলের তাপমাত্রা 25 °C।"
},
{
"id": "TH128",
"topic": "th",
"diff": 3,
"q": "An ideal gas of molecules with mass m fills a cylinder rotating at constant angular speed ω about its axis, in equilibrium at temperature T. The number density at distance r from the axis is proportional to",
"opts": [
"1 + mω²r²/kT",
"exp(−mω²r²/2kT)",
"exp(mω²r/kT)",
"it is uniform",
"exp(mω²r²/2kT)"
],
"ans": 4,
"solve": "In the rotating frame the centrifugal potential energy is −mω²r²/2. The Boltzmann factor gives n ∝ exp(+mω²r²/2kT), larger at the wall.",
"expl": "This is the principle of the gas centrifuge for isotope separation.",
"bn": "ঘূর্ণায়মান সিলিন্ডারে অপকেন্দ্র বিভবের কারণে গ্যাসের ঘনত্ব exp(mω²r²/2kT) অনুযায়ী বাইরের দিকে বাড়ে।"
},
{
"id": "TH129",
"topic": "th",
"diff": 3,
"q": "Atomic hydrogen is in thermal equilibrium at 10⁴ K (kT ≈ 0.86 eV). The ratio of the number of atoms in the n = 2 level to the number in n = 1 is about",
"opts": [
"3 × 10⁻⁷",
"7 × 10⁻⁶",
"3 × 10⁻⁵",
"3 × 10⁻³",
"0.3"
],
"ans": 2,
"solve": "N₂/N₁ = (g₂/g₁) e^(−10.2/0.86). The degeneracies are 2n², so g₂/g₁ = 4. e^(−11.8) ≈ 7 × 10⁻⁶, times 4 gives about 3 × 10⁻⁵.",
"expl": "Do not forget the degeneracy factor. Even at 10⁴ K very few atoms are excited.",
"bn": "10⁴ K তাপমাত্রায় হাইড্রোজেনের n = 2 ও n = 1 স্তরের জনসংখ্যার অনুপাত 4e^(−11.8) ≈ 3 × 10⁻⁵।"
},
{
"id": "TH130",
"topic": "th",
"diff": 3,
"q": "A system of independent two-level units (energies 0 and ε) has a heat capacity C(T) that",
"opts": [
"is zero at low temperature and approaches Nk ln 2 at high temperature",
"rises steadily to the constant value Nk",
"is constant at Nk/2 at all temperatures",
"vanishes at low and at high temperature and has a maximum near kT ≈ 0.4ε",
"diverges at kT = ε"
],
"ans": 3,
"solve": "At low T excitation is exponentially suppressed. At high T both levels are equally filled and the energy saturates at Nε/2, so C → 0 as 1/T². In between C has a peak (the Schottky anomaly).",
"expl": "A bounded energy spectrum always gives C → 0 at high T.",
"bn": "দুই-স্তর ব্যবস্থার তাপধারকত্ব নিম্ন ও উচ্চ তাপমাত্রায় শূন্য, মাঝে kT ≈ 0.4ε এর কাছে সর্বোচ্চ (শটকি অসংগতি)।"
},
{
"id": "TH131",
"topic": "th",
"diff": 2,
"q": "A diatomic ideal gas (rotations active, vibrations frozen) is heated at constant pressure. The fraction of the absorbed heat that is converted into work done by the gas is",
"opts": [
"2/7",
"2/5",
"1/2",
"5/7",
"1"
],
"ans": 0,
"solve": "Q = nC_P ΔT = (7/2)nR ΔT and W = P ΔV = nR ΔT. W/Q = R/C_P = 2/7.",
"expl": "For a monatomic gas the fraction is 2/5. The rest raises the internal energy.",
"bn": "স্থির চাপে দ্বি-পরমাণুক গ্যাসে শোষিত তাপের R/C_P = 2/7 অংশ কাজে রূপান্তরিত হয়।"
},
{
"id": "TH132",
"topic": "th",
"diff": 3,
"q": "A monatomic ideal gas runs around a rectangular cycle in the P-V plane with corners (P₀, V₀), (2P₀, V₀), (2P₀, 2V₀), (P₀, 2V₀), traversed in that order. The efficiency of the cycle is about",
"opts": [
"10%",
"15%",
"25%",
"33%",
"50%"
],
"ans": 1,
"solve": "Work = P₀V₀ (area). Heat enters on the two first legs: constant-volume heating (3/2)V₀(P₀) = 1.5P₀V₀ and constant-pressure expansion (5/2)(2P₀)(V₀) = 5P₀V₀. η = 1/6.5 ≈ 15%.",
"expl": "Count heat input only on legs where heat flows in. A Carnot engine between the extreme temperatures (T ratio 4) would give 75%.",
"bn": "আয়তাকার চক্রে কাজ P₀V₀ এবং শোষিত তাপ 6.5P₀V₀, তাই দক্ষতা প্রায় 15%।"
},
{
"id": "TH133",
"topic": "th",
"diff": 1,
"q": "From the fundamental relation dU = T dS − P dV, the partial derivative (∂U/∂S)_V equals",
"opts": [
"T",
"P",
"V",
"S/T",
"−P"
],
"ans": 0,
"solve": "Read it off: at constant V, dU = T dS.",
"expl": "Temperature is defined thermodynamically as the rate of change of U with S at fixed V.",
"bn": "dU = T dS − P dV থেকে স্থির আয়তনে (∂U/∂S)_V = T।"
},
{
"id": "TH134",
"topic": "th",
"diff": 3,
"q": "For a van der Waals gas (P + an²/V²)(V − nb) = nRT, the derivative (∂U/∂V)_T equals",
"opts": [
"0",
"−an²/V²",
"an²/V²",
"nbP/V",
"nRT/(V − nb)"
],
"ans": 2,
"solve": "(∂U/∂V)_T = T(∂P/∂T)_V − P. Here (∂P/∂T)_V = nR/(V − nb), so the result is nRT/(V − nb) − P = an²/V².",
"expl": "The energy rises with volume because molecules move apart against their attraction. For an ideal gas the result is zero.",
"bn": "ভ্যান ডার ওয়ালস গ্যাসে (∂U/∂V)_T = an²/V², যা আন্তঃআণবিক আকর্ষণের ফল।"
},
{
"id": "TH135",
"topic": "th",
"diff": 3,
"q": "For a Maxwell speed distribution with most probable speed v_p, the probability density at speed 2v_p divided by that at v_p is about",
"opts": [
"0.05",
"0.1",
"0.2",
"0.5",
"1"
],
"ans": 2,
"solve": "f(v) ∝ v² e^(−v²/v_p²). The ratio is [4 e^(−4)]/[e^(−1)] = 4e^(−3) ≈ 0.20.",
"expl": "The v² factor gives 4, and the exponential gives e^(−3) ≈ 0.05.",
"bn": "ম্যাক্সওয়েল বণ্টনে 2v_p ও v_p বেগে সম্ভাবনা ঘনত্বের অনুপাত 4e^(−3) ≈ 0.2।"
},
{
"id": "TH136",
"topic": "th",
"diff": 1,
"q": "A block with constant heat capacity 1000 J/K is heated reversibly from 300 K to 600 K. Its entropy increases by about",
"opts": [
"230 J/K",
"500 J/K",
"690 J/K",
"1000 J/K",
"1500 J/K"
],
"ans": 2,
"solve": "ΔS = ∫C dT/T = C ln(600/300) = 1000 × 0.693 ≈ 690 J/K.",
"expl": "With constant heat capacity, entropy grows with the logarithm of the temperature ratio.",
"bn": "স্থির তাপধারকত্বের বস্তুর তাপমাত্রা দ্বিগুণ হলে এনট্রপি C ln 2 ≈ 690 J/K বাড়ে।"
},
{
"id": "TH137",
"topic": "th",
"diff": 2,
"q": "A box holds 100 gas molecules that move independently. The probability of finding all of them in the left half of the box at a given instant is about",
"opts": [
"10⁻⁶⁰",
"10⁻³⁰",
"10⁻¹⁰",
"10⁻²",
"0.5"
],
"ans": 1,
"solve": "Each molecule is in the left half with probability 1/2, so P = 2⁻¹⁰⁰ = (2¹⁰)⁻¹⁰ ≈ (10³)⁻¹⁰ = 10⁻³⁰.",
"expl": "Macroscopic irreversibility is statistical. For 10²³ molecules the probability is unimaginably small.",
"bn": "100 টি অণু একসাথে বাক্সের বাম অর্ধেকে থাকার সম্ভাবনা 2⁻¹⁰⁰ ≈ 10⁻³⁰।"
},
{
"id": "TH138",
"topic": "th",
"diff": 2,
"q": "A real gas such as nitrogen is throttled through a porous plug from high to low pressure, starting below its inversion temperature. Which is true?",
"opts": [
"Its enthalpy stays constant and its temperature rises",
"Its entropy stays constant and its temperature drops",
"Its internal energy stays constant and its temperature drops",
"Its enthalpy stays constant and its temperature drops",
"Its temperature stays constant, as for any gas"
],
"ans": 3,
"solve": "A throttling process conserves enthalpy. Below the inversion temperature the Joule-Thomson coefficient (∂T/∂P)_H is positive, so a pressure drop cools the gas.",
"expl": "Joule-Thomson cooling, repeated with heat exchange, is how air and nitrogen are liquefied.",
"bn": "বিপরীতমুখী তাপমাত্রার নিচে বাস্তব গ্যাসের থ্রটলিংয়ে এনথালপি স্থির থাকে এবং তাপমাত্রা কমে।"
},
{
"id": "TH139",
"topic": "th",
"diff": 2,
"q": "A surface absorbs 90% of incident radiation at a particular wavelength. By Kirchhoff's law of thermal radiation, its emissivity at that wavelength and temperature is",
"opts": [
"0.1",
"0",
"0.9",
"it cannot be fixed without knowing the temperature",
"1"
],
"ans": 2,
"solve": "In thermal equilibrium, emission must balance absorption at each wavelength, so emissivity equals absorptivity: ε = 0.9.",
"expl": "Good absorbers are good emitters. A perfect absorber (blackbody) is the best emitter.",
"bn": "কির্শফের সূত্রে নির্দিষ্ট তরঙ্গদৈর্ঘ্যে নির্গমন ক্ষমতা শোষণ ক্ষমতার সমান, তাই 0.9।"
},
{
"id": "TH140",
"topic": "th",
"diff": 3,
"q": "A small black sphere in empty space at 0 K cools only by radiation, and its heat capacity is constant. The time to cool from T₀/2 to T₀/4 is how many times the time to cool from T₀ to T₀/2?",
"opts": [
"2",
"4",
"7",
"8",
"16"
],
"ans": 3,
"solve": "C dT/dt = −AσT⁴ gives t ∝ 1/T³ − 1/T₀³. From T₀ to T₀/2: 8 − 1 = 7. From T₀/2 to T₀/4: 64 − 8 = 56. Ratio 56/7 = 8.",
"expl": "Radiative cooling slows down sharply as T falls, because the power drops as T⁴.",
"bn": "বিকিরণে শীতলীকরণে t ∝ 1/T³, তাই T₀/2 থেকে T₀/4 পর্যন্ত সময় প্রথম ধাপের 8 গুণ।"
},
{
"id": "TH141",
"topic": "th",
"diff": 2,
"q": "Treat water vapor (H₂O, a rigid nonlinear molecule) as an ideal gas with vibrations frozen. Its molar heat capacity at constant volume is",
"opts": [
"3R/2",
"5R/2",
"3R",
"7R/2",
"6R"
],
"ans": 2,
"solve": "A nonlinear rigid molecule has 3 translational and 3 rotational quadratic terms, each giving R/2. C_V = 3R.",
"expl": "Linear molecules have only 2 rotational degrees of freedom (5R/2).",
"bn": "অ-রৈখিক দৃঢ় অণুর 3 টি স্থানান্তর ও 3 টি ঘূর্ণন মাত্রা, তাই C_V = 3R।"
},
{
"id": "AT01",
"topic": "at",
"diff": 1,
"q": "The Balmer series of hydrogen consists of transitions ending on the level",
"opts": [
"n = 3",
"n = 4",
"n = 2",
"n = ∞",
"n = 1"
],
"ans": 2,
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
"Infrared",
"Visible",
"Ultraviolet",
"Gamma ray",
"Radio"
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
"Δℓ = 0, ±1",
"Δℓ = ±1",
"any Δℓ",
"Δℓ = 0",
"Δℓ = ±2"
],
"ans": 1,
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
"0 only",
"any",
"±1 only",
"±2",
"0, ±1"
],
"ans": 4,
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
"it is degenerate with 2p",
"the photon would carry too much energy",
"a single-photon electric dipole transition to 1s is forbidden (Δℓ = 0)",
"it has the lowest energy",
"it has no electrons"
],
"ans": 2,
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
"the finite nuclear mass only",
"spin-orbit coupling together with relativistic corrections",
"the Stark effect",
"the nuclear spin",
"electron-electron repulsion"
],
"ans": 1,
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
"the 2s → 2p transition",
"the Lamb shift",
"the n = 2 → 1 transition"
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
"3 lines",
"5 lines",
"2 lines",
"a continuum",
"4 lines"
],
"ans": 0,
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
"Z²",
"Z",
"Z − 1",
"A (mass number)",
"1/Z"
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
"all electrons paired",
"the smallest total spin S",
"J = 0 always",
"the smallest L",
"the largest total spin S"
],
"ans": 4,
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
"¹D₂",
"³P₀",
"³P₂",
"¹S₀",
"²P₁/₂"
],
"ans": 1,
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
"they have one valence electron",
"they have completely filled electron shells",
"they are heavy",
"they are gases",
"they have no neutrons"
],
"ans": 1,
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
"of relativity only",
"the nucleus is heavier",
"low-ℓ orbitals penetrate the inner electron core and feel more nuclear charge"
],
"ans": 4,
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
"S = 1/2, L = 2, J = 3/2",
"S = 2, L = 1, J = 3/2",
"S = 1, L = 1, J = 3/2",
"S = 3/2, L = 1, J = 2",
"S = 1/2, L = 1, J = 3/2"
],
"ans": 4,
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
"a single energy level",
"thermal equilibrium",
"absence of stimulated emission",
"a continuous spectrum",
"population inversion"
],
"ans": 4,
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
"twice the frequency",
"the same frequency, phase, direction and polarization",
"lower energy",
"the opposite phase",
"a random direction"
],
"ans": 1,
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
"ν",
"independent of ν",
"1/ν",
"ν³",
"ν²"
],
"ans": 3,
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
"light is a wave",
"electrons have spin",
"the nucleus is small",
"atoms have discrete energy levels",
"electrons are waves"
],
"ans": 3,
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
"the Stark effect",
"quantum electrodynamics (vacuum fluctuations)",
"the Dirac equation alone",
"nuclear spin",
"classical electromagnetism"
],
"ans": 1,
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
"T",
"T²",
"√T",
"1/T",
"independent of T"
],
"ans": 2,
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
"6a₀",
"a₀/3",
"9a₀",
"a₀/9",
"3a₀"
],
"ans": 2,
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
"c",
"c/137",
"c/10⁶",
"c/2",
"c/1836"
],
"ans": 1,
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
"½ μ_B",
"μ_B",
"2μ_B",
"μ_N",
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
"only one line appears",
"electron spin contributes, so the Landé g-factor differs from 1",
"an electric field is applied",
"nuclear spin is involved",
"the field is very strong"
],
"ans": 1,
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
"the nucleus recoils",
"the magnetic field is so strong that L and S decouple",
"the atom is ionized",
"the magnetic field is very weak",
"an electric field splits levels"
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
"Auger effect",
"Zeeman effect",
"Compton effect",
"Lamb shift",
"Stark effect"
],
"ans": 4,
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
"n = 3, ℓ = 1",
"n = 2, ℓ = 2",
"n = 3, ℓ = 3",
"n = 3, ℓ = 0",
"n = 3, ℓ = 2"
],
"ans": 4,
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
"electrons repel each other",
"no two electrons in an atom can have the same set of four quantum numbers",
"spin is ½",
"electrons fill the lowest levels first",
"energy is quantized"
],
"ans": 1,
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
"maximum L and S",
"it depends on n",
"L = 0, S = 1/2",
"L = 0, S = 0",
"L = 1, S = 0"
],
"ans": 3,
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
"j = 0",
"j = ℓ + ½",
"they are degenerate",
"j = ℓ − ½"
],
"ans": 2,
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
"the Zeeman effect",
"isotope shift",
"the Stark effect",
"hyperfine splitting of 3s"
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
"ionization by photons",
"emission of a photon after an inner-shell vacancy is filled",
"electron capture by a nucleus",
"pair production",
"emission of an electron (instead of an X-ray) when an inner-shell vacancy is filled"
],
"ans": 4,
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
"³P₁ → ¹S₀",
"³S₁ → ¹P₁",
"²P₁/₂ → ²S₁/₂",
"¹S₀ → ¹S₀",
"²D₅/₂ → ²S₁/₂"
],
"ans": 2,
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
"the proton's magnetic moment is about 1000 times smaller than the electron's",
"the electron is in an s state",
"hyperfine effects are relativistic",
"the nucleus is very far away",
"the proton has no spin"
],
"ans": 0,
"solve": "The nuclear magneton is smaller than the Bohr magneton by m_e/m_p ≈ 1/1836.",
"expl": "This is why the 21 cm line has such a low frequency.",
"bn": "হাইপারফাইন বিভাজন ছোট, কারণ প্রোটনের চৌম্বক ভ্রামক ইলেকট্রনের প্রায় 1000 ভাগের এক ভাগ।"
},
{
"id": "AT54",
"topic": "at",
"diff": 2,
"q": "Compared with the Balmer lines of ordinary hydrogen, the Balmer lines of deuterium are",
"opts": [
"shorter by a factor of 2",
"slightly longer in wavelength, by about 0.03%",
"longer in wavelength by about 3%",
"slightly shorter in wavelength, by about 0.03%",
"identical, because the nuclear charge is the same"
],
"ans": 3,
"solve": "With reduced mass μ = m_e M/(m_e + M), the Rydberg constant is R_∞/(1 + m_e/M). The heavier deuteron gives a larger R, so wavelengths are shorter by about m_e/(2m_p) ≈ 1/3700 ≈ 0.03%.",
"expl": "The isotope shift from the reduced mass is how deuterium was discovered in 1931.",
"bn": "ডিউটেরিয়ামের নিউক্লিয়াস ভারী, তাই হ্রাসকৃত ভরের কারণে এর বামার রেখাগুলোর তরঙ্গদৈর্ঘ্য প্রায় 0.03% ছোট।"
},
{
"id": "AT55",
"topic": "at",
"diff": 2,
"q": "Ignoring reduced-mass effects, which transition of the helium ion He⁺ has the same wavelength as the Lyman-α line of hydrogen (n = 2 → 1)?",
"opts": [
"n = 4 → n = 3",
"n = 4 → n = 2",
"n = 6 → n = 4",
"n = 2 → n = 1",
"n = 3 → n = 2"
],
"ans": 1,
"solve": "E ∝ Z²(1/n_f² − 1/n_i²). For He⁺ (Z = 2), 4 → 2 gives 4(1/4 − 1/16) = 3/4, the same as hydrogen 2 → 1 gives 1(1 − 1/4) = 3/4.",
"expl": "Doubling both n values cancels the Z² = 4 factor.",
"bn": "He⁺ আয়নের n = 4 → 2 সংক্রমণ হাইড্রোজেনের লাইম্যান-α রেখার সমান তরঙ্গদৈর্ঘ্যের, কারণ Z² এর প্রভাব n দ্বিগুণে বাতিল হয়।"
},
{
"id": "AT56",
"topic": "at",
"diff": 2,
"q": "The Lyman-α line of hydrogen has wavelength 121.6 nm. The Lyman-α line of the hydrogen-like ion C⁵⁺ (Z = 6) has wavelength about",
"opts": [
"0.56 nm",
"3.4 nm",
"4.9 nm",
"20 nm",
"61 nm"
],
"ans": 1,
"solve": "For a one-electron ion, energies scale as Z², so wavelengths scale as 1/Z². 121.6/36 ≈ 3.4 nm.",
"expl": "Do not apply the (Z − 1)² Moseley screening (4.9 nm) to a one-electron ion. There is nothing to screen.",
"bn": "এক-ইলেকট্রন আয়নে তরঙ্গদৈর্ঘ্য 1/Z² অনুপাতে কমে, তাই C⁵⁺ এর লাইম্যান-α ≈ 121.6/36 ≈ 3.4 nm।"
},
{
"id": "AT57",
"topic": "at",
"diff": 3,
"q": "For the hydrogen ground state ψ ∝ e^(−r/a₀), the expectation value ⟨r⟩ of the electron-proton distance is",
"opts": [
"2a₀",
"a₀",
"3a₀",
"a₀/2",
"3a₀/2"
],
"ans": 4,
"solve": "⟨r⟩ = ∫r·r²e^(−2r/a₀) dr / ∫r²e^(−2r/a₀) dr = [3!(a₀/2)⁴]/[2!(a₀/2)³] = 3a₀/2.",
"expl": "The most probable radius (peak of r²|ψ|²) is a₀, but the mean is larger because of the long tail.",
"bn": "হাইড্রোজেনের ভূমি অবস্থায় গড় দূরত্ব ⟨r⟩ = 3a₀/2, যদিও সর্বাধিক সম্ভাব্য দূরত্ব a₀।"
},
{
"id": "AT58",
"topic": "at",
"diff": 3,
"q": "Including fine structure (Dirac theory) but ignoring the Lamb shift and hyperfine structure, the n = 3 level of hydrogen splits into how many distinct energies?",
"opts": [
"3",
"5",
"6",
"9",
"18"
],
"ans": 0,
"solve": "In the Dirac result the energy depends only on n and j. For n = 3, ℓ = 0, 1, 2 give j = 1/2, 3/2, 5/2, so there are 3 distinct energies.",
"expl": "States with the same n and j but different ℓ (such as 3s₁/₂ and 3p₁/₂) stay degenerate until the Lamb shift.",
"bn": "ডিরাক তত্ত্বে শক্তি কেবল n ও j এর উপর নির্ভর করে, তাই n = 3 স্তর j = 1/2, 3/2, 5/2 এই 3টি শক্তিতে ভাগ হয়।"
},
{
"id": "AT59",
"topic": "at",
"diff": 2,
"q": "The Landé g-factor is g_J = 1 + [J(J+1) + S(S+1) − L(L+1)]/[2J(J+1)]. For an atom in the ²P₁/₂ state, g_J is",
"opts": [
"2/3",
"1",
"4/3",
"3/2",
"2"
],
"ans": 0,
"solve": "L = 1, S = 1/2, J = 1/2. g_J = 1 + (3/4 + 3/4 − 2)/(2 × 3/4) = 1 − (1/2)/(3/2) = 2/3.",
"expl": "For ²P₃/₂ the same formula gives 4/3, and for ²S₁/₂ it gives 2.",
"bn": "²P₁/₂ অবস্থার জন্য লান্ডে g-গুণক 2/3।"
},
{
"id": "AT60",
"topic": "at",
"diff": 3,
"q": "In a weak magnetic field, into how many components does the sodium D₂ line (²P₃/₂ → ²S₁/₂) split?",
"opts": [
"2",
"3",
"4",
"6",
"9"
],
"ans": 3,
"solve": "g(²P₃/₂) = 4/3 gives m_J g_J = ±2, ±2/3, and g(²S₁/₂) = 2 gives ±1. With Δm_J = 0, ±1 the photon energy shifts are ±1/3, ±1, ±5/3 (in units of μ_B B), so 6 lines.",
"expl": "Unequal g-factors in the two levels make the anomalous Zeeman pattern richer than the normal triplet. The D₁ line gives 4 components.",
"bn": "দুর্বল চৌম্বক ক্ষেত্রে সোডিয়ামের D₂ রেখা অস্বাভাবিক জিম্যান প্রভাবে 6টি উপাংশে ভাগ হয়।"
},
{
"id": "AT61",
"topic": "at",
"diff": 2,
"q": "Which of the following transitions in hydrogen is forbidden for electric dipole radiation?",
"opts": [
"3d → 2p",
"3p → 1s",
"3d → 1s",
"3s → 2p",
"4f → 3d"
],
"ans": 2,
"solve": "Electric dipole transitions need Δℓ = ±1. 3d → 1s has Δℓ = −2, so it is forbidden. All the others have Δℓ = ±1.",
"expl": "Δn has no restriction. Only ℓ (parity) and m are restricted.",
"bn": "3d → 1s সংক্রমণে Δℓ = −2, তাই এটি বৈদ্যুতিক দ্বিমেরু বিকিরণের জন্য নিষিদ্ধ।"
},
{
"id": "AT62",
"topic": "at",
"diff": 2,
"q": "The fine-structure splitting of a level scales with nuclear charge as Z⁴ for hydrogen-like ions. For the same n and ℓ, the fine-structure splitting in He⁺ is how many times that in hydrogen?",
"opts": [
"1",
"2",
"4",
"8",
"16"
],
"ans": 4,
"solve": "Z = 2, so the factor is 2⁴ = 16.",
"expl": "Gross energies go as Z², fine structure as Z⁴α², so relativistic effects matter more for heavy ions.",
"bn": "হাইড্রোজেন-সদৃশ আয়নে সূক্ষ্ম গঠনের বিভাজন Z⁴ অনুপাতে বাড়ে, তাই He⁺ এ এটি 16 গুণ।"
},
{
"id": "AT63",
"topic": "at",
"diff": 2,
"q": "As the photon energy is increased through the K absorption edge of a metal, the X-ray absorption coefficient of the metal",
"opts": [
"rises abruptly, because photons can now eject 1s electrons",
"becomes independent of energy",
"drops abruptly to zero",
"decreases smoothly with no feature",
"oscillates periodically forever"
],
"ans": 0,
"solve": "Just above the K-shell binding energy a new absorption channel opens (photoionization of 1s electrons), so the absorption jumps up. Between edges it falls with energy.",
"expl": "Absorption edges mark inner-shell binding energies and are used to identify elements.",
"bn": "K শোষণ প্রান্ত পেরোলে ফোটন 1s ইলেকট্রন মুক্ত করতে পারে, তাই শোষণ সহগ হঠাৎ বেড়ে যায়।"
},
{
"id": "AT64",
"topic": "at",
"diff": 2,
"q": "A hydrogen atom is excited to a Rydberg state with n = 100. The energy needed to ionize it is about",
"opts": [
"1.4 μeV",
"14 μeV",
"0.14 meV",
"1.4 meV",
"14 meV"
],
"ans": 3,
"solve": "E_n = 13.6 eV/n² = 13.6 eV/10⁴ ≈ 1.4 × 10⁻³ eV.",
"expl": "Rydberg atoms are huge (r ∝ n², here about 0.5 μm) and very weakly bound.",
"bn": "n = 100 অবস্থার হাইড্রোজেন পরমাণুর আয়নন শক্তি 13.6 eV/10⁴ ≈ 1.4 meV।"
},
{
"id": "AT65",
"topic": "at",
"diff": 2,
"q": "The rotational energy levels of a rigid diatomic molecule with moment of inertia I are E_J = ħ²J(J+1)/(2I). Its pure rotational absorption spectrum consists of lines that are",
"opts": [
"spaced in proportion to J², starting at ħ²/(2I)",
"equally spaced, with spacing ħ²/(2I)",
"a single line at ħ²/I",
"converging toward a series limit, like the Balmer series",
"equally spaced, with spacing ħ²/I"
],
"ans": 4,
"solve": "With ΔJ = +1, the photon energy is E_(J+1) − E_J = ħ²(J+1)/I. Successive lines differ by ħ²/I.",
"expl": "Measuring the line spacing gives I and hence the bond length.",
"bn": "দৃঢ় দ্বি-পরমাণুক অণুর ঘূর্ণন বর্ণালির রেখাগুলো সমান ব্যবধানে থাকে, ব্যবধান ħ²/I।"
},
{
"id": "AT66",
"topic": "at",
"diff": 2,
"q": "The 21 cm hyperfine line of hydrogen corresponds to a photon energy of about (hc ≈ 1.24 × 10⁻⁶ eV·m)",
"opts": [
"5.9 neV",
"59 neV",
"0.59 μeV",
"1.2 μeV",
"5.9 μeV"
],
"ans": 4,
"solve": "E = hc/λ = 1.24 × 10⁻⁶ eV·m / 0.21 m ≈ 5.9 × 10⁻⁶ eV.",
"expl": "This tiny energy is far below kT in interstellar gas, so both hyperfine levels are populated.",
"bn": "21 cm রেখার ফোটন শক্তি hc/λ ≈ 5.9 μeV।"
},
{
"id": "AT67",
"topic": "at",
"diff": 3,
"q": "Hydrogen in its ground state shows no energy shift linear in an applied electric field, but the n = 2 level does. The reason is that",
"opts": [
"the n = 2 level is ionized by the field",
"electric fields couple only to spin",
"the 2s and 2p states are degenerate and have opposite parity, so the field mixes them",
"the n = 2 level has nonzero nuclear spin",
"the ground state has a larger polarizability"
],
"ans": 2,
"solve": "A first-order shift needs a nonzero ⟨z⟩. A nondegenerate state of definite parity has ⟨z⟩ = 0. In n = 2, the degenerate 2s and 2p (m = 0) states mix into combinations with a permanent dipole moment.",
"expl": "The ground state shows only the quadratic Stark effect.",
"bn": "n = 2 স্তরে 2s ও 2p অবস্থা অপভ্রষ্ট এবং বিপরীত সমতার, তাই বৈদ্যুতিক ক্ষেত্র এদের মিশিয়ে রৈখিক স্টার্ক প্রভাব দেয়।"
},
{
"id": "AT68",
"topic": "at",
"diff": 3,
"q": "The ground-state configuration of oxygen is 1s²2s²2p⁴. By Hund's rules, its ground-state term is",
"opts": [
"³P₁",
"¹D₂",
"¹S₀",
"³P₀",
"³P₂"
],
"ans": 4,
"solve": "Four p electrons act like two holes. Maximum S = 1, then maximum L = 1, so ³P. The shell is more than half full, so the lowest level has the largest J = L + S = 2.",
"expl": "Carbon (2p², less than half full) has ³P₀. Oxygen (2p⁴) has ³P₂.",
"bn": "অক্সিজেনের (2p⁴) ভূমি অবস্থার টার্ম ³P₂, কারণ উপকক্ষ অর্ধেকের বেশি পূর্ণ হলে সর্বোচ্চ J সবচেয়ে নিচে থাকে।"
},
{
"id": "AT69",
"topic": "at",
"diff": 2,
"q": "The first ionization energy of helium is 24.6 eV. The energy needed to remove both electrons from a ground-state helium atom is about",
"opts": [
"24.6 eV",
"49.2 eV",
"54.4 eV",
"79.0 eV",
"108.8 eV"
],
"ans": 3,
"solve": "After the first electron leaves, He⁺ is hydrogen-like with Z = 2, so its ionization energy is 13.6 × 4 = 54.4 eV. Total = 24.6 + 54.4 = 79.0 eV.",
"expl": "108.8 eV would hold if the electrons did not repel each other.",
"bn": "হিলিয়ামের দুটি ইলেকট্রনই সরাতে 24.6 + 54.4 = 79.0 eV শক্তি লাগে।"
},
{
"id": "AT70",
"topic": "at",
"diff": 3,
"q": "A beam of ground-state nitrogen atoms (configuration 1s²2s²2p³) passes through a Stern-Gerlach magnet. Using Hund's rules for the ground term, the beam splits into how many components?",
"opts": [
"1",
"2",
"3",
"4",
"6"
],
"ans": 3,
"solve": "Three p electrons with parallel spins give S = 3/2. Then m_ℓ = +1, 0, −1 gives L = 0. The term is ⁴S₃/₂, and 2J + 1 = 4 beams.",
"expl": "The number of Stern-Gerlach beams is 2J + 1 for the ground level.",
"bn": "নাইট্রোজেনের ভূমি অবস্থা ⁴S₃/₂, তাই স্টার্ন-গার্লাক যন্ত্রে রশ্মি 2J + 1 = 4 ভাগে ভাগ হয়।"
},
{
"id": "AT71",
"topic": "at",
"diff": 2,
"q": "In a helium-neon laser, the main role of the helium atoms is to",
"opts": [
"act as the optical cavity mirrors",
"collect energy from the discharge in metastable levels and transfer it to neon by collisions",
"emit the 632.8 nm laser light",
"cool the neon atoms",
"absorb the laser light so that it does not escape"
],
"ans": 1,
"solve": "Electron impact excites He to long-lived metastable states. Their energies nearly match excited Ne levels, so collisions transfer energy and create a population inversion in neon. Neon emits the laser light.",
"expl": "Resonant energy transfer between nearly equal levels is efficient.",
"bn": "হিলিয়াম-নিয়ন লেজারে হিলিয়াম শক্তি সংগ্রহ করে সংঘর্ষের মাধ্যমে নিয়নে দেয়, আর নিয়ন লেজার আলো নিঃসরণ করে।"
},
{
"id": "AT72",
"topic": "at",
"diff": 2,
"q": "An excited atomic state has a lifetime of 10 ns. The natural linewidth (full width at half maximum, in frequency) of light emitted in its decay to the ground state is about",
"opts": [
"16 MHz",
"50 MHz",
"100 MHz",
"160 MHz",
"630 MHz"
],
"ans": 0,
"solve": "Δν = 1/(2πτ) = 1/(2π × 10⁻⁸ s) ≈ 1.6 × 10⁷ Hz.",
"expl": "In angular frequency the width is Δω = 1/τ. Divide by 2π for Δν.",
"bn": "10 ns আয়ুষ্কালের অবস্থার স্বাভাবিক রেখা প্রস্থ Δν = 1/(2πτ) ≈ 16 MHz।"
},
{
"id": "AT73",
"topic": "at",
"diff": 3,
"q": "The sodium D lines have wavelengths 589.0 nm and 589.6 nm. The energy splitting between the ²P₃/₂ and ²P₁/₂ levels is about (hc ≈ 1240 eV·nm)",
"opts": [
"2.1 meV",
"6.2 meV",
"21 meV",
"0.21 eV",
"2.1 eV"
],
"ans": 0,
"solve": "ΔE = hcΔλ/λ² = 1240 × 0.6/(589)² eV ≈ 744/(3.5 × 10⁵) eV ≈ 2.1 × 10⁻³ eV.",
"expl": "A small wavelength difference Δλ means ΔE/E = Δλ/λ. Here E ≈ 2.1 eV and Δλ/λ ≈ 10⁻³.",
"bn": "সোডিয়াম D রেখার ব্যবধান 0.6 nm, তাই ²P₃/₂ ও ²P₁/₂ স্তরের শক্তির পার্থক্য ≈ 2.1 meV।"
},
{
"id": "AT74",
"topic": "at",
"diff": 2,
"q": "The Paschen-α line of hydrogen comes from the transition n = 4 → n = 3. Its wavelength is about (R_H ≈ 1.097 × 10⁷ m⁻¹)",
"opts": [
"656 nm",
"1094 nm",
"1282 nm",
"1875 nm",
"4051 nm"
],
"ans": 3,
"solve": "1/λ = R(1/9 − 1/16) = 7R/144. λ = 144/(7 × 1.097 × 10⁷) m ≈ 1.875 × 10⁻⁶ m.",
"expl": "Paschen lines (ending on n = 3) are all in the infrared. 1282 nm is Paschen-β and 4051 nm is Brackett-α.",
"bn": "হাইড্রোজেনের n = 4 → 3 (প্যাশেন-α) রেখার তরঙ্গদৈর্ঘ্য প্রায় 1875 nm, যা অবলোহিত।"
},
{
"id": "AT75",
"topic": "at",
"diff": 2,
"q": "The short-wavelength limit of the hydrogen Balmer series is about (R_H ≈ 1.097 × 10⁷ m⁻¹)",
"opts": [
"122 nm",
"365 nm",
"410 nm",
"656 nm",
"820 nm"
],
"ans": 1,
"solve": "The limit is n = ∞ → 2: 1/λ = R/4, so λ = 4/R ≈ 3.65 × 10⁻⁷ m.",
"expl": "Series limits scale as n_f²: Lyman 91 nm, Balmer 365 nm, Paschen 820 nm.",
"bn": "বামার সিরিজের সীমা n = ∞ → 2, তরঙ্গদৈর্ঘ্য 4/R ≈ 365 nm।"
},
{
"id": "AT76",
"topic": "at",
"diff": 2,
"q": "The ratio of the wavelength of hydrogen Lyman-α (2 → 1) to that of Balmer-α (3 → 2) is",
"opts": [
"5/36",
"5/27",
"1/4",
"3/4",
"27/5"
],
"ans": 1,
"solve": "1/λ_Lyα = R(3/4) and 1/λ_Hα = R(5/36). So λ_Lyα/λ_Hα = (5/36)/(3/4) = 5/27 ≈ 0.185 (121.6 nm/656.3 nm).",
"expl": "Wavelength is inversely proportional to the bracket (1/n_f² − 1/n_i²).",
"bn": "লাইম্যান-α ও বামার-α তরঙ্গদৈর্ঘ্যের অনুপাত (5/36)/(3/4) = 5/27।"
},
{
"id": "AT77",
"topic": "at",
"diff": 2,
"q": "For the electron in the ground state of hydrogen (total energy −13.6 eV), the expectation values of kinetic and potential energy are",
"opts": [
"⟨K⟩ = +13.6 eV and ⟨V⟩ = −13.6 eV",
"⟨K⟩ = +13.6 eV and ⟨V⟩ = −27.2 eV",
"⟨K⟩ = +6.8 eV and ⟨V⟩ = −20.4 eV",
"⟨K⟩ = 0 and ⟨V⟩ = −13.6 eV",
"⟨K⟩ = +27.2 eV and ⟨V⟩ = −40.8 eV"
],
"ans": 1,
"solve": "For a 1/r potential the virial theorem gives 2⟨K⟩ = −⟨V⟩. With ⟨K⟩ + ⟨V⟩ = −13.6 eV, ⟨K⟩ = 13.6 eV and ⟨V⟩ = −27.2 eV.",
"expl": "In any Coulomb bound state E = −⟨K⟩ = ⟨V⟩/2.",
"bn": "ভিরিয়াল উপপাদ্যে হাইড্রোজেনের ভূমি অবস্থায় ⟨K⟩ = 13.6 eV এবং ⟨V⟩ = −27.2 eV।"
},
{
"id": "AT78",
"topic": "at",
"diff": 2,
"q": "In the Bohr model of hydrogen, the orbital frequency of the electron in the n = 2 orbit divided by that in the n = 1 orbit is",
"opts": [
"1/8",
"1/4",
"1/2",
"2",
"8"
],
"ans": 0,
"solve": "v ∝ 1/n and r ∝ n², so the orbital frequency v/(2πr) ∝ 1/n³. The ratio is 1/8.",
"expl": "Orbital frequency falls as n⁻³. This is the basis of the correspondence principle.",
"bn": "বোর মডেলে কক্ষপথীয় কম্পাঙ্ক n⁻³ এর সমানুপাতিক, তাই অনুপাত 1/8।"
},
{
"id": "AT79",
"topic": "at",
"diff": 3,
"q": "In the Bohr model of hydrogen, consider very large n. The frequency of the photon emitted in the transition n → n − 1 approaches",
"opts": [
"zero, faster than the orbital frequency",
"the orbital frequency divided by n",
"twice the classical orbital frequency",
"the classical orbital frequency of the electron in orbit n",
"the frequency of the Lyman-α line"
],
"ans": 3,
"solve": "E_n = −E₀/n², so E_n − E_(n−1) ≈ 2E₀/n³ for large n. This divided by h equals the orbital frequency, which also scales as 1/n³ with the same constant.",
"expl": "This is Bohr's correspondence principle. Quantum results merge with classical radiation for large quantum numbers.",
"bn": "বড় n এর জন্য n → n − 1 রূপান্তরের ফোটন কম্পাঙ্ক ধ্রুপদী কক্ষপথীয় কম্পাঙ্কের সমান হয় (সাদৃশ্য নীতি)।"
},
{
"id": "AT80",
"topic": "at",
"diff": 2,
"q": "In the Bohr model, the orbital magnetic moment of the electron in the orbit with quantum number n has magnitude",
"opts": [
"n²μ_B",
"μ_B/n²",
"nμ_B",
"μ_B/n",
"μ_B"
],
"ans": 2,
"solve": "A charge in a loop has μ = (e/2m)L. With L = nħ, μ = n eħ/(2m) = nμ_B.",
"expl": "The ratio μ/L = e/(2m) holds for any orbit, giving orbital g-factor 1.",
"bn": "বোর কক্ষপথে চৌম্বক ভ্রামক (e/2m)L = nμ_B।"
},
{
"id": "AT81",
"topic": "at",
"diff": 1,
"q": "Including spin, the number of distinct electron states in the n = 4 level of hydrogen is",
"opts": [
"4",
"8",
"16",
"32",
"64"
],
"ans": 3,
"solve": "There are n² = 16 orbital states (ℓ = 0 to 3, each with 2ℓ + 1 values of m), and two spin states each, so 2n² = 32.",
"expl": "Degeneracy of level n in hydrogen, with spin, is 2n².",
"bn": "স্পিনসহ হাইড্রোজেনের n = 4 স্তরে 2n² = 32 টি অবস্থা।"
},
{
"id": "AT82",
"topic": "at",
"diff": 2,
"q": "How many radial nodes (zeros of the radial wave function at finite r &gt; 0) does a hydrogen 4d wave function have?",
"opts": [
"0",
"1",
"2",
"3",
"4"
],
"ans": 1,
"solve": "Number of radial nodes = n − ℓ − 1 = 4 − 2 − 1 = 1.",
"expl": "Total nodes n − 1 split into ℓ angular nodes and n − ℓ − 1 radial nodes.",
"bn": "4d অবস্থায় অরীয় নোড সংখ্যা n − ℓ − 1 = 1।"
},
{
"id": "AT83",
"topic": "at",
"diff": 3,
"q": "The radial wave function of the hydrogen 2p state is proportional to r e^(−r/2a₀). The most probable distance of the electron from the nucleus is",
"opts": [
"4a₀",
"2a₀",
"5a₀",
"a₀",
"9a₀"
],
"ans": 0,
"solve": "P(r) = r²|R|² ∝ r⁴ e^(−r/a₀). dP/dr = 0 gives 4/r = 1/a₀, so r = 4a₀.",
"expl": "It equals the Bohr radius n²a₀ for the ℓ = n − 1 state. The mean ⟨r⟩ = 5a₀ is larger.",
"bn": "2p অবস্থায় P(r) ∝ r⁴e^(−r/a₀), তাই সর্বাধিক সম্ভাব্য দূরত্ব 4a₀।"
},
{
"id": "AT84",
"topic": "at",
"diff": 3,
"q": "For any hydrogen state with principal quantum number n, ⟨1/r⟩ = 1/(n²a₀). For n = 2 its value is",
"opts": [
"1/(8a₀)",
"1/(4a₀)",
"1/(2a₀)",
"1/a₀",
"4/a₀"
],
"ans": 1,
"solve": "⟨1/r⟩ = 1/(4a₀). Check with the virial theorem: ⟨V⟩ = −e²/(4πε₀) × 1/(4a₀) = −6.8 eV = 2E₂.",
"expl": "⟨1/r⟩ depends only on n, not on ℓ, because ⟨V⟩ = 2E_n.",
"bn": "হাইড্রোজেনে ⟨1/r⟩ = 1/(n²a₀), তাই n = 2 এ মান 1/(4a₀)।"
},
{
"id": "AT85",
"topic": "at",
"diff": 3,
"q": "The Fermi contact hyperfine interaction and the Darwin term of fine structure affect only hydrogen states with ℓ = 0. This is because",
"opts": [
"s states are the only states that are degenerate",
"the nucleus has no magnetic moment for other states",
"only s states have spin",
"s states have the largest orbital angular momentum",
"only s states have a nonzero probability density at the nucleus"
],
"ans": 4,
"solve": "Near r = 0 the radial function goes as r^ℓ, so |ψ(0)|² ≠ 0 only for ℓ = 0. Contact interactions sample ψ at the nucleus.",
"expl": "|ψ(0)|² = 1/(πa₀³n³) for s states and zero otherwise.",
"bn": "শুধু s অবস্থায় নিউক্লিয়াসে ইলেকট্রনের সম্ভাবনা ঘনত্ব শূন্য নয়, তাই কন্টাক্ট মিথস্ক্রিয়া শুধু s অবস্থায় কাজ করে।"
},
{
"id": "AT86",
"topic": "at",
"diff": 3,
"q": "The 3s valence electron of sodium has binding energy 5.14 eV. Writing E = −13.6 eV/(n − δ)², the quantum defect δ is about",
"opts": [
"0.14",
"0.37",
"0.63",
"1.37",
"1.63"
],
"ans": 3,
"solve": "n* = √(13.6/5.14) = √2.65 ≈ 1.63. With n = 3, δ = 3 − 1.63 ≈ 1.37.",
"expl": "Penetrating s orbitals feel more nuclear charge and have the largest quantum defects.",
"bn": "সোডিয়ামের 3s ইলেকট্রনের কার্যকর কোয়ান্টাম সংখ্যা 1.63, তাই কোয়ান্টাম ত্রুটি প্রায় 1.37।"
},
{
"id": "AT87",
"topic": "at",
"diff": 2,
"q": "The spectrum of neutral helium looks like two separate spectra (parahelium and orthohelium). The main reason is that",
"opts": [
"helium has two isotopes with different spectra",
"orthohelium and parahelium have different nuclei",
"electric dipole transitions between singlet and triplet states are forbidden because ΔS = 0",
"triplet states cannot radiate",
"singlet states have no fine structure and cannot be excited"
],
"ans": 2,
"solve": "The dipole operator does not act on spin, so in LS coupling ΔS = 0. Singlets (S = 0) and triplets (S = 1) form two systems that rarely connect.",
"expl": "The lowest triplet state, 1s2s ³S₁, is metastable for this reason.",
"bn": "ΔS = 0 নিয়মের কারণে হিলিয়ামের সিঙ্গলেট ও ট্রিপলেট অবস্থার মধ্যে রূপান্তর নিষিদ্ধ, তাই দুটি আলাদা বর্ণালি দেখা যায়।"
},
{
"id": "AT88",
"topic": "at",
"diff": 3,
"q": "In helium, the 1s2s ³S triplet level lies below the 1s2s ¹S singlet level. The reason is that",
"opts": [
"the triplet has larger spin-orbit coupling",
"the triplet electrons are closer to the nucleus because of the Pauli principle",
"the triplet has a larger reduced mass",
"the triplet has an antisymmetric spatial wave function, which keeps the electrons apart and reduces their Coulomb repulsion",
"the singlet has a symmetric spin function, which costs magnetic energy"
],
"ans": 3,
"solve": "The total wave function must be antisymmetric. The symmetric spin triplet needs an antisymmetric spatial part, which vanishes when r₁ = r₂, so the repulsion (and the energy) is lower. The difference is the exchange integral.",
"expl": "This exchange effect is an electrostatic effect, not a magnetic one. It is the origin of Hund's first rule.",
"bn": "ট্রিপলেটের স্থানিক তরঙ্গ অপেক্ষক অপ্রতিসম, তাই ইলেকট্রনগুলো দূরে থাকে এবং বিকর্ষণ কম হয়, ফলে শক্তি কম।"
},
{
"id": "AT89",
"topic": "at",
"diff": 3,
"q": "In the variational treatment of the helium ground state with trial function ∝ e^(−Z′(r₁ + r₂)/a₀), the optimal effective charge Z′ is",
"opts": [
"1.00",
"1.19",
"1.34",
"1.69",
"2.00"
],
"ans": 3,
"solve": "⟨H⟩ = [Z′² − 2ZZ′ + (5/8)Z′] × 27.2 eV. Minimizing gives Z′ = Z − 5/16 = 27/16 ≈ 1.69.",
"expl": "Each electron partly screens the nucleus from the other. The resulting energy, −77.5 eV, is close to the measured −79.0 eV.",
"bn": "হিলিয়ামের ভূমি অবস্থার ভেরিয়েশনাল হিসাবে কার্যকর চার্জ Z − 5/16 = 27/16 ≈ 1.69।"
},
{
"id": "AT90",
"topic": "at",
"diff": 2,
"q": "How many states (counting all M_J values of all J levels) belong to a ³P term?",
"opts": [
"3",
"5",
"6",
"9",
"15"
],
"ans": 3,
"solve": "(2S + 1)(2L + 1) = 3 × 3 = 9. Equivalently J = 0, 1, 2 gives 1 + 3 + 5 = 9.",
"expl": "Recoupling L and S into J never changes the total number of states.",
"bn": "³P টার্মে অবস্থা সংখ্যা (2S + 1)(2L + 1) = 9।"
},
{
"id": "AT91",
"topic": "at",
"diff": 1,
"q": "A ³D term splits by spin-orbit coupling into levels with",
"opts": [
"J = 1, 2, 3 and 4",
"J = 1, 2 and 3",
"J = 2 only",
"J = 1 and 3 only",
"J = 0, 1 and 2"
],
"ans": 1,
"solve": "With S = 1 and L = 2, J runs from |L − S| = 1 to L + S = 3 in integer steps.",
"expl": "The number of J levels is 2S + 1 when S ≤ L.",
"bn": "³D টার্মে S = 1, L = 2, তাই J = 1, 2, 3।"
},
{
"id": "AT92",
"topic": "at",
"diff": 3,
"q": "In LS coupling, the spin-orbit energy is proportional to J(J + 1) − L(L + 1) − S(S + 1). For a ³P term, the ratio [E(³P₂) − E(³P₁)]/[E(³P₁) − E(³P₀)] is",
"opts": [
"1/2",
"1",
"3/2",
"2",
"3"
],
"ans": 3,
"solve": "E(J) − E(J − 1) ∝ J (Landé interval rule). So the ratio is 2/1 = 2.",
"expl": "The interval rule is a quick test of pure LS coupling.",
"bn": "লান্দে ব্যবধান নিয়মে E(J) − E(J − 1) ∝ J, তাই ³P টার্মে অনুপাত 2।"
},
{
"id": "AT93",
"topic": "at",
"diff": 2,
"q": "Using g_J = 1 + [J(J+1) + S(S+1) − L(L+1)]/[2J(J+1)], the Landé g-factor of an atom in the ³P₂ level is",
"opts": [
"1",
"4/3",
"3/2",
"5/3",
"2"
],
"ans": 2,
"solve": "g = 1 + [6 + 2 − 2]/12 = 1 + 1/2 = 3/2.",
"expl": "Pure spin states give g = 2 and pure orbital states give g = 1. ³P₂ lies between.",
"bn": "³P₂ স্তরের লান্দে g-গুণক 1 + 6/12 = 3/2।"
},
{
"id": "AT94",
"topic": "at",
"diff": 3,
"q": "A spectral line at 500 nm from a singlet transition shows the normal Zeeman effect in a 1 T field. The wavelength separation between adjacent components is about (μ_B ≈ 5.8 × 10⁻⁵ eV/T, h ≈ 4.1 × 10⁻¹⁵ eV·s)",
"opts": [
"0.0001 nm",
"0.001 nm",
"0.01 nm",
"0.1 nm",
"1 nm"
],
"ans": 2,
"solve": "Δν = μ_B B/h ≈ 1.4 × 10¹⁰ Hz. Δλ = λ²Δν/c = (5 × 10⁻⁷)² × 1.4 × 10¹⁰/(3 × 10⁸) ≈ 1.2 × 10⁻¹¹ m ≈ 0.01 nm.",
"expl": "Zeeman shifts are about 14 GHz per tesla, tiny compared with optical frequencies (6 × 10¹⁴ Hz).",
"bn": "1 T ক্ষেত্রে 500 nm রেখার স্বাভাবিক জিমান বিভাজন প্রায় 0.01 nm।"
},
{
"id": "AT95",
"topic": "at",
"diff": 2,
"q": "A free electron (g ≈ 2) sits in a magnetic field of 0.35 T. The frequency of radiation that flips its spin (electron spin resonance) is about (μ_B ≈ 5.8 × 10⁻⁵ eV/T, h ≈ 4.1 × 10⁻¹⁵ eV·s)",
"opts": [
"35 MHz",
"490 MHz",
"4.9 GHz",
"9.8 GHz",
"98 GHz"
],
"ans": 3,
"solve": "hν = gμ_B B = 2 × 5.8 × 10⁻⁵ × 0.35 ≈ 4.1 × 10⁻⁵ eV. ν ≈ 4.1 × 10⁻⁵/4.1 × 10⁻¹⁵ ≈ 1.0 × 10¹⁰ Hz, about 9.8 GHz.",
"expl": "ESR runs at about 28 GHz per tesla, in the microwave X-band near 0.35 T.",
"bn": "0.35 T ক্ষেত্রে ইলেকট্রন স্পিন অনুনাদের কম্পাঙ্ক প্রায় 9.8 GHz।"
},
{
"id": "AT96",
"topic": "at",
"diff": 2,
"q": "The proton has g-factor g_p ≈ 5.6, and the nuclear magneton is μ_N ≈ 3.15 × 10⁻⁸ eV/T. The proton NMR frequency in a 1 T field is about (h ≈ 4.1 × 10⁻¹⁵ eV·s)",
"opts": [
"4.3 kHz",
"42.6 kHz",
"4.3 MHz",
"42.6 MHz",
"28 GHz"
],
"ans": 3,
"solve": "ΔE = g_p μ_N B ≈ 5.6 × 3.15 × 10⁻⁸ ≈ 1.76 × 10⁻⁷ eV. ν = ΔE/h ≈ 4.3 × 10⁷ Hz.",
"expl": "μ_N is 1836 times smaller than μ_B, so NMR is at radio frequencies while ESR is at microwave frequencies.",
"bn": "1 T ক্ষেত্রে প্রোটনের NMR কম্পাঙ্ক প্রায় 42.6 MHz।"
},
{
"id": "AT97",
"topic": "at",
"diff": 2,
"q": "For electric dipole transitions in an atom, the rule for the total angular momentum quantum number J is",
"opts": [
"ΔJ = 0, ±1, ±2",
"ΔJ = 0, ±1, but J = 0 → J = 0 is forbidden",
"any ΔJ, as long as parity changes",
"ΔJ = ±1 only",
"ΔJ = 0 only"
],
"ans": 1,
"solve": "The photon carries one unit of angular momentum, so J changes by at most 1 (triangle rule). A 0 → 0 transition cannot conserve angular momentum with a single photon.",
"expl": "Do not confuse ΔJ with Δℓ: for a single electron Δℓ = ±1 only, but ΔJ = 0 is allowed.",
"bn": "বৈদ্যুতিক দ্বিমেরু রূপান্তরে ΔJ = 0, ±1, তবে J = 0 থেকে J = 0 নিষিদ্ধ।"
},
{
"id": "AT98",
"topic": "at",
"diff": 3,
"q": "Which pair of configurations of a two-electron atom CANNOT be connected by an electric dipole transition?",
"opts": [
"Between 1s2s and 1s2p",
"Between 1s3d and 1s2p",
"Between 2p3s and 2p²",
"Between 1s2p and 1s3p",
"Between 1s4f and 1s3d"
],
"ans": 3,
"solve": "Electric dipole transitions must change parity, (−1)^(Σℓ). 1s2p and 1s3p both have odd parity. All the other pairs differ in parity.",
"expl": "Laporte rule: parity must change, and one electron changes ℓ by ±1.",
"bn": "লাপোর্ট নিয়মে দ্বিমেরু রূপান্তরে সমতা বদলাতে হয়। 1s2p ও 1s3p উভয়ই বিজোড়, তাই রূপান্তর নিষিদ্ধ।"
},
{
"id": "AT99",
"topic": "at",
"diff": 2,
"q": "The spontaneous lifetime of the upper hyperfine level of ground-state hydrogen (the 21 cm transition) is about",
"opts": [
"10⁻⁸ s",
"1 s",
"1 yr",
"10⁷ yr",
"10¹⁵ yr"
],
"ans": 3,
"solve": "It is a magnetic dipole transition at only 1.4 GHz. M1 rates are smaller than E1 by about α², and the rate scales as ν³. The result is A ≈ 2.9 × 10⁻¹⁵ s⁻¹, about 10⁷ years.",
"expl": "The line is still seen because the Galaxy contains so much hydrogen, and collisions keep the levels populated.",
"bn": "21 cm রূপান্তর চৌম্বক দ্বিমেরু ও খুব নিম্ন কম্পাঙ্কের, তাই আয়ু প্রায় 10⁷ বছর।"
},
{
"id": "AT100",
"topic": "at",
"diff": 2,
"q": "Using Moseley's law E(Kα) ∝ (Z − 1)², which element has a Kα energy four times that of iron (Z = 26)?",
"opts": [
"Z = 104",
"Z = 39",
"Z = 52",
"Z = 51",
"Z = 101"
],
"ans": 3,
"solve": "(Z − 1)² = 4 × 25², so Z − 1 = 50 and Z = 51 (antimony).",
"expl": "Moseley's law uses the screened charge Z − 1, not Z.",
"bn": "মোজলির সূত্রে (Z − 1)² চার গুণ হলে Z − 1 = 50, অর্থাৎ Z = 51।"
},
{
"id": "AT101",
"topic": "at",
"diff": 2,
"q": "An X-ray tube with a copper anode (K-shell binding energy about 9 keV, Kα energy 8.0 keV) is run at increasing voltage. The Cu Kα line first appears when the tube voltage exceeds about",
"opts": [
"any voltage, since the line is always present",
"8.0 kV, the Kα photon energy",
"4.5 kV, half the K-shell energy",
"9 kV, enough to remove a K-shell electron",
"1 kV, the L-shell binding energy"
],
"ans": 3,
"solve": "Kα (L → K) needs a vacancy in the K shell first. The incident electrons must have energy above the K binding energy, about 9 kV for copper.",
"expl": "The characteristic line energy is less than the energy needed to create the vacancy.",
"bn": "Kα রেখার জন্য প্রথমে K খোলে শূন্যস্থান লাগে, তাই ভোল্টেজ K বন্ধন শক্তি (প্রায় 9 kV) ছাড়াতে হয়।"
},
{
"id": "AT102",
"topic": "at",
"diff": 2,
"q": "The vibrational frequency of H³⁵Cl is ν_H. Assuming the same force constant, the vibrational frequency of D³⁵Cl is about",
"opts": [
"0.50ν_H",
"0.72ν_H",
"0.86ν_H",
"0.97ν_H",
"1.41ν_H"
],
"ans": 1,
"solve": "ν ∝ 1/√μ. μ(HCl) = 35/36 ≈ 0.972 u and μ(DCl) = 70/37 ≈ 1.89 u. Ratio = √(0.972/1.89) ≈ 0.72.",
"expl": "Because Cl is heavy, μ nearly doubles and the frequency drops by nearly 1/√2.",
"bn": "DCl এর হ্রাসকৃত ভর প্রায় দ্বিগুণ, তাই কম্পন কম্পাঙ্ক প্রায় 0.72 গুণ।"
},
{
"id": "AT103",
"topic": "at",
"diff": 2,
"q": "H₂ and D₂ have the same bond length. The spacing of the low-lying rotational energy levels of D₂, compared with H₂, is",
"opts": [
"twice as large",
"the same",
"1/√2 as large",
"1/4 as large",
"1/2 as large"
],
"ans": 4,
"solve": "E_J = ħ²J(J + 1)/(2μr²). μ(D₂) = 1 u is twice μ(H₂) = 0.5 u, so the spacing halves.",
"expl": "Rotational constants scale as 1/μ, vibrational frequencies as 1/√μ.",
"bn": "D₂ এর হ্রাসকৃত ভর দ্বিগুণ, তাই ঘূর্ণন শক্তিস্তরের ব্যবধান অর্ধেক।"
},
{
"id": "AT104",
"topic": "at",
"diff": 3,
"q": "The infrared vibration-rotation absorption band of HCl shows lines on both sides of the band center but no line at the center itself. The reason is that",
"opts": [
"the v = 0 → 1 transition is forbidden",
"the band center is absorbed by the CO₂ in air",
"the rotational constant is zero at the band center",
"the molecule has no permanent dipole moment",
"the selection rule is ΔJ = ±1, so ΔJ = 0 (a Q branch) is forbidden"
],
"ans": 4,
"solve": "For a ¹Σ diatomic molecule the dipole rule is Δv = ±1 with ΔJ = ±1. The R branch (ΔJ = +1) and P branch (ΔJ = −1) leave a gap where ΔJ = 0 would fall.",
"expl": "The gap at the band origin is about 4B wide, twice the line spacing 2B.",
"bn": "HCl এর কম্পন-ঘূর্ণন বর্ণালিতে ΔJ = ±1, তাই কেন্দ্রে Q শাখা নেই এবং ফাঁক থাকে।"
},
{
"id": "AT105",
"topic": "at",
"diff": 3,
"q": "In the pure rotational Raman spectrum of a linear molecule with rotational constant B (energies BJ(J + 1)), the spacing between adjacent Stokes lines is",
"opts": [
"B",
"2B",
"8B",
"6B",
"4B"
],
"ans": 4,
"solve": "Raman selection rule ΔJ = ±2. The shift for J → J + 2 is B(4J + 6), so adjacent lines differ by 4B.",
"expl": "Absorption (ΔJ = ±1) gives spacing 2B. Raman needs a change in polarizability, so even H₂ shows it.",
"bn": "ঘূর্ণন রামান বর্ণালিতে ΔJ = ±2, তাই পাশাপাশি রেখার ব্যবধান 4B।"
},
{
"id": "AT106",
"topic": "at",
"diff": 1,
"q": "Typical energy scales of molecular transitions (electronic, vibrational, rotational) are about",
"opts": [
"0.1 eV for all three",
"a few eV, 0.1 eV and 10⁻³ eV",
"MeV, keV and eV",
"10⁻³ eV, 0.1 eV and a few eV",
"a few eV, a few eV and 0.1 eV"
],
"ans": 1,
"solve": "Electronic transitions are visible/UV (eV). Vibrations are infrared (about 0.1 eV). Rotations are microwave/far infrared (about meV).",
"expl": "The ratios go roughly as 1 : √(m/M) : m/M, with m the electron mass and M the nuclear mass.",
"bn": "অণুর ইলেকট্রনীয়, কম্পন ও ঘূর্ণন শক্তি যথাক্রমে কয়েক eV, 0.1 eV ও 10⁻³ eV।"
},
{
"id": "AT107",
"topic": "at",
"diff": 2,
"q": "A four-level laser reaches population inversion more easily than a three-level laser mainly because",
"opts": [
"it uses spontaneous emission instead of stimulated emission",
"it has more photons per pump cycle",
"the lower laser level is above the ground state and empties quickly, so it stays nearly unpopulated",
"it does not need a resonant cavity",
"its upper level has a shorter lifetime"
],
"ans": 2,
"solve": "In a three-level laser the lower laser level is the ground state, so more than half of all atoms must be pumped. In a four-level laser the lower level decays fast and is nearly empty.",
"expl": "Nd:YAG and He-Ne are four-level systems. The ruby laser is three-level.",
"bn": "চার-স্তর লেজারে নিম্ন লেজার স্তর দ্রুত খালি হয়, তাই অল্প পাম্পেই জনসংখ্যা উল্টানো যায়।"
},
{
"id": "AT108",
"topic": "at",
"diff": 3,
"q": "For a visible transition with photon energy 2 eV in thermal equilibrium at room temperature (kT ≈ 0.025 eV), the ratio of the stimulated emission rate to the spontaneous emission rate is about",
"opts": [
"10⁻³⁵",
"10⁻¹⁰",
"10⁻²",
"1",
"10³⁵"
],
"ans": 0,
"solve": "The ratio is the photon occupation 1/(e^(hν/kT) − 1) ≈ e^(−80) ≈ 10⁻³⁵.",
"expl": "Thermal sources emit almost entirely by spontaneous emission at optical frequencies. Lasers need inversion.",
"bn": "কক্ষ তাপমাত্রায় দৃশ্যমান আলোর জন্য উদ্দীপিত ও স্বতঃস্ফূর্ত নির্গমনের অনুপাত e^(−80) ≈ 10⁻³⁵।"
},
{
"id": "AT109",
"topic": "at",
"diff": 3,
"q": "Einstein's analysis of absorption and emission between a lower level 1 (degeneracy g₁) and an upper level 2 (degeneracy g₂) requires",
"opts": [
"B₁₂ = 0 for allowed transitions",
"A₂₁ = B₂₁ at all frequencies",
"B₁₂ = B₂₁ always and A₂₁ ∝ ν",
"g₁B₁₂ = g₂B₂₁ and A₂₁/B₂₁ ∝ ν³",
"g₂B₁₂ = g₁B₂₁ and A₂₁/B₂₁ ∝ ν²"
],
"ans": 3,
"solve": "Demanding Planck's law in equilibrium gives g₁B₁₂ = g₂B₂₁ and A₂₁/B₂₁ = 8πhν³/c³.",
"expl": "The ν³ factor makes lasing much harder at short wavelengths such as X-rays.",
"bn": "আইনস্টাইন সহগের সম্পর্ক g₁B₁₂ = g₂B₂₁ এবং A₂₁/B₂₁ = 8πhν³/c³।"
},
{
"id": "AT110",
"topic": "at",
"diff": 3,
"q": "Hydrogen gas at 10⁴ K emits the Hα line at 656 nm. The Doppler width (FWHM) of the line is about (kT ≈ 0.86 eV, m_H c² ≈ 940 MeV)",
"opts": [
"0.0005 nm",
"0.005 nm",
"0.05 nm",
"0.5 nm",
"5 nm"
],
"ans": 2,
"solve": "Δλ/λ = √(8 ln 2 kT/(mc²)) = √(8 × 0.69 × 0.86/9.4 × 10⁸) ≈ 7 × 10⁻⁵. Δλ ≈ 656 × 7 × 10⁻⁵ ≈ 0.05 nm.",
"expl": "The thermal speed √(kT/m) ≈ 9 km/s gives v/c ≈ 3 × 10⁻⁵. The FWHM factor is 2.35.",
"bn": "10⁴ K তাপমাত্রায় Hα রেখার ডপলার প্রস্থ প্রায় 0.05 nm।"
},
{
"id": "AT111",
"topic": "at",
"diff": 2,
"q": "Including the proton spin (I = 1/2), the hydrogen 1s level splits by the hyperfine interaction into",
"opts": [
"F = 1/2 only, with 2 states",
"F = 1 and F = 0 levels, with 4 states in total",
"a single F = 1 level with 3 states",
"F = 1/2 and F = 3/2 levels, with 6 states in total",
"F = 0, 1 and 2 levels, with 9 states"
],
"ans": 1,
"solve": "F = J + I with J = 1/2 and I = 1/2 gives F = 1 (3 states) and F = 0 (1 state). 2 × 2 = 4 states in total.",
"expl": "The F = 1 → F = 0 transition is the 21 cm line.",
"bn": "প্রোটন স্পিনসহ হাইড্রোজেনের 1s স্তর F = 1 ও F = 0 তে ভাগ হয়, মোট 4 অবস্থা।"
},
{
"id": "AT112",
"topic": "at",
"diff": 2,
"q": "Positronium is a bound electron-positron pair. Ignoring fine structure, the wavelength of its 2 → 1 (Lyman-α) line is about",
"opts": [
"122 nm",
"243 nm",
"365 nm",
"486 nm",
"656 nm"
],
"ans": 1,
"solve": "The reduced mass is m_e/2, so all energies are half of hydrogen's. E = 10.2/2 = 5.1 eV and λ = 1240/5.1 ≈ 243 nm.",
"expl": "Halving the energy doubles the wavelength: 2 × 121.6 nm.",
"bn": "পজিট্রোনিয়ামের হ্রাসকৃত ভর m_e/2, তাই লাইম্যান-α তরঙ্গদৈর্ঘ্য হাইড্রোজেনের দ্বিগুণ, প্রায় 243 nm।"
},
{
"id": "AT113",
"topic": "at",
"diff": 2,
"q": "In the Bohr model, the orbit radius of a hydrogen atom in the Rydberg state n = 100 is about (a₀ = 0.053 nm)",
"opts": [
"0.53 nm",
"5.3 nm",
"53 nm",
"0.13 μm",
"0.53 μm"
],
"ans": 4,
"solve": "r = n²a₀ = 10⁴ × 0.053 nm = 530 nm ≈ 0.53 μm.",
"expl": "Rydberg atoms are huge and fragile, with very small binding energies (13.6 eV/n²).",
"bn": "n = 100 রিডবার্গ অবস্থায় কক্ষপথ ব্যাসার্ধ n²a₀ ≈ 0.53 μm।"
},
{
"id": "AT114",
"topic": "at",
"diff": 1,
"q": "The ground-state configuration of potassium (Z = 19) is",
"opts": [
"[Ne] 3s² 3p⁶ 3d¹",
"[Ar] 4s¹",
"[Ar] 3d¹",
"[Ar] 4p¹",
"[Kr] 5s¹"
],
"ans": 1,
"solve": "After argon (18 electrons), the 4s orbital lies below 3d because the penetrating s orbital sees more nuclear charge.",
"expl": "Madelung (n + ℓ) rule: 4s (n + ℓ = 4) fills before 3d (n + ℓ = 5).",
"bn": "পটাসিয়ামের ভূমি বিন্যাস [Ar] 4s¹, কারণ 4s কক্ষক 3d এর চেয়ে নিচে।"
},
{
"id": "AT115",
"topic": "at",
"diff": 3,
"q": "Iron has the outer configuration 3d⁶4s². According to Hund's rules, its ground-state term is",
"opts": [
"¹S₀",
"⁵S₂",
"⁵D₀",
"³F₄",
"⁵D₄"
],
"ans": 4,
"solve": "The filled 4s² adds nothing. For d⁶: five electrons fill m_ℓ = 2 to −2 with spin up, and the sixth goes to m_ℓ = 2 with spin down. S = 2, L = 2. The shell is more than half full, so J = L + S = 4.",
"expl": "More than half filled: highest J lies lowest. Less than half: lowest J.",
"bn": "হুন্ডের নিয়মে লোহার 3d⁶ বিন্যাসের ভূমি টার্ম ⁵D₄।"
},
{
"id": "AT116",
"topic": "at",
"diff": 2,
"q": "Fluorine has configuration 1s²2s²2p⁵. Its ground-state term is",
"opts": [
"²S₁/₂",
"²P₃/₂",
"²P₁/₂",
"⁴P₅/₂",
"²D₅/₂"
],
"ans": 1,
"solve": "One hole in the p shell: S = 1/2, L = 1. The shell is more than half full, so the highest J = 3/2 lies lowest.",
"expl": "A shell with one hole behaves like one electron, but with the fine-structure order inverted.",
"bn": "ফ্লোরিনের 2p⁵ বিন্যাসে একটি শূন্যস্থান, তাই ভূমি টার্ম ²P₃/₂।"
},
{
"id": "AT117",
"topic": "at",
"diff": 3,
"q": "Titanium has the outer configuration 3d²4s². According to Hund's rules, its ground-state term is",
"opts": [
"³F₄",
"¹D₂",
"¹G₄",
"³F₂",
"³P₀"
],
"ans": 3,
"solve": "Two d electrons with parallel spins: S = 1. Maximum L with different m_ℓ: 2 + 1 = 3 (F). Less than half full, so J = L − S = 2.",
"expl": "Apply the rules in order: maximize S, then L, then pick J by shell filling.",
"bn": "টাইটেনিয়ামের 3d² বিন্যাসে S = 1, L = 3 এবং অর্ধেকের কম পূর্ণ, তাই ভূমি টার্ম ³F₂।"
},
{
"id": "AT118",
"topic": "at",
"diff": 3,
"q": "For two equivalent p electrons (an np² configuration), the allowed LS terms are",
"opts": [
"³S, ¹P and ³D",
"¹P and ³P",
"³P only",
"¹S, ¹P, ¹D, ³S, ³P and ³D",
"¹S, ³P and ¹D"
],
"ans": 4,
"solve": "The Pauli principle allows only 15 states, C(6, 2). Terms with L + S even survive: ¹S (1) + ³P (9) + ¹D (5) = 15.",
"expl": "For nonequivalent electrons such as 2p3p all six terms (36 states) appear.",
"bn": "দুটি সমতুল্য p ইলেকট্রনের জন্য পাউলি নীতিতে কেবল ¹S, ³P ও ¹D টার্ম অনুমোদিত।"
},
{
"id": "AT119",
"topic": "at",
"diff": 2,
"q": "jj coupling, rather than LS coupling, gives a better description of the excited levels of",
"opts": [
"heavy atoms, where spin-orbit interaction is larger than the residual electrostatic interaction between electrons",
"atoms whose electrons all have ℓ = 0",
"light atoms such as helium",
"hydrogen only",
"atoms in very weak magnetic fields"
],
"ans": 0,
"solve": "Spin-orbit coupling grows rapidly with Z. When it beats the electron-electron electrostatic terms, each electron's l and s couple first to j.",
"expl": "Light atoms: LS (Russell-Saunders). Heavy atoms such as lead: close to jj.",
"bn": "ভারী পরমাণুতে স্পিন-অরবিট মিথস্ক্রিয়া বড় হয়, তাই jj যুগলন ভালো বর্ণনা দেয়।"
},
{
"id": "AT120",
"topic": "at",
"diff": 2,
"q": "According to the Dirac equation (no QED corrections), which pair of hydrogen states is exactly degenerate?",
"opts": [
"The states 2s₁/₂ and 2p₃/₂",
"The states 2p₁/₂ and 2p₃/₂",
"The states 1s₁/₂ and 2s₁/₂",
"The states 2s₁/₂ and 2p₁/₂",
"The states 3p₃/₂ and 3d₅/₂"
],
"ans": 3,
"solve": "Dirac energies depend only on n and j. 2s₁/₂ and 2p₁/₂ share n = 2, j = 1/2.",
"expl": "The small Lamb shift between them (about 1 GHz) is a QED effect.",
"bn": "ডিরাক তত্ত্বে শক্তি শুধু n ও j এর উপর নির্ভর করে, তাই 2s₁/₂ ও 2p₁/₂ সমশক্তির।"
},
{
"id": "AT121",
"topic": "at",
"diff": 1,
"q": "For electric dipole transitions in hydrogen, the allowed change in the principal quantum number n is",
"opts": [
"any change",
"Δn = 0 or ±1 only",
"Δn = 0 only",
"Δn = ±2 only",
"Δn = ±1 only"
],
"ans": 0,
"solve": "There is no selection rule on n. Lyman lines, for example, go from any n to n = 1, as long as Δℓ = ±1.",
"expl": "Selection rules restrict ℓ, m and parity, not n.",
"bn": "হাইড্রোজেনে দ্বিমেরু রূপান্তরে n এর কোনো বাধা নেই, যেকোনো পরিবর্তন সম্ভব।"
},
{
"id": "AT122",
"topic": "at",
"diff": 2,
"q": "The lifetime of the hydrogen 2p state, which decays to 1s by an allowed electric dipole transition, is about",
"opts": [
"1.6 ps",
"1.6 ns",
"1.6 μs",
"1.6 ms",
"0.12 s"
],
"ans": 1,
"solve": "The Lyman-α decay rate is A ≈ 6.3 × 10⁸ s⁻¹, so τ ≈ 1.6 ns.",
"expl": "0.12 s is the two-photon lifetime of the metastable 2s state.",
"bn": "হাইড্রোজেনের 2p অবস্থার আয়ু প্রায় 1.6 ns।"
},
{
"id": "AT123",
"topic": "at",
"diff": 1,
"q": "The Kα X-ray line of copper has photon energy 8.0 keV. Its wavelength is about (hc ≈ 1.24 keV·nm)",
"opts": [
"0.0077 nm",
"0.015 nm",
"0.031 nm",
"0.077 nm",
"0.15 nm"
],
"ans": 4,
"solve": "λ = hc/E = 1.24/8.0 nm ≈ 0.155 nm.",
"expl": "This wavelength, similar to atomic spacings, makes Cu Kα the standard source for X-ray diffraction.",
"bn": "তামার Kα রেখার তরঙ্গদৈর্ঘ্য 1.24/8.0 ≈ 0.15 nm।"
},
{
"id": "AT124",
"topic": "at",
"diff": 2,
"q": "Manganese has the outer configuration 3d⁵4s². By Hund's first rule, the number of unpaired electrons in its ground state is",
"opts": [
"1",
"2",
"3",
"5",
"7"
],
"ans": 3,
"solve": "Each of the five d orbitals holds one electron with parallel spin, so 5 unpaired electrons (S = 5/2). The 4s² pair is closed.",
"expl": "A half-filled shell has maximum spin and L = 0 (⁶S₅/₂).",
"bn": "ম্যাঙ্গানিজের 3d⁵ অর্ধপূর্ণ খোলে 5 টি অযুগ্ম ইলেকট্রন।"
},
{
"id": "AT125",
"topic": "at",
"diff": 2,
"q": "Two electrons are in a spin-triplet state (S = 1). Their spatial wave function must be",
"opts": [
"neither symmetric nor antisymmetric",
"zero everywhere",
"symmetric under exchange",
"antisymmetric under exchange of the two electrons",
"symmetric only if they are in the same orbital"
],
"ans": 3,
"solve": "The total wave function of two fermions is antisymmetric. The triplet spin states are symmetric, so the spatial part must be antisymmetric.",
"expl": "That is why two electrons in the same orbital must form a singlet.",
"bn": "ট্রিপলেট স্পিন অবস্থা প্রতিসম, তাই মোট অপ্রতিসমতার জন্য স্থানিক অংশ অপ্রতিসম হতে হয়।"
},
{
"id": "AT126",
"topic": "at",
"diff": 3,
"q": "In the Bohr model, the speed of the electron in the ground state of hydrogen-like uranium U⁹¹⁺ (Z = 92) is about",
"opts": [
"0.007c",
"0.07c",
"0.34c",
"0.67c",
"0.99c"
],
"ans": 3,
"solve": "v = Zαc/n = 92c/137 ≈ 0.67c.",
"expl": "For heavy ions Zα is not small, so relativistic (Dirac) corrections are large.",
"bn": "U⁹¹⁺ আয়নের ভূমি অবস্থায় ইলেকট্রনের বেগ Zαc ≈ 0.67c।"
},
{
"id": "AT127",
"topic": "at",
"diff": 3,
"q": "Ground-state positronium exists as para-positronium (spin singlet) and ortho-positronium (spin triplet). Which statement about their annihilation is correct?",
"opts": [
"Ortho cannot annihilate at all",
"Para decays into three photons and ortho into two",
"Para decays into two photons and ortho into three photons, so ortho lives much longer",
"Both decay into two photons with the same lifetime",
"Both decay into a single photon"
],
"ans": 2,
"solve": "Charge-conjugation parity is (−1)^(L+S). Para (L = 0, S = 0) has C = +1 and goes to 2γ (0.125 ns). Ortho (S = 1) has C = −1 and needs 3γ (about 142 ns).",
"expl": "One photon alone cannot conserve energy and momentum, and each extra photon costs a factor of α.",
"bn": "প্যারা-পজিট্রোনিয়াম দুটি ফোটনে এবং অর্থো-পজিট্রোনিয়াম তিনটি ফোটনে বিলুপ্ত হয়, তাই অর্থো অনেক দীর্ঘজীবী।"
},
{
"id": "AT128",
"topic": "at",
"diff": 3,
"q": "A hydrogen atom at rest emits a Lyman-α photon (10.2 eV). The recoil kinetic energy of the atom is about (m_H c² ≈ 940 MeV)",
"opts": [
"5.5 × 10⁻¹¹ eV",
"5.5 × 10⁻⁸ eV",
"1.1 × 10⁻⁵ eV",
"5.5 × 10⁻⁵ eV",
"0.01 eV"
],
"ans": 1,
"solve": "The atom's momentum equals E/c. E_recoil = E²/(2Mc²) = (10.2)²/(2 × 9.4 × 10⁸) ≈ 5.5 × 10⁻⁸ eV.",
"expl": "Recoil is far below the natural linewidth for optical lines, but not for nuclear gamma rays (hence the Mössbauer effect).",
"bn": "Lyman-α নির্গমনে হাইড্রোজেন পরমাণুর প্রতিক্ষেপ শক্তি E²/(2Mc²) ≈ 5.5 × 10⁻⁸ eV।"
},
{
"id": "AT129",
"topic": "at",
"diff": 3,
"q": "Including fine structure, how many distinct electric dipole components does the hydrogen 3d → 2p transition (n = 3, ℓ = 2 to n = 2, ℓ = 1) have?",
"opts": [
"3",
"4",
"5",
"6",
"9"
],
"ans": 0,
"solve": "3d has j = 3/2, 5/2 and 2p has j = 1/2, 3/2. Allowed (Δj = 0, ±1): 3/2 → 1/2, 3/2 → 3/2, 5/2 → 3/2. The 5/2 → 1/2 line has Δj = 2 and is forbidden.",
"expl": "Count all j-pairs, then remove those with |Δj| &gt; 1.",
"bn": "সূক্ষ্ম গঠনসহ হাইড্রোজেনের 3d → 2p রূপান্তরে Δj নিয়মে 3 টি উপাদান অনুমোদিত।"
},
{
"id": "AT130",
"topic": "at",
"diff": 3,
"q": "The first ionization energy of lithium (valence electron in 2s) is 5.39 eV. Treating the valence electron as hydrogen-like with n = 2, the effective nuclear charge it feels is about",
"opts": [
"1.00",
"1.26",
"1.59",
"2.00",
"2.52"
],
"ans": 1,
"solve": "E = 13.6 Z_eff²/n² gives Z_eff = 2√(5.39/13.6) = 2√0.396 ≈ 1.26.",
"expl": "Two 1s electrons screen most of the nuclear charge 3, but the 2s orbital penetrates a little.",
"bn": "লিথিয়ামের 2s ইলেকট্রনের কার্যকর নিউক্লীয় চার্জ 2√(5.39/13.6) ≈ 1.26।"
},
{
"id": "AT131",
"topic": "at",
"diff": 1,
"q": "The ground-state term of sodium (one 3s valence electron outside closed shells) is",
"opts": [
"²P₁/₂",
"²S₁/₂",
"²P₃/₂",
"¹S₀",
"³S₁"
],
"ans": 1,
"solve": "Closed shells give zero. One s electron: S = 1/2, L = 0, J = 1/2.",
"expl": "All alkali atoms have a ²S₁/₂ ground state.",
"bn": "সোডিয়ামের ভূমি টার্ম ²S₁/₂।"
},
{
"id": "AT132",
"topic": "at",
"diff": 2,
"q": "Atoms in a weak magnetic field along z are illuminated by σ⁺ circularly polarized light propagating along z. Each absorption changes the magnetic quantum number by",
"opts": [
"±2",
"a random amount, so no net polarization builds up",
"−1, so the atoms collect in the state of minimum m",
"0",
"+1, so repeated cycles pump the atoms toward the state of maximum m"
],
"ans": 4,
"solve": "A σ⁺ photon carries +ħ along z. Absorption gives Δm = +1, while spontaneous decay gives Δm = 0, ±1 at random. Over many cycles the atoms end up in the highest-m state.",
"expl": "This is optical pumping, the basis of atomic magnetometers and laser cooling schemes.",
"bn": "σ⁺ আলো শোষণে Δm = +1, তাই বারবার চক্রে পরমাণু সর্বোচ্চ m অবস্থায় জমা হয় (আলোক পাম্পিং)।"
},
{
"id": "AT133",
"topic": "at",
"diff": 2,
"q": "An atom in a ³P₀ level is placed in a weak magnetic field. Its first-order (linear) Zeeman shift is",
"opts": [
"μ_B B",
"μ_B B/2",
"zero, because J = 0 gives no net magnetic moment along any axis",
"2μ_B B",
"3μ_B B/2"
],
"ans": 2,
"solve": "The linear Zeeman energy is g_J μ_B B M_J. With J = 0, only M_J = 0 exists, so the shift vanishes.",
"expl": "Atomic clocks use J = 0 → J = 0 transitions partly because they are insensitive to magnetic fields.",
"bn": "³P₀ স্তরে J = 0, তাই রৈখিক জিমান সরণ শূন্য।"
},
{
"id": "AT134",
"topic": "at",
"diff": 3,
"q": "The measured spin g-factor of the free electron is slightly larger than 2. QED predicts it to be about",
"opts": [
"1.9977",
"2.0000",
"2.0012",
"2.0023",
"2.0116"
],
"ans": 3,
"solve": "The leading correction is (g − 2)/2 = α/(2π) ≈ 0.00116, so g ≈ 2.0023.",
"expl": "Schwinger's α/(2π) term is one of the most precisely tested predictions in physics.",
"bn": "ইলেকট্রনের স্পিন g-গুণক QED অনুযায়ী প্রায় 2.0023, কারণ (g − 2)/2 ≈ α/(2π)।"
},
{
"id": "AT135",
"topic": "at",
"diff": 2,
"q": "How many lines of the hydrogen Balmer series lie in the visible range 400-700 nm?",
"opts": [
"1",
"2",
"3",
"4",
"5"
],
"ans": 3,
"solve": "Hα 656 nm, Hβ 486 nm, Hγ 434 nm and Hδ 410 nm are visible. Hε is at 397 nm, just outside.",
"expl": "The Balmer lines crowd toward the series limit at 365 nm, in the near ultraviolet.",
"bn": "বামার সিরিজের Hα, Hβ, Hγ ও Hδ এই 4 টি রেখা 400-700 nm সীমায় দৃশ্যমান।"
},
{
"id": "AT136",
"topic": "at",
"diff": 3,
"q": "In saturated absorption spectroscopy, a strong pump beam and a weak probe beam of the same laser cross a gas cell in opposite directions. A narrow dip in the probe absorption appears only when the laser is tuned to the atomic resonance. This removes Doppler broadening because",
"opts": [
"the natural linewidth is increased",
"the two beams cancel each other's electric fields",
"the pump beam slows all atoms to rest",
"only atoms with zero velocity along the beams interact with both beams at the same time",
"the dip comes from atoms moving fastest along the beam"
],
"ans": 3,
"solve": "Counter-propagating beams see opposite Doppler shifts. They address the same atoms only when kv = 0, which happens exactly at resonance, so the dip has close to the natural width.",
"expl": "Doppler-free techniques resolve hyperfine structure hidden inside the Doppler profile.",
"bn": "বিপরীতমুখী দুটি রশ্মি একই পরমাণুর সাথে মিথস্ক্রিয়া করে শুধু যখন বেগের উপাংশ শূন্য, তাই ডপলার প্রসারণ দূর হয়।"
},
{
"id": "AT137",
"topic": "at",
"diff": 3,
"q": "The Doppler cooling limit is kT_D = ħΓ/2, where Γ is the natural linewidth (decay rate). For a transition with Γ = 2π × 10 MHz, T_D is about (ħ ≈ 1.05 × 10⁻³⁴ J·s, k ≈ 1.38 × 10⁻²³ J/K)",
"opts": [
"240 μK",
"2.4 mK",
"24 mK",
"0.24 K",
"2.4 K"
],
"ans": 0,
"solve": "Γ ≈ 6.3 × 10⁷ s⁻¹. T_D = ħΓ/(2k) = 1.05 × 10⁻³⁴ × 6.3 × 10⁷/(2.76 × 10⁻²³) ≈ 2.4 × 10⁻⁴ K.",
"expl": "This is close to sodium's Doppler limit. Sub-Doppler mechanisms can cool further.",
"bn": "Γ = 2π × 10 MHz হলে ডপলার শীতলীকরণ সীমা ħΓ/(2k) ≈ 240 μK।"
},
{
"id": "AT138",
"topic": "at",
"diff": 2,
"q": "The energy needed to ionize a He⁺ ion from its n = 2 level is",
"opts": [
"0.85 eV",
"1.5 eV",
"3.4 eV",
"6.8 eV",
"13.6 eV"
],
"ans": 4,
"solve": "E_n = −13.6 Z²/n² eV. For Z = 2, n = 2: −13.6 × 4/4 = −13.6 eV.",
"expl": "He⁺ n = 2 has the same energy as hydrogen n = 1.",
"bn": "He⁺ এর n = 2 স্তর থেকে আয়নন শক্তি 13.6 × 4/4 = 13.6 eV।"
},
{
"id": "AT139",
"topic": "at",
"diff": 2,
"q": "The hydrogen line from n = 6 to n = 2 (Hδ) has wavelength about (R_H ≈ 1.097 × 10⁷ m⁻¹)",
"opts": [
"410 nm",
"434 nm",
"486 nm",
"656 nm",
"1094 nm"
],
"ans": 0,
"solve": "1/λ = R(1/4 − 1/36) = R(8/36). λ = 36/(8 × 1.097 × 10⁷) m ≈ 410 nm.",
"expl": "434 nm is Hγ (5 → 2) and 397 nm is Hε (7 → 2).",
"bn": "n = 6 → 2 (Hδ) রেখার তরঙ্গদৈর্ঘ্য প্রায় 410 nm।"
},
{
"id": "AT140",
"topic": "at",
"diff": 3,
"q": "The relative intensities of the vibrational lines in an electronic band of a diatomic molecule are explained by the Franck-Condon principle, which states that",
"opts": [
"electronic transitions are so fast that the nuclear separation and velocities do not change during the transition",
"the vibrational quantum number cannot change",
"only Δv = ±1 transitions are allowed",
"the molecule dissociates in every transition",
"the rotational quantum number must change by 2"
],
"ans": 0,
"solve": "Electrons move much faster than nuclei, so transitions are vertical on a potential-energy diagram. Line strengths follow the overlap of the vibrational wave functions.",
"expl": "Electronic bands can show long vibrational progressions with large Δv, unlike pure infrared spectra.",
"bn": "ফ্রাঙ্ক-কন্ডন নীতি অনুযায়ী ইলেকট্রনীয় রূপান্তরের সময় নিউক্লিয়াসের অবস্থান বদলায় না, তাই রূপান্তর উল্লম্ব।"
},
{
"id": "AT141",
"topic": "at",
"diff": 1,
"q": "An atomic level with J = 3/2 is placed in a weak magnetic field. It splits into how many sublevels?",
"opts": [
"1",
"2",
"3",
"4",
"5"
],
"ans": 3,
"solve": "M_J runs from −J to J in integer steps: −3/2, −1/2, 1/2, 3/2, which is 2J + 1 = 4 sublevels.",
"expl": "A level with angular momentum J has 2J + 1 sublevels.",
"bn": "J = 3/2 স্তর চৌম্বক ক্ষেত্রে 2J + 1 = 4 টি উপস্তরে ভাগ হয়।"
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
"hydrogen",
"helium-4",
"iron-56",
"uranium-238",
"lead-208"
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
"λ = T½",
"λ = 2/T½",
"λ = 1/T½",
"λ = T½/ln 2",
"λ = ln 2/T½"
],
"ans": 4,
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
"ΔZ = −1, ΔA = 0",
"ΔZ = −4, ΔA = −2",
"ΔZ = 0, ΔA = 0",
"ΔZ = +1, ΔA = 0",
"ΔZ = −2, ΔA = −4"
],
"ans": 4,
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
"a proton, a positron and a neutrino",
"a proton and a photon",
"a proton, an electron and an electron antineutrino",
"an electron and a photon",
"two protons"
],
"ans": 2,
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
"the positron",
"the neutrino",
"the muon",
"the quark",
"the strong force"
],
"ans": 1,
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
"a neutron is emitted",
"A decreases by 4",
"Z increases by 1",
"Z decreases by 1",
"Z and A stay the same"
],
"ans": 4,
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
"the fusion of hydrogen into helium",
"fission of uranium",
"radioactive decay of carbon",
"chemical burning",
"gravitational contraction"
],
"ans": 0,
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
"only attractive between protons",
"described by Coulomb's law",
"short-range and nearly the same for protons and neutrons",
"long-range and weak",
"zero inside the nucleus"
],
"ans": 2,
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
"the same mass number",
"the same number of neutrons",
"the same number of protons but different numbers of neutrons",
"different numbers of electrons in neutral atoms",
"different chemical properties"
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
"ud̄",
"uud",
"uuu",
"uds",
"udd"
],
"ans": 1,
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
"uud",
"ddd",
"uu̅",
"udd",
"e⁻ and p"
],
"ans": 3,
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
"π⁺ → μ⁺ + ν_μ",
"μ⁻ → e⁻ + ν̄_e + ν_μ",
"e⁺ + e⁻ → γ + γ",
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
"gluons",
"pions",
"photons",
"W and Z bosons",
"gravitons"
],
"ans": 3,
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
"W bosons",
"Higgs bosons",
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
"the photon has spin 1",
"the photon is massless",
"the electron is light",
"it is weak",
"charge is quantized"
],
"ans": 1,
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
"a meson made of a quark and an antiquark",
"a gauge boson",
"a baryon made of three quarks",
"a nucleus",
"a lepton"
],
"ans": 0,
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
"Higgs boson",
"neutrino",
"pion",
"photon"
],
"ans": 2,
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
"three photons of 1 MeV each",
"a neutrino pair",
"two photons of 0.511 MeV each, moving in opposite directions",
"a proton",
"one photon of 1.022 MeV"
],
"ans": 2,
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
"gravitational interactions only",
"no interactions",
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
"½",
"2",
"3/2",
"0",
"1"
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
"neutrinos are massless",
"neutrinos travel faster than light",
"neutrinos have charge",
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
"gallium",
"boron",
"carbon",
"aluminum",
"phosphorus"
],
"ans": 4,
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
"zero resistance and expulsion of magnetic fields (Meissner effect)",
"a large band gap and no electrons",
"infinite resistance and ferromagnetism",
"high resistance and paramagnetism"
],
"ans": 1,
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
"Cooper pairs of electrons bound through lattice vibrations",
"single free electrons",
"protons",
"holes only",
"photons"
],
"ans": 0,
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
"1 GeV",
"0.025 eV",
"10⁻³ eV",
"a few eV",
"1 MeV"
],
"ans": 3,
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
"d = nλ",
"2d cos θ = nλ",
"2d sin θ = nλ",
"λ sin θ = 2nd",
"d sin θ = nλ"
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
"both decrease",
"decreases for the metal, increases for the semiconductor",
"both increase",
"increases for the metal, decreases for the semiconductor",
"stay constant"
],
"ans": 3,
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
"e²/(nmτ)",
"ne²τ/m"
],
"ans": 4,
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
"polarons",
"excitons",
"phonons",
"magnons",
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
"becomes a superconductor",
"melts",
"becomes diamagnetic",
"becomes more strongly magnetized",
"becomes paramagnetic"
],
"ans": 4,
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
"10 times longer",
"as long as the Sun",
"1/3000 as long",
"1/30 as long",
"1/300 as long"
],
"ans": 4,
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
"thermal gas pressure",
"radiation pressure",
"magnetic pressure",
"neutron degeneracy pressure",
"electron degeneracy pressure"
],
"ans": 4,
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
"they come from exploding white dwarfs of similar mass, so their peak luminosities are similar after correction",
"they are always very faint",
"they emit only radio waves",
"they occur only in our galaxy",
"their brightness never changes"
],
"ans": 0,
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
"of quantum tunneling",
"nucleons on the surface have fewer neighbors and are less tightly bound",
"nucleons pair up"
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
"current flows only from n to p",
"the depletion region widens",
"no current flows",
"the band gap disappears",
"the barrier is lowered and current increases exponentially with voltage"
],
"ans": 4,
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
"Charge conjugation (C) parity",
"Electric charge",
"Energy",
"Momentum",
"Baryon number"
],
"ans": 0,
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
"the lattice is perfectly rigid",
"of screening and the Pauli principle, which limit scattering",
"they are bosons",
"they move at the speed of light",
"they do not interact with ions at all"
],
"ans": 1,
"solve": "Screening weakens interactions and Pauli blocking prevents most scattering events.",
"expl": "In a perfect periodic lattice, Bloch waves do not scatter at all.",
"bn": "ধাতুর ইলেকট্রন প্রায় মুক্ত, কারণ স্ক্রিনিং ও পাউলি নীতি বিক্ষেপণ কমায়।"
},
{
"id": "SP52",
"topic": "sp",
"diff": 3,
"q": "The fusion reaction ²H + ³H → ⁴He + n releases 17.6 MeV. If the reacting nuclei are nearly at rest, the kinetic energy carried by the neutron is about",
"opts": [
"2.2 MeV",
"3.5 MeV",
"7.0 MeV",
"8.8 MeV",
"14 MeV"
],
"ans": 4,
"solve": "The products have equal and opposite momenta, and K = p²/(2m), so K ∝ 1/m. The neutron (mass 1) gets 4/5 of the energy: (4/5)(17.6) ≈ 14 MeV. The alpha gets 3.5 MeV.",
"expl": "In a two-body breakup from rest, the lighter fragment carries most of the kinetic energy.",
"bn": "D-T সংযোজনে ভরবেগ সংরক্ষণের কারণে হালকা নিউট্রন শক্তির 4/5 অংশ, অর্থাৎ প্রায় 14 MeV পায়।"
},
{
"id": "SP53",
"topic": "sp",
"diff": 2,
"q": "A long-lived parent nuclide decays to a short-lived daughter, which also decays. After many daughter half-lives, the sample reaches secular equilibrium, in which",
"opts": [
"the number of daughter nuclei equals the number of parent nuclei",
"the activity of the daughter equals the activity of the parent",
"the daughter activity keeps growing without limit",
"the total activity of the sample is zero",
"the daughter half-life becomes equal to the parent half-life"
],
"ans": 1,
"solve": "In equilibrium the daughter is produced as fast as it decays, so λ_d N_d = λ_p N_p. The activities match, while N_d is much smaller than N_p.",
"expl": "Equal activities, not equal numbers. N_d/N_p = λ_p/λ_d ≪ 1.",
"bn": "দীর্ঘায়ু জনক ও স্বল্পায়ু কন্যা নিউক্লাইডের সেকুলার সাম্যে উভয়ের সক্রিয়তা সমান হয়।"
},
{
"id": "SP54",
"topic": "sp",
"diff": 3,
"q": "In the nuclear shell model, the ground-state spin and parity of ¹⁷O (8 protons, 9 neutrons) are",
"opts": [
"1/2⁻",
"1/2⁺",
"3/2⁺",
"5/2⁺",
"7/2⁻"
],
"ans": 3,
"solve": "The 8 protons and the first 8 neutrons fill 1s₁/₂, 1p₃/₂ and 1p₁/₂. The 9th neutron goes into 1d₅/₂. So J = 5/2, and parity (−1)^ℓ = (−1)² = +.",
"expl": "For an odd-A nucleus, the unpaired nucleon outside closed shells sets J^π.",
"bn": "শেল মডেলে ¹⁷O এর অতিরিক্ত নিউট্রন 1d₅/₂ কক্ষে থাকে, তাই এর স্পিন ও সমতা 5/2⁺।"
},
{
"id": "SP55",
"topic": "sp",
"diff": 2,
"q": "Which of the following reactions can occur through the strong interaction?",
"opts": [
"n → p + e⁻",
"p + p → p + p + n",
"p + p̄ → π⁺ + π⁺",
"π⁻ + p → K⁰ + Λ⁰",
"π⁻ + p → K⁻ + p"
],
"ans": 3,
"solve": "π⁻ + p → K⁰ + Λ⁰ conserves charge (0 = 0), baryon number (1 = 1) and strangeness (0 = +1 − 1). π⁻ + p → K⁻ + p changes strangeness (0 → −1), p + p → p + p + n changes baryon number (2 → 3), n → p + e⁻ changes lepton number, and p + p̄ → π⁺ + π⁺ changes charge (0 → +2).",
"expl": "Strange particles are produced in pairs (associated production) by the strong interaction.",
"bn": "π⁻ + p → K⁰ + Λ⁰ বিক্রিয়ায় চার্জ, বেরিয়ন সংখ্যা ও স্ট্রেঞ্জনেস সংরক্ষিত, তাই এটি শক্তিশালী মিথস্ক্রিয়ায় ঘটতে পারে।"
},
{
"id": "SP56",
"topic": "sp",
"diff": 2,
"q": "A hadronic resonance has a total decay width Γ = 150 MeV. Its mean lifetime is about (ħ ≈ 6.6 × 10⁻²² MeV·s)",
"opts": [
"4.4 × 10⁻²⁴ s",
"4.4 × 10⁻²³ s",
"6.6 × 10⁻²² s",
"9.9 × 10⁻²⁰ s",
"2.6 × 10⁻⁸ s"
],
"ans": 0,
"solve": "τ = ħ/Γ = 6.6 × 10⁻²² MeV·s / 150 MeV ≈ 4.4 × 10⁻²⁴ s.",
"expl": "A width of order 100 MeV signals a strong decay. Weak decays have widths many orders of magnitude smaller.",
"bn": "Γ = 150 MeV প্রস্থের অনুনাদের গড় আয়ু τ = ħ/Γ ≈ 4.4 × 10⁻²⁴ s।"
},
{
"id": "SP57",
"topic": "sp",
"diff": 2,
"q": "A metal has Hall coefficient R_H = −1.25 × 10⁻¹⁰ m³/C. In a single-carrier model, the carrier density is about (e = 1.6 × 10⁻¹⁹ C)",
"opts": [
"2 × 10⁻²⁹ m⁻³",
"8 × 10⁹ m⁻³",
"5 × 10²⁷ m⁻³",
"5 × 10²⁸ m⁻³",
"2 × 10²⁹ m⁻³"
],
"ans": 3,
"solve": "R_H = 1/(nq). With |R_H| = 1.25 × 10⁻¹⁰, n = 1/(1.6 × 10⁻¹⁹ × 1.25 × 10⁻¹⁰) = 1/(2 × 10⁻²⁹) = 5 × 10²⁸ m⁻³. The negative sign means the carriers are electrons.",
"expl": "The sign of R_H gives the sign of the charge carriers, and its size gives their density.",
"bn": "হল সহগ থেকে বাহক ঘনত্ব n = 1/(e|R_H|) = 5 × 10²⁸ m⁻³, আর ঋণাত্মক চিহ্ন মানে বাহক ইলেকট্রন।"
},
{
"id": "SP58",
"topic": "sp",
"diff": 2,
"q": "At very low temperatures the heat capacity of a normal metal has the form C = γT + AT³. The term linear in T comes from",
"opts": [
"nuclear spins",
"lattice vibrations (phonons)",
"conduction electrons within about kT of the Fermi energy",
"thermal expansion of the lattice",
"all conduction electrons, each with energy (3/2)kT"
],
"ans": 2,
"solve": "Only electrons within about kT of E_F can be excited. Their number is ∝ T and each gains about kT, so U ∝ T² and C ∝ T. Phonons give the Debye T³ term.",
"expl": "A plot of C/T against T² is a straight line. Its intercept is γ and its slope is A.",
"bn": "নিম্ন তাপমাত্রায় ধাতুর তাপধারকত্বের রৈখিক অংশ আসে ফার্মি শক্তির কাছের ইলেকট্রন থেকে, আর T³ অংশ ফোনন থেকে।"
},
{
"id": "SP59",
"topic": "sp",
"diff": 3,
"q": "X-ray diffraction is done on a crystal with a body-centered cubic (BCC) lattice, indexed on the conventional cubic cell. Which of the following reflections is absent?",
"opts": [
"(200)",
"(100)",
"(211)",
"(110)",
"(220)"
],
"ans": 1,
"solve": "The BCC structure factor is F = f[1 + (−1)^(h+k+l)]. It vanishes when h + k + l is odd. (100) has sum 1, so it is absent. The others have even sums.",
"expl": "For FCC, reflections appear only when h, k, l are all even or all odd.",
"bn": "BCC জালকে h + k + l বিজোড় হলে প্রতিফলন অনুপস্থিত, তাই (100) প্রতিফলন দেখা যায় না।"
},
{
"id": "SP60",
"topic": "sp",
"diff": 2,
"q": "The magnetic flux through a superconducting ring is quantized in units of",
"opts": [
"e/h",
"ħ/e",
"h/(2e)",
"h/e",
"2h/e"
],
"ans": 2,
"solve": "The superconducting condensate is made of Cooper pairs of charge 2e. Single-valuedness of their wave function around the ring gives Φ = n h/(2e).",
"expl": "The factor 2 in the flux quantum was direct evidence for electron pairing.",
"bn": "অতিপরিবাহী বলয়ে চৌম্বক ফ্লাক্স h/(2e) এককে কোয়ান্টায়িত, কারণ বাহক কুপার জোড়া (চার্জ 2e)।"
},
{
"id": "SP61",
"topic": "sp",
"diff": 2,
"q": "A planet 1 AU from the Sun has an equilibrium temperature of 280 K. A planet with the same albedo, no atmosphere effects and fast rotation, orbiting 4 AU from the Sun, has an equilibrium temperature of about",
"opts": [
"140 K",
"200 K",
"250 K",
"280 K",
"560 K"
],
"ans": 0,
"solve": "Absorbed power ∝ 1/d², emitted power ∝ T⁴. So T ∝ d^(−1/2), and T = 280/√4 = 140 K.",
"expl": "200 K comes from wrongly using T ∝ d^(−1/4).",
"bn": "গ্রহের সাম্য তাপমাত্রা দূরত্বের বর্গমূলের ব্যস্তানুপাতিক, তাই 4 AU দূরে তা 280/2 = 140 K।"
},
{
"id": "SP62",
"topic": "sp",
"diff": 2,
"q": "With H₀ = 70 km/s/Mpc, the Hubble time 1/H₀ is about (1 Mpc ≈ 3.1 × 10¹⁹ km, 1 yr ≈ 3.2 × 10⁷ s)",
"opts": [
"1.4 Gyr",
"4.4 Gyr",
"9.3 Gyr",
"14 Gyr",
"44 Gyr"
],
"ans": 3,
"solve": "1/H₀ = 3.1 × 10¹⁹ km / (70 km/s) ≈ 4.4 × 10¹⁷ s. Dividing by 3.2 × 10⁷ s/yr gives about 1.4 × 10¹⁰ yr.",
"expl": "The Hubble time sets the scale of the age of the universe. A matter-only universe would be (2/3)/H₀ ≈ 9.3 Gyr old.",
"bn": "H₀ = 70 km/s/Mpc হলে হাবল সময় 1/H₀ ≈ 14 বিলিয়ন বছর।"
},
{
"id": "SP63",
"topic": "sp",
"diff": 2,
"q": "A star has twice the radius of the Sun and twice the Sun's surface temperature. Treating both as blackbodies, its luminosity is how many times the Sun's?",
"opts": [
"4",
"8",
"16",
"32",
"64"
],
"ans": 4,
"solve": "L = 4πR²σT⁴ ∝ R²T⁴ = 2² × 2⁴ = 64.",
"expl": "Temperature enters as the fourth power, so it dominates over radius.",
"bn": "তারার দীপ্তি L ∝ R²T⁴, তাই ব্যাসার্ধ ও তাপমাত্রা দ্বিগুণ হলে দীপ্তি 4 × 16 = 64 গুণ।"
},
{
"id": "SP64",
"topic": "sp",
"diff": 2,
"q": "Stable heavy nuclei have more neutrons than protons (for example ²⁰⁸Pb has N = 126, Z = 82) mainly because",
"opts": [
"the strong force acts only between neutrons",
"neutrons have no magnetic moment",
"the Pauli principle does not apply to neutrons",
"neutrons are lighter than protons",
"the Coulomb repulsion between protons makes extra protons energetically costly"
],
"ans": 4,
"solve": "Coulomb energy grows as Z²/A^(1/3). For large A this outweighs the asymmetry energy that favors N = Z, so the valley of stability bends toward N &gt; Z.",
"expl": "Light stable nuclei have N ≈ Z. Heavy ones need extra neutrons to dilute the proton charge.",
"bn": "প্রোটনগুলোর কুলম্ব বিকর্ষণের কারণে ভারী স্থিতিশীল নিউক্লিয়াসে প্রোটনের চেয়ে নিউট্রন বেশি থাকে।"
},
{
"id": "SP65",
"topic": "sp",
"diff": 3,
"q": "The charged pion decays to μ⁺ν_μ about 10⁴ times more often than to e⁺ν_e, although the electron mode has more phase space. The main reason is that",
"opts": [
"the e⁺ν_e mode is forbidden by energy conservation",
"the pion has spin 0, and the V−A weak interaction suppresses the needed helicity state by a factor of about (m_lepton)²",
"the e⁺ν_e mode violates charge conservation",
"the e⁺ν_e mode violates lepton number",
"electrons do not feel the weak interaction"
],
"ans": 1,
"solve": "Angular momentum forces the charged lepton to have the \"wrong\" helicity for the V−A coupling. The amplitude for this is proportional to the lepton mass, so the rate ratio is about (m_e/m_μ)² times a phase-space factor, about 1.3 × 10⁻⁴.",
"expl": "Helicity suppression is a classic test of the V−A structure of the weak interaction.",
"bn": "পায়নের স্পিন শূন্য ও V−A দুর্বল মিথস্ক্রিয়ার হেলিসিটি দমনের কারণে π⁺ প্রায় সবসময় μ⁺ν_μ তে ক্ষয় হয়।"
},
{
"id": "SP66",
"topic": "sp",
"diff": 3,
"q": "A one-dimensional chain of identical atoms of mass m, joined by springs of constant K with spacing a, has the phonon dispersion ω(k) = 2√(K/m) |sin(ka/2)|. The highest vibration frequency the chain can support is",
"opts": [
"4√(K/m)",
"√(K/m)",
"√(2K/m)",
"2√(K/m)",
"unbounded, since ω = vk for all k"
],
"ans": 3,
"solve": "|sin(ka/2)| is at most 1, reached at the zone boundary k = π/a. So ω_max = 2√(K/m).",
"expl": "A discrete lattice cannot carry waves shorter than 2a, so the spectrum has an upper cutoff.",
"bn": "এক-মাত্রিক পরমাণু শিকলের সর্বোচ্চ কম্পাঙ্ক ব্রিলুয়াঁ অঞ্চলের সীমায় 2√(K/m)।"
},
{
"id": "SP67",
"topic": "sp",
"diff": 3,
"q": "A nucleus with A = 210 at rest emits an alpha particle, and the decay Q-value is 5.4 MeV. The kinetic energy of the recoiling daughter nucleus is about",
"opts": [
"0.026 MeV",
"0.10 MeV",
"0.21 MeV",
"1.1 MeV",
"5.3 MeV"
],
"ans": 1,
"solve": "Equal and opposite momenta give K ∝ 1/m. The daughter (A = 206) gets Q × 4/210 ≈ 5.4 × 0.019 ≈ 0.10 MeV, and the alpha gets about 5.3 MeV.",
"expl": "The light fragment takes almost all of the energy. The heavy recoil still matters for damage in materials.",
"bn": "আলফা ক্ষয়ে কন্যা নিউক্লিয়াসের প্রতিক্ষেপ শক্তি Q × 4/A ≈ 0.10 MeV।"
},
{
"id": "SP68",
"topic": "sp",
"diff": 2,
"q": "A sample contains 6.0 × 10²⁰ nuclei of an isotope with half-life 1.0 year (3.15 × 10⁷ s). Its activity is about",
"opts": [
"1.3 × 10¹¹ Bq",
"1.9 × 10¹² Bq",
"1.3 × 10¹³ Bq",
"1.9 × 10¹³ Bq",
"6.0 × 10²⁰ Bq"
],
"ans": 2,
"solve": "A = λN = (0.693/3.15 × 10⁷ s) × 6.0 × 10²⁰ ≈ 2.2 × 10⁻⁸ × 6.0 × 10²⁰ ≈ 1.3 × 10¹³ Bq.",
"expl": "Do not forget ln 2: λ = 0.693/T½. 1.9 × 10¹³ Bq uses λ = 1/T½.",
"bn": "সক্রিয়তা A = λN = (0.693/T½)N ≈ 1.3 × 10¹³ Bq।"
},
{
"id": "SP69",
"topic": "sp",
"diff": 2,
"q": "A piece of ancient wood has a ¹⁴C activity per gram that is 1/10 of that of living wood. The half-life of ¹⁴C is 5730 years. The age of the wood is about",
"opts": [
"5700 yr",
"11500 yr",
"17200 yr",
"19000 yr",
"57300 yr"
],
"ans": 3,
"solve": "t = T½ log₂(10) = 5730 × 3.32 ≈ 1.9 × 10⁴ yr.",
"expl": "Three half-lives give 1/8 (17200 yr). 1/10 is a little more than three half-lives.",
"bn": "সক্রিয়তা 1/10 হলে বয়স T½ log₂10 ≈ 19000 বছর।"
},
{
"id": "SP70",
"topic": "sp",
"diff": 2,
"q": "The masses of the proton, neutron and deuteron are 1.007276 u, 1.008665 u and 2.013553 u (1 u = 931.5 MeV/c²). The binding energy of the deuteron is about",
"opts": [
"0.51 MeV",
"0.78 MeV",
"1.1 MeV",
"1.7 MeV",
"2.2 MeV"
],
"ans": 4,
"solve": "Δm = 1.007276 + 1.008665 − 2.013553 = 0.002388 u. B = 0.002388 × 931.5 ≈ 2.22 MeV.",
"expl": "The deuteron is very weakly bound (about 1.1 MeV per nucleon). A 2.2 MeV gamma can split it.",
"bn": "ডিউটেরনের ভর ত্রুটি 0.002388 u, তাই বন্ধন শক্তি প্রায় 2.2 MeV।"
},
{
"id": "SP71",
"topic": "sp",
"diff": 2,
"q": "With nuclear radius R = 1.2 fm × A^(1/3), the mass density of nuclear matter is about (nucleon mass 1.67 × 10⁻²⁷ kg)",
"opts": [
"2 × 10⁸ kg/m³",
"2 × 10¹⁴ kg/m³",
"2 × 10¹⁷ kg/m³",
"2 × 10²⁰ kg/m³",
"2 × 10²³ kg/m³"
],
"ans": 2,
"solve": "Each nucleon occupies (4/3)π(1.2 × 10⁻¹⁵ m)³ ≈ 7.2 × 10⁻⁴⁵ m³. ρ ≈ 1.67 × 10⁻²⁷/7.2 × 10⁻⁴⁵ ≈ 2.3 × 10¹⁷ kg/m³.",
"expl": "R ∝ A^(1/3) means density is the same for all nuclei. Neutron stars have about this density.",
"bn": "নিউক্লীয় পদার্থের ঘনত্ব A এর উপর নির্ভর করে না এবং প্রায় 2 × 10¹⁷ kg/m³।"
},
{
"id": "SP72",
"topic": "sp",
"diff": 3,
"q": "Fission neutrons (2 MeV) are slowed to thermal energy (0.025 eV) by elastic collisions. In a hydrogen moderator, where on average ln(E_before/E_after) = 1 per collision, the number of collisions needed is about",
"opts": [
"6",
"8",
"18",
"36",
"115"
],
"ans": 2,
"solve": "n = ln(2 × 10⁶/0.025)/1 = ln(8 × 10⁷) ≈ 18.",
"expl": "In graphite the mean logarithmic loss is only about 0.16, so about 115 collisions are needed.",
"bn": "হাইড্রোজেন মডারেটরে 2 MeV থেকে তাপীয় শক্তিতে নামতে প্রায় ln(8 × 10⁷) ≈ 18 টি সংঘর্ষ লাগে।"
},
{
"id": "SP73",
"topic": "sp",
"diff": 3,
"q": "A neutron collides head-on and elastically with a ¹²C nucleus at rest. The fraction of its kinetic energy that the neutron keeps is about",
"opts": [
"0.08",
"0.28",
"0.50",
"0.72",
"0.92"
],
"ans": 3,
"solve": "For a head-on elastic collision, v_after/v_before = (m − M)/(m + M) = −11/13. The kept fraction is (11/13)² = 121/169 ≈ 0.72.",
"expl": "The carbon takes 4mM/(m + M)² = 48/169 ≈ 0.28. Light moderators take more energy per collision.",
"bn": "¹²C এর সাথে মুখোমুখি স্থিতিস্থাপক সংঘর্ষে নিউট্রন নিজের শক্তির (11/13)² ≈ 0.72 অংশ রাখে।"
},
{
"id": "SP74",
"topic": "sp",
"diff": 3,
"q": "In terms of atomic masses M (including electrons), β⁺ decay of a parent P to a daughter D is energetically possible only if",
"opts": [
"M(P) − M(D) &gt; m_e",
"M(P) − M(D) &gt; m_n − m_p",
"M(D) − M(P) &gt; 2m_e",
"M(P) − M(D) &gt; 2m_e",
"M(P) &gt; M(D)"
],
"ans": 3,
"solve": "Nuclear masses: m(P) = m(D) + m_e + Q/c². The daughter atom has one electron too many, which must be shed. So with atomic masses the condition becomes M(P) − M(D) &gt; 2m_e (1.022 MeV).",
"expl": "If 0 &lt; M(P) − M(D) &lt; 2m_e, only electron capture can occur.",
"bn": "পারমাণবিক ভর ব্যবহার করলে β⁺ ক্ষয়ের শর্ত M(P) − M(D) &gt; 2m_e (1.022 MeV)।"
},
{
"id": "SP75",
"topic": "sp",
"diff": 3,
"q": "In the nuclear shell model, the ground state of ¹⁵N (7 protons, 8 neutrons) has spin and parity",
"opts": [
"J^π = 3/2⁻",
"J^π = 1/2⁻",
"J^π = 0⁺",
"J^π = 5/2⁺",
"J^π = 1/2⁺"
],
"ans": 1,
"solve": "The 8 neutrons fill 1s₁/₂, 1p₃/₂ and 1p₁/₂. The 7 protons leave one hole in 1p₁/₂. So J = 1/2 and parity (−1)^1 = −.",
"expl": "A single hole in a subshell has the same j and parity as a single particle in it.",
"bn": "শেল মডেলে ¹⁵N এ 1p₁/₂ কক্ষে একটি প্রোটন শূন্যস্থান, তাই ভূমি অবস্থা 1/2⁻।"
},
{
"id": "SP76",
"topic": "sp",
"diff": 3,
"q": "An excited nuclear state with J^π = 0⁺ lies below every other excited state, and the ground state is also 0⁺. This excited state cannot decay by emitting a single gamma ray because",
"opts": [
"the energy is always too small",
"0⁺ states are always stable",
"gamma rays cannot carry parity",
"a photon carries at least one unit of angular momentum, so 0 → 0 single-photon transitions are forbidden",
"the strong force forbids it"
],
"ans": 3,
"solve": "A real photon has no monopole (L = 0) radiation. The state decays instead by internal conversion (ejecting an atomic electron) or, if the energy exceeds 1.022 MeV, by internal pair creation.",
"expl": "This is the nuclear version of the J = 0 → 0 rule for atoms.",
"bn": "ফোটন কমপক্ষে এক একক কৌণিক ভরবেগ বহন করে, তাই 0⁺ → 0⁺ একক গামা রূপান্তর নিষিদ্ধ।"
},
{
"id": "SP77",
"topic": "sp",
"diff": 3,
"q": "A gamma ray emitted by a free nucleus at rest usually cannot be resonantly absorbed by an identical free nucleus. The main reason is that",
"opts": [
"gamma rays travel faster than the nucleus can respond",
"the gamma ray has the wrong polarization",
"the absorbing nucleus is always in an excited state",
"the recoil energy E²/(2Mc²) lost in emission and needed again in absorption is much larger than the natural linewidth",
"nuclei have no energy levels in the gamma-ray range"
],
"ans": 3,
"solve": "Emission gives E_γ = E₀ − E_R and absorption needs E₀ + E_R. For a 14 keV line in ⁵⁷Fe, E_R ≈ 2 meV, while the linewidth is about 5 neV.",
"expl": "In the Mössbauer effect the nucleus is bound in a crystal, the whole lattice takes the recoil, and resonance is restored.",
"bn": "মুক্ত নিউক্লিয়াসের প্রতিক্ষেপ শক্তি প্রাকৃতিক রেখাপ্রস্থের চেয়ে অনেক বড়, তাই অনুনাদ শোষণ হয় না। মোসবাওয়ার প্রভাবে কেলাস প্রতিক্ষেপ নেয়।"
},
{
"id": "SP78",
"topic": "sp",
"diff": 2,
"q": "Yukawa's picture relates the range of the nuclear force to the mass of the exchanged pion (m_π c² ≈ 140 MeV, ħc ≈ 197 MeV·fm). The estimated range is about",
"opts": [
"1.4 fm",
"2.8 fm",
"5 fm",
"14 fm",
"200 fm"
],
"ans": 0,
"solve": "R ≈ ħ/(m_π c) = ħc/(m_π c²) = 197/140 fm ≈ 1.4 fm.",
"expl": "A heavier exchanged particle gives a shorter range. Massless photons give infinite range.",
"bn": "পায়নের ভর থেকে নিউক্লীয় বলের পাল্লা ħc/(m_π c²) ≈ 1.4 fm।"
},
{
"id": "SP79",
"topic": "sp",
"diff": 3,
"q": "In Rutherford scattering of alpha particles from a thin gold foil, the number scattered per unit solid angle at 90° divided by the number at 180° is",
"opts": [
"1/16",
"1/4",
"1/2",
"2",
"4"
],
"ans": 4,
"solve": "dσ/dΩ ∝ 1/sin⁴(θ/2). At 90°, sin⁴45° = 1/4. At 180°, sin⁴90° = 1. Ratio = (1/(1/4))/1 = 4.",
"expl": "The Rutherford cross section falls steeply with angle but levels off near 180°.",
"bn": "রাদারফোর্ড বিক্ষেপণে dσ/dΩ ∝ 1/sin⁴(θ/2), তাই 90° ও 180° এর অনুপাত 4।"
},
{
"id": "SP80",
"topic": "sp",
"diff": 2,
"q": "A 5 MeV alpha particle heads straight at a gold nucleus (Z = 79). Its distance of closest approach is about (e²/(4πε₀) ≈ 1.44 MeV·fm)",
"opts": [
"4.5 fm",
"7 fm",
"23 fm",
"45 fm",
"91 fm"
],
"ans": 3,
"solve": "At closest approach K = k(2e)(79e)/d, so d = 1.44 × 2 × 79/5 fm ≈ 45 fm (neglecting recoil).",
"expl": "This is much larger than the gold nuclear radius (about 7 fm), so Rutherford's formula holds.",
"bn": "5 MeV আলফা কণার সোনার নিউক্লিয়াস থেকে নিকটতম দূরত্ব প্রায় 45 fm।"
},
{
"id": "SP81",
"topic": "sp",
"diff": 1,
"q": "Which of the following decays is forbidden in the Standard Model?",
"opts": [
"p → e⁺ + π⁰",
"μ⁻ → e⁻ + ν̄_e + ν_μ",
"Λ⁰ → p + π⁻",
"π⁺ → μ⁺ + ν_μ",
"n → p + e⁻ + ν̄_e"
],
"ans": 0,
"solve": "p → e⁺ + π⁰ changes baryon number from 1 to 0 (and lepton number from 0 to −1). All the others conserve charge, baryon number and lepton numbers.",
"expl": "Proton decay has never been seen. Its lifetime exceeds 10³⁴ years.",
"bn": "p → e⁺ + π⁰ বেরিয়ন সংখ্যা সংরক্ষণ ভঙ্গ করে, তাই এটি নিষিদ্ধ।"
},
{
"id": "SP82",
"topic": "sp",
"diff": 2,
"q": "The Ω⁻ baryon has charge −1 and strangeness −3. Its quark content is",
"opts": [
"ddd",
"uss",
"dss",
"sss",
"dds"
],
"ans": 3,
"solve": "Strangeness −3 needs three s quarks. Charge 3 × (−1/3) = −1 matches.",
"expl": "Gell-Mann predicted the Ω⁻ from the SU(3) decuplet, and its discovery in 1964 confirmed the quark model.",
"bn": "Ω⁻ এর স্ট্রেঞ্জনেস −3, তাই এর কোয়ার্ক গঠন sss।"
},
{
"id": "SP83",
"topic": "sp",
"diff": 3,
"q": "The Δ⁺⁺ baryon is uuu with all three quark spins aligned (J = 3/2) and no orbital angular momentum. Its existence was a key reason for introducing color because",
"opts": [
"it would have to be a boson",
"without an extra antisymmetric quantum number, its wave function would be symmetric, violating the Pauli principle for identical fermions",
"it decays too quickly",
"it has the wrong mass for three u quarks",
"its charge of +2 cannot be made from quarks"
],
"ans": 1,
"solve": "Space (L = 0), spin (aligned) and flavor (uuu) parts are all symmetric. An antisymmetric color part makes the total antisymmetric.",
"expl": "Three colors also explain the π⁰ → γγ rate and the R ratio in e⁺e⁻ collisions.",
"bn": "Δ⁺⁺ (uuu) এর স্থান, স্পিন ও ফ্লেভার অংশ সব প্রতিসম, তাই পাউলি নীতি রক্ষায় অপ্রতিসম রঙ সংখ্যা লাগে।"
},
{
"id": "SP84",
"topic": "sp",
"diff": 2,
"q": "A baryon has charge +1 and strangeness −1. Its quark content is",
"opts": [
"uud",
"dds",
"uus",
"uss",
"uds"
],
"ans": 2,
"solve": "One s quark gives S = −1. Charge: 2/3 + 2/3 − 1/3 = +1. This is the Σ⁺.",
"expl": "Each s quark contributes strangeness −1 and charge −1/3.",
"bn": "চার্জ +1 ও স্ট্রেঞ্জনেস −1 যুক্ত বেরিয়ন uus (Σ⁺)।"
},
{
"id": "SP85",
"topic": "sp",
"diff": 2,
"q": "The K⁺ meson has strangeness +1. Its quark content is",
"opts": [
"ū s",
"u d̄",
"s s̄",
"d s̄",
"u s̄"
],
"ans": 4,
"solve": "Strangeness +1 needs an s̄. Charge +1 = 2/3 + 1/3 needs u with s̄.",
"expl": "The K⁻ is its antiparticle, ū s.",
"bn": "K⁺ মেসনের কোয়ার্ক গঠন u s̄।"
},
{
"id": "SP86",
"topic": "sp",
"diff": 2,
"q": "At the quark level, neutron beta decay n → p + e⁻ + ν̄_e proceeds as",
"opts": [
"u → d + γ",
"d → u + Z⁰",
"d → u + W⁻, followed by W⁻ → e⁻ + ν̄_e",
"s → u + W⁻",
"u → d + W⁺, followed by W⁺ → e⁺ + ν_e"
],
"ans": 2,
"solve": "udd → uud means one d becomes a u. Charge conservation requires emission of a virtual W⁻, which turns into e⁻ and ν̄_e.",
"expl": "Charged weak currents change quark flavor. The Z⁰ does not.",
"bn": "নিউট্রন ক্ষয়ে একটি d কোয়ার্ক W⁻ নির্গত করে u হয়, এবং W⁻ থেকে e⁻ ও ν̄_e তৈরি হয়।"
},
{
"id": "SP87",
"topic": "sp",
"diff": 2,
"q": "The π⁰ has a lifetime of about 10⁻¹⁶ s, while the π⁺ lives about 2.6 × 10⁻⁸ s. The main reason for the difference is that",
"opts": [
"the π⁰ decays electromagnetically (to two photons), while the π⁺ must decay by the weak interaction",
"the π⁰ is much heavier",
"the π⁺ decays by the strong interaction",
"the π⁰ has spin 1",
"the π⁺ is its own antiparticle"
],
"ans": 0,
"solve": "π⁰ → γγ is electromagnetic. The lightest charged hadron, π⁺, cannot decay strongly or electromagnetically, so it uses the weak decay π⁺ → μ⁺ν_μ.",
"expl": "Typical lifetimes: strong 10⁻²³ s, electromagnetic 10⁻¹⁶ to 10⁻²⁰ s, weak 10⁻¹³ s or longer.",
"bn": "π⁰ তড়িৎচৌম্বকীয়ভাবে দুটি ফোটনে ক্ষয় হয়, কিন্তু π⁺ কে দুর্বল মিথস্ক্রিয়ায় ক্ষয় হতে হয়, তাই আয়ুর এত পার্থক্য।"
},
{
"id": "SP88",
"topic": "sp",
"diff": 3,
"q": "A proton beam hits protons at rest to make p + p → p + p + π⁰. The threshold kinetic energy of the beam proton is about (m_p c² ≈ 938 MeV, m_π c² ≈ 135 MeV)",
"opts": [
"135 MeV",
"145 MeV",
"270 MeV",
"280 MeV",
"1.9 GeV"
],
"ans": 3,
"solve": "At threshold √s = (2m_p + m_π)c². With s = 2m_p²c⁴ + 2m_p c² E, K = E − m_p c² = m_π c²(4m_p + m_π)/(2m_p) = 2m_π c² + m_π²c²/(2m_p) ≈ 270 + 10 = 280 MeV.",
"expl": "On a fixed target much of the energy goes into center-of-mass motion, so K exceeds m_π c² by about a factor of 2.",
"bn": "স্থির লক্ষ্যে p + p → p + p + π⁰ এর জন্য ন্যূনতম গতিশক্তি প্রায় 280 MeV।"
},
{
"id": "SP89",
"topic": "sp",
"diff": 3,
"q": "Antiprotons can be made by p + p → p + p + p + p̄ with a proton beam on a hydrogen target. The threshold kinetic energy of the beam proton is (m_p c² ≈ 0.94 GeV)",
"opts": [
"1.9 GeV",
"3.8 GeV",
"5.6 GeV",
"6.6 GeV",
"7.5 GeV"
],
"ans": 2,
"solve": "√s = 4m_p c². s = 2m_p²c⁴ + 2m_p c²E = 16m_p²c⁴ gives E = 7m_p c², so K = 6m_p c² ≈ 5.6 GeV.",
"expl": "The Bevatron was built for this threshold. 6.6 GeV is the total energy, not the kinetic energy.",
"bn": "অ্যান্টিপ্রোটন উৎপাদনের ন্যূনতম গতিশক্তি 6m_p c² ≈ 5.6 GeV।"
},
{
"id": "SP90",
"topic": "sp",
"diff": 2,
"q": "Neutrinos produced in weak interactions are observed to be",
"opts": [
"left-handed, and antineutrinos are also left-handed",
"left-handed (spin opposite to momentum), while antineutrinos are right-handed",
"equally likely to be left- or right-handed",
"right-handed, while antineutrinos are left-handed",
"always spinless"
],
"ans": 1,
"solve": "The Goldhaber experiment (1958) measured negative helicity for neutrinos. This follows from the V−A structure of the charged weak current.",
"expl": "Maximal parity violation shows up as a fixed helicity for nearly massless neutrinos.",
"bn": "দুর্বল মিথস্ক্রিয়ায় তৈরি নিউট্রিনো বাম-হাতি এবং অ্যান্টিনিউট্রিনো ডান-হাতি।"
},
{
"id": "SP91",
"topic": "sp",
"diff": 2,
"q": "The W boson has mass about 80 GeV/c². The range of the weak force it mediates is roughly (ħc ≈ 0.197 GeV·fm)",
"opts": [
"2.5 × 10⁻²¹ m",
"2.5 × 10⁻¹⁸ m",
"1.4 × 10⁻¹⁵ m",
"2.5 × 10⁻¹⁵ m",
"2.5 × 10⁻¹² m"
],
"ans": 1,
"solve": "R ≈ ħc/(Mc²) = 0.197/80 fm ≈ 2.5 × 10⁻³ fm = 2.5 × 10⁻¹⁸ m.",
"expl": "The weak force is weak at low energy mainly because its range is so short, not because its coupling is small.",
"bn": "W বোসনের ভর থেকে দুর্বল বলের পাল্লা ħc/(Mc²) ≈ 2.5 × 10⁻¹⁸ m।"
},
{
"id": "SP92",
"topic": "sp",
"diff": 2,
"q": "The negative muon decays as",
"opts": [
"μ⁻ → e⁻ + ν̄_e + ν_μ",
"μ⁻ → π⁻ + ν_μ",
"μ⁻ → e⁻ + ν_e + ν̄_μ",
"μ⁻ → e⁻ + γ",
"μ⁻ → e⁻ + ν_e + ν_μ"
],
"ans": 0,
"solve": "Muon number: the μ⁻ (L_μ = 1) becomes ν_μ. Electron number: e⁻ (L_e = 1) must be balanced by ν̄_e (L_e = −1).",
"expl": "μ → eγ would violate lepton flavor and has never been seen.",
"bn": "μ⁻ ক্ষয় μ⁻ → e⁻ + ν̄_e + ν_μ, যাতে ইলেকট্রন ও মিউয়ন সংখ্যা আলাদাভাবে সংরক্ষিত।"
},
{
"id": "SP93",
"topic": "sp",
"diff": 3,
"q": "In e⁺e⁻ collisions at center-of-mass energies between about 2 and 3 GeV (above the s threshold, below charm), the ratio R = σ(e⁺e⁻ → hadrons)/σ(e⁺e⁻ → μ⁺μ⁻) is about",
"opts": [
"2/3",
"1",
"4/3",
"5/3",
"2"
],
"ans": 4,
"solve": "R = N_c Σ q_i² = 3 × (4/9 + 1/9 + 1/9) = 2 for u, d and s.",
"expl": "Without color the value would be 2/3. The measured R ≈ 2 is strong evidence for three colors.",
"bn": "u, d, s কোয়ার্ক ও তিন রঙের জন্য R = 3 × (4/9 + 1/9 + 1/9) = 2।"
},
{
"id": "SP94",
"topic": "sp",
"diff": 2,
"q": "In quantum chromodynamics, the strong coupling constant α_s",
"opts": [
"decreases at high momentum transfer (short distances), so quarks behave almost as free particles there",
"is smaller than the fine-structure constant at all energies",
"is constant at all energies",
"increases at high momentum transfer",
"vanishes at low energies"
],
"ans": 0,
"solve": "Gluons carry color and interact with each other, which makes α_s fall at high energy (asymptotic freedom) and grow at low energy (confinement).",
"expl": "QED behaves the opposite way: α grows slowly at high energy.",
"bn": "QCD তে উচ্চ শক্তিতে α_s কমে যায় (অ্যাসিম্পটোটিক মুক্তি), তাই কাছাকাছি কোয়ার্ক প্রায় মুক্ত।"
},
{
"id": "SP95",
"topic": "sp",
"diff": 2,
"q": "Reactor antineutrinos are detected by inverse beta decay. Which reaction is it?",
"opts": [
"ν_e + p → n + e⁺",
"ν̄_e + p → n + e⁺",
"ν̄_e + e⁻ → n",
"ν̄_e + p → n + e⁻",
"ν̄_e + n → p + e⁺"
],
"ans": 1,
"solve": "Lepton number: −1 = −1 (e⁺). Charge: +1 = +1. Baryon number: 1 = 1. The other reactions violate lepton number or charge or baryon number.",
"expl": "Reines and Cowan discovered the neutrino this way in 1956.",
"bn": "বিপরীত বিটা ক্ষয় ν̄_e + p → n + e⁺, যাতে চার্জ, বেরিয়ন ও লেপটন সংখ্যা সংরক্ষিত।"
},
{
"id": "SP96",
"topic": "sp",
"diff": 2,
"q": "The packing fraction (fraction of volume filled by touching hard spheres) of a face-centered cubic lattice is about",
"opts": [
"0.34",
"0.52",
"0.60",
"0.68",
"0.74"
],
"ans": 4,
"solve": "Four atoms per cubic cell with radius r = a√2/4. Fraction = 4 × (4/3)πr³/a³ = π/(3√2) ≈ 0.74.",
"expl": "Simple cubic 0.52, BCC 0.68, FCC and HCP 0.74 (the densest), diamond 0.34.",
"bn": "FCC জালিকার প্যাকিং ভগ্নাংশ π/(3√2) ≈ 0.74, সর্বাধিক ঘন বিন্যাস।"
},
{
"id": "SP97",
"topic": "sp",
"diff": 3,
"q": "The reciprocal lattice of a face-centered cubic (FCC) Bravais lattice is",
"opts": [
"body-centered cubic",
"face-centered cubic",
"hexagonal",
"the same FCC lattice rotated by 45°",
"simple cubic"
],
"ans": 0,
"solve": "The FCC primitive vectors (a/2)(0,1,1) etc. give reciprocal vectors (2π/a)(−1,1,1) etc., which form a BCC lattice. The converse is also true.",
"expl": "That is why the first Brillouin zone of FCC metals is a truncated octahedron (the BCC Wigner-Seitz cell).",
"bn": "FCC জালিকার পারস্পরিক জালিকা BCC, এবং উল্টোটাও সত্য।"
},
{
"id": "SP98",
"topic": "sp",
"diff": 2,
"q": "For a one-dimensional crystal with lattice constant a, an electron state at the edge of the first Brillouin zone has de Broglie wavelength",
"opts": [
"πa",
"a/2",
"a",
"2a",
"4a"
],
"ans": 3,
"solve": "The zone edge is at k = π/a, so λ = 2π/k = 2a. This satisfies the Bragg condition 2a = λ at normal incidence.",
"expl": "Bragg reflection at the zone edge creates standing waves and opens the band gap.",
"bn": "এক-মাত্রিক কেলাসে প্রথম ব্রিলুয়াঁ অঞ্চলের সীমায় ইলেকট্রনের তরঙ্গদৈর্ঘ্য 2a।"
},
{
"id": "SP99",
"topic": "sp",
"diff": 2,
"q": "Near a band minimum the electron energy is E(k). The effective mass m* is defined by",
"opts": [
"1/m* = (1/ħ) dE/dk",
"m* = E/c²",
"1/m* = (1/ħ²) d²E/dk²",
"m* = ħk/(dE/dk)",
"m* = ħ² d²E/dk²"
],
"ans": 2,
"solve": "Expanding E ≈ E₀ + ħ²k²/(2m*) shows that the curvature of the band sets m*.",
"expl": "A flat band gives a heavy effective mass, a sharply curved band a light one.",
"bn": "কার্যকর ভর 1/m* = (1/ħ²) d²E/dk², অর্থাৎ ব্যান্ডের বক্রতা ভর নির্ধারণ করে।"
},
{
"id": "SP100",
"topic": "sp",
"diff": 3,
"q": "In an intrinsic semiconductor with band gap E_g, the electron concentration in the conduction band depends on temperature mainly as",
"opts": [
"T² with no exponential",
"exp(−2E_g/kT)",
"T exp(+E_g/(2kT))",
"T^(3/2) exp(−E_g/kT)",
"T^(3/2) exp(−E_g/(2kT))"
],
"ans": 4,
"solve": "n_i = √(N_c N_v) exp(−E_g/2kT), with N_c, N_v ∝ T^(3/2). The factor 2 appears because the Fermi level sits near midgap.",
"expl": "Mass action n p = n_i² gives each carrier type half the gap in the exponent.",
"bn": "অন্তর্নিহিত অর্ধপরিবাহীতে বাহক ঘনত্ব T^(3/2) exp(−E_g/2kT) অনুযায়ী বাড়ে।"
},
{
"id": "SP101",
"topic": "sp",
"diff": 2,
"q": "Silicon has a band gap of 1.12 eV. The longest wavelength of light that can create electron-hole pairs by band-to-band absorption is about",
"opts": [
"110 nm",
"550 nm",
"1.1 μm",
"2.2 μm",
"11 μm"
],
"ans": 2,
"solve": "λ_max = hc/E_g = 1240 eV·nm/1.12 eV ≈ 1100 nm.",
"expl": "Silicon cameras are blind beyond about 1.1 μm. Infrared detectors use smaller-gap materials.",
"bn": "সিলিকনের ব্যান্ড ফাঁক 1.12 eV, তাই শোষণযোগ্য সর্বোচ্চ তরঙ্গদৈর্ঘ্য প্রায় 1.1 μm।"
},
{
"id": "SP102",
"topic": "sp",
"diff": 3,
"q": "A donor atom in a semiconductor can be treated as a hydrogen atom in a medium with relative permittivity ε_r = 12 and electron effective mass m* = 0.2m_e. The donor ionization energy is about",
"opts": [
"1.6 meV",
"19 meV",
"0.11 eV",
"1.1 eV",
"13.6 eV"
],
"ans": 1,
"solve": "E_d = 13.6 eV × (m*/m_e)/ε_r² = 13.6 × 0.2/144 ≈ 0.019 eV.",
"expl": "Small donor energies (comparable to kT ≈ 25 meV) are why dopants are ionized at room temperature.",
"bn": "হাইড্রোজেন মডেলে দাতা আয়নন শক্তি 13.6 × 0.2/144 ≈ 19 meV।"
},
{
"id": "SP103",
"topic": "sp",
"diff": 2,
"q": "For many metals near room temperature, the ratio of thermal conductivity to electrical conductivity, κ/σ, is",
"opts": [
"independent of temperature",
"proportional to T³",
"proportional to T, with nearly the same constant for all metals",
"proportional to 1/T",
"very different from metal to metal, with no pattern"
],
"ans": 2,
"solve": "Wiedemann-Franz law: κ/(σT) = L = (π²/3)(k/e)² ≈ 2.4 × 10⁻⁸ W·Ω/K². The same electrons carry heat and charge.",
"expl": "The Lorenz number is universal because it depends only on fundamental constants.",
"bn": "ভিডেমান-ফ্রাঞ্জ সূত্রে κ/σ তাপমাত্রার সমানুপাতিক, এবং ধ্রুবকটি প্রায় সব ধাতুর জন্য একই।"
},
{
"id": "SP104",
"topic": "sp",
"diff": 2,
"q": "The critical field of a type I superconductor follows B_c(T) = B_c(0)[1 − (T/T_c)²]. At T = T_c/2, B_c/B_c(0) is",
"opts": [
"0.25",
"0.29",
"0.50",
"0.71",
"0.75"
],
"ans": 4,
"solve": "1 − (1/2)² = 3/4.",
"expl": "The parabolic law is an empirical fit that matches BCS theory closely.",
"bn": "T = T_c/2 এ সংকট চৌম্বক ক্ষেত্র B_c(0) এর 3/4 অংশ।"
},
{
"id": "SP105",
"topic": "sp",
"diff": 2,
"q": "In the Meissner state, the magnetic susceptibility of a bulk superconductor (SI units) is",
"opts": [
"−1",
"−0.5",
"0",
"+0.5",
"+1"
],
"ans": 0,
"solve": "B = μ₀(H + M) = 0 inside, so M = −H and χ = −1. The superconductor is a perfect diamagnet.",
"expl": "Ordinary diamagnets have χ of about −10⁻⁵. Perfect flux expulsion is much stronger.",
"bn": "মেইসনার অবস্থায় অতিপরিবাহী নিখুঁত বিপরীতচুম্বক, χ = −1।"
},
{
"id": "SP106",
"topic": "sp",
"diff": 3,
"q": "A DC voltage of 10 μV is held across a Josephson junction. The supercurrent oscillates at a frequency of about (2e/h ≈ 483.6 GHz/mV)",
"opts": [
"2.4 GHz",
"4.8 GHz",
"9.7 GHz",
"48 GHz",
"484 GHz"
],
"ans": 1,
"solve": "f = 2eV/h = 483.6 GHz/mV × 0.010 mV ≈ 4.8 GHz.",
"expl": "The charge 2e reflects Cooper pairs. This effect defines the volt standard.",
"bn": "10 μV ভোল্টেজে জোসেফসন কম্পাঙ্ক 2eV/h ≈ 4.8 GHz।"
},
{
"id": "SP107",
"topic": "sp",
"diff": 2,
"q": "In conventional superconductors, T_c varies with isotopic mass M as T_c ∝ M^(−1/2). This isotope effect is evidence that",
"opts": [
"the electron mass changes in the superconductor",
"the nuclei form Cooper pairs",
"electrons pair through the magnetic interaction of their spins",
"superconductivity is a nuclear effect",
"lattice vibrations (phonons) mediate the attraction between electrons"
],
"ans": 4,
"solve": "Phonon frequencies scale as M^(−1/2), and in BCS theory kT_c is proportional to the phonon (Debye) energy.",
"expl": "The isotope effect pointed Bardeen, Cooper and Schrieffer toward the electron-phonon mechanism.",
"bn": "আইসোটোপ প্রভাব দেখায় যে ফোনন বা জালিকা কম্পন ইলেকট্রন জোড় গঠনে মধ্যস্থতা করে।"
},
{
"id": "SP108",
"topic": "sp",
"diff": 3,
"q": "The spin paramagnetic susceptibility of conduction electrons in a simple metal (Pauli paramagnetism) is",
"opts": [
"negative and larger in size than Landau diamagnetism",
"proportional to T",
"zero, because electron spins pair up",
"proportional to 1/T, as for free ions",
"nearly independent of temperature, and much smaller than the Curie value nμ_B²/kT at room temperature"
],
"ans": 4,
"solve": "Only electrons within about μ_B B of the Fermi level can flip. χ ≈ μ₀μ_B² g(E_F), which does not depend on T as long as kT ≪ E_F.",
"expl": "Like the electronic heat capacity, it is reduced from the classical value by a factor of order T/T_F.",
"bn": "ধাতুর পাউলি প্যারাচুম্বকত্ব তাপমাত্রা থেকে প্রায় স্বাধীন, কারণ শুধু ফার্মি স্তরের কাছের ইলেকট্রন স্পিন উল্টাতে পারে।"
},
{
"id": "SP109",
"topic": "sp",
"diff": 3,
"q": "A two-dimensional electron gas shows the integer quantum Hall effect. On the plateau with filling factor ν = 2, the Hall resistance is about (h/e² ≈ 25.8 kΩ)",
"opts": [
"12.9 kΩ",
"25.8 kΩ",
"38.7 kΩ",
"51.6 kΩ",
"77.4 kΩ"
],
"ans": 0,
"solve": "R_xy = h/(νe²) = 25.8/2 kΩ ≈ 12.9 kΩ.",
"expl": "The plateaus are so exact that h/e² now serves as the resistance standard.",
"bn": "ν = 2 পর্যায়ে হল রোধ h/(2e²) ≈ 12.9 kΩ।"
},
{
"id": "SP110",
"topic": "sp",
"diff": 3,
"q": "Alkali metals reflect visible light strongly but become transparent in the ultraviolet. The best explanation is that",
"opts": [
"ultraviolet photons ionize the atoms",
"the band gap of alkali metals lies in the ultraviolet",
"ultraviolet light is always absorbed by metals",
"electromagnetic waves below the electron plasma frequency are reflected, while waves above it propagate",
"the electrons move too slowly to respond to visible light"
],
"ans": 3,
"solve": "Free electrons give ε(ω) = 1 − ω_p²/ω². For ω &lt; ω_p, ε &lt; 0 and the wave is reflected. For ω &gt; ω_p, ε &gt; 0 and the metal is transparent. For sodium ω_p corresponds to about 210 nm.",
"expl": "Ionospheric reflection of radio waves is the same physics at much lower electron density.",
"bn": "প্লাজমা কম্পাঙ্কের নিচে তরঙ্গ প্রতিফলিত হয় আর উপরে ধাতু স্বচ্ছ, তাই ক্ষার ধাতু অতিবেগুনিতে স্বচ্ছ।"
},
{
"id": "SP111",
"topic": "sp",
"diff": 2,
"q": "A rough virial estimate of the Sun's internal temperature is kT ~ GMm_p/R. With M = 2 × 10³⁰ kg and R = 7 × 10⁸ m, this gives about (G = 6.7 × 10⁻¹¹ SI, m_p = 1.7 × 10⁻²⁷ kg, k = 1.4 × 10⁻²³ J/K)",
"opts": [
"2 × 10⁴ K",
"2 × 10⁵ K",
"2 × 10⁷ K",
"2 × 10⁹ K",
"2 × 10¹¹ K"
],
"ans": 2,
"solve": "GMm_p/R ≈ 6.7 × 10⁻¹¹ × 2 × 10³⁰ × 1.7 × 10⁻²⁷/(7 × 10⁸) ≈ 3.3 × 10⁻¹⁶ J. Divide by k: T ≈ 2 × 10⁷ K.",
"expl": "The actual central temperature, 1.5 × 10⁷ K, is close. It is hot enough for hydrogen fusion.",
"bn": "ভিরিয়াল অনুমানে সূর্যের অভ্যন্তরীণ তাপমাত্রা GMm_p/(kR) ≈ 2 × 10⁷ K।"
},
{
"id": "SP112",
"topic": "sp",
"diff": 3,
"q": "A neutron star has mass 1.4 M☉ (GM ≈ 1.9 × 10²⁰ m³/s²) and radius 10 km. The shortest rotation period it could have without matter flying off its equator is about",
"opts": [
"0.5 ms",
"5 ms",
"50 ms",
"0.5 s",
"5 s"
],
"ans": 0,
"solve": "Require ω²R ≤ GM/R², so P_min = 2π√(R³/GM) = 2π√(10¹²/1.9 × 10²⁰) ≈ 2π × 7.3 × 10⁻⁵ s ≈ 0.46 ms.",
"expl": "Millisecond pulsars (fastest about 1.4 ms) are consistent with this limit, white dwarfs are not.",
"bn": "নিউট্রন তারার ন্যূনতম ঘূর্ণন পর্যায় 2π√(R³/GM) ≈ 0.5 ms।"
},
{
"id": "SP113",
"topic": "sp",
"diff": 2,
"q": "The Eddington luminosity, at which radiation pressure on electrons balances gravity on protons, scales with stellar mass M as",
"opts": [
"M^(1/2)",
"M",
"M²",
"it does not depend on M",
"M^3.5"
],
"ans": 1,
"solve": "L_Edd = 4πGMm_p c/σ_T. Both forces fall as 1/r², so only the ratio of L to M matters.",
"expl": "L_Edd ≈ 3 × 10⁴ L☉ per solar mass. It limits accretion rates onto black holes.",
"bn": "এডিংটন দীপ্তি L_Edd = 4πGMm_p c/σ_T, যা ভরের সমানুপাতিক।"
},
{
"id": "SP114",
"topic": "sp",
"diff": 2,
"q": "A planet orbits a star in a circular orbit of radius 2 AU with a period of 1 year. The mass of the star is",
"opts": [
"1/8 M☉",
"1/2 M☉",
"2 M☉",
"4 M☉",
"8 M☉"
],
"ans": 4,
"solve": "Kepler's third law in solar units: M = a³/P² = 2³/1² = 8 M☉ (planet mass neglected).",
"expl": "In units of AU, years and solar masses, Kepler's law is simply P² = a³/M.",
"bn": "কেপলারের তৃতীয় সূত্রে M = a³/P² = 8 সৌর ভর।"
},
{
"id": "SP115",
"topic": "sp",
"diff": 2,
"q": "The Hawking temperature of a black hole of mass M",
"opts": [
"is zero for all black holes",
"is inversely proportional to M, so small black holes are hotter",
"is proportional to M²",
"is independent of M",
"is proportional to M"
],
"ans": 1,
"solve": "T_H = ħc³/(8πGMk). A solar-mass black hole has T_H ≈ 6 × 10⁻⁸ K.",
"expl": "Because T falls with M, an evaporating black hole gets hotter as it loses mass (negative heat capacity).",
"bn": "হকিং তাপমাত্রা ভরের ব্যস্তানুপাতিক, তাই ছোট কৃষ্ণগহ্বর বেশি গরম।"
},
{
"id": "SP116",
"topic": "sp",
"diff": 3,
"q": "With H₀ = 70 km/s/Mpc ≈ 2.3 × 10⁻¹⁸ s⁻¹, the critical density 3H₀²/(8πG) of the universe is about (G ≈ 6.7 × 10⁻¹¹ SI)",
"opts": [
"9 × 10⁻³⁰ kg/m³",
"9 × 10⁻²⁷ kg/m³",
"9 × 10⁻²⁴ kg/m³",
"9 × 10⁻²¹ kg/m³",
"9 × 10⁻¹⁸ kg/m³"
],
"ans": 1,
"solve": "3 × (2.3 × 10⁻¹⁸)²/(8π × 6.7 × 10⁻¹¹) ≈ 1.6 × 10⁻³⁵/1.7 × 10⁻⁹ ≈ 9 × 10⁻²⁷ kg/m³.",
"expl": "This is about 5 hydrogen atoms per cubic meter.",
"bn": "H₀ = 70 km/s/Mpc হলে মহাবিশ্বের সংকট ঘনত্ব প্রায় 9 × 10⁻²⁷ kg/m³।"
},
{
"id": "SP117",
"topic": "sp",
"diff": 2,
"q": "The cosmic microwave background now has temperature 2.7 K. At the redshift of recombination, z ≈ 1100, its temperature was about",
"opts": [
"2.5 K",
"400 K",
"3000 K",
"6000 K",
"10⁶ K"
],
"ans": 2,
"solve": "Radiation temperature scales as T ∝ 1 + z, so T ≈ 2.7 × 1101 ≈ 3000 K.",
"expl": "At about 3000 K the photons can no longer keep hydrogen ionized, so atoms form.",
"bn": "z ≈ 1100 এ মহাজাগতিক পটভূমি বিকিরণের তাপমাত্রা 2.7 × 1101 ≈ 3000 K।"
},
{
"id": "SP118",
"topic": "sp",
"diff": 2,
"q": "As the universe expands with scale factor a, the ratio of the radiation energy density to the matter energy density",
"opts": [
"falls as 1/a³",
"falls as 1/a",
"falls as 1/a⁴",
"rises as a",
"stays constant"
],
"ans": 1,
"solve": "Radiation ∝ a⁻⁴ (number dilution plus redshift of each photon). Matter ∝ a⁻³. Ratio ∝ 1/a.",
"expl": "So radiation dominated the early universe, until matter-radiation equality at z ≈ 3400.",
"bn": "প্রসারণশীল মহাবিশ্বে বিকিরণ ও পদার্থের শক্তি ঘনত্বের অনুপাত 1/a অনুযায়ী কমে।"
},
{
"id": "SP119",
"topic": "sp",
"diff": 3,
"q": "In a spatially flat universe containing only pressureless matter, the scale factor grows with cosmic time as",
"opts": [
"t",
"e^(Ht)",
"t²",
"t^(1/2)",
"t^(2/3)"
],
"ans": 4,
"solve": "Friedmann: (ȧ/a)² ∝ ρ ∝ a⁻³, so ȧ ∝ a^(−1/2). Then a^(1/2) da ∝ dt gives a ∝ t^(2/3).",
"expl": "Radiation domination gives t^(1/2). A cosmological constant gives exponential growth.",
"bn": "শুধু পদার্থপূর্ণ সমতল মহাবিশ্বে স্কেল গুণক t^(2/3) অনুযায়ী বাড়ে।"
},
{
"id": "SP120",
"topic": "sp",
"diff": 2,
"q": "A type Ia supernova at redshift z = 1 has a light curve that, compared with an identical nearby supernova, appears to last",
"opts": [
"√2 times as long",
"the same time",
"four times as long",
"twice as long",
"half as long"
],
"ans": 3,
"solve": "Cosmological time dilation stretches all observed intervals by a factor 1 + z = 2.",
"expl": "This stretching is seen in supernova data and rules out \"tired light\" explanations of redshift.",
"bn": "z = 1 এ অবস্থিত সুপারনোভার আলোর বক্ররেখা 1 + z = 2 গুণ দীর্ঘ দেখায়।"
},
{
"id": "SP121",
"topic": "sp",
"diff": 1,
"q": "Star A has apparent magnitude 1 and star B has apparent magnitude 6. The flux received from A is how many times that from B?",
"opts": [
"2.5",
"5",
"16",
"100",
"1000"
],
"ans": 3,
"solve": "A difference of 5 magnitudes is defined as a factor of 100 in flux.",
"expl": "Each magnitude is a factor of 100^(1/5) ≈ 2.512. Smaller magnitude means brighter.",
"bn": "5 ম্যাগনিচিউড পার্থক্য মানে উজ্জ্বলতায় 100 গুণ পার্থক্য।"
},
{
"id": "SP122",
"topic": "sp",
"diff": 2,
"q": "A star has distance modulus m − M = 10 (no extinction). Its distance is",
"opts": [
"100 pc",
"1 kpc",
"10 kpc",
"100 kpc",
"1 Mpc"
],
"ans": 1,
"solve": "m − M = 5 log₁₀(d/10 pc). So log₁₀(d/10 pc) = 2 and d = 1000 pc.",
"expl": "Each 5 magnitudes of distance modulus is a factor of 10 in distance.",
"bn": "দূরত্ব মডুলাস 10 হলে দূরত্ব 10 pc × 10² = 1 kpc।"
},
{
"id": "SP123",
"topic": "sp",
"diff": 3,
"q": "Suppose the Sun converts 10% of its hydrogen into helium during its main-sequence life, and fusion releases 0.7% of the rest mass. With M = 2 × 10³⁰ kg and L = 3.8 × 10²⁶ W, the main-sequence lifetime is about",
"opts": [
"10⁶ yr",
"10⁸ yr",
"10⁹ yr",
"10¹⁰ yr",
"10¹² yr"
],
"ans": 3,
"solve": "E = 0.007 × 0.1 × Mc² ≈ 0.0007 × 2 × 10³⁰ × 9 × 10¹⁶ ≈ 1.3 × 10⁴⁴ J. t = E/L ≈ 3.3 × 10¹⁷ s ≈ 10¹⁰ yr.",
"expl": "Gravitational contraction alone would last only about 3 × 10⁷ yr (Kelvin-Helmholtz time).",
"bn": "হাইড্রোজেন জ্বালানি থেকে সূর্যের প্রধান ক্রমের আয়ু প্রায় 10¹⁰ বছর।"
},
{
"id": "SP124",
"topic": "sp",
"diff": 3,
"q": "The Jeans mass, above which a uniform gas cloud at temperature T and density ρ collapses under gravity, scales as",
"opts": [
"T³ ρ⁻¹",
"T ρ",
"T^(1/2) ρ^(1/2)",
"T^(−3/2) ρ^(1/2)",
"T^(3/2) ρ^(−1/2)"
],
"ans": 4,
"solve": "Collapse needs gravitational energy GM²/R to exceed thermal energy MkT/m. With M ~ ρR³ this gives M_J ∝ (kT/Gm)^(3/2) ρ^(−1/2).",
"expl": "Cold, dense clouds fragment into small masses. That is why stars form in cold molecular clouds.",
"bn": "জিন্স ভর T^(3/2) ρ^(−1/2) এর সমানুপাতিক, তাই শীতল ও ঘন মেঘ সহজে ভেঙে পড়ে।"
},
{
"id": "SP125",
"topic": "sp",
"diff": 3,
"q": "A white dwarf has the Sun's mass (GM ≈ 1.3 × 10²⁰ m³/s²) and a radius of 7000 km. The gravitational redshift z of light from its surface is about",
"opts": [
"2 × 10⁻⁶",
"2 × 10⁻⁴",
"2 × 10⁻²",
"0.2",
"2"
],
"ans": 1,
"solve": "For weak fields z ≈ GM/(Rc²) = 1.3 × 10²⁰/(7 × 10⁶ × 9 × 10¹⁶) ≈ 2 × 10⁻⁴.",
"expl": "This corresponds to an apparent velocity shift of about 60 km/s, measured for Sirius B.",
"bn": "সাদা বামনের পৃষ্ঠ থেকে আলোর মহাকর্ষীয় লোহিত সরণ GM/(Rc²) ≈ 2 × 10⁻⁴।"
},
{
"id": "SP126",
"topic": "sp",
"diff": 1,
"q": "The rotation curves of spiral galaxies stay roughly flat far beyond the visible disk. This is the main evidence that",
"opts": [
"stars in the outer disk are younger",
"Newton's law of gravity holds exactly at all scales without extra mass",
"the galaxy has a central black hole",
"galaxies contain large halos of unseen (dark) matter",
"galaxies are expanding with the universe"
],
"ans": 3,
"solve": "For a circular orbit v² = GM(r)/r. A flat v(r) means M(r) ∝ r, so mass keeps growing where little light is seen.",
"expl": "Visible matter alone would give Keplerian fall-off, v ∝ r^(−1/2).",
"bn": "সর্পিল ছায়াপথের সমতল ঘূর্ণন বক্ররেখা অদৃশ্য অন্ধকার পদার্থের বড় বলয়ের প্রমাণ।"
},
{
"id": "OP01",
"topic": "op",
"diff": 1,
"q": "Light passes from air into glass (n = 1.5). Which quantity stays the same?",
"opts": [
"Direction (at oblique incidence)",
"Wave number",
"Frequency",
"Wavelength",
"Speed"
],
"ans": 2,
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
"30 cm from the lens, on the opposite side",
"7.5 cm from the lens, same side as the object",
"15 cm from the lens, on the opposite side",
"at infinity",
"20 cm from the lens, on the opposite side"
],
"ans": 2,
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
"real, inverted and larger",
"real, inverted and smaller",
"not formed",
"virtual, upright and larger"
],
"ans": 4,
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
"4R",
"R",
"2R",
"R/2",
"R/4"
],
"ans": 3,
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
"λL/d",
"λd/L",
"dL/λ",
"λ/(dL)",
"2λL/d"
],
"ans": 0,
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
"quadruples",
"is halved",
"stays the same",
"doubles",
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
"a sin θ = λ/2",
"a = λ sin θ",
"a sin θ = λ",
"a sin θ = 2λ",
"a cos θ = λ"
],
"ans": 2,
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
"θ ≈ λ/D",
"θ ≈ 2λ/D",
"θ ≈ 0.61 D/λ",
"θ ≈ D/λ",
"θ ≈ 1.22 λ/D"
],
"ans": 4,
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
"λ/2",
"λ/(4 × 1.33)",
"λ/1.33",
"λ/(2 × 1.33)"
],
"ans": 2,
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
"λ/n_coating",
"λ/4",
"λ n_coating/4",
"λ/(4n_coating)",
"λ/(2n_coating)"
],
"ans": 3,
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
"0",
"I₀/2",
"I₀/8",
"I₀/4",
"3I₀/8"
],
"ans": 2,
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
"circularly polarized",
"linearly polarized at 90°",
"with half the intensity",
"unpolarized",
"linearly polarized at 45°"
],
"ans": 0,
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
"violet light has longer wavelength",
"the prism absorbs red",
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
"1/λ",
"λ²",
"1/λ²",
"λ",
"1/λ⁴"
],
"ans": 4,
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
"is unchanged",
"quadruples",
"increases 16 times",
"is halved",
"doubles"
],
"ans": 4,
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
"v/L",
"v/(2L)",
"v/(4L)",
"4v/L",
"2v/L"
],
"ans": 1,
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
"nv/(4L), n = 2, 4, 6, …",
"nv/L, n = 1, 2, 3, …",
"nv/(2L), n = 1, 2, 3, …",
"nv/(4L), n = 1, 3, 5, …",
"nv/(2L), n = 1, 3, 5, …"
],
"ans": 3,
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
"period",
"square of the amplitude",
"amplitude",
"square root of the amplitude",
"wavelength"
],
"ans": 1,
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
"ω k",
"d²ω/dk²",
"ω/k",
"dω/dk",
"k/ω"
],
"ans": 3,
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
"Δν/c",
"c Δν",
"λ/Δν",
"c/Δν",
"c/(2πΔν²)"
],
"ans": 3,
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
"only in reflection",
"only for X-rays",
"in the far field, where incoming and outgoing waves are effectively plane",
"only for circular apertures",
"very close to the aperture"
],
"ans": 2,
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
"m/N",
"mN",
"N/m",
"N",
"m²N"
],
"ans": 1,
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
"L/n²",
"nL",
"L/n",
"n²L",
"L"
],
"ans": 1,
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
"absorption",
"total internal reflection",
"diffraction",
"scattering",
"polarization"
],
"ans": 1,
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
"becomes zero",
"stays the same",
"increases",
"becomes negative"
],
"ans": 3,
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
"light travels in straight lines only",
"light is made of particles",
"every point on a wavefront acts as a source of secondary wavelets",
"the speed of light is constant",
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
"v_p &lt; c, v_g &gt; c",
"v_p = v_g = c",
"v_p &gt; c, v_g &lt; c, and v_p v_g = c²",
"v_p &gt; c, v_g &gt; c",
"v_p = v_g &lt; c"
],
"ans": 2,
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
"0",
"2A",
"A",
"A/2",
"√2 A"
],
"ans": 0,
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
"e^(−vt)",
"f(x)g(t) only",
"f(xvt)",
"A sin(kx)",
"f(x − vt) + g(x + vt)"
],
"ans": 4,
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
"ω²A²",
"ωA",
"A/ω",
"ω²A",
"ωA²"
],
"ans": 0,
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
"inverted",
"upright",
"absorbed",
"faster",
"doubled in amplitude"
],
"ans": 0,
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
"too long in wavelength",
"longitudinal",
"not waves",
"too slow"
],
"ans": 2,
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
"destructive interference",
"constructive interference",
"no change",
"a beat",
"a doubling of frequency"
],
"ans": 0,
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
"an Airy pattern",
"Newton's rings",
"a Fresnel zone plate",
"a Moiré pattern",
"a Lissajous figure"
],
"ans": 0,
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
"42°",
"49°",
"No refraction: total internal reflection",
"30°",
"22°"
],
"ans": 0,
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
"is unchanged",
"increases by 1.33²",
"becomes zero",
"increases by a factor of 1.33",
"decreases by a factor of 1.33"
],
"ans": 4,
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
"minimizes the travel time, giving Snell's law",
"is random",
"is a straight line",
"maximizes the travel time",
"minimizes the geometric distance"
],
"ans": 0,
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
"removes all transmission",
"broadens the transmission peaks",
"shifts the peaks to longer wavelength",
"changes the free spectral range",
"makes the transmission peaks sharper (higher finesse)"
],
"ans": 4,
"solve": "Higher reflectivity means more round trips interfere, giving narrower peaks; the peak spacing (c/2L) is unchanged.",
"expl": "Finesse ≈ π√R/(1 − R).",
"bn": "ফ্যাব্রি-পেরো যন্ত্রে আয়নার প্রতিফলনক্ষমতা বাড়ালে সঞ্চালন শিখর আরও সরু হয়।"
},
{
"id": "OP53",
"topic": "op",
"diff": 2,
"q": "An object is 20 cm in front of a thin converging lens of focal length 10 cm. A second identical lens (f = 10 cm) is placed 30 cm beyond the first, on the same axis. The final image is formed",
"opts": [
"20 cm beyond the second lens",
"10 cm beyond the second lens",
"at the second lens",
"at infinity",
"5 cm in front of the second lens, and virtual"
],
"ans": 3,
"solve": "Lens 1: 1/v = 1/10 − 1/20 gives v = 20 cm. This image is 30 − 20 = 10 cm in front of lens 2, exactly at its focal point. Rays leave lens 2 parallel, so the final image is at infinity.",
"expl": "In a lens chain, the image of one lens is the object of the next.",
"bn": "প্রথম লেন্সের প্রতিবিম্ব দ্বিতীয় লেন্সের ফোকাস বিন্দুতে পড়ে, তাই চূড়ান্ত প্রতিবিম্ব অসীমে গঠিত হয়।"
},
{
"id": "OP54",
"topic": "op",
"diff": 2,
"q": "An object is 20 cm in front of a convex mirror with radius of curvature 40 cm. The lateral magnification of the image is",
"opts": [
"−2",
"−1/2",
"1/3",
"1/2",
"2"
],
"ans": 3,
"solve": "f = −R/2 = −20 cm. 1/v = 1/f − 1/u = −1/20 − 1/20 = −1/10, so v = −10 cm (virtual, behind the mirror). m = −v/u = 10/20 = +1/2.",
"expl": "A convex mirror always gives a virtual, upright, reduced image.",
"bn": "উত্তল দর্পণ সর্বদা অসদ, সোজা ও ছোট প্রতিবিম্ব দেয়। এখানে বিবর্ধন +1/2।"
},
{
"id": "OP55",
"topic": "op",
"diff": 3,
"q": "In a double-slit experiment, each slit has width a and the center-to-center slit separation is d = 4a. How many bright interference fringes lie within the central diffraction maximum?",
"opts": [
"3",
"4",
"7",
"8",
"9"
],
"ans": 2,
"solve": "Interference maxima are at d sin θ = mλ. The first diffraction minimum is at a sin θ = λ, which is m = d/a = 4. That order is missing, so m = −3, …, +3 survive, giving 7 fringes.",
"expl": "Orders m = d/a, 2d/a, … coincide with diffraction zeros and are missing.",
"bn": "d = 4a হলে কেন্দ্রীয় অপবর্তন শীর্ষের মধ্যে m = −3 থেকে +3, মোট 7টি উজ্জ্বল ঝালর থাকে।"
},
{
"id": "OP56",
"topic": "op",
"diff": 2,
"q": "Two flat glass plates touch along one edge and are separated by a thin wire at the opposite edge, forming an air wedge. Viewed in reflected light of wavelength 600 nm, about 50 bright fringes appear between the two edges. The diameter of the wire is about",
"opts": [
"15 μm",
"30 μm",
"60 μm",
"150 μm",
"300 μm"
],
"ans": 0,
"solve": "Adjacent bright fringes correspond to a change in air thickness of λ/2 = 300 nm, since the light crosses the gap twice. 50 × 300 nm = 15 μm.",
"expl": "In thin films the round-trip path is twice the thickness, so one fringe means λ/2 of thickness.",
"bn": "বায়ু কীলকে প্রতিটি উজ্জ্বল ঝালর λ/2 পুরুত্ব বৃদ্ধি বোঝায়, তাই তারের ব্যাস 50 × 300 nm = 15 μm।"
},
{
"id": "OP57",
"topic": "op",
"diff": 3,
"q": "A pipe closed at one end and open at the other has two adjacent resonant frequencies of 300 Hz and 500 Hz. The speed of sound is 340 m/s. The length of the pipe is about",
"opts": [
"0.34 m",
"0.43 m",
"0.57 m",
"0.85 m",
"1.7 m"
],
"ans": 3,
"solve": "A closed-open pipe has only odd harmonics f_n = n f₁ (n = 1, 3, 5, …), so adjacent resonances differ by 2f₁. f₁ = 100 Hz, and L = v/(4f₁) = 340/400 = 0.85 m.",
"expl": "Here 300 Hz and 500 Hz are the 3rd and 5th harmonics. An open-open pipe would need both to be multiples of their 200 Hz spacing, and they are not.",
"bn": "এক প্রান্ত বন্ধ নলে কেবল বিজোড় হারমোনিক থাকে, তাই f₁ = 100 Hz এবং দৈর্ঘ্য v/(4f₁) = 0.85 m।"
},
{
"id": "OP58",
"topic": "op",
"diff": 2,
"q": "A police radar emits microwaves of frequency 10 GHz. They reflect from a car approaching at 30 m/s. The frequency difference between the emitted and received waves is about",
"opts": [
"0.25 kHz",
"0.5 kHz",
"1 kHz",
"1.5 kHz",
"2 kHz"
],
"ans": 4,
"solve": "The car receives a shifted frequency and re-emits it as a moving source, so the shift is doubled. Δf ≈ 2(v/c)f = 2 × (30/3 × 10⁸) × 10¹⁰ = 2000 Hz.",
"expl": "Reflection from a moving object gives twice the one-way Doppler shift.",
"bn": "চলমান গাড়ি থেকে প্রতিফলনে ডপলার সরণ দ্বিগুণ হয়, Δf = 2vf/c = 2 kHz।"
},
{
"id": "OP59",
"topic": "op",
"diff": 3,
"q": "Short-wavelength capillary waves on water have dispersion relation ω² = (σ/ρ)k³. The ratio of group velocity to phase velocity is",
"opts": [
"1/2",
"2/3",
"1",
"3/2",
"2"
],
"ans": 3,
"solve": "ω ∝ k^(3/2). Phase velocity ω/k ∝ k^(1/2). Group velocity dω/dk = (3/2)ω/k. So v_g/v_p = 3/2.",
"expl": "For ω ∝ kⁿ, v_g/v_p = n. Deep-water gravity waves (ω² = gk) give 1/2.",
"bn": "কৈশিক তরঙ্গে ω ∝ k^(3/2), তাই গ্রুপ বেগ ও দশা বেগের অনুপাত 3/2।"
},
{
"id": "OP60",
"topic": "op",
"diff": 2,
"q": "Linearly polarized light passes through a half-wave plate whose fast axis makes 45° with the plane of polarization. The plane of polarization of the emerging light is rotated by",
"opts": [
"0°",
"22.5°",
"45°",
"67.5°",
"90°"
],
"ans": 4,
"solve": "A half-wave plate reflects the polarization direction about the fast axis. Light at +45° comes out at −45°, a rotation of 2 × 45° = 90°.",
"expl": "A half-wave plate rotates linear polarization by twice the angle to the fast axis. A quarter-wave plate at 45° gives circular light instead.",
"bn": "অর্ধ-তরঙ্গ পাত দ্রুত অক্ষের সাথে কোণের দ্বিগুণ ঘোরায়, তাই 45° তে থাকলে সমবর্তন তল 90° ঘুরে যায়।"
},
{
"id": "OP61",
"topic": "op",
"diff": 1,
"q": "A thin double-convex glass lens (n = 1.5) has both surfaces with radius of curvature 20 cm. Its focal length in air is",
"opts": [
"20 cm",
"30 cm",
"40 cm",
"60 cm",
"80 cm"
],
"ans": 0,
"solve": "Lensmaker: 1/f = (n − 1)(1/R₁ − 1/R₂) = 0.5 × (1/20 + 1/20) = 1/20 cm⁻¹. So f = 20 cm.",
"expl": "For a symmetric lens with n = 1.5, f equals the radius of curvature.",
"bn": "লেন্সমেকার সূত্রে n = 1.5 ও R = 20 cm উভোত্তল লেন্সের ফোকাস দূরত্ব 20 cm।"
},
{
"id": "OP62",
"topic": "op",
"diff": 3,
"q": "A converging lens of focal length f forms a real image of a real object. The smallest possible distance between the object and the image is",
"opts": [
"f",
"2f",
"8f",
"4f",
"3f"
],
"ans": 3,
"solve": "With object distance u and image distance v, D = u + v and 1/u + 1/v = 1/f. Then D = u²/(u − f), which is smallest at u = 2f, giving D = 4f.",
"expl": "At the minimum, object and image are both at 2f and the magnification is −1.",
"bn": "উত্তল লেন্সে বাস্তব বস্তু ও বাস্তব বিম্বের ন্যূনতম দূরত্ব 4f, যখন উভয়ই 2f এ থাকে।"
},
{
"id": "OP63",
"topic": "op",
"diff": 3,
"q": "An object and a screen are fixed 100 cm apart. A converging lens placed between them gives a sharp image at two lens positions 20 cm apart. The focal length of the lens is",
"opts": [
"20 cm",
"24 cm",
"25 cm",
"40 cm",
"48 cm"
],
"ans": 1,
"solve": "The two positions are symmetric: u and v swap. u + v = 100 and v − u = 20 give u = 40, v = 60. 1/f = 1/40 + 1/60 = 1/24. Equivalently f = (D² − d²)/(4D) = 9600/400 = 24 cm.",
"expl": "This is Bessel's displacement method. It avoids measuring distances from the lens center.",
"bn": "বেসেলের পদ্ধতিতে f = (D² − d²)/(4D) = 24 cm।"
},
{
"id": "OP64",
"topic": "op",
"diff": 2,
"q": "An object is 15 cm in front of a concave mirror of focal length 10 cm. The image is",
"opts": [
"virtual, upright, 6 cm behind the mirror and smaller",
"real, inverted, 30 cm in front of the mirror and twice as large",
"real, inverted, 6 cm in front of the mirror and smaller",
"at infinity",
"virtual, upright, 30 cm behind the mirror and twice as large"
],
"ans": 1,
"solve": "1/v = 1/10 − 1/15 = 1/30, so v = 30 cm (in front, real). m = −v/u = −2, inverted and twice as large.",
"expl": "An object between f and 2f of a concave mirror gives a real, magnified, inverted image beyond 2f.",
"bn": "অবতল দর্পণে বস্তু f ও 2f এর মাঝে থাকলে বিম্ব বাস্তব, উল্টো, 30 cm দূরে ও দ্বিগুণ বড়।"
},
{
"id": "OP65",
"topic": "op",
"diff": 1,
"q": "A plane mirror reflects a fixed light ray. If the mirror is rotated by an angle θ about an axis in its plane perpendicular to the ray, the reflected ray rotates by",
"opts": [
"2θ",
"4θ",
"0",
"θ",
"θ/2"
],
"ans": 0,
"solve": "The angle of incidence changes by θ, and so does the angle of reflection. The angle between incident and reflected rays changes by 2θ.",
"expl": "This doubling is used in optical levers and mirror galvanometers.",
"bn": "সমতল দর্পণ θ কোণে ঘোরালে প্রতিফলিত রশ্মি 2θ কোণে ঘোরে।"
},
{
"id": "OP66",
"topic": "op",
"diff": 2,
"q": "Two plane mirrors meet at an angle of 60°. A small object is placed between them. The number of images seen is",
"opts": [
"3",
"4",
"5",
"6",
"7"
],
"ans": 2,
"solve": "For an angle θ that divides 360°, the number of images is 360°/θ − 1 = 6 − 1 = 5.",
"expl": "The object and its 5 images form 6 symmetric copies, as in a kaleidoscope.",
"bn": "60° কোণে দুটি দর্পণে প্রতিবিম্ব সংখ্যা 360/60 − 1 = 5।"
},
{
"id": "OP67",
"topic": "op",
"diff": 1,
"q": "A swimming pool is 2.0 m deep and filled with water (n = 4/3). Viewed from directly above, its apparent depth is",
"opts": [
"0.67 m",
"1.0 m",
"1.2 m",
"1.33 m",
"1.5 m"
],
"ans": 4,
"solve": "Near normal viewing, apparent depth = real depth/n = 2.0 × 3/4 = 1.5 m.",
"expl": "Objects under water look closer to the surface than they are.",
"bn": "উপর থেকে দেখলে 2 m গভীর পুলের আপাত গভীরতা 2/(4/3) = 1.5 m।"
},
{
"id": "OP68",
"topic": "op",
"diff": 2,
"q": "A prism with apex angle 60° gives a minimum deviation of 60°. Its refractive index is about",
"opts": [
"1.33",
"1.41",
"1.50",
"1.73",
"2.00"
],
"ans": 3,
"solve": "n = sin[(A + δ)/2]/sin(A/2) = sin 60°/sin 30° = √3 ≈ 1.73.",
"expl": "At minimum deviation the ray passes through the prism symmetrically.",
"bn": "ন্যূনতম বিচ্যুতিতে n = sin 60°/sin 30° = √3 ≈ 1.73।"
},
{
"id": "OP69",
"topic": "op",
"diff": 1,
"q": "A thin prism with apex angle 4° is made of glass with n = 1.5. Its deviation of a ray near normal incidence is about",
"opts": [
"2°",
"3°",
"4°",
"6°",
"8°"
],
"ans": 0,
"solve": "For a thin prism δ = (n − 1)A = 0.5 × 4° = 2°.",
"expl": "This small-angle formula is the prism version of the lensmaker equation.",
"bn": "পাতলা প্রিজমে বিচ্যুতি δ = (n − 1)A = 2°।"
},
{
"id": "OP70",
"topic": "op",
"diff": 3,
"q": "Two thin lenses in contact, with focal lengths f₁ and f₂ and dispersive powers ω₁ and ω₂, form an achromatic doublet (the same focal length for two colors) when",
"opts": [
"ω₁/f₁ + ω₂/f₂ = 0",
"ω₁/f₁ = ω₂/f₂",
"f₁ = f₂",
"ω₁f₁ + ω₂f₂ = 0",
"ω₁ = ω₂"
],
"ans": 0,
"solve": "The power P = 1/f₁ + 1/f₂ changes with color by δP = ω₁/f₁ + ω₂/f₂, since δ(1/f) = ω/f for each lens. Setting δP = 0 removes the first-order color error.",
"expl": "Since ω₁, ω₂ &gt; 0, one lens must be converging and the other diverging, made of different glasses (crown and flint).",
"bn": "অবর্ণ যুগ্ম লেন্সের শর্ত ω₁/f₁ + ω₂/f₂ = 0।"
},
{
"id": "OP71",
"topic": "op",
"diff": 1,
"q": "A simple magnifier has focal length 5 cm. With the image at infinity and a near point of 25 cm, its angular magnification is",
"opts": [
"2.5",
"5",
"6",
"10",
"125"
],
"ans": 1,
"solve": "M = 25 cm/f = 25/5 = 5.",
"expl": "If the image is placed at the near point instead, M = 1 + 25/f = 6.",
"bn": "5 cm ফোকাস দূরত্বের বিবর্ধক কাচের কৌণিক বিবর্ধন 25/5 = 5।"
},
{
"id": "OP72",
"topic": "op",
"diff": 2,
"q": "A compound microscope has an objective of focal length 0.5 cm, an eyepiece of focal length 2.5 cm and a tube length of 16 cm. With the final image at infinity (near point 25 cm), its magnification is about",
"opts": [
"32",
"64",
"160",
"320",
"640"
],
"ans": 3,
"solve": "M ≈ (L/f_o)(25/f_e) = (16/0.5)(25/2.5) = 32 × 10 = 320.",
"expl": "Objective and eyepiece magnifications multiply.",
"bn": "অণুবীক্ষণ যন্ত্রের বিবর্ধন (16/0.5)(25/2.5) = 320।"
},
{
"id": "OP73",
"topic": "op",
"diff": 2,
"q": "The Hubble Space Telescope has a 2.4 m mirror. Its diffraction-limited angular resolution at 500 nm is about (1 rad ≈ 2 × 10⁵ arcsec)",
"opts": [
"0.05″",
"0.1″",
"0.5″",
"5″",
"50″"
],
"ans": 0,
"solve": "θ = 1.22λ/D = 1.22 × 5 × 10⁻⁷/2.4 ≈ 2.5 × 10⁻⁷ rad ≈ 0.05 arcsec.",
"expl": "Ground telescopes are limited by the atmosphere to about 1″ without adaptive optics.",
"bn": "2.4 m দর্পণের হাবল টেলিস্কোপের বিভেদন ক্ষমতা 500 nm এ প্রায় 0.05″।"
},
{
"id": "OP74",
"topic": "op",
"diff": 3,
"q": "A car's two headlights are 1.2 m apart. The pupil of the eye is 2.5 mm across and the light has λ = 550 nm. Limited only by diffraction, the eye can just resolve the two lights out to a distance of about",
"opts": [
"45 m",
"450 m",
"4.5 km",
"45 km",
"450 km"
],
"ans": 2,
"solve": "θ = 1.22 × 5.5 × 10⁻⁷/2.5 × 10⁻³ ≈ 2.7 × 10⁻⁴ rad. Distance = 1.2/2.7 × 10⁻⁴ ≈ 4.5 × 10³ m.",
"expl": "In practice the eye does a little worse, because of aberrations and receptor spacing.",
"bn": "চোখের বিভেদন সীমা প্রায় 2.7 × 10⁻⁴ rad, তাই 1.2 m দূরের দুটি বাতি প্রায় 4.5 km পর্যন্ত আলাদা দেখা যায়।"
},
{
"id": "OP75",
"topic": "op",
"diff": 2,
"q": "Light of wavelength 600 nm passes through a slit 0.10 mm wide onto a screen 1.0 m away. The width of the central bright maximum (between the first minima) is",
"opts": [
"1.2 mm",
"3 mm",
"6 mm",
"9 mm",
"12 mm"
],
"ans": 4,
"solve": "The first minima are at y = ±λL/a = ±(6 × 10⁻⁷ × 1.0/10⁻⁴) m = ±6 mm. Full width 12 mm.",
"expl": "The central maximum is twice as wide as each side maximum.",
"bn": "একক ছিদ্রে কেন্দ্রীয় উজ্জ্বল পট্টির প্রস্থ 2λL/a = 12 mm।"
},
{
"id": "OP76",
"topic": "op",
"diff": 3,
"q": "In single-slit Fraunhofer diffraction, the intensity of the first secondary maximum is about what fraction of the central maximum?",
"opts": [
"0.5%",
"1.6%",
"4.7%",
"11%",
"25%"
],
"ans": 2,
"solve": "I/I₀ = (sin β/β)². The first side maximum is near β ≈ 1.43π, giving about 1/(1.43π)² ≈ 0.047.",
"expl": "Side maxima fall roughly as 1/β², so the second one is only about 1.6%.",
"bn": "একক ছিদ্র অপবর্তনে প্রথম গৌণ শীর্ষের তীব্রতা কেন্দ্রীয় শীর্ষের প্রায় 4.7%।"
},
{
"id": "OP77",
"topic": "op",
"diff": 3,
"q": "A grating has N equally spaced, very narrow slits. Between two adjacent principal maxima, the number of secondary maxima is",
"opts": [
"2N",
"N/2",
"N − 1",
"N − 2",
"N"
],
"ans": 3,
"solve": "The array factor sin²(Nφ/2)/sin²(φ/2) has N − 1 zeros between principal maxima, and a secondary maximum between each pair of adjacent zeros, giving N − 2.",
"expl": "For two slits (N = 2) there are no secondary maxima, as in ordinary Young's fringes.",
"bn": "N ছিদ্রের গ্রেটিংয়ে পাশাপাশি দুটি প্রধান শীর্ষের মাঝে N − 2 টি গৌণ শীর্ষ থাকে।"
},
{
"id": "OP78",
"topic": "op",
"diff": 2,
"q": "A grating is lit with light containing several wavelengths. The second-order maximum of 600 nm light falls at the same angle as the third-order maximum of light with wavelength",
"opts": [
"300 nm",
"400 nm",
"450 nm",
"800 nm",
"900 nm"
],
"ans": 1,
"solve": "d sin θ = 2 × 600 nm = 3λ, so λ = 400 nm.",
"expl": "Overlapping orders are why gratings need order-sorting filters.",
"bn": "গ্রেটিংয়ে 600 nm এর দ্বিতীয় ক্রম 400 nm এর তৃতীয় ক্রমের সাথে মিলে যায়।"
},
{
"id": "OP79",
"topic": "op",
"diff": 2,
"q": "To resolve the sodium D lines (589.0 nm and 589.6 nm) in first order, a grating must have about how many illuminated lines?",
"opts": [
"10",
"50",
"100",
"500",
"1000"
],
"ans": 4,
"solve": "Resolving power R = mN ≥ λ/Δλ = 589/0.6 ≈ 980. In first order N ≈ 1000.",
"expl": "Higher orders need fewer lines for the same resolving power.",
"bn": "সোডিয়াম D রেখা আলাদা করতে প্রথম ক্রমে প্রায় 1000 টি রেখা লাগে।"
},
{
"id": "OP80",
"topic": "op",
"diff": 2,
"q": "In a two-slit experiment with very narrow slits, at a point where the path difference is λ/4, the intensity relative to the central maximum is",
"opts": [
"0",
"1/4",
"1/2",
"3/4",
"1"
],
"ans": 2,
"solve": "Phase difference φ = 2π(λ/4)/λ = π/2. I = I_max cos²(φ/2) = I_max cos²(π/4) = I_max/2.",
"expl": "Path λ/4 gives half intensity, λ/2 gives zero.",
"bn": "পথ পার্থক্য λ/4 হলে দশা পার্থক্য π/2, তাই তীব্রতা সর্বোচ্চ মানের অর্ধেক।"
},
{
"id": "OP81",
"topic": "op",
"diff": 2,
"q": "In a double-slit experiment with λ = 600 nm, one slit is covered by a thin glass sheet (n = 1.5) of thickness 6.0 μm. The central fringe shifts by",
"opts": [
"5 fringes",
"7.5 fringes",
"10 fringes",
"15 fringes",
"20 fringes"
],
"ans": 0,
"solve": "The sheet adds optical path (n − 1)t = 0.5 × 6.0 μm = 3.0 μm = 5λ. The pattern shifts by 5 fringes toward the covered slit.",
"expl": "Use the extra path (n − 1)t, not nt, since the sheet replaces air.",
"bn": "কাচের পাত (n − 1)t = 5λ অতিরিক্ত পথ যোগ করে, তাই কেন্দ্রীয় পট্টি 5 টি পট্টি সরে যায়।"
},
{
"id": "OP82",
"topic": "op",
"diff": 3,
"q": "In a two-source interference experiment, the amplitudes of the two waves at the screen are in the ratio 2 : 1. The ratio of maximum to minimum intensity in the fringes is",
"opts": [
"2",
"3",
"4",
"9",
"16"
],
"ans": 3,
"solve": "I_max ∝ (2 + 1)² = 9 and I_min ∝ (2 − 1)² = 1. Ratio 9.",
"expl": "Fringe visibility (I_max − I_min)/(I_max + I_min) = 8/10 = 0.8. Equal amplitudes give perfect visibility.",
"bn": "বিস্তারের অনুপাত 2 : 1 হলে সর্বোচ্চ ও সর্বনিম্ন তীব্রতার অনুপাত (3/1)² = 9।"
},
{
"id": "OP83",
"topic": "op",
"diff": 2,
"q": "In Newton's rings seen in reflected light, the radius of the 4th dark ring divided by the radius of the 1st dark ring (not counting the central spot) is",
"opts": [
"16",
"8",
"4",
"2",
"√2"
],
"ans": 3,
"solve": "Dark rings have r_m = √(mλR). So r₄/r₁ = √4 = 2.",
"expl": "Ring radii grow as √m, so the rings crowd together farther out.",
"bn": "নিউটনের বলয়ে অন্ধকার বলয়ের ব্যাসার্ধ √m এর সমানুপাতিক, তাই অনুপাত 2।"
},
{
"id": "OP84",
"topic": "op",
"diff": 2,
"q": "The air gap of a Newton's rings setup is filled with a transparent liquid of refractive index n (smaller than that of the glass). The radii of the rings",
"opts": [
"increase by a factor of n",
"do not change",
"increase by a factor of √n",
"decrease by a factor of n",
"decrease by a factor of √n"
],
"ans": 4,
"solve": "The condition for the m-th dark ring becomes 2nt = mλ with t = r²/(2R), so r = √(mλR/n).",
"expl": "The wavelength in the film is λ/n, so each ring forms at a thinner gap.",
"bn": "নিউটন বলয়ে n প্রতিসরাঙ্কের তরল দিলে বলয়ের ব্যাসার্ধ √n গুণ কমে।"
},
{
"id": "OP85",
"topic": "op",
"diff": 3,
"q": "A film of oil (n = 1.50) 200 nm thick floats on water (n = 1.33) and is viewed in reflected white light at normal incidence. The visible wavelength that is most strongly reflected is",
"opts": [
"300 nm",
"400 nm",
"500 nm",
"600 nm",
"700 nm"
],
"ans": 1,
"solve": "Only the air-oil reflection has a π phase shift (oil to water goes to lower n). Constructive reflection needs 2nt = (m + 1/2)λ. 2nt = 600 nm, so λ = 1200, 400, 240 nm, … Only 400 nm is visible.",
"expl": "Count the phase shifts first. 600 nm would be right if both or neither reflection had a π shift.",
"bn": "তেলের উপরের পৃষ্ঠে π দশা পরিবর্তন হয়, তাই 2nt = (m + ½)λ থেকে দৃশ্যমান 400 nm জোরালোভাবে প্রতিফলিত হয়।"
},
{
"id": "OP86",
"topic": "op",
"diff": 3,
"q": "One arm of a Michelson interferometer contains a 5.0 cm long cell. As the cell is filled from vacuum to 1 atm with a gas, 60 fringes pass the detector at λ = 500 nm. The refractive index of the gas minus 1 is",
"opts": [
"3.0 × 10⁻⁵",
"6.0 × 10⁻⁵",
"1.5 × 10⁻⁴",
"3.0 × 10⁻⁴",
"6.0 × 10⁻⁴"
],
"ans": 3,
"solve": "Light passes the cell twice, so the path change is 2L(n − 1) = Nλ. n − 1 = 60 × 5 × 10⁻⁷/(2 × 0.05) = 3.0 × 10⁻⁴.",
"expl": "Remember the factor 2 for a double pass in a Michelson arm.",
"bn": "মাইকেলসন ব্যতিচারমাপকে 2L(n − 1) = Nλ থেকে n − 1 = 3.0 × 10⁻⁴।"
},
{
"id": "OP87",
"topic": "op",
"diff": 3,
"q": "A Fresnel zone plate has its first zone radius r₁ = 1.0 mm. For light of wavelength 500 nm, its principal focal length is",
"opts": [
"0.2 m",
"0.5 m",
"1.0 m",
"1.5 m",
"2.0 m"
],
"ans": 4,
"solve": "The zone radii obey r_m² = mλf, so f = r₁²/λ = (10⁻³)²/(5 × 10⁻⁷) = 2.0 m.",
"expl": "A zone plate focuses by diffraction, so its focal length is strongly wavelength dependent (f ∝ 1/λ).",
"bn": "ফ্রেনেল জোন প্লেটের ফোকাস দূরত্ব r₁²/λ = 2.0 m।"
},
{
"id": "OP88",
"topic": "op",
"diff": 2,
"q": "When an opaque circular disk is illuminated by a point source, a bright spot appears at the center of its shadow. This is explained by",
"opts": [
"diffraction: waves from the rim of the disk all arrive at the axis in phase",
"the particle nature of light",
"reflection from the back of the disk",
"light passing through the disk",
"refraction in the air around the disk"
],
"ans": 0,
"solve": "Every point on the circular edge is equidistant from the axis point, so the diffracted waves add constructively there. This is the Poisson (Arago) spot.",
"expl": "Poisson predicted it to ridicule Fresnel's wave theory. Arago then observed it.",
"bn": "চাকতির কিনারা থেকে সব অপবর্তিত তরঙ্গ অক্ষে একই দশায় পৌঁছায়, তাই ছায়ার কেন্দ্রে উজ্জ্বল বিন্দু দেখা যায়।"
},
{
"id": "OP89",
"topic": "op",
"diff": 2,
"q": "Unpolarized light reflects from glass at Brewster's angle. The reflected light is",
"opts": [
"completely polarized with its electric field in the plane of incidence",
"completely polarized with its electric field perpendicular to the plane of incidence",
"absent, since all light is transmitted",
"unpolarized",
"circularly polarized"
],
"ans": 1,
"solve": "At Brewster's angle the p-component (E in the plane of incidence) has zero reflection. Only the s-component (perpendicular) reflects.",
"expl": "Polarizing sunglasses block horizontally polarized glare from horizontal surfaces.",
"bn": "ব্রুস্টার কোণে প্রতিফলিত আলো আপতন তলের লম্ব দিকে বিদ্যুৎ ক্ষেত্রসহ সম্পূর্ণ সমবর্তিত।"
},
{
"id": "OP90",
"topic": "op",
"diff": 1,
"q": "Linearly polarized light passes through an ideal polarizer whose axis is at 30° to the polarization direction. The fraction of intensity transmitted is",
"opts": [
"1/8",
"1/4",
"1/2",
"3/4",
"1"
],
"ans": 3,
"solve": "Malus's law: I = I₀ cos² 30° = I₀ × 3/4.",
"expl": "Amplitude goes as cos θ and intensity as cos² θ.",
"bn": "মালুসের সূত্রে 30° কোণে নির্গত তীব্রতা cos² 30° = 3/4।"
},
{
"id": "OP91",
"topic": "op",
"diff": 2,
"q": "Circularly polarized light of intensity I₀ passes through an ideal linear polarizer. The transmitted intensity",
"opts": [
"is I₀/4",
"is zero",
"is I₀/2 for any orientation of the polarizer",
"depends on the polarizer angle as I₀ cos² θ",
"is I₀"
],
"ans": 2,
"solve": "Circular light is two equal perpendicular linear components 90° out of phase. Any polarizer passes one component, carrying half the intensity.",
"expl": "A polarizer alone cannot tell circular light from unpolarized light. A quarter-wave plate first is needed.",
"bn": "বৃত্তাকার সমবর্তিত আলো যেকোনো দিকের রৈখিক পোলারাইজারে অর্ধেক তীব্রতা দেয়।"
},
{
"id": "OP92",
"topic": "op",
"diff": 3,
"q": "Quartz has birefringence |n_e − n_o| ≈ 0.009. The minimum thickness of a quartz quarter-wave plate for λ = 540 nm is about",
"opts": [
"1.5 μm",
"7.5 μm",
"15 μm",
"30 μm",
"60 μm"
],
"ans": 2,
"solve": "Quarter-wave: (n_e − n_o)t = λ/4, so t = 540 nm/(4 × 0.009) = 15 μm.",
"expl": "Such thin plates are fragile, so commercial plates are often multi-order (t + mλ/Δn).",
"bn": "কোয়ার্টার-ওয়েভ প্লেটের পুরুত্ব λ/(4Δn) = 15 μm।"
},
{
"id": "OP93",
"topic": "op",
"diff": 2,
"q": "Light falls at normal incidence from air onto glass with n = 1.5. The fraction of the intensity reflected is about",
"opts": [
"0.5%",
"2%",
"4%",
"8%",
"20%"
],
"ans": 2,
"solve": "R = [(n − 1)/(n + 1)]² = (0.5/2.5)² = 0.04.",
"expl": "A plain glass window reflects about 4% at each surface. Antireflection coatings reduce this.",
"bn": "লম্ব আপতনে কাচ থেকে প্রতিফলন [(n − 1)/(n + 1)]² = 4%।"
},
{
"id": "OP94",
"topic": "op",
"diff": 1,
"q": "A light wave traveling in air reflects from the surface of glass. The reflected wave, compared with the incident wave at the surface, has",
"opts": [
"a phase shift that depends on the wavelength",
"a phase shift of π/2",
"no phase shift",
"a phase shift of π/4",
"a phase shift of π"
],
"ans": 4,
"solve": "Reflection at a boundary to a medium of higher refractive index inverts the electric field (phase shift π) at normal incidence.",
"expl": "It is the same as a pulse on a light string reflecting from a heavy string.",
"bn": "কম থেকে বেশি প্রতিসরাঙ্কের মাধ্যমে প্রতিফলনে π দশা পরিবর্তন হয়।"
},
{
"id": "OP95",
"topic": "op",
"diff": 2,
"q": "Light is totally internally reflected at a glass-air surface. A second glass block is brought within a fraction of a wavelength of the surface, and some light passes into it. This happens because",
"opts": [
"an evanescent wave extends a short distance beyond the surface and can couple into the second block",
"light is reflected back and forth until it leaks",
"the second block absorbs the reflected light",
"the air gap acts as a lens",
"the critical angle changes when the block is near"
],
"ans": 0,
"solve": "Beyond the surface the field decays exponentially over about a wavelength. If another dense medium is within this distance, the wave can propagate again (frustrated total internal reflection).",
"expl": "It is the optical analog of quantum tunneling through a barrier.",
"bn": "পূর্ণ অভ্যন্তরীণ প্রতিফলনে পৃষ্ঠের বাইরে ক্ষয়িষ্ণু তরঙ্গ থাকে, তাই কাছের দ্বিতীয় কাচে আলো প্রবেশ করতে পারে।"
},
{
"id": "OP96",
"topic": "op",
"diff": 3,
"q": "An optical fiber has a core of index 1.50 and cladding of index 1.20. Its numerical aperture (sine of the largest acceptance angle in air) is",
"opts": [
"0.30",
"0.45",
"0.60",
"0.80",
"0.90"
],
"ans": 4,
"solve": "NA = √(n_core² − n_clad²) = √(2.25 − 1.44) = √0.81 = 0.90.",
"expl": "The NA follows from requiring total internal reflection at the core-cladding boundary.",
"bn": "অপটিক্যাল ফাইবারের সাংখ্যিক অ্যাপারচার √(1.50² − 1.20²) = 0.90।"
},
{
"id": "OP97",
"topic": "op",
"diff": 1,
"q": "In a standing wave, the distance between adjacent nodes is",
"opts": [
"λ/4",
"λ/2",
"λ",
"3λ/4",
"2λ"
],
"ans": 1,
"solve": "y = 2A sin(kx) cos(ωt) vanishes at kx = mπ, so nodes are spaced π/k = λ/2.",
"expl": "A node and the nearest antinode are λ/4 apart.",
"bn": "স্থির তরঙ্গে পাশাপাশি দুটি নোডের দূরত্ব λ/2।"
},
{
"id": "OP98",
"topic": "op",
"diff": 3,
"q": "A string fixed at both ends (fundamental f₁) is lightly touched at one third of its length from one end while it is bowed, forcing a node at that point. The frequencies that can still sound are",
"opts": [
"3f₁, 6f₁, 9f₁, …",
"f₁, 2f₁, 3f₁, …",
"2f₁, 4f₁, 6f₁, …",
"f₁, 3f₁, 5f₁, …",
"only f₁/3"
],
"ans": 0,
"solve": "Mode n has nodes at L/n, 2L/n, …. A node at L/3 requires n to be a multiple of 3.",
"expl": "Touching at L/2 would keep only even harmonics. This is how string players make harmonics.",
"bn": "তারের L/3 বিন্দুতে নোড বাধ্য করলে শুধু 3f₁, 6f₁, 9f₁ … কম্পাঙ্ক থাকে।"
},
{
"id": "OP99",
"topic": "op",
"diff": 3,
"q": "A uniform heavy rope of length L hangs freely from a ceiling. The time for a small transverse pulse to travel from the bottom to the top is",
"opts": [
"4√(L/g)",
"√(2L/g)",
"√(L/g)",
"2√(L/g)",
"π√(L/g)"
],
"ans": 3,
"solve": "At height y above the free end the tension is μgy, so v = √(gy). t = ∫₀ᴸ dy/√(gy) = 2√(L/g).",
"expl": "The pulse speeds up as it climbs because the tension grows.",
"bn": "ঝুলন্ত দড়িতে তরঙ্গের বেগ √(gy), তাই নিচ থেকে উপরে যেতে সময় 2√(L/g)।"
},
{
"id": "OP100",
"topic": "op",
"diff": 3,
"q": "A light string is tied to a heavy string with 4 times its linear mass density, under the same tension. A wave on the light string hits the junction. The fraction of the wave power reflected is",
"opts": [
"1/9",
"1/4",
"1/3",
"4/9",
"8/9"
],
"ans": 0,
"solve": "Impedance Z = √(Tμ), so Z₂ = 2Z₁. Amplitude reflection r = (Z₁ − Z₂)/(Z₁ + Z₂) = −1/3. Power reflected r² = 1/9.",
"expl": "The minus sign means the reflected pulse is inverted. 8/9 of the power is transmitted.",
"bn": "চার গুণ ভারী তারের সংযোগে বিস্তার প্রতিফলন −1/3, তাই প্রতিফলিত শক্তি 1/9।"
},
{
"id": "OP101",
"topic": "op",
"diff": 3,
"q": "A bat flies at 10 m/s straight toward a wall, emitting 40.0 kHz. The speed of sound is 340 m/s. The frequency of the echo the bat hears is about",
"opts": [
"40.6 kHz",
"41.2 kHz",
"41.8 kHz",
"42.4 kHz",
"43.6 kHz"
],
"ans": 3,
"solve": "The wall receives f₁ = f × 340/(340 − 10). The bat, moving toward the wall, hears f₂ = f₁ × (340 + 10)/340. So f₂ = 40.0 × 350/330 ≈ 42.4 kHz.",
"expl": "Two Doppler shifts: moving source, then moving observer. 41.2 kHz is only one shift.",
"bn": "দেয়াল থেকে প্রতিধ্বনিতে দুবার ডপলার সরণ হয়, তাই বাদুড় শোনে 40 × 350/330 ≈ 42.4 kHz।"
},
{
"id": "OP102",
"topic": "op",
"diff": 2,
"q": "A jet flies at Mach 2. The half-angle of its shock-wave (Mach) cone is",
"opts": [
"30°",
"45°",
"60°",
"75°",
"90°"
],
"ans": 0,
"solve": "sin θ = v_sound/v = 1/2, so θ = 30°.",
"expl": "Faster objects make narrower cones.",
"bn": "ম্যাক 2 গতিতে শক তরঙ্গ শঙ্কুর অর্ধকোণ sin⁻¹(1/2) = 30°।"
},
{
"id": "OP103",
"topic": "op",
"diff": 2,
"q": "A small source radiates sound uniformly in all directions. When a listener moves from 10 m to 20 m away, the sound level changes by about",
"opts": [
"−12 dB",
"−6 dB",
"−3 dB",
"+3 dB",
"+6 dB"
],
"ans": 1,
"solve": "Intensity ∝ 1/r², so it falls by 4. ΔL = 10 log₁₀(1/4) ≈ −6 dB.",
"expl": "Each doubling of distance from a point source costs 6 dB.",
"bn": "দূরত্ব দ্বিগুণ হলে তীব্রতা এক-চতুর্থাংশ হয়, শব্দস্তর প্রায় 6 dB কমে।"
},
{
"id": "OP104",
"topic": "op",
"diff": 3,
"q": "Deep-water gravity waves obey ω² = gk. The group velocity divided by the phase velocity is",
"opts": [
"1/4",
"1/2",
"1",
"3/2",
"2"
],
"ans": 1,
"solve": "ω = √(gk). v_p = ω/k = √(g/k) and v_g = dω/dk = (1/2)√(g/k). Ratio 1/2.",
"expl": "Wave crests in a group move forward through the group and vanish at its front.",
"bn": "গভীর পানির তরঙ্গে গ্রুপ বেগ দশা বেগের অর্ধেক।"
},
{
"id": "OP105",
"topic": "op",
"diff": 2,
"q": "A laser pulse lasts 10 fs. The spread of frequencies it must contain is of order",
"opts": [
"10⁸ Hz",
"10¹⁰ Hz",
"10¹² Hz",
"10¹³ Hz",
"10¹⁴ Hz"
],
"ans": 4,
"solve": "Fourier bandwidth Δν ~ 1/Δt = 1/(10⁻¹⁴ s) = 10¹⁴ Hz.",
"expl": "This is a large fraction of the optical carrier frequency (about 4 × 10¹⁴ Hz), so such pulses are very broadband.",
"bn": "10 fs স্পন্দনের কম্পাঙ্ক বিস্তার প্রায় 1/Δt = 10¹⁴ Hz।"
},
{
"id": "OP106",
"topic": "op",
"diff": 2,
"q": "Air molecules scatter light by Rayleigh scattering. The intensity scattered at 400 nm divided by that at 700 nm is about",
"opts": [
"1.75",
"3.1",
"5.4",
"9.4",
"16"
],
"ans": 3,
"solve": "Rayleigh scattering ∝ 1/λ⁴. (700/400)⁴ = 1.75⁴ ≈ 9.4.",
"expl": "3.1 is (7/4)² and 5.4 is (7/4)³.",
"bn": "রেইলি বিক্ষেপণ 1/λ⁴ এর সমানুপাতিক, তাই অনুপাত (7/4)⁴ ≈ 9.4।"
},
{
"id": "OP107",
"topic": "op",
"diff": 2,
"q": "A hologram records more information than an ordinary photograph because",
"opts": [
"it records only the phase of the light",
"it records the polarization of the light",
"it records the interference between the object wave and a coherent reference wave, which stores both amplitude and phase",
"it uses a lens with a very large aperture",
"it uses film that is sensitive to all colors"
],
"ans": 2,
"solve": "Film responds only to intensity. Adding a reference beam turns phase differences into fringe positions, so the full wavefront can be reconstructed.",
"expl": "Holography needs a coherent source, usually a laser.",
"bn": "হলোগ্রাম রেফারেন্স তরঙ্গের সাথে ব্যতিচার রেকর্ড করে, তাই আলোর বিস্তার ও দশা দুটোই সংরক্ষিত হয়।"
},
{
"id": "OP108",
"topic": "op",
"diff": 2,
"q": "A 45°-45°-90° prism is used to turn a beam through 90° by total internal reflection at the hypotenuse, with the beam entering normal to one short face. The refractive index of the prism must exceed",
"opts": [
"1.22",
"2.00",
"4/3 ≈ 1.33",
"√2 ≈ 1.41",
"1.50"
],
"ans": 3,
"solve": "The beam hits the hypotenuse at 45°. Total reflection needs sin 45° &gt; 1/n, so n &gt; √2.",
"expl": "Ordinary glass (n ≈ 1.5) works, which is why binoculars use such prisms.",
"bn": "৪৫° কোণে পূর্ণ অভ্যন্তরীণ প্রতিফলনের জন্য n &gt; √2 হতে হয়।"
},
{
"id": "OP109",
"topic": "op",
"diff": 3,
"q": "A small fish sits at the center of a spherical glass bowl filled with water (n = 4/3). Ignore the thin glass. Seen from outside, the fish appears",
"opts": [
"closer to the viewer, reduced by 3/4",
"farther away, magnified by 2",
"at the far wall of the bowl",
"at the center, with no magnification",
"at the center of the bowl, magnified by a factor 4/3"
],
"ans": 4,
"solve": "Rays from the center leave along radii, hitting the surface normally, so the image is at the center. For a spherical surface m = (n₁s′)/(n₂s) with s = s′ = R, so m = n_water/n_air = 4/3.",
"expl": "Use the single-surface relation n₁/s + n₂/s′ = (n₂ − n₁)/R, which gives s′ = R.",
"bn": "গোলাকার পাত্রের কেন্দ্রে থাকা মাছ কেন্দ্রেই দেখা যায়, তবে 4/3 গুণ বড়।"
},
{
"id": "OP110",
"topic": "op",
"diff": 1,
"q": "A simple glass lens shows chromatic aberration. Compared with red light, blue light from a distant object is focused",
"opts": [
"at the same point",
"nowhere, because blue light is not refracted",
"closer to the lens",
"farther from the lens",
"at a point that depends on the object distance only"
],
"ans": 2,
"solve": "Glass has a larger index for blue light, so 1/f = (n − 1)(1/R₁ − 1/R₂) is larger and f is shorter.",
"expl": "Normal dispersion means n decreases with wavelength.",
"bn": "কাচে নীল আলোর প্রতিসরাঙ্ক বেশি, তাই নীল আলো লেন্সের কাছে ফোকাস হয়।"
},
{
"id": "OP111",
"topic": "op",
"diff": 3,
"q": "A Michelson interferometer is lit by the sodium doublet (589.0 nm and 589.6 nm). As one mirror is moved, the fringe visibility goes to zero periodically. The mirror displacement between successive visibility minima is about",
"opts": [
"0.058 mm",
"0.15 mm",
"0.29 mm",
"0.58 mm",
"1.2 mm"
],
"ans": 2,
"solve": "The two fringe systems go from in step to in step when the path difference changes by λ²/Δλ. The mirror moves half of this: λ²/(2Δλ) = (589.3 nm)²/(1.2 nm) ≈ 2.9 × 10⁵ nm ≈ 0.29 mm.",
"expl": "Path difference is twice the mirror displacement.",
"bn": "সোডিয়াম যুগ্ম রেখায় মাইকেলসন দর্পণের প্রতি λ²/(2Δλ) ≈ 0.29 mm সরণে দৃশ্যমানতা শূন্য হয়।"
},
{
"id": "OP112",
"topic": "op",
"diff": 3,
"q": "In Lloyd's mirror, light from a slit interferes with its own reflection from a flat glass plate at grazing incidence. The fringe at the edge of the mirror, where the two paths are equal, is",
"opts": [
"dark, because reflection adds a phase shift of π",
"bright, because the path difference is zero",
"half as bright as the other bright fringes",
"missing, because the mirror blocks it",
"colored, because of dispersion"
],
"ans": 0,
"solve": "Equal geometric paths would give a bright fringe, but reflection from the denser glass adds π, so the zero-path fringe is dark.",
"expl": "Lloyd's mirror gave direct evidence for the π phase change on reflection.",
"bn": "লয়েডের দর্পণে প্রতিফলনে π দশা পরিবর্তনের কারণে সমান পথের পট্টি অন্ধকার।"
},
{
"id": "OP113",
"topic": "op",
"diff": 2,
"q": "A telescope has an objective 100 mm in diameter and an angular magnification of 50. The diameter of its exit pupil (the beam leaving the eyepiece) is",
"opts": [
"2 mm",
"4 mm",
"5 mm",
"20 mm",
"50 mm"
],
"ans": 0,
"solve": "Exit pupil = D/M = 100/50 = 2 mm.",
"expl": "If the exit pupil exceeds the eye's pupil, some light is wasted. Low powers suit dark-adapted eyes.",
"bn": "টেলিস্কোপের নির্গম পিউপিলের ব্যাস D/M = 100/50 = 2 mm।"
},
{
"id": "OP114",
"topic": "op",
"diff": 2,
"q": "A rectangular aperture is 0.1 mm wide in the x direction and 1 mm tall in the y direction. Its Fraunhofer diffraction pattern is",
"opts": [
"spread more along y than along x",
"circular",
"spread more along x than along y",
"the same in both directions",
"a single point"
],
"ans": 2,
"solve": "The angular width of the pattern in each direction is about λ/(aperture size). The narrow x size gives the wider spread along x.",
"expl": "Diffraction spreads light most in the direction where the aperture is smallest.",
"bn": "আয়তাকার ছিদ্রে অপবর্তন সেই দিকে বেশি ছড়ায় যেদিকে ছিদ্র সরু।"
},
{
"id": "OP115",
"topic": "op",
"diff": 3,
"q": "Babinet's principle states that two complementary screens (for example, a slit and a thin wire of the same width) produce Fraunhofer diffraction patterns that are",
"opts": [
"identical only if the screens are transparent",
"identical everywhere except at the geometric image of the source",
"identical including the central spot",
"unrelated",
"exactly opposite, bright where the other is dark"
],
"ans": 1,
"solve": "The fields from complementary screens add to the unobstructed field, which is zero outside the geometric image in Fraunhofer conditions. So the two fields are equal and opposite there, and the intensities are equal.",
"expl": "This lets a thin hair be measured with a laser, just like a slit.",
"bn": "ব্যাবিনেটের নীতি অনুযায়ী পরিপূরক পর্দাগুলো কেন্দ্র ছাড়া একই অপবর্তন নকশা দেয়।"
},
{
"id": "OP116",
"topic": "op",
"diff": 3,
"q": "In a transparent glass with normal dispersion (refractive index decreasing as wavelength increases), the group velocity of a light pulse compared with its phase velocity is",
"opts": [
"larger than c",
"equal",
"zero",
"smaller",
"larger"
],
"ans": 3,
"solve": "v_g = c/(n − λ dn/dλ). With dn/dλ &lt; 0, the denominator exceeds n, so v_g &lt; c/n = v_p.",
"expl": "The group index n − λ dn/dλ is what sets pulse delays in fibers.",
"bn": "স্বাভাবিক বিচ্ছুরণে কাচে গ্রুপ বেগ দশা বেগের চেয়ে কম।"
},
{
"id": "OP117",
"topic": "op",
"diff": 1,
"q": "A transverse wave on a string is y = 0.02 sin(4x + 8t), with x and y in meters and t in seconds. The wave travels",
"opts": [
"at 2 m/s in the −x direction",
"at 0.5 m/s in the −x direction",
"at 32 m/s in the +x direction",
"at 8 m/s in the −x direction",
"at 2 m/s in the +x direction"
],
"ans": 0,
"solve": "The form f(x + vt) moves toward −x. v = ω/k = 8/4 = 2 m/s.",
"expl": "kx − ωt moves toward +x, kx + ωt toward −x.",
"bn": "y = 0.02 sin(4x + 8t) তরঙ্গ −x দিকে ω/k = 2 m/s বেগে চলে।"
},
{
"id": "OP118",
"topic": "op",
"diff": 1,
"q": "A pipe 0.50 m long is open at both ends. With the speed of sound 340 m/s, its fundamental frequency is",
"opts": [
"85 Hz",
"113 Hz",
"170 Hz",
"340 Hz",
"680 Hz"
],
"ans": 3,
"solve": "An open-open pipe has f₁ = v/(2L) = 340/1.0 = 340 Hz.",
"expl": "A pipe closed at one end would give v/(4L) = 170 Hz.",
"bn": "দুই প্রান্ত খোলা 0.5 m নলের মৌলিক কম্পাঙ্ক v/(2L) = 340 Hz।"
},
{
"id": "OP119",
"topic": "op",
"diff": 3,
"q": "A 500 Hz sound source and a listener are in still air (sound speed 340 m/s). In case 1 the source moves away from the listener at 34 m/s. In case 2 the listener moves away from the source at 34 m/s. Which is true?",
"opts": [
"The listener hears a lower frequency in case 2 (450 Hz) than in case 1 (about 455 Hz)",
"The two frequencies are equal, since only relative motion matters",
"The listener hears a lower frequency in case 1",
"Both cases give 550 Hz",
"Both cases give 500 Hz"
],
"ans": 0,
"solve": "Case 1: f = 500 × 340/(340 + 34) ≈ 455 Hz. Case 2: f = 500 × (340 − 34)/340 = 450 Hz.",
"expl": "For sound the medium defines a preferred frame, so the classical Doppler effect is not symmetric. For light it is.",
"bn": "শব্দের ডপলার প্রভাব প্রতিসম নয়: শ্রোতা সরে গেলে 450 Hz এবং উৎস সরে গেলে প্রায় 455 Hz শোনা যায়।"
},
{
"id": "OP120",
"topic": "op",
"diff": 3,
"q": "Two coherent point sources radiate in phase and are 2λ apart. On a large circle around them in a plane containing both sources, the number of directions of maximum intensity is",
"opts": [
"4",
"5",
"8",
"9",
"10"
],
"ans": 2,
"solve": "Maxima need d cos θ = mλ with d = 2λ, so cos θ = m/2 for m = −2 to 2. m = 0, ±1 each give two directions (6), and m = ±2 give θ = 0 and π (2). Total 8.",
"expl": "The end-fire directions (θ = 0, π) count once each.",
"bn": "2λ দূরত্বের দুটি উৎসের চারপাশের বৃত্তে মোট 8 টি সর্বোচ্চ তীব্রতার দিক।"
},
{
"id": "OP121",
"topic": "op",
"diff": 2,
"q": "Two identical guitar strings both sound 400 Hz. The tension in one of them is raised by 1%. When both are plucked together, the beat frequency is about",
"opts": [
"0.25 Hz",
"0.5 Hz",
"1 Hz",
"1.5 Hz",
"2 Hz"
],
"ans": 4,
"solve": "f = (1/2L)√(T/μ) ∝ √T. A 1% rise in T raises f by about 0.5%, which is 0.005 × 400 = 2 Hz. The beat frequency is the difference, 2 Hz.",
"expl": "For small changes, Δf/f = (1/2)ΔT/T.",
"bn": "টান 1% বাড়ালে কম্পাঙ্ক প্রায় 0.5% বাড়ে, তাই বিট কম্পাঙ্ক প্রায় 2 Hz।"
},
{
"id": "OP122",
"topic": "op",
"diff": 2,
"q": "A long glass rod (n = 1.5) has one end ground into a convex hemisphere of radius 2 cm. A small object in air is on the axis 8 cm from that end. The image forms inside the glass at a distance from the curved surface of",
"opts": [
"6 cm",
"8 cm",
"12 cm",
"16 cm",
"24 cm"
],
"ans": 2,
"solve": "For refraction at one spherical surface, n₁/s + n₂/s′ = (n₂ − n₁)/R. So 1/8 + 1.5/s′ = 0.5/2 = 0.25. Then 1.5/s′ = 0.125 and s′ = 12 cm, a real image inside the rod.",
"expl": "A single curved surface obeys n₁/s + n₂/s′ = (n₂ − n₁)/R, with R positive when the center of curvature is on the outgoing side.",
"bn": "গোলীয় পৃষ্ঠে প্রতিসরণের সূত্র থেকে প্রতিবিম্ব কাচের ভেতরে 12 cm দূরে গঠিত হয়।"
},
{
"id": "OP123",
"topic": "op",
"diff": 1,
"q": "Each of two identical loudspeakers, driven with uncorrelated (incoherent) noise, gives a sound level of 60 dB at a certain point. With both on, the sound level there is about",
"opts": [
"60 dB",
"63 dB",
"66 dB",
"90 dB",
"120 dB"
],
"ans": 1,
"solve": "Incoherent sources add intensities, so the intensity doubles. The level rises by 10 log₁₀ 2 ≈ 3 dB, giving 63 dB.",
"expl": "Doubling the intensity adds 3 dB. Decibels do not simply add.",
"bn": "দুটি অসংগত সমান উৎসে তীব্রতা দ্বিগুণ হয়, তাই শব্দমাত্রা 3 dB বেড়ে 63 dB হয়।"
},
{
"id": "OP124",
"topic": "op",
"diff": 2,
"q": "A stationary source emits sound of 500 Hz. A listener moves directly toward it at 34 m/s. The speed of sound is 340 m/s. The listener hears about",
"opts": [
"450 Hz",
"500 Hz",
"545 Hz",
"550 Hz",
"556 Hz"
],
"ans": 3,
"solve": "For a moving observer, f′ = f(v + v_o)/v = 500 × 374/340 = 550 Hz. A source moving at the same speed toward a still listener would give 500 × 340/306 ≈ 556 Hz.",
"expl": "The Doppler shift for sound is not symmetric between source motion and observer motion, because the air defines a rest frame.",
"bn": "স্থির উৎসের দিকে 34 m/s বেগে চলা শ্রোতা 500 × 374/340 = 550 Hz শোনে।"
},
{
"id": "OP125",
"topic": "op",
"diff": 3,
"q": "An organ pipe is filled with helium instead of air at the same temperature. For helium γ = 5/3 and molar mass 4 g/mol. For air γ = 7/5 and molar mass 29 g/mol. The resonant frequencies of the pipe are multiplied by about",
"opts": [
"1.4",
"2.9",
"4.0",
"5.4",
"8.6"
],
"ans": 1,
"solve": "v = √(γRT/M), and the resonant frequencies are proportional to v. The ratio is √((5/3)/4 ÷ (7/5)/29) = √((5/3)(29)/((7/5)(4))) = √(8.6) ≈ 2.9.",
"expl": "Sound speed goes as √(γ/M) at fixed temperature. The answer 8.6 forgets the square root.",
"bn": "হিলিয়ামে শব্দের বেগ √(γ/M) অনুপাতে প্রায় 2.9 গুণ, তাই অনুনাদী কম্পাঙ্কও 2.9 গুণ।"
},
{
"id": "OP126",
"topic": "op",
"diff": 2,
"q": "A concave mirror has focal length f in air. The mirror is then submerged in water (n = 1.33). Its focal length becomes",
"opts": [
"f, unchanged",
"f/1.33",
"1.33f",
"0.33f",
"f/(1.33 − 1)"
],
"ans": 0,
"solve": "The law of reflection does not involve the refractive index, so the focal length of a mirror is R/2 in any medium. A lens would change, because its focal length depends on the index contrast.",
"expl": "Mirror focal lengths are purely geometric.",
"bn": "প্রতিফলনের সূত্রে প্রতিসরাঙ্ক নেই, তাই পানিতে দর্পণের ফোকাস দূরত্ব অপরিবর্তিত থাকে।"
},
{
"id": "OP127",
"topic": "op",
"diff": 3,
"q": "Sunlight is used directly, without a pinhole, in a double-slit experiment. The Sun subtends about 0.01 rad, and take λ = 500 nm. Clear fringes appear only if the slit separation is less than about",
"opts": [
"50 μm",
"0.5 mm",
"5 mm",
"5 cm",
"50 cm"
],
"ans": 0,
"solve": "An extended source of angular size θ_s gives a transverse coherence width of about λ/θ_s = (5 × 10⁻⁷ m)/(0.01) = 5 × 10⁻⁵ m = 50 μm. For wider slit separations, the fringe patterns from different parts of the Sun wash each other out.",
"expl": "Spatial coherence width ≈ λ/(angular size of the source). This is the idea behind stellar interferometers.",
"bn": "সূর্যের আলোর স্থানিক সংগতি প্রস্থ প্রায় λ/θ = 50 μm, তাই চিড়ের দূরত্ব এর চেয়ে কম হতে হবে।"
},
{
"id": "OP128",
"topic": "op",
"diff": 1,
"q": "An object is 20 cm in front of a diverging lens of focal length −20 cm. The image is",
"opts": [
"real, inverted, same size, 40 cm beyond the lens",
"at infinity",
"virtual, upright, twice the size, 20 cm on the object side",
"real, upright, half size, 10 cm beyond the lens",
"virtual, upright, half size, 10 cm from the lens on the object side"
],
"ans": 4,
"solve": "1/v = 1/f − 1/u with u = 20 cm and f = −20 cm gives 1/v = −1/20 − 1/20 = −1/10, so v = −10 cm, a virtual image on the object side. m = −v/u = +1/2, upright and half size.",
"expl": "A diverging lens always forms a virtual, upright, reduced image of a real object.",
"bn": "অপসারী লেন্স বাস্তব বস্তুর অসদ, সোজা ও ছোট প্রতিবিম্ব গঠন করে, এখানে 10 cm দূরে অর্ধেক আকারে।"
},
{
"id": "OP129",
"topic": "op",
"diff": 3,
"q": "A string of fixed length runs over a pulley to a hanging mass M and is driven at a fixed frequency. It shows a standing wave with 4 loops. To get a standing wave with 2 loops at the same frequency, the hanging mass must be",
"opts": [
"M/4",
"4M",
"2M",
"16M",
"M/2"
],
"ans": 1,
"solve": "With n loops, λ = 2L/n, so v = fλ ∝ 1/n. The wave speed is √(T/μ), so T ∝ v² ∝ 1/n². Going from 4 loops to 2 doubles v, so the tension and the mass must be 4 times larger.",
"expl": "At fixed frequency, fewer loops means longer waves, faster waves and more tension.",
"bn": "নির্দিষ্ট কম্পাঙ্কে লুপ 4 থেকে 2 করতে তরঙ্গবেগ দ্বিগুণ লাগে, তাই ভর 4M করতে হয়।"
},
{
"id": "OP130",
"topic": "op",
"diff": 3,
"q": "Unpolarized light of intensity I₀ passes through two crossed polarizers. A third ideal polarizer between them rotates at constant angular speed ω. The transmitted intensity",
"opts": [
"is always zero, since the outer polarizers are crossed",
"varies between 0 and I₀/2 at angular frequency 2ω",
"varies between 0 and I₀/8 at angular frequency 4ω",
"is constant at I₀/8",
"varies between 0 and I₀/8 at angular frequency 2ω"
],
"ans": 2,
"solve": "After the first polarizer the intensity is I₀/2. With the middle one at θ = ωt, the output is (I₀/2)cos²θ sin²θ = (I₀/8)sin²2θ = (I₀/16)(1 − cos 4θ). It swings from 0 to I₀/8 at angular frequency 4ω.",
"expl": "Use Malus's law twice and a double-angle identity.",
"bn": "ঘূর্ণায়মান মধ্য পোলারাইজারে নির্গত তীব্রতা 0 থেকে I₀/8 এর মধ্যে 4ω কম্পাঙ্কে বদলায়।"
},
{
"id": "SR01",
"topic": "sr",
"diff": 1,
"q": "One of the two postulates of special relativity is that",
"opts": [
"the ether exists",
"mass is conserved",
"nothing can move",
"the speed of light in vacuum is the same in all inertial frames",
"time is absolute"
],
"ans": 3,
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
"All three",
"Only the two perpendicular dimensions",
"None",
"It depends on the cube's mass",
"Only the dimension along the motion"
],
"ans": 4,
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
"0.5c",
"c",
"0.8c",
"0.75c",
"1.0c and then slows"
],
"ans": 2,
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
"c/0.9",
"c",
"0.1c",
"1.9c",
"0.9c"
],
"ans": 1,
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
"√E/c",
"E/c²",
"0",
"E/c",
"Ec"
],
"ans": 3,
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
"0.707c",
"0.5c",
"0.95c",
"c",
"0.866c"
],
"ans": 4,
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
"also simultaneous",
"causally connected",
"at the same place",
"impossible",
"generally not simultaneous"
],
"ans": 4,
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
"They must happen at the same time in every frame",
"There is a frame where they are simultaneous",
"Their order is the same in all frames",
"There is a frame where they happen at the same place",
"One can cause the other"
],
"ans": 1,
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
"x′ = γ(x + vt)",
"x′ = (x − vt)/γ",
"x′ = x/γ",
"x′ = γ(x − vt)",
"x′ = x − vt"
],
"ans": 3,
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
"t′ = t − vx",
"t′ = γ(t + vx)",
"t′ = t",
"t′ = γt",
"t′ = γ(t − vx/c²)"
],
"ans": 4,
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
"1.25f",
"0.8f",
"f/4",
"f/2"
],
"ans": 4,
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
"0.8f",
"1.6f",
"f/2",
"1.25f",
"2f"
],
"ans": 4,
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
"younger than the twin who stayed home",
"older than the twin who stayed home",
"the same age",
"no longer alive in any case",
"older or younger depending on direction"
],
"ans": 0,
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
"2E/c²",
"4E/c²",
"√2 E/c²",
"E/c²",
"0"
],
"ans": 0,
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
"3.33m",
"1.6m",
"2m",
"2.5m",
"m"
],
"ans": 3,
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
"γm²c²",
"0",
"p²",
"m²c²",
"E²"
],
"ans": 3,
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
"depends on the clock's mass",
"equals the coordinate time in every frame",
"is the shortest time measured by any inertial observer",
"is the longest possible time measured by any inertial observer",
"is zero"
],
"ans": 2,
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
"0.866c",
"2c"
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
"0.75c",
"0.6c",
"0.88c",
"1.2c",
"c"
],
"ans": 2,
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
"me",
"h/c",
"E/c²",
"0",
"infinite"
],
"ans": 3,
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
"at 45°",
"a parabola",
"a circle",
"vertical"
],
"ans": 1,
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
"Length of a moving rod",
"Total energy of a particle",
"Rest mass of a particle",
"Time between two events at different places",
"Momentum of a particle"
],
"ans": 2,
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
"4",
"√10",
"2",
"9"
],
"ans": 1,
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
"√2 Mc²",
"2Mc²",
"Mc²/2",
"Mc²",
"Mc²/4"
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
"0.866c",
"c",
"0.707c",
"0.99c",
"0.5c"
],
"ans": 0,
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
"its length in its own rest frame, the longest measured length",
"zero",
"frame dependent but always less than 1 m",
"always shorter than measured lengths",
"its length in a frame where it moves at c"
],
"ans": 0,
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
"1 + v/c",
"1 + 2v²/c²",
"v/c",
"1 + v²/(2c²)"
],
"ans": 4,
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
"the muons being massless",
"air resistance",
"time dilation of the muons' decay",
"gravitational redshift"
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
"f(1 + β)",
"f/γ",
"γf",
"f(1 − β)",
"f"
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
"Four-momentum",
"Total momentum",
"Electric charge",
"Sum of the rest masses of the particles",
"Total energy"
],
"ans": 3,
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
"0.8c",
"0.93c",
"1.3c",
"0.89c",
"c"
],
"ans": 1,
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
"the pole being massless",
"gravitational effects",
"the pole breaking",
"the relativity of simultaneity",
"time dilation only"
],
"ans": 3,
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
"γv",
"v",
"c",
"γc",
"0"
],
"ans": 2,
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
"u/γ",
"u(1 − v²/c²)",
"u",
"γu",
"u − v"
],
"ans": 0,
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
"Millikan oil drop",
"Stern-Gerlach",
"Michelson-Morley",
"Rutherford scattering",
"Davisson-Germer"
],
"ans": 2,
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
"(M² + m₁²)c²/(2M)",
"(M − m₁)c²",
"m₁c²",
"Mc²/2",
"(M² − m₁²)c²/(2M)"
],
"ans": 4,
"solve": "Equal momenta p. M c² = E₁ + pc, E₁² = (pc)² + m₁²c⁴. Solve: pc = (M² − m₁²)c²/(2M).",
"expl": "Check: m₁ = 0 gives Mc²/2, as for two photons.",
"bn": "স্থির কণা m₁ ভরের কণা ও একটি ভরহীন কণায় ক্ষয় হলে ভরহীন কণার শক্তি (M² − m₁²)c²/(2M)।"
},
{
"id": "SR53",
"topic": "sr",
"diff": 2,
"q": "Two rockets leave Earth in opposite directions, one at 0.8c and the other at 0.6c (both measured from Earth). The speed of one rocket measured by the other is about",
"opts": [
"0.20c",
"0.38c",
"0.85c",
"0.95c",
"1.40c"
],
"ans": 3,
"solve": "u = (0.8 + 0.6)c/(1 + 0.8 × 0.6) = 1.4c/1.48 ≈ 0.95c.",
"expl": "Relativistic addition never exceeds c. 1.40c is the Galilean answer.",
"bn": "বিপরীত দিকে 0.8c ও 0.6c বেগের রকেটের আপেক্ষিক বেগ 1.4c/1.48 ≈ 0.95c।"
},
{
"id": "SR54",
"topic": "sr",
"diff": 2,
"q": "Rocket A moves at 0.8c and rocket B at 0.6c, both in the same direction relative to Earth. The speed of A measured in B's rest frame is about",
"opts": [
"0.38c",
"0.48c",
"0.60c",
"0.80c",
"0.95c"
],
"ans": 0,
"solve": "u′ = (u − v)/(1 − uv/c²) = (0.8 − 0.6)c/(1 − 0.48) = 0.2c/0.52 ≈ 0.38c.",
"expl": "The Galilean answer 0.2c is too small, because B's clocks run slow and its rulers are short.",
"bn": "একই দিকে 0.8c ও 0.6c বেগের রকেটের আপেক্ষিক বেগ 0.2c/0.52 ≈ 0.38c।"
},
{
"id": "SR55",
"topic": "sr",
"diff": 3,
"q": "Frame S′ moves at 0.8c relative to S, and frame S″ moves at 0.8c relative to S′ in the same direction. The Lorentz factor of S″ relative to S is",
"opts": [
"25/9",
"10/3",
"41/9",
"5",
"50/9"
],
"ans": 2,
"solve": "For collinear boosts γ = γ₁γ₂(1 + β₁β₂) = (5/3)(5/3)(1 + 0.64) = (25/9)(1.64) = 41/9 ≈ 4.56. Check: β = 1.6/1.64 = 40/41, and 1/√(1 − (40/41)²) = 41/9.",
"expl": "Rapidities add for collinear boosts. Lorentz factors do not simply multiply.",
"bn": "দুটি সমরৈখিক বুস্টের মিলিত লরেন্টজ গুণক γ₁γ₂(1 + β₁β₂) = 41/9।"
},
{
"id": "SR56",
"topic": "sr",
"diff": 2,
"q": "In frame S an event occurs at x = 1 light-year, t = 0. Frame S′ moves at 0.6c along +x, and the origins coincide at t = t′ = 0. The time of the event in S′ is",
"opts": [
"−1.25 yr",
"−0.75 yr",
"−0.6 yr",
"0",
"+0.75 yr"
],
"ans": 1,
"solve": "t′ = γ(t − vx/c²) = 1.25 × (0 − 0.6 × 1 yr) = −0.75 yr.",
"expl": "Events simultaneous in S but ahead along the motion happen earlier in S′.",
"bn": "লরেন্টজ রূপান্তরে t′ = γ(t − vx/c²) = −0.75 বছর।"
},
{
"id": "SR57",
"topic": "sr",
"diff": 3,
"q": "A train of proper length 300 m moves at 0.6c. Lamps at its front and rear flash at the same time in the train frame. In the ground frame, the time between the two flashes is",
"opts": [
"0.36 μs",
"0.45 μs",
"0.48 μs",
"0.60 μs",
"0.75 μs"
],
"ans": 4,
"solve": "Δt = γ(Δt′ + vΔx′/c²) = 1.25 × 0.6 × 300 m/(3 × 10⁸ m/s) = 7.5 × 10⁻⁷ s. The rear lamp flashes first.",
"expl": "Use the proper length in the train frame with the factor γ. 0.60 μs forgets γ.",
"bn": "ট্রেনের কাঠামোতে একসাথে ঘটা দুটি ঝলক ভূমি কাঠামোতে γvL₀/c² = 0.75 μs ব্যবধানে ঘটে।"
},
{
"id": "SR58",
"topic": "sr",
"diff": 3,
"q": "In its rest frame a rod makes a 45° angle with the x-axis. In a frame where the rod moves along x at 0.8c, the angle the rod makes with the x-axis is",
"opts": [
"tan⁻¹(3/5), about 31°",
"45°",
"tan⁻¹(25/9), about 70°",
"tan⁻¹(5/3), about 59°",
"90°"
],
"ans": 3,
"solve": "Only the x-extent shrinks by γ = 5/3. tan θ′ = Δy/(Δx/γ) = γ tan 45° = 5/3, so θ′ ≈ 59°.",
"expl": "The rod becomes shorter and turns toward the perpendicular direction.",
"bn": "গতির দিকে দৈর্ঘ্য সংকোচনের ফলে দণ্ডের কোণ tan θ′ = γ tan θ = 5/3, প্রায় 59°।"
},
{
"id": "SR59",
"topic": "sr",
"diff": 2,
"q": "A galaxy recedes from us at 0.8c. Light it emits at wavelength λ₀ is observed at wavelength",
"opts": [
"1.25λ₀",
"1.67λ₀",
"2λ₀",
"3λ₀",
"9λ₀"
],
"ans": 3,
"solve": "λ/λ₀ = √[(1 + β)/(1 − β)] = √(1.8/0.2) = √9 = 3. The redshift is z = 2.",
"expl": "9 forgets the square root. 1.67 = γ is only time dilation.",
"bn": "0.8c বেগে সরে যাওয়া উৎসের আলোর তরঙ্গদৈর্ঘ্য √(1.8/0.2) = 3 গুণ হয়।"
},
{
"id": "SR60",
"topic": "sr",
"diff": 3,
"q": "A driver claims the red light (600 nm) looked green (500 nm) because of the Doppler effect. How fast would the car have to approach the light?",
"opts": [
"0.09c",
"0.17c",
"0.18c",
"0.20c",
"0.44c"
],
"ans": 2,
"solve": "λ₀/λ = √[(1 + β)/(1 − β)] = 1.2. Then (1 + β)/(1 − β) = 1.44, so β = 0.44/2.44 ≈ 0.18.",
"expl": "The classical moving-source formula gives 0.17c and the moving-observer formula gives 0.20c. Relativity gives a value in between.",
"bn": "600 nm আলো 500 nm দেখতে গাড়িকে প্রায় 0.18c বেগে এগোতে হবে।"
},
{
"id": "SR61",
"topic": "sr",
"diff": 2,
"q": "A particle of mass m has kinetic energy equal to its rest energy. Its momentum is",
"opts": [
"√2 mc",
"2mc",
"√3 mc",
"mc",
"3mc"
],
"ans": 2,
"solve": "E = 2mc². (pc)² = E² − (mc²)² = 3(mc²)², so p = √3 mc.",
"expl": "Use E² = (pc)² + (mc²)² rather than p = mv with a guessed speed.",
"bn": "গতিশক্তি স্থির শক্তির সমান হলে E = 2mc², তাই p = √3 mc।"
},
{
"id": "SR62",
"topic": "sr",
"diff": 3,
"q": "A neutral pion (mass 135 MeV/c²) moves at 0.6c and decays into two photons, one emitted straight forward and the other straight backward. The energy of the forward photon is",
"opts": [
"33.8 MeV",
"67.5 MeV",
"84.4 MeV",
"108 MeV",
"135 MeV"
],
"ans": 4,
"solve": "In the pion frame each photon has 67.5 MeV. Boosting forward: E = γ(1 + β)(67.5) = 1.25 × 1.6 × 67.5 = 135 MeV. The backward photon gets 1.25 × 0.4 × 67.5 ≈ 33.8 MeV.",
"expl": "Check: the total is 168.75 MeV = γmc², and the momentum difference is 101 MeV/c = γmβc.",
"bn": "0.6c বেগের π⁰ থেকে সামনের দিকের ফোটনের শক্তি γ(1 + β)(67.5) = 135 MeV।"
},
{
"id": "SR63",
"topic": "sr",
"diff": 2,
"q": "A particle of mass m and total energy 7mc² strikes an identical particle at rest. The invariant mass of the two-particle system is",
"opts": [
"2m",
"2.5m",
"2√2m",
"3m",
"4m"
],
"ans": 4,
"solve": "M²c⁴ = (E₁ + mc²)² − (p₁c)² = 2(mc²)² + 2E₁mc² = 2 + 14 = 16 (mc²)². So M = 4m.",
"expl": "Only 4m of the 8m total energy is available for making new particles.",
"bn": "7mc² শক্তির কণা স্থির অভিন্ন কণাকে আঘাত করলে তন্ত্রের অপরিবর্তী ভর √(2 + 14) m = 4m।"
},
{
"id": "SR64",
"topic": "sr",
"diff": 2,
"q": "To produce new heavy particles, colliding two beams head-on, each with energy E ≫ mc², is much better than hitting a fixed target with one beam of energy E because",
"opts": [
"fixed targets give √s = E/2",
"both give the same √s, but colliders have higher rates",
"the rest energy of the target is lost",
"head-on beams give √s = 2E, while a fixed target gives only √(2mc²E)",
"fixed targets give √s = 2E, while head-on beams give √(2mc²E)"
],
"ans": 3,
"solve": "For equal head-on beams the total momentum is zero, so all 2E is available. For a fixed target s = 2(mc²)² + 2mc²E, so √s grows only as √E.",
"expl": "That is why the LHC is a collider rather than a fixed-target machine.",
"bn": "মুখোমুখি রশ্মিতে √s = 2E, আর স্থির লক্ষ্যে মাত্র √(2mc²E), তাই সংঘর্ষক বেশি কার্যকর।"
},
{
"id": "SR65",
"topic": "sr",
"diff": 3,
"q": "A constant force F acts on a particle of mass m that starts at rest, with F along the motion. At the time when Ft = mc, its speed is",
"opts": [
"c",
"c/2",
"0.9c",
"c/√2",
"√3c/2"
],
"ans": 3,
"solve": "dp/dt = F, so p = Ft = mc. p = γmv gives γβ = 1, so β = 1/√2.",
"expl": "The momentum grows linearly forever, but the speed only approaches c.",
"bn": "ধ্রুব বলে p = Ft; Ft = mc হলে γβ = 1, তাই বেগ c/√2।"
},
{
"id": "SR66",
"topic": "sr",
"diff": 3,
"q": "A force of fixed size F acts on a particle moving with Lorentz factor γ. The acceleration when F is parallel to the velocity and when F is perpendicular to it are",
"opts": [
"F/(γm) in both cases",
"F/(γm) and F/(γ³m)",
"F/m in both cases",
"F/(γ²m) and F/m",
"F/(γ³m) and F/(γm)"
],
"ans": 4,
"solve": "Parallel: d(γmv)/dt = γ³m a. Perpendicular: the speed is constant, so γ is constant and F = γm a.",
"expl": "A particle is harder to accelerate along its motion. This is the old idea of longitudinal and transverse mass.",
"bn": "গতির সমান্তরাল বলে ত্বরণ F/(γ³m) এবং লম্ব বলে F/(γm)।"
},
{
"id": "SR67",
"topic": "sr",
"diff": 2,
"q": "A point charge is at rest in frame S, so only an electric field exists there. An observer in a frame S′ moving at constant velocity relative to S measures",
"opts": [
"a magnetic field but no electric field within the light cone",
"only a magnetic field",
"both an electric field and a magnetic field",
"no fields at all",
"only an electric field, the same as in S"
],
"ans": 2,
"solve": "In S′ the charge moves, forming a current. The transformation gives B′ = −γ(v × E)/c² for the perpendicular parts.",
"expl": "Electric and magnetic fields are parts of one electromagnetic field tensor and mix under boosts.",
"bn": "চলমান কাঠামোতে স্থির চার্জ একটি তড়িৎপ্রবাহ, তাই বৈদ্যুতিক ও চৌম্বক দুই ক্ষেত্রই মাপা যায়।"
},
{
"id": "SR68",
"topic": "sr",
"diff": 3,
"q": "Which pair of quantities is the same in every inertial frame?",
"opts": [
"E² + c²B² and E × B",
"E·B and E × B",
"E and B separately",
"E² − c²B² and E·B",
"E + cB and E − cB"
],
"ans": 3,
"solve": "The field tensor has two Lorentz invariants: F_μν F^μν ∝ B² − E²/c² and the dual contraction ∝ E·B.",
"expl": "If E ⊥ B and E = cB in one frame (a light wave), this holds in all frames.",
"bn": "লরেন্টজ রূপান্তরে E² − c²B² ও E·B অপরিবর্তিত থাকে।"
},
{
"id": "SR69",
"topic": "sr",
"diff": 3,
"q": "In frame S, light from a star arrives perpendicular to the x-axis. An observer moving along x at 0.5c sees the light arriving tilted toward the direction of motion by an angle of about",
"opts": [
"26.6°",
"30°",
"37°",
"45°",
"60°"
],
"ans": 1,
"solve": "In the moving frame the light has u′_x = −v and total speed c, so sin α = β = 0.5 and α = 30°.",
"expl": "The classical (Bradley) result tan α = β gives 26.6°. Relativity gives sin α = β.",
"bn": "0.5c বেগের পর্যবেক্ষক লম্ব আলোকে গতির দিকে sin α = β অর্থাৎ 30° হেলানো দেখে।"
},
{
"id": "SR70",
"topic": "sr",
"diff": 2,
"q": "Muons with mean proper lifetime 2.2 μs move with Lorentz factor γ = 10. The mean distance they travel before decaying is about",
"opts": [
"0.66 km",
"6.6 km",
"22 km",
"66 km",
"660 km"
],
"ans": 1,
"solve": "Mean decay length = γβcτ = √99 × 3 × 10⁸ × 2.2 × 10⁻⁶ m ≈ 9.95 × 660 m ≈ 6.6 km.",
"expl": "Without time dilation they would go only about cτ ≈ 0.66 km.",
"bn": "γ = 10 মিউয়নের গড় ক্ষয় দূরত্ব γβcτ ≈ 6.6 km।"
},
{
"id": "SR71",
"topic": "sr",
"diff": 2,
"q": "An astronaut travels at 0.8c to a star 4 light-years away (Earth frame) and immediately returns at the same speed. The time that passes for the astronaut on the whole trip is",
"opts": [
"3.6 yr",
"6 yr",
"8 yr",
"10 yr",
"16.7 yr"
],
"ans": 1,
"solve": "Earth time = 8 ly/0.8c = 10 yr. Astronaut time = 10 yr/γ = 10 × 0.6 = 6 yr.",
"expl": "The astronaut changes frames at the turnaround, which breaks the symmetry.",
"bn": "0.8c বেগে 4 আলোকবর্ষ যাওয়া-আসায় নভোচারীর সময় 10 × 0.6 = 6 বছর।"
},
{
"id": "SR72",
"topic": "sr",
"diff": 2,
"q": "One kilogram of water is heated by 100 K (specific heat 4200 J/(kg·K)). Its mass increases by about",
"opts": [
"4.7 × 10⁻¹² kg",
"4.7 × 10⁻¹¹ kg",
"4.7 × 10⁻⁹ kg",
"4.7 × 10⁻⁶ kg",
"4.7 × 10⁻³ kg"
],
"ans": 0,
"solve": "ΔE = 4200 × 100 = 4.2 × 10⁵ J. Δm = ΔE/c² = 4.2 × 10⁵/9 × 10¹⁶ ≈ 4.7 × 10⁻¹² kg.",
"expl": "Any energy stored in a system adds to its mass, though in daily life the change is unmeasurable.",
"bn": "1 kg পানিতে 4.2 × 10⁵ J শক্তি যোগ হলে ভর ΔE/c² ≈ 4.7 × 10⁻¹² kg বাড়ে।"
},
{
"id": "SR73",
"topic": "sr",
"diff": 2,
"q": "The Sun radiates 3.8 × 10²⁶ W. Its mass decreases because of this radiation at a rate of about",
"opts": [
"4 × 10³ kg/s",
"4 × 10⁵ kg/s",
"4 × 10⁷ kg/s",
"1 × 10⁹ kg/s",
"4 × 10⁹ kg/s"
],
"ans": 4,
"solve": "dm/dt = L/c² = 3.8 × 10²⁶/9 × 10¹⁶ ≈ 4.2 × 10⁹ kg/s.",
"expl": "That is over 4 million tonnes per second, still tiny compared with the Sun's mass.",
"bn": "সূর্য বিকিরণের কারণে প্রতি সেকেন্ডে L/c² ≈ 4 × 10⁹ kg ভর হারায়।"
},
{
"id": "SR74",
"topic": "sr",
"diff": 3,
"q": "An electron has total energy 5 GeV (m_e c² ≈ 0.511 MeV). The quantity 1 − v/c is about",
"opts": [
"5 × 10⁻¹³",
"5 × 10⁻⁹",
"5 × 10⁻⁵",
"1 × 10⁻⁴",
"0.01"
],
"ans": 1,
"solve": "γ = 5000/0.511 ≈ 9.8 × 10³. For γ ≫ 1, 1 − β ≈ 1/(2γ²) ≈ 1/(1.9 × 10⁸) ≈ 5 × 10⁻⁹.",
"expl": "Use 1 − β² = 1/γ² and 1 + β ≈ 2.",
"bn": "5 GeV ইলেকট্রনের জন্য 1 − v/c ≈ 1/(2γ²) ≈ 5 × 10⁻⁹।"
},
{
"id": "SR75",
"topic": "sr",
"diff": 2,
"q": "On a spacetime diagram of frame S (ct vertical, x horizontal), the ct′ and x′ axes of a frame moving at speed v along +x are drawn. Which is true?",
"opts": [
"Only the ct′ axis tilts, while the x′ axis stays on the x axis",
"The axes stay perpendicular but rotate by tan⁻¹(v/c)",
"The x′ axis tilts down and the ct′ axis tilts away from the light line",
"Both axes tilt toward the light line x = ct, each making angle tan⁻¹(v/c) with the corresponding S axis",
"The axes are the same as for S"
],
"ans": 3,
"solve": "The ct′ axis (x′ = 0) is the line x = vt, slope v/c from the ct axis. The x′ axis (t′ = 0) is ct = (v/c)x, tilted up by the same angle.",
"expl": "The axes squeeze symmetrically toward the 45° light line, which stays the same for all frames.",
"bn": "মিনকোভস্কি চিত্রে চলমান কাঠামোর দুই অক্ষই আলোক রেখার দিকে tan⁻¹(v/c) কোণে হেলে যায়।"
},
{
"id": "SR76",
"topic": "sr",
"diff": 3,
"q": "Two clocks at the front and rear of a spaceship of proper length L₀ are synchronized in the ship's frame. The ship moves at speed v relative to frame S. Observers in S find that",
"opts": [
"the rear clock reads ahead of the front clock by L₀v/c²",
"the front clock is ahead by L₀v/(γc²)",
"the clocks agree",
"the rear clock is ahead by γL₀v/c²",
"the front clock reads ahead of the rear clock by L₀v/c²"
],
"ans": 0,
"solve": "From t′ = γ(t − vx/c²), at fixed t in S the clock at larger x shows a smaller t′. The difference is L₀v/c² (the γ factors cancel using the contracted length L₀/γ).",
"expl": "Rule: leading clocks lag. This relativity of simultaneity resolves many paradoxes.",
"bn": "চলমান মহাকাশযানের পেছনের ঘড়ি সামনের ঘড়ির চেয়ে L₀v/c² এগিয়ে দেখা যায়।"
},
{
"id": "SR77",
"topic": "sr",
"diff": 1,
"q": "A proton (rest energy 938 MeV) moves at 0.8c. Its kinetic energy is about",
"opts": [
"300 MeV",
"469 MeV",
"625 MeV",
"938 MeV",
"1560 MeV"
],
"ans": 2,
"solve": "γ = 5/3. K = (γ − 1)mc² = (2/3)(938) ≈ 625 MeV.",
"expl": "The classical ½mv² = 0.5 × 0.64 × 938 ≈ 300 MeV is too small at this speed.",
"bn": "0.8c বেগের প্রোটনের গতিশক্তি (γ − 1)mc² ≈ 625 MeV।"
},
{
"id": "SR78",
"topic": "sr",
"diff": 3,
"q": "The threshold photon energy for γ + p → p + π⁰ with the proton at rest is about (m_p c² ≈ 938 MeV, m_π c² ≈ 135 MeV)",
"opts": [
"67.5 MeV",
"135 MeV",
"140 MeV",
"145 MeV",
"280 MeV"
],
"ans": 3,
"solve": "s = m_p² + 2m_p E = (m_p + m_π)². So E = m_π(2m_p + m_π)/(2m_p) = 135 × 2011/1876 ≈ 145 MeV.",
"expl": "The photon must supply a little more than m_π c², because some energy goes into motion of the center of mass.",
"bn": "γ + p → p + π⁰ বিক্রিয়ার ন্যূনতম ফোটন শক্তি প্রায় 145 MeV।"
},
{
"id": "SR79",
"topic": "sr",
"diff": 3,
"q": "Light of frequency f hits a flat mirror head-on. The mirror moves away from the source at speed βc. The frequency of the reflected light, measured in the source frame, is",
"opts": [
"f(1 − 2β)",
"f(1 − β)",
"f√[(1 − β)/(1 + β)]",
"f(1 + β)/(1 − β)",
"f(1 − β)/(1 + β)"
],
"ans": 4,
"solve": "In the mirror frame the light has f√[(1 − β)/(1 + β)]. Reflection keeps it, and transforming back gives another factor √[(1 − β)/(1 + β)].",
"expl": "For β ≪ 1 the shift is about 2βf, the basis of radar speed measurement.",
"bn": "সরে যাওয়া দর্পণ থেকে প্রতিফলিত আলোর কম্পাঙ্ক f(1 − β)/(1 + β)।"
},
{
"id": "SR80",
"topic": "sr",
"diff": 1,
"q": "A particle has total energy 13 GeV and momentum 12 GeV/c. Its mass and speed are",
"opts": [
"m = 13 GeV/c² and v = (12/13)c",
"m = 5 GeV/c² and v = (12/13)c",
"m = 5 GeV/c² and v = (5/13)c",
"m = 25 GeV/c² and v = (13/12)c",
"m = 1 GeV/c² and v = (12/13)c"
],
"ans": 1,
"solve": "mc² = √(13² − 12²) = 5 GeV. v/c = pc/E = 12/13.",
"expl": "Use the 5-12-13 triangle. The relation v = pc²/E holds for any particle.",
"bn": "E = 13 GeV ও p = 12 GeV/c হলে ভর 5 GeV/c² এবং বেগ (12/13)c।"
},
{
"id": "SR81",
"topic": "sr",
"diff": 3,
"q": "GPS satellites orbit at about 3.9 km/s. Because of special-relativistic time dilation alone, their clocks lose, per day relative to clocks on the ground, about",
"opts": [
"7 μs",
"22 μs",
"38 μs",
"45 μs",
"70 μs"
],
"ans": 0,
"solve": "Δt/t ≈ β²/2 = (1.3 × 10⁻⁵)²/2 ≈ 8.5 × 10⁻¹¹. Times 86400 s gives about 7 × 10⁻⁶ s per day.",
"expl": "General relativity makes the satellite clocks gain about 45 μs per day, so the net effect is about +38 μs per day.",
"bn": "বিশেষ আপেক্ষিকতার কারণে GPS উপগ্রহের ঘড়ি দিনে প্রায় 7 μs পিছিয়ে যায়।"
},
{
"id": "SR82",
"topic": "sr",
"diff": 2,
"q": "A closed box with perfectly reflecting walls contains electromagnetic radiation of total energy E. Compared with the empty box, the mass of the box",
"opts": [
"is larger by 2E/c²",
"is smaller by E/c²",
"depends on the direction of the photons",
"is larger by E/c²",
"is the same, since photons are massless"
],
"ans": 3,
"solve": "The invariant mass of a system is its total energy in the zero-momentum frame divided by c². Trapped photons with zero net momentum add E/c².",
"expl": "A system of massless particles can have mass. Invariant mass is not additive.",
"bn": "বাক্সে আবদ্ধ বিকিরণের শক্তি E হলে বাক্সের ভর E/c² বাড়ে।"
},
{
"id": "SR83",
"topic": "sr",
"diff": 2,
"q": "A photon has energy E in frame S. An observer moving at 0.6c directly toward the source measures its energy as",
"opts": [
"0.5E",
"0.8E",
"1.25E",
"1.6E",
"2E"
],
"ans": 4,
"solve": "E′ = E√[(1 + β)/(1 − β)] = E√(1.6/0.4) = 2E.",
"expl": "1.25E is only the γ factor. Moving toward the source blueshifts the light.",
"bn": "উৎসের দিকে 0.6c বেগে চলা পর্যবেক্ষক ফোটনের শক্তি 2E মাপে।"
},
{
"id": "SR84",
"topic": "sr",
"diff": 3,
"q": "A beam of charged pions (mean proper lifetime 26 ns) has Lorentz factor γ = 5. The fraction of pions that survive a flight of 38 m in the lab is about",
"opts": [
"0.02",
"0.05",
"0.14",
"0.26",
"0.37"
],
"ans": 4,
"solve": "Decay length = γβcτ = 5 × 0.98 × 3 × 10⁸ × 26 × 10⁻⁹ m ≈ 38 m. Survival = e^(−38/38) ≈ 0.37.",
"expl": "Without time dilation the decay length would be βcτ ≈ 7.6 m and almost none (e^(−5) ≈ 0.007) would survive.",
"bn": "γ = 5 পায়নের ক্ষয় দূরত্ব প্রায় 38 m, তাই 38 m পরে প্রায় e⁻¹ ≈ 0.37 অংশ টিকে থাকে।"
},
{
"id": "SR85",
"topic": "sr",
"diff": 2,
"q": "An electron has kinetic energy 2.0 MeV (m_e c² ≈ 0.511 MeV). Its momentum is about",
"opts": [
"2.0 MeV/c",
"2.46 MeV/c",
"2.51 MeV/c",
"3.0 MeV/c",
"6.0 MeV/c"
],
"ans": 1,
"solve": "E = 2.511 MeV. pc = √(2.511² − 0.511²) = √(6.305 − 0.261) ≈ √6.04 ≈ 2.46 MeV.",
"expl": "For an ultrarelativistic particle pc ≈ E. Here pc is a little less than E.",
"bn": "2.0 MeV গতিশক্তির ইলেকট্রনের ভরবেগ √(E² − m²c⁴)/c ≈ 2.46 MeV/c।"
},
{
"id": "SR86",
"topic": "sr",
"diff": 2,
"q": "A rocket moves directly away from Earth at 0.6c and sends a radio pulse every hour of its own time. On Earth the pulses arrive every",
"opts": [
"0.8 h",
"1.25 h",
"1.6 h",
"2 h",
"2.5 h"
],
"ans": 3,
"solve": "Doppler factor for recession: √[(1 + β)/(1 − β)] = √(1.6/0.4) = 2. Pulses arrive every 2 h.",
"expl": "1.25 h is time dilation alone. The growing distance adds the extra delay.",
"bn": "0.6c বেগে সরে যাওয়া রকেটের প্রতি ঘণ্টার সংকেত পৃথিবীতে প্রতি 2 ঘণ্টায় পৌঁছায়।"
},
{
"id": "LAB01",
"topic": "lab",
"diff": 1,
"q": "The standard error of the mean of N independent measurements, each with standard deviation σ, is",
"opts": [
"σ√N",
"σ",
"σ/N²",
"σ/N",
"σ/√N"
],
"ans": 4,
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
"Statistical error",
"Counting error",
"Random error",
"Systematic error",
"Reading noise"
],
"ans": 3,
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
"accurate and precise",
"neither",
"accurate but not precise",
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
"1/σᵢ²",
"1/σᵢ",
"σᵢ",
"σᵢ²",
"equal weights"
],
"ans": 0,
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
"there are too few data points",
"the model is wrong",
"the errors are underestimated",
"the errors are overestimated"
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
"the largest residual",
"the sum of the residuals",
"the number of data points",
"the slope",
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
"1/y vs x",
"ln y vs x",
"ln y vs ln x",
"y vs x"
],
"ans": 3,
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
"y vs t",
"ln y vs ln t",
"√y vs t",
"y vs ln t",
"ln y vs t"
],
"ans": 4,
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
"magnetic field strength",
"voltage as a function of time",
"current versus frequency only",
"mass",
"resistance versus temperature"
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
"zero and infinite",
"infinite and zero",
"equal to the circuit resistance",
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
"R₁ = R₄",
"R₁/R₂ = R₃/R₄",
"R₁ − R₂ = R₃ − R₄",
"R₁ + R₂ = R₃ + R₄",
"R₁R₂ = R₃R₄"
],
"ans": 1,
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
"measure resistance",
"amplify DC voltages only",
"generate high voltage",
"extract a weak signal at a known reference frequency from large noise",
"store data"
],
"ans": 3,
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
"Thermocouple",
"Photomultiplier tube",
"Ammeter",
"Geiger counter",
"Bolometer"
],
"ans": 1,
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
"m/τ",
"m/(1 − mτ)",
"mτ",
"m + τ",
"m(1 − mτ)"
],
"ans": 1,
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
"thermal expansion",
"a change in resistance",
"the voltage produced at a junction of two different metals (Seebeck effect)"
],
"ans": 4,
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
"2πRC",
"1/(RC)",
"RC",
"√(RC)",
"1/(2πRC)"
],
"ans": 4,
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
"low-pass filter",
"band-stop filter",
"high-pass filter",
"rectifier",
"voltage regulator"
],
"ans": 2,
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
"1 + R_f/R_in",
"−R_f/R_in",
"R_f/R_in",
"R_in R_f",
"−R_in/R_f"
],
"ans": 1,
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
"R Δf",
"√(2eIΔf)",
"√(4kTRΔf)",
"kT/R"
],
"ans": 3,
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
"N²",
"√N",
"N",
"ln N",
"1"
],
"ans": 1,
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
"a voltmeter",
"a Michelson interferometer",
"a mercury thermometer",
"a NaI(Tl) scintillator with a photomultiplier",
"a bolometer at room temperature"
],
"ans": 3,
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
"the radius of curvature of its track",
"the track's brightness",
"the number of bubbles",
"its time of flight only",
"the chamber temperature"
],
"ans": 0,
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
"taking more data",
"rounding the results",
"using more significant figures",
"calibrating against a known standard",
"averaging"
],
"ans": 3,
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
"of systematic error",
"N − 1 is easier to compute",
"measurements are correlated",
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
"inconsistent at more than 3σ",
"consistent only if the error is zero",
"exactly correct",
"wrong by 10%",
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
"√(mL/g)",
"√(Lg)",
"√(L/g)",
"√(g/L)",
"mL/g"
],
"ans": 2,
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
"only negative",
"all clustered near the middle",
"spread as widely as possible over the range",
"all equal",
"chosen randomly in a tiny range"
],
"ans": 2,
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
"1 − μ",
"1/μ",
"e^(−μ)",
"μ",
"0"
],
"ans": 2,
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
"reject random background events",
"increase the dead time",
"measure resistance",
"calibrate the clock"
],
"ans": 1,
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
"power-line pickup or ground loops",
"shot noise",
"thermal noise",
"quantum fluctuations",
"cosmic rays"
],
"ans": 0,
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
"twice as large",
"equal in size and upright",
"half as large and inverted",
"zero",
"equal in size and inverted"
],
"ans": 3,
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
"the mean",
"zero",
"the square root of the mean",
"the square of the mean",
"one"
],
"ans": 0,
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
"±1 V",
"±0.01 V",
"±0.1 V"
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
"use only the first measurement",
"assume the half-life equals the measurement time",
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
"the temperature rise of an absorber (through its resistance)",
"ionization of a gas",
"the Hall voltage",
"the photoelectric current",
"interference fringes"
],
"ans": 0,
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
"4",
"1",
"2√2",
"2",
"√2"
],
"ans": 4,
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
"A thermocouple",
"An oscilloscope without amplifier",
"A Wheatstone bridge",
"A standard analog ammeter",
"An electrometer (or picoammeter)"
],
"ans": 4,
"solve": "Electrometers have extremely high input impedance and low leakage.",
"expl": "Use guarded, well-shielded cables at such low currents.",
"bn": "কয়েক পিকোঅ্যাম্পিয়ার প্রবাহ মাপতে ইলেকট্রোমিটার (পিকোঅ্যামিটার) ব্যবহার করতে হয়।"
},
{
"id": "LAB52",
"topic": "lab",
"diff": 2,
"q": "A quantity is computed as f = x²y, where x has a relative uncertainty of 1% and y has a relative uncertainty of 2% (independent). The relative uncertainty of f is about",
"opts": [
"2.2%",
"2.8%",
"3.0%",
"4.0%",
"5.0%"
],
"ans": 1,
"solve": "(σ_f/f)² = (2 × 1%)² + (2%)² = 4 + 4 = 8 (in %²). σ_f/f = √8 ≈ 2.8%.",
"expl": "Powers multiply relative errors. Independent errors add in quadrature, not linearly (4%).",
"bn": "f = x²y এর আপেক্ষিক অনিশ্চয়তা √[(2 × 1%)² + (2%)²] ≈ 2.8%।"
},
{
"id": "LAB53",
"topic": "lab",
"diff": 1,
"q": "To reduce the standard error of a mean by a factor of 3, the number of independent measurements must be multiplied by",
"opts": [
"1.5",
"2",
"3",
"6",
"9"
],
"ans": 4,
"solve": "The standard error is σ/√N. Dividing it by 3 needs √N to grow by 3, so N grows by 9.",
"expl": "Precision improves only as the square root of the number of measurements.",
"bn": "গড়ের মান ত্রুটি 3 গুণ কমাতে পরিমাপ সংখ্যা 9 গুণ করতে হয়।"
},
{
"id": "LAB54",
"topic": "lab",
"diff": 3,
"q": "Two independent measurements of the same quantity give 10 ± 1 and 12 ± 2. The weighted mean and its uncertainty are",
"opts": [
"mean 11.0, uncertainty 1.1",
"mean 11.0, uncertainty 0.9",
"mean 10.4, uncertainty 0.9",
"mean 10.7, uncertainty 1.5",
"mean 10.4, uncertainty 1.5"
],
"ans": 2,
"solve": "Weights w = 1/σ²: 1 and 1/4. Mean = (10 × 1 + 12 × 0.25)/1.25 = 13/1.25 = 10.4. σ = 1/√(1.25) ≈ 0.89.",
"expl": "The combined uncertainty is smaller than either input. The more precise value dominates.",
"bn": "ভারযুক্ত গড় (10 × 1 + 12 × 1/4)/1.25 = 10.4 এবং অনিশ্চয়তা 1/√1.25 ≈ 0.9।"
},
{
"id": "LAB55",
"topic": "lab",
"diff": 2,
"q": "A straight-line fit to data gives a reduced chi-squared much less than 1 (for example 0.1) with many degrees of freedom. The most likely explanation is that",
"opts": [
"there are too few data points to fit",
"the uncertainties are too small",
"the model is wrong",
"the data contain a systematic offset",
"the quoted measurement uncertainties are too large"
],
"ans": 4,
"solve": "χ²/ν ≈ 1 is expected when the error bars are correct. A value ≪ 1 means the points scatter much less than the error bars suggest.",
"expl": "χ²/ν ≫ 1 signals a bad model or underestimated errors. χ²/ν ≪ 1 signals overestimated (or correlated) errors.",
"bn": "রিডিউসড χ² অনেক কম হলে বোঝা যায় পরিমাপের অনিশ্চয়তা বেশি ধরা হয়েছে।"
},
{
"id": "LAB56",
"topic": "lab",
"diff": 2,
"q": "Counts in a fixed time interval follow a Poisson distribution with mean 2. The probability of observing exactly 2 counts is about",
"opts": [
"0.05",
"0.14",
"0.18",
"0.27",
"0.50"
],
"ans": 3,
"solve": "P(2) = μ² e^(−μ)/2! = 4e^(−2)/2 = 2e^(−2) ≈ 0.27.",
"expl": "P(0) = e^(−2) ≈ 0.14 and P(1) = 2e^(−2) ≈ 0.27 too. For integer μ, P(μ) = P(μ − 1).",
"bn": "গড় 2 এর পয়সন বণ্টনে ঠিক 2 টি গণনার সম্ভাবনা 2e⁻² ≈ 0.27।"
},
{
"id": "LAB57",
"topic": "lab",
"diff": 3,
"q": "A weak source is measured on top of a background. With the source present the count rate is 400 per minute, and the background alone is 100 per minute. For a fixed total counting time, the net rate has the smallest uncertainty if the ratio of time spent with the source to time spent on background is",
"opts": [
"2",
"√2",
"1",
"1/2",
"4"
],
"ans": 0,
"solve": "Var(net) = R_sb/t_s + R_b/t_b. Minimizing at fixed t_s + t_b gives t_s/t_b = √(R_sb/R_b) = √(400/100) = 2.",
"expl": "Spend more time where the rate is higher, in proportion to the square root of the rates.",
"bn": "নির্দিষ্ট মোট সময়ে উৎস ও পটভূমি মাপার সময়ের অনুকূল অনুপাত √(400/100) = 2।"
},
{
"id": "LAB58",
"topic": "lab",
"diff": 3,
"q": "A non-paralyzable counter with dead time 10 μs records 1.0 × 10⁴ counts per second. The true count rate is about",
"opts": [
"9.0 × 10³ s⁻¹",
"1.0 × 10⁴ s⁻¹",
"1.1 × 10⁴ s⁻¹",
"1.5 × 10⁴ s⁻¹",
"2.0 × 10⁴ s⁻¹"
],
"ans": 2,
"solve": "n = m/(1 − mτ) = 10⁴/(1 − 10⁴ × 10⁻⁵) = 10⁴/0.9 ≈ 1.1 × 10⁴ s⁻¹.",
"expl": "The counter is dead for a fraction mτ = 10% of the time, so it misses about 10% of the events.",
"bn": "মৃত সময় সংশোধনে প্রকৃত হার m/(1 − mτ) ≈ 1.1 × 10⁴ s⁻¹।"
},
{
"id": "LAB59",
"topic": "lab",
"diff": 3,
"q": "Two detectors each count random, uncorrelated events at 1.0 × 10⁴ per second. A coincidence unit with resolving time τ = 10 ns (it fires if the two signals are within ±τ) records accidental coincidences at a rate of about",
"opts": [
"2 s⁻¹",
"4 s⁻¹",
"20 s⁻¹",
"200 s⁻¹",
"2000 s⁻¹"
],
"ans": 0,
"solve": "Accidental rate = 2τR₁R₂ = 2 × 10⁻⁸ s × 10⁴ s⁻¹ × 10⁴ s⁻¹ = 2 s⁻¹.",
"expl": "Accidentals grow as the product of the singles rates, so a short window is essential at high rates.",
"bn": "আকস্মিক সমাপতন হার 2τR₁R₂ = 2 s⁻¹।"
},
{
"id": "LAB60",
"topic": "lab",
"diff": 2,
"q": "The full width at half maximum of a Gaussian distribution with standard deviation σ is about",
"opts": [
"1.18σ",
"2σ",
"2.35σ",
"3σ",
"4σ"
],
"ans": 2,
"solve": "e^(−x²/2σ²) = 1/2 at x = σ√(2 ln 2) ≈ 1.18σ. FWHM = 2 × 1.18σ ≈ 2.35σ.",
"expl": "Detector energy resolution is usually quoted as a FWHM.",
"bn": "গাউসীয় বণ্টনের FWHM = 2√(2 ln 2) σ ≈ 2.35σ।"
},
{
"id": "LAB61",
"topic": "lab",
"diff": 2,
"q": "For measuring gamma-ray energies with the best energy resolution, the usual choice is",
"opts": [
"a gas ionization chamber",
"a high-purity germanium detector cooled to liquid-nitrogen temperature",
"a NaI(Tl) scintillator at room temperature",
"a Geiger-Müller tube",
"a plastic scintillator"
],
"ans": 1,
"solve": "Germanium needs only about 3 eV per electron-hole pair, so each gamma creates many carriers and the statistical spread is small (about 0.2% at 1.3 MeV). Its small band gap requires cooling to reduce leakage current.",
"expl": "NaI gives higher efficiency but about 7% resolution. A Geiger tube gives no energy information.",
"bn": "সর্বোত্তম গামা শক্তি বিভেদনের জন্য তরল নাইট্রোজেনে শীতল উচ্চ-বিশুদ্ধ জার্মেনিয়াম ডিটেক্টর ব্যবহৃত হয়।"
},
{
"id": "LAB62",
"topic": "lab",
"diff": 2,
"q": "A photomultiplier tube has 10 dynodes, each emitting on average 4 secondary electrons per incident electron. The gain of the tube is about",
"opts": [
"40",
"10³",
"10⁶",
"10⁸",
"10¹⁰"
],
"ans": 2,
"solve": "Gain = 4¹⁰ = 2²⁰ ≈ 1.05 × 10⁶.",
"expl": "Multiplication is geometric: a small change in dynode voltage changes the gain a lot.",
"bn": "10 টি ডাইনোডের প্রতিটিতে 4 গুণ হলে PMT এর লাভ 4¹⁰ ≈ 10⁶।"
},
{
"id": "LAB63",
"topic": "lab",
"diff": 2,
"q": "A silicon detector needs about 3.6 eV to create one electron-hole pair. A 1.0 MeV particle that stops in the detector creates about",
"opts": [
"280 pairs",
"2800 pairs",
"2.8 × 10⁴ pairs",
"2.8 × 10⁵ pairs",
"2.8 × 10⁶ pairs"
],
"ans": 3,
"solve": "N = 10⁶ eV/3.6 eV ≈ 2.8 × 10⁵.",
"expl": "Many carriers mean small relative fluctuations (about 1/√N), which is why semiconductor detectors resolve energy well.",
"bn": "1 MeV শক্তি 3.6 eV করে ভাগ করলে প্রায় 2.8 × 10⁵ টি ইলেকট্রন-হোল জোড় তৈরি হয়।"
},
{
"id": "LAB64",
"topic": "lab",
"diff": 3,
"q": "Electrons in water (n = 1.33) emit Cherenkov light only if their kinetic energy exceeds about (m_e c² = 0.511 MeV)",
"opts": [
"0.05 MeV",
"0.26 MeV",
"0.51 MeV",
"0.77 MeV",
"1.0 MeV"
],
"ans": 1,
"solve": "Threshold β = 1/n = 0.75. γ = 1/√(1 − 0.5625) ≈ 1.51. K = (γ − 1)m_e c² ≈ 0.51 × 0.511 ≈ 0.26 MeV.",
"expl": "0.77 MeV is the total energy at threshold. Heavier particles need much more kinetic energy.",
"bn": "পানিতে চেরেনকভ আলোর জন্য β &gt; 1/n = 0.75, অর্থাৎ ইলেকট্রনের গতিশক্তি প্রায় 0.26 MeV এর বেশি।"
},
{
"id": "LAB65",
"topic": "lab",
"diff": 1,
"q": "A capacitor charges through a resistor from a constant voltage source. After one time constant RC, its voltage has reached about what fraction of the final value?",
"opts": [
"10%",
"25%",
"37%",
"50%",
"63%"
],
"ans": 4,
"solve": "V(t) = V₀(1 − e^(−t/RC)). At t = RC, 1 − 1/e ≈ 0.63.",
"expl": "While discharging, the voltage falls to 37% after one time constant.",
"bn": "এক সময় ধ্রুবক RC পরে ধারকের ভোল্টেজ চূড়ান্ত মানের প্রায় 63%।"
},
{
"id": "LAB66",
"topic": "lab",
"diff": 1,
"q": "A non-inverting op-amp amplifier has a feedback resistor of 9 kΩ and a resistor of 1 kΩ from the inverting input to ground. Its voltage gain is",
"opts": [
"−10",
"−9",
"9",
"10",
"11"
],
"ans": 3,
"solve": "Non-inverting gain = 1 + R_f/R_g = 1 + 9 = 10.",
"expl": "The inverting configuration with the same resistors would give −9.",
"bn": "নন-ইনভার্টিং অপ-অ্যাম্পের লাভ 1 + 9/1 = 10।"
},
{
"id": "LAB67",
"topic": "lab",
"diff": 3,
"q": "Two 10 MΩ resistors in series are connected across a 10 V source. A voltmeter with internal resistance 10 MΩ is connected across one of the resistors. It reads about",
"opts": [
"2.5 V",
"3.3 V",
"5.0 V",
"6.7 V",
"10 V"
],
"ans": 1,
"solve": "The meter in parallel with 10 MΩ gives 5 MΩ. The divider gives 10 V × 5/(10 + 5) ≈ 3.3 V.",
"expl": "A meter disturbs a circuit unless its resistance is much larger than the resistances being measured.",
"bn": "ভোল্টমিটারের লোডিংয়ের কারণে সমান্তরাল রোধ 5 MΩ হয় এবং পাঠ 10 × 5/15 ≈ 3.3 V।"
},
{
"id": "LAB68",
"topic": "lab",
"diff": 2,
"q": "A galvanometer has resistance 50 Ω and gives full-scale deflection at 1 mA. To convert it into an ammeter with full scale 1 A, the shunt resistor in parallel should be about",
"opts": [
"0.005 Ω",
"0.05 Ω",
"0.5 Ω",
"50 Ω",
"50 kΩ"
],
"ans": 1,
"solve": "The shunt carries 999 mA at the same voltage as the meter: R_s = 50 × 0.001/0.999 ≈ 0.050 Ω.",
"expl": "Ammeters use small parallel shunts. Voltmeters use large series resistors.",
"bn": "1 A পূর্ণ মাপের জন্য শান্ট রোধ 50 × 0.001/0.999 ≈ 0.05 Ω।"
},
{
"id": "LAB69",
"topic": "lab",
"diff": 3,
"q": "An oscilloscope has an analog bandwidth of 100 MHz (single-pole response). The fastest rise time (10% to 90%) it can display is about",
"opts": [
"0.1 ns",
"0.35 ns",
"1 ns",
"1.6 ns",
"3.5 ns"
],
"ans": 4,
"solve": "For a first-order system, t_r = 2.2RC and f₋₃dB = 1/(2πRC), so t_r ≈ 0.35/f = 0.35/10⁸ s = 3.5 ns.",
"expl": "1.6 ns is RC itself. The rule t_r × BW ≈ 0.35 is worth remembering.",
"bn": "100 MHz ব্যান্ডউইথের অসিলোস্কোপের উত্থান সময় প্রায় 0.35/BW = 3.5 ns।"
},
{
"id": "LAB70",
"topic": "lab",
"diff": 3,
"q": "A photodiode measurement is limited only by shot noise. If the light power reaching the detector is increased by a factor of 4, the signal-to-noise ratio",
"opts": [
"doubles",
"increases by 4",
"increases by 16",
"stays the same",
"increases by √2"
],
"ans": 0,
"solve": "Signal ∝ I. Shot noise ∝ √(2eIΔf) ∝ √I. So S/N ∝ √I, which doubles.",
"expl": "Shot noise is the Poisson noise of the photoelectron count.",
"bn": "শট নয়েজ সীমিত পরিমাপে আলো 4 গুণ করলে সংকেত-নয়েজ অনুপাত √4 = 2 গুণ হয়।"
},
{
"id": "LAB71",
"topic": "lab",
"diff": 1,
"q": "An amplifier has a power gain of 30 dB. The output power divided by the input power is",
"opts": [
"30",
"100",
"1000",
"3000",
"10⁶"
],
"ans": 2,
"solve": "G(dB) = 10 log₁₀(P_out/P_in), so P_out/P_in = 10³.",
"expl": "For voltage, 20 dB is a factor of 10, because power ∝ V².",
"bn": "30 dB শক্তি লাভ মানে আউটপুট ইনপুটের 10³ = 1000 গুণ।"
},
{
"id": "LAB72",
"topic": "lab",
"diff": 2,
"q": "A 12-bit analog-to-digital converter spans an input range of 0 to 10 V. Its voltage resolution (one least significant bit) is about",
"opts": [
"2.4 mV",
"4.9 mV",
"9.8 mV",
"39 mV",
"0.83 V"
],
"ans": 0,
"solve": "10 V/2¹² = 10/4096 V ≈ 2.4 mV.",
"expl": "10 bits would give 9.8 mV and 8 bits 39 mV.",
"bn": "12-বিট ADC তে 10 V পরিসরের বিভেদন 10/4096 ≈ 2.4 mV।"
},
{
"id": "LAB73",
"topic": "lab",
"diff": 1,
"q": "The infrared output of a Nd:YAG laser (1064 nm) is passed through a frequency-doubling crystal. The output wavelength is",
"opts": [
"266 nm",
"355 nm",
"473 nm",
"488 nm",
"532 nm"
],
"ans": 4,
"solve": "Doubling the frequency halves the wavelength: 1064/2 = 532 nm (green).",
"expl": "Tripling gives 355 nm and quadrupling gives 266 nm.",
"bn": "Nd:YAG লেজারের কম্পাঙ্ক দ্বিগুণ করলে তরঙ্গদৈর্ঘ্য 532 nm (সবুজ)।"
},
{
"id": "LAB74",
"topic": "lab",
"diff": 3,
"q": "A laser oscillates on many longitudinal modes spaced by Δν, spread over a total gain bandwidth B. Mode-locking makes the output a train of short pulses. The pulse duration and repetition period are about",
"opts": [
"B and Δν",
"1/B and 1/Δν",
"1/Δν and 1/B",
"1/B for both",
"the cavity round-trip time for both"
],
"ans": 1,
"solve": "Locking the phases makes the modes add like a Fourier series. The pulses repeat at the cavity round-trip time 1/Δν, and each lasts about the inverse of the total locked bandwidth.",
"expl": "Wider gain bandwidth gives shorter pulses. Ti:sapphire lasers reach a few femtoseconds this way.",
"bn": "মোড-লকিংয়ে স্পন্দনের স্থায়িত্ব প্রায় 1/B এবং পুনরাবৃত্তি কাল 1/Δν।"
},
{
"id": "LAB75",
"topic": "lab",
"diff": 3,
"q": "A Gaussian laser beam at 633 nm has a waist radius w₀ = 1.0 mm. Its Rayleigh range z_R = πw₀²/λ, over which it stays nearly collimated, is about",
"opts": [
"0.2 m",
"0.5 m",
"1.6 m",
"3.2 m",
"5 m"
],
"ans": 4,
"solve": "z_R = π(10⁻³)²/(6.33 × 10⁻⁷) ≈ 3.14 × 10⁻⁶/6.33 × 10⁻⁷ ≈ 5 m.",
"expl": "A wider waist gives a longer collimated range (∝ w₀²) and a smaller divergence λ/(πw₀).",
"bn": "1 mm কোমর ব্যাসার্ধের 633 nm লেজার রশ্মির রেইলি দৈর্ঘ্য πw₀²/λ ≈ 5 m।"
},
{
"id": "LAB76",
"topic": "lab",
"diff": 2,
"q": "A signal is recorded for 0.1 s and analyzed with a discrete Fourier transform. The frequency resolution (bin spacing) of the spectrum is",
"opts": [
"0.01 Hz",
"0.1 Hz",
"1 Hz",
"10 Hz",
"100 Hz"
],
"ans": 3,
"solve": "Δf = 1/T = 1/0.1 s = 10 Hz.",
"expl": "To resolve closer frequencies, record longer. The sampling rate sets the highest frequency, not the resolution.",
"bn": "0.1 s রেকর্ডের ফুরিয়ে বর্ণালির কম্পাঙ্ক বিভেদন 1/T = 10 Hz।"
},
{
"id": "LAB77",
"topic": "lab",
"diff": 1,
"q": "How many significant figures does the measured value 0.0045600 m have?",
"opts": [
"3",
"4",
"5",
"7",
"8"
],
"ans": 2,
"solve": "Leading zeros are not significant. The digits 4, 5, 6, 0, 0 are, so there are 5.",
"expl": "Trailing zeros after a decimal point are significant. They show the measurement precision.",
"bn": "0.0045600 সংখ্যায় শুরুর শূন্যগুলো তাৎপর্যপূর্ণ নয়, তাই তাৎপর্যপূর্ণ অঙ্ক 5 টি।"
},
{
"id": "LAB78",
"topic": "lab",
"diff": 2,
"q": "Three independent detectors each record a passing particle with probability 0.90. The probability that all three record it is about",
"opts": [
"0.73",
"0.81",
"0.87",
"0.90",
"0.97"
],
"ans": 0,
"solve": "P = 0.9³ = 0.729.",
"expl": "Efficiencies of independent detectors in coincidence multiply.",
"bn": "তিনটি স্বাধীন ডিটেক্টরের প্রতিটির দক্ষতা 0.9 হলে সবগুলো একসাথে সাড়া দেওয়ার সম্ভাবনা 0.9³ ≈ 0.73।"
},
{
"id": "LAB79",
"topic": "lab",
"diff": 3,
"q": "Random events occur at an average rate of 100 per second. The probability that no event occurs in a given 10 ms interval is about",
"opts": [
"0.10",
"0.37",
"0.50",
"0.63",
"0.90"
],
"ans": 1,
"solve": "The mean number in 10 ms is μ = 1. P(0) = e^(−1) ≈ 0.37.",
"expl": "Waiting times in a Poisson process are exponential: P(gap &gt; t) = e^(−Rt).",
"bn": "গড়ে 1 টি ঘটনা প্রত্যাশিত হলে কোনো ঘটনা না ঘটার সম্ভাবনা e⁻¹ ≈ 0.37।"
},
{
"id": "LAB80",
"topic": "lab",
"diff": 2,
"q": "For a Gaussian distribution, the probability of a result deviating from the mean by more than 3σ (in either direction) is about",
"opts": [
"0.003%",
"0.01%",
"0.05%",
"0.1%",
"0.27%"
],
"ans": 4,
"solve": "The fraction within ±3σ is 99.73%, so 0.27% lies outside.",
"expl": "Within ±1σ: 68%, ±2σ: 95%, ±3σ: 99.7%. Particle physics claims a discovery only at 5σ.",
"bn": "গাউসীয় বণ্টনে গড় থেকে 3σ এর বেশি বিচ্যুতির সম্ভাবনা প্রায় 0.27%।"
},
{
"id": "LAB81",
"topic": "lab",
"diff": 3,
"q": "Two measurements are x = 100 ± 1 and y = 98 ± 1 (independent). The relative uncertainty of the difference x − y is about",
"opts": [
"1%",
"1.4%",
"50%",
"71%",
"100%"
],
"ans": 3,
"solve": "x − y = 2 with uncertainty √(1² + 1²) ≈ 1.4. Relative uncertainty 1.4/2 ≈ 71%.",
"expl": "Subtracting nearly equal numbers destroys relative precision. Design experiments to avoid it.",
"bn": "প্রায় সমান দুটি সংখ্যার বিয়োগফল 2 ± 1.4, তাই আপেক্ষিক অনিশ্চয়তা প্রায় 71%।"
},
{
"id": "LAB82",
"topic": "lab",
"diff": 2,
"q": "The natural log of the count rate of a radioactive sample is plotted against time and gives a straight line with slope −0.10 per minute. The half-life is about",
"opts": [
"6.9 min",
"10 min",
"14 min",
"23 min",
"69 min"
],
"ans": 0,
"solve": "ln R = ln R₀ − λt, so λ = 0.10 min⁻¹ and T½ = ln 2/λ ≈ 6.9 min.",
"expl": "10 min is the mean lifetime 1/λ, not the half-life.",
"bn": "ln R বনাম t রেখার ঢাল −0.10 min⁻¹ হলে অর্ধায়ু 0.693/0.10 ≈ 6.9 min।"
},
{
"id": "LAB83",
"topic": "lab",
"diff": 3,
"q": "A digital meter displays readings to the nearest 0.01 V. Treating the rounding error as uniformly distributed over one digit, its standard uncertainty is about",
"opts": [
"0.0029 V",
"0.005 V",
"0.0058 V",
"0.01 V",
"0.02 V"
],
"ans": 0,
"solve": "A uniform distribution of full width Δ has σ = Δ/√12 = 0.01/3.46 ≈ 0.0029 V.",
"expl": "Half the last digit (0.005 V) is the maximum error, not the standard deviation.",
"bn": "সমবণ্টিত রাউন্ডিং ত্রুটির মান বিচ্যুতি Δ/√12 ≈ 0.0029 V।"
},
{
"id": "LAB84",
"topic": "lab",
"diff": 3,
"q": "A photodiode converts every incident photon of wavelength 620 nm into one electron (quantum efficiency 100%). Its responsivity (current per unit optical power) is about (hc ≈ 1240 eV·nm)",
"opts": [
"0.25 A/W",
"0.5 A/W",
"1.0 A/W",
"2.0 A/W",
"620 A/W"
],
"ans": 1,
"solve": "Each photon carries 1240/620 = 2.0 eV. One electron per 2.0 eV of light gives I/P = e/(2.0 eV) = 0.5 A/W.",
"expl": "Responsivity = ηλ/(1240 nm) in A/W. It rises with wavelength up to the band-gap cutoff.",
"bn": "620 nm এ প্রতিটি ফোটন 2.0 eV, তাই আদর্শ ফটোডায়োডের সাড়া 0.5 A/W।"
},
{
"id": "LAB85",
"topic": "lab",
"diff": 3,
"q": "The Johnson noise voltage across a 1 MΩ resistor at 300 K, measured in a 10 kHz bandwidth, is about (k ≈ 1.38 × 10⁻²³ J/K)",
"opts": [
"0.13 μV",
"1.3 μV",
"13 μV",
"130 μV",
"1.3 mV"
],
"ans": 2,
"solve": "V_rms = √(4kTRΔf) = √(4 × 1.38 × 10⁻²³ × 300 × 10⁶ × 10⁴) = √(1.66 × 10⁻¹⁰) ≈ 1.3 × 10⁻⁵ V.",
"expl": "Thermal noise grows as √(RTΔf). Cooling and narrow bandwidth reduce it.",
"bn": "1 MΩ রোধে 300 K ও 10 kHz ব্যান্ডউইথে জনসন নয়েজ প্রায় 13 μV।"
}
],
"forms": [
[
"OP20",
"AT70",
"EM182",
"EM30",
"EM103",
"LAB38",
"SR74",
"SR07",
"AT115",
"CM230",
"QM101",
"CM221",
"TH84",
"QM84",
"QM118",
"TH21",
"EM163",
"SP71",
"SR55",
"EM05",
"EM222",
"QM64",
"TH118",
"CM189",
"SP07",
"AT27",
"OP66",
"EM139",
"OP102",
"AT41",
"TH113",
"EM243",
"AT119",
"OP11",
"SP39",
"CM20",
"OP44",
"LAB10",
"AT04",
"CM76",
"LAB01",
"CM250",
"QM49",
"CM38",
"SR46",
"EM24",
"EM11",
"SP73",
"EM200",
"CM124",
"CM142",
"QM09",
"CM32",
"QM97",
"CM108",
"TH97",
"OP57",
"QM158",
"CM03",
"CM182",
"EM17",
"CM163",
"SP59",
"QM100",
"EM123",
"TH73",
"TH04",
"LAB44",
"SP30",
"AT21"
],
[
"QM07",
"CM125",
"CM100",
"LAB07",
"LAB24",
"QM122",
"EM153",
"EM59",
"TH48",
"TH29",
"OP29",
"EM248",
"SP01",
"AT47",
"CM145",
"EM70",
"SR09",
"SP15",
"CM92",
"OP69",
"AT86",
"CM203",
"OP49",
"AT78",
"EM119",
"QM80",
"EM31",
"CM06",
"EM86",
"CM12",
"TH24",
"EM140",
"EM106",
"QM136",
"CM264",
"SR64",
"AT50",
"SP91",
"CM16",
"EM188",
"TH100",
"CM159",
"SP22",
"EM223",
"LAB61",
"EM175",
"CM75",
"AT22",
"CM244",
"TH63",
"QM61",
"AT129",
"EM211",
"TH46",
"SP08",
"QM26",
"LAB11",
"CM207",
"OP81",
"QM152",
"SP110",
"CM181",
"SR19",
"OP87",
"TH56",
"OP01",
"QM167",
"QM25",
"SR01",
"AT24"
],
[
"LAB79",
"CM126",
"SR34",
"CM93",
"CM218",
"SP60",
"LAB69",
"QM86",
"QM69",
"SP78",
"EM88",
"CM245",
"CM36",
"EM71",
"AT07",
"CM58",
"EM104",
"EM06",
"QM104",
"TH119",
"QM102",
"AT100",
"CM183",
"EM125",
"SP100",
"QM161",
"EM01",
"CM219",
"EM213",
"CM54",
"QM04",
"LAB48",
"QM11",
"SP48",
"CM127",
"OP33",
"OP08",
"CM157",
"QM39",
"EM179",
"OP32",
"EM164",
"SR47",
"TH65",
"TH16",
"AT65",
"SP104",
"CM05",
"OP45",
"AT52",
"AT114",
"AT01",
"SP44",
"TH23",
"TH115",
"EM156",
"OP115",
"SR41",
"QM141",
"TH01",
"EM51",
"TH82",
"CM269",
"EM238",
"AT104",
"SR27",
"LAB58",
"OP76",
"CM110",
"EM144"
],
[
"CM164",
"EM91",
"EM120",
"CM80",
"CM128",
"OP103",
"OP101",
"EM53",
"SR10",
"TH26",
"CM265",
"SP74",
"CM146",
"SR67",
"QM82",
"CM190",
"CM77",
"EM73",
"QM44",
"QM01",
"QM142",
"LAB02",
"EM43",
"SP13",
"CM21",
"CM111",
"TH101",
"QM28",
"AT20",
"AT08",
"EM89",
"CM01",
"QM63",
"AT120",
"LAB29",
"EM226",
"SR65",
"EM08",
"TH85",
"EM33",
"CM59",
"QM120",
"CM246",
"OP50",
"CM232",
"QM169",
"LAB26",
"OP68",
"TH06",
"TH102",
"AT117",
"OP13",
"CM197",
"SR14",
"SP105",
"LAB39",
"EM203",
"EM134",
"EM189",
"SP92",
"SP83",
"TH50",
"AT80",
"QM66",
"OP30",
"EM241",
"AT66",
"AT57",
"SP45",
"TH129"
],
[
"OP59",
"EM107",
"SP31",
"OP21",
"AT42",
"LAB43",
"CM220",
"QM164",
"EM92",
"CM208",
"EM109",
"LAB12",
"OP34",
"EM225",
"QM138",
"CM247",
"SP40",
"CM102",
"QM154",
"EM176",
"SP65",
"SP02",
"EM34",
"EM62",
"TH120",
"CM191",
"EM72",
"SR28",
"CM78",
"QM52",
"TH74",
"CM266",
"AT30",
"CM41",
"CM168",
"QM105",
"CM24",
"SR02",
"CM103",
"EM251",
"TH07",
"SR21",
"QM41",
"OP02",
"OP71",
"AT09",
"TH67",
"AT130",
"SR35",
"QM19",
"EM192",
"TH57",
"EM142",
"CM147",
"AT29",
"OP83",
"EM215",
"CM22",
"AT101",
"TH88",
"LAB13",
"TH37",
"LAB46",
"SP23",
"SP61",
"AT73",
"QM65",
"QM27",
"EM154",
"CM94"
],
[
"EM190",
"EM54",
"TH25",
"TH130",
"CM08",
"SR76",
"QM14",
"SP18",
"OP39",
"TH09",
"OP09",
"EM150",
"OP116",
"CM224",
"TH89",
"AT122",
"SR16",
"LAB62",
"CM70",
"SP16",
"QM146",
"CM222",
"EM35",
"AT31",
"SR51",
"AT28",
"TH103",
"CM130",
"AT88",
"CM47",
"QM143",
"SP112",
"CM184",
"OP92",
"SP80",
"CM64",
"LAB27",
"QM88",
"CM44",
"EM206",
"SP09",
"EM14",
"QM123",
"CM165",
"TH34",
"CM248",
"LAB03",
"TH51",
"EM227",
"CM148",
"AT82",
"EM20",
"QM124",
"QM103",
"EM126",
"SP94",
"EM244",
"OP53",
"AT54",
"EM25",
"AT48",
"CM271",
"EM167",
"OP46",
"EM36",
"LAB32",
"CM60",
"QM70",
"SR57",
"QM29"
],
[
"EM90",
"TH121",
"AT121",
"CM39",
"AT102",
"CM129",
"TH117",
"OP84",
"OP31",
"CM83",
"QM125",
"QM165",
"EM183",
"QM31",
"TH68",
"AT55",
"CM198",
"CM254",
"SP88",
"SP62",
"CM234",
"TH104",
"EM74",
"EM129",
"CM166",
"OP72",
"LAB47",
"CM112",
"SP102",
"OP105",
"TH30",
"AT02",
"SP47",
"CM150",
"OP14",
"QM157",
"QM13",
"CM09",
"SR29",
"LAB15",
"AT105",
"CM23",
"QM106",
"EM12",
"SR70",
"EM37",
"EM181",
"EM111",
"OP77",
"EM07",
"TH08",
"EM160",
"LAB45",
"QM83",
"AT58",
"EM245",
"EM224",
"QM54",
"SP107",
"CM192",
"QM48",
"CM226",
"CM33",
"LAB14",
"TH53",
"SR22",
"SP49",
"EM196",
"SR48",
"AT69"
],
[
"QM30",
"QM08",
"CM45",
"CM132",
"SR03",
"QM15",
"SR66",
"CM149",
"LAB81",
"CM79",
"EM157",
"SP32",
"AT118",
"QM126",
"TH86",
"SP41",
"EM02",
"QM171",
"AT79",
"QM67",
"LAB50",
"CM206",
"OP37",
"SP10",
"OP22",
"CM193",
"TH31",
"AT87",
"TH59",
"CM209",
"TH42",
"CM105",
"TH123",
"CM169",
"LAB59",
"CM31",
"EM217",
"AT10",
"OP62",
"EM108",
"EM77",
"EM124",
"SR11",
"AT124",
"QM107",
"CM267",
"SP82",
"QM85",
"CM25",
"EM252",
"CM251",
"SP75",
"EM229",
"CM95",
"LAB70",
"QM139",
"TH75",
"EM151",
"EM63",
"AT71",
"OP90",
"AT11",
"EM95",
"EM170",
"SP27",
"SR36",
"TH106",
"EM143",
"OP104",
"OP03"
],
[
"AT134",
"QM110",
"OP96",
"LAB34",
"AT32",
"EM112",
"OP54",
"SR38",
"EM39",
"AT103",
"EM75",
"EM141",
"SP95",
"EM228",
"QM05",
"EM93",
"EM16",
"TH69",
"CM61",
"LAB04",
"CM151",
"AT23",
"EM55",
"TH17",
"EM246",
"QM166",
"CM167",
"EM191",
"QM144",
"EM207",
"CM223",
"SP17",
"TH32",
"CM114",
"TH122",
"SP03",
"SR71",
"CM131",
"QM50",
"OP106",
"OP88",
"EM102",
"AT33",
"SR17",
"LAB30",
"EM47",
"CM249",
"SP51",
"QM91",
"LAB63",
"CM10",
"CM66",
"SP24",
"OP10",
"AT44",
"OP15",
"QM17",
"CM231",
"QM109",
"QM89",
"CM272",
"AT34",
"TH02",
"SR53",
"CM185",
"SP111",
"CM17",
"TH107",
"CM96",
"TH90"
],
[
"CM252",
"CM81",
"OP47",
"QM02",
"AT89",
"TH132",
"EM218",
"QM73",
"TH27",
"OP51",
"AT60",
"EM64",
"SR04",
"QM71",
"CM152",
"CM235",
"OP24",
"SP66",
"TH54",
"QM174",
"SR58",
"EM172",
"EM110",
"OP35",
"OP119",
"AT90",
"TH124",
"QM159",
"EM130",
"AT56",
"TH91",
"CM02",
"EM44",
"CM85",
"QM55",
"OP73",
"SP63",
"EM155",
"CM178",
"QM87",
"EM253",
"QM127",
"SR54",
"SP106",
"EM193",
"EM96",
"SP50",
"AT12",
"AT125",
"EM78",
"SP84",
"SP116",
"CM199",
"CM07",
"LAB49",
"AT81",
"EM235",
"EM38",
"TH10",
"SR78",
"TH33",
"CM115",
"LAB20",
"CM270",
"CM62",
"CM134",
"QM47",
"CM194",
"LAB16",
"LAB51"
],
[
"EM184",
"CM212",
"EM57",
"EM127",
"SP42",
"EM42",
"SR30",
"CM171",
"AT123",
"AT108",
"SR12",
"CM26",
"OP36",
"SP29",
"CM257",
"EM198",
"QM72",
"TH127",
"LAB36",
"EM208",
"EM22",
"OP94",
"AT37",
"SP19",
"TH11",
"OP04",
"QM129",
"QM168",
"CM233",
"EM145",
"OP109",
"TH38",
"CM98",
"TH70",
"CM109",
"SP96",
"SR37",
"EM18",
"CM195",
"TH78",
"SR20",
"QM40",
"EM230",
"AT83",
"TH105",
"OP38",
"AT107",
"SP53",
"SP89",
"CM274",
"CM139",
"EM27",
"AT72",
"AT03",
"QM147",
"QM32",
"EM165",
"OP82",
"LAB68",
"EM247",
"LAB05",
"LAB31",
"TH12",
"CM46",
"CM113",
"CM42",
"CM82",
"QM35",
"QM145",
"QM51"
],
[
"SR68",
"CM225",
"CM273",
"SP113",
"SP34",
"CM63",
"TH64",
"SR72",
"QM175",
"TH131",
"QM74",
"SR39",
"TH55",
"TH93",
"OP63",
"OP107",
"CM186",
"CM253",
"OP56",
"CM133",
"LAB21",
"SP25",
"TH47",
"EM201",
"SR49",
"EM254",
"AT126",
"SP04",
"SP11",
"TH87",
"OP89",
"AT59",
"LAB17",
"AT14",
"QM111",
"QM128",
"LAB53",
"CM11",
"EM194",
"QM33",
"OP17",
"AT92",
"QM20",
"EM132",
"AT93",
"QM113",
"TH108",
"CM56",
"QM150",
"AT132",
"EM94",
"EM13",
"EM173",
"AT13",
"OP75",
"EM03",
"EM113",
"EM09",
"LAB52",
"CM154",
"CM87",
"SP64",
"EM76",
"CM170",
"EM231",
"CM48",
"QM93",
"CM237",
"CM67",
"EM158"
],
[
"CM174",
"SP119",
"EM146",
"LAB74",
"CM40",
"QM148",
"SP67",
"EM166",
"EM232",
"CM86",
"EM249",
"AT38",
"SP98",
"EM114",
"SR56",
"QM181",
"CM196",
"QM90",
"CM201",
"CM13",
"QM112",
"AT35",
"EM168",
"CM136",
"AT40",
"TH35",
"CM153",
"SP85",
"AT111",
"TH39",
"TH58",
"CM256",
"SR13",
"SR23",
"SR40",
"SP33",
"EM209",
"CM228",
"EM45",
"OP26",
"EM97",
"OP120",
"LAB64",
"TH133",
"AT45",
"OP12",
"EM19",
"QM56",
"EM128",
"QM43",
"AT136",
"LAB54",
"CM236",
"TH13",
"CM116",
"QM160",
"QM16",
"LAB83",
"TH110",
"OP52",
"QM53",
"CM27",
"OP61",
"TH71",
"EM148",
"CM65",
"EM58",
"OP98",
"AT25",
"SP76"
],
[
"OP78",
"SP114",
"TH134",
"TH92",
"TH109",
"SR31",
"EM256",
"AT109",
"CM158",
"CM172",
"EM115",
"EM50",
"EM83",
"CM275",
"EM135",
"SP108",
"CM28",
"AT16",
"LAB33",
"QM130",
"OP05",
"AT67",
"QM10",
"SP52",
"AT133",
"CM49",
"OP58",
"EM202",
"QM114",
"CM117",
"AT91",
"CM84",
"OP130",
"CM213",
"QM132",
"QM21",
"EM118",
"CM99",
"AT61",
"CM51",
"TH125",
"QM170",
"SR05",
"LAB40",
"QM108",
"OP41",
"EM79",
"SP68",
"CM202",
"EM98",
"CM258",
"TH40",
"TH18",
"SP86",
"EM236",
"LAB06",
"EM185",
"SP55",
"EM66",
"SR73",
"QM34",
"SR42",
"OP91",
"EM219",
"CM137",
"QM75",
"CM211",
"LAB72",
"AT74",
"TH03"
],
[
"CM255",
"QM153",
"CM37",
"CM69",
"QM98",
"SR24",
"OP85",
"CM118",
"SP12",
"TH137",
"LAB18",
"TH95",
"AT84",
"EM60",
"TH112",
"AT95",
"SP35",
"CM29",
"EM195",
"SR60",
"SR59",
"OP111",
"QM172",
"AT75",
"CM175",
"AT127",
"SP93",
"CM187",
"QM77",
"TH66",
"CM160",
"OP16",
"EM21",
"CM14",
"QM45",
"SP37",
"EM210",
"CM104",
"EM250",
"EM40",
"EM233",
"EM46",
"TH15",
"QM06",
"LAB55",
"AT39",
"EM84",
"AT05",
"QM92",
"SP125",
"SR79",
"TH79",
"EM28",
"LAB23",
"CM135",
"QM94",
"CM227",
"OP40",
"TH76",
"EM177",
"EM61",
"CM239",
"OP108",
"EM159",
"SP20",
"OP18",
"LAB65",
"QM115",
"CM276",
"AT131"
],
[
"EM171",
"QM22",
"OP99",
"CM119",
"LAB08",
"QM76",
"CM138",
"SP26",
"QM135",
"TH28",
"TH41",
"EM68",
"CM259",
"LAB41",
"TH96",
"SR75",
"OP113",
"EM220",
"CM71",
"CM15",
"QM162",
"OP27",
"LAB76",
"AT112",
"TH49",
"EM52",
"CM200",
"SR15",
"SR06",
"EM239",
"CM88",
"AT17",
"CM180",
"SP05",
"QM58",
"EM149",
"AT62",
"CM04",
"CM277",
"TH135",
"CM238",
"QM57",
"EM99",
"AT15",
"SP77",
"SP99",
"TH60",
"CM89",
"CM204",
"QM68",
"AT96",
"EM186",
"QM177",
"SP115",
"SR32",
"CM155",
"QM95",
"OP23",
"EM81",
"EM23",
"OP65",
"LAB35",
"OP70",
"EM204",
"SP56",
"EM260",
"AT137",
"EM121",
"AT94",
"TH43"
],
[
"EM258",
"LAB19",
"EM10",
"CM50",
"EM137",
"CM241",
"QM99",
"TH111",
"SP38",
"TH61",
"CM278",
"CM90",
"SP87",
"CM210",
"AT36",
"EM100",
"TH77",
"QM131",
"SP69",
"QM155",
"CM106",
"OP79",
"SR69",
"OP93",
"EM178",
"TH19",
"AT26",
"QM149",
"EM212",
"CM120",
"CM122",
"AT113",
"TH126",
"CM215",
"OP42",
"CM143",
"LAB66",
"OP129",
"AT43",
"TH138",
"CM53",
"SR44",
"OP06",
"LAB25",
"OP60",
"TH14",
"QM36",
"QM59",
"EM161",
"QM173",
"SR43",
"EM116",
"EM131",
"SR52",
"EM197",
"AT135",
"AT110",
"AT51",
"SP72",
"SP101",
"CM173",
"CM263",
"CM30",
"QM03",
"SP123",
"EM15",
"QM119",
"EM26",
"LAB56",
"EM242"
],
[
"CM72",
"AT138",
"EM169",
"SP109",
"QM42",
"SR61",
"AT18",
"EM04",
"AT63",
"OP67",
"OP43",
"LAB57",
"AT68",
"EM147",
"QM116",
"SP124",
"EM133",
"EM65",
"SR25",
"EM234",
"SP57",
"SP21",
"EM85",
"TH83",
"EM122",
"QM78",
"EM214",
"TH114",
"QM179",
"EM138",
"LAB67",
"EM101",
"CM107",
"TH94",
"CM176",
"AT76",
"QM81",
"SR45",
"CM242",
"OP19",
"CM188",
"OP55",
"QM23",
"QM163",
"LAB84",
"CM55",
"TH52",
"TH98",
"CM101",
"CM279",
"CM18",
"CM161",
"EM48",
"SR82",
"AT128",
"TH139",
"EM255",
"AT46",
"SP28",
"CM261",
"OP86",
"QM137",
"TH44",
"CM229",
"SP54",
"CM73",
"CM141",
"OP125",
"QM62",
"LAB75"
],
[
"EM259",
"AT77",
"CM97",
"CM214",
"CM177",
"CM121",
"SP70",
"TH72",
"CM91",
"CM205",
"AT49",
"SP36",
"CM74",
"QM18",
"TH136",
"SR84",
"CM156",
"EM240",
"OP112",
"OP25",
"SP117",
"QM180",
"OP48",
"QM37",
"EM117",
"OP114",
"EM152",
"EM136",
"EM69",
"AT141",
"TH62",
"EM82",
"QM156",
"OP64",
"TH116",
"TH36",
"TH20",
"LAB09",
"OP80",
"SR62",
"QM151",
"LAB37",
"CM262",
"EM221",
"LAB78",
"QM46",
"QM60",
"CM19",
"EM162",
"AT85",
"SP06",
"EM56",
"LAB42",
"QM96",
"TH80",
"CM282",
"SR33",
"CM34",
"SR08",
"EM105",
"EM187",
"EM205",
"SP14",
"CM240",
"AT106",
"QM117",
"AT97",
"AT06",
"SP97",
"CM140"
],
[
"TH22",
"SP90",
"AT19",
"EM199",
"CM243",
"CM268",
"CM43",
"EM87",
"QM24",
"CM216",
"OP07",
"TH128",
"OP95",
"CM123",
"EM261",
"TH140",
"CM280",
"OP100",
"TH81",
"AT53",
"QM133",
"QM12",
"SP79",
"LAB85",
"QM79",
"AT99",
"OP74",
"LAB60",
"CM144",
"CM52",
"AT140",
"QM176",
"SP103",
"SR63",
"EM32",
"QM121",
"CM68",
"QM140",
"SP58",
"EM174",
"TH05",
"CM35",
"EM216",
"LAB28",
"EM29",
"LAB22",
"TH99",
"TH45",
"AT116",
"EM80",
"SR81",
"SP43",
"SR18",
"OP28",
"EM180",
"EM237",
"SP118",
"AT64",
"AT98",
"EM41",
"QM134",
"EM67",
"CM162",
"CM57",
"CM179",
"OP127",
"QM38",
"EM49",
"SR26",
"CM217"
]
],
"built": "2027-01-01"
};
