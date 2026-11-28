window.GRE_DATA = {
"quant": [
{
"id": "Q001",
"sec": "quant",
"diff": 2,
"q": "<p>x and y are integers, x &gt; y &gt; 0, and xy = 12.</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>x − y</td><td>1</td></tr></table>",
"solve": "Possible pairs (x, y): (12, 1), (6, 2), (4, 3). Then x − y = 11, 4 or 1. So A can be greater than B (11 or 4) or equal to B (1).",
"expl": "When the answer changes with different allowed values, the answer is D. Always list ALL cases, not only the first one you think of.",
"bn": "x ও y পূর্ণসংখ্যা, x > y > 0 এবং xy = 12। x − y কি 1 এর চেয়ে বড়? সব সম্ভাব্য জোড়া পরীক্ষা করলে কখনো বড়, কখনো সমান, তাই নির্ধারণ করা যায় না।",
"ansText": "D",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
3
],
"topic": "Arithmetic",
"sub": "Integers",
"concept": "List every allowed case. If different cases give different relationships, the answer is D.",
"why": [
"Not always: for (4, 3), x − y = 1, equal to B.",
"Never: x − y is at least 1 here.",
"Only for (4, 3); for (12, 1) A is 11.",
"Correct: cases give 'greater' and 'equal'."
],
"words": [
[
"integer",
"a whole number: ..., −2, −1, 0, 1, 2, ...",
"পূর্ণসংখ্যা",
"ইন্টিজার"
],
[
"positive",
"greater than 0",
"ধনাত্মক",
"পজিটিভ"
]
]
},
{
"id": "Q002",
"sec": "quant",
"diff": 1,
"q": "<table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>3<sup>20</sup> + 3<sup>20</sup> + 3<sup>20</sup></td><td>3<sup>21</sup></td></tr></table>",
"solve": "3<sup>20</sup> + 3<sup>20</sup> + 3<sup>20</sup> = 3 × 3<sup>20</sup> = 3<sup>21</sup>.",
"expl": "Adding the same power k times is the same as multiplying it by k. Here k = 3, so the power goes up by 1.",
"bn": "একই ঘাত (power) তিনবার যোগ করা মানে 3 দিয়ে গুণ করা, তাই 3^20 থেকে 3^21 হয়। দুটো সমান।",
"ansText": "C",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
2
],
"topic": "Arithmetic",
"sub": "Exponents",
"concept": "k copies of aⁿ added = k·aⁿ. Here 3·3²⁰ = 3²¹.",
"why": [
"A equals B exactly.",
"A equals B exactly.",
"Correct: 3 × 3²⁰ = 3²¹.",
"Both are fixed numbers, so it can be determined."
],
"words": [
[
"exponent",
"the small raised number showing repeated multiplication",
"ঘাত, সূচক",
"এক্সপোনেন্ট"
]
]
},
{
"id": "Q003",
"sec": "quant",
"diff": 2,
"q": "<p>n is a positive integer.</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>The remainder when n<sup>2</sup> is divided by 4</td><td>1</td></tr></table>",
"solve": "If n is even, n = 2k, n<sup>2</sup> = 4k<sup>2</sup>, remainder 0. If n is odd, n = 2k + 1, n<sup>2</sup> = 4k<sup>2</sup> + 4k + 1, remainder 1.",
"expl": "Test one even and one odd number (for example n = 2 and n = 3). Two different results means D.",
"bn": "n ধনাত্মক পূর্ণসংখ্যা। n² কে 4 দিয়ে ভাগ করলে ভাগশেষ জোড় n এর জন্য 0, বিজোড় n এর জন্য 1। তাই নির্ধারণ করা যায় না।",
"ansText": "D",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
3
],
"topic": "Arithmetic",
"sub": "Remainders, odd and even",
"concept": "Even² = 4k → remainder 0. Odd² = 4k + 1 → remainder 1.",
"why": [
"A is never greater than 1 (it is 0 or 1).",
"Only true when n is even.",
"Only true when n is odd.",
"Correct: depends on whether n is even or odd."
],
"words": [
[
"remainder",
"what is left over after division",
"ভাগশেষ",
"রিমেইন্ডার"
],
[
"even",
"divisible by 2",
"জোড়",
"ইভেন"
],
[
"odd",
"not divisible by 2",
"বিজোড়",
"অড"
]
]
},
{
"id": "Q004",
"sec": "quant",
"diff": 2,
"q": "<table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>The area of a circle with circumference 10</td><td>The area of a square with perimeter 10</td></tr></table>",
"solve": "Circle: 2πr = 10, so r = 5/π and area = πr<sup>2</sup> = 25/π ≈ 7.96. Square: side = 2.5, area = 6.25.",
"expl": "For a fixed perimeter, the circle encloses the largest area of any shape. This fact lets you answer in seconds.",
"bn": "পরিধি 10 এমন বৃত্তের ক্ষেত্রফল বনাম পরিসীমা 10 এমন বর্গের ক্ষেত্রফল। একই সীমানায় বৃত্তের ক্ষেত্রফল সবচেয়ে বেশি।",
"ansText": "A",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
0
],
"topic": "Geometry",
"sub": "Circles and squares",
"concept": "Circle: C = 2πr, A = πr². For a fixed perimeter, a circle has the largest area.",
"why": [
"Correct: 25/π ≈ 7.96 > 6.25.",
"The circle is bigger, not smaller.",
"7.96 ≠ 6.25.",
"Both areas are fixed numbers."
],
"words": [
[
"circumference",
"the distance around a circle",
"পরিধি",
"সারকামফারেন্স"
],
[
"area",
"the space inside a flat shape",
"ক্ষেত্রফল",
"এরিয়া"
],
[
"perimeter",
"the total length around a shape",
"পরিসীমা",
"পেরিমিটার"
],
[
"radius",
"distance from the center of a circle to its edge",
"ব্যাসার্ধ",
"রেডিয়াস"
]
]
},
{
"id": "Q005",
"sec": "quant",
"diff": 1,
"q": "<p>0 &lt; x &lt; 1</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>√x</td><td>x<sup>2</sup></td></tr></table>",
"solve": "Try x = 0.25: √x = 0.5 and x<sup>2</sup> = 0.0625. In general, for 0 &lt; x &lt; 1, √x &gt; x &gt; x<sup>2</sup>.",
"expl": "Numbers between 0 and 1 get SMALLER when squared and BIGGER when square-rooted. This is a classic GRE trap.",
"bn": "0 থেকে 1 এর মধ্যের সংখ্যার বর্গ ছোট হয়, বর্গমূল বড় হয়। তাই √x বড়।",
"ansText": "A",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
0
],
"topic": "Arithmetic",
"sub": "Powers and roots of fractions",
"concept": "For 0 < x < 1: √x > x > x².",
"why": [
"Correct: e.g. x = 0.25 gives 0.5 > 0.0625.",
"Squaring a fraction makes it smaller, so B is smaller.",
"They are equal only at 0 or 1, which are excluded.",
"The order is the same for every x in (0, 1)."
],
"words": [
[
"square root",
"a number that gives the original when multiplied by itself",
"বর্গমূল",
"স্কয়ার রুট"
],
[
"exponent",
"the small raised number showing repeated multiplication",
"ঘাত, সূচক",
"এক্সপোনেন্ট"
],
[
"fraction",
"a part of a whole, written a/b",
"ভগ্নাংশ",
"ফ্র্যাকশন"
]
]
},
{
"id": "Q006",
"sec": "quant",
"diff": 1,
"q": "<table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>The number of positive divisors of 72</td><td>The number of positive divisors of 100</td></tr></table>",
"solve": "72 = 2<sup>3</sup> × 3<sup>2</sup>, so it has (3+1)(2+1) = 12 divisors. 100 = 2<sup>2</sup> × 5<sup>2</sup>, so it has (2+1)(2+1) = 9 divisors.",
"expl": "Rule: write the prime factorization, add 1 to each exponent, and multiply. Faster than listing divisors.",
"bn": "ধনাত্মক উৎপাদক (divisor) এর সংখ্যা: মৌলিক উৎপাদকে ভেঙে প্রতিটি ঘাতের সাথে 1 যোগ করে গুণ করুন। 72 এর 12টি, 100 এর 9টি।",
"ansText": "A",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
0
],
"topic": "Arithmetic",
"sub": "Factors and divisors",
"concept": "If n = pᵃqᵇ…, the number of divisors is (a + 1)(b + 1)….",
"why": [
"Correct: 72 = 2³·3² → 12; 100 = 2²·5² → 9.",
"100 has fewer divisors.",
"12 ≠ 9.",
"Both counts are fixed."
],
"words": [
[
"divisor",
"a number that divides another exactly (same as factor)",
"উৎপাদক, ভাজক",
"ডিভাইজার"
],
[
"prime",
"a number greater than 1 with exactly two divisors, 1 and itself",
"মৌলিক সংখ্যা",
"প্রাইম"
],
[
"positive",
"greater than 0",
"ধনাত্মক",
"পজিটিভ"
]
]
},
{
"id": "Q007",
"sec": "quant",
"diff": 3,
"q": "<table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>The standard deviation of {3, 7, 11, 15, 19}</td><td>The standard deviation of {3, 7, 11, 15, 19, 11}</td></tr></table>",
"solve": "The mean of the first set is 11. Set B adds the value 11, which equals the mean. The sum of squared distances stays the same, but we divide by more numbers, so the standard deviation falls.",
"expl": "Adding a value equal to the mean makes the data more bunched together. You do not need to calculate the actual standard deviation.",
"bn": "দ্বিতীয় সেটে গড়ের (11) সমান একটি মান যোগ হয়েছে। এতে বিস্তার (standard deviation) কমে যায়। তাই A বড়।",
"ansText": "A",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
0
],
"topic": "Data Analysis",
"sub": "Standard deviation",
"concept": "Adding a value equal to the mean makes the data more bunched: standard deviation decreases.",
"why": [
"Correct: the extra 11 equals the mean.",
"B is less spread out.",
"Adding a value changes the SD unless the set is constant.",
"No calculation needed; the effect is always a decrease."
],
"words": [
[
"standard deviation",
"a measure of how spread out the values are",
"আদর্শ বিচ্যুতি",
"স্ট্যান্ডার্ড ডিভিয়েশন"
],
[
"average (arithmetic mean)",
"the sum of the values divided by how many there are",
"গড়",
"অ্যাভারেজ (অ্যারিথমেটিক মিন)"
]
]
},
{
"id": "Q008",
"sec": "quant",
"diff": 2,
"q": "<p>x<sup>2</sup> = 2x</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>x</td><td>1</td></tr></table>",
"solve": "x<sup>2</sup> − 2x = 0, so x(x − 2) = 0, so x = 0 or x = 2. One value is less than 1 and one is greater.",
"expl": "Never divide both sides by x: you would lose the solution x = 0. Factor instead.",
"bn": "x² = 2x হলে x = 0 অথবা x = 2। দুই দিকে x দিয়ে ভাগ করলে x = 0 হারিয়ে যায়, এটি সাধারণ ভুল।",
"ansText": "D",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
3
],
"topic": "Algebra",
"sub": "Quadratic equations",
"concept": "Never divide by a variable that could be 0. Factor: x(x − 2) = 0.",
"why": [
"Only if x = 2.",
"Only if x = 0.",
"x is never 1 here.",
"Correct: x = 0 or x = 2."
],
"words": []
},
{
"id": "Q009",
"sec": "quant",
"diff": 1,
"q": "<p>A fair coin is tossed 6 times.</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>The probability of getting exactly 3 heads</td><td>1/3</td></tr></table>",
"solve": "P = C(6, 3) / 2<sup>6</sup> = 20/64 = 0.3125, and 1/3 ≈ 0.333.",
"expl": "Many people think the 'middle' outcome is very likely, but its probability is only about 31%.",
"bn": "একটি মুদ্রা 6 বার ছোড়া হলো। ঠিক 3 বার হেড আসার সম্ভাবনা 20/64 = 0.3125, যা 1/3 এর চেয়ে ছোট।",
"ansText": "B",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
1
],
"topic": "Data Analysis",
"sub": "Probability",
"concept": "P(exactly k heads in n tosses) = C(n, k)/2ⁿ.",
"why": [
"0.3125 is smaller than 1/3.",
"Correct: 20/64 = 0.3125 < 0.333.",
"They are not equal.",
"Both values are fixed numbers."
],
"words": [
[
"probability",
"how likely an event is, from 0 to 1",
"সম্ভাবনা",
"প্রোবাবিলিটি"
],
[
"combination",
"a selection where order does not matter",
"সমাবেশ",
"কম্বিনেশন"
]
]
},
{
"id": "Q010",
"sec": "quant",
"diff": 1,
"q": "<p>A triangle has sides of length 7, 10 and x.</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>x</td><td>17</td></tr></table>",
"solve": "Triangle inequality: the third side must be less than the sum of the other two, so x &lt; 7 + 10 = 17.",
"expl": "Third side rule: (difference) &lt; x &lt; (sum). Here 3 &lt; x &lt; 17.",
"bn": "ত্রিভুজের যে কোনো দুই বাহুর যোগফল তৃতীয় বাহুর চেয়ে বড়। তাই x অবশ্যই 17 এর চেয়ে ছোট।",
"ansText": "B",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
1
],
"topic": "Geometry",
"sub": "Triangles",
"concept": "Triangle inequality: |a − b| < third side < a + b.",
"why": [
"x can never reach 17.",
"Correct: x < 17 always.",
"x = 17 would make a flat 'triangle'.",
"Every allowed x is below 17."
],
"words": []
},
{
"id": "Q011",
"sec": "quant",
"diff": 2,
"q": "<table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>0.1% of 0.1% of 1,000,000</td><td>1</td></tr></table>",
"solve": "0.1% = 0.001. So 0.001 × 0.001 × 1,000,000 = 10<sup>−3</sup> × 10<sup>−3</sup> × 10<sup>6</sup> = 1.",
"expl": "Change percents to decimals or powers of 10 first. Do not confuse 0.1% (= 0.001) with 0.1.",
"bn": "0.1% মানে 0.001, 1% নয়। দশের ঘাত দিয়ে হিসাব করলে ফল ঠিক 1।",
"ansText": "C",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
2
],
"topic": "Arithmetic",
"sub": "Percents",
"concept": "p% = p/100. 0.1% = 0.001 = 10⁻³.",
"why": [
"A equals 1 exactly.",
"A equals 1 exactly.",
"Correct: 10⁻³ × 10⁻³ × 10⁶ = 1.",
"It is a fixed calculation."
],
"words": [
[
"percent",
"out of 100",
"শতাংশ",
"পারসেন্ট"
]
]
},
{
"id": "Q012",
"sec": "quant",
"diff": 1,
"q": "<p>a &gt; b &gt; 0</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>(a + 1)/(b + 1)</td><td>a/b</td></tr></table>",
"solve": "Try a = 2, b = 1: (a+1)/(b+1) = 3/2 and a/b = 2. In general (a+1)/(b+1) − a/b = (b − a)/(b(b+1)) &lt; 0 because b &lt; a.",
"expl": "Adding the same positive number to top and bottom pulls a fraction toward 1. A fraction bigger than 1 gets smaller.",
"bn": "লব ও হর দুটোতেই 1 যোগ করলে ভগ্নাংশটি 1 এর দিকে সরে আসে। a/b > 1, তাই নতুন ভগ্নাংশ ছোট হয়।",
"ansText": "B",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
1
],
"topic": "Arithmetic",
"sub": "Fractions",
"concept": "Adding the same positive number to the top and bottom moves a fraction toward 1.",
"why": [
"A fraction above 1 gets smaller, not bigger.",
"Correct: e.g. 3/2 < 2/1.",
"They are equal only if a = b, which is not allowed.",
"The direction is always the same when a > b > 0."
],
"words": [
[
"fraction",
"a part of a whole, written a/b",
"ভগ্নাংশ",
"ফ্র্যাকশন"
],
[
"numerator",
"the top number of a fraction",
"লব",
"নিউমারেটর"
],
[
"denominator",
"the bottom number of a fraction",
"হর",
"ডিনমিনেটর"
]
]
},
{
"id": "Q013",
"sec": "quant",
"diff": 3,
"q": "<p>The price of an item is increased by 20%, and then the new price is decreased by 20%.</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>The final price</td><td>96% of the original price</td></tr></table>",
"solve": "Final = original × 1.20 × 0.80 = original × 0.96.",
"expl": "Successive percent changes MULTIPLY, they do not add. +20% then −20% is not 0% change; it is a 4% loss.",
"bn": "দাম প্রথমে 20% বাড়ল, পরে নতুন দাম থেকে 20% কমল। মোট গুণফল 1.2 × 0.8 = 0.96, অর্থাৎ মূল দামের 96%।",
"ansText": "C",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
2
],
"topic": "Arithmetic",
"sub": "Percent change",
"concept": "Successive changes multiply: ×1.2 then ×0.8 = ×0.96.",
"why": [
"Final price is exactly 96%.",
"Final price is exactly 96%.",
"Correct: 1.2 × 0.8 = 0.96.",
"It does not depend on the original price."
],
"words": [
[
"percent",
"out of 100",
"শতাংশ",
"পারসেন্ট"
]
]
},
{
"id": "Q014",
"sec": "quant",
"diff": 2,
"q": "<p>Line k in the xy-plane passes through the points (2, 3) and (5, −3).</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>The x-intercept of line k</td><td>3.5</td></tr></table>",
"solve": "Slope = (−3 − 3)/(5 − 2) = −2. Line: y − 3 = −2(x − 2). Put y = 0: −3 = −2x + 4, so x = 3.5.",
"expl": "x-intercept means the point where y = 0. Find the slope first, then use point-slope form.",
"bn": "x-ছেদক (x-intercept) হলো যেখানে রেখাটি x অক্ষকে ছেদ করে, অর্থাৎ y = 0। ঢাল −2 বের করে হিসাব করলে x = 3.5।",
"ansText": "C",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
2
],
"topic": "Algebra",
"sub": "Coordinate geometry",
"concept": "Slope m = (y₂ − y₁)/(x₂ − x₁). x-intercept: set y = 0.",
"why": [
"Both are 3.5.",
"Both are 3.5.",
"Correct: slope −2, y = 0 at x = 3.5.",
"The line is fully fixed by two points."
],
"words": [
[
"slope",
"steepness of a line: rise ÷ run",
"ঢাল",
"স্লোপ"
],
[
"intercept",
"where a line crosses an axis",
"ছেদক",
"ইন্টারসেপ্ট"
],
[
"coordinate plane",
"the xy-plane with x- and y-axes",
"স্থানাঙ্ক তল",
"কোঅর্ডিনেট প্লেন"
]
]
},
{
"id": "Q015",
"sec": "quant",
"diff": 3,
"q": "<p>x and y are positive numbers and x + y = 10.</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>xy</td><td>25</td></tr></table>",
"solve": "The product is largest when x = y = 5, giving xy = 25. Any other pair gives less, for example 1 × 9 = 9.",
"expl": "B is the maximum of A, but A can also equal B. 'Less than or equal' cannot be decided, so D.",
"bn": "x + y = 10 হলে xy সর্বোচ্চ 25 (যখন x = y = 5)। xy কখনো 25 এর সমান, কখনো ছোট, তাই নির্ধারণ করা যায় না।",
"ansText": "D",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
3
],
"topic": "Algebra",
"sub": "Maximum of a product",
"concept": "With x + y fixed, xy is largest when x = y (here 5 × 5 = 25).",
"why": [
"xy can never exceed 25.",
"Not always: xy = 25 when x = y = 5.",
"Only when x = y = 5.",
"Correct: xy ≤ 25, sometimes equal, sometimes less."
],
"words": [
[
"positive",
"greater than 0",
"ধনাত্মক",
"পজিটিভ"
]
]
},
{
"id": "Q016",
"sec": "quant",
"diff": 2,
"q": "<p>If 2<sup>x</sup> · 4<sup>x+1</sup> = 8<sup>3</sup>, what is the value of x?</p>",
"solve": "Write everything as a power of 2: 2<sup>x</sup> · 2<sup>2x+2</sup> = 2<sup>9</sup>. So 3x + 2 = 9 and x = 7/3.",
"expl": "When the bases are different powers of one number, rewrite them with the same base, then set the exponents equal.",
"bn": "সব কিছু 2 এর ঘাতে লিখে ঘাত সমান করুন: 3x + 2 = 9, তাই x = 7/3।",
"ansText": "B",
"kind": "mc",
"opts": [
"2",
"7/3",
"3",
"11/3",
"9/2"
],
"ans": [
1
],
"topic": "Arithmetic",
"sub": "Exponents",
"concept": "Write everything as a power of the same base, then equate exponents.",
"why": [
"2 gives 2^(3·2+2) = 2⁸ ≠ 2⁹.",
"Correct: 3x + 2 = 9 → x = 7/3.",
"3 gives 2¹¹, too big.",
"11/3 would need 3x + 2 = 13.",
"9/2 does not satisfy 3x + 2 = 9."
],
"words": [
[
"exponent",
"the small raised number showing repeated multiplication",
"ঘাত, সূচক",
"এক্সপোনেন্ট"
]
]
},
{
"id": "Q017",
"sec": "quant",
"diff": 1,
"q": "<p>The average (arithmetic mean) of 5 numbers is 18. When one of the numbers is removed, the average of the remaining 4 numbers is 16. What number was removed?</p>",
"solve": "Sum of 5 numbers = 5 × 18 = 90. Sum of 4 numbers = 4 × 16 = 64. Removed number = 90 − 64 = 26.",
"expl": "For average problems, always work with the SUM (sum = average × count).",
"bn": "5টি সংখ্যার গড় 18, একটি বাদ দিলে 4টির গড় 16। মোট যোগফল থেকে হিসাব করলে বাদ দেওয়া সংখ্যা 26।",
"ansText": "D",
"kind": "mc",
"opts": [
"2",
"16",
"18",
"26",
"34"
],
"ans": [
3
],
"topic": "Data Analysis",
"sub": "Mean",
"concept": "Sum = average × count. Removed value = old sum − new sum.",
"why": [
"2 is the difference of the averages, not of the sums.",
"16 is the new average, not the removed number.",
"18 is the old average.",
"Correct: 90 − 64 = 26.",
"34 does not match 90 − 64."
],
"words": [
[
"average (arithmetic mean)",
"the sum of the values divided by how many there are",
"গড়",
"অ্যাভারেজ (অ্যারিথমেটিক মিন)"
]
]
},
{
"id": "Q018",
"sec": "quant",
"diff": 2,
"q": "<p>Pipe A can fill a tank in 6 hours and pipe B can fill it in 9 hours. Drain C can empty the full tank in 12 hours. If all three are opened together on an empty tank, how many hours will it take to fill the tank?</p>",
"solve": "Rate = 1/6 + 1/9 − 1/12 = (6 + 4 − 3)/36 = 7/36 tank per hour. Time = 36/7 hours (about 5.14 hours).",
"expl": "Add the RATES (work per hour), never the times. A drain has a negative rate.",
"bn": "দুটি নল ট্যাংক ভরে, একটি নালা খালি করে। প্রতি ঘণ্টার হার যোগ-বিয়োগ করুন: 7/36, তাই সময় 36/7 ঘণ্টা।",
"ansText": "B",
"kind": "mc",
"opts": [
"4",
"36/7",
"6",
"36/5",
"9"
],
"ans": [
1
],
"topic": "Algebra",
"sub": "Work and rates",
"concept": "Add rates (jobs per hour); a drain has a negative rate. Time = 1 ÷ total rate.",
"why": [
"4 is too fast even without the drain (that would be 3.6).",
"Correct: 1/6 + 1/9 − 1/12 = 7/36 → 36/7 h.",
"6 is pipe A alone; the drain slows it.",
"36/5 uses the wrong combined rate.",
"9 is pipe B alone."
],
"words": [
[
"rate",
"amount per unit of time",
"হার",
"রেট"
]
]
},
{
"id": "Q019",
"sec": "quant",
"diff": 2,
"q": "<p>How many integers from 1 to 300, inclusive, are divisible by 4 or 6?</p>",
"solve": "Divisible by 4: 75. Divisible by 6: 50. Divisible by both (that is, by 12): 25. Total = 75 + 50 − 25 = 100.",
"expl": "Inclusion-exclusion: add the two groups, then subtract the overlap once. The overlap uses the LCM (12), not 24.",
"bn": "1 থেকে 300 পর্যন্ত 4 অথবা 6 দিয়ে বিভাজ্য সংখ্যা। দুই দলের যোগফল থেকে সাধারণ অংশ (12 দিয়ে বিভাজ্য) একবার বাদ দিন।",
"ansText": "C",
"kind": "mc",
"opts": [
"50",
"75",
"100",
"125",
"150"
],
"ans": [
2
],
"topic": "Data Analysis",
"sub": "Counting with overlaps",
"concept": "|A or B| = |A| + |B| − |A and B|. Overlap uses the LCM.",
"why": [
"50 counts only multiples of 6.",
"75 counts only multiples of 4.",
"Correct: 75 + 50 − 25 = 100.",
"125 forgets to subtract the overlap.",
"150 adds the overlap instead of subtracting."
],
"words": [
[
"multiple",
"the result of multiplying a number by an integer",
"গুণিতক",
"মাল্টিপল"
],
[
"inclusive",
"including both end numbers",
"দুই প্রান্তসহ",
"ইনক্লুসিভ"
],
[
"least common multiple",
"the smallest number both numbers divide",
"লঘিষ্ঠ সাধারণ গুণিতক (লসাগু)",
"লিস্ট কমন মাল্টিপল"
]
]
},
{
"id": "Q020",
"sec": "quant",
"diff": 2,
"q": "<p>A committee of 3 people is chosen from 5 men and 4 women. How many different committees include at least one woman?</p>",
"solve": "All committees: C(9, 3) = 84. Committees with no woman (all men): C(5, 3) = 10. At least one woman: 84 − 10 = 74.",
"expl": "'At least one' problems are easiest as: total minus 'none'.",
"bn": "5 জন পুরুষ ও 4 জন নারী থেকে 3 জনের কমিটি, যেখানে অন্তত একজন নারী। মোট থেকে 'কোনো নারী নেই' বাদ দিন: 84 − 10 = 74।",
"ansText": "C",
"kind": "mc",
"opts": [
"40",
"64",
"74",
"80",
"84"
],
"ans": [
2
],
"topic": "Data Analysis",
"sub": "Combinations",
"concept": "'At least one' = total − 'none'. C(n, k) = n!/(k!(n − k)!).",
"why": [
"40 counts only committees with exactly one woman.",
"64 does not come from a valid count.",
"Correct: 84 − 10 = 74.",
"80 subtracts the wrong group.",
"84 is all committees, including all-men ones."
],
"words": [
[
"combination",
"a selection where order does not matter",
"সমাবেশ",
"কম্বিনেশন"
]
]
},
{
"id": "Q021",
"sec": "quant",
"diff": 2,
"q": "<p>A car travels from Town P to Town Q at 40 miles per hour and returns along the same road at 60 miles per hour. What is the average speed for the whole trip, in miles per hour?</p>",
"solve": "Let the distance be 120 miles. Time going = 3 h, time back = 2 h. Average speed = 240/5 = 48.",
"expl": "Average speed = total distance ÷ total time. It is NOT the simple average 50. Picking a convenient distance (LCM of speeds) makes it easy.",
"bn": "যাওয়া 40 mph, ফেরা 60 mph। গড় গতি = মোট দূরত্ব ÷ মোট সময় = 48, সরল গড় 50 নয়।",
"ansText": "B",
"kind": "mc",
"opts": [
"45",
"48",
"50",
"52",
"55"
],
"ans": [
1
],
"topic": "Algebra",
"sub": "Rates (average speed)",
"concept": "Average speed = total distance ÷ total time. For equal distances: 2ab/(a + b).",
"why": [
"45 is not the harmonic mean.",
"Correct: 2·40·60/100 = 48.",
"50 is the simple average, a trap.",
"52 is too high.",
"55 is too high."
],
"words": [
[
"rate",
"amount per unit of time",
"হার",
"রেট"
],
[
"average (arithmetic mean)",
"the sum of the values divided by how many there are",
"গড়",
"অ্যাভারেজ (অ্যারিথমেটিক মিন)"
]
]
},
{
"id": "Q022",
"sec": "quant",
"diff": 1,
"q": "<p>The two legs of a right triangle are in the ratio 3 : 4, and the hypotenuse is 25. What is the area of the triangle?</p>",
"solve": "The sides are 3k, 4k, 5k with 5k = 25, so k = 5. Legs are 15 and 20. Area = (1/2)(15)(20) = 150.",
"expl": "Know the common right triangles: 3-4-5, 5-12-13, 8-15-17 and their multiples.",
"bn": "সমকোণী ত্রিভুজের দুই বাহুর অনুপাত 3:4 এবং অতিভুজ 25। বাহু 15 ও 20, ক্ষেত্রফল 150।",
"ansText": "C",
"kind": "mc",
"opts": [
"75",
"120",
"150",
"300",
"600"
],
"ans": [
2
],
"topic": "Geometry",
"sub": "Right triangles",
"concept": "3-4-5 scaled: legs 15 and 20. Area = ½ × base × height.",
"why": [
"75 halves the area twice.",
"120 is not ½ × 15 × 20.",
"Correct: ½ × 15 × 20 = 150.",
"300 forgets the ½.",
"600 multiplies the wrong sides."
],
"words": [
[
"right triangle",
"a triangle with a 90° angle",
"সমকোণী ত্রিভুজ",
"রাইট ট্রায়াঙ্গল"
],
[
"hypotenuse",
"the longest side of a right triangle",
"অতিভুজ",
"হাইপটেনিউজ"
],
[
"ratio",
"a comparison of two amounts, a : b",
"অনুপাত",
"রেশিও"
],
[
"area",
"the space inside a flat shape",
"ক্ষেত্রফল",
"এরিয়া"
]
]
},
{
"id": "Q023",
"sec": "quant",
"diff": 2,
"q": "<p>In the xy-plane, what is the radius of the circle x<sup>2</sup> + y<sup>2</sup> − 6x + 8y = 0?</p>",
"solve": "Complete the square: (x − 3)<sup>2</sup> + (y + 4)<sup>2</sup> = 9 + 16 = 25. Radius = √25 = 5.",
"expl": "The answer 25 is a trap: 25 is r<sup>2</sup>, not r.",
"bn": "বর্গ সম্পূর্ণ করে বৃত্তের সমীকরণ বানান। ডান পাশে 25 হলো ব্যাসার্ধের বর্গ, তাই ব্যাসার্ধ 5।",
"ansText": "C",
"kind": "mc",
"opts": [
"3",
"4",
"5",
"7",
"25"
],
"ans": [
2
],
"topic": "Algebra",
"sub": "Circle equations",
"concept": "Complete the square: (x − h)² + (y − k)² = r².",
"why": [
"3 is the x-coordinate of the center.",
"4 is the y-distance of the center.",
"Correct: r² = 25 → r = 5.",
"7 is 3 + 4, not a radius.",
"25 is r², not r."
],
"words": [
[
"radius",
"distance from the center of a circle to its edge",
"ব্যাসার্ধ",
"রেডিয়াস"
],
[
"coordinate plane",
"the xy-plane with x- and y-axes",
"স্থানাঙ্ক তল",
"কোঅর্ডিনেট প্লেন"
]
]
},
{
"id": "Q024",
"sec": "quant",
"diff": 1,
"q": "<p>What is the sum of all integers from 51 to 150, inclusive?</p>",
"solve": "Number of terms = 150 − 51 + 1 = 100. Average term = (51 + 150)/2 = 100.5. Sum = 100 × 100.5 = 10,050.",
"expl": "Sum of evenly spaced numbers = (number of terms) × (first + last)/2. Remember the '+1' when counting terms.",
"bn": "51 থেকে 150 পর্যন্ত সব পূর্ণসংখ্যার যোগফল। পদ সংখ্যা 100, গড় 100.5, যোগফল 10,050।",
"ansText": "C",
"kind": "mc",
"opts": [
"9,950",
"10,000",
"10,050",
"10,100",
"20,100"
],
"ans": [
2
],
"topic": "Arithmetic",
"sub": "Sums of sequences",
"concept": "Sum = number of terms × (first + last)/2. Terms from a to b: b − a + 1.",
"why": [
"9,950 uses 99 terms.",
"10,000 uses the wrong average.",
"Correct: 100 × 100.5 = 10,050.",
"10,100 uses 101 terms.",
"20,100 is a different sum."
],
"words": [
[
"sequence",
"an ordered list of numbers",
"অনুক্রম, ধারা",
"সিকোয়েন্স"
],
[
"inclusive",
"including both end numbers",
"দুই প্রান্তসহ",
"ইনক্লুসিভ"
],
[
"integer",
"a whole number: ..., −2, −1, 0, 1, 2, ...",
"পূর্ণসংখ্যা",
"ইন্টিজার"
]
]
},
{
"id": "Q025",
"sec": "quant",
"diff": 2,
"q": "<p>How many integers x satisfy |2x − 5| &lt; 7?</p>",
"solve": "−7 &lt; 2x − 5 &lt; 7, so −2 &lt; 2x &lt; 12, so −1 &lt; x &lt; 6. Integers: 0, 1, 2, 3, 4, 5, which is 6 integers.",
"expl": "Turn an absolute value inequality '|A| &lt; k' into '−k &lt; A &lt; k'. Watch the strict signs at the ends.",
"bn": "পরম মানের অসমতা ভেঙে −1 < x < 6 পাওয়া যায়। এর মধ্যে পূর্ণসংখ্যা 0 থেকে 5, মোট 6টি।",
"ansText": "B",
"kind": "mc",
"opts": [
"5",
"6",
"7",
"11",
"12"
],
"ans": [
1
],
"topic": "Algebra",
"sub": "Absolute value inequalities",
"concept": "|A| < k ⇔ −k < A < k.",
"why": [
"5 forgets 0.",
"Correct: x = 0, 1, 2, 3, 4, 5.",
"7 includes an endpoint (−1 or 6), but the inequality is strict.",
"11 counts the wrong range.",
"12 counts the wrong range."
],
"words": [
[
"absolute value",
"the distance of a number from 0, always ≥ 0",
"পরম মান",
"অ্যাবসলিউট ভ্যালু"
],
[
"inequality",
"a statement using <, >, ≤ or ≥",
"অসমতা",
"ইনইকুয়ালিটি"
],
[
"integer",
"a whole number: ..., −2, −1, 0, 1, 2, ...",
"পূর্ণসংখ্যা",
"ইন্টিজার"
]
]
},
{
"id": "Q026",
"sec": "quant",
"diff": 2,
"q": "<p>$1,000 is invested at 10% annual interest, compounded every 6 months. What is the value of the investment after 1 year?</p>",
"solve": "Each half year the rate is 5%. Value = 1000 × 1.05<sup>2</sup> = 1000 × 1.1025 = $1,102.50.",
"expl": "Compounding more often gives a bit more than simple interest ($1,100). Divide the annual rate by the number of periods.",
"bn": "বার্ষিক 10% সুদ, প্রতি 6 মাসে চক্রবৃদ্ধি। প্রতি অর্ধবছরে 5%, তাই 1000 × 1.05² = 1102.50 ডলার।",
"ansText": "B",
"kind": "mc",
"opts": [
"$1,100.00",
"$1,102.50",
"$1,105.00",
"$1,110.25",
"$1,210.00"
],
"ans": [
1
],
"topic": "Arithmetic",
"sub": "Compound interest",
"concept": "Value = P(1 + r/n)ⁿᵗ. Semiannual: n = 2.",
"why": [
"$1,100 is simple interest.",
"Correct: 1000 × 1.05² = 1,102.50.",
"$1,105 is not a compound result here.",
"$1,110.25 uses the wrong period.",
"$1,210 is 10% for two years."
],
"words": [
[
"compound interest",
"interest earned on both the money and earlier interest",
"চক্রবৃদ্ধি সুদ",
"কম্পাউন্ড ইন্টারেস্ট"
],
[
"percent",
"out of 100",
"শতাংশ",
"পারসেন্ট"
]
]
},
{
"id": "Q027",
"sec": "quant",
"diff": 2,
"q": "<p>In a class, the ratio of boys to girls is 3 : 5. After 6 more boys join, the numbers of boys and girls become equal. How many students are in the class now?</p>",
"solve": "Boys = 3k, girls = 5k. 3k + 6 = 5k gives k = 3. Now: boys 15, girls 15, total 30.",
"expl": "Answer 24 is the class size BEFORE the boys joined. Read what the question asks: 'now'.",
"bn": "ছেলে:মেয়ে = 3:5। 6 জন ছেলে যোগ দেওয়ার পর সমান হলো। এখন মোট ছাত্র 30 (আগে ছিল 24, সেটি ফাঁদ)।",
"ansText": "B",
"kind": "mc",
"opts": [
"24",
"30",
"32",
"36",
"40"
],
"ans": [
1
],
"topic": "Arithmetic",
"sub": "Ratios",
"concept": "Write the parts as 3k and 5k, then use the new condition.",
"why": [
"24 is the class size before the boys joined.",
"Correct: k = 3, now 15 + 15 = 30.",
"32 does not fit the ratio.",
"36 does not fit.",
"40 does not fit."
],
"words": [
[
"ratio",
"a comparison of two amounts, a : b",
"অনুপাত",
"রেশিও"
]
]
},
{
"id": "Q028",
"sec": "quant",
"diff": 2,
"q": "<p>When the positive integer n is divided by 7, the remainder is 5. What is the remainder when 3n + 4 is divided by 7?</p>",
"solve": "Pick n = 5. Then 3n + 4 = 19 = 2 × 7 + 5, so the remainder is 5. (Check with n = 12: 40 = 5 × 7 + 5.)",
"expl": "For remainder problems, plug in the smallest number that fits the condition.",
"bn": "n কে 7 দিয়ে ভাগ করলে ভাগশেষ 5। n = 5 বসিয়ে দেখুন: 3n + 4 = 19, ভাগশেষ 5।",
"ansText": "D",
"kind": "mc",
"opts": [
"1",
"2",
"4",
"5",
"6"
],
"ans": [
3
],
"topic": "Arithmetic",
"sub": "Remainders",
"concept": "Replace n by the smallest number that fits (here n = 5).",
"why": [
"1 is a calculation slip.",
"2 is a calculation slip.",
"4 adds the 4 without the 3n part.",
"Correct: 19 = 2·7 + 5.",
"6 is a calculation slip."
],
"words": [
[
"remainder",
"what is left over after division",
"ভাগশেষ",
"রিমেইন্ডার"
],
[
"positive",
"greater than 0",
"ধনাত্মক",
"পজিটিভ"
],
[
"integer",
"a whole number: ..., −2, −1, 0, 1, 2, ...",
"পূর্ণসংখ্যা",
"ইন্টিজার"
]
]
},
{
"id": "Q029",
"sec": "quant",
"diff": 2,
"q": "<p>If f(x) = x<sup>2</sup> − 4x, then f(a + 2) =</p>",
"solve": "f(a + 2) = (a + 2)<sup>2</sup> − 4(a + 2) = a<sup>2</sup> + 4a + 4 − 4a − 8 = a<sup>2</sup> − 4.",
"expl": "Replace every x with (a + 2), using brackets. Check by putting a = 0: f(2) = 4 − 8 = −4, and a<sup>2</sup> − 4 = −4. Correct.",
"bn": "ফাংশনে প্রতিটি x এর জায়গায় (a + 2) বসান। সরল করলে a² − 4।",
"ansText": "A",
"kind": "mc",
"opts": [
"a<sup>2</sup> − 4",
"a<sup>2</sup> − 4a + 4",
"a<sup>2</sup> + 4",
"a<sup>2</sup> − 2a",
"a<sup>2</sup> − 8"
],
"ans": [
0
],
"topic": "Algebra",
"sub": "Functions",
"concept": "Replace every x with (a + 2), using brackets, then simplify.",
"why": [
"Correct: a² + 4a + 4 − 4a − 8 = a² − 4.",
"(a − 2)² is a different expression.",
"Sign error on the constant.",
"Drops the a² + 4a correctly but mishandles −4a.",
"Wrong constant."
],
"words": [
[
"function",
"a rule that gives one output for each input",
"ফাংশন, অপেক্ষক",
"ফাংশন"
]
]
},
{
"id": "Q030",
"sec": "quant",
"diff": 1,
"q": "<p>Two fair six-sided dice are rolled. What is the probability that the sum is 8?</p>",
"solve": "Pairs with sum 8: (2,6), (3,5), (4,4), (5,3), (6,2), which is 5 out of 36.",
"expl": "Order matters with two dice: (2,6) and (6,2) are different outcomes, but (4,4) counts once.",
"bn": "দুটি ছক্কা নিক্ষেপে যোগফল 8 হওয়ার সম্ভাবনা। অনুকূল ফল 5টি, মোট 36টি, তাই 5/36।",
"ansText": "B",
"kind": "mc",
"opts": [
"1/9",
"5/36",
"1/6",
"7/36",
"2/9"
],
"ans": [
1
],
"topic": "Data Analysis",
"sub": "Probability with dice",
"concept": "Count ordered pairs out of 36.",
"why": [
"1/9 = 4/36 misses one pair.",
"Correct: 5/36.",
"1/6 is the chance of a sum of 7.",
"7/36 counts too many pairs.",
"2/9 = 8/36 double-counts."
],
"words": [
[
"probability",
"how likely an event is, from 0 to 1",
"সম্ভাবনা",
"প্রোবাবিলিটি"
]
]
},
{
"id": "Q031",
"sec": "quant",
"diff": 3,
"q": "<p>x is an integer and 2 &lt; |x − 3| ≤ 4. Which of the following could be the value of x? Select ALL that apply.</p>",
"solve": "|x − 3| can be 3 or 4. So x − 3 = ±3 or ±4, giving x = 6, 0, 7, −1.",
"expl": "|x − 3| is the distance from x to 3 on the number line. We need distance 3 or 4 on each side.",
"bn": "x থেকে 3 এর দূরত্ব 2 এর বেশি কিন্তু সর্বোচ্চ 4। পূর্ণসংখ্যা x = −1, 0, 6, 7।",
"ansText": "B, C, E, F",
"kind": "ma",
"opts": [
"−2",
"−1",
"0",
"1",
"6",
"7",
"8"
],
"ans": [
1,
2,
4,
5
],
"topic": "Algebra",
"sub": "Absolute value",
"concept": "|x − 3| is the distance from x to 3.",
"why": [
"−2 is 5 away from 3, more than 4.",
"Correct: distance 4.",
"Correct: distance 3.",
"1 is only 2 away; we need more than 2.",
"Correct: distance 3.",
"Correct: distance 4.",
"8 is 5 away."
],
"words": [
[
"absolute value",
"the distance of a number from 0, always ≥ 0",
"পরম মান",
"অ্যাবসলিউট ভ্যালু"
],
[
"integer",
"a whole number: ..., −2, −1, 0, 1, 2, ...",
"পূর্ণসংখ্যা",
"ইন্টিজার"
]
]
},
{
"id": "Q032",
"sec": "quant",
"diff": 2,
"q": "<p>Which of the following are factors of N = 2<sup>4</sup> × 3<sup>2</sup> × 5? Select ALL that apply.</p>",
"solve": "12 = 2<sup>2</sup>·3 ✓, 25 = 5<sup>2</sup> ✗ (only one 5), 40 = 2<sup>3</sup>·5 ✓, 45 = 3<sup>2</sup>·5 ✓, 64 = 2<sup>6</sup> ✗ (only four 2s), 90 = 2·3<sup>2</sup>·5 ✓, 144 = 2<sup>4</sup>·3<sup>2</sup> ✓.",
"expl": "A number is a factor if each of its prime powers is not larger than the power in N.",
"bn": "N এর উৎপাদক কোনগুলো? প্রতিটি সংখ্যার মৌলিক উৎপাদকের ঘাত N এর ঘাতের চেয়ে বেশি হতে পারবে না।",
"ansText": "A, C, D, F, G",
"kind": "ma",
"opts": [
"12",
"25",
"40",
"45",
"64",
"90",
"144"
],
"ans": [
0,
2,
3,
5,
6
],
"topic": "Arithmetic",
"sub": "Factors",
"concept": "d divides N if each prime power in d is at most the power in N (2⁴·3²·5).",
"why": [
"Correct: 2²·3.",
"25 needs 5², N has only one 5.",
"Correct: 2³·5.",
"Correct: 3²·5.",
"64 needs 2⁶, N has 2⁴.",
"Correct: 2·3²·5.",
"Correct: 2⁴·3²."
],
"words": [
[
"factor",
"a number that divides another with no remainder",
"উৎপাদক",
"ফ্যাক্টর"
],
[
"prime",
"a number greater than 1 with exactly two divisors, 1 and itself",
"মৌলিক সংখ্যা",
"প্রাইম"
],
[
"exponent",
"the small raised number showing repeated multiplication",
"ঘাত, সূচক",
"এক্সপোনেন্ট"
]
]
},
{
"id": "Q033",
"sec": "quant",
"diff": 3,
"q": "<p>Two sides of a triangle have lengths 5 and 9. Which of the following could be the perimeter of the triangle? Select ALL that apply.</p>",
"solve": "Third side x: 9 − 5 &lt; x &lt; 9 + 5, so 4 &lt; x &lt; 14. Perimeter = 14 + x is between 18 and 28, not including the ends.",
"expl": "The side length does not have to be an integer, so any value strictly between 18 and 28 works.",
"bn": "ত্রিভুজের দুই বাহু 5 ও 9। তৃতীয় বাহু 4 থেকে 14 এর মধ্যে, তাই পরিসীমা 18 থেকে 28 এর মধ্যে (সীমা বাদে)।",
"ansText": "B, C, D",
"kind": "ma",
"opts": [
"18",
"19",
"23",
"27",
"28",
"30"
],
"ans": [
1,
2,
3
],
"topic": "Geometry",
"sub": "Triangle inequality",
"concept": "Third side x: 4 < x < 14, so perimeter 14 + x is between 18 and 28.",
"why": [
"18 needs x = 4: a flat triangle.",
"Correct: x = 5.",
"Correct: x = 9.",
"Correct: x = 13.",
"28 needs x = 14: flat.",
"30 needs x = 16: too long."
],
"words": [
[
"perimeter",
"the total length around a shape",
"পরিসীমা",
"পেরিমিটার"
]
]
},
{
"id": "Q034",
"sec": "quant",
"diff": 3,
"q": "<p>If xy &lt; 0 and x &gt; y, which of the following MUST be true? Select ALL that apply.</p>",
"solve": "xy &lt; 0 means x and y have opposite signs. Since x &gt; y, x is positive and y is negative. A, B, D, E follow. C and F fail for x = 1, y = −5.",
"expl": "'Must be true' means true in EVERY case. One counterexample removes a choice.",
"bn": "xy ঋণাত্মক মানে x ও y বিপরীত চিহ্নের। x > y, তাই x ধনাত্মক, y ঋণাত্মক। কোনগুলো সবসময় সত্য তা বাছুন।",
"ansText": "A, B, D, E",
"kind": "ma",
"opts": [
"x &gt; 0",
"y &lt; 0",
"x<sup>2</sup> &gt; y<sup>2</sup>",
"x − y &gt; 0",
"x/y &lt; 0",
"x + y &gt; 0"
],
"ans": [
0,
1,
3,
4
],
"topic": "Algebra",
"sub": "Signs and inequalities",
"concept": "xy < 0 → opposite signs; x > y → x positive, y negative.",
"why": [
"Correct.",
"Correct.",
"Fails for x = 1, y = −5.",
"Correct: positive minus negative.",
"Correct: opposite signs.",
"Fails for x = 1, y = −5."
],
"words": [
[
"inequality",
"a statement using <, >, ≤ or ≥",
"অসমতা",
"ইনইকুয়ালিটি"
],
[
"positive",
"greater than 0",
"ধনাত্মক",
"পজিটিভ"
],
[
"negative",
"less than 0",
"ঋণাত্মক",
"নেগেটিভ"
]
]
},
{
"id": "Q035",
"sec": "quant",
"diff": 3,
"q": "<p>The list 2, 4, 4, 5, 7, 9, x has a median of 5. Which of the following could be the value of x? Select ALL that apply.</p>",
"solve": "With 7 numbers, the median is the 4th in order. If x ≥ 5, the order starts 2, 4, 4, 5, so the median is 5. If x &lt; 5, the 4th number is 4 or x, not 5.",
"expl": "Always sort the list again after adding the new value.",
"bn": "7টি সংখ্যার মধ্যমা (median) হলো সাজানোর পর চতুর্থটি। x ≥ 5 হলে মধ্যমা 5 থাকে।",
"ansText": "C, D, E",
"kind": "ma",
"opts": [
"3",
"4.5",
"5",
"6",
"12"
],
"ans": [
2,
3,
4
],
"topic": "Data Analysis",
"sub": "Median",
"concept": "With 7 numbers, the median is the 4th after sorting.",
"why": [
"With 3 the median is 4.",
"With 4.5 the median is 4.5.",
"Correct: median 5.",
"Correct: median stays 5.",
"Correct: median stays 5."
],
"words": [
[
"median",
"the middle value after sorting",
"মধ্যমা",
"মিডিয়ান"
]
]
},
{
"id": "Q036",
"sec": "quant",
"diff": 2,
"q": "<p>Which of the following are greater than 1/3? Select ALL that apply.</p>",
"solve": "1/3 ≈ 0.3333. Values: 0.33, 0.3125, 0.35, 0.316, 0.36, 0.345. Greater: 7/20, (0.6)<sup>2</sup>, 1/2.9.",
"expl": "Turn every choice into a decimal. 1/2.9 &gt; 1/3 because the bottom is smaller.",
"bn": "কোন সংখ্যাগুলো 1/3 (≈ 0.333) এর চেয়ে বড়? সবগুলোকে দশমিকে রূপান্তর করে তুলনা করুন।",
"ansText": "C, E, F",
"kind": "ma",
"opts": [
"0.33",
"5/16",
"7/20",
"√0.1",
"(0.6)<sup>2</sup>",
"1/2.9"
],
"ans": [
2,
4,
5
],
"topic": "Arithmetic",
"sub": "Fractions and decimals",
"concept": "Convert to decimals: 1/3 ≈ 0.3333.",
"why": [
"0.33 is just below 1/3.",
"5/16 = 0.3125.",
"Correct: 0.35.",
"√0.1 ≈ 0.316.",
"Correct: 0.36.",
"Correct: ≈ 0.345."
],
"words": [
[
"fraction",
"a part of a whole, written a/b",
"ভগ্নাংশ",
"ফ্র্যাকশন"
],
[
"square root",
"a number that gives the original when multiplied by itself",
"বর্গমূল",
"স্কয়ার রুট"
]
]
},
{
"id": "Q037",
"sec": "quant",
"diff": 2,
"q": "<p>If n is an odd integer, which of the following MUST be even? Select ALL that apply.</p>",
"solve": "odd + odd = even, so n<sup>2</sup> + n and n<sup>2</sup> + 1 are even. (n+1)(n+3) is even × even. 3n, n(n+2), 2n+1 are odd.",
"expl": "Test with n = 1: 2, 2, 3, 3, 8, 3. The even ones are the answers.",
"bn": "n বিজোড় হলে কোনগুলো সবসময় জোড়? n = 1 বসিয়ে দ্রুত পরীক্ষা করা যায়।",
"ansText": "A, B, E",
"kind": "ma",
"opts": [
"n<sup>2</sup> + n",
"n<sup>2</sup> + 1",
"3n",
"n(n + 2)",
"(n + 1)(n + 3)",
"2n + 1"
],
"ans": [
0,
1,
4
],
"topic": "Arithmetic",
"sub": "Odd and even",
"concept": "odd + odd = even; odd × odd = odd; even × anything = even.",
"why": [
"Correct: odd + odd.",
"Correct: odd + 1.",
"odd × odd = odd.",
"odd × odd = odd.",
"Correct: even × even.",
"Always odd."
],
"words": [
[
"odd",
"not divisible by 2",
"বিজোড়",
"অড"
],
[
"even",
"divisible by 2",
"জোড়",
"ইভেন"
],
[
"integer",
"a whole number: ..., −2, −1, 0, 1, 2, ...",
"পূর্ণসংখ্যা",
"ইন্টিজার"
]
]
},
{
"id": "Q038",
"sec": "quant",
"diff": 2,
"q": "<p>A rectangle has a perimeter of 20 and its side lengths are integers. Which of the following could be its area? Select ALL that apply.</p>",
"solve": "Length + width = 10. Pairs: (1,9), (2,8), (3,7), (4,6), (5,5) give areas 9, 16, 21, 24, 25.",
"expl": "List all cases when the numbers are small. A square (5 × 5) is also a rectangle.",
"bn": "পরিসীমা 20, বাহুগুলো পূর্ণসংখ্যা। দৈর্ঘ্য + প্রস্থ = 10, সব জোড়া থেকে ক্ষেত্রফল 9, 16, 21, 24, 25।",
"ansText": "A, C, E, F",
"kind": "ma",
"opts": [
"9",
"10",
"16",
"20",
"24",
"25"
],
"ans": [
0,
2,
4,
5
],
"topic": "Geometry",
"sub": "Rectangles",
"concept": "Length + width = 10 with integer sides: list all pairs.",
"why": [
"Correct: 1 × 9.",
"No integer pair gives 10.",
"Correct: 2 × 8.",
"No integer pair gives 20.",
"Correct: 4 × 6.",
"Correct: 5 × 5."
],
"words": [
[
"perimeter",
"the total length around a shape",
"পরিসীমা",
"পেরিমিটার"
],
[
"area",
"the space inside a flat shape",
"ক্ষেত্রফল",
"এরিয়া"
],
[
"integer",
"a whole number: ..., −2, −1, 0, 1, 2, ...",
"পূর্ণসংখ্যা",
"ইন্টিজার"
]
]
},
{
"id": "Q039",
"sec": "quant",
"diff": 1,
"q": "<p>After a 20% discount, a shirt costs $40. What was the original price, in dollars?</p>",
"solve": "0.80 × original = 40, so original = 40 / 0.80 = 50.",
"expl": "The 20% is taken from the ORIGINAL price, so do not add 20% of $40 (that gives the wrong answer $48).",
"bn": "20% ছাড়ের পর দাম 40 ডলার। মূল দামের 80% = 40, তাই মূল দাম 50 ডলার।",
"ansText": "50",
"kind": "ne",
"val": 50.0,
"unit": "",
"topic": "Arithmetic",
"sub": "Percent (discount)",
"concept": "Sale price = original × (1 − discount). Divide to go back.",
"traps": "Common trap: 40 × 1.2 = 48 (wrong base).",
"words": [
[
"discount",
"a reduction in price",
"মূল্যছাড়",
"ডিসকাউন্ট"
],
[
"percent",
"out of 100",
"শতাংশ",
"পারসেন্ট"
]
]
},
{
"id": "Q040",
"sec": "quant",
"diff": 2,
"q": "<p>If 3/x + 3/(2x) = 1, what is the value of x?</p>",
"solve": "3/x = 6/(2x). So 6/(2x) + 3/(2x) = 9/(2x) = 1, so 2x = 9 and x = 4.5.",
"expl": "Use a common denominator, then cross multiply.",
"bn": "সাধারণ হর নিয়ে যোগ করুন: 9/(2x) = 1, তাই x = 4.5।",
"ansText": "4.5 (or 9/2)",
"kind": "ne",
"val": 4.5,
"unit": "",
"topic": "Algebra",
"sub": "Linear equations",
"concept": "Use a common denominator: 3/x = 6/(2x).",
"traps": "Trap: adding to get 6/(3x).",
"words": []
},
{
"id": "Q041",
"sec": "quant",
"diff": 1,
"q": "<p>The sequence is defined by a<sub>n</sub> = 3 · 2<sup>n−1</sup> for n ≥ 1. What is the sum of the first 6 terms?</p>",
"solve": "Terms: 3, 6, 12, 24, 48, 96. Sum = 189. Or: 3(2<sup>6</sup> − 1) = 3 × 63 = 189.",
"expl": "Geometric sum formula: a(r<sup>n</sup> − 1)/(r − 1). With only 6 terms, listing is also quick.",
"bn": "গুণোত্তর ধারার প্রথম 6টি পদের যোগফল: 3 + 6 + 12 + 24 + 48 + 96 = 189।",
"ansText": "189",
"kind": "ne",
"val": 189.0,
"unit": "",
"topic": "Algebra",
"sub": "Geometric sequences",
"concept": "Sum of first n terms = a(rⁿ − 1)/(r − 1).",
"traps": "Traps: 96 (only the 6th term), 381 (7 terms).",
"words": [
[
"sequence",
"an ordered list of numbers",
"অনুক্রম, ধারা",
"সিকোয়েন্স"
]
]
},
{
"id": "Q042",
"sec": "quant",
"diff": 1,
"q": "<p>What is the distance between the points (−2, 5) and (4, −3) in the xy-plane?</p>",
"solve": "√[(4 − (−2))<sup>2</sup> + (−3 − 5)<sup>2</sup>] = √(36 + 64) = √100 = 10.",
"expl": "Distance formula is just the Pythagorean theorem. 6-8-10 is a 3-4-5 triangle times 2.",
"bn": "দুই বিন্দুর দূরত্ব পিথাগোরাসের উপপাদ্য দিয়ে: √(36 + 64) = 10।",
"ansText": "10",
"kind": "ne",
"val": 10.0,
"unit": "",
"topic": "Algebra",
"sub": "Distance formula",
"concept": "d = √((x₂ − x₁)² + (y₂ − y₁)²).",
"traps": "Trap: 14 (adding 6 + 8 instead of using Pythagoras).",
"words": [
[
"coordinate plane",
"the xy-plane with x- and y-axes",
"স্থানাঙ্ক তল",
"কোঅর্ডিনেট প্লেন"
]
]
},
{
"id": "Q043",
"sec": "quant",
"diff": 1,
"q": "<p>What is the measure, in degrees, of each interior angle of a regular octagon?</p>",
"solve": "Sum of interior angles = (8 − 2) × 180 = 1080. Each angle = 1080 / 8 = 135.",
"expl": "Shortcut: each exterior angle = 360/8 = 45, so each interior angle = 180 − 45 = 135.",
"bn": "সুষম অষ্টভুজের প্রতিটি অন্তঃকোণ কত ডিগ্রি? মোট অন্তঃকোণ 1080, তাই প্রতিটি 135°।",
"ansText": "135",
"kind": "ne",
"val": 135.0,
"unit": "",
"topic": "Geometry",
"sub": "Polygons",
"concept": "Sum of interior angles = (n − 2) × 180°; each exterior angle = 360°/n.",
"traps": "Traps: 1080 (the sum), 45 (the exterior angle).",
"words": [
[
"regular polygon",
"a shape with all sides and angles equal",
"সুষম বহুভুজ",
"রেগুলার পলিগন"
],
[
"interior angle",
"an angle inside a polygon",
"অন্তঃকোণ",
"ইন্টেরিয়র অ্যাঙ্গেল"
]
]
},
{
"id": "Q044",
"sec": "quant",
"diff": 2,
"q": "<p>A bag has 4 red and 6 blue marbles. Two marbles are drawn at random without replacement. What is the probability that both are red? Give your answer as a fraction.</p>",
"solve": "P = (4/10) × (3/9) = 12/90 = 2/15.",
"expl": "'Without replacement' means the second draw has one fewer red and one fewer marble in total. On the GRE a fraction answer need not be reduced.",
"bn": "4টি লাল ও 6টি নীল মার্বেল থেকে ফেরত না দিয়ে 2টি তোলা হলো। দুটোই লাল হওয়ার সম্ভাবনা 2/15।",
"ansText": "2/15 (or 12/90)",
"kind": "frac",
"val": 0.13333333333333333,
"unit": "",
"topic": "Data Analysis",
"sub": "Probability without replacement",
"concept": "Multiply the chances step by step, reducing both counts.",
"traps": "Trap: 4/25 (with replacement).",
"words": [
[
"probability",
"how likely an event is, from 0 to 1",
"সম্ভাবনা",
"প্রোবাবিলিটি"
]
]
},
{
"id": "Q045",
"sec": "quant",
"diff": 2,
"q": "<p>A 20-liter solution is 30% salt. How many liters of pure water must be added to make the solution 20% salt?</p>",
"solve": "Salt = 0.30 × 20 = 6 liters, and it does not change. 6 / (20 + w) = 0.20, so 20 + w = 30 and w = 10.",
"expl": "In mixture problems, find the part that stays the same (here, the salt).",
"bn": "20 লিটার দ্রবণে 30% লবণ। কত লিটার পানি মেশালে 20% হবে? লবণের পরিমাণ (6 লিটার) স্থির থাকে, তাই 10 লিটার।",
"ansText": "10",
"kind": "ne",
"val": 10.0,
"unit": "",
"topic": "Algebra",
"sub": "Mixtures",
"concept": "The amount of the dissolved part stays the same when water is added.",
"traps": "Trap: 30 (total final volume, not water added).",
"words": [
[
"solution (mixture)",
"a liquid with something dissolved in it",
"দ্রবণ",
"সলিউশন"
],
[
"percent",
"out of 100",
"শতাংশ",
"পারসেন্ট"
]
]
},
{
"id": "Q046",
"sec": "quant",
"diff": 2,
"q": "<p>In how many different ways can the letters of the word LEVEL be arranged?</p>",
"solve": "5 letters with L repeated twice and E repeated twice: 5! / (2! × 2!) = 120 / 4 = 30.",
"expl": "Divide by the factorial of each repeated letter's count, because swapping identical letters gives no new word.",
"bn": "LEVEL শব্দের অক্ষরগুলো কতভাবে সাজানো যায়? L ও E দুবার করে আছে, তাই 5!/(2!·2!) = 30।",
"ansText": "30",
"kind": "ne",
"val": 30.0,
"unit": "",
"topic": "Data Analysis",
"sub": "Arrangements with repeats",
"concept": "n!/(a!·b!…) for repeated letters.",
"traps": "Traps: 120 (5!), 60 (only one repeat removed).",
"words": [
[
"permutation",
"an arrangement where order matters",
"বিন্যাস",
"পারমিউটেশন"
]
]
},
{
"id": "Q047",
"sec": "quant",
"diff": 2,
"q": "<p>If 5 workers can build 5 walls in 5 days, how many days will 10 workers need to build 10 walls, working at the same rate?</p>",
"solve": "One worker builds 1 wall in 5 days. 10 workers working at the same time build 10 walls in the same 5 days.",
"expl": "Double the workers AND double the job: the time stays the same. Many people answer 10 too quickly.",
"bn": "5 জন শ্রমিক 5 দিনে 5টি দেয়াল বানায়। 10 জন 10টি দেয়াল বানাতে কত দিন? কাজ ও শ্রমিক দুটোই দ্বিগুণ, তাই সময় একই, 5 দিন।",
"ansText": "5",
"kind": "ne",
"val": 5.0,
"unit": "",
"topic": "Algebra",
"sub": "Work and rates",
"concept": "Rate per worker × workers × time = work.",
"traps": "Trap: 10 (doubling the time).",
"words": [
[
"rate",
"amount per unit of time",
"হার",
"রেট"
]
]
},
{
"id": "Q048",
"sec": "quant",
"diff": 1,
"q": "<p>By what percent did the revenue increase from 2024 to 2025?</p>",
"solve": "Percent change = (new − old)/old × 100 = (72 − 60)/60 × 100 = 20.",
"expl": "Always divide by the OLD value. Dividing by 72 would give about 16.7, a trap.",
"bn": "Z কোম্পানির বার্ষিক আয়ের সারণি। 2024 থেকে 2025 এ আয় কত শতাংশ বেড়েছে? (72 − 60)/60 = 20%।",
"ansText": "20",
"group": "D1",
"kind": "ne",
"val": 20.0,
"unit": "%",
"topic": "Data Analysis",
"sub": "Percent change from a table",
"concept": "Percent change = (new − old)/old × 100.",
"traps": "Trap: 16.7 (dividing by the new value).",
"words": [
[
"percent",
"out of 100",
"শতাংশ",
"পারসেন্ট"
]
]
},
{
"id": "Q049",
"sec": "quant",
"diff": 1,
"q": "<p>What was the average (arithmetic mean) annual revenue, in millions of dollars, for the years 2021 to 2025?</p>",
"solve": "Sum = 40 + 50 + 45 + 60 + 72 = 267. Mean = 267 / 5 = 53.4.",
"expl": "Use the on-screen calculator for sums; it saves time and avoids small errors.",
"bn": "2021 থেকে 2025 পর্যন্ত গড় বার্ষিক আয়: মোট 267, গড় 53.4 মিলিয়ন ডলার।",
"ansText": "53.4",
"group": "D1",
"kind": "ne",
"val": 53.4,
"unit": "",
"topic": "Data Analysis",
"sub": "Mean from a table",
"concept": "Mean = sum ÷ count.",
"traps": "Trap: 267 (the sum).",
"words": [
[
"average (arithmetic mean)",
"the sum of the values divided by how many there are",
"গড়",
"অ্যাভারেজ (অ্যারিথমেটিক মিন)"
]
]
},
{
"id": "Q050",
"sec": "quant",
"diff": 2,
"q": "<p>In which year was the percent increase in revenue over the previous year the greatest?</p>",
"solve": "2022: +10/40 = 25%. 2023: −5/50 = −10%. 2024: +15/45 ≈ 33.3%. 2025: +12/60 = 20%. Greatest: 2024.",
"expl": "The largest increase in DOLLARS (2024, $15M) and the largest PERCENT increase are not always the same year. Check percents.",
"bn": "আগের বছরের তুলনায় কোন বছরে শতকরা বৃদ্ধি সবচেয়ে বেশি? 2024 এ প্রায় 33.3%।",
"ansText": "C",
"group": "D1",
"kind": "mc",
"opts": [
"2022",
"2023",
"2024",
"2025"
],
"ans": [
2
],
"topic": "Data Analysis",
"sub": "Comparing percent changes",
"concept": "Compare percent, not dollar, changes.",
"why": [
"2022: +25%.",
"2023: −10% (a fall).",
"Correct: 2024: +33.3%.",
"2025: +20%."
],
"words": [
[
"percent",
"out of 100",
"শতাংশ",
"পারসেন্ট"
]
]
},
{
"id": "Q051",
"sec": "quant",
"diff": 3,
"q": "<p>x &lt; 0</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>x<sup>3</sup></td><td>1/x</td></tr></table>",
"solve": "x = −1: both −1 (equal). x = −2: −8 vs −0.5 (B bigger). x = −0.5: −0.125 vs −2 (A bigger).",
"expl": "For variable QC, test special numbers: −1, a big negative, and a fraction between −1 and 0.",
"bn": "x ঋণাত্মক। x³ বনাম 1/x: x = −1, −2, −0.5 বসালে কখনো সমান, কখনো A বড়, কখনো B বড়।",
"ansText": "D",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
3
],
"topic": "Algebra",
"sub": "Powers of negative numbers",
"concept": "Test −1, a big negative (−2) and a fraction (−0.5).",
"why": [
"Only for −1 < x < 0 (e.g. −0.5).",
"Only for x < −1 (e.g. −2).",
"Only at x = −1.",
"Correct: all three happen."
],
"words": [
[
"negative",
"less than 0",
"ঋণাত্মক",
"নেগেটিভ"
],
[
"exponent",
"the small raised number showing repeated multiplication",
"ঘাত, সূচক",
"এক্সপোনেন্ট"
]
]
},
{
"id": "Q052",
"sec": "quant",
"diff": 2,
"q": "<table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>The units digit of 3<sup>40</sup></td><td>The units digit of 7<sup>40</sup></td></tr></table>",
"solve": "Units digits of powers of 3 repeat 3, 9, 7, 1; of 7 repeat 7, 9, 3, 1. Both cycles have length 4, and 40 is a multiple of 4, so both end in 1.",
"expl": "Units digits of powers always repeat in cycles of length 1, 2 or 4. Find the cycle, then use the remainder of the exponent divided by 4.",
"bn": "3⁴⁰ ও 7⁴⁰ এর একক অঙ্ক। দুটোরই চক্র 4 দৈর্ঘ্যের, 40 কে 4 দিয়ে ভাগ করলে ভাগশেষ 0, তাই দুটোরই একক অঙ্ক 1।",
"ansText": "C",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
2
],
"topic": "Arithmetic",
"sub": "Units digits",
"concept": "Units digits of powers repeat in cycles (3: 3, 9, 7, 1; 7: 7, 9, 3, 1).",
"why": [
"Both end in 1.",
"Both end in 1.",
"Correct: 40 is a multiple of 4, so both end in 1.",
"The cycle fixes the answer."
],
"words": [
[
"units digit",
"the last digit of a number",
"একক অঙ্ক",
"ইউনিটস ডিজিট"
],
[
"exponent",
"the small raised number showing repeated multiplication",
"ঘাত, সূচক",
"এক্সপোনেন্ট"
]
]
},
{
"id": "Q053",
"sec": "quant",
"diff": 3,
"q": "<table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>1/(√5 − 2)</td><td>4.2</td></tr></table>",
"solve": "Multiply top and bottom by (√5 + 2): 1/(√5 − 2) = (√5 + 2)/(5 − 4) = √5 + 2 ≈ 2.236 + 2 = 4.236 &gt; 4.2.",
"expl": "Rationalize the denominator with the conjugate. Know √2 ≈ 1.414, √3 ≈ 1.732, √5 ≈ 2.236.",
"bn": "হরকে মূলদ করুন (conjugate দিয়ে গুণ): ফল √5 + 2 ≈ 4.236, যা 4.2 এর চেয়ে বড়।",
"ansText": "A",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
0
],
"topic": "Arithmetic",
"sub": "Rationalizing",
"concept": "Multiply by the conjugate: 1/(√5 − 2) = √5 + 2.",
"why": [
"Correct: √5 + 2 ≈ 4.236.",
"4.236 > 4.2.",
"They differ.",
"√5 is a fixed number."
],
"words": [
[
"square root",
"a number that gives the original when multiplied by itself",
"বর্গমূল",
"স্কয়ার রুট"
],
[
"denominator",
"the bottom number of a fraction",
"হর",
"ডিনমিনেটর"
]
]
},
{
"id": "Q054",
"sec": "quant",
"diff": 3,
"q": "<p>Each of the 10 numbers in a data set is increased by 10%.</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>The standard deviation of the new data set</td><td>1.1 times the standard deviation of the original data set</td></tr></table>",
"solve": "Multiplying every value by 1.1 multiplies every distance from the mean by 1.1, so the standard deviation is multiplied by 1.1.",
"expl": "Adding a constant does NOT change standard deviation; multiplying by a constant multiplies it by the same factor.",
"bn": "প্রতিটি মান 10% বাড়ানো মানে 1.1 দিয়ে গুণ। তাই আদর্শ বিচ্যুতিও 1.1 গুণ হয়। দুটো সমান।",
"ansText": "C",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
2
],
"topic": "Data Analysis",
"sub": "Scaling data",
"concept": "Multiply every value by k → SD × k. Add c → SD unchanged.",
"why": [
"New SD is exactly 1.1 × old.",
"New SD is exactly 1.1 × old.",
"Correct.",
"The rule always holds."
],
"words": [
[
"standard deviation",
"a measure of how spread out the values are",
"আদর্শ বিচ্যুতি",
"স্ট্যান্ডার্ড ডিভিয়েশন"
],
[
"percent",
"out of 100",
"শতাংশ",
"পারসেন্ট"
]
]
},
{
"id": "Q055",
"sec": "quant",
"diff": 2,
"q": "<table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>The number of ways to choose 4 people from a group of 10</td><td>The number of ways to choose 6 people from a group of 10</td></tr></table>",
"solve": "C(10, 4) = C(10, 6) = 210, because choosing 4 to include is the same as choosing 6 to leave out.",
"expl": "C(n, k) = C(n, n − k). This symmetry often saves calculation.",
"bn": "10 জন থেকে 4 জন বাছাই আর 6 জন বাছাই একই সংখ্যক উপায়ে হয় (C(10,4) = C(10,6) = 210)।",
"ansText": "C",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
2
],
"topic": "Data Analysis",
"sub": "Combinations",
"concept": "C(n, k) = C(n, n − k).",
"why": [
"Both are 210.",
"Both are 210.",
"Correct: choosing 4 = leaving out 6.",
"Both are fixed numbers."
],
"words": [
[
"combination",
"a selection where order does not matter",
"সমাবেশ",
"কম্বিনেশন"
]
]
},
{
"id": "Q056",
"sec": "quant",
"diff": 2,
"q": "<p>In triangle ABC, angle A = 50° and angle B = 60°.</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>The length of side BC</td><td>The length of side AC</td></tr></table>",
"solve": "BC is opposite angle A (50°); AC is opposite angle B (60°). The larger angle faces the longer side, so AC &gt; BC.",
"expl": "In any triangle, bigger angle ↔ longer opposite side.",
"bn": "ত্রিভুজে বড় কোণের বিপরীত বাহু বড়। BC এর বিপরীতে 50°, AC এর বিপরীতে 60°, তাই AC বড়।",
"ansText": "B",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
1
],
"topic": "Geometry",
"sub": "Triangles: sides and angles",
"concept": "The larger angle is opposite the longer side.",
"why": [
"BC faces the smaller angle (50°).",
"Correct: AC faces 60°.",
"Angles differ, so sides differ.",
"The angles decide it."
],
"words": []
},
{
"id": "Q057",
"sec": "quant",
"diff": 3,
"q": "<p>p and q are prime numbers and p + q = 20.</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>pq</td><td>50</td></tr></table>",
"solve": "Prime pairs with sum 20: (3, 17) and (7, 13). Products: 51 and 91. Both are greater than 50.",
"expl": "Remember 2 is the only even prime. Here 2 + 18 fails because 18 is not prime.",
"bn": "p ও q মৌলিক এবং যোগফল 20। সম্ভাব্য জোড়া (3,17) ও (7,13); গুণফল 51 ও 91, দুটোই 50 এর বেশি।",
"ansText": "A",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
0
],
"topic": "Arithmetic",
"sub": "Prime numbers",
"concept": "List prime pairs with the given sum. 2 is the only even prime.",
"why": [
"Correct: 51 and 91 are both > 50.",
"Both products exceed 50.",
"Neither product is 50.",
"All cases give A greater."
],
"words": [
[
"prime",
"a number greater than 1 with exactly two divisors, 1 and itself",
"মৌলিক সংখ্যা",
"প্রাইম"
]
]
},
{
"id": "Q058",
"sec": "quant",
"diff": 2,
"q": "<p>xy &lt; 0</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>(x + y)<sup>2</sup></td><td>x<sup>2</sup> + y<sup>2</sup></td></tr></table>",
"solve": "(x + y)<sup>2</sup> = x<sup>2</sup> + y<sup>2</sup> + 2xy. Since xy &lt; 0, the extra term 2xy is negative, so A is smaller.",
"expl": "Expand both and cancel common parts. Compare only what is left (here 2xy vs 0).",
"bn": "(x + y)² = x² + y² + 2xy। xy ঋণাত্মক, তাই A ছোট।",
"ansText": "B",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
1
],
"topic": "Algebra",
"sub": "Algebraic identities",
"concept": "(x + y)² = x² + y² + 2xy; compare the leftover 2xy with 0.",
"why": [
"2xy is negative, so A is smaller.",
"Correct: A = B + 2xy with 2xy < 0.",
"Only if xy = 0, which is excluded.",
"The sign of xy fixes it."
],
"words": [
[
"negative",
"less than 0",
"ঋণাত্মক",
"নেগেটিভ"
]
]
},
{
"id": "Q059",
"sec": "quant",
"diff": 2,
"q": "<table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>The time needed to travel 100 miles at 55 miles per hour</td><td>1 hour 50 minutes</td></tr></table>",
"solve": "100/55 h = 1.818... h = 1 h 49.1 min, which is less than 1 h 50 min.",
"expl": "Convert both to the same unit. 1 h 50 min = 110 min; 100/55 × 60 = 109.1 min.",
"bn": "55 mph গতিতে 100 মাইল যেতে সময় প্রায় 109.1 মিনিট, যা 110 মিনিটের কম।",
"ansText": "B",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
1
],
"topic": "Algebra",
"sub": "Rates (time)",
"concept": "Time = distance ÷ speed; convert to minutes before comparing.",
"why": [
"109.1 min < 110 min.",
"Correct: 100/55 h ≈ 109.1 min.",
"They differ by about 1 minute.",
"Both are fixed."
],
"words": [
[
"rate",
"amount per unit of time",
"হার",
"রেট"
]
]
},
{
"id": "Q060",
"sec": "quant",
"diff": 2,
"q": "<p>a, b and c are positive, a/b = 3/4 and b/c = 2/5.</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>a/c</td><td>0.3</td></tr></table>",
"solve": "a/c = (a/b)(b/c) = (3/4)(2/5) = 6/20 = 0.3.",
"expl": "Chain ratios by multiplying: the middle letter cancels.",
"bn": "a/c = (a/b) × (b/c) = 3/4 × 2/5 = 0.3। দুটো সমান।",
"ansText": "C",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
2
],
"topic": "Arithmetic",
"sub": "Chained ratios",
"concept": "a/c = (a/b)(b/c).",
"why": [
"a/c is exactly 0.3.",
"a/c is exactly 0.3.",
"Correct: 3/4 × 2/5 = 0.3.",
"Fully determined."
],
"words": [
[
"ratio",
"a comparison of two amounts, a : b",
"অনুপাত",
"রেশিও"
]
]
},
{
"id": "Q061",
"sec": "quant",
"diff": 2,
"q": "<p>A square is inscribed in a circle of radius 1.</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>The area of the square</td><td>2</td></tr></table>",
"solve": "The diagonal of the square is the diameter, 2. Area of a square = (diagonal)<sup>2</sup>/2 = 4/2 = 2.",
"expl": "Inscribed square: its diagonal equals the circle's diameter.",
"bn": "ব্যাসার্ধ 1 এর বৃত্তে অন্তর্লিখিত বর্গের কর্ণ = ব্যাস = 2। বর্গের ক্ষেত্রফল = কর্ণ²/2 = 2।",
"ansText": "C",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
2
],
"topic": "Geometry",
"sub": "Inscribed square",
"concept": "Square inside a circle: diagonal = diameter; area = diagonal²/2.",
"why": [
"Area is exactly 2.",
"Area is exactly 2.",
"Correct: 2²/2 = 2.",
"Fully determined."
],
"words": [
[
"inscribed",
"drawn inside another shape, touching it",
"অন্তর্লিখিত",
"ইনস্ক্রাইবড"
],
[
"diagonal",
"a line joining two opposite corners",
"কর্ণ",
"ডায়াগোনাল"
],
[
"diameter",
"twice the radius; a line across a circle through its center",
"ব্যাস",
"ডায়ামিটার"
],
[
"radius",
"distance from the center of a circle to its edge",
"ব্যাসার্ধ",
"রেডিয়াস"
]
]
},
{
"id": "Q062",
"sec": "quant",
"diff": 2,
"q": "<p>−1 &lt; x &lt; 0</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>x + 1/x</td><td>−2</td></tr></table>",
"solve": "Try x = −0.5: −0.5 − 2 = −2.5 &lt; −2. In general, for x &lt; 0, x + 1/x ≤ −2, with equality only at x = −1, which is excluded.",
"expl": "For positive x, x + 1/x ≥ 2. For negative x, the sign flips: x + 1/x ≤ −2.",
"bn": "−1 < x < 0 হলে x + 1/x সবসময় −2 এর চেয়ে ছোট (সমতা কেবল x = −1 এ, যা বাদ)।",
"ansText": "B",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
1
],
"topic": "Algebra",
"sub": "Inequalities",
"concept": "For x < 0, x + 1/x ≤ −2, with equality only at x = −1.",
"why": [
"A is always below −2 here.",
"Correct.",
"Equality needs x = −1, excluded.",
"The inequality holds for every x in the range."
],
"words": [
[
"inequality",
"a statement using <, >, ≤ or ≥",
"অসমতা",
"ইনইকুয়ালিটি"
],
[
"negative",
"less than 0",
"ঋণাত্মক",
"নেগেটিভ"
]
]
},
{
"id": "Q063",
"sec": "quant",
"diff": 3,
"q": "<table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>The average of all multiples of 3 from 3 to 300, inclusive</td><td>The average of all multiples of 5 from 5 to 300, inclusive</td></tr></table>",
"solve": "Evenly spaced lists: average = (first + last)/2. A = (3 + 300)/2 = 151.5. B = (5 + 300)/2 = 152.5.",
"expl": "You never need to add up all the terms for an evenly spaced list.",
"bn": "সমান ব্যবধানের তালিকার গড় = (প্রথম + শেষ)/2। A = 151.5, B = 152.5।",
"ansText": "B",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
1
],
"topic": "Data Analysis",
"sub": "Mean of evenly spaced numbers",
"concept": "Mean = (first + last)/2.",
"why": [
"151.5 < 152.5.",
"Correct: (5 + 300)/2 = 152.5 > 151.5.",
"They differ.",
"Fully determined."
],
"words": [
[
"average (arithmetic mean)",
"the sum of the values divided by how many there are",
"গড়",
"অ্যাভারেজ (অ্যারিথমেটিক মিন)"
],
[
"multiple",
"the result of multiplying a number by an integer",
"গুণিতক",
"মাল্টিপল"
],
[
"inclusive",
"including both end numbers",
"দুই প্রান্তসহ",
"ইনক্লুসিভ"
]
]
},
{
"id": "Q064",
"sec": "quant",
"diff": 3,
"q": "<p>A fair six-sided die is rolled 4 times.</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>The probability of getting at least one 6</td><td>1/2</td></tr></table>",
"solve": "P(no 6) = (5/6)<sup>4</sup> = 625/1296 ≈ 0.482. P(at least one 6) = 1 − 0.482 ≈ 0.518.",
"expl": "Use the complement for 'at least one'. Many people guess 4 × 1/6 = 2/3, which is wrong.",
"bn": "একটি ছক্কা 4 বার নিক্ষেপে অন্তত একবার 6 আসার সম্ভাবনা = 1 − (5/6)⁴ ≈ 0.518, যা 1/2 এর চেয়ে বেশি।",
"ansText": "A",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
0
],
"topic": "Data Analysis",
"sub": "Probability: at least one",
"concept": "P(at least one) = 1 − P(none).",
"why": [
"Correct: 1 − (5/6)⁴ ≈ 0.518.",
"0.518 > 0.5.",
"They differ.",
"Fully determined."
],
"words": [
[
"probability",
"how likely an event is, from 0 to 1",
"সম্ভাবনা",
"প্রোবাবিলিটি"
]
]
},
{
"id": "Q065",
"sec": "quant",
"diff": 3,
"q": "<p>f(x) = 2(x − 3)<sup>2</sup> − 7 for all real x.</p><table class=\"qc\"><tr><th>Quantity A</th><th>Quantity B</th></tr><tr><td>The minimum value of f(x)</td><td>−8</td></tr></table>",
"solve": "(x − 3)<sup>2</sup> ≥ 0, so f(x) ≥ −7, and f(3) = −7. Minimum = −7 &gt; −8.",
"expl": "In vertex form a(x − h)<sup>2</sup> + k with a &gt; 0, the minimum value is k.",
"bn": "f(x) এর সর্বনিম্ন মান −7 (x = 3 এ), যা −8 এর চেয়ে বড়।",
"ansText": "A",
"kind": "qc",
"opts": [
"Quantity A is greater.",
"Quantity B is greater.",
"The two quantities are equal.",
"The relationship cannot be determined from the information given."
],
"ans": [
0
],
"topic": "Algebra",
"sub": "Quadratics (vertex form)",
"concept": "a(x − h)² + k with a > 0 has minimum value k.",
"why": [
"Correct: minimum −7 > −8.",
"−7 is greater.",
"They differ.",
"Fully determined."
],
"words": [
[
"vertex",
"a corner point of a shape or graph",
"শীর্ষবিন্দু",
"ভার্টেক্স"
],
[
"function",
"a rule that gives one output for each input",
"ফাংশন, অপেক্ষক",
"ফাংশন"
]
]
},
{
"id": "Q066",
"sec": "quant",
"diff": 3,
"q": "<p>If x + 1/x = 5, what is the value of x<sup>2</sup> + 1/x<sup>2</sup>?</p>",
"solve": "Square both sides: x<sup>2</sup> + 2 + 1/x<sup>2</sup> = 25, so x<sup>2</sup> + 1/x<sup>2</sup> = 23.",
"expl": "(x + 1/x)<sup>2</sup> has a middle term 2 · x · (1/x) = 2. Forgetting it gives the trap answer 25.",
"bn": "x + 1/x = 5 হলে দুই পাশ বর্গ করুন: x² + 2 + 1/x² = 25, তাই উত্তর 23।",
"ansText": "C",
"kind": "mc",
"opts": [
"10",
"21",
"23",
"25",
"27"
],
"ans": [
2
],
"topic": "Algebra",
"sub": "Algebraic identities",
"concept": "(x + 1/x)² = x² + 2 + 1/x².",
"why": [
"10 is 2 × 5, not a square.",
"21 subtracts 4.",
"Correct: 25 − 2 = 23.",
"25 forgets the middle term 2.",
"27 adds the 2 instead of subtracting."
],
"words": [
[
"exponent",
"the small raised number showing repeated multiplication",
"ঘাত, সূচক",
"এক্সপোনেন্ট"
]
]
},
{
"id": "Q067",
"sec": "quant",
"diff": 2,
"q": "<p>A store buys pens at 4 for $2 and sells them at 3 for $2. How many pens must it sell to make a profit of $10?</p>",
"solve": "Cost per pen = $0.50. Price per pen = $2/3. Profit per pen = 2/3 − 1/2 = 1/6 dollar. Pens needed = 10 ÷ (1/6) = 60.",
"expl": "Convert both deals to a per-item price first.",
"bn": "দোকান 4টি কলম 2 ডলারে কেনে, 3টি 2 ডলারে বেচে। প্রতি কলমে লাভ 1/6 ডলার, 10 ডলার লাভে 60টি কলম।",
"ansText": "D",
"kind": "mc",
"opts": [
"20",
"30",
"50",
"60",
"120"
],
"ans": [
3
],
"topic": "Arithmetic",
"sub": "Profit per item",
"concept": "Profit per item = sell price − cost price.",
"why": [
"20 gives only $3.33.",
"30 gives $5.",
"50 gives $8.33.",
"Correct: 60 × $1/6 = $10.",
"120 gives $20."
],
"words": [
[
"profit",
"money earned minus money spent",
"লাভ",
"প্রফিট"
]
]
},
{
"id": "Q068",
"sec": "quant",
"diff": 3,
"q": "<p>How many integers n satisfy 100 &lt; n<sup>2</sup> &lt; 400?</p>",
"solve": "10 &lt; |n| &lt; 20, so |n| = 11, 12, ..., 19 (9 values). Each gives a positive and a negative n: 18 integers.",
"expl": "Squares hide signs. Always count negative integers too.",
"bn": "100 < n² < 400 হলে |n| হতে পারে 11 থেকে 19 (9টি); ধনাত্মক ও ঋণাত্মক মিলিয়ে 18টি।",
"ansText": "D",
"kind": "mc",
"opts": [
"8",
"9",
"17",
"18",
"20"
],
"ans": [
3
],
"topic": "Arithmetic",
"sub": "Squares of integers",
"concept": "100 < n² < 400 ⇔ 10 < |n| < 20.",
"why": [
"8 misses values.",
"9 counts only positive n.",
"17 misses one value.",
"Correct: ±11 to ±19.",
"20 includes ±10 or ±20, but the inequality is strict."
],
"words": [
[
"integer",
"a whole number: ..., −2, −1, 0, 1, 2, ...",
"পূর্ণসংখ্যা",
"ইন্টিজার"
],
[
"square root",
"a number that gives the original when multiplied by itself",
"বর্গমূল",
"স্কয়ার রুট"
]
]
},
{
"id": "Q069",
"sec": "quant",
"diff": 3,
"q": "<p>When 10<sup>30</sup> − 30 is written as an integer, what is the sum of its digits?</p>",
"solve": "Small cases: 10<sup>3</sup> − 30 = 970, 10<sup>4</sup> − 30 = 9970. So 10<sup>30</sup> − 30 = (28 nines) followed by 70. Sum = 28 × 9 + 7 + 0 = 259.",
"expl": "For huge numbers, find the pattern with small exponents first.",
"bn": "10³⁰ − 30 লিখলে 28টি 9 এবং শেষে 70। অঙ্কের যোগফল 28 × 9 + 7 = 259।",
"ansText": "B",
"kind": "mc",
"opts": [
"252",
"259",
"261",
"270",
"279"
],
"ans": [
1
],
"topic": "Arithmetic",
"sub": "Digits of large numbers",
"concept": "Find the pattern with small powers: 10³ − 30 = 970.",
"why": [
"252 forgets the 7.",
"Correct: 28 × 9 + 7 = 259.",
"261 miscounts the nines.",
"270 uses 30 nines.",
"279 uses 31 nines."
],
"words": [
[
"units digit",
"the last digit of a number",
"একক অঙ্ক",
"ইউনিটস ডিজিট"
]
]
},
{
"id": "Q070",
"sec": "quant",
"diff": 2,
"q": "<p>What is the length of the longest straight line that fits inside a rectangular box measuring 3 by 4 by 12?</p>",
"solve": "Space diagonal = √(3<sup>2</sup> + 4<sup>2</sup> + 12<sup>2</sup>) = √(9 + 16 + 144) = √169 = 13.",
"expl": "Space diagonal of a box: √(l<sup>2</sup> + w<sup>2</sup> + h<sup>2</sup>).",
"bn": "3 × 4 × 12 বাক্সের ভেতরে সবচেয়ে লম্বা রেখা (কর্ণ) = √(9 + 16 + 144) = 13।",
"ansText": "B",
"kind": "mc",
"opts": [
"12",
"13",
"15",
"17",
"19"
],
"ans": [
1
],
"topic": "Geometry",
"sub": "Solids",
"concept": "Box diagonal = √(l² + w² + h²).",
"why": [
"12 is only the longest edge.",
"Correct: √169 = 13.",
"15 is not the diagonal.",
"17 is not the diagonal.",
"19 is 3 + 4 + 12."
],
"words": [
[
"diagonal",
"a line joining two opposite corners",
"কর্ণ",
"ডায়াগোনাল"
],
[
"volume",
"the space inside a solid",
"আয়তন",
"ভলিউম"
]
]
},
{
"id": "Q071",
"sec": "quant",
"diff": 1,
"q": "<p>The average of x, y and z is 10, and the average of x and y is 7. What is z?</p>",
"solve": "x + y + z = 30 and x + y = 14, so z = 16.",
"expl": "Again: turn averages into sums.",
"bn": "x, y, z এর গড় 10 এবং x, y এর গড় 7। মোট 30 থেকে 14 বাদ দিলে z = 16।",
"ansText": "D",
"kind": "mc",
"opts": [
"3",
"10",
"14",
"16",
"17"
],
"ans": [
3
],
"topic": "Data Analysis",
"sub": "Mean",
"concept": "Turn averages into sums: 30 − 14 = 16.",
"why": [
"3 is 10 − 7.",
"10 is the average.",
"14 is x + y.",
"Correct: 16.",
"17 is a slip."
],
"words": [
[
"average (arithmetic mean)",
"the sum of the values divided by how many there are",
"গড়",
"অ্যাভারেজ (অ্যারিথমেটিক মিন)"
]
]
},
{
"id": "Q072",
"sec": "quant",
"diff": 2,
"q": "<p>In a group of 50 students, 30 study French, 25 study Spanish, and 10 study neither. How many study both?</p>",
"solve": "Students in at least one language = 50 − 10 = 40. 30 + 25 − both = 40, so both = 15.",
"expl": "Total = A + B − both + neither.",
"bn": "50 জনের মধ্যে 30 জন ফরাসি, 25 জন স্প্যানিশ পড়ে, 10 জন কোনোটিই না। দুটোই পড়ে 15 জন।",
"ansText": "C",
"kind": "mc",
"opts": [
"5",
"10",
"15",
"20",
"25"
],
"ans": [
2
],
"topic": "Data Analysis",
"sub": "Overlapping sets",
"concept": "Total = A + B − both + neither.",
"why": [
"5 ignores the 'neither' group.",
"10 is the 'neither' group.",
"Correct: 30 + 25 − 40 = 15.",
"20 is a slip.",
"25 is the Spanish group."
],
"words": []
},
{
"id": "Q073",
"sec": "quant",
"diff": 2,
"q": "<p>Machine M makes 120 widgets in 3 hours, and machine N makes 120 widgets in 5 hours. Working together at these rates, how many hours will they need to make 240 widgets?</p>",
"solve": "M: 40 per hour. N: 24 per hour. Together: 64 per hour. 240/64 = 3.75 hours.",
"expl": "Find each rate in items per hour, then add.",
"bn": "M ঘণ্টায় 40টি, N ঘণ্টায় 24টি বানায়। একসাথে 64টি, তাই 240টি বানাতে 3.75 ঘণ্টা।",
"ansText": "B",
"kind": "mc",
"opts": [
"3.5",
"3.75",
"4",
"4.25",
"8"
],
"ans": [
1
],
"topic": "Algebra",
"sub": "Work and rates",
"concept": "Add rates per hour; time = work ÷ total rate.",
"why": [
"3.5 h makes only 224.",
"Correct: 240/64 = 3.75 h.",
"4 is the average of 3 and 5.",
"4.25 is a slip.",
"8 adds the times."
],
"words": [
[
"rate",
"amount per unit of time",
"হার",
"রেট"
]
]
},
{
"id": "Q074",
"sec": "quant",
"diff": 2,
"q": "<p>If 0 &lt; a &lt; b, a<sup>2</sup> + b<sup>2</sup> = 20 and ab = 8, what is b − a?</p>",
"solve": "(b − a)<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup> − 2ab = 20 − 16 = 4. Since b &gt; a, b − a = 2.",
"expl": "Know the identities (a ± b)<sup>2</sup> = a<sup>2</sup> ± 2ab + b<sup>2</sup>. You do not need to find a and b.",
"bn": "(b − a)² = a² + b² − 2ab = 4, তাই b − a = 2।",
"ansText": "B",
"kind": "mc",
"opts": [
"1",
"2",
"3",
"4",
"6"
],
"ans": [
1
],
"topic": "Algebra",
"sub": "Algebraic identities",
"concept": "(b − a)² = a² + b² − 2ab.",
"why": [
"1 is a slip.",
"Correct: √4 = 2.",
"3 is a slip.",
"4 is (b − a)², not b − a.",
"6 is a slip."
],
"words": [
[
"positive",
"greater than 0",
"ধনাত্মক",
"পজিটিভ"
]
]
},
{
"id": "Q075",
"sec": "quant",
"diff": 3,
"q": "<p>A circle is inscribed in a square with side 10. What is the area of the region inside the square but outside the circle?</p>",
"solve": "Radius = 5, circle area = 25π. Region = 100 − 25π.",
"expl": "Inscribed circle: diameter = side of square.",
"bn": "বাহু 10 এর বর্গে অন্তর্লিখিত বৃত্তের ব্যাসার্ধ 5। বর্গের ভেতরে কিন্তু বৃত্তের বাইরে ক্ষেত্রফল 100 − 25π।",
"ansText": "B",
"kind": "mc",
"opts": [
"100 − 10π",
"100 − 25π",
"100 − 50π",
"100 − 100π",
"25π − 50"
],
"ans": [
1
],
"topic": "Geometry",
"sub": "Circles in squares",
"concept": "Inscribed circle: diameter = side of the square.",
"why": [
"Uses the wrong circle area.",
"Correct: 100 − π·5².",
"Uses r² = 50.",
"Uses r = 10 (the side, not the radius).",
"Wrong order of subtraction."
],
"words": [
[
"inscribed",
"drawn inside another shape, touching it",
"অন্তর্লিখিত",
"ইনস্ক্রাইবড"
],
[
"radius",
"distance from the center of a circle to its edge",
"ব্যাসার্ধ",
"রেডিয়াস"
],
[
"diameter",
"twice the radius; a line across a circle through its center",
"ব্যাস",
"ডায়ামিটার"
],
[
"area",
"the space inside a flat shape",
"ক্ষেত্রফল",
"এরিয়া"
]
]
},
{
"id": "Q076",
"sec": "quant",
"diff": 1,
"q": "<p>A is 25% greater than B. By what percent is B less than A?</p>",
"solve": "Let B = 100, A = 125. B is 25 less than A, and 25/125 = 20%.",
"expl": "The base changes: 'greater than B' uses B as base, 'less than A' uses A as base. Use 100 to test.",
"bn": "A, B এর চেয়ে 25% বেশি। তাহলে B, A এর চেয়ে কত শতাংশ কম? B = 100, A = 125 ধরলে 25/125 = 20%।",
"ansText": "B",
"kind": "mc",
"opts": [
"15%",
"20%",
"25%",
"30%",
"33⅓%"
],
"ans": [
1
],
"topic": "Arithmetic",
"sub": "Percent comparisons",
"concept": "Percent change is always based on the starting value.",
"why": [
"15% is a slip.",
"Correct: 25/125 = 20%.",
"25% is the symmetric trap.",
"30% is a slip.",
"33⅓% is a slip."
],
"words": [
[
"percent",
"out of 100",
"শতাংশ",
"পারসেন্ট"
]
]
},
{
"id": "Q077",
"sec": "quant",
"diff": 2,
"q": "<p>(2<sup>10</sup> + 2<sup>10</sup>) / (2<sup>11</sup> · 4) =</p>",
"solve": "Top: 2 · 2<sup>10</sup> = 2<sup>11</sup>. Bottom: 2<sup>11</sup> · 2<sup>2</sup> = 2<sup>13</sup>. 2<sup>11</sup>/2<sup>13</sup> = 2<sup>−2</sup> = 1/4.",
"expl": "Write every number as a power of 2.",
"bn": "সব কিছু 2 এর ঘাতে লিখুন: 2¹¹/2¹³ = 1/4।",
"ansText": "B",
"kind": "mc",
"opts": [
"1/8",
"1/4",
"1/2",
"2",
"4"
],
"ans": [
1
],
"topic": "Arithmetic",
"sub": "Exponents",
"concept": "Write all numbers as powers of 2: 2¹¹/2¹³.",
"why": [
"1/8 = 2⁻³.",
"Correct: 2⁻² = 1/4.",
"1/2 forgets the 4.",
"2 inverts the fraction.",
"4 inverts it."
],
"words": [
[
"exponent",
"the small raised number showing repeated multiplication",
"ঘাত, সূচক",
"এক্সপোনেন্ট"
]
]
},
{
"id": "Q078",
"sec": "quant",
"diff": 2,
"q": "<p>The graph of y = ax<sup>2</sup> + bx + c passes through the points (0, 3), (1, 6) and (−1, 2). What is the value of a?</p>",
"solve": "(0, 3) gives c = 3. (1, 6): a + b + 3 = 6, so a + b = 3. (−1, 2): a − b + 3 = 2, so a − b = −1. Adding: 2a = 2, a = 1.",
"expl": "Plug each point into the equation. A point with x = 0 always gives c directly.",
"bn": "তিনটি বিন্দু সমীকরণে বসান। (0,3) থেকে c = 3; বাকি দুটি থেকে a + b = 3, a − b = −1, তাই a = 1।",
"ansText": "C",
"kind": "mc",
"opts": [
"−1",
"0",
"1",
"2",
"3"
],
"ans": [
2
],
"topic": "Algebra",
"sub": "Quadratic functions",
"concept": "Plug each point into y = ax² + bx + c; x = 0 gives c.",
"why": [
"−1 fails the equations.",
"0 fails the equations.",
"Correct: a = 1.",
"2 fails.",
"3 is c, not a."
],
"words": [
[
"function",
"a rule that gives one output for each input",
"ফাংশন, অপেক্ষক",
"ফাংশন"
],
[
"coordinate plane",
"the xy-plane with x- and y-axes",
"স্থানাঙ্ক তল",
"কোঅর্ডিনেট প্লেন"
]
]
},
{
"id": "Q079",
"sec": "quant",
"diff": 1,
"q": "<p>The sum of 4 consecutive odd integers is 136. What is the largest of these integers?</p>",
"solve": "Average = 136/4 = 34. The four odd numbers around 34 are 31, 33, 35, 37. Largest = 37.",
"expl": "For consecutive numbers, the average is the middle value.",
"bn": "পরপর 4টি বিজোড় সংখ্যার যোগফল 136, গড় 34। সংখ্যাগুলো 31, 33, 35, 37; বৃহত্তম 37।",
"ansText": "D",
"kind": "mc",
"opts": [
"31",
"33",
"35",
"37",
"39"
],
"ans": [
3
],
"topic": "Arithmetic",
"sub": "Consecutive integers",
"concept": "For consecutive numbers, the mean is the middle value.",
"why": [
"31 is the smallest.",
"33 is second.",
"35 is third.",
"Correct: 37.",
"39 is too big."
],
"words": [
[
"consecutive",
"following one after another without gaps",
"পরপর, ক্রমিক",
"কনসিকিউটিভ"
],
[
"odd",
"not divisible by 2",
"বিজোড়",
"অড"
],
[
"integer",
"a whole number: ..., −2, −1, 0, 1, 2, ...",
"পূর্ণসংখ্যা",
"ইন্টিজার"
]
]
},
{
"id": "Q080",
"sec": "quant",
"diff": 3,
"q": "<p>Three people are selected at random from 4 married couples (8 people). What is the probability that no married couple is among the three?</p>",
"solve": "Total groups: C(8, 3) = 56. Groups with no couple: choose 3 of the 4 couples (4 ways) and one person from each (2 × 2 × 2 = 8): 32. P = 32/56 = 4/7.",
"expl": "Build the 'good' groups step by step: first choose which couples, then which person from each.",
"bn": "4টি বিবাহিত দম্পতি (8 জন) থেকে 3 জন বাছাই; কোনো দম্পতি একসাথে না থাকার সম্ভাবনা 32/56 = 4/7।",
"ansText": "D",
"kind": "mc",
"opts": [
"1/7",
"2/7",
"3/7",
"4/7",
"6/7"
],
"ans": [
3
],
"topic": "Data Analysis",
"sub": "Probability with selections",
"concept": "Count good groups step by step: choose couples, then one person from each.",
"why": [
"1/7 is too small.",
"2/7 is too small.",
"3/7 is the chance that a couple IS included.",
"Correct: 32/56 = 4/7.",
"6/7 is too big."
],
"words": [
[
"probability",
"how likely an event is, from 0 to 1",
"সম্ভাবনা",
"প্রোবাবিলিটি"
],
[
"combination",
"a selection where order does not matter",
"সমাবেশ",
"কম্বিনেশন"
]
]
},
{
"id": "Q081",
"sec": "quant",
"diff": 2,
"q": "<p>Which of the following could be the units digit of the square of an integer? Select ALL that apply.</p>",
"solve": "Squares of 0 to 9 end in 0, 1, 4, 9, 6, 5, 6, 9, 4, 1. Possible units digits: 0, 1, 4, 5, 6, 9.",
"expl": "A perfect square never ends in 2, 3, 7 or 8. Useful for quick checks.",
"bn": "কোনো পূর্ণবর্গ সংখ্যার একক অঙ্ক কী হতে পারে? 0, 1, 4, 5, 6, 9; কখনো 2, 3, 7, 8 নয়।",
"ansText": "A, D, E, F, I",
"kind": "ma",
"opts": [
"0",
"2",
"3",
"4",
"5",
"6",
"7",
"8",
"9"
],
"ans": [
0,
3,
4,
5,
8
],
"topic": "Arithmetic",
"sub": "Units digits of squares",
"concept": "Squares end in 0, 1, 4, 5, 6 or 9.",
"why": [
"Correct: 10².",
"No square ends in 2.",
"No square ends in 3.",
"Correct: 2².",
"Correct: 5².",
"Correct: 4².",
"No square ends in 7.",
"No square ends in 8.",
"Correct: 3²."
],
"words": [
[
"units digit",
"the last digit of a number",
"একক অঙ্ক",
"ইউনিটস ডিজিট"
]
]
},
{
"id": "Q082",
"sec": "quant",
"diff": 2,
"q": "<p>f(x) = x<sup>2</sup> − 6x + 5. For which of the following values of x is f(x) &lt; 0? Select ALL that apply.</p>",
"solve": "f(x) = (x − 1)(x − 5), which is negative only between the roots: 1 &lt; x &lt; 5. So x = 2 and 4.",
"expl": "An upward parabola is negative only between its roots. At the roots it equals 0, not less than 0.",
"bn": "f(x) = (x − 1)(x − 5) ঋণাত্মক কেবল 1 ও 5 এর মাঝে। তাই x = 2 ও 4।",
"ansText": "C, D",
"kind": "ma",
"opts": [
"0",
"1",
"2",
"4",
"5",
"6"
],
"ans": [
2,
3
],
"topic": "Algebra",
"sub": "Quadratic inequalities",
"concept": "(x − 1)(x − 5) < 0 only between the roots.",
"why": [
"f(0) = 5 > 0.",
"f(1) = 0, not less than 0.",
"Correct: f(2) = −3.",
"Correct: f(4) = −3.",
"f(5) = 0.",
"f(6) = 5."
],
"words": [
[
"inequality",
"a statement using <, >, ≤ or ≥",
"অসমতা",
"ইনইকুয়ালিটি"
],
[
"function",
"a rule that gives one output for each input",
"ফাংশন, অপেক্ষক",
"ফাংশন"
]
]
},
{
"id": "Q083",
"sec": "quant",
"diff": 3,
"q": "<p>Which of the following are equal to 1/4? Select ALL that apply.</p>",
"solve": "2<sup>−2</sup> = 1/4. 4<sup>−1/2</sup> = 1/2. (1/16)<sup>1/2</sup> = 1/4. 0.5<sup>2</sup> = 1/4. 25/1000 = 1/40. 8<sup>−2/3</sup> = 1/(8<sup>1/3</sup>)<sup>2</sup> = 1/4.",
"expl": "Fractional exponent m/n: take the n-th root, then the m-th power. Negative exponent: flip.",
"bn": "কোনগুলো 1/4 এর সমান? ভগ্নাংশ ঘাত মানে মূল (root), ঋণাত্মক ঘাত মানে উল্টানো।",
"ansText": "A, C, D, F",
"kind": "ma",
"opts": [
"2<sup>−2</sup>",
"4<sup>−1/2</sup>",
"(1/16)<sup>1/2</sup>",
"(0.5)<sup>2</sup>",
"25/1000",
"8<sup>−2/3</sup>"
],
"ans": [
0,
2,
3,
5
],
"topic": "Arithmetic",
"sub": "Negative and fractional exponents",
"concept": "a⁻ⁿ = 1/aⁿ; a^(m/n) = (ⁿ√a)ᵐ.",
"why": [
"Correct: 1/4.",
"4^(−1/2) = 1/2.",
"Correct: 1/4.",
"Correct: 1/4.",
"25/1000 = 1/40.",
"Correct: 1/(∛8)² = 1/4."
],
"words": [
[
"exponent",
"the small raised number showing repeated multiplication",
"ঘাত, সূচক",
"এক্সপোনেন্ট"
],
[
"fraction",
"a part of a whole, written a/b",
"ভগ্নাংশ",
"ফ্র্যাকশন"
]
]
},
{
"id": "Q084",
"sec": "quant",
"diff": 3,
"q": "<p>A list of 5 positive integers has a mean of 10 and a median of 12. Which of the following could be the greatest integer in the list? Select ALL that apply.</p>",
"solve": "Sum = 50. Order: a ≤ b ≤ 12 ≤ d ≤ e. Largest e: make a = b = 1 and d = 12, so e = 24. Smallest e: e ≥ 12, and 7, 7, 12, 12, 12 works, so e = 12. Values from 12 to 24 are possible (18: 1, 7, 12, 12, 18).",
"expl": "To find the max or min of one value, push the others to their extremes.",
"bn": "5টি ধনাত্মক পূর্ণসংখ্যার গড় 10, মধ্যমা 12। বৃহত্তম সংখ্যা 12 থেকে 24 এর মধ্যে হতে পারে।",
"ansText": "B, C, D",
"kind": "ma",
"opts": [
"11",
"12",
"18",
"24",
"25",
"30"
],
"ans": [
1,
2,
3
],
"topic": "Data Analysis",
"sub": "Median and mean together",
"concept": "Push the other values to their extremes to find the max or min.",
"why": [
"11 is below the median 12, impossible for the largest.",
"Correct: 7, 7, 12, 12, 12.",
"Correct: e.g. 1, 7, 12, 12, 18.",
"Correct: 1, 1, 12, 12, 24.",
"25 would need a sum over 50.",
"30 is far too big."
],
"words": [
[
"median",
"the middle value after sorting",
"মধ্যমা",
"মিডিয়ান"
],
[
"average (arithmetic mean)",
"the sum of the values divided by how many there are",
"গড়",
"অ্যাভারেজ (অ্যারিথমেটিক মিন)"
]
]
},
{
"id": "Q085",
"sec": "quant",
"diff": 2,
"q": "<p>Which of the following lines are perpendicular to the line y = 2x + 1? Select ALL that apply.</p>",
"solve": "Perpendicular slope = −1/2. A: −1/2. B: y = −x/2, slope −1/2. C: y = −x/2 + 3.5, slope −1/2. D: 2 (parallel). E: −2. F: 1/2.",
"expl": "Perpendicular slopes are negative reciprocals: multiply to −1. Rewrite each line as y = mx + b.",
"bn": "y = 2x + 1 এর লম্ব রেখার ঢাল −1/2। প্রতিটি রেখাকে y = mx + b আকারে লিখে মিলিয়ে দেখুন।",
"ansText": "A, B, C",
"kind": "ma",
"opts": [
"y = −x/2 + 3",
"2y = −x",
"x + 2y = 7",
"y = 2x − 1",
"2x + y = 0",
"y = 0.5x"
],
"ans": [
0,
1,
2
],
"topic": "Algebra",
"sub": "Perpendicular lines",
"concept": "Perpendicular slopes multiply to −1: slope −1/2.",
"why": [
"Correct: slope −1/2.",
"Correct: y = −x/2.",
"Correct: y = −x/2 + 3.5.",
"Slope 2: parallel, not perpendicular.",
"Slope −2.",
"Slope +1/2."
],
"words": [
[
"perpendicular",
"meeting at a right angle (90°)",
"লম্ব",
"পারপেন্ডিকুলার"
],
[
"parallel",
"never meeting; same slope",
"সমান্তরাল",
"প্যারালাল"
],
[
"slope",
"steepness of a line: rise ÷ run",
"ঢাল",
"স্লোপ"
]
]
},
{
"id": "Q086",
"sec": "quant",
"diff": 2,
"q": "<p>Which of the following numbers are prime? Select ALL that apply.</p>",
"solve": "51 = 3 · 17, 57 = 3 · 19, 87 = 3 · 29, 91 = 7 · 13. 53, 59 and 97 are prime.",
"expl": "Digit-sum test for 3 catches 51, 57, 87. 91 = 7 × 13 is the most common trap.",
"bn": "কোনগুলো মৌলিক? 53, 59, 97। 51, 57, 87 তিন দিয়ে বিভাজ্য, 91 = 7 × 13।",
"ansText": "B, D, G",
"kind": "ma",
"opts": [
"51",
"53",
"57",
"59",
"87",
"91",
"97"
],
"ans": [
1,
3,
6
],
"topic": "Arithmetic",
"sub": "Prime numbers",
"concept": "Test divisibility by 2, 3, 5, 7 (up to √n).",
"why": [
"51 = 3 × 17.",
"Correct.",
"57 = 3 × 19.",
"Correct.",
"87 = 3 × 29.",
"91 = 7 × 13.",
"Correct."
],
"words": [
[
"prime",
"a number greater than 1 with exactly two divisors, 1 and itself",
"মৌলিক সংখ্যা",
"প্রাইম"
],
[
"divisor",
"a number that divides another exactly (same as factor)",
"উৎপাদক, ভাজক",
"ডিভাইজার"
]
]
},
{
"id": "Q087",
"sec": "quant",
"diff": 3,
"q": "<p>x and y are integers and |x| + |y| = 4. Which of the following could be the value of xy? Select ALL that apply.</p>",
"solve": "(|x|, |y|) can be (0, 4), (1, 3), (2, 2), (3, 1), (4, 0). So |xy| is 0, 3 or 4, and the sign can be + or −. Possible xy: 0, ±3, ±4.",
"expl": "List the absolute value pairs first, then think about signs.",
"bn": "|x| + |y| = 4 হলে |xy| হতে পারে 0, 3, 4 (চিহ্ন যোগ বা বিয়োগ)। তাই −4, 0, 3, 4 সম্ভব।",
"ansText": "A, C, D, E",
"kind": "ma",
"opts": [
"−4",
"−2",
"0",
"3",
"4",
"6"
],
"ans": [
0,
2,
3,
4
],
"topic": "Algebra",
"sub": "Absolute value cases",
"concept": "List |x|, |y| pairs, then choose signs.",
"why": [
"Correct: 2 × (−2).",
"No pair gives ±2.",
"Correct: 0 × 4.",
"Correct: 1 × 3.",
"Correct: 2 × 2.",
"No pair gives 6."
],
"words": [
[
"absolute value",
"the distance of a number from 0, always ≥ 0",
"পরম মান",
"অ্যাবসলিউট ভ্যালু"
],
[
"integer",
"a whole number: ..., −2, −1, 0, 1, 2, ...",
"পূর্ণসংখ্যা",
"ইন্টিজার"
]
]
},
{
"id": "Q088",
"sec": "quant",
"diff": 3,
"q": "<p>Two positive integers have a greatest common divisor of 6 and a least common multiple of 72. Which of the following could be one of the integers? Select ALL that apply.</p>",
"solve": "Product = GCD × LCM = 432. Write the numbers as 6m and 6n with m, n coprime and mn = 12: (1, 12) or (3, 4). Numbers: 6 and 72, or 18 and 24.",
"expl": "Key fact: GCD × LCM = product of the two numbers.",
"bn": "দুটি সংখ্যার গসাগু 6, লসাগু 72। সম্ভাব্য জোড়া (6, 72) ও (18, 24)।",
"ansText": "A, C, D, F",
"kind": "ma",
"opts": [
"6",
"12",
"18",
"24",
"36",
"72"
],
"ans": [
0,
2,
3,
5
],
"topic": "Arithmetic",
"sub": "GCD and LCM",
"concept": "GCD × LCM = product of the two numbers.",
"why": [
"Correct: pair (6, 72).",
"12 and 36 have GCD 12.",
"Correct: pair (18, 24).",
"Correct: pair (18, 24).",
"36 would pair with 12 (GCD 12).",
"Correct: pair (6, 72)."
],
"words": [
[
"greatest common divisor",
"the largest number dividing both numbers",
"গরিষ্ঠ সাধারণ গুণনীয়ক (গসাগু)",
"গ্রেটেস্ট কমন ডিভাইজার"
],
[
"least common multiple",
"the smallest number both numbers divide",
"লঘিষ্ঠ সাধারণ গুণিতক (লসাগু)",
"লিস্ট কমন মাল্টিপল"
]
]
},
{
"id": "Q089",
"sec": "quant",
"diff": 2,
"q": "<p>If 2x + 3y = 12 and 3x + 2y = 13, what is the value of x − y?</p>",
"solve": "Subtract the first equation from the second: (3x + 2y) − (2x + 3y) = 13 − 12, so x − y = 1.",
"expl": "GRE often asks for a combination (x − y, x + y). Add or subtract the equations before solving for x and y.",
"bn": "দ্বিতীয় সমীকরণ থেকে প্রথমটি বিয়োগ করলেই x − y = 1।",
"ansText": "1",
"kind": "ne",
"val": 1.0,
"unit": "",
"topic": "Algebra",
"sub": "Systems of equations",
"concept": "Subtract the equations to get x − y directly.",
"traps": "Trap: 5 (that is x + y).",
"words": []
},
{
"id": "Q090",
"sec": "quant",
"diff": 2,
"q": "<p>A number is increased by 30%, and the result is then decreased by 30%. The final value is 182. What was the original number?</p>",
"solve": "Original × 1.3 × 0.7 = original × 0.91 = 182. Original = 200.",
"expl": "Successive changes multiply. +30% then −30% is a 9% loss.",
"bn": "একটি সংখ্যা 30% বাড়িয়ে পরে 30% কমানো হলো, ফল 182। মূল × 0.91 = 182, তাই মূল সংখ্যা 200।",
"ansText": "200",
"kind": "ne",
"val": 200.0,
"unit": "",
"topic": "Arithmetic",
"sub": "Successive percents",
"concept": "×1.3 then ×0.7 = ×0.91.",
"traps": "Trap: 182 (assuming +30% and −30% cancel).",
"words": [
[
"percent",
"out of 100",
"শতাংশ",
"পারসেন্ট"
]
]
},
{
"id": "Q091",
"sec": "quant",
"diff": 3,
"q": "<p>How many three-digit positive integers have three different digits?</p>",
"solve": "Hundreds digit: 9 choices (1 to 9). Tens: 9 (any except the hundreds digit, 0 allowed). Units: 8. Total 9 × 9 × 8 = 648.",
"expl": "Fill the most restricted position first (the first digit cannot be 0).",
"bn": "তিন অঙ্কের কতগুলো সংখ্যায় তিনটি অঙ্কই ভিন্ন? 9 × 9 × 8 = 648।",
"ansText": "648",
"kind": "ne",
"val": 648.0,
"unit": "",
"topic": "Data Analysis",
"sub": "Counting",
"concept": "Fill the most restricted place first (first digit cannot be 0).",
"traps": "Traps: 720 (allows a leading 0), 504.",
"words": [
[
"integer",
"a whole number: ..., −2, −1, 0, 1, 2, ...",
"পূর্ণসংখ্যা",
"ইন্টিজার"
]
]
},
{
"id": "Q092",
"sec": "quant",
"diff": 2,
"q": "<p>The average of 10 test scores is 80. When the highest and lowest scores are removed, the average of the remaining scores is 81. What is the sum of the highest and lowest scores?</p>",
"solve": "Total = 800. Remaining 8 scores sum to 8 × 81 = 648. Removed sum = 800 − 648 = 152.",
"expl": "Average problems become easy once you use sums.",
"bn": "10টি নম্বরের গড় 80; সর্বোচ্চ ও সর্বনিম্ন বাদ দিলে বাকি 8টির গড় 81। বাদ দেওয়া দুটির যোগফল 152।",
"ansText": "152",
"kind": "ne",
"val": 152.0,
"unit": "",
"topic": "Data Analysis",
"sub": "Mean",
"concept": "Sum = mean × count; removed sum = 800 − 648.",
"traps": "Trap: 160 (2 × 80).",
"words": [
[
"average (arithmetic mean)",
"the sum of the values divided by how many there are",
"গড়",
"অ্যাভারেজ (অ্যারিথমেটিক মিন)"
]
]
},
{
"id": "Q093",
"sec": "quant",
"diff": 1,
"q": "<p>What is the area of the triangle with vertices (0, 0), (6, 0) and (2, 5)?</p>",
"solve": "Base along the x-axis = 6. Height = y-coordinate of the third point = 5. Area = (1/2)(6)(5) = 15.",
"expl": "If one side lies on an axis, use it as the base.",
"bn": "শীর্ষবিন্দু (0,0), (6,0), (2,5) এর ত্রিভুজের ক্ষেত্রফল: ভূমি 6, উচ্চতা 5, ক্ষেত্রফল 15।",
"ansText": "15",
"kind": "ne",
"val": 15.0,
"unit": "",
"topic": "Geometry",
"sub": "Triangle area on a grid",
"concept": "Use the side on an axis as the base.",
"traps": "Trap: 30 (forgetting ½).",
"words": [
[
"area",
"the space inside a flat shape",
"ক্ষেত্রফল",
"এরিয়া"
],
[
"vertex",
"a corner point of a shape or graph",
"শীর্ষবিন্দু",
"ভার্টেক্স"
],
[
"coordinate plane",
"the xy-plane with x- and y-axes",
"স্থানাঙ্ক তল",
"কোঅর্ডিনেট প্লেন"
]
]
},
{
"id": "Q094",
"sec": "quant",
"diff": 2,
"q": "<p>An integer is chosen at random from 1 to 30, inclusive. What is the probability that it is prime? Give your answer as a fraction.</p>",
"solve": "Primes up to 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, which is 10 numbers. P = 10/30 = 1/3.",
"expl": "1 is not prime. 2 is prime.",
"bn": "1 থেকে 30 এর মধ্যে মৌলিক সংখ্যা 10টি, তাই সম্ভাবনা 10/30 = 1/3।",
"ansText": "1/3 (or 10/30)",
"kind": "frac",
"val": 0.3333333333333333,
"unit": "",
"topic": "Data Analysis",
"sub": "Probability",
"concept": "Count primes up to 30 (1 is not prime).",
"traps": "Trap: 11/30 (counting 1).",
"words": [
[
"probability",
"how likely an event is, from 0 to 1",
"সম্ভাবনা",
"প্রোবাবিলিটি"
],
[
"prime",
"a number greater than 1 with exactly two divisors, 1 and itself",
"মৌলিক সংখ্যা",
"প্রাইম"
]
]
},
{
"id": "Q095",
"sec": "quant",
"diff": 2,
"q": "<p>A 40-pound mixture of almonds and cashews has almonds and cashews in the ratio 2 : 3 by weight. How many pounds of almonds must be added so that the ratio becomes 1 : 1?</p>",
"solve": "Almonds = 16 lb, cashews = 24 lb. To be equal, almonds must become 24: add 8 pounds.",
"expl": "Find the actual amounts first; the cashews do not change.",
"bn": "40 পাউন্ড মিশ্রণে কাঠবাদাম:কাজু = 2:3 (16 ও 24 পাউন্ড)। 1:1 করতে 8 পাউন্ড কাঠবাদাম যোগ করতে হবে।",
"ansText": "8",
"kind": "ne",
"val": 8.0,
"unit": "",
"topic": "Arithmetic",
"sub": "Ratios in mixtures",
"concept": "Find the actual amounts first; the other part stays fixed.",
"traps": "Trap: 4 or 16 (using the ratio numbers directly).",
"words": [
[
"ratio",
"a comparison of two amounts, a : b",
"অনুপাত",
"রেশিও"
]
]
},
{
"id": "Q096",
"sec": "quant",
"diff": 2,
"q": "<p>Scores on a test are approximately normally distributed with a mean of 500 and a standard deviation of 100. Approximately what percent of the scores are above 700? Use the rule that about 95% of a normal distribution lies within 2 standard deviations of the mean.</p>",
"solve": "700 is 2 standard deviations above the mean. About 95% lie between 300 and 700, so 5% lie outside, half above: 2.5%.",
"expl": "Know the 68-95-99.7 rule; the GRE uses it for approximate percent questions.",
"bn": "গড় 500, আদর্শ বিচ্যুতি 100। 700 হলো গড়ের 2 SD উপরে। 95% মান 300 থেকে 700 এর মধ্যে, বাকি 5% এর অর্ধেক (2.5%) 700 এর উপরে।",
"ansText": "2.5",
"kind": "ne",
"val": 2.5,
"unit": "",
"accept": [
2.5,
2.3,
2.28
],
"topic": "Data Analysis",
"sub": "Normal distribution",
"concept": "68% within 1 SD, 95% within 2 SD, 99.7% within 3 SD.",
"traps": "Trap: 5 (both tails instead of one).",
"words": [
[
"normal distribution",
"a symmetric bell-shaped spread of data",
"স্বাভাবিক বণ্টন",
"নরমাল ডিস্ট্রিবিউশন"
],
[
"standard deviation",
"a measure of how spread out the values are",
"আদর্শ বিচ্যুতি",
"স্ট্যান্ডার্ড ডিভিয়েশন"
],
[
"percent",
"out of 100",
"শতাংশ",
"পারসেন্ট"
]
]
},
{
"id": "Q097",
"sec": "quant",
"diff": 1,
"q": "<p>Women studying science make up what percent of all 400 students?</p>",
"solve": "60 / 400 = 0.15 = 15%.",
"expl": "Read the question's base carefully: 'of all students', not 'of science students' (40%) or 'of women' (31.6%).",
"bn": "কলেজ W এর ছাত্রছাত্রীর সারণি। বিজ্ঞানে পড়া নারীরা মোট 400 জনের কত শতাংশ? 60/400 = 15%।",
"ansText": "A",
"group": "D2",
"kind": "mc",
"opts": [
"15%",
"25%",
"31.6%",
"40%",
"60%"
],
"ans": [
0
],
"topic": "Data Analysis",
"sub": "Tables: percent of total",
"concept": "Check the base of the percent (of all, of women, of science).",
"why": [
"Correct: 60/400.",
"25% is not a valid share here.",
"31.6% is the share of women.",
"40% is the share of science students.",
"60 is the count, not a percent."
],
"words": [
[
"percent",
"out of 100",
"শতাংশ",
"পারসেন্ট"
]
]
},
{
"id": "Q098",
"sec": "quant",
"diff": 2,
"q": "<p>What is the ratio of men to women among business students? Give your answer as a fraction.</p>",
"solve": "Men : women in business = 80 : 50 = 8/5.",
"expl": "Keep the order the question asks: men first, then women.",
"bn": "ব্যবসায় শিক্ষার্থীদের মধ্যে পুরুষ ও নারীর অনুপাত 80:50 = 8/5।",
"ansText": "8/5 (or 80/50)",
"group": "D2",
"kind": "frac",
"val": 1.6,
"unit": "",
"topic": "Data Analysis",
"sub": "Tables: ratios",
"concept": "Keep the order asked: men to women.",
"traps": "Trap: 5/8 (women to men).",
"words": [
[
"ratio",
"a comparison of two amounts, a : b",
"অনুপাত",
"রেশিও"
]
]
},
{
"id": "Q099",
"sec": "quant",
"diff": 2,
"q": "<p>Which of the following statements are true? Select ALL that apply.</p>",
"solve": "A: 210/400 = 52.5% ✓. B: women share: science 60/150 = 40%, arts 80/120 ≈ 66.7%, business 50/130 ≈ 38.5% ✓. C: business 130, science 150 ✗.",
"expl": "Check each statement separately with the numbers.",
"bn": "কোন বক্তব্যগুলো সত্য? অর্ধেকের বেশি পুরুষ (সত্য); নিজ বিভাগে কলায় নারীর অনুপাত সর্বোচ্চ (সত্য); ব্যবসায় বিজ্ঞানের চেয়ে বেশি (মিথ্যা)।",
"ansText": "A, B",
"group": "D2",
"kind": "ma",
"opts": [
"More than half of all students are men.",
"Within its own field, arts has the highest percent of women.",
"Business has more students than science."
],
"ans": [
0,
1
],
"topic": "Data Analysis",
"sub": "Tables: true statements",
"concept": "Check each statement separately with the numbers.",
"why": [
"Correct: 210/400 = 52.5%.",
"Correct: arts 66.7% women.",
"Business 130 < science 150."
],
"words": [
[
"percent",
"out of 100",
"শতাংশ",
"পারসেন্ট"
]
]
},
{
"id": "Q100",
"sec": "quant",
"diff": 3,
"q": "<p>If 20% of the women in science and 10% of the men in science switched to business, how many students would business then have?</p>",
"solve": "20% of 60 = 12 women; 10% of 90 = 9 men. Business = 130 + 12 + 9 = 151.",
"expl": "Apply each percent to its own group, then add to the original total.",
"bn": "বিজ্ঞানের 20% নারী (12 জন) ও 10% পুরুষ (9 জন) ব্যবসায় গেলে ব্যবসায় শিক্ষার্থী হবে 130 + 21 = 151।",
"ansText": "C",
"group": "D2",
"kind": "mc",
"opts": [
"141",
"148",
"151",
"156",
"171"
],
"ans": [
2
],
"topic": "Data Analysis",
"sub": "Tables: what-if changes",
"concept": "Apply each percent to its own group, then add.",
"why": [
"141 misses some movers.",
"148 is a slip.",
"Correct: 130 + 12 + 9 = 151.",
"156 is a slip.",
"171 counts too many."
],
"words": [
[
"percent",
"out of 100",
"শতাংশ",
"পারসেন্ট"
]
]
}
],
"verbal": [
{
"id": "V001",
"sec": "verbal",
"kind": "tc",
"diff": 1,
"q": "Although the senator was known for her _____ speeches, her final address was strikingly brief.",
"solve": "Clue: 'Although ... strikingly brief'. The blank must be the opposite of brief: long and wordy. <b>prolix</b> = using too many words.",
"expl": "'Laconic' means brief, the opposite of what we need. Words like 'although', 'but', 'yet' signal a contrast.",
"bn": "যদিও সিনেটর তার _____ বক্তৃতার জন্য পরিচিত ছিলেন, তার শেষ ভাষণটি ছিল আশ্চর্যরকম সংক্ষিপ্ত। prolix = অতি দীর্ঘ, বাগাড়ম্বরপূর্ণ; laconic = স্বল্পভাষী; trenchant = তীক্ষ্ণ; candid = খোলামেলা।",
"blanks": [
[
"prolix",
"eloquent",
"trenchant",
"candid",
"laconic"
]
],
"ans": [
0
],
"ansText": "prolix",
"om": [
[
[
"prolix",
"too long and wordy",
"অতি দীর্ঘ, বাগাড়ম্বরপূর্ণ",
"প্রোলিক্স"
],
[
"eloquent",
"speaking well and movingly",
"বাগ্মী, সুবক্তা",
"এলোকোয়েন্ট"
],
[
"trenchant",
"sharp, clear and strong",
"তীক্ষ্ণ, জোরালো",
"ট্রেঞ্চেন্ট"
],
[
"candid",
"honest and open",
"খোলামেলা, অকপট",
"ক্যান্ডিড"
],
[
"laconic",
"using very few words",
"স্বল্পভাষী",
"লাকনিক"
]
]
],
"topic": "Text Completion",
"sub": "1-blank"
},
{
"id": "V002",
"sec": "verbal",
"kind": "tc",
"diff": 2,
"q": "The scientist's reputation for _____ meant that colleagues rarely questioned her data, even when the results seemed improbable.",
"solve": "People trust her data, so she must be known for honesty. <b>probity</b> = strong moral honesty.",
"expl": "'Temerity' (rash boldness) and 'levity' (lack of seriousness) would make people doubt her, not trust her.",
"bn": "বিজ্ঞানীর _____ এর সুনামের কারণে সহকর্মীরা তার তথ্য নিয়ে খুব কমই প্রশ্ন তুলত। probity = সততা, ন্যায়নিষ্ঠা; temerity = দুঃসাহস; levity = চপলতা; diffidence = আত্মবিশ্বাসের অভাব; avarice = লোভ।",
"blanks": [
[
"temerity",
"avarice",
"probity",
"diffidence",
"levity"
]
],
"ans": [
2
],
"ansText": "probity",
"om": [
[
[
"temerity",
"rash boldness",
"দুঃসাহস, ধৃষ্টতা",
"টেমেরিটি"
],
[
"avarice",
"extreme greed for money",
"অর্থলোভ",
"অ্যাভারিস"
],
[
"probity",
"strong honesty",
"সততা, ন্যায়পরায়ণতা",
"প্রোবিটি"
],
[
"diffidence",
"shyness, lack of confidence",
"সংকোচ, আত্মবিশ্বাসের অভাব",
"ডিফিডেন্স"
],
[
"levity",
"lack of seriousness",
"চপলতা, লঘুতা",
"লেভিটি"
]
]
],
"topic": "Text Completion",
"sub": "1-blank"
},
{
"id": "V003",
"sec": "verbal",
"kind": "tc",
"diff": 1,
"q": "Far from being _____, the novel's ending had been foreshadowed so heavily that most readers guessed it by the second chapter.",
"solve": "'Far from being X' means it was the opposite of X. The ending was easy to guess, so it was far from <b>unforeseen</b> (unexpected).",
"expl": "'Hackneyed' (overused) agrees with 'easy to guess', so it cannot follow 'far from'.",
"bn": "অপ্রত্যাশিত হওয়া তো দূরের কথা, উপন্যাসের সমাপ্তি এত বেশি আগে থেকে ইঙ্গিত দেওয়া ছিল যে বেশিরভাগ পাঠক দ্বিতীয় অধ্যায়েই অনুমান করে ফেলেছিল। unforeseen = অপ্রত্যাশিত; hackneyed = বহুল ব্যবহৃত, গতানুগতিক; foreshadow = আগাম ইঙ্গিত দেওয়া।",
"blanks": [
[
"poignant",
"gratuitous",
"hackneyed",
"unforeseen",
"contrived"
]
],
"ans": [
3
],
"ansText": "unforeseen",
"om": [
[
[
"poignant",
"deeply sad, moving",
"মর্মস্পর্শী",
"পয়নিয়েন্ট"
],
[
"gratuitous",
"unnecessary, without reason",
"অপ্রয়োজনীয়, অকারণ",
"গ্রাটুইটাস"
],
[
"hackneyed",
"overused, unoriginal",
"বহুল ব্যবহৃত, গতানুগতিক",
"হ্যাকনিড"
],
[
"unforeseen",
"not expected",
"অপ্রত্যাশিত",
"আনফোরসিন"
],
[
"contrived",
"artificial, forced",
"কৃত্রিম, সাজানো",
"কনট্রাইভড"
]
]
],
"topic": "Text Completion",
"sub": "1-blank"
},
{
"id": "V004",
"sec": "verbal",
"kind": "tc",
"diff": 2,
"q": "Critics dismissed the policy as merely _____: a gesture meant to calm public anger rather than to solve the underlying problem.",
"solve": "The colon explains the blank: something that calms the symptom but does not fix the cause. <b>palliative</b> = reducing pain or anger without curing.",
"expl": "Text after a colon usually DEFINES the blank. Match the definition.",
"bn": "সমালোচকরা নীতিটিকে নিছক _____ বলে উড়িয়ে দিলেন: জনগণের রাগ কমানোর একটি প্রচেষ্টা, মূল সমস্যার সমাধান নয়। palliative = উপশমকারী (রোগ সারায় না, কষ্ট কমায়); draconian = অতি কঠোর; punitive = শাস্তিমূলক।",
"blanks": [
[
"comprehensive",
"palliative",
"punitive",
"draconian",
"innovative"
]
],
"ans": [
1
],
"ansText": "palliative",
"om": [
[
[
"comprehensive",
"covering everything",
"পূর্ণাঙ্গ, সর্বব্যাপী",
"কমপ্রিহেনসিভ"
],
[
"palliative",
"eases pain without curing",
"উপশমকারী",
"প্যালিয়েটিভ"
],
[
"punitive",
"meant to punish",
"শাস্তিমূলক",
"পিউনিটিভ"
],
[
"draconian",
"extremely harsh",
"অতি কঠোর",
"ড্রাকোনিয়ান"
],
[
"innovative",
"new and creative",
"উদ্ভাবনী",
"ইনোভেইটিভ"
]
]
],
"topic": "Text Completion",
"sub": "1-blank"
},
{
"id": "V005",
"sec": "verbal",
"kind": "tc",
"diff": 1,
"q": "His _____ manner at the meeting surprised everyone, since he was usually the most talkative person in the room.",
"solve": "Everyone was surprised because he is usually talkative, so this time he was quiet. <b>reticent</b> = not revealing thoughts, quiet.",
"expl": "'Garrulous' means talkative, the usual behavior, not the surprising one.",
"bn": "সভায় তার _____ আচরণ সবাইকে অবাক করেছিল, কারণ সাধারণত তিনিই সবচেয়ে বেশি কথা বলতেন। reticent = চাপা স্বভাবের, কম কথা বলা; garrulous = বাচাল; ebullient = উচ্ছ্বসিত; affable = বন্ধুসুলভ।",
"blanks": [
[
"bombastic",
"affable",
"ebullient",
"reticent",
"garrulous"
]
],
"ans": [
3
],
"ansText": "reticent",
"om": [
[
[
"bombastic",
"full of big words, little meaning",
"বাগাড়ম্বরপূর্ণ",
"বমব্যাস্টিক"
],
[
"affable",
"friendly and easy to talk to",
"বন্ধুসুলভ, মিশুক",
"অ্যাফাবল"
],
[
"ebullient",
"full of excited energy",
"উচ্ছ্বসিত, প্রাণবন্ত",
"ইবুলিয়েন্ট"
],
[
"reticent",
"quiet, keeps thoughts private",
"চাপা স্বভাবের, স্বল্পভাষী",
"রেটিসেন্ট"
],
[
"garrulous",
"talks too much",
"বাচাল",
"গ্যারুলাস"
]
]
],
"topic": "Text Completion",
"sub": "1-blank"
},
{
"id": "V006",
"sec": "verbal",
"kind": "tc",
"diff": 1,
"q": "The CEO's decision to cut research funding seemed _____ to many investors: saving money now would leave the company with nothing new to sell in five years.",
"solve": "The colon describes a decision that helps now but hurts later. That is <b>shortsighted</b>.",
"expl": "'Prescient' (seeing the future well) and 'judicious' (wise) are the opposite of the meaning.",
"bn": "গবেষণার বাজেট কমানোর সিদ্ধান্ত বিনিয়োগকারীদের কাছে _____ মনে হলো: এখন টাকা বাঁচালে পাঁচ বছর পর বিক্রির মতো নতুন কিছু থাকবে না। shortsighted = অদূরদর্শী; prescient = দূরদর্শী; judicious = বিবেচনাপূর্ণ; magnanimous = উদার।",
"blanks": [
[
"prescient",
"audacious",
"shortsighted",
"magnanimous",
"judicious"
]
],
"ans": [
2
],
"ansText": "shortsighted",
"om": [
[
[
"prescient",
"knowing the future",
"দূরদর্শী",
"প্রেশেন্ট"
],
[
"audacious",
"very bold, daring",
"দুঃসাহসী",
"অডেইশাস"
],
[
"shortsighted",
"not thinking about the future",
"অদূরদর্শী",
"শর্টসাইটেড"
],
[
"magnanimous",
"generous, forgiving",
"উদার, মহানুভব",
"ম্যাগন্যানিমাস"
],
[
"judicious",
"wise, good judgment",
"বিবেচনাপূর্ণ",
"জুডিশাস"
]
]
],
"topic": "Text Completion",
"sub": "1-blank"
},
{
"id": "V007",
"sec": "verbal",
"kind": "tc",
"diff": 2,
"q": "Although her early experiments were _____, they laid the groundwork for every later discovery in the field.",
"solve": "'Although' sets a contrast with 'laid the groundwork for every later discovery'. So the experiments were simple and basic: <b>rudimentary</b>.",
"expl": "'Fraudulent' experiments would not lay real groundwork. Choose the word that contrasts with importance, not one that destroys the logic.",
"bn": "যদিও তার প্রথম দিকের পরীক্ষাগুলো _____ ছিল, সেগুলোই পরবর্তী সব আবিষ্কারের ভিত্তি তৈরি করেছিল। rudimentary = প্রাথমিক, মৌলিক স্তরের; exhaustive = পূর্ণাঙ্গ; fraudulent = প্রতারণাপূর্ণ।",
"blanks": [
[
"fraudulent",
"sophisticated",
"rudimentary",
"exhaustive",
"celebrated"
]
],
"ans": [
2
],
"ansText": "rudimentary",
"om": [
[
[
"fraudulent",
"dishonest, cheating",
"প্রতারণাপূর্ণ",
"ফ্রডিউলেন্ট"
],
[
"sophisticated",
"complex, advanced",
"উন্নত, পরিশীলিত",
"সফিস্টিকেইটেড"
],
[
"rudimentary",
"basic, simple",
"প্রাথমিক, মৌলিক",
"রুডিমেন্টারি"
],
[
"exhaustive",
"complete, very thorough",
"পূর্ণাঙ্গ, নিখুঁত",
"ইগজস্টিভ"
],
[
"celebrated",
"famous and praised",
"বিখ্যাত",
"সেলিব্রেইটেড"
]
]
],
"topic": "Text Completion",
"sub": "1-blank"
},
{
"id": "V008",
"sec": "verbal",
"kind": "tc",
"diff": 1,
"q": "The diplomat was famous for her _____: she could deliver bad news so gently that the listener almost thanked her.",
"solve": "Giving bad news gently is a skill called <b>tact</b> (sensitivity in dealing with people).",
"expl": "'Bluntness' is the direct opposite.",
"bn": "কূটনীতিক তার _____ এর জন্য বিখ্যাত ছিলেন: তিনি খারাপ খবর এত কোমলভাবে দিতেন যে শ্রোতা প্রায় ধন্যবাদ দিত। tact = কৌশলী সৌজন্য, বিচক্ষণ ব্যবহার; bluntness = রূঢ় স্পষ্টতা; pedantry = পাণ্ডিত্য দেখানো; indolence = অলসতা।",
"blanks": [
[
"indolence",
"avarice",
"pedantry",
"bluntness",
"tact"
]
],
"ans": [
4
],
"ansText": "tact",
"om": [
[
[
"indolence",
"laziness",
"অলসতা",
"ইন্ডোলেন্স"
],
[
"avarice",
"extreme greed for money",
"অর্থলোভ",
"অ্যাভারিস"
],
[
"pedantry",
"showing off small learning details",
"পাণ্ডিত্যের বাড়াবাড়ি",
"পেডান্ট্রি"
],
[
"bluntness",
"speaking very directly, even rudely",
"রূঢ় স্পষ্টবাদিতা",
"ব্লান্টনেস"
],
[
"tact",
"skill in handling people kindly",
"কৌশলী সৌজন্য",
"ট্যাক্ট"
]
]
],
"topic": "Text Completion",
"sub": "1-blank"
},
{
"id": "V009",
"sec": "verbal",
"kind": "tc",
"diff": 2,
"q": "Because the original data had been lost, the researchers' conclusions could be neither confirmed nor _____.",
"solve": "'Neither confirmed nor ___' needs the opposite of confirmed: <b>refuted</b> (proved wrong). Without data, you can do neither.",
"expl": "'Neither X nor Y' with a pair often uses opposites.",
"bn": "মূল তথ্য হারিয়ে যাওয়ায় গবেষকদের সিদ্ধান্ত নিশ্চিত করা বা _____ কোনোটাই সম্ভব ছিল না। refute = ভুল প্রমাণ করা, খণ্ডন করা।",
"blanks": [
[
"understood",
"refuted",
"published",
"ignored",
"funded"
]
],
"ans": [
1
],
"ansText": "refuted",
"om": [
[
[
"understood",
"grasped",
"বোঝা গেছে",
"আন্ডারস্টুড"
],
[
"refuted",
"proved wrong",
"খণ্ডিত, ভুল প্রমাণিত",
"রিফিউটেড"
],
[
"published",
"made public in print",
"প্রকাশিত",
"পাবলিশড"
],
[
"ignored",
"not noticed on purpose",
"উপেক্ষিত",
"ইগনোর্ড"
],
[
"funded",
"given money",
"অর্থায়িত",
"ফান্ডেড"
]
]
],
"topic": "Text Completion",
"sub": "1-blank"
},
{
"id": "V010",
"sec": "verbal",
"kind": "tc",
"diff": 2,
"q": "What began as a _____ disagreement over a single footnote grew into a feud that divided the department for a decade.",
"solve": "'Began as ... grew into a feud' shows change from small to big. So the start was <b>trivial</b> (unimportant).",
"expl": "'Acrimonious' and 'vitriolic' (bitter) describe the later feud, not the small beginning.",
"bn": "একটি পাদটীকা নিয়ে যে _____ মতবিরোধ শুরু হয়েছিল, তা এক দশক ধরে বিভাগকে বিভক্ত করা শত্রুতায় পরিণত হলো। trivial = তুচ্ছ; acrimonious = তিক্ত; vitriolic = বিদ্বেষপূর্ণ; protracted = দীর্ঘস্থায়ী।",
"blanks": [
[
"notorious",
"vitriolic",
"acrimonious",
"trivial",
"protracted"
]
],
"ans": [
3
],
"ansText": "trivial",
"om": [
[
[
"notorious",
"famous for something bad",
"কুখ্যাত",
"নোটোরিয়াস"
],
[
"vitriolic",
"full of bitter hate",
"বিদ্বেষপূর্ণ",
"ভিট্রিঅলিক"
],
[
"acrimonious",
"angry and bitter",
"তিক্ত, ঝগড়াটে",
"অ্যাক্রিমোনিয়াস"
],
[
"trivial",
"unimportant",
"তুচ্ছ",
"ট্রিভিয়াল"
],
[
"protracted",
"lasting a long time",
"দীর্ঘস্থায়ী",
"প্রোট্র্যাক্টেড"
]
]
],
"topic": "Text Completion",
"sub": "1-blank"
},
{
"id": "V011",
"sec": "verbal",
"kind": "tc",
"diff": 1,
"q": "The early reviews of the film were (i)_____, but as audiences discovered its subtle humor, critical opinion became far more (ii)_____.",
"solve": "Audiences 'discovered its humor', so opinion improved: (ii) <b>favorable</b>. 'But' and 'far more' show the start was weak: (i) <b>lukewarm</b>.",
"expl": "Start with the blank that has the clearest clue (here blank ii), then go back.",
"bn": "ছবির প্রথম দিকের সমালোচনা ছিল (i)_____, কিন্তু দর্শক এর সূক্ষ্ম রসিকতা আবিষ্কার করার পর সমালোচকদের মত অনেক বেশি (ii)_____ হলো। lukewarm = নিরুত্তাপ; rapturous/effusive = উচ্ছ্বসিত; favorable = অনুকূল।",
"blanks": [
[
"effusive",
"rapturous",
"lukewarm"
],
[
"hostile",
"favorable",
"indifferent"
]
],
"ans": [
2,
1
],
"ansText": "(i) lukewarm, (ii) favorable",
"om": [
[
[
"effusive",
"showing feeling too much",
"উচ্ছ্বাসপূর্ণ",
"ইফিউসিভ"
],
[
"rapturous",
"full of great joy",
"উল্লসিত, উচ্ছ্বসিত",
"র‍্যাপচারাস"
],
[
"lukewarm",
"not enthusiastic",
"নিরুত্তাপ, নিরুৎসাহ",
"লুকওয়ার্ম"
]
],
[
[
"hostile",
"unfriendly, against",
"শত্রুভাবাপন্ন, বিরূপ",
"হস্টাইল"
],
[
"favorable",
"positive, approving",
"অনুকূল",
"ফেইভারাবল"
],
[
"indifferent",
"not caring",
"উদাসীন",
"ইনডিফারেন্ট"
]
]
],
"topic": "Text Completion",
"sub": "2-blank"
},
{
"id": "V012",
"sec": "verbal",
"kind": "tc",
"diff": 2,
"q": "Because the evidence was largely (i)_____, the jury found it difficult to reach a verdict; no single fact (ii)_____ the defendant's guilt.",
"solve": "The jury had difficulty, so no fact <b>established</b> (proved) guilt. Evidence that only suggests but does not prove is <b>circumstantial</b>.",
"expl": "'Conclusive' evidence would make the verdict easy, which contradicts 'difficult'.",
"bn": "প্রমাণগুলো মূলত (i)_____ হওয়ায় জুরির পক্ষে রায় দেওয়া কঠিন ছিল; কোনো একক তথ্য অভিযুক্তের দোষ (ii)_____ করেনি। circumstantial = পারিপার্শ্বিক (সরাসরি নয়); conclusive = চূড়ান্ত; establish = প্রতিষ্ঠা করা, প্রমাণ করা।",
"blanks": [
[
"fabricated",
"circumstantial",
"conclusive"
],
[
"established",
"obscured",
"mitigated"
]
],
"ans": [
1,
0
],
"ansText": "(i) circumstantial, (ii) established",
"om": [
[
[
"fabricated",
"made up, false",
"বানোয়াট",
"ফ্যাব্রিকেইটেড"
],
[
"circumstantial",
"suggests but does not prove",
"পারিপার্শ্বিক (সরাসরি প্রমাণ নয়)",
"সারকামস্ট্যানশাল"
],
[
"conclusive",
"proving beyond doubt",
"চূড়ান্ত, নিশ্চিত",
"কনক্লুসিভ"
]
],
[
[
"established",
"proved, set up firmly",
"প্রতিষ্ঠিত, প্রমাণিত",
"এস্টাব্লিশড"
],
[
"obscured",
"hidden, made unclear",
"আড়াল করেছে",
"অবস্কিউর্ড"
],
[
"mitigated",
"made less severe",
"প্রশমিত",
"মিটিগেইটেড"
]
]
],
"topic": "Text Completion",
"sub": "2-blank"
},
{
"id": "V013",
"sec": "verbal",
"kind": "tc",
"diff": 2,
"q": "The historian argues that the empire's collapse was not (i)_____ but gradual, the result of decades of (ii)_____ rather than a single catastrophe.",
"solve": "'Not X but gradual' means X is the opposite of gradual: <b>precipitous</b> (sudden, steep). Decades of slow loss is <b>attrition</b>.",
"expl": "'Protracted' means long, which agrees with 'gradual', so it cannot be the contrast.",
"bn": "ইতিহাসবিদ বলেন সাম্রাজ্যের পতন (i)_____ ছিল না বরং ধীরে ধীরে, যা একক বিপর্যয় নয়, কয়েক দশকের (ii)_____ এর ফল। precipitous = আকস্মিক, খাড়া; attrition = ধীরে ধীরে ক্ষয়; protracted = দীর্ঘায়িত।",
"blanks": [
[
"protracted",
"precipitous",
"inevitable"
],
[
"conquest",
"renewal",
"attrition"
]
],
"ans": [
1,
2
],
"ansText": "(i) precipitous, (ii) attrition",
"om": [
[
[
"protracted",
"lasting a long time",
"দীর্ঘস্থায়ী",
"প্রোট্র্যাক্টেড"
],
[
"precipitous",
"very sudden; very steep",
"আকস্মিক; খাড়া",
"প্রিসিপিটাস"
],
[
"inevitable",
"certain to happen",
"অনিবার্য",
"ইনেভিটাবল"
]
],
[
[
"conquest",
"taking by force",
"বিজয়, দখল",
"কংকোয়েস্ট"
],
[
"renewal",
"starting again, new life",
"নবায়ন, পুনর্জাগরণ",
"রিনিউয়াল"
],
[
"attrition",
"slow wearing down",
"ধীরে ধীরে ক্ষয়",
"অ্যাট্রিশন"
]
]
],
"topic": "Text Completion",
"sub": "2-blank"
},
{
"id": "V014",
"sec": "verbal",
"kind": "tc",
"diff": 3,
"q": "Though the author's prose is often (i)_____, filled with long and winding sentences, her arguments are surprisingly (ii)_____.",
"solve": "'Long and winding sentences' defines (i): <b>turgid</b> (heavy, overblown). 'Though ... surprisingly' needs a positive contrast: <b>cogent</b> (clear and convincing).",
"expl": "'Convoluted' agrees with the bad prose, so it is not a contrast.",
"bn": "যদিও লেখিকার গদ্য প্রায়ই (i)_____, দীর্ঘ ও পেঁচানো বাক্যে ভরা, তার যুক্তিগুলো আশ্চর্যরকম (ii)_____। turgid = ভারী, আড়ম্বরপূর্ণ; cogent = জোরালো ও যুক্তিসঙ্গত; terse = সংক্ষিপ্ত; spurious = ভুয়া।",
"blanks": [
[
"lucid",
"terse",
"turgid"
],
[
"cogent",
"convoluted",
"spurious"
]
],
"ans": [
2,
0
],
"ansText": "(i) turgid, (ii) cogent",
"om": [
[
[
"lucid",
"very clear",
"স্বচ্ছ, প্রাঞ্জল",
"লুসিড"
],
[
"terse",
"short, almost rude",
"সংক্ষিপ্ত, রূঢ়",
"টার্স"
],
[
"turgid",
"heavy, overblown style",
"ফাঁপা আড়ম্বরপূর্ণ",
"টারজিড"
]
],
[
[
"cogent",
"clear and convincing",
"জোরালো ও যুক্তিসঙ্গত",
"কোজেন্ট"
],
[
"convoluted",
"very complicated",
"জটিল, প্যাঁচানো",
"কনভোলুটেড"
],
[
"spurious",
"false, fake",
"ভুয়া, মেকি",
"স্পিউরিয়াস"
]
]
],
"topic": "Text Completion",
"sub": "2-blank"
},
{
"id": "V015",
"sec": "verbal",
"kind": "tc",
"diff": 2,
"q": "Many assumed the CEO's apology was (i)_____, a mere public relations move; but her subsequent decision to donate her bonus suggested genuine (ii)_____.",
"solve": "'A mere public relations move' defines (i): <b>perfunctory</b> (done only as a duty, without real feeling). 'But ... genuine' gives the contrast: real regret, <b>contrition</b>.",
"expl": "'Belated' (late) does not match 'mere public relations move'.",
"bn": "অনেকে ধরে নিয়েছিল সিইও-র ক্ষমাপ্রার্থনা (i)_____, নিছক জনসংযোগ কৌশল; কিন্তু বোনাস দান করার সিদ্ধান্ত প্রকৃত (ii)_____ নির্দেশ করে। perfunctory = দায়সারা; contrition = অনুশোচনা; defiance = অবাধ্যতা।",
"blanks": [
[
"perfunctory",
"belated",
"heartfelt"
],
[
"ambition",
"defiance",
"contrition"
]
],
"ans": [
0,
2
],
"ansText": "(i) perfunctory, (ii) contrition",
"om": [
[
[
"perfunctory",
"done only as a duty, no feeling",
"দায়সারা",
"পারফাংকটরি"
],
[
"belated",
"coming late",
"বিলম্বিত",
"বিলেইটেড"
],
[
"heartfelt",
"sincere, deeply felt",
"আন্তরিক",
"হার্টফেল্ট"
]
],
[
[
"ambition",
"strong wish to succeed",
"উচ্চাকাঙ্ক্ষা",
"অ্যাম্বিশন"
],
[
"defiance",
"open refusal to obey",
"অবাধ্যতা",
"ডিফায়েন্স"
],
[
"contrition",
"deep regret for wrong done",
"অনুশোচনা",
"কনট্রিশন"
]
]
],
"topic": "Text Completion",
"sub": "2-blank"
},
{
"id": "V016",
"sec": "verbal",
"kind": "tc",
"diff": 2,
"q": "The novelist's latest book is (i)_____ her earlier work: where those books were sprawling and digressive, this one is (ii)_____ and tightly plotted.",
"solve": "'Where those were sprawling, this one is ...' shows contrast, so the book is <b>a departure from</b> earlier work. 'Tightly plotted' pairs with <b>economical</b> (no waste).",
"expl": "'Meandering' means wandering, the same as 'sprawling', so it gives no contrast.",
"bn": "উপন্যাসিকের সর্বশেষ বই তার আগের কাজ থেকে (i)_____: আগের বইগুলো ছিল ছড়ানো ও প্রসঙ্গচ্যুত, এটি (ii)_____ ও আঁটসাঁট কাহিনির। departure from = ভিন্ন পথে যাওয়া; economical = মিতব্যয়ী, সংক্ষিপ্ত; digressive = মূল বিষয় থেকে সরে যাওয়া।",
"blanks": [
[
"an imitation of",
"a continuation of",
"a departure from"
],
[
"derivative",
"meandering",
"economical"
]
],
"ans": [
2,
2
],
"ansText": "(i) a departure from, (ii) economical",
"om": [
[
[
"an imitation of",
"a copy of",
"অনুকরণ, নকল",
"অ্যান ইমিটেইশন অভ"
],
[
"a continuation of",
"the same thing going on",
"ধারাবাহিকতা, আগেরটারই চলমান রূপ",
"আ কনটিনিউএইশন অভ"
],
[
"a departure from",
"a clear change from",
"থেকে ভিন্ন পথে যাওয়া",
"আ ডিপার্চার ফ্রম"
]
],
[
[
"derivative",
"copied, not original",
"অনুকরণমূলক, মৌলিক নয়",
"ডিরিভেটিভ"
],
[
"meandering",
"wandering, not direct",
"এঁকেবেঁকে চলা, প্রসঙ্গচ্যুত",
"মিঅ্যান্ডারিং"
],
[
"economical",
"using no more than needed",
"মিতব্যয়ী, বাহুল্যহীন",
"ইকোনমিক্যাল"
]
]
],
"topic": "Text Completion",
"sub": "2-blank"
},
{
"id": "V017",
"sec": "verbal",
"kind": "tc",
"diff": 2,
"q": "Initially (i)_____ about the new vaccine, the public became more accepting once early trials showed it to be both safe and (ii)_____.",
"solve": "'Became more accepting' means people were first cautious: <b>wary</b>. Trials showed it safe and working: <b>efficacious</b> (effective).",
"expl": "'Sanguine' (optimistic) would not need to become 'more accepting'.",
"bn": "শুরুতে নতুন টিকা নিয়ে (i)_____ জনগণ পরে এটি গ্রহণ করে, যখন প্রাথমিক পরীক্ষায় দেখা গেল এটি নিরাপদ ও (ii)_____। wary = সতর্ক, সন্দিহান; sanguine = আশাবাদী; efficacious = কার্যকর।",
"blanks": [
[
"ignorant",
"sanguine",
"wary"
],
[
"efficacious",
"controversial",
"costly"
]
],
"ans": [
2,
0
],
"ansText": "(i) wary, (ii) efficacious",
"om": [
[
[
"ignorant",
"not knowing",
"অজ্ঞ",
"ইগনোরেন্ট"
],
[
"sanguine",
"hopeful, optimistic",
"আশাবাদী",
"স্যাংগুইন"
],
[
"wary",
"cautious",
"সতর্ক, সন্দিহান",
"ওয়েয়ারি"
]
],
[
[
"efficacious",
"effective, works well",
"কার্যকর",
"এফিকেইশাস"
],
[
"controversial",
"causing public disagreement",
"বিতর্কিত",
"কনট্রোভারশাল"
],
[
"costly",
"expensive",
"ব্যয়বহুল",
"কস্টলি"
]
]
],
"topic": "Text Completion",
"sub": "2-blank"
},
{
"id": "V018",
"sec": "verbal",
"kind": "tc",
"diff": 3,
"q": "Though the critic claimed to be (i)_____, her reviews consistently favored writers from her own circle, a pattern that (ii)_____ her professed neutrality.",
"solve": "She 'claimed' neutrality: <b>impartial</b>. Her pattern of favoritism shows the claim is false: it <b>belied</b> (contradicted) her neutrality.",
"expl": "'Belie' = show to be false. It is a high-frequency GRE word.",
"bn": "সমালোচক নিজেকে (i)_____ দাবি করলেও তার রিভিউ সবসময় নিজের পরিচিত লেখকদের পক্ষে যেত, যা তার ঘোষিত নিরপেক্ষতাকে (ii)_____। impartial = নিরপেক্ষ; partisan = পক্ষপাতদুষ্ট; belie = মিথ্যা প্রতিপন্ন করা।",
"blanks": [
[
"partisan",
"impartial",
"prolific"
],
[
"confirmed",
"bolstered",
"belied"
]
],
"ans": [
1,
2
],
"ansText": "(i) impartial, (ii) belied",
"om": [
[
[
"partisan",
"strongly taking one side",
"পক্ষপাতদুষ্ট",
"পারটিজান"
],
[
"impartial",
"fair, not taking sides",
"নিরপেক্ষ",
"ইমপারশাল"
],
[
"prolific",
"producing a lot",
"বহুপ্রজ, প্রচুর সৃষ্টিশীল",
"প্রোলিফিক"
]
],
[
[
"confirmed",
"showed to be true",
"নিশ্চিত করেছে",
"কনফার্মড"
],
[
"bolstered",
"supported, made stronger",
"জোরদার করেছে",
"বোলস্টার্ড"
],
[
"belied",
"showed to be false",
"মিথ্যা প্রতিপন্ন করেছে",
"বিলাইড"
]
]
],
"topic": "Text Completion",
"sub": "2-blank"
},
{
"id": "V019",
"sec": "verbal",
"kind": "tc",
"diff": 2,
"q": "The mayor's critics accused her of (i)_____, arguing that she changed positions whenever public opinion shifted; her supporters saw the same behavior as admirable (ii)_____.",
"solve": "Changing positions often = <b>vacillation</b>. Supporters see the same thing positively: <b>flexibility</b>.",
"expl": "Same behavior, two views: a negative word (i) and a positive word (ii) for one idea.",
"bn": "মেয়রের সমালোচকরা তাকে (i)_____ এর দায়ে অভিযুক্ত করেছিল, কারণ জনমত বদলালেই তিনি অবস্থান বদলাতেন; সমর্থকরা একে প্রশংসনীয় (ii)_____ মনে করত। vacillation = দোদুল্যমানতা; obstinacy = একগুঁয়েমি; flexibility = নমনীয়তা।",
"blanks": [
[
"obstinacy",
"vacillation",
"corruption"
],
[
"consistency",
"rigidity",
"flexibility"
]
],
"ans": [
1,
2
],
"ansText": "(i) vacillation, (ii) flexibility",
"om": [
[
[
"obstinacy",
"stubbornness",
"একগুঁয়েমি",
"অবস্টিনাসি"
],
[
"vacillation",
"changing mind often",
"দোদুল্যমানতা",
"ভ্যাসিলেইশন"
],
[
"corruption",
"dishonest use of power",
"দুর্নীতি",
"করাপশন"
]
],
[
[
"consistency",
"staying the same",
"সামঞ্জস্য, অটলতা",
"কনসিস্টেন্সি"
],
[
"rigidity",
"inability to change",
"অনমনীয়তা",
"রিজিডিটি"
],
[
"flexibility",
"ability to change easily",
"নমনীয়তা",
"ফ্লেক্সিবিলিটি"
]
]
],
"topic": "Text Completion",
"sub": "2-blank"
},
{
"id": "V020",
"sec": "verbal",
"kind": "tc",
"diff": 1,
"q": "Contrary to the popular image of the (i)_____ genius working alone, most major inventions emerged from (ii)_____ effort, with many people improving on one another's ideas.",
"solve": "'Working alone' defines (i): <b>solitary</b>. 'Many people improving on one another's ideas' defines (ii): <b>collective</b>.",
"expl": "'Gregarious' means sociable, the opposite of working alone.",
"bn": "একা কাজ করা (i)_____ প্রতিভার জনপ্রিয় ধারণার বিপরীতে, বেশিরভাগ বড় আবিষ্কার এসেছে (ii)_____ প্রচেষ্টা থেকে। solitary = নিঃসঙ্গ; collective = সম্মিলিত; gregarious = মিশুক।",
"blanks": [
[
"gregarious",
"solitary",
"unappreciated"
],
[
"individual",
"collective",
"sporadic"
]
],
"ans": [
1,
1
],
"ansText": "(i) solitary, (ii) collective",
"om": [
[
[
"gregarious",
"enjoys company, sociable",
"মিশুক, সঙ্গপ্রিয়",
"গ্রিগেরিয়াস"
],
[
"solitary",
"alone",
"নিঃসঙ্গ, একাকী",
"সলিটারি"
],
[
"unappreciated",
"not valued",
"অবমূল্যায়িত",
"আনঅ্যাপ্রিশিয়েইটেড"
]
],
[
[
"individual",
"by one person",
"একক, ব্যক্তিগত",
"ইন্ডিভিজুয়াল"
],
[
"collective",
"done by a group together",
"সম্মিলিত",
"কালেক্টিভ"
],
[
"sporadic",
"happening now and then",
"বিক্ষিপ্ত",
"স্পোর‍্যাডিক"
]
]
],
"topic": "Text Completion",
"sub": "2-blank"
},
{
"id": "V021",
"sec": "verbal",
"kind": "tc",
"diff": 2,
"q": "Scientific progress is rarely the (i)_____ march that textbooks describe. More often, it (ii)_____, with promising ideas abandoned and discarded ones (iii)_____ decades later.",
"solve": "'Rarely the ___ march' + 'more often' contrast: textbooks show a straight, <b>linear</b> march; reality <b>proceeds fitfully</b> (stop and go). Discarded ideas are <b>revived</b>.",
"expl": "'Stagnates permanently' cannot fit, because ideas are revived later, so things do move.",
"bn": "বৈজ্ঞানিক অগ্রগতি খুব কমই পাঠ্যবইয়ের বর্ণিত (i)_____ যাত্রা। প্রায়ই এটি (ii)_____, ভালো ধারণা পরিত্যক্ত হয়, আর বাতিল ধারণা দশক পরে (iii)_____ হয়। linear = সরলরৈখিক; fitfully = থেমে থেমে; revive = পুনরুজ্জীবিত করা।",
"blanks": [
[
"chaotic",
"halting",
"linear"
],
[
"stagnates permanently",
"advances steadily",
"proceeds fitfully"
],
[
"forgotten",
"revived",
"refuted"
]
],
"ans": [
2,
2,
1
],
"ansText": "(i) linear, (ii) proceeds fitfully, (iii) revived",
"om": [
[
[
"chaotic",
"in complete disorder",
"বিশৃঙ্খল",
"কেইঅটিক"
],
[
"halting",
"stopping and starting",
"থেমে থেমে চলা",
"হল্টিং"
],
[
"linear",
"in a straight line, step by step",
"সরলরৈখিক",
"লিনিয়ার"
]
],
[
[
"stagnates permanently",
"stops moving forever",
"চিরতরে স্থবির হয়",
"স্ট্যাগনেইটস পারমানেন্টলি"
],
[
"advances steadily",
"moves forward at an even pace",
"স্থিরভাবে এগোয়",
"অ্যাডভ্যান্সেস স্টেডিলি"
],
[
"proceeds fitfully",
"moves in stops and starts",
"থেমে থেমে এগোয়",
"প্রোসিডজ ফিটফুলি"
]
],
[
[
"forgotten",
"no longer remembered",
"বিস্মৃত",
"ফরগটেন"
],
[
"revived",
"brought back to life",
"পুনরুজ্জীবিত",
"রিভাইভড"
],
[
"refuted",
"proved wrong",
"খণ্ডিত, ভুল প্রমাণিত",
"রিফিউটেড"
]
]
],
"topic": "Text Completion",
"sub": "3-blank"
},
{
"id": "V022",
"sec": "verbal",
"kind": "tc",
"diff": 2,
"q": "The committee's report, though (i)_____ in length, was (ii)_____ in substance: it offered few concrete recommendations and (iii)_____ every difficult question.",
"solve": "'Few concrete recommendations' means weak content: (ii) <b>thin</b>; avoiding hard questions: (iii) <b>sidestepped</b>. 'Though' contrasts length with content: (i) <b>voluminous</b> (very long).",
"expl": "Fill the blank with the clearest clue first (ii), then the others follow.",
"bn": "কমিটির প্রতিবেদন দৈর্ঘ্যে (i)_____ হলেও বিষয়বস্তুতে ছিল (ii)_____: এতে বাস্তব সুপারিশ কম ছিল এবং প্রতিটি কঠিন প্রশ্ন (iii)_____ করা হয়েছিল। voluminous = বিশাল; thin = সারহীন; sidestep = এড়িয়ে যাওয়া।",
"blanks": [
[
"modest",
"voluminous",
"negligible"
],
[
"rich",
"rigorous",
"thin"
],
[
"resolved",
"confronted",
"sidestepped"
]
],
"ans": [
1,
2,
2
],
"ansText": "(i) voluminous, (ii) thin, (iii) sidestepped",
"om": [
[
[
"modest",
"small; not showing off",
"সামান্য; বিনয়ী",
"মডেস্ট"
],
[
"voluminous",
"very large, long",
"বিশাল, বৃহদাকার",
"ভলিউমিনাস"
],
[
"negligible",
"too small to matter",
"নগণ্য",
"নেগলিজিবল"
]
],
[
[
"rich",
"full, deep",
"সমৃদ্ধ",
"রিচ"
],
[
"rigorous",
"very strict and careful",
"কঠোর ও নিখুঁত",
"রিগোরাস"
],
[
"thin",
"weak, lacking substance",
"সারহীন",
"থিন"
]
],
[
[
"resolved",
"settled, solved",
"মীমাংসিত",
"রিজলভড"
],
[
"confronted",
"faced directly",
"মুখোমুখি হয়েছে",
"কনফ্রান্টেড"
],
[
"sidestepped",
"avoided",
"এড়িয়ে গেছে",
"সাইডস্টেপড"
]
]
],
"topic": "Text Completion",
"sub": "3-blank"
},
{
"id": "V023",
"sec": "verbal",
"kind": "tc",
"diff": 3,
"q": "To her admirers, the poet's refusal to explain her work was a sign of (i)_____; to her detractors, it was mere (ii)_____, a way of hiding a lack of ideas behind a (iii)_____ of mystery.",
"solve": "Admirers see a positive quality: <b>integrity</b>. Detractors see a fake pose: <b>affectation</b>. Hiding behind a thin surface: a <b>veneer</b> of mystery.",
"expl": "A 'veneer' is a thin covering that hides what is beneath. 'Dearth' (lack) makes no sense with 'hiding behind'.",
"bn": "অনুরাগীদের কাছে কবির নিজের লেখা ব্যাখ্যা না করা ছিল (i)_____ এর প্রমাণ; সমালোচকদের কাছে এটি নিছক (ii)_____, রহস্যের একটি (iii)_____ এর আড়ালে ধারণার অভাব লুকানো। integrity = সততা; affectation = ভান; veneer = বাইরের পাতলা আবরণ; detractor = নিন্দুক।",
"blanks": [
[
"cowardice",
"ignorance",
"integrity"
],
[
"humility",
"affectation",
"candor"
],
[
"revelation",
"dearth",
"veneer"
]
],
"ans": [
2,
1,
2
],
"ansText": "(i) integrity, (ii) affectation, (iii) veneer",
"om": [
[
[
"cowardice",
"lack of courage",
"ভীরুতা, কাপুরুষতা",
"কাওয়ার্ডিস"
],
[
"ignorance",
"lack of knowledge",
"অজ্ঞতা",
"ইগনোরেন্স"
],
[
"integrity",
"honesty and strong principles",
"সততা, ন্যায়নিষ্ঠা",
"ইনটেগ্রিটি"
]
],
[
[
"humility",
"being modest",
"নম্রতা, বিনয়",
"হিউমিলিটি"
],
[
"affectation",
"a fake way of acting to impress",
"ভান, কৃত্রিমতা",
"অ্যাফেকটেইশন"
],
[
"candor",
"honesty, openness",
"স্পষ্টবাদিতা",
"ক্যান্ডার"
]
],
[
[
"revelation",
"surprising discovery",
"উন্মোচন, প্রকাশ",
"রেভেলেইশন"
],
[
"dearth",
"lack, shortage",
"অভাব",
"ডার্থ"
],
[
"veneer",
"thin outer covering",
"বাইরের পাতলা আবরণ",
"ভেনিয়ার"
]
]
],
"topic": "Text Completion",
"sub": "3-blank"
},
{
"id": "V024",
"sec": "verbal",
"kind": "tc",
"diff": 3,
"q": "The new evidence did not so much (i)_____ the old theory as (ii)_____ it: the theory remained valid, but only within a much (iii)_____ range of conditions.",
"solve": "The theory 'remained valid, but only within a ... range'. So it was not destroyed (<b>overturn</b>) but limited (<b>qualify</b>) to a <b>narrower</b> range.",
"expl": "'Not so much X as Y' means 'less X, more Y'. X and Y are usually related but different in degree.",
"bn": "নতুন প্রমাণ পুরোনো তত্ত্বকে যতটা না (i)_____ করেছে, তার চেয়ে বেশি (ii)_____ করেছে: তত্ত্বটি বৈধ রইল, কিন্তু কেবল অনেক (iii)_____ পরিসরের শর্তে। overturn = উল্টে দেওয়া; qualify = সীমিত বা শর্তযুক্ত করা।",
"blanks": [
[
"support",
"ignore",
"overturn"
],
[
"qualify",
"confirm",
"demolish"
],
[
"broader",
"narrower",
"comparable"
]
],
"ans": [
2,
0,
1
],
"ansText": "(i) overturn, (ii) qualify, (iii) narrower",
"om": [
[
[
"support",
"help, agree with",
"সমর্থন করা",
"সাপোর্ট"
],
[
"ignore",
"pay no attention to",
"উপেক্ষা করা",
"ইগনোর"
],
[
"overturn",
"reverse completely",
"উল্টে দেওয়া",
"ওভারটার্ন"
]
],
[
[
"qualify",
"limit or add conditions to",
"সীমিত করা, শর্তযুক্ত করা",
"কোয়ালিফাই"
],
[
"confirm",
"show to be true",
"নিশ্চিত করা",
"কনফার্ম"
],
[
"demolish",
"destroy completely",
"সম্পূর্ণ ধ্বংস করা",
"ডিমলিশ"
]
],
[
[
"broader",
"wider",
"আরও বিস্তৃত",
"ব্রডার"
],
[
"narrower",
"less wide",
"আরও সংকীর্ণ",
"ন্যারোয়ার"
],
[
"comparable",
"similar, able to be compared",
"তুলনীয়",
"কম্পারাবল"
]
]
],
"topic": "Text Completion",
"sub": "3-blank"
},
{
"id": "V025",
"sec": "verbal",
"kind": "tc",
"diff": 2,
"q": "Although the diplomat's statements were (i)_____ enough to avoid offending either side, their very (ii)_____ left both parties (iii)_____ about what her government actually intended.",
"solve": "Statements that offend no one are <b>anodyne</b> (bland, harmless). Their <b>vagueness</b> left both sides <b>uncertain</b>.",
"expl": "Check the chain of logic: bland → vague → uncertain. Each blank supports the next.",
"bn": "কূটনীতিকের বক্তব্য এতটাই (i)_____ ছিল যে কোনো পক্ষ অসন্তুষ্ট হয়নি, কিন্তু তার (ii)_____ এর কারণে দুই পক্ষই সরকারের আসল উদ্দেশ্য নিয়ে (iii)_____ রইল। anodyne = নিরীহ, নির্বিষ; vagueness = অস্পষ্টতা।",
"blanks": [
[
"partisan",
"provocative",
"anodyne"
],
[
"precision",
"vagueness",
"hostility"
],
[
"indifferent",
"uncertain",
"confident"
]
],
"ans": [
2,
1,
1
],
"ansText": "(i) anodyne, (ii) vagueness, (iii) uncertain",
"om": [
[
[
"partisan",
"strongly taking one side",
"পক্ষপাতদুষ্ট",
"পারটিজান"
],
[
"provocative",
"causing anger or reaction",
"উসকানিমূলক",
"প্রোভকাটিভ"
],
[
"anodyne",
"bland; offends no one",
"নিরীহ, নির্বিষ, পানসে",
"অ্যানোডাইন"
]
],
[
[
"precision",
"exactness",
"নির্ভুলতা",
"প্রিসিশন"
],
[
"vagueness",
"lack of clarity",
"অস্পষ্টতা",
"ভেইগনেস"
],
[
"hostility",
"unfriendliness",
"শত্রুতা",
"হস্টিলিটি"
]
],
[
[
"indifferent",
"not caring",
"উদাসীন",
"ইনডিফারেন্ট"
],
[
"uncertain",
"not sure",
"অনিশ্চিত",
"আনসারটেন"
],
[
"confident",
"sure",
"আত্মবিশ্বাসী, নিশ্চিত",
"কনফিডেন্ট"
]
]
],
"topic": "Text Completion",
"sub": "3-blank"
},
{
"id": "V026",
"sec": "verbal",
"kind": "tc",
"diff": 2,
"q": "The documentary claims to be (i)_____, but its selective use of interviews makes it closer to (ii)_____; viewers who want a (iii)_____ account will need to look elsewhere.",
"solve": "'Claims ... but selective' means it claims to be <b>objective</b> but is really <b>propaganda</b>. People who want a <b>balanced</b> account must look elsewhere.",
"expl": "'Selective' use of evidence is the key word: it shows bias.",
"bn": "প্রামাণ্যচিত্রটি নিজেকে (i)_____ দাবি করে, কিন্তু সাক্ষাৎকারের বাছাই করা ব্যবহার একে (ii)_____ এর কাছাকাছি করে; যারা (iii)_____ বিবরণ চান তাদের অন্য কোথাও দেখতে হবে। objective = বস্তুনিষ্ঠ; propaganda = প্রচারণা; balanced = ভারসাম্যপূর্ণ।",
"blanks": [
[
"entertaining",
"exhaustive",
"objective"
],
[
"satire",
"propaganda",
"scholarship"
],
[
"dramatic",
"brief",
"balanced"
]
],
"ans": [
2,
1,
2
],
"ansText": "(i) objective, (ii) propaganda, (iii) balanced",
"om": [
[
[
"entertaining",
"fun to watch",
"বিনোদনমূলক",
"এন্টারটেইনিং"
],
[
"exhaustive",
"complete, very thorough",
"পূর্ণাঙ্গ, নিখুঁত",
"ইগজস্টিভ"
],
[
"objective",
"based on facts, not feelings",
"বস্তুনিষ্ঠ",
"অবজেক্টিভ"
]
],
[
[
"satire",
"humor that mocks",
"ব্যঙ্গরচনা",
"স্যাটায়ার"
],
[
"propaganda",
"biased info to persuade",
"প্রচারণা, অপপ্রচার",
"প্রপাগ্যান্ডা"
],
[
"scholarship",
"serious academic study",
"পাণ্ডিত্য, গবেষণা",
"স্কলারশিপ"
]
],
[
[
"dramatic",
"sudden and striking",
"নাটকীয়",
"ড্রাম্যাটিক"
],
[
"brief",
"short",
"সংক্ষিপ্ত",
"ব্রিফ"
],
[
"balanced",
"fair to all sides",
"ভারসাম্যপূর্ণ",
"ব্যালান্সড"
]
]
],
"topic": "Text Completion",
"sub": "3-blank"
},
{
"id": "V027",
"sec": "verbal",
"kind": "tc",
"diff": 1,
"q": "For decades the drug was considered (i)_____, so the discovery of its serious side effects came as a (ii)_____ to doctors, many of whom had prescribed it (iii)_____.",
"solve": "Serious side effects were a surprise, so the drug was thought <b>benign</b> (harmless), the news was a <b>shock</b>, and doctors had prescribed it <b>liberally</b> (freely, often).",
"expl": "'Liberally' here means generously, not 'in a politically liberal way'. GRE often uses secondary meanings.",
"bn": "দশকের পর দশক ওষুধটিকে (i)_____ মনে করা হতো, তাই গুরুতর পার্শ্বপ্রতিক্রিয়ার আবিষ্কার ডাক্তারদের জন্য (ii)_____ ছিল, যাদের অনেকে এটি (iii)_____ লিখে দিতেন। benign = ক্ষতিহীন; liberally = অবাধে, প্রচুর পরিমাণে।",
"blanks": [
[
"experimental",
"benign",
"dangerous"
],
[
"formality",
"shock",
"relief"
],
[
"rarely",
"liberally",
"reluctantly"
]
],
"ans": [
1,
1,
1
],
"ansText": "(i) benign, (ii) shock, (iii) liberally",
"om": [
[
[
"experimental",
"still being tested",
"পরীক্ষামূলক",
"এক্সপেরিমেন্টাল"
],
[
"benign",
"harmless, gentle",
"নিরীহ, ক্ষতিহীন",
"বিনাইন"
],
[
"dangerous",
"able to harm",
"বিপজ্জনক",
"ডেইঞ্জারাস"
]
],
[
[
"formality",
"something done only by rule",
"আনুষ্ঠানিকতা",
"ফরম্যালিটি"
],
[
"shock",
"sudden upsetting surprise",
"আঘাত, ধাক্কা",
"শক"
],
[
"relief",
"feeling of ease after worry",
"স্বস্তি",
"রিলিফ"
]
],
[
[
"rarely",
"not often",
"কদাচিৎ",
"রেয়ারলি"
],
[
"liberally",
"freely, in large amounts",
"অবাধে, প্রচুর",
"লিবারালি"
],
[
"reluctantly",
"unwillingly",
"অনিচ্ছায়",
"রিলাকট্যান্টলি"
]
]
],
"topic": "Text Completion",
"sub": "3-blank"
},
{
"id": "V028",
"sec": "verbal",
"kind": "tc",
"diff": 3,
"q": "The theory's appeal lay in its (i)_____: it explained a wide range of phenomena with a single principle. Yet this very simplicity made critics (ii)_____, since nature is rarely so (iii)_____.",
"solve": "Explaining much with one principle = <b>parsimony</b> (economy of explanation). 'Yet' shows critics were <b>suspicious</b>, because nature is rarely so <b>tidy</b> (neat).",
"expl": "'Parsimony' usually means stinginess, but in science it means using the fewest assumptions.",
"bn": "তত্ত্বটির আকর্ষণ ছিল এর (i)_____ এ: একটি নীতি দিয়ে অনেক ঘটনা ব্যাখ্যা। কিন্তু এই সরলতাই সমালোচকদের (ii)_____ করে তোলে, কারণ প্রকৃতি খুব কমই এত (iii)_____। parsimony = ব্যাখ্যার মিতব্যয়িতা (কম অনুমান); tidy = পরিপাটি।",
"blanks": [
[
"novelty",
"complexity",
"parsimony"
],
[
"suspicious",
"enthusiastic",
"complacent"
],
[
"tidy",
"hostile",
"chaotic"
]
],
"ans": [
2,
0,
0
],
"ansText": "(i) parsimony, (ii) suspicious, (iii) tidy",
"om": [
[
[
"novelty",
"newness",
"নতুনত্ব",
"নভেলটি"
],
[
"complexity",
"being complicated",
"জটিলতা",
"কমপ্লেক্সিটি"
],
[
"parsimony",
"using the fewest assumptions; stinginess",
"মিতব্যয়িতা (ব্যাখ্যায় কম অনুমান); কৃপণতা",
"পারসিমোনি"
]
],
[
[
"suspicious",
"doubting, distrusting",
"সন্দেহপ্রবণ",
"সাসপিশাস"
],
[
"enthusiastic",
"very excited, eager",
"উৎসাহী",
"এনথুজিঅ্যাস্টিক"
],
[
"complacent",
"too pleased with oneself",
"আত্মতুষ্ট",
"কমপ্লেইসেন্ট"
]
],
[
[
"tidy",
"neat, orderly",
"পরিপাটি",
"টাইডি"
],
[
"hostile",
"unfriendly, against",
"শত্রুভাবাপন্ন, বিরূপ",
"হস্টাইল"
],
[
"chaotic",
"in complete disorder",
"বিশৃঙ্খল",
"কেইঅটিক"
]
]
],
"topic": "Text Completion",
"sub": "3-blank"
},
{
"id": "V029",
"sec": "verbal",
"kind": "tc",
"diff": 2,
"q": "Far from (i)_____ the debate, the minister's speech (ii)_____ it, because her remarks were so (iii)_____ that each side claimed she supported its view.",
"solve": "Each side claimed her support, so her words were <b>ambiguous</b>. Then the debate continued: <b>prolonged</b>. 'Far from' gives the opposite: far from <b>settling</b> it.",
"expl": "Work backward from the most concrete clue (each side claimed her support).",
"bn": "বিতর্কের (i)_____ তো দূরের কথা, মন্ত্রীর বক্তৃতা একে (ii)_____ করল, কারণ তার মন্তব্য এতটাই (iii)_____ ছিল যে প্রতিটি পক্ষ দাবি করল তিনি তাদের সমর্থন করেছেন। ambiguous = দ্ব্যর্থক; prolong = দীর্ঘায়িত করা।",
"blanks": [
[
"settling",
"intensifying",
"recording"
],
[
"resolved",
"summarized",
"prolonged"
],
[
"pointed",
"ambiguous",
"brief"
]
],
"ans": [
0,
2,
1
],
"ansText": "(i) settling, (ii) prolonged, (iii) ambiguous",
"om": [
[
[
"settling",
"ending, resolving",
"নিষ্পত্তি করা",
"সেটলিং"
],
[
"intensifying",
"making stronger",
"তীব্রতর করা",
"ইনটেনসিফাইং"
],
[
"recording",
"writing down",
"লিপিবদ্ধ করা",
"রিকর্ডিং"
]
],
[
[
"resolved",
"settled, solved",
"মীমাংসিত",
"রিজলভড"
],
[
"summarized",
"gave a short version of",
"সংক্ষেপ করেছে",
"সামারাইজড"
],
[
"prolonged",
"made longer",
"দীর্ঘায়িত",
"প্রোলংড"
]
],
[
[
"pointed",
"sharp and direct",
"তীক্ষ্ণ, সরাসরি",
"পয়েন্টেড"
],
[
"ambiguous",
"having more than one meaning",
"দ্ব্যর্থক, অস্পষ্ট",
"অ্যাম্বিগিউআস"
],
[
"brief",
"short",
"সংক্ষিপ্ত",
"ব্রিফ"
]
]
],
"topic": "Text Completion",
"sub": "3-blank"
},
{
"id": "V030",
"sec": "verbal",
"kind": "tc",
"diff": 2,
"q": "Early reviewers found the composer's music (i)_____, full of harsh sounds that seemed to break every rule; today the same pieces seem almost (ii)_____, a sign of how thoroughly her innovations have been (iii)_____.",
"solve": "'Harsh sounds' = <b>jarring</b>. Today they seem normal, <b>conventional</b>, because her innovations have been <b>absorbed</b> into ordinary music.",
"expl": "The time contrast 'early ... today' signals that opinion changed.",
"bn": "প্রথম দিকের সমালোচকরা সুরকারের সংগীতকে (i)_____ মনে করতেন; আজ একই সুর প্রায় (ii)_____ মনে হয়, যা দেখায় তার উদ্ভাবনগুলো কতটা (iii)_____ হয়েছে। jarring = কর্কশ; conventional = প্রচলিত; absorbed = আত্তীকৃত।",
"blanks": [
[
"derivative",
"jarring",
"soothing"
],
[
"radical",
"incomprehensible",
"conventional"
],
[
"absorbed",
"rejected",
"forgotten"
]
],
"ans": [
1,
2,
0
],
"ansText": "(i) jarring, (ii) conventional, (iii) absorbed",
"om": [
[
[
"derivative",
"copied, not original",
"অনুকরণমূলক, মৌলিক নয়",
"ডিরিভেটিভ"
],
[
"jarring",
"harsh and unpleasant",
"কর্কশ, বেসুরো",
"জারিং"
],
[
"soothing",
"calming",
"প্রশান্তিদায়ক",
"সুদিং"
]
],
[
[
"radical",
"extreme, very new",
"আমূল, চরমপন্থী",
"র‍্যাডিক্যাল"
],
[
"incomprehensible",
"impossible to understand",
"বোধের অগম্য",
"ইনকমপ্রিহেনসিবল"
],
[
"conventional",
"normal, traditional",
"প্রচলিত, গতানুগতিক",
"কনভেনশনাল"
]
],
[
[
"absorbed",
"taken in and made part of",
"আত্মস্থ, শুষে নেওয়া",
"অ্যাবজর্বড"
],
[
"rejected",
"refused",
"প্রত্যাখ্যাত",
"রিজেক্টেড"
],
[
"forgotten",
"no longer remembered",
"বিস্মৃত",
"ফরগটেন"
]
]
],
"topic": "Text Completion",
"sub": "3-blank"
},
{
"id": "V031",
"sec": "verbal",
"kind": "se",
"diff": 1,
"q": "The professor's lectures were so _____ that even the most dedicated students struggled to stay awake.",
"solve": "Students struggle to stay awake, so the lectures were boring: <b>tedious</b> and <b>monotonous</b>.",
"expl": "'Abstruse' (hard to understand) fits alone but has no partner with the same meaning.",
"bn": "অধ্যাপকের বক্তৃতা এত _____ ছিল যে সবচেয়ে মনোযোগী ছাত্ররাও জেগে থাকতে হিমশিম খেত। tedious = একঘেয়ে, ক্লান্তিকর; monotonous = একঘেয়ে; riveting = মনোমুগ্ধকর; abstruse = দুর্বোধ্য।",
"opts": [
"succinct",
"tedious",
"contentious",
"abstruse",
"riveting",
"monotonous"
],
"ans": [
1,
5
],
"ansText": "B. tedious, F. monotonous",
"om": [
[
[
"succinct",
"brief and clear",
"সংক্ষিপ্ত ও সুস্পষ্ট",
"সাকসিংক্ট"
],
[
"tedious",
"long and boring",
"ক্লান্তিকর, একঘেয়ে",
"টিডিয়াস"
],
[
"contentious",
"causing argument",
"বিতর্কিত, ঝগড়াপ্রবণ",
"কনটেনশাস"
],
[
"abstruse",
"very hard to understand",
"দুর্বোধ্য",
"অ্যাবস্ট্রুস"
],
[
"riveting",
"very interesting",
"মনোমুগ্ধকর",
"রিভেটিং"
],
[
"monotonous",
"dull, always the same",
"একঘেয়ে",
"মনটোনাস"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V032",
"sec": "verbal",
"kind": "se",
"diff": 1,
"q": "Despite his _____ wealth, the philanthropist lived in a small apartment and drove an old car.",
"solve": "'Despite' contrasts with a simple life, so the wealth was very large: <b>immense</b>, <b>enormous</b>.",
"expl": "'Inherited' fits the sentence but has no synonym among the choices. Always find a PAIR.",
"bn": "বিপুল সম্পদ থাকা সত্ত্বেও দানবীর ছোট ফ্ল্যাটে থাকতেন। immense/enormous = বিশাল; meager = সামান্য; dwindling = ক্রমহ্রাসমান।",
"opts": [
"enormous",
"meager",
"immense",
"inherited",
"dwindling",
"ill-gotten"
],
"ans": [
0,
2
],
"ansText": "A. enormous, C. immense",
"om": [
[
[
"enormous",
"very large",
"বিশাল",
"ইনরমাস"
],
[
"meager",
"very small, not enough",
"সামান্য, অপ্রতুল",
"মিগার"
],
[
"immense",
"extremely large",
"বিপুল",
"ইমেন্স"
],
[
"inherited",
"received from family",
"উত্তরাধিকারসূত্রে প্রাপ্ত",
"ইনহেরিটেড"
],
[
"dwindling",
"slowly getting smaller",
"ক্রমশ কমছে এমন",
"ডুইন্ডলিং"
],
[
"ill-gotten",
"got dishonestly",
"অসৎ উপায়ে অর্জিত",
"ইল-গটেন"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V033",
"sec": "verbal",
"kind": "se",
"diff": 1,
"q": "The witness's account was _____, changing in important details each time she told it.",
"solve": "An account that changes each time is <b>inconsistent</b> or <b>variable</b>.",
"expl": "'Unwavering' is the opposite.",
"bn": "সাক্ষীর বিবরণ _____ ছিল, প্রতিবার বলার সময় গুরুত্বপূর্ণ বিষয় বদলে যেত। inconsistent = অসঙ্গত; variable = পরিবর্তনশীল; unwavering = অটল।",
"opts": [
"inconsistent",
"variable",
"unwavering",
"compelling",
"lucid",
"truthful"
],
"ans": [
0,
1
],
"ansText": "A. inconsistent, B. variable",
"om": [
[
[
"inconsistent",
"not staying the same",
"অসঙ্গত",
"ইনকনসিস্টেন্ট"
],
[
"variable",
"changing",
"পরিবর্তনশীল",
"ভেরিয়াবল"
],
[
"unwavering",
"never changing",
"অটল",
"আনওয়েইভারিং"
],
[
"compelling",
"very convincing",
"অকাট্য, জোরালো",
"কমপেলিং"
],
[
"lucid",
"very clear",
"স্বচ্ছ, প্রাঞ্জল",
"লুসিড"
],
[
"truthful",
"telling the truth",
"সত্যবাদী",
"ট্রুথফুল"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V034",
"sec": "verbal",
"kind": "se",
"diff": 1,
"q": "Researchers were _____ by the results, which contradicted every prediction their model had made.",
"solve": "Results that contradict every prediction confuse researchers: <b>baffled</b>, <b>perplexed</b>.",
"expl": "'Vindicated' (proved right) is the opposite situation.",
"bn": "ফলাফল মডেলের প্রতিটি পূর্বাভাসের বিপরীত হওয়ায় গবেষকরা _____ হয়েছিলেন। baffled/perplexed = বিভ্রান্ত, হতবুদ্ধি; vindicated = নির্দোষ বা সঠিক প্রমাণিত।",
"opts": [
"baffled",
"gratified",
"vindicated",
"emboldened",
"perplexed",
"unmoved"
],
"ans": [
0,
4
],
"ansText": "A. baffled, E. perplexed",
"om": [
[
[
"baffled",
"totally confused",
"হতবুদ্ধি",
"ব্যাফল্ড"
],
[
"gratified",
"pleased",
"সন্তুষ্ট",
"গ্র্যাটিফাইড"
],
[
"vindicated",
"proved right",
"সঠিক প্রমাণিত",
"ভিন্ডিকেইটেড"
],
[
"emboldened",
"made braver",
"সাহসী হয়ে ওঠা",
"এমবোল্ডেন্ড"
],
[
"perplexed",
"confused",
"বিভ্রান্ত",
"পারপ্লেক্সড"
],
[
"unmoved",
"not affected",
"অবিচলিত, প্রভাবিত নয়",
"আনমুভড"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V035",
"sec": "verbal",
"kind": "se",
"diff": 1,
"q": "The mayor's plan, initially greeted with _____, eventually won the support of even its harshest critics.",
"solve": "'Initially ... eventually won support' shows a change from negative: <b>skepticism</b>, <b>doubt</b>.",
"expl": "'Enthusiasm' and 'fervor' are a pair too, but they break the logic of change.",
"bn": "মেয়রের পরিকল্পনা প্রথমে _____ দিয়ে গৃহীত হলেও শেষে কঠোর সমালোচকদেরও সমর্থন পেল। skepticism = সংশয়; doubt = সন্দেহ; fervor = উদ্দীপনা।",
"opts": [
"acclaim",
"fervor",
"skepticism",
"indifference",
"enthusiasm",
"doubt"
],
"ans": [
2,
5
],
"ansText": "C. skepticism, F. doubt",
"om": [
[
[
"acclaim",
"strong public praise",
"প্রশংসা, সাধুবাদ",
"অ্যাক্লেইম"
],
[
"fervor",
"strong passion",
"উদ্দীপনা, আবেগ",
"ফারভার"
],
[
"skepticism",
"doubt",
"সংশয়",
"স্কেপটিসিজম"
],
[
"indifference",
"lack of interest",
"উদাসীনতা",
"ইনডিফারেন্স"
],
[
"enthusiasm",
"strong excitement",
"উৎসাহ",
"এনথুজিয়াজম"
],
[
"doubt",
"feeling of not being sure",
"সন্দেহ",
"ডাউট"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V036",
"sec": "verbal",
"kind": "se",
"diff": 1,
"q": "Her _____ approach to research, checking every result three times, made her slow but rarely wrong.",
"solve": "Checking every result three times = very careful: <b>meticulous</b>, <b>scrupulous</b>.",
"expl": "'Cavalier' and 'haphazard' mean careless.",
"bn": "প্রতিটি ফলাফল তিনবার যাচাই করার _____ পদ্ধতি তাকে ধীর কিন্তু প্রায় নির্ভুল করেছিল। meticulous/scrupulous = অতি যত্নশীল; cavalier = উদাসীন; haphazard = এলোমেলো।",
"opts": [
"meticulous",
"scrupulous",
"ambitious",
"haphazard",
"innovative",
"cavalier"
],
"ans": [
0,
1
],
"ansText": "A. meticulous, B. scrupulous",
"om": [
[
[
"meticulous",
"extremely careful about details",
"অতি যত্নশীল, খুঁতখুঁতে",
"মেটিকিউলাস"
],
[
"scrupulous",
"very careful and honest",
"অতি সতর্ক, বিবেকবান",
"স্ক্রুপিউলাস"
],
[
"ambitious",
"wanting great success",
"উচ্চাভিলাষী",
"অ্যাম্বিশাস"
],
[
"haphazard",
"random, careless",
"এলোমেলো",
"হ্যাপহ্যাজার্ড"
],
[
"innovative",
"new and creative",
"উদ্ভাবনী",
"ইনোভেইটিভ"
],
[
"cavalier",
"careless, not serious",
"উদাসীন, তাচ্ছিল্যপূর্ণ",
"ক্যাভালিয়ার"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V037",
"sec": "verbal",
"kind": "se",
"diff": 1,
"q": "The handwriting in the ancient manuscript was so _____ that scholars spent months on a single page.",
"solve": "Months for one page means it was very hard to read: <b>illegible</b>, <b>indecipherable</b>.",
"expl": "'Ornate' (decorated) could slow reading but has no synonym in the list.",
"bn": "প্রাচীন পাণ্ডুলিপির হাতের লেখা এত _____ ছিল যে পণ্ডিতরা এক পাতায় মাস কাটিয়েছেন। illegible/indecipherable = পাঠোদ্ধার অযোগ্য; ornate = অলংকৃত।",
"opts": [
"ornate",
"illegible",
"fragile",
"voluminous",
"indecipherable",
"celebrated"
],
"ans": [
1,
4
],
"ansText": "B. illegible, E. indecipherable",
"om": [
[
[
"ornate",
"heavily decorated",
"অলংকৃত",
"অরনেইট"
],
[
"illegible",
"impossible to read",
"অপাঠ্য",
"ইলেজিবল"
],
[
"fragile",
"easily broken",
"ভঙ্গুর",
"ফ্র্যাজাইল"
],
[
"voluminous",
"very large, long",
"বিশাল, বৃহদাকার",
"ভলিউমিনাস"
],
[
"indecipherable",
"impossible to read or decode",
"পাঠোদ্ধার অযোগ্য",
"ইনডিসাইফারাবল"
],
[
"celebrated",
"famous and praised",
"বিখ্যাত",
"সেলিব্রেইটেড"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V038",
"sec": "verbal",
"kind": "se",
"diff": 1,
"q": "Rather than resolving the dispute, the new regulation only _____ it, giving each side fresh reasons for anger.",
"solve": "'Fresh reasons for anger' means it made things worse: <b>exacerbated</b>, <b>aggravated</b>.",
"expl": "'Mitigated' means made less severe, the opposite.",
"bn": "বিরোধ মেটানোর বদলে নতুন নিয়ম একে শুধু _____ করল। exacerbate/aggravate = আরও খারাপ করা; mitigate = প্রশমিত করা।",
"opts": [
"obscured",
"documented",
"exacerbated",
"mitigated",
"settled",
"aggravated"
],
"ans": [
2,
5
],
"ansText": "C. exacerbated, F. aggravated",
"om": [
[
[
"obscured",
"hidden, made unclear",
"আড়াল করেছে",
"অবস্কিউর্ড"
],
[
"documented",
"recorded in writing",
"নথিভুক্ত",
"ডকিউমেন্টেড"
],
[
"exacerbated",
"made worse",
"আরও খারাপ করেছে",
"ইগজ্যাসারবেইটেড"
],
[
"mitigated",
"made less severe",
"প্রশমিত",
"মিটিগেইটেড"
],
[
"settled",
"decided, resolved",
"নিষ্পত্তি হয়েছে",
"সেটলড"
],
[
"aggravated",
"made worse",
"আরও খারাপ করা হয়েছে",
"অ্যাগ্রাভেইটেড"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V039",
"sec": "verbal",
"kind": "se",
"diff": 1,
"q": "The author is known for her _____ style; she can say in one sentence what others need a paragraph to express.",
"solve": "One sentence instead of a paragraph = brief: <b>concise</b>, <b>succinct</b>.",
"expl": "'Verbose', 'florid', 'ponderous' all suggest too many words.",
"bn": "লেখিকা তার _____ শৈলীর জন্য পরিচিত; অন্যরা যা এক অনুচ্ছেদে বলে, তিনি এক বাক্যে বলেন। concise/succinct = সংক্ষিপ্ত ও সারগর্ভ; verbose = বাচাল; florid = অতি অলংকৃত।",
"opts": [
"archaic",
"florid",
"verbose",
"concise",
"ponderous",
"succinct"
],
"ans": [
3,
5
],
"ansText": "D. concise, F. succinct",
"om": [
[
[
"archaic",
"very old-fashioned",
"প্রাচীন, সেকেলে",
"আরকেইইক"
],
[
"florid",
"too decorated (language)",
"অতি অলংকৃত",
"ফ্লরিড"
],
[
"verbose",
"using too many words",
"বাচাল, শব্দবহুল",
"ভারবোস"
],
[
"concise",
"short and clear",
"সংক্ষিপ্ত ও সারগর্ভ",
"কনসাইস"
],
[
"ponderous",
"slow, heavy and dull",
"ভারী ও ক্লান্তিকর",
"পন্ডারাস"
],
[
"succinct",
"brief and clear",
"সংক্ষিপ্ত ও সুস্পষ্ট",
"সাকসিংক্ট"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V040",
"sec": "verbal",
"kind": "se",
"diff": 2,
"q": "Though usually _____, the committee chair became openly angry when the budget was cut.",
"solve": "'Though usually X, became angry' means X = calm: <b>composed</b>, <b>imperturbable</b>.",
"expl": "'Irascible' and 'volatile' are also a pair (easily angered), but they remove the contrast signaled by 'though'. This is a classic trap pair.",
"bn": "সাধারণত _____ হলেও বাজেট কমানো হলে কমিটির প্রধান প্রকাশ্যে রেগে গেলেন। composed = শান্ত; imperturbable = অবিচল; irascible = বদমেজাজি; volatile = অস্থির।",
"opts": [
"indolent",
"irascible",
"composed",
"volatile",
"garrulous",
"imperturbable"
],
"ans": [
2,
5
],
"ansText": "C. composed, F. imperturbable",
"om": [
[
[
"indolent",
"lazy",
"অলস",
"ইন্ডোলেন্ট"
],
[
"irascible",
"easily angered",
"বদমেজাজি",
"ইর‍্যাসিবল"
],
[
"composed",
"calm",
"শান্ত, স্থির",
"কমপোজড"
],
[
"volatile",
"likely to change suddenly",
"অস্থির",
"ভলাটাইল"
],
[
"garrulous",
"talks too much",
"বাচাল",
"গ্যারুলাস"
],
[
"imperturbable",
"never upset, always calm",
"অবিচল",
"ইমপারটারবাবল"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V041",
"sec": "verbal",
"kind": "se",
"diff": 2,
"q": "The theory was once _____, but new data have made it almost impossible to defend.",
"solve": "'Once X, but now hard to defend' means it used to be widely accepted: <b>orthodox</b>, <b>mainstream</b>.",
"expl": "'Discredited' describes it now, not 'once'.",
"bn": "তত্ত্বটি একসময় _____ ছিল, কিন্তু নতুন তথ্যের কারণে এখন একে সমর্থন করা প্রায় অসম্ভব। orthodox = প্রচলিত, সর্বজনগ্রাহ্য; mainstream = মূলধারার; heterodox = প্রচলিত মতের বিরোধী।",
"opts": [
"orthodox",
"heterodox",
"obscure",
"mainstream",
"discredited",
"untested"
],
"ans": [
0,
3
],
"ansText": "A. orthodox, D. mainstream",
"om": [
[
[
"orthodox",
"accepted, traditional",
"প্রচলিত, রক্ষণশীল",
"অরথোডক্স"
],
[
"heterodox",
"against accepted belief",
"প্রচলিত মতবিরোধী",
"হেটারোডক্স"
],
[
"obscure",
"unknown or unclear",
"অখ্যাত; অস্পষ্ট",
"অবস্কিউর"
],
[
"mainstream",
"accepted by most",
"মূলধারার",
"মেইনস্ট্রিম"
],
[
"discredited",
"no longer believed",
"অবিশ্বাস্য প্রমাণিত, মর্যাদাহীন",
"ডিসক্রেডিটেড"
],
[
"untested",
"not yet tried",
"অপরীক্ষিত",
"আনটেস্টেড"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V042",
"sec": "verbal",
"kind": "se",
"diff": 1,
"q": "The company's growth was so _____ that analysts who had predicted its failure were forced to revise their forecasts.",
"solve": "Growth that forces pessimists to change their minds is very fast: <b>meteoric</b>, <b>explosive</b>.",
"expl": "'Meteoric' means very rapid (like a meteor), not 'about weather'.",
"bn": "কোম্পানির প্রবৃদ্ধি এত _____ ছিল যে ব্যর্থতার পূর্বাভাস দেওয়া বিশ্লেষকদের মত বদলাতে হলো। meteoric/explosive = দ্রুত ও বিস্ময়কর; sluggish = মন্থর।",
"opts": [
"modest",
"explosive",
"erratic",
"sluggish",
"meteoric",
"deceptive"
],
"ans": [
1,
4
],
"ansText": "B. explosive, E. meteoric",
"om": [
[
[
"modest",
"small; not showing off",
"সামান্য; বিনয়ী",
"মডেস্ট"
],
[
"explosive",
"sudden and very fast",
"বিস্ফোরক, আকস্মিক দ্রুত",
"এক্সপ্লোসিভ"
],
[
"erratic",
"unpredictable, irregular",
"অনিয়মিত, খামখেয়ালি",
"ইর‍্যাটিক"
],
[
"sluggish",
"slow",
"মন্থর",
"স্লাগিশ"
],
[
"meteoric",
"very fast (rise)",
"উল্কার মতো দ্রুত",
"মিটিঅরিক"
],
[
"deceptive",
"misleading",
"প্রতারণামূলক, বিভ্রান্তিকর",
"ডিসেপটিভ"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V043",
"sec": "verbal",
"kind": "se",
"diff": 3,
"q": "The new manager's _____ remarks offended several staff members, who felt she had been needlessly harsh.",
"solve": "'Needlessly harsh' = bitter and sharp: <b>caustic</b>, <b>mordant</b>.",
"expl": "'Mordant' (biting, sarcastic) is a hard word; learn it with 'caustic' and 'acerbic'.",
"bn": "নতুন ম্যানেজারের _____ মন্তব্যে কয়েকজন কর্মী আহত হয়েছিলেন। caustic = তীক্ষ্ণ ও কটু; mordant = ব্যঙ্গাত্মক, কামড়ানো; tactful = বিবেচনাশীল; tentative = দ্বিধাগ্রস্ত।",
"opts": [
"flattering",
"tactful",
"rambling",
"tentative",
"caustic",
"mordant"
],
"ans": [
4,
5
],
"ansText": "E. caustic, F. mordant",
"om": [
[
[
"flattering",
"praising too much",
"তোষামোদপূর্ণ",
"ফ্ল্যাটারিং"
],
[
"tactful",
"careful not to upset",
"বিবেচনাশীল",
"ট্যাক্টফুল"
],
[
"rambling",
"long and unfocused",
"অসংলগ্ন, দীর্ঘ",
"র‍্যাম্বলিং"
],
[
"tentative",
"not sure, hesitant",
"অনিশ্চিত, দ্বিধাগ্রস্ত",
"টেনটাটিভ"
],
[
"caustic",
"sharply bitter, hurtful",
"তীক্ষ্ণ ও কটু",
"কস্টিক"
],
[
"mordant",
"bitingly sarcastic",
"কামড়ানো ব্যঙ্গাত্মক",
"মরডেন্ট"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V044",
"sec": "verbal",
"kind": "se",
"diff": 2,
"q": "Although the evidence was _____, the prosecutor presented it as if it were overwhelming.",
"solve": "'Although ... as if it were overwhelming' contrasts with weak evidence: <b>flimsy</b>, <b>tenuous</b>.",
"expl": "'Compelling' and 'damning' mean strong; they remove the contrast.",
"bn": "প্রমাণ _____ হলেও প্রসিকিউটর এমনভাবে উপস্থাপন করলেন যেন তা অকাট্য। flimsy/tenuous = দুর্বল, ঠুনকো; damning = দোষ প্রমাণকারী।",
"opts": [
"tenuous",
"compelling",
"voluminous",
"recent",
"damning",
"flimsy"
],
"ans": [
0,
5
],
"ansText": "A. tenuous, F. flimsy",
"om": [
[
[
"tenuous",
"very weak, thin",
"ক্ষীণ, দুর্বল",
"টেনিউআস"
],
[
"compelling",
"very convincing",
"অকাট্য, জোরালো",
"কমপেলিং"
],
[
"voluminous",
"very large, long",
"বিশাল, বৃহদাকার",
"ভলিউমিনাস"
],
[
"recent",
"new, not long ago",
"সাম্প্রতিক",
"রিসেন্ট"
],
[
"damning",
"strongly showing guilt",
"দোষ প্রমাণকারী",
"ড্যামিং"
],
[
"flimsy",
"weak, easily broken",
"দুর্বল, ঠুনকো",
"ফ্লিমজি"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V045",
"sec": "verbal",
"kind": "se",
"diff": 2,
"q": "Far from being _____, the professor welcomed students who challenged her views.",
"solve": "'Far from X, she welcomed challenges' means X = rigid in belief: <b>dogmatic</b>, <b>doctrinaire</b>.",
"expl": "'Open-minded' and 'receptive' pair up, but they agree with the sentence instead of contrasting with it.",
"bn": "অধ্যাপক মোটেই _____ ছিলেন না; যারা তার মতকে চ্যালেঞ্জ করত, তাদের তিনি স্বাগত জানাতেন। dogmatic/doctrinaire = মতান্ধ, গোঁড়া; receptive = গ্রহণশীল।",
"opts": [
"open-minded",
"receptive",
"doctrinaire",
"eloquent",
"distracted",
"dogmatic"
],
"ans": [
2,
5
],
"ansText": "C. doctrinaire, F. dogmatic",
"om": [
[
[
"open-minded",
"willing to consider new ideas",
"উদারমনা",
"ওপেন-মাইন্ডেড"
],
[
"receptive",
"willing to accept ideas",
"গ্রহণশীল",
"রিসেপটিভ"
],
[
"doctrinaire",
"rigidly following a theory",
"মতবাদে অনড়, গোঁড়া",
"ডক্ট্রিনেয়ার"
],
[
"eloquent",
"speaking well and movingly",
"বাগ্মী, সুবক্তা",
"এলোকোয়েন্ট"
],
[
"distracted",
"not paying attention",
"অমনোযোগী",
"ডিস্ট্র্যাক্টেড"
],
[
"dogmatic",
"insisting own views are right",
"মতান্ধ, গোঁড়া",
"ডগম্যাটিক"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V046",
"sec": "verbal",
"kind": "se",
"diff": 1,
"q": "The reporter's account was praised for being _____: it neither exaggerated the danger nor dismissed it.",
"solve": "Neither exaggerating nor dismissing = moderate: <b>measured</b>, <b>balanced</b>.",
"expl": "'Sensational' and 'alarmist' mean exaggerated.",
"bn": "প্রতিবেদকের বিবরণ _____ হওয়ার জন্য প্রশংসিত হলো: বিপদকে বাড়িয়েও বলেনি, উড়িয়েও দেয়নি। measured = পরিমিত; balanced = ভারসাম্যপূর্ণ; alarmist = আতঙ্ক সৃষ্টিকারী।",
"opts": [
"lyrical",
"alarmist",
"measured",
"sensational",
"balanced",
"cursory"
],
"ans": [
2,
4
],
"ansText": "C. measured, E. balanced",
"om": [
[
[
"lyrical",
"beautiful and emotional",
"গীতিময়, আবেগময়",
"লিরিক্যাল"
],
[
"alarmist",
"causing needless fear",
"অকারণে আতঙ্ক ছড়ানো",
"অ্যালার্মিস্ট"
],
[
"measured",
"careful and moderate",
"পরিমিত, সংযত",
"মেজার্ড"
],
[
"sensational",
"exaggerated to excite",
"চাঞ্চল্যকর",
"সেনসেইশনাল"
],
[
"balanced",
"fair to all sides",
"ভারসাম্যপূর্ণ",
"ব্যালান্সড"
],
[
"cursory",
"quick and not thorough",
"ভাসা ভাসা, তাড়াহুড়োর",
"কারসরি"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V047",
"sec": "verbal",
"kind": "se",
"diff": 2,
"q": "The economist's forecast proved _____: within a year, the recession she predicted had arrived.",
"solve": "The prediction came true, so it was <b>prescient</b> and <b>prophetic</b> (seeing the future).",
"expl": "'Premature' would mean it came too early, but the recession did arrive as predicted.",
"bn": "অর্থনীতিবিদের পূর্বাভাস _____ প্রমাণিত হলো: এক বছরের মধ্যে তার বলা মন্দা এসে পড়ল। prescient/prophetic = দূরদর্শী, ভবিষ্যদ্বাণীমূলক।",
"opts": [
"mistaken",
"vague",
"prophetic",
"unpopular",
"premature",
"prescient"
],
"ans": [
2,
5
],
"ansText": "C. prophetic, F. prescient",
"om": [
[
[
"mistaken",
"wrong",
"ভুল",
"মিস্টেইকেন"
],
[
"vague",
"not clear",
"অস্পষ্ট",
"ভেইগ"
],
[
"prophetic",
"correctly predicting the future",
"ভবিষ্যদ্বাণীমূলক",
"প্রোফেটিক"
],
[
"unpopular",
"not liked",
"অজনপ্রিয়",
"আনপপিউলার"
],
[
"premature",
"too early",
"অকালিক",
"প্রিমাচিউর"
],
[
"prescient",
"knowing the future",
"দূরদর্শী",
"প্রেশেন্ট"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V048",
"sec": "verbal",
"kind": "se",
"diff": 2,
"q": "Many viewers found the film's plot _____, with so many twists that it was hard to follow.",
"solve": "Too many twists, hard to follow = complicated: <b>convoluted</b>, <b>labyrinthine</b> (like a maze).",
"expl": "'Transparent' and 'predictable' are the opposite.",
"bn": "অনেক দর্শক ছবির কাহিনি _____ মনে করেছেন, এত মোড় যে অনুসরণ করা কঠিন। convoluted = জটিল, প্যাঁচানো; labyrinthine = গোলকধাঁধার মতো।",
"opts": [
"sentimental",
"transparent",
"convoluted",
"predictable",
"brisk",
"labyrinthine"
],
"ans": [
2,
5
],
"ansText": "C. convoluted, F. labyrinthine",
"om": [
[
[
"sentimental",
"too emotional",
"ভাবালু",
"সেন্টিমেন্টাল"
],
[
"transparent",
"clear, easy to see",
"স্বচ্ছ",
"ট্রান্সপ্যারেন্ট"
],
[
"convoluted",
"very complicated",
"জটিল, প্যাঁচানো",
"কনভোলুটেড"
],
[
"predictable",
"easy to guess",
"অনুমেয়",
"প্রিডিক্টাবল"
],
[
"brisk",
"quick and active",
"দ্রুত, চটপটে",
"ব্রিস্ক"
],
[
"labyrinthine",
"like a maze, complicated",
"গোলকধাঁধার মতো",
"ল্যাবিরিনথিন"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V049",
"sec": "verbal",
"kind": "se",
"diff": 2,
"q": "Although he was _____ by nature, the scientist forced himself to speak at conferences.",
"solve": "He had to FORCE himself to speak, so by nature he was shy: <b>diffident</b>, <b>timid</b>.",
"expl": "'Gregarious' and 'garrulous' describe someone who would speak easily.",
"bn": "স্বভাবে _____ হলেও বিজ্ঞানী নিজেকে জোর করে সম্মেলনে কথা বলাতেন। diffident = আত্মবিশ্বাসহীন, লাজুক; timid = ভীরু; gregarious = মিশুক।",
"opts": [
"garrulous",
"gregarious",
"diffident",
"timid",
"curious",
"arrogant"
],
"ans": [
2,
3
],
"ansText": "C. diffident, D. timid",
"om": [
[
[
"garrulous",
"talks too much",
"বাচাল",
"গ্যারুলাস"
],
[
"gregarious",
"enjoys company, sociable",
"মিশুক, সঙ্গপ্রিয়",
"গ্রিগেরিয়াস"
],
[
"diffident",
"shy, not confident",
"সংকুচিত, লাজুক",
"ডিফিডেন্ট"
],
[
"timid",
"shy, easily scared",
"ভীরু",
"টিমিড"
],
[
"curious",
"eager to know",
"কৌতূহলী",
"কিউরিয়াস"
],
[
"arrogant",
"too proud",
"উদ্ধত, অহংকারী",
"অ্যারোগেন্ট"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V050",
"sec": "verbal",
"kind": "se",
"diff": 3,
"q": "The landlord's _____ approach to repairs meant that tenants often waited months for broken heaters to be fixed.",
"solve": "Waiting months = slow to act: <b>dilatory</b>, <b>sluggish</b>.",
"expl": "'Dilatory' (causing delay) is a common hard GRE word.",
"bn": "বাড়িওয়ালার _____ মেরামত পদ্ধতির কারণে ভাড়াটেরা প্রায়ই নষ্ট হিটার ঠিক করার জন্য মাসের পর মাস অপেক্ষা করত। dilatory = দীর্ঘসূত্রী, বিলম্বকারী; sluggish = মন্থর; prompt = তাৎক্ষণিক।",
"opts": [
"dilatory",
"sluggish",
"prompt",
"expensive",
"energetic",
"careful"
],
"ans": [
0,
1
],
"ansText": "A. dilatory, B. sluggish",
"om": [
[
[
"dilatory",
"slow, causing delay",
"দীর্ঘসূত্রী",
"ডিলাটরি"
],
[
"sluggish",
"slow",
"মন্থর",
"স্লাগিশ"
],
[
"prompt",
"quick, on time",
"তাৎক্ষণিক",
"প্রম্পট"
],
[
"expensive",
"costing a lot",
"দামি",
"এক্সপেনসিভ"
],
[
"energetic",
"full of energy",
"উদ্যমী",
"এনার্জেটিক"
],
[
"careful",
"paying close attention",
"সতর্ক, যত্নশীল",
"কেয়ারফুল"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V051",
"sec": "verbal",
"kind": "se",
"diff": 2,
"q": "Her reputation was _____ by rumors that later proved entirely false.",
"solve": "False rumors damage a reputation: <b>sullied</b>, <b>tarnished</b>.",
"expl": "'Enhanced' is the opposite.",
"bn": "পরে সম্পূর্ণ মিথ্যা প্রমাণিত গুজবে তার সুনাম _____ হয়েছিল। sully/tarnish = কলঙ্কিত করা, মলিন করা।",
"opts": [
"tarnished",
"established",
"overlooked",
"ignored",
"enhanced",
"sullied"
],
"ans": [
0,
5
],
"ansText": "A. tarnished, F. sullied",
"om": [
[
[
"tarnished",
"damaged (reputation)",
"মলিন, কলঙ্কিত",
"টারনিশড"
],
[
"established",
"proved, set up firmly",
"প্রতিষ্ঠিত, প্রমাণিত",
"এস্টাব্লিশড"
],
[
"overlooked",
"not noticed",
"উপেক্ষিত, নজর এড়ানো",
"ওভারলুকড"
],
[
"ignored",
"not noticed on purpose",
"উপেক্ষিত",
"ইগনোর্ড"
],
[
"enhanced",
"improved",
"উন্নত, বর্ধিত",
"এনহ্যান্সড"
],
[
"sullied",
"made dirty, damaged",
"কলঙ্কিত",
"সালিড"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V052",
"sec": "verbal",
"kind": "se",
"diff": 3,
"q": "The senator's speech was _____, full of grand words but almost empty of content.",
"solve": "Grand words, little content = <b>bombastic</b>, <b>grandiloquent</b> (pompous in language).",
"expl": "'Pithy' and 'laconic' mean short and meaningful, the opposite.",
"bn": "সিনেটরের ভাষণ ছিল _____, বড় বড় শব্দে ভরা কিন্তু প্রায় সারহীন। bombastic/grandiloquent = আড়ম্বরপূর্ণ, বাগাড়ম্বরপূর্ণ; pithy = সংক্ষিপ্ত ও সারগর্ভ।",
"opts": [
"sincere",
"technical",
"pithy",
"bombastic",
"laconic",
"grandiloquent"
],
"ans": [
3,
5
],
"ansText": "D. bombastic, F. grandiloquent",
"om": [
[
[
"sincere",
"honest, genuine",
"আন্তরিক",
"সিনসিয়ার"
],
[
"technical",
"about special skills",
"কারিগরি",
"টেকনিক্যাল"
],
[
"pithy",
"short and full of meaning",
"সংক্ষিপ্ত ও সারগর্ভ",
"পিথি"
],
[
"bombastic",
"full of big words, little meaning",
"বাগাড়ম্বরপূর্ণ",
"বমব্যাস্টিক"
],
[
"laconic",
"using very few words",
"স্বল্পভাষী",
"লাকনিক"
],
[
"grandiloquent",
"pompous in speech",
"আড়ম্বরপূর্ণ ভাষার",
"গ্র্যান্ডিলোকোয়েন্ট"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V053",
"sec": "verbal",
"kind": "se",
"diff": 1,
"q": "Because resources were _____, the team had to choose carefully which experiments to run.",
"solve": "Choosing carefully means not enough resources: <b>scarce</b>, <b>limited</b>.",
"expl": "'Costly' fits by meaning but has no partner; 'scarce'/'limited' is the true pair.",
"bn": "সম্পদ _____ হওয়ায় দলকে সাবধানে বাছাই করতে হয়েছিল কোন পরীক্ষাগুলো চালাবে। scarce/limited = স্বল্প, সীমিত; abundant = প্রচুর।",
"opts": [
"costly",
"limited",
"abundant",
"renewable",
"shared",
"scarce"
],
"ans": [
1,
5
],
"ansText": "B. limited, F. scarce",
"om": [
[
[
"costly",
"expensive",
"ব্যয়বহুল",
"কস্টলি"
],
[
"limited",
"small in amount",
"সীমিত",
"লিমিটেড"
],
[
"abundant",
"more than enough",
"প্রচুর",
"অ্যাবান্ডেন্ট"
],
[
"renewable",
"can be replaced naturally",
"নবায়নযোগ্য",
"রিনিউয়াবল"
],
[
"shared",
"used by many",
"ভাগ করা",
"শেয়ার্ড"
],
[
"scarce",
"hard to find, too little",
"দুষ্প্রাপ্য, স্বল্প",
"স্কেয়ার্স"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V054",
"sec": "verbal",
"kind": "se",
"diff": 1,
"q": "The once-_____ industrial town now has empty factories and a shrinking population.",
"solve": "'Once ... now empty' means it used to be successful: <b>thriving</b>, <b>flourishing</b>.",
"expl": "'Declining' describes the present, not the past.",
"bn": "একসময়ের _____ শিল্পনগরীতে এখন খালি কারখানা আর কমতে থাকা জনসংখ্যা। thriving/flourishing = সমৃদ্ধ, উন্নতিশীল।",
"opts": [
"declining",
"flourishing",
"polluted",
"thriving",
"historic",
"isolated"
],
"ans": [
1,
3
],
"ansText": "B. flourishing, D. thriving",
"om": [
[
[
"declining",
"getting smaller or worse",
"ক্রমহ্রাসমান",
"ডিক্লাইনিং"
],
[
"flourishing",
"growing well, successful",
"সমৃদ্ধ, বিকশিত",
"ফ্লারিশিং"
],
[
"polluted",
"made dirty",
"দূষিত",
"পলিউটেড"
],
[
"thriving",
"doing very well",
"সমৃদ্ধিশালী",
"থ্রাইভিং"
],
[
"historic",
"important in history",
"ঐতিহাসিক",
"হিস্টরিক"
],
[
"isolated",
"alone, far from others",
"বিচ্ছিন্ন",
"আইসোলেইটেড"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V055",
"sec": "verbal",
"kind": "se",
"diff": 2,
"q": "Critics called the agreement _____, arguing that its vague terms would be impossible to enforce.",
"solve": "Impossible to enforce means without power: <b>toothless</b>, <b>ineffectual</b>.",
"expl": "'Binding' and 'rigorous' suggest strong enforcement.",
"bn": "সমালোচকরা চুক্তিটিকে _____ বললেন, কারণ এর অস্পষ্ট শর্ত প্রয়োগ করা অসম্ভব। toothless = ক্ষমতাহীন; ineffectual = অকার্যকর; binding = বাধ্যতামূলক।",
"opts": [
"secret",
"ineffectual",
"binding",
"toothless",
"historic",
"rigorous"
],
"ans": [
1,
3
],
"ansText": "B. ineffectual, D. toothless",
"om": [
[
[
"secret",
"hidden",
"গোপন",
"সিক্রেট"
],
[
"ineffectual",
"not producing results",
"অকার্যকর",
"ইনইফেকচুয়াল"
],
[
"binding",
"must be obeyed",
"বাধ্যতামূলক",
"বাইন্ডিং"
],
[
"toothless",
"without power",
"ক্ষমতাহীন, দন্তহীন",
"টুথলেস"
],
[
"historic",
"important in history",
"ঐতিহাসিক",
"হিস্টরিক"
],
[
"rigorous",
"very strict and careful",
"কঠোর ও নিখুঁত",
"রিগোরাস"
]
]
],
"topic": "Sentence Equivalence",
"sub": "Pairs of synonyms"
},
{
"id": "V056",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "The primary purpose of the passage is to",
"solve": "Paragraph 1 describes Paine's experiment; paragraph 2 says the term is now 'stretched'. Choice B covers both.",
"expl": "A main-purpose answer must cover the WHOLE passage. A covers only a detail; C is never stated.",
"bn": "অনুচ্ছেদের মূল উদ্দেশ্য কী? উত্তর: একটি পরীক্ষা বর্ণনা করা এবং তা থেকে আসা ধারণার অযথা ব্যবহারের বিরুদ্ধে সতর্ক করা।",
"group": "P1",
"opts": [
"describe an experiment and caution against a loose use of the concept it inspired",
"challenge the results of Paine's experiment",
"propose a new method for identifying keystone species",
"explain why producers determine the stability of a community",
"argue that sea stars are more important to ecosystems than mussels"
],
"ans": [
0
],
"ansText": "A. describe an experiment and caution against a loose use of the concept it inspired",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V057",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "It can be inferred from the passage that, before Paine's experiment, most ecologists would have expected the removal of <i>Pisaster</i> to",
"solve": "Sentence 3: 'removing one predator was expected to change little.'",
"expl": "An inference must be strongly supported by a specific line. Find the line before choosing.",
"bn": "পেইনের পরীক্ষার আগে বেশিরভাগ বাস্তুবিজ্ঞানী কী আশা করতেন? উত্তর: বৈচিত্র্যে তেমন প্রভাব পড়বে না।",
"group": "P1",
"opts": [
"cause mussels to decline sharply",
"make the sea star a keystone species",
"eliminate the producers at the base of the community",
"increase the number of species in the plot",
"have little effect on the community's diversity"
],
"ans": [
4
],
"ansText": "E. have little effect on the community's diversity",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V058",
"sec": "verbal",
"kind": "rc",
"diff": 1,
"q": "The author mentions \"conservation campaigns\" primarily in order to",
"solve": "The next words say this use 'risks emptying it of meaning', which is a criticism of how the term is used.",
"expl": "For 'in order to' questions, ask: what job does this detail do in the argument?",
"bn": "লেখক 'সংরক্ষণ প্রচারণা' উল্লেখ করেছেন কেন? উত্তর: ধারণাটির ভুল প্রয়োগের উদাহরণ দেখাতে।",
"group": "P1",
"opts": [
"suggest that the public values sea stars more than mussels",
"explain how Paine chose the species he removed",
"illustrate a way in which the concept of a keystone species has been misapplied",
"show that Paine's results have been confirmed in other habitats",
"praise efforts to protect charismatic animals"
],
"ans": [
2
],
"ansText": "C. illustrate a way in which the concept of a keystone species has been misapplied",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V059",
"sec": "verbal",
"kind": "rcma",
"diff": 2,
"q": "According to the passage, which of the following occurred in the experimental plot after <i>Pisaster</i> was removed? Select ALL that apply.",
"solve": "Sentence 5: mussels 'spread across the rock, crowding out ... algae'. The return of <i>Pisaster</i> is never mentioned (Paine kept removing it).",
"expl": "For select-all questions, judge each choice alone as true or false based on the text.",
"bn": "পরীক্ষামূলক এলাকায় কী ঘটেছিল? ঝিনুক ছড়িয়ে পড়েছিল এবং শৈবাল সরে গিয়েছিল। তারামাছ ফিরে আসার কথা বলা হয়নি।",
"group": "P1",
"opts": [
"Mussels became more widespread.",
"<i>Pisaster</i> returned to the plot within a few years.",
"Some species of algae were crowded out."
],
"ans": [
0,
2
],
"ansText": "A. Mussels became more widespread., C. Some species of algae were crowded out.",
"topic": "Reading Comprehension",
"sub": "Select all that apply"
},
{
"id": "V060",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "The author's attitude toward the \"popular accounts\" of Impressionism is best described as",
"solve": "The author says the story 'has a basis in fact' but 'leaves out a good deal'. That is partial agreement with doubt: <b>qualified skepticism</b>.",
"expl": "GRE authors are rarely extreme. Words like 'complete' and 'enthusiastic' are often wrong.",
"bn": "জনপ্রিয় বিবরণের প্রতি লেখকের মনোভাব: শর্তযুক্ত সংশয় (আংশিক সত্য মানেন, তবে সম্পূর্ণ নয়)।",
"group": "P2",
"opts": [
"amused indifference",
"enthusiastic endorsement",
"nostalgic admiration",
"qualified skepticism",
"complete rejection"
],
"ans": [
3
],
"ansText": "D. qualified skepticism",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V061",
"sec": "verbal",
"kind": "rc",
"diff": 1,
"q": "The author mentions Paul Durand-Ruel primarily to",
"solve": "Durand-Ruel was 'selling Impressionist works ... with considerable success'. This is evidence against the story of total rejection.",
"expl": "Choice C goes beyond the text; the passage never compares tastes.",
"bn": "পল ডুরঁ-রুয়েলের উল্লেখ কেন? উত্তর: ইম্প্রেশনিস্টদের কাজের বাজার ছিল, তার প্রমাণ দিতে।",
"group": "P2",
"opts": [
"explain why Degas did not depend on sales",
"argue that American collectors had better taste than French critics",
"provide evidence that the Impressionists found a market for their work",
"show that the 1874 exhibition was a commercial failure",
"identify the critic who named the movement"
],
"ans": [
2
],
"ansText": "C. provide evidence that the Impressionists found a market for their work",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V062",
"sec": "verbal",
"kind": "rcma",
"diff": 2,
"q": "The passage suggests which of the following about the \"myth of universal rejection\"? Select ALL that apply.",
"solve": "A: 'The story has a basis in fact.' B: 'It flatters viewers, who can imagine that they ... would have recognized genius.' C is never stated.",
"expl": "Do not choose answers that sound clever but have no support in the text.",
"bn": "'সবাই প্রত্যাখ্যান করেছিল' মিথ সম্পর্কে কী বলা যায়? এতে কিছু সত্য আছে এবং এটি আধুনিক দর্শকদের আত্মতুষ্টি দেয়।",
"group": "P2",
"opts": [
"It appeals to modern viewers' sense of their own good judgment.",
"It was invented by Durand-Ruel to raise prices.",
"It contains some truth."
],
"ans": [
0,
2
],
"ansText": "A. It appeals to modern viewers' sense of their own good judgment., C. It contains some truth.",
"topic": "Reading Comprehension",
"sub": "Select all that apply"
},
{
"id": "V063",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "In the context in which it appears, \"flatters\" most nearly means",
"solve": "The myth lets viewers feel good about themselves: it <b>gratifies</b> (pleases) them.",
"expl": "For vocabulary-in-context, replace the word with each choice and reread the sentence.",
"bn": "এই প্রসঙ্গে 'flatters' মানে খুশি করা, তুষ্ট করা (gratifies)।",
"group": "P2",
"opts": [
"deceives",
"misrepresents",
"imitates",
"exaggerates",
"gratifies"
],
"ans": [
4
],
"ansText": "E. gratifies",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V064",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "The second paragraph primarily serves to",
"solve": "It starts with a suspicion ('only people guessing about unfamiliar matters') and then answers it with evidence from experts.",
"expl": "'One might suspect ... Later research suggests otherwise' is a typical objection-and-reply structure.",
"bn": "দ্বিতীয় অনুচ্ছেদের কাজ: প্রভাবটি কতটা ব্যাপক সে বিষয়ে সম্ভাব্য আপত্তির জবাব দেওয়া।",
"group": "P3",
"opts": [
"show that anchoring disappears when people are experts",
"address a possible objection about how widely the effect applies",
"argue that real estate agents are less skilled than they claim",
"propose a way to prevent anchoring",
"describe the method of the 1974 study in more detail"
],
"ans": [
1
],
"ansText": "B. address a possible objection about how widely the effect applies",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V065",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "The author mentions that most agents \"denied that the price had influenced them\" in order to suggest that",
"solve": "The agents were influenced (their estimates moved) but did not notice it. So the effect can work without awareness.",
"expl": "Choice A is too strong: denying an influence does not mean lying.",
"bn": "এজেন্টরা প্রভাব অস্বীকার করেছেন, এটি বলার উদ্দেশ্য: anchoring মানুষের অজান্তেই কাজ করতে পারে।",
"group": "P3",
"opts": [
"anchoring can operate without people being aware of it",
"the agents were deliberately dishonest",
"the study's results were unreliable",
"experts are immune to anchoring",
"the listing prices were accurate"
],
"ans": [
0
],
"ansText": "A. anchoring can operate without people being aware of it",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V066",
"sec": "verbal",
"kind": "rc",
"diff": 3,
"q": "Which of the following, if true, would most seriously weaken the claim made in the last sentence of the passage?",
"solve": "The claim: expertise does not change how judgments are made. If trained experts are NOT anchored, then expertise CAN change the process. This weakens the claim.",
"expl": "To weaken, find a fact that shows the opposite of the conclusion. Choice A is close, but 'more strongly' still allows experts to be anchored.",
"bn": "শেষ বাক্যের দাবিকে সবচেয়ে বেশি দুর্বল করে কোনটি? যদি প্রশিক্ষিত বিশেষজ্ঞরা এলোমেলো সংখ্যায় প্রভাবিত না হন।",
"group": "P3",
"opts": [
"Experts trained to recognize anchors produce estimates that are not affected by arbitrary numbers.",
"Novices are more strongly anchored than experts in some tasks.",
"Anchoring has been found in judgments about prices of consumer goods.",
"The 1974 study used students as participants.",
"Real estate agents usually see listing prices before touring a house."
],
"ans": [
0
],
"ansText": "A. Experts trained to recognize anchors produce estimates that are not affected by arbitrary numbers.",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V067",
"sec": "verbal",
"kind": "rc",
"diff": 1,
"q": "According to the passage, a Type Ia supernova that fades slowly after its peak is",
"solve": "Sentence 2: 'supernovae that fade more slowly after peak are intrinsically brighter.'",
"expl": "'According to the passage' questions are detail questions: find the line, do not infer.",
"bn": "যে সুপারনোভা সর্বোচ্চ উজ্জ্বলতার পর ধীরে ম্লান হয়, তা প্রকৃতপক্ষে বেশি উজ্জ্বল।",
"group": "P4",
"opts": [
"found mainly in young host galaxies",
"closer to Earth than one that fades quickly",
"intrinsically brighter than one that fades quickly",
"unsuitable for measuring distances",
"older than one that fades quickly"
],
"ans": [
2
],
"ansText": "C. intrinsically brighter than one that fades quickly",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V068",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "The \"assumption\" mentioned at the beginning of the second paragraph is that",
"solve": "The same sentence defines it after the colon: 'corrected supernovae at great distances behave like corrected supernovae nearby.'",
"expl": "Choice D is wrong: paragraph 1 says they are 'nearly, though not exactly' uniform.",
"bn": "দ্বিতীয় অনুচ্ছেদের 'অনুমান': দূরের সংশোধিত সুপারনোভা কাছের সংশোধিত সুপারনোভার মতোই আচরণ করে।",
"group": "P4",
"opts": [
"the expansion of the universe is accelerating",
"all supernovae have exactly the same peak brightness",
"corrected supernovae far away have the same intrinsic properties as corrected supernovae nearby",
"the two teams in 1998 used the same data",
"host galaxies do not change over time"
],
"ans": [
2
],
"ansText": "C. corrected supernovae far away have the same intrinsic properties as corrected supernovae nearby",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V069",
"sec": "verbal",
"kind": "rcma",
"diff": 2,
"q": "The passage implies that which of the following could produce a residual bias in supernova distances? Select ALL that apply.",
"solve": "A is stated directly ('If the stars that explode were systematically different'). B is why researchers compare brightness with host mass or age. C is not presented as a problem.",
"expl": "Independent teams finding the same result is a strength, not a source of bias.",
"bn": "কোনগুলো অবশিষ্ট পক্ষপাত (bias) তৈরি করতে পারে? সময়ের সাথে বিস্ফোরিত নক্ষত্রের পার্থক্য এবং উজ্জ্বলতার সাথে সম্পর্কিত হোস্ট গ্যালাক্সির বৈশিষ্ট্য।",
"group": "P4",
"opts": [
"The fact that the two 1998 teams worked independently",
"Systematic differences, over cosmic time, in the stars that explode",
"Differences in host-galaxy properties that are related to supernova brightness"
],
"ans": [
1,
2
],
"ansText": "B. Systematic differences, over cosmic time, in the stars that explode, C. Differences in host-galaxy properties that are related to supernova brightness",
"topic": "Reading Comprehension",
"sub": "Select all that apply"
},
{
"id": "V070",
"sec": "verbal",
"kind": "rc",
"diff": 1,
"q": "The author's stance on the question raised in the final sentence is best described as",
"solve": "'Remains under active debate' takes no side.",
"expl": "When the author only reports a debate, the stance is neutral.",
"bn": "শেষ বাক্যের প্রশ্নে লেখকের অবস্থান: নিরপেক্ষ, বিষয়টি এখনো অমীমাংসিত।",
"group": "P4",
"opts": [
"hostile to the use of supernovae in cosmology",
"neutral, presenting the question as unresolved",
"dismissive of the importance of host-galaxy properties",
"confident that host-galaxy trends overturn the 1998 result",
"certain that the trends are too small to matter"
],
"ans": [
1
],
"ansText": "B. neutral, presenting the question as unresolved",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V071",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "The primary purpose of the passage is to",
"solve": "Paragraph 1 presents the puzzle (an inherited route). Paragraph 2 gives part of the answer (sun compass) and says some questions remain.",
"expl": "Choice D is wrong: the passage says the wintering-site question 'remains largely unknown'.",
"bn": "অনুচ্ছেদের মূল উদ্দেশ্য: একটি রহস্য এবং তার আংশিক ব্যাখ্যা বর্ণনা করা।",
"group": "P5",
"opts": [
"explain how monarchs choose their wintering sites",
"criticize experiments that use artificial light",
"argue that monarch migration is learned from older butterflies",
"describe a puzzle and a partial explanation for it",
"compare the navigation of monarchs with that of birds"
],
"ans": [
3
],
"ansText": "D. describe a puzzle and a partial explanation for it",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V072",
"sec": "verbal",
"kind": "sel",
"diff": 2,
"q": "Select the sentence in the passage that provides experimental evidence that the monarchs' compass depends on an internal clock.",
"solve": "The fifth sentence describes clock-shifted butterflies flying in the wrong direction: this is the experimental evidence.",
"expl": "For select-in-passage questions, look for the exact sentence that does the named job, not one that is only on the same topic.",
"bn": "কোন বাক্যে পরীক্ষামূলক প্রমাণ আছে যে কম্পাসটি অভ্যন্তরীণ ঘড়ির উপর নির্ভরশীল? কৃত্রিম আলোতে ছন্দ বদলানো প্রজাপতির ভুল দিকে ওড়ার বাক্যটি।",
"group": "P5",
"ans": [
4
],
"ansText": "Sentence 5: “Because the sun moves across the sky during the day, a compass based on it would be useless without a clock, and monarchs have one: butterflies whose daily rhythm is shifted by keeping them under artificial light fly in the wrong direction when released.”",
"topic": "Reading Comprehension",
"sub": "Select in passage"
},
{
"id": "V073",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "It can be inferred from the passage that a monarch whose daily rhythm had been shifted would most likely",
"solve": "The passage says such butterflies 'fly in the wrong direction when released', because the clock is used to interpret the sun's position.",
"expl": "Stay close to the text. E is too extreme; nothing says they stop migrating.",
"bn": "যে মোনার্কের দৈনিক ছন্দ পরিবর্তিত, সে সম্ভবত সূর্যের অবস্থান ভুল বুঝে ভুল দিকে উড়বে।",
"group": "P5",
"opts": [
"learn the correct route from other butterflies",
"misjudge the position of the sun and fly in the wrong direction",
"stop migrating altogether",
"fail to find its wintering site even if it flew in the right direction",
"lose the use of its antennae"
],
"ans": [
1
],
"ansText": "B. misjudge the position of the sun and fly in the wrong direction",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V074",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "The final sentence of the passage serves mainly to",
"solve": "'Yet a sun compass tells ... only which way to go, not where to stop' shows a limit of the explanation, not a refutation.",
"expl": "'Incomplete' is not the same as 'wrong'. Choice A is too strong.",
"bn": "শেষ বাক্যের কাজ: দেখানো যে দ্বিতীয় অনুচ্ছেদের ব্যাখ্যা অসম্পূর্ণ।",
"group": "P5",
"opts": [
"explain why the clock is in the antennae",
"introduce a new experiment on wintering sites",
"summarize the evidence for an inherited route",
"refute the sun compass explanation",
"indicate that the explanation given in the second paragraph is incomplete"
],
"ans": [
4
],
"ansText": "E. indicate that the explanation given in the second paragraph is incomplete",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V075",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "Which of the following best describes the main point of the passage?",
"solve": "'This account is not wrong, but it can make technology seem to act on its own.' The author qualifies, not rejects, the standard view.",
"expl": "Choice A is too extreme; choice E repeats the view the author qualifies.",
"bn": "মূল বক্তব্য: প্রচলিত ব্যাখ্যা আংশিক সঠিক, কিন্তু প্রযুক্তিকে অতিরিক্ত স্বাধীন শক্তি দেয়।",
"group": "P6",
"opts": [
"Earlier reformers failed only because they lacked printing.",
"Luther's opponents were more skilled at using the press than Luther was.",
"Oral culture was more important than printing in every period of history.",
"The printing press played no real role in the Reformation.",
"A common account of the Reformation is partly right but gives technology too much independent power."
],
"ans": [
4
],
"ansText": "E. A common account of the Reformation is partly right but gives technology too much independent power.",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V076",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "The statement \"Printers were businessmen\" is used primarily to suggest that",
"solve": "The next words: 'they printed Luther because his pamphlets sold.' Human choices driven by profit shaped the spread.",
"expl": "Look at the sentence right after a quoted phrase; it usually explains the purpose.",
"bn": "'মুদ্রকরা ব্যবসায়ী ছিলেন' কথাটির উদ্দেশ্য: শুধু প্রযুক্তি নয়, বাণিজ্যিক উদ্দেশ্যও ঠিক করত কোন লেখা ছড়াবে।",
"group": "P6",
"opts": [
"printers opposed Luther's ideas",
"the Church controlled most printing presses",
"Luther paid printers to reproduce his work",
"printing was too expensive for most people",
"commercial motives, not technology alone, shaped which texts spread"
],
"ans": [
4
],
"ansText": "E. commercial motives, not technology alone, shaped which texts spread",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V077",
"sec": "verbal",
"kind": "rcma",
"diff": 2,
"q": "Which of the following does the author present as reasons to doubt that printing alone explains the Reformation's outcome? Select ALL that apply.",
"solve": "A and B are stated in paragraph 2. C is not in the passage.",
"expl": "A choice can sound historical and still be wrong if the passage does not say it.",
"bn": "কোনগুলো দেখায় যে কেবল ছাপাখানা ফলাফল নির্ধারণ করেনি? মুখে শুনে জানা এবং বিরোধীদেরও ছাপাখানা ব্যবহার।",
"group": "P6",
"opts": [
"Luther's handwritten manuscripts were lost before they could be printed.",
"Opponents of Luther also used the printing press.",
"Many people learned of the texts by hearing them read aloud."
],
"ans": [
1,
2
],
"ansText": "B. Opponents of Luther also used the printing press., C. Many people learned of the texts by hearing them read aloud.",
"topic": "Reading Comprehension",
"sub": "Select all that apply"
},
{
"id": "V078",
"sec": "verbal",
"kind": "rc",
"diff": 1,
"q": "In the context in which it appears, \"amplified\" most nearly means",
"solve": "The press made an existing conflict stronger and louder: <b>intensified</b>.",
"expl": "'Created' is wrong because the conflict already 'had social and political roots'.",
"bn": "এই প্রসঙ্গে 'amplified' মানে তীব্রতর করা (intensified)।",
"group": "P6",
"opts": [
"intensified",
"created",
"ended",
"explained",
"recorded"
],
"ans": [
0
],
"ansText": "A. intensified",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V079",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "The author's main point is that",
"solve": "The author says the fidelity/readability choice 'assumes that the meaning ... is fixed' and may be 'a false one'.",
"expl": "D reverses the argument: the author does not praise awkwardness.",
"bn": "লেখকের মূল বক্তব্য: অনুবাদ বর্ণনার প্রচলিত ধরন একটি প্রশ্নসাপেক্ষ অনুমানের উপর দাঁড়িয়ে।",
"group": "P7",
"opts": [
"the rhythm of a text is less important than its meaning",
"a common way of describing translation rests on a questionable assumption",
"translators should always prefer readability",
"translation is impossible",
"awkward translations are more faithful than smooth ones"
],
"ans": [
1
],
"ansText": "B. a common way of describing translation rests on a questionable assumption",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V080",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "The author would most likely agree with which of the following?",
"solve": "The last sentence builds on the idea that 'meaning depends partly on the sound and rhythm of the words'.",
"expl": "An 'author would agree' answer must match the author's own view, not a view the author criticizes.",
"bn": "লেখক কোনটির সাথে একমত হবেন? শব্দের ধ্বনি ও ছন্দও লেখার অর্থের অংশ হতে পারে।",
"group": "P7",
"opts": [
"Translators should avoid poetry.",
"A translation that reads smoothly is always more faithful.",
"The sound and rhythm of words can be part of a text's meaning.",
"Fidelity and readability are the same thing.",
"Meaning is completely independent of language."
],
"ans": [
2
],
"ansText": "C. The sound and rhythm of words can be part of a text's meaning.",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V081",
"sec": "verbal",
"kind": "rc",
"diff": 3,
"q": "The primary purpose of the passage is to",
"solve": "Paragraphs 1 and 2 tell the history; paragraph 3 gives the author's interpretation ('A fairer reading ...').",
"expl": "D is the view the author rejects.",
"bn": "অনুচ্ছেদের মূল উদ্দেশ্য: একটি তত্ত্ব কীভাবে গৃহীত হলো তা বর্ণনা এবং সেই ইতিহাস কীভাবে বোঝা উচিত তা বলা।",
"group": "P8",
"opts": [
"explain in technical detail how magnetic stripes form",
"defend Wegener against his modern critics",
"trace how a theory gained acceptance and offer a view on how that history should be interpreted",
"argue that geologists in the early twentieth century were narrow-minded",
"compare the work of Vine, Matthews, and Morley"
],
"ans": [
2
],
"ansText": "C. trace how a theory gained acceptance and offer a view on how that history should be interpreted",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V082",
"sec": "verbal",
"kind": "rc",
"diff": 1,
"q": "According to the passage, the main reason most geologists rejected Wegener's proposal was that",
"solve": "'Their objection was not mainly to Wegener's evidence but to the absence of a mechanism.'",
"expl": "B may sound plausible from general knowledge, but the passage does not give it as the reason.",
"bn": "ভূতত্ত্ববিদরা মূলত কেন ভেগেনারের ধারণা প্রত্যাখ্যান করেছিলেন? কোন শক্তি মহাদেশ সরায় তা কেউ ব্যাখ্যা করতে পারেননি।",
"group": "P8",
"opts": [
"no one could explain what force could move the continents",
"magnetic stripes contradicted his idea",
"the coastlines of South America and Africa do not match",
"his fossil evidence was inaccurate",
"he was a meteorologist rather than a geologist"
],
"ans": [
0
],
"ansText": "A. no one could explain what force could move the continents",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V083",
"sec": "verbal",
"kind": "sel",
"diff": 2,
"q": "Select the sentence in the passage in which the author reinterprets the role of the ocean floor in continental motion.",
"solve": "'The ocean floor was not a barrier the continents plowed through; it was itself moving.' This changes the role of the seafloor from obstacle to moving part.",
"expl": "The sentence before it explains the stripes; the reinterpretation comes in the next sentence.",
"bn": "কোন বাক্যে লেখক মহাদেশের চলনে সমুদ্রতলের ভূমিকা নতুনভাবে ব্যাখ্যা করেছেন? 'সমুদ্রতল বাধা ছিল না; এটি নিজেই সরছিল।'",
"group": "P8",
"ans": [
7
],
"ansText": "Sentence 8: “The ocean floor was not a barrier the continents plowed through; it was itself moving.”",
"topic": "Reading Comprehension",
"sub": "Select in passage"
},
{
"id": "V084",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "The author's attitude toward the geologists who rejected Wegener's proposal is best described as",
"solve": "The author says 'the skeptics were asking a reasonable question'. That is understanding, not admiration.",
"expl": "'Uncritical admiration' is too strong; the author does not praise them, only defends their reasoning.",
"bn": "ভেগেনারের বিরোধী ভূতত্ত্ববিদদের প্রতি লেখকের মনোভাব: সহানুভূতিশীল বোঝাপড়া।",
"group": "P8",
"opts": [
"contemptuous",
"uncritical admiration",
"sympathetic understanding",
"complete indifference",
"bitter resentment"
],
"ans": [
2
],
"ansText": "C. sympathetic understanding",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V085",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "The author presents Jevons's observation about coal primarily as an example of",
"solve": "Efficiency 'had not reduced ... consumption; they had increased it'. That is a rebound above 100 percent.",
"expl": "C describes household appliances, the opposite case.",
"bn": "জেভন্সের কয়লার পর্যবেক্ষণ কিসের উদাহরণ? এমন rebound effect যা মোট ব্যবহারই বাড়িয়ে দেয়।",
"group": "P9",
"opts": [
"an error in nineteenth-century economics",
"a rebound effect large enough to increase total consumption",
"the effect of household appliances on demand",
"a policy that successfully reduced energy use",
"a rebound effect that consumed only a small part of the savings"
],
"ans": [
1
],
"ansText": "B. a rebound effect large enough to increase total consumption",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V086",
"sec": "verbal",
"kind": "rc",
"diff": 1,
"q": "The author mentions the refrigerator in order to",
"solve": "A more efficient refrigerator does not lead to more use, so the rebound is small for appliances.",
"expl": "B is too extreme: 'a small part of the savings' is still some rebound.",
"bn": "রেফ্রিজারেটরের উদাহরণ কেন? দেখাতে যে কিছু ক্ষেত্রে rebound effect ছোট।",
"group": "P9",
"opts": [
"give an example of a rebound above 100 percent",
"explain how Jevons studied coal",
"argue that household efficiency policies are useless",
"illustrate a case in which the rebound effect is small",
"show that the rebound effect never occurs"
],
"ans": [
3
],
"ansText": "D. illustrate a case in which the rebound effect is small",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V087",
"sec": "verbal",
"kind": "rcma",
"diff": 2,
"q": "Which of the following can be inferred from the passage? Select ALL that apply.",
"solve": "A follows from the coal example. B follows from the contrast between appliances and industries. C: Jevons only observed the effect; no opinion is given.",
"expl": "Separate what a person observed from what they wanted. The passage reports only the observation.",
"bn": "অনুচ্ছেদ থেকে কী অনুমান করা যায়? দক্ষতা সবসময় মোট ব্যবহার কমায় না, এবং rebound effect খাতভেদে ভিন্ন হতে পারে।",
"group": "P9",
"opts": [
"Improvements in efficiency do not always reduce total consumption of a resource.",
"Jevons opposed improvements in the efficiency of steam engines.",
"The size of the rebound effect may depend on the sector of the economy."
],
"ans": [
0,
2
],
"ansText": "A. Improvements in efficiency do not always reduce total consumption of a resource., C. The size of the rebound effect may depend on the sector of the economy.",
"topic": "Reading Comprehension",
"sub": "Select all that apply"
},
{
"id": "V088",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "The author regards the conclusion of \"some critics\" as",
"solve": "'This goes too far.' The author thinks the critics have a point but push it too far: <b>overstated</b>.",
"expl": "Look for short evaluative sentences like 'This goes too far'; they reveal the author's view.",
"bn": "'কিছু সমালোচক' এর সিদ্ধান্তকে লেখক কীভাবে দেখেন? অতিরঞ্জিত (overstated) হিসেবে।",
"group": "P10",
"opts": [
"overstated",
"proven by the definition",
"irrelevant to literature",
"a matter of taste only",
"correct and important"
],
"ans": [
0
],
"ansText": "A. overstated",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V089",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "The \"difficulty\" mentioned in the second sentence refers to the fact that",
"solve": "After the colon: 'doubt requires a standard', and readers use their own beliefs as the standard.",
"expl": "The answer is usually right next to the word in question, often after a colon.",
"bn": "দ্বিতীয় বাক্যের 'অসুবিধা' কী? কথককে অবিশ্বস্ত বলা পাঠকের নিজস্ব মানদণ্ডের উপর নির্ভর করে।",
"group": "P10",
"opts": [
"judging a narrator unreliable depends on the reader's own standards",
"authors rarely plant clues",
"the definition of a narrator is unclear",
"many novels have more than one narrator",
"readers seldom notice contradictions"
],
"ans": [
0
],
"ansText": "A. judging a narrator unreliable depends on the reader's own standards",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V090",
"sec": "verbal",
"kind": "rc",
"diff": 3,
"q": "The author mentions \"contradictions between a narrator's claims and the events the narrator describes\" primarily to",
"solve": "These clues are noticed by 'almost any attentive reader', so they are in the text, not in the reader. This answers the critics.",
"expl": "C reverses the purpose: the example is used AGAINST the critics.",
"bn": "কথকের দাবি ও ঘটনার অমিলের উল্লেখ কেন? এমন প্রমাণের উদাহরণ দিতে যা লেখার মধ্যেই আছে, পাঠকের বিশ্বাসের উপর বেশি নির্ভর করে না।",
"group": "P10",
"opts": [
"define the term 'narrator'",
"show that all narrators are unreliable",
"give an example of evidence in the text that does not depend heavily on readers' beliefs",
"support the critics' conclusion",
"explain why readers disagree"
],
"ans": [
2
],
"ansText": "C. give an example of evidence in the text that does not depend heavily on readers' beliefs",
"topic": "Reading Comprehension",
"sub": "Multiple choice"
},
{
"id": "V091",
"sec": "verbal",
"kind": "rc",
"diff": 1,
"q": "Which of the following, if true, most seriously weakens the council's conclusion?",
"solve": "Doubled patrols give another cause for the fall in burglaries. The lights may not be the reason.",
"expl": "To weaken a cause-and-effect claim, look for an alternative cause that happened at the same time.",
"bn": "কাউন্সিলের সিদ্ধান্তকে সবচেয়ে বেশি দুর্বল করে কোনটি? একই সময়ে ডাউনটাউনে পুলিশ টহল দ্বিগুণ করা হয়েছিল (বিকল্প কারণ)।",
"group": "A1",
"opts": [
"Residents of other districts have asked for brighter lights.",
"Most burglaries in the city happen at night.",
"Burglaries in the downtown district had been rising for five years before the lights were installed.",
"During the same year, the city doubled police patrols in the downtown district but not elsewhere.",
"Brighter streetlights use less electricity than the old ones."
],
"ans": [
3
],
"ansText": "D. During the same year, the city doubled police patrols in the downtown district but not elsewhere.",
"topic": "Critical Reasoning",
"sub": "Short argument"
},
{
"id": "V092",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "Which of the following, if true, most strengthens the university's claim?",
"solve": "If the two groups started equal, the later difference is more likely due to the program, not to better students choosing to join.",
"expl": "Self-selection is a common flaw: motivated students may join programs. Removing it strengthens the claim.",
"bn": "দাবিটিকে সবচেয়ে বেশি শক্তিশালী করে: প্রোগ্রাম শুরুর আগে দুই দলের গ্রেড একই রকম ছিল।",
"group": "A2",
"opts": [
"The program was free for all students.",
"Before the program began, the students who later used it had grades similar to those of students who did not.",
"Tutors in the program were graduate students.",
"Some students who did not use the program also earned high grades.",
"Students who used the program reported that they enjoyed it."
],
"ans": [
1
],
"ansText": "B. Before the program began, the students who later used it had grades similar to those of students who did not.",
"topic": "Critical Reasoning",
"sub": "Short argument"
},
{
"id": "V093",
"sec": "verbal",
"kind": "rc",
"diff": 1,
"q": "Which of the following, if true, best explains the apparent discrepancy?",
"solve": "If new cars replaced old gas-heavy cars and used little or no gasoline, more cars can mean less gasoline.",
"expl": "For paradox questions, find a fact that makes BOTH statements true together.",
"bn": "আপাত বৈপরীত্য কোনটি ব্যাখ্যা করে? নতুন গাড়িগুলোর বেশিরভাগ বৈদ্যুতিক বা জ্বালানি-সাশ্রয়ী, যা পুরোনো গাড়ির জায়গা নিয়েছে।",
"group": "A3",
"opts": [
"Most of the new cars were electric or highly fuel-efficient models that replaced older, less efficient cars.",
"Car sales also rose in neighboring countries.",
"Gasoline prices in Country Y rose slightly last year.",
"Country Y imports most of its gasoline.",
"Many people in Country Y own more than one car."
],
"ans": [
0
],
"ansText": "A. Most of the new cars were electric or highly fuel-efficient models that replaced older, less efficient cars.",
"topic": "Critical Reasoning",
"sub": "Short argument"
},
{
"id": "V094",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "The professor's argument depends on which of the following assumptions?",
"solve": "If students without laptops simply stop taking notes, memory may not improve. The argument needs them to switch to handwriting.",
"expl": "Negation test: if B were false (students take no notes), the conclusion falls apart. So B is the assumption.",
"bn": "অধ্যাপকের যুক্তি কোন অনুমানের উপর নির্ভর করে? ল্যাপটপ না থাকলে ছাত্ররা নোট নেওয়া বন্ধ না করে হাতে লিখবে।",
"group": "A4",
"opts": [
"Handwritten notes are always neater than typed notes.",
"Most students prefer to type their notes.",
"Some students already take notes by hand.",
"Students who are not allowed laptops will take notes by hand rather than take no notes at all.",
"Laptops are expensive."
],
"ans": [
3
],
"ansText": "D. Students who are not allowed laptops will take notes by hand rather than take no notes at all.",
"topic": "Critical Reasoning",
"sub": "Short argument"
},
{
"id": "V095",
"sec": "verbal",
"kind": "rc",
"diff": 1,
"q": "Which of the following, if true, most seriously weakens the researchers' conclusion?",
"solve": "Exercise and diet are other causes that could explain lower heart disease. Correlation is not causation.",
"expl": "Look for a third factor that is linked to both the 'cause' and the 'effect'.",
"bn": "গবেষকদের সিদ্ধান্ত দুর্বল করে: যারা গ্রিন টি পান করে তারা বেশি ব্যায়াম করে ও কম চর্বিযুক্ত খাবার খায় (অন্য কারণ)।",
"group": "A5",
"opts": [
"People who drink green tea every day are also much more likely to exercise regularly and eat a low-fat diet.",
"Heart disease is a leading cause of death.",
"Green tea contains several antioxidants.",
"The study included both men and women.",
"Black tea is more popular than green tea."
],
"ans": [
0
],
"ansText": "A. People who drink green tea every day are also much more likely to exercise regularly and eat a low-fat diet.",
"topic": "Critical Reasoning",
"sub": "Short argument"
},
{
"id": "V096",
"sec": "verbal",
"kind": "rc",
"diff": 3,
"q": "If the statements above are true, which of the following must also be true?",
"solve": "Some math members are in drama, and no drama member is on debate. So those math members are not on debate. C must be true.",
"expl": "A, B, and E might be true but are not forced. 'Must be true' needs a chain with no gaps.",
"bn": "উপরের বক্তব্য সত্য হলে কোনটি অবশ্যই সত্য? গণিত ক্লাবের কিছু সদস্য বিতর্ক দলে নেই (যারা নাট্য ক্লাবে আছে)।",
"group": "A6",
"opts": [
"Some members of the debate team belong to the math club.",
"All members of the math club belong to the chess club.",
"No member of the chess club is on the debate team.",
"Some members of the math club are not on the debate team.",
"Some members of the chess club belong to the drama club."
],
"ans": [
3
],
"ansText": "D. Some members of the math club are not on the debate team.",
"topic": "Critical Reasoning",
"sub": "Short argument"
},
{
"id": "V097",
"sec": "verbal",
"kind": "rc",
"diff": 1,
"q": "Which of the following, if true, best resolves the apparent paradox?",
"solve": "Sicker patients die more often even with better care. So a higher death rate can come from harder cases, not worse care.",
"expl": "Comparing raw rates between groups that differ in a hidden way is a classic trap.",
"bn": "আপাত বৈপরীত্যের সমাধান: হাসপাতাল X অঞ্চলের বেশিরভাগ গুরুতর রোগীর চিকিৎসা করে, Y মূলত সাধারণ রোগী দেখে।",
"group": "A7",
"opts": [
"Hospital Y is located in a city center.",
"Hospital Y has newer buildings.",
"Doctors at Hospital X earn higher salaries.",
"Hospital X is larger than Hospital Y.",
"Hospital X treats most of the region's critically ill patients, while Hospital Y treats mainly routine cases."
],
"ans": [
4
],
"ansText": "E. Hospital X treats most of the region's critically ill patients, while Hospital Y treats mainly routine cases.",
"topic": "Critical Reasoning",
"sub": "Short argument"
},
{
"id": "V098",
"sec": "verbal",
"kind": "rc",
"diff": 3,
"q": "In the argument above, the two portions in <b>boldface</b> play which of the following roles?",
"solve": "Employment not falling seems to refute the economists. Strong growth could have hidden a negative effect, so it weakens that evidence.",
"expl": "For boldface questions, label each part (claim, evidence, counter-evidence) before reading the choices.",
"bn": "মোটা অক্ষরের দুই অংশের ভূমিকা: প্রথমটি অর্থনীতিবিদদের দাবির বিরুদ্ধে প্রমাণ মনে হয়; দ্বিতীয়টি সেই প্রমাণের জোর কমায়।",
"group": "A8",
"opts": [
"The first is evidence that appears to count against the economists' claim; the second is a consideration that weakens the force of that evidence.",
"The first is the conclusion; the second supports it.",
"Both are evidence for the economists' claim.",
"The first supports the economists' claim; the second contradicts it.",
"The first is an assumption; the second is the conclusion."
],
"ans": [
0
],
"ansText": "A. The first is evidence that appears to count against the economists' claim; the second is a consideration that weakens the force of that evidence.",
"topic": "Critical Reasoning",
"sub": "Short argument"
},
{
"id": "V099",
"sec": "verbal",
"kind": "rc",
"diff": 2,
"q": "Which of the following, if true, most strongly supports the prediction that the plan will reduce heating costs?",
"solve": "The plan only saves money if heating can be cut on the closed day. B confirms this.",
"expl": "A plan works only if its key mechanism works. Find the choice that confirms the mechanism.",
"bn": "পরিকল্পনাটি খরচ কমাবে, এটি সবচেয়ে বেশি সমর্থন করে: বেশিরভাগ খরচ কর্মঘণ্টায় হয় এবং অফিস বন্ধ থাকলে হিটার বন্ধ রাখা যায়।",
"group": "A9",
"opts": [
"Most of the company's heating costs come from heating the offices during working hours, and the heating can be turned off when the offices are closed.",
"Employees prefer a four-day work week.",
"Heating costs have risen in recent years.",
"The company's offices are in a cold climate.",
"Some employees will work from home on Fridays."
],
"ans": [
0
],
"ansText": "A. Most of the company's heating costs come from heating the offices during working hours, and the heating can be turned off when the offices are closed.",
"topic": "Critical Reasoning",
"sub": "Short argument"
},
{
"id": "V100",
"sec": "verbal",
"kind": "rc",
"diff": 1,
"q": "Which of the following best describes the flaw in the argument?",
"solve": "People at a gym are more likely to value exercise than average people. The sample is biased.",
"expl": "Check every survey argument: WHO was asked? Is that group like the whole population?",
"bn": "যুক্তির ত্রুটি: নমুনাটি (জিমে আসা মানুষ) শহরের সব মানুষের প্রতিনিধিত্ব করে না।",
"group": "A10",
"opts": [
"It assumes that exercise is good for health.",
"It confuses a cause with an effect.",
"It relies on the opinion of an expert.",
"It uses a sample that is unlikely to represent the city's population.",
"It uses the word 'important' in two different senses."
],
"ans": [
3
],
"ansText": "D. It uses a sample that is unlikely to represent the city's population.",
"topic": "Critical Reasoning",
"sub": "Short argument"
}
],
"groups": {
"D1": {
"id": "D1",
"html": "<p><b>Questions 48 to 50 are based on the following table.</b></p>\n<table class=\"data\"><caption>Annual revenue of Company Z (millions of dollars)</caption>\n<tr><th>Year</th><th>2021</th><th>2022</th><th>2023</th><th>2024</th><th>2025</th></tr>\n<tr><td>Revenue</td><td>40</td><td>50</td><td>45</td><td>60</td><td>72</td></tr></table>"
},
"D2": {
"id": "D2",
"html": "<p><b>Questions 97 to 100 are based on the following table.</b></p>\n<table class=\"data\"><caption>Students at College W, by field of study and gender</caption>\n<tr><th>Field</th><th>Women</th><th>Men</th></tr>\n<tr><td>Science</td><td>60</td><td>90</td></tr>\n<tr><td>Arts</td><td>80</td><td>40</td></tr>\n<tr><td>Business</td><td>50</td><td>80</td></tr>\n<tr><td><b>Total</b></td><td><b>190</b></td><td><b>210</b></td></tr></table>\n<p class=\"small\">Each of the 400 students studies exactly one field.</p>"
},
"P1": {
"id": "P1",
"paras": [
[
"In 1963, the ecologist Robert Paine began a simple experiment on the rocky shore of Makah Bay in Washington State.",
"On one stretch of shoreline he repeatedly removed every individual of a single predator, the sea star <i>Pisaster ochraceus</i>, and tossed it back into the ocean; a nearby stretch was left untouched as a control.",
"Conventional wisdom at the time held that a community's stability depended mainly on the producers at its base, so removing one predator was expected to change little.",
"Instead, the experimental plot was transformed.",
"Freed from predation, the mussel <i>Mytilus californianus</i> spread across the rock, crowding out barnacles, limpets, and algae, and within a few years the number of species in the plot had dropped by roughly half."
],
[
"Paine later coined the term \"keystone species\" for a species whose effect on its community is far larger than its abundance would suggest.",
"The idea proved influential, but it has also been stretched.",
"Conservation campaigns now apply the label to almost any charismatic animal, which risks emptying it of meaning.",
"A keystone, in Paine's sense, is defined not by how much people value it but by what happens when it is gone, and that can be established only by careful experiment or observation, not by assumption."
]
],
"bn": "সারসংক্ষেপ: 1963 সালে বাস্তুবিজ্ঞানী রবার্ট পেইন সমুদ্রতীর থেকে একটি শিকারি তারামাছ (Pisaster) সরিয়ে দেন। আশা ছিল তেমন পরিবর্তন হবে না, কিন্তু ঝিনুক (mussel) সব জায়গা দখল করে এবং প্রজাতির সংখ্যা প্রায় অর্ধেক হয়ে যায়। এ থেকে 'keystone species' (মূল ভিত্তি প্রজাতি) ধারণা আসে। লেখক সতর্ক করেন: এখন যে কোনো আকর্ষণীয় প্রাণীকে এই নাম দেওয়া হচ্ছে, অথচ এটি প্রমাণ করতে হয় পরীক্ষা দিয়ে।",
"short": false
},
"P2": {
"id": "P2",
"paras": [
[
"Popular accounts of Impressionism often tell a story of brave outsiders scorned by a hostile establishment.",
"The story has a basis in fact.",
"When the painters Monet, Edgar Degas, Camille Pissarro, and others mounted an independent exhibition in Paris in 1874, the critic Louis Leroy mocked Monet's <i>Impression, Sunrise</i>, and his sarcastic use of the word \"impressionists\" gave the movement its name.",
"Yet the familiar narrative leaves out a good deal.",
"Several critics wrote thoughtful, even admiring, reviews of the same exhibition, and some of the painters, Degas among them, came from comfortable families and did not depend on sales to survive.",
"By the 1880s, the dealer Paul Durand-Ruel was selling Impressionist works to collectors in the United States with considerable success."
],
[
"None of this means the painters faced no resistance; many struggled for years.",
"But the myth of universal rejection serves later audiences more than it describes the past.",
"It flatters viewers, who can imagine that they, unlike the philistines of 1874, would have recognized genius at once, and it obscures the role that dealers, patrons, and sympathetic critics played in building the reputations we now take for granted."
]
],
"bn": "সারসংক্ষেপ: জনপ্রিয় গল্প বলে ইম্প্রেশনিস্ট শিল্পীরা সবার কাছে প্রত্যাখ্যাত হয়েছিলেন। এর কিছু সত্যতা আছে (1874 সালে সমালোচক লেরয় ব্যঙ্গ করেছিলেন), কিন্তু কিছু সমালোচক প্রশংসাও করেছিলেন, কয়েকজন শিল্পী ধনী পরিবারের ছিলেন এবং 1880-এর দশকে ডুরঁ-রুয়েল আমেরিকায় তাদের ছবি সফলভাবে বিক্রি করতেন। লেখকের মতে 'সবাই প্রত্যাখ্যান করেছিল' এই মিথ আজকের দর্শকদের আত্মতুষ্টি দেয় এবং ডিলার ও পৃষ্ঠপোষকদের ভূমিকা আড়াল করে।",
"short": false
},
"P3": {
"id": "P3",
"paras": [
[
"In a well-known 1974 study, Amos Tversky and Daniel Kahneman spun a wheel of fortune that was rigged to stop at either 10 or 65, then asked participants whether the percentage of African nations in the United Nations was higher or lower than that number, and finally asked for their own estimate.",
"Participants who saw 10 gave a median estimate of 25 percent; those who saw 65 gave a median estimate of 45 percent.",
"The number on the wheel carried no information, yet it pulled judgments toward itself, an effect the authors called anchoring."
],
[
"One might suspect that anchoring afflicts only people guessing about unfamiliar matters.",
"Later research suggests otherwise.",
"In one study, experienced real estate agents who toured the same house but were given different listing prices produced appraisals that moved in the direction of the listed price, even though most agents denied that the price had influenced them.",
"Expertise, it seems, may change what people know without changing how they reach a judgment."
]
],
"bn": "সারসংক্ষেপ: 1974 সালে টভারস্কি ও কানেম্যান দেখান, একটি এলোমেলো সংখ্যা (10 বা 65) মানুষের অনুমানকে সেই সংখ্যার দিকে টেনে নেয়। একে বলে anchoring (নোঙর প্রভাব)। পরে দেখা গেছে অভিজ্ঞ রিয়েল এস্টেট এজেন্টরাও তালিকাভুক্ত দামের দ্বারা প্রভাবিত হন, যদিও তারা তা অস্বীকার করেন। অর্থাৎ দক্ষতা জ্ঞান বাড়ায়, কিন্তু বিচার করার পদ্ধতি নাও বদলাতে পারে।",
"short": false
},
"P4": {
"id": "P4",
"paras": [
[
"Type Ia supernovae became central to cosmology because they are nearly, though not exactly, uniform in peak brightness.",
"In the 1990s astronomers showed that the differences could be largely corrected: supernovae that fade more slowly after peak are intrinsically brighter.",
"Once this correction is applied, a supernova's apparent brightness indicates its distance.",
"In 1998 two independent teams used this method and found that distant supernovae were fainter than expected in a universe whose expansion was slowing.",
"The most direct interpretation was that the expansion is accelerating."
],
[
"The method rests on an assumption that is easy to state and hard to test: that corrected supernovae at great distances behave like corrected supernovae nearby.",
"Distant supernovae are seen as they were billions of years ago, when their host galaxies were younger and their stellar populations differed.",
"If the stars that explode were systematically different in the past, a residual bias could survive the standard correction.",
"For this reason, many researchers now compare supernova brightness with properties of the host galaxy, such as its stellar mass or the age of its stars, and add further corrections when a trend appears.",
"Whether such trends are large enough to alter the cosmological conclusions remains under active debate."
]
],
"bn": "সারসংক্ষেপ: Type Ia সুপারনোভার সর্বোচ্চ উজ্জ্বলতা প্রায় একই রকম, এবং যেগুলো ধীরে নিভে যায় সেগুলো আসলে বেশি উজ্জ্বল; এই সংশোধনের পর এদের দূরত্ব মাপা যায়। 1998 সালে দুটি দল দেখে দূরের সুপারনোভা প্রত্যাশার চেয়ে ম্লান, অর্থাৎ মহাবিশ্বের প্রসারণ ত্বরান্বিত হচ্ছে। কিন্তু পদ্ধতিটি ধরে নেয় দূরের ও কাছের সুপারনোভা একই রকম আচরণ করে। দূরের সুপারনোভা অতীতের, তখন হোস্ট গ্যালাক্সি তরুণ ছিল; তাই গবেষকরা হোস্ট গ্যালাক্সির ভর বা বয়সের সাথে উজ্জ্বলতা মিলিয়ে দেখেন। এই প্রভাব কতটা বড় তা নিয়ে বিতর্ক চলছে।",
"short": false
},
"P5": {
"id": "P5",
"paras": [
[
"Each autumn, monarch butterflies from eastern North America fly as far as 4,000 kilometers to a few mountain forests in central Mexico.",
"What makes the journey remarkable is that no individual butterfly has made it before: the butterflies that fly south are several generations removed from those that left Mexico the previous spring.",
"The route, therefore, cannot be learned; it must somehow be inherited."
],
[
"Part of the answer appears to be a sun compass.",
"Because the sun moves across the sky during the day, a compass based on it would be useless without a clock, and monarchs have one: butterflies whose daily rhythm is shifted by keeping them under artificial light fly in the wrong direction when released.",
"Surprisingly, a key part of this clock is located not in the brain but in the antennae.",
"Yet a sun compass tells a butterfly only which way to go, not where to stop, and how monarchs recognize their small wintering sites remains largely unknown."
]
],
"bn": "সারসংক্ষেপ: প্রতি শরতে মোনার্ক প্রজাপতি 4,000 কিমি পর্যন্ত উড়ে মেক্সিকোর বনে যায়, অথচ কোনো প্রজাপতি আগে এই পথে যায়নি; তাই পথটি শেখা নয়, উত্তরাধিকারসূত্রে পাওয়া। এর একটি ব্যাখ্যা সূর্য-কম্পাস, যার জন্য একটি ঘড়ি দরকার; কৃত্রিম আলোতে দৈনিক ছন্দ বদলালে প্রজাপতি ভুল দিকে ওড়ে। এই ঘড়ির একটি মূল অংশ শুঁড়ে (antennae)। তবে কোথায় থামতে হবে তা তারা কীভাবে চেনে, এখনো অজানা।",
"short": false
},
"P6": {
"id": "P6",
"paras": [
[
"Historians have long credited the printing press with enabling the Protestant Reformation.",
"When Martin Luther published his criticisms of the Church in 1517, printers in many German cities quickly reproduced his pamphlets, and within a few years his writings were among the most widely printed texts in Europe.",
"Earlier reformers, it is often said, failed because their ideas could be copied only by hand and were easily suppressed."
],
[
"This account is not wrong, but it can make technology seem to act on its own.",
"Printers were businessmen; they printed Luther because his pamphlets sold.",
"Many buyers could not read and heard the texts read aloud in taverns and marketplaces, so oral culture remained central to the movement's spread.",
"Moreover, the same presses served Luther's opponents, who printed replies of their own.",
"The press, in short, amplified a conflict that had social and political roots; it did not by itself decide the outcome."
]
],
"bn": "সারসংক্ষেপ: ইতিহাসবিদরা বলেন ছাপাখানা প্রোটেস্ট্যান্ট সংস্কার আন্দোলন সম্ভব করেছে, কারণ লুথারের লেখা দ্রুত ছাপা হয়ে ছড়িয়েছিল। লেখক বলেন এটি ভুল নয়, তবে প্রযুক্তিকে একক কারণ মনে হয়। মুদ্রকরা ব্যবসায়ী ছিলেন, অনেক ক্রেতা পড়তে পারতেন না এবং মুখে শুনে জানতেন, আর লুথারের বিরোধীরাও ছাপাখানা ব্যবহার করেছিল। তাই ছাপাখানা একটি সামাজিক-রাজনৈতিক দ্বন্দ্বকে জোরালো করেছিল, একা ফলাফল ঠিক করেনি।",
"short": false
},
"P7": {
"id": "P7",
"paras": [
[
"Translators often describe their work as a choice between fidelity and readability: a translation can follow the original closely and sound awkward, or read smoothly and drift from the source.",
"Whoever frames the problem this way, however, assumes that the meaning of a text is fixed and that only its surface changes in translation.",
"If, instead, meaning depends partly on the sound and rhythm of the words, then a smooth translation that loses the rhythm is not more readable but less faithful, and the supposed choice turns out to be a false one."
]
],
"bn": "সারসংক্ষেপ: অনুবাদকরা প্রায়ই বলেন তাদের বেছে নিতে হয় বিশ্বস্ততা (মূলের কাছাকাছি) আর পাঠযোগ্যতার (মসৃণ ভাষা) মধ্যে। লেখক বলেন এই ধারণা ধরে নেয় অর্থ স্থির, শুধু বাইরের রূপ বদলায়। কিন্তু অর্থ যদি শব্দের ধ্বনি ও ছন্দের উপরও নির্ভর করে, তবে ছন্দ হারানো অনুবাদ কম বিশ্বস্ত, তাই এই 'বাছাই' আসলে মিথ্যা দ্বৈততা।",
"short": false
},
"P8": {
"id": "P8",
"paras": [
[
"In 1912 the German meteorologist Alfred Wegener proposed that the continents had once been joined and had since drifted apart.",
"He pointed to the matching coastlines of South America and Africa, to similar fossils on continents now separated by oceans, and to rock formations that seemed to continue from one continent to another.",
"Most geologists rejected the idea.",
"Their objection was not mainly to Wegener's evidence but to the absence of a mechanism: no one could explain what force could push continents through the solid ocean floor."
],
[
"The question was reopened in the 1950s and 1960s by evidence from the seafloor itself.",
"Surveys revealed that rocks on either side of mid-ocean ridges carry stripes of alternating magnetic orientation, arranged symmetrically about the ridge.",
"In 1963 Frederick Vine and Drummond Matthews (and, independently, Lawrence Morley) explained the stripes as a record of new crust forming at the ridges and spreading outward while Earth's magnetic field periodically reversed.",
"The ocean floor was not a barrier the continents plowed through; it was itself moving.",
"Within a decade, the theory of plate tectonics had become the framework of the earth sciences."
],
[
"The episode is sometimes told as the story of a visionary ignored by narrow-minded colleagues.",
"A fairer reading is that the skeptics were asking a reasonable question, and that the theory won acceptance once that question received an answer."
]
],
"bn": "সারসংক্ষেপ: 1912 সালে ভেগেনার বলেন মহাদেশগুলো একসময় যুক্ত ছিল এবং পরে সরে গেছে। ভূতত্ত্ববিদরা মূলত প্রমাণ নয়, কৌশল (mechanism) না থাকার কারণে আপত্তি করেন। 1960-এর দশকে সমুদ্রতলের চৌম্বক ডোরা দেখায় নতুন ভূত্বক মধ্য-সামুদ্রিক শৈলশিরায় তৈরি হয়ে ছড়িয়ে পড়ে, অর্থাৎ সমুদ্রতলই সরছে। এক দশকের মধ্যে প্লেট টেকটোনিক্স গৃহীত হয়। লেখকের মতে সংশয়ীরা সংকীর্ণমনা ছিলেন না, তারা যুক্তিসঙ্গত প্রশ্ন করেছিলেন।",
"short": false
},
"P9": {
"id": "P9",
"paras": [
[
"In 1865 the English economist William Stanley Jevons observed that improvements in the efficiency of steam engines had not reduced Britain's consumption of coal; they had increased it.",
"Cheaper power made steam engines profitable in many new industries, and total demand rose faster than efficiency improved.",
"Economists now call the general phenomenon the rebound effect: when efficiency lowers the cost of using a resource, people use more of it, offsetting some of the expected savings."
],
[
"How large the rebound is remains disputed.",
"For household appliances, most studies find that it consumes only a small part of the savings; a more efficient refrigerator is not opened more often.",
"For energy-intensive industries in fast-growing economies, some economists argue that the rebound can exceed 100 percent, as Jevons claimed for coal.",
"Policies that rely on efficiency alone may therefore work well in some sectors and poorly in others."
]
],
"bn": "সারসংক্ষেপ: 1865 সালে জেভন্স দেখেন বাষ্পীয় ইঞ্জিন দক্ষ হওয়ায় কয়লার ব্যবহার কমেনি, বরং বেড়েছে, কারণ সস্তা শক্তি নতুন শিল্পে ইঞ্জিন লাভজনক করেছিল। একে বলে rebound effect: দক্ষতা খরচ কমালে মানুষ বেশি ব্যবহার করে। এর মাত্রা নিয়ে বিতর্ক আছে: গৃহস্থালি যন্ত্রে প্রভাব ছোট, কিন্তু দ্রুত বর্ধনশীল অর্থনীতির শক্তি-নির্ভর শিল্পে তা 100% ছাড়াতে পারে। তাই শুধু দক্ষতা-নির্ভর নীতি সব খাতে সমান কাজ করে না।",
"short": false
},
"P10": {
"id": "P10",
"paras": [
[
"An unreliable narrator is usually defined as one whose account the reader has reason to doubt.",
"The definition sounds simple, but it hides a difficulty: doubt requires a standard.",
"Readers judge a narrator unreliable by comparing the narration with what they believe about the world, about human motives, and about how stories normally work.",
"Two readers with different beliefs may therefore disagree about whether the same narrator can be trusted.",
"Some critics conclude that unreliability lies in the reader rather than in the text.",
"This goes too far.",
"Authors can and do plant clues, such as contradictions between a narrator's claims and the events the narrator describes, that almost any attentive reader will notice."
]
],
"bn": "সারসংক্ষেপ: 'অবিশ্বস্ত কথক' মানে এমন কথক যার বর্ণনায় পাঠকের সন্দেহের কারণ আছে। কিন্তু সন্দেহ করতে একটি মানদণ্ড লাগে, আর পাঠকরা নিজেদের বিশ্বাস দিয়ে বিচার করেন; তাই ভিন্ন পাঠক ভিন্ন সিদ্ধান্তে আসতে পারেন। কিছু সমালোচক বলেন অবিশ্বস্ততা পাঠকের মধ্যে, লেখায় নয়। লেখক বলেন এটি বাড়াবাড়ি, কারণ লেখকরা ইচ্ছাকৃত সূত্র রাখেন (যেমন কথকের দাবি ও ঘটনার অমিল) যা প্রায় সব মনোযোগী পাঠক ধরতে পারেন।",
"short": false
},
"A1": {
"id": "A1",
"paras": [
[
"City X installed brighter streetlights in its downtown district last year. Since then, reported nighttime burglaries downtown have fallen by 30 percent. The city council concludes that brighter lighting deters burglary and plans to install the new lights throughout the city."
]
],
"bn": "শহর X গত বছর ডাউনটাউনে উজ্জ্বল বাতি লাগিয়েছে; এরপর রাতের চুরি 30% কমেছে। কাউন্সিল সিদ্ধান্ত নিয়েছে উজ্জ্বল বাতি চুরি ঠেকায়, তাই সারা শহরে লাগাবে।",
"short": true
},
"A2": {
"id": "A2",
"paras": [
[
"A university reports that its new tutoring program raised students' grades: students who used the program earned higher grades last semester than students who did not."
]
],
"bn": "একটি বিশ্ববিদ্যালয় বলছে তাদের নতুন টিউটরিং প্রোগ্রাম গ্রেড বাড়িয়েছে, কারণ যারা প্রোগ্রাম ব্যবহার করেছে তাদের গ্রেড বেশি।",
"short": true
},
"A3": {
"id": "A3",
"paras": [
[
"Although the number of new cars sold in Country Y rose sharply last year, total gasoline consumption in Country Y fell."
]
],
"bn": "দেশ Y এ গত বছর নতুন গাড়ি বিক্রি অনেক বেড়েছে, তবুও মোট পেট্রোল ব্যবহার কমেছে।",
"short": true
},
"A4": {
"id": "A4",
"paras": [
[
"Professor: Students who take notes by hand remember more of a lecture than students who type their notes. Therefore, banning laptops in my lecture hall will improve how much my students remember."
]
],
"bn": "অধ্যাপক: হাতে নোট নেওয়া ছাত্ররা টাইপ করা ছাত্রদের চেয়ে বেশি মনে রাখে। তাই আমার ক্লাসে ল্যাপটপ নিষিদ্ধ করলে ছাত্রদের মনে রাখা বাড়বে।",
"short": true
},
"A5": {
"id": "A5",
"paras": [
[
"A study found that people who drink green tea every day have lower rates of heart disease than people who do not. The researchers concluded that green tea protects against heart disease."
]
],
"bn": "একটি গবেষণায় দেখা গেছে যারা প্রতিদিন গ্রিন টি পান করে তাদের হৃদরোগ কম। গবেষকরা সিদ্ধান্ত নিলেন গ্রিন টি হৃদরোগ থেকে রক্ষা করে।",
"short": true
},
"A6": {
"id": "A6",
"paras": [
[
"Every member of the chess club also belongs to the math club. Some members of the math club belong to the drama club. No member of the drama club is on the debate team."
]
],
"bn": "দাবা ক্লাবের সব সদস্য গণিত ক্লাবেরও সদস্য। গণিত ক্লাবের কিছু সদস্য নাট্য ক্লাবে আছে। নাট্য ক্লাবের কেউ বিতর্ক দলে নেই।",
"short": true
},
"A7": {
"id": "A7",
"paras": [
[
"Hospital X has a higher death rate among its patients than Hospital Y, yet most medical experts rate Hospital X as the better hospital."
]
],
"bn": "হাসপাতাল X এ রোগীর মৃত্যুহার হাসপাতাল Y এর চেয়ে বেশি, তবুও বেশিরভাগ বিশেষজ্ঞ X কে ভালো হাসপাতাল মনে করেন।",
"short": true
},
"A8": {
"id": "A8",
"paras": [
[
"Some economists argue that raising the minimum wage reduces employment. <b>In several regions that raised the minimum wage, employment did not fall.</b> However, this does not settle the matter, since <b>those regions were experiencing strong economic growth at the time.</b>"
]
],
"bn": "কিছু অর্থনীতিবিদ বলেন ন্যূনতম মজুরি বাড়ালে কর্মসংস্থান কমে। প্রথম মোটা অংশ: যেসব অঞ্চলে মজুরি বাড়ানো হয়েছে সেখানে কর্মসংস্থান কমেনি। দ্বিতীয় মোটা অংশ: ওই অঞ্চলগুলোতে তখন শক্তিশালী অর্থনৈতিক প্রবৃদ্ধি চলছিল।",
"short": true
},
"A9": {
"id": "A9",
"paras": [
[
"Company Z plans to cut its office heating costs by switching to a four-day work week and closing its offices on Fridays."
]
],
"bn": "কোম্পানি Z চার দিনের কর্মসপ্তাহ চালু করে শুক্রবার অফিস বন্ধ রেখে গরম রাখার খরচ কমাতে চায়।",
"short": true
},
"A10": {
"id": "A10",
"paras": [
[
"Ninety percent of the people surveyed at a city gym said that exercise is very important to them. Therefore, most people in the city consider exercise very important."
]
],
"bn": "শহরের একটি জিমে জরিপ করা মানুষের 90% বলেছে ব্যায়াম তাদের কাছে খুব গুরুত্বপূর্ণ। তাই শহরের বেশিরভাগ মানুষ ব্যায়ামকে খুব গুরুত্বপূর্ণ মনে করে।",
"short": true
}
},
"built": "2026-11-23"
};
