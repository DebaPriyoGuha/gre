# Verbal Reasoning: 100 original GRE-style questions
# TC 30, SE 25, RC 45 (10 passages + 10 short argument questions)

VERBAL = []
PASSAGES = {}

def tc(q, blanks, ans, diff, solve, expl, bn):
    VERBAL.append(dict(kind="tc", q=q, blanks=blanks, ans=ans, diff=diff,
                       solve=solve, expl=expl, bn=bn))

def se(q, opts, ans, diff, solve, expl, bn):
    VERBAL.append(dict(kind="se", q=q, opts=opts, ans=ans, diff=diff,
                       solve=solve, expl=expl, bn=bn))

def passage(pid, paras, bn):
    PASSAGES[pid] = dict(id=pid, paras=paras, bn=bn)

def rc(pid, q, opts, ans, diff, solve, expl, bn, multi=False):
    VERBAL.append(dict(kind="rcma" if multi else "rc", group=pid, q=q, opts=opts,
                       ans=ans, diff=diff, solve=solve, expl=expl, bn=bn))

def sel(pid, q, ans, diff, solve, expl, bn):
    # ans = global sentence index in the passage (0-based, counted across paragraphs)
    VERBAL.append(dict(kind="sel", group=pid, q=q, ans=[ans], diff=diff,
                       solve=solve, expl=expl, bn=bn))

# =====================================================================
# TEXT COMPLETION (30)
# =====================================================================
# --- one blank ---
tc("Although the senator was known for her _____ speeches, her final address was strikingly brief.",
   [["laconic", "prolix", "candid", "trenchant", "eloquent"]], [1], 1,
   "Clue: 'Although ... strikingly brief'. The blank must be the opposite of brief: long and wordy. <b>prolix</b> = using too many words.",
   "'Laconic' means brief, the opposite of what we need. Words like 'although', 'but', 'yet' signal a contrast.",
   "যদিও সিনেটর তার _____ বক্তৃতার জন্য পরিচিত ছিলেন, তার শেষ ভাষণটি ছিল আশ্চর্যরকম সংক্ষিপ্ত। prolix = অতি দীর্ঘ, বাগাড়ম্বরপূর্ণ; laconic = স্বল্পভাষী; trenchant = তীক্ষ্ণ; candid = খোলামেলা।")
tc("The scientist's reputation for _____ meant that colleagues rarely questioned her data, even when the results seemed improbable.",
   [["temerity", "levity", "probity", "diffidence", "avarice"]], [2], 2,
   "People trust her data, so she must be known for honesty. <b>probity</b> = strong moral honesty.",
   "'Temerity' (rash boldness) and 'levity' (lack of seriousness) would make people doubt her, not trust her.",
   "বিজ্ঞানীর _____ এর সুনামের কারণে সহকর্মীরা তার তথ্য নিয়ে খুব কমই প্রশ্ন তুলত। probity = সততা, ন্যায়নিষ্ঠা; temerity = দুঃসাহস; levity = চপলতা; diffidence = আত্মবিশ্বাসের অভাব; avarice = লোভ।")
tc("Far from being _____, the novel's ending had been foreshadowed so heavily that most readers guessed it by the second chapter.",
   [["hackneyed", "poignant", "gratuitous", "unforeseen", "contrived"]], [3], 1,
   "'Far from being X' means it was the opposite of X. The ending was easy to guess, so it was far from <b>unforeseen</b> (unexpected).",
   "'Hackneyed' (overused) agrees with 'easy to guess', so it cannot follow 'far from'.",
   "অপ্রত্যাশিত হওয়া তো দূরের কথা, উপন্যাসের সমাপ্তি এত বেশি আগে থেকে ইঙ্গিত দেওয়া ছিল যে বেশিরভাগ পাঠক দ্বিতীয় অধ্যায়েই অনুমান করে ফেলেছিল। unforeseen = অপ্রত্যাশিত; hackneyed = বহুল ব্যবহৃত, গতানুগতিক; foreshadow = আগাম ইঙ্গিত দেওয়া।")
tc("Critics dismissed the policy as merely _____: a gesture meant to calm public anger rather than to solve the underlying problem.",
   [["draconian", "palliative", "comprehensive", "punitive", "innovative"]], [1], 2,
   "The colon explains the blank: something that calms the symptom but does not fix the cause. <b>palliative</b> = reducing pain or anger without curing.",
   "Text after a colon usually DEFINES the blank. Match the definition.",
   "সমালোচকরা নীতিটিকে নিছক _____ বলে উড়িয়ে দিলেন: জনগণের রাগ কমানোর একটি প্রচেষ্টা, মূল সমস্যার সমাধান নয়। palliative = উপশমকারী (রোগ সারায় না, কষ্ট কমায়); draconian = অতি কঠোর; punitive = শাস্তিমূলক।")
tc("His _____ manner at the meeting surprised everyone, since he was usually the most talkative person in the room.",
   [["garrulous", "affable", "bombastic", "reticent", "ebullient"]], [3], 1,
   "Everyone was surprised because he is usually talkative, so this time he was quiet. <b>reticent</b> = not revealing thoughts, quiet.",
   "'Garrulous' means talkative, the usual behavior, not the surprising one.",
   "সভায় তার _____ আচরণ সবাইকে অবাক করেছিল, কারণ সাধারণত তিনিই সবচেয়ে বেশি কথা বলতেন। reticent = চাপা স্বভাবের, কম কথা বলা; garrulous = বাচাল; ebullient = উচ্ছ্বসিত; affable = বন্ধুসুলভ।")
tc("The CEO's decision to cut research funding seemed _____ to many investors: saving money now would leave the company with nothing new to sell in five years.",
   [["prescient", "magnanimous", "judicious", "shortsighted", "audacious"]], [3], 1,
   "The colon describes a decision that helps now but hurts later. That is <b>shortsighted</b>.",
   "'Prescient' (seeing the future well) and 'judicious' (wise) are the opposite of the meaning.",
   "গবেষণার বাজেট কমানোর সিদ্ধান্ত বিনিয়োগকারীদের কাছে _____ মনে হলো: এখন টাকা বাঁচালে পাঁচ বছর পর বিক্রির মতো নতুন কিছু থাকবে না। shortsighted = অদূরদর্শী; prescient = দূরদর্শী; judicious = বিবেচনাপূর্ণ; magnanimous = উদার।")
tc("Although her early experiments were _____, they laid the groundwork for every later discovery in the field.",
   [["sophisticated", "rudimentary", "celebrated", "fraudulent", "exhaustive"]], [1], 2,
   "'Although' sets a contrast with 'laid the groundwork for every later discovery'. So the experiments were simple and basic: <b>rudimentary</b>.",
   "'Fraudulent' experiments would not lay real groundwork. Choose the word that contrasts with importance, not one that destroys the logic.",
   "যদিও তার প্রথম দিকের পরীক্ষাগুলো _____ ছিল, সেগুলোই পরবর্তী সব আবিষ্কারের ভিত্তি তৈরি করেছিল। rudimentary = প্রাথমিক, মৌলিক স্তরের; exhaustive = পূর্ণাঙ্গ; fraudulent = প্রতারণাপূর্ণ।")
tc("The diplomat was famous for her _____: she could deliver bad news so gently that the listener almost thanked her.",
   [["bluntness", "avarice", "tact", "indolence", "pedantry"]], [2], 1,
   "Giving bad news gently is a skill called <b>tact</b> (sensitivity in dealing with people).",
   "'Bluntness' is the direct opposite.",
   "কূটনীতিক তার _____ এর জন্য বিখ্যাত ছিলেন: তিনি খারাপ খবর এত কোমলভাবে দিতেন যে শ্রোতা প্রায় ধন্যবাদ দিত। tact = কৌশলী সৌজন্য, বিচক্ষণ ব্যবহার; bluntness = রূঢ় স্পষ্টতা; pedantry = পাণ্ডিত্য দেখানো; indolence = অলসতা।")
tc("Because the original data had been lost, the researchers' conclusions could be neither confirmed nor _____.",
   [["published", "refuted", "funded", "ignored", "understood"]], [1], 2,
   "'Neither confirmed nor ___' needs the opposite of confirmed: <b>refuted</b> (proved wrong). Without data, you can do neither.",
   "'Neither X nor Y' with a pair often uses opposites.",
   "মূল তথ্য হারিয়ে যাওয়ায় গবেষকদের সিদ্ধান্ত নিশ্চিত করা বা _____ কোনোটাই সম্ভব ছিল না। refute = ভুল প্রমাণ করা, খণ্ডন করা।")
tc("What began as a _____ disagreement over a single footnote grew into a feud that divided the department for a decade.",
   [["protracted", "acrimonious", "trivial", "vitriolic", "notorious"]], [2], 2,
   "'Began as ... grew into a feud' shows change from small to big. So the start was <b>trivial</b> (unimportant).",
   "'Acrimonious' and 'vitriolic' (bitter) describe the later feud, not the small beginning.",
   "একটি পাদটীকা নিয়ে যে _____ মতবিরোধ শুরু হয়েছিল, তা এক দশক ধরে বিভাগকে বিভক্ত করা শত্রুতায় পরিণত হলো। trivial = তুচ্ছ; acrimonious = তিক্ত; vitriolic = বিদ্বেষপূর্ণ; protracted = দীর্ঘস্থায়ী।")
# --- two blanks ---
tc("The early reviews of the film were (i)_____, but as audiences discovered its subtle humor, critical opinion became far more (ii)_____.",
   [["rapturous", "lukewarm", "effusive"], ["hostile", "indifferent", "favorable"]], [1, 2], 1,
   "Audiences 'discovered its humor', so opinion improved: (ii) <b>favorable</b>. 'But' and 'far more' show the start was weak: (i) <b>lukewarm</b>.",
   "Start with the blank that has the clearest clue (here blank ii), then go back.",
   "ছবির প্রথম দিকের সমালোচনা ছিল (i)_____, কিন্তু দর্শক এর সূক্ষ্ম রসিকতা আবিষ্কার করার পর সমালোচকদের মত অনেক বেশি (ii)_____ হলো। lukewarm = নিরুত্তাপ; rapturous/effusive = উচ্ছ্বসিত; favorable = অনুকূল।")
tc("Because the evidence was largely (i)_____, the jury found it difficult to reach a verdict; no single fact (ii)_____ the defendant's guilt.",
   [["conclusive", "circumstantial", "fabricated"], ["established", "obscured", "mitigated"]], [1, 0], 2,
   "The jury had difficulty, so no fact <b>established</b> (proved) guilt. Evidence that only suggests but does not prove is <b>circumstantial</b>.",
   "'Conclusive' evidence would make the verdict easy, which contradicts 'difficult'.",
   "প্রমাণগুলো মূলত (i)_____ হওয়ায় জুরির পক্ষে রায় দেওয়া কঠিন ছিল; কোনো একক তথ্য অভিযুক্তের দোষ (ii)_____ করেনি। circumstantial = পারিপার্শ্বিক (সরাসরি নয়); conclusive = চূড়ান্ত; establish = প্রতিষ্ঠা করা, প্রমাণ করা।")
tc("The historian argues that the empire's collapse was not (i)_____ but gradual, the result of decades of (ii)_____ rather than a single catastrophe.",
   [["protracted", "inevitable", "precipitous"], ["conquest", "attrition", "renewal"]], [2, 1], 2,
   "'Not X but gradual' means X is the opposite of gradual: <b>precipitous</b> (sudden, steep). Decades of slow loss is <b>attrition</b>.",
   "'Protracted' means long, which agrees with 'gradual', so it cannot be the contrast.",
   "ইতিহাসবিদ বলেন সাম্রাজ্যের পতন (i)_____ ছিল না বরং ধীরে ধীরে, যা একক বিপর্যয় নয়, কয়েক দশকের (ii)_____ এর ফল। precipitous = আকস্মিক, খাড়া; attrition = ধীরে ধীরে ক্ষয়; protracted = দীর্ঘায়িত।")
tc("Though the author's prose is often (i)_____, filled with long and winding sentences, her arguments are surprisingly (ii)_____.",
   [["terse", "lucid", "turgid"], ["convoluted", "cogent", "spurious"]], [2, 1], 3,
   "'Long and winding sentences' defines (i): <b>turgid</b> (heavy, overblown). 'Though ... surprisingly' needs a positive contrast: <b>cogent</b> (clear and convincing).",
   "'Convoluted' agrees with the bad prose, so it is not a contrast.",
   "যদিও লেখিকার গদ্য প্রায়ই (i)_____, দীর্ঘ ও পেঁচানো বাক্যে ভরা, তার যুক্তিগুলো আশ্চর্যরকম (ii)_____। turgid = ভারী, আড়ম্বরপূর্ণ; cogent = জোরালো ও যুক্তিসঙ্গত; terse = সংক্ষিপ্ত; spurious = ভুয়া।")
tc("Many assumed the CEO's apology was (i)_____, a mere public relations move; but her subsequent decision to donate her bonus suggested genuine (ii)_____.",
   [["heartfelt", "perfunctory", "belated"], ["defiance", "ambition", "contrition"]], [1, 2], 2,
   "'A mere public relations move' defines (i): <b>perfunctory</b> (done only as a duty, without real feeling). 'But ... genuine' gives the contrast: real regret, <b>contrition</b>.",
   "'Belated' (late) does not match 'mere public relations move'.",
   "অনেকে ধরে নিয়েছিল সিইও-র ক্ষমাপ্রার্থনা (i)_____, নিছক জনসংযোগ কৌশল; কিন্তু বোনাস দান করার সিদ্ধান্ত প্রকৃত (ii)_____ নির্দেশ করে। perfunctory = দায়সারা; contrition = অনুশোচনা; defiance = অবাধ্যতা।")
tc("The novelist's latest book is (i)_____ her earlier work: where those books were sprawling and digressive, this one is (ii)_____ and tightly plotted.",
   [["an imitation of", "a continuation of", "a departure from"], ["meandering", "economical", "derivative"]], [2, 1], 2,
   "'Where those were sprawling, this one is ...' shows contrast, so the book is <b>a departure from</b> earlier work. 'Tightly plotted' pairs with <b>economical</b> (no waste).",
   "'Meandering' means wandering, the same as 'sprawling', so it gives no contrast.",
   "উপন্যাসিকের সর্বশেষ বই তার আগের কাজ থেকে (i)_____: আগের বইগুলো ছিল ছড়ানো ও প্রসঙ্গচ্যুত, এটি (ii)_____ ও আঁটসাঁট কাহিনির। departure from = ভিন্ন পথে যাওয়া; economical = মিতব্যয়ী, সংক্ষিপ্ত; digressive = মূল বিষয় থেকে সরে যাওয়া।")
tc("Initially (i)_____ about the new vaccine, the public became more accepting once early trials showed it to be both safe and (ii)_____.",
   [["sanguine", "wary", "ignorant"], ["costly", "controversial", "efficacious"]], [1, 2], 2,
   "'Became more accepting' means people were first cautious: <b>wary</b>. Trials showed it safe and working: <b>efficacious</b> (effective).",
   "'Sanguine' (optimistic) would not need to become 'more accepting'.",
   "শুরুতে নতুন টিকা নিয়ে (i)_____ জনগণ পরে এটি গ্রহণ করে, যখন প্রাথমিক পরীক্ষায় দেখা গেল এটি নিরাপদ ও (ii)_____। wary = সতর্ক, সন্দিহান; sanguine = আশাবাদী; efficacious = কার্যকর।")
tc("Though the critic claimed to be (i)_____, her reviews consistently favored writers from her own circle, a pattern that (ii)_____ her professed neutrality.",
   [["partisan", "impartial", "prolific"], ["confirmed", "bolstered", "belied"]], [1, 2], 3,
   "She 'claimed' neutrality: <b>impartial</b>. Her pattern of favoritism shows the claim is false: it <b>belied</b> (contradicted) her neutrality.",
   "'Belie' = show to be false. It is a high-frequency GRE word.",
   "সমালোচক নিজেকে (i)_____ দাবি করলেও তার রিভিউ সবসময় নিজের পরিচিত লেখকদের পক্ষে যেত, যা তার ঘোষিত নিরপেক্ষতাকে (ii)_____। impartial = নিরপেক্ষ; partisan = পক্ষপাতদুষ্ট; belie = মিথ্যা প্রতিপন্ন করা।")
tc("The mayor's critics accused her of (i)_____, arguing that she changed positions whenever public opinion shifted; her supporters saw the same behavior as admirable (ii)_____.",
   [["obstinacy", "vacillation", "corruption"], ["consistency", "rigidity", "flexibility"]], [1, 2], 2,
   "Changing positions often = <b>vacillation</b>. Supporters see the same thing positively: <b>flexibility</b>.",
   "Same behavior, two views: a negative word (i) and a positive word (ii) for one idea.",
   "মেয়রের সমালোচকরা তাকে (i)_____ এর দায়ে অভিযুক্ত করেছিল, কারণ জনমত বদলালেই তিনি অবস্থান বদলাতেন; সমর্থকরা একে প্রশংসনীয় (ii)_____ মনে করত। vacillation = দোদুল্যমানতা; obstinacy = একগুঁয়েমি; flexibility = নমনীয়তা।")
tc("Contrary to the popular image of the (i)_____ genius working alone, most major inventions emerged from (ii)_____ effort, with many people improving on one another's ideas.",
   [["gregarious", "solitary", "unappreciated"], ["individual", "sporadic", "collective"]], [1, 2], 1,
   "'Working alone' defines (i): <b>solitary</b>. 'Many people improving on one another's ideas' defines (ii): <b>collective</b>.",
   "'Gregarious' means sociable, the opposite of working alone.",
   "একা কাজ করা (i)_____ প্রতিভার জনপ্রিয় ধারণার বিপরীতে, বেশিরভাগ বড় আবিষ্কার এসেছে (ii)_____ প্রচেষ্টা থেকে। solitary = নিঃসঙ্গ; collective = সম্মিলিত; gregarious = মিশুক।")
# --- three blanks ---
tc("Scientific progress is rarely the (i)_____ march that textbooks describe. More often, it (ii)_____, with promising ideas abandoned and discarded ones (iii)_____ decades later.",
   [["linear", "halting", "chaotic"], ["advances steadily", "proceeds fitfully", "stagnates permanently"], ["refuted", "forgotten", "revived"]], [0, 1, 2], 2,
   "'Rarely the ___ march' + 'more often' contrast: textbooks show a straight, <b>linear</b> march; reality <b>proceeds fitfully</b> (stop and go). Discarded ideas are <b>revived</b>.",
   "'Stagnates permanently' cannot fit, because ideas are revived later, so things do move.",
   "বৈজ্ঞানিক অগ্রগতি খুব কমই পাঠ্যবইয়ের বর্ণিত (i)_____ যাত্রা। প্রায়ই এটি (ii)_____, ভালো ধারণা পরিত্যক্ত হয়, আর বাতিল ধারণা দশক পরে (iii)_____ হয়। linear = সরলরৈখিক; fitfully = থেমে থেমে; revive = পুনরুজ্জীবিত করা।")
tc("The committee's report, though (i)_____ in length, was (ii)_____ in substance: it offered few concrete recommendations and (iii)_____ every difficult question.",
   [["modest", "voluminous", "negligible"], ["rich", "rigorous", "thin"], ["confronted", "sidestepped", "resolved"]], [1, 2, 1], 2,
   "'Few concrete recommendations' means weak content: (ii) <b>thin</b>; avoiding hard questions: (iii) <b>sidestepped</b>. 'Though' contrasts length with content: (i) <b>voluminous</b> (very long).",
   "Fill the blank with the clearest clue first (ii), then the others follow.",
   "কমিটির প্রতিবেদন দৈর্ঘ্যে (i)_____ হলেও বিষয়বস্তুতে ছিল (ii)_____: এতে বাস্তব সুপারিশ কম ছিল এবং প্রতিটি কঠিন প্রশ্ন (iii)_____ করা হয়েছিল। voluminous = বিশাল; thin = সারহীন; sidestep = এড়িয়ে যাওয়া।")
tc("To her admirers, the poet's refusal to explain her work was a sign of (i)_____; to her detractors, it was mere (ii)_____, a way of hiding a lack of ideas behind a (iii)_____ of mystery.",
   [["cowardice", "integrity", "ignorance"], ["humility", "candor", "affectation"], ["dearth", "veneer", "revelation"]], [1, 2, 1], 3,
   "Admirers see a positive quality: <b>integrity</b>. Detractors see a fake pose: <b>affectation</b>. Hiding behind a thin surface: a <b>veneer</b> of mystery.",
   "A 'veneer' is a thin covering that hides what is beneath. 'Dearth' (lack) makes no sense with 'hiding behind'.",
   "অনুরাগীদের কাছে কবির নিজের লেখা ব্যাখ্যা না করা ছিল (i)_____ এর প্রমাণ; সমালোচকদের কাছে এটি নিছক (ii)_____, রহস্যের একটি (iii)_____ এর আড়ালে ধারণার অভাব লুকানো। integrity = সততা; affectation = ভান; veneer = বাইরের পাতলা আবরণ; detractor = নিন্দুক।")
tc("The new evidence did not so much (i)_____ the old theory as (ii)_____ it: the theory remained valid, but only within a much (iii)_____ range of conditions.",
   [["support", "overturn", "ignore"], ["confirm", "demolish", "qualify"], ["broader", "comparable", "narrower"]], [1, 2, 2], 3,
   "The theory 'remained valid, but only within a ... range'. So it was not destroyed (<b>overturn</b>) but limited (<b>qualify</b>) to a <b>narrower</b> range.",
   "'Not so much X as Y' means 'less X, more Y'. X and Y are usually related but different in degree.",
   "নতুন প্রমাণ পুরোনো তত্ত্বকে যতটা না (i)_____ করেছে, তার চেয়ে বেশি (ii)_____ করেছে: তত্ত্বটি বৈধ রইল, কিন্তু কেবল অনেক (iii)_____ পরিসরের শর্তে। overturn = উল্টে দেওয়া; qualify = সীমিত বা শর্তযুক্ত করা।")
tc("Although the diplomat's statements were (i)_____ enough to avoid offending either side, their very (ii)_____ left both parties (iii)_____ about what her government actually intended.",
   [["provocative", "anodyne", "partisan"], ["precision", "hostility", "vagueness"], ["confident", "uncertain", "indifferent"]], [1, 2, 1], 2,
   "Statements that offend no one are <b>anodyne</b> (bland, harmless). Their <b>vagueness</b> left both sides <b>uncertain</b>.",
   "Check the chain of logic: bland → vague → uncertain. Each blank supports the next.",
   "কূটনীতিকের বক্তব্য এতটাই (i)_____ ছিল যে কোনো পক্ষ অসন্তুষ্ট হয়নি, কিন্তু তার (ii)_____ এর কারণে দুই পক্ষই সরকারের আসল উদ্দেশ্য নিয়ে (iii)_____ রইল। anodyne = নিরীহ, নির্বিষ; vagueness = অস্পষ্টতা।")
tc("The documentary claims to be (i)_____, but its selective use of interviews makes it closer to (ii)_____; viewers who want a (iii)_____ account will need to look elsewhere.",
   [["entertaining", "objective", "exhaustive"], ["scholarship", "satire", "propaganda"], ["dramatic", "brief", "balanced"]], [1, 2, 2], 2,
   "'Claims ... but selective' means it claims to be <b>objective</b> but is really <b>propaganda</b>. People who want a <b>balanced</b> account must look elsewhere.",
   "'Selective' use of evidence is the key word: it shows bias.",
   "প্রামাণ্যচিত্রটি নিজেকে (i)_____ দাবি করে, কিন্তু সাক্ষাৎকারের বাছাই করা ব্যবহার একে (ii)_____ এর কাছাকাছি করে; যারা (iii)_____ বিবরণ চান তাদের অন্য কোথাও দেখতে হবে। objective = বস্তুনিষ্ঠ; propaganda = প্রচারণা; balanced = ভারসাম্যপূর্ণ।")
tc("For decades the drug was considered (i)_____, so the discovery of its serious side effects came as a (ii)_____ to doctors, many of whom had prescribed it (iii)_____.",
   [["dangerous", "benign", "experimental"], ["relief", "formality", "shock"], ["reluctantly", "liberally", "rarely"]], [1, 2, 1], 1,
   "Serious side effects were a surprise, so the drug was thought <b>benign</b> (harmless), the news was a <b>shock</b>, and doctors had prescribed it <b>liberally</b> (freely, often).",
   "'Liberally' here means generously, not 'in a politically liberal way'. GRE often uses secondary meanings.",
   "দশকের পর দশক ওষুধটিকে (i)_____ মনে করা হতো, তাই গুরুতর পার্শ্বপ্রতিক্রিয়ার আবিষ্কার ডাক্তারদের জন্য (ii)_____ ছিল, যাদের অনেকে এটি (iii)_____ লিখে দিতেন। benign = ক্ষতিহীন; liberally = অবাধে, প্রচুর পরিমাণে।")
tc("The theory's appeal lay in its (i)_____: it explained a wide range of phenomena with a single principle. Yet this very simplicity made critics (ii)_____, since nature is rarely so (iii)_____.",
   [["complexity", "novelty", "parsimony"], ["enthusiastic", "suspicious", "complacent"], ["chaotic", "tidy", "hostile"]], [2, 1, 1], 3,
   "Explaining much with one principle = <b>parsimony</b> (economy of explanation). 'Yet' shows critics were <b>suspicious</b>, because nature is rarely so <b>tidy</b> (neat).",
   "'Parsimony' usually means stinginess, but in science it means using the fewest assumptions.",
   "তত্ত্বটির আকর্ষণ ছিল এর (i)_____ এ: একটি নীতি দিয়ে অনেক ঘটনা ব্যাখ্যা। কিন্তু এই সরলতাই সমালোচকদের (ii)_____ করে তোলে, কারণ প্রকৃতি খুব কমই এত (iii)_____। parsimony = ব্যাখ্যার মিতব্যয়িতা (কম অনুমান); tidy = পরিপাটি।")
tc("Far from (i)_____ the debate, the minister's speech (ii)_____ it, because her remarks were so (iii)_____ that each side claimed she supported its view.",
   [["intensifying", "settling", "recording"], ["resolved", "summarized", "prolonged"], ["pointed", "ambiguous", "brief"]], [1, 2, 1], 2,
   "Each side claimed her support, so her words were <b>ambiguous</b>. Then the debate continued: <b>prolonged</b>. 'Far from' gives the opposite: far from <b>settling</b> it.",
   "Work backward from the most concrete clue (each side claimed her support).",
   "বিতর্কের (i)_____ তো দূরের কথা, মন্ত্রীর বক্তৃতা একে (ii)_____ করল, কারণ তার মন্তব্য এতটাই (iii)_____ ছিল যে প্রতিটি পক্ষ দাবি করল তিনি তাদের সমর্থন করেছেন। ambiguous = দ্ব্যর্থক; prolong = দীর্ঘায়িত করা।")
tc("Early reviewers found the composer's music (i)_____, full of harsh sounds that seemed to break every rule; today the same pieces seem almost (ii)_____, a sign of how thoroughly her innovations have been (iii)_____.",
   [["soothing", "derivative", "jarring"], ["radical", "conventional", "incomprehensible"], ["rejected", "absorbed", "forgotten"]], [2, 1, 1], 2,
   "'Harsh sounds' = <b>jarring</b>. Today they seem normal, <b>conventional</b>, because her innovations have been <b>absorbed</b> into ordinary music.",
   "The time contrast 'early ... today' signals that opinion changed.",
   "প্রথম দিকের সমালোচকরা সুরকারের সংগীতকে (i)_____ মনে করতেন; আজ একই সুর প্রায় (ii)_____ মনে হয়, যা দেখায় তার উদ্ভাবনগুলো কতটা (iii)_____ হয়েছে। jarring = কর্কশ; conventional = প্রচলিত; absorbed = আত্তীকৃত।")

# =====================================================================
# SENTENCE EQUIVALENCE (25)
# =====================================================================
SE_DIR = ""
se("The professor's lectures were so _____ that even the most dedicated students struggled to stay awake.",
   ["tedious", "riveting", "contentious", "abstruse", "monotonous", "succinct"], [0, 4], 1,
   "Students struggle to stay awake, so the lectures were boring: <b>tedious</b> and <b>monotonous</b>.",
   "'Abstruse' (hard to understand) fits alone but has no partner with the same meaning.",
   "অধ্যাপকের বক্তৃতা এত _____ ছিল যে সবচেয়ে মনোযোগী ছাত্ররাও জেগে থাকতে হিমশিম খেত। tedious = একঘেয়ে, ক্লান্তিকর; monotonous = একঘেয়ে; riveting = মনোমুগ্ধকর; abstruse = দুর্বোধ্য।")
se("Despite his _____ wealth, the philanthropist lived in a small apartment and drove an old car.",
   ["immense", "meager", "inherited", "enormous", "ill-gotten", "dwindling"], [0, 3], 1,
   "'Despite' contrasts with a simple life, so the wealth was very large: <b>immense</b>, <b>enormous</b>.",
   "'Inherited' fits the sentence but has no synonym among the choices. Always find a PAIR.",
   "বিপুল সম্পদ থাকা সত্ত্বেও দানবীর ছোট ফ্ল্যাটে থাকতেন। immense/enormous = বিশাল; meager = সামান্য; dwindling = ক্রমহ্রাসমান।")
se("The witness's account was _____, changing in important details each time she told it.",
   ["inconsistent", "lucid", "unwavering", "variable", "compelling", "truthful"], [0, 3], 1,
   "An account that changes each time is <b>inconsistent</b> or <b>variable</b>.",
   "'Unwavering' is the opposite.",
   "সাক্ষীর বিবরণ _____ ছিল, প্রতিবার বলার সময় গুরুত্বপূর্ণ বিষয় বদলে যেত। inconsistent = অসঙ্গত; variable = পরিবর্তনশীল; unwavering = অটল।")
se("Researchers were _____ by the results, which contradicted every prediction their model had made.",
   ["vindicated", "baffled", "gratified", "perplexed", "unmoved", "emboldened"], [1, 3], 1,
   "Results that contradict every prediction confuse researchers: <b>baffled</b>, <b>perplexed</b>.",
   "'Vindicated' (proved right) is the opposite situation.",
   "ফলাফল মডেলের প্রতিটি পূর্বাভাসের বিপরীত হওয়ায় গবেষকরা _____ হয়েছিলেন। baffled/perplexed = বিভ্রান্ত, হতবুদ্ধি; vindicated = নির্দোষ বা সঠিক প্রমাণিত।")
se("The mayor's plan, initially greeted with _____, eventually won the support of even its harshest critics.",
   ["enthusiasm", "skepticism", "acclaim", "doubt", "indifference", "fervor"], [1, 3], 1,
   "'Initially ... eventually won support' shows a change from negative: <b>skepticism</b>, <b>doubt</b>.",
   "'Enthusiasm' and 'fervor' are a pair too, but they break the logic of change.",
   "মেয়রের পরিকল্পনা প্রথমে _____ দিয়ে গৃহীত হলেও শেষে কঠোর সমালোচকদেরও সমর্থন পেল। skepticism = সংশয়; doubt = সন্দেহ; fervor = উদ্দীপনা।")
se("Her _____ approach to research, checking every result three times, made her slow but rarely wrong.",
   ["cavalier", "meticulous", "innovative", "scrupulous", "haphazard", "ambitious"], [1, 3], 1,
   "Checking every result three times = very careful: <b>meticulous</b>, <b>scrupulous</b>.",
   "'Cavalier' and 'haphazard' mean careless.",
   "প্রতিটি ফলাফল তিনবার যাচাই করার _____ পদ্ধতি তাকে ধীর কিন্তু প্রায় নির্ভুল করেছিল। meticulous/scrupulous = অতি যত্নশীল; cavalier = উদাসীন; haphazard = এলোমেলো।")
se("The handwriting in the ancient manuscript was so _____ that scholars spent months on a single page.",
   ["ornate", "illegible", "voluminous", "indecipherable", "celebrated", "fragile"], [1, 3], 1,
   "Months for one page means it was very hard to read: <b>illegible</b>, <b>indecipherable</b>.",
   "'Ornate' (decorated) could slow reading but has no synonym in the list.",
   "প্রাচীন পাণ্ডুলিপির হাতের লেখা এত _____ ছিল যে পণ্ডিতরা এক পাতায় মাস কাটিয়েছেন। illegible/indecipherable = পাঠোদ্ধার অযোগ্য; ornate = অলংকৃত।")
se("Rather than resolving the dispute, the new regulation only _____ it, giving each side fresh reasons for anger.",
   ["mitigated", "exacerbated", "settled", "aggravated", "documented", "obscured"], [1, 3], 1,
   "'Fresh reasons for anger' means it made things worse: <b>exacerbated</b>, <b>aggravated</b>.",
   "'Mitigated' means made less severe, the opposite.",
   "বিরোধ মেটানোর বদলে নতুন নিয়ম একে শুধু _____ করল। exacerbate/aggravate = আরও খারাপ করা; mitigate = প্রশমিত করা।")
se("The author is known for her _____ style; she can say in one sentence what others need a paragraph to express.",
   ["verbose", "concise", "florid", "archaic", "succinct", "ponderous"], [1, 4], 1,
   "One sentence instead of a paragraph = brief: <b>concise</b>, <b>succinct</b>.",
   "'Verbose', 'florid', 'ponderous' all suggest too many words.",
   "লেখিকা তার _____ শৈলীর জন্য পরিচিত; অন্যরা যা এক অনুচ্ছেদে বলে, তিনি এক বাক্যে বলেন। concise/succinct = সংক্ষিপ্ত ও সারগর্ভ; verbose = বাচাল; florid = অতি অলংকৃত।")
se("Though usually _____, the committee chair became openly angry when the budget was cut.",
   ["irascible", "composed", "volatile", "imperturbable", "garrulous", "indolent"], [1, 3], 2,
   "'Though usually X, became angry' means X = calm: <b>composed</b>, <b>imperturbable</b>.",
   "'Irascible' and 'volatile' are also a pair (easily angered), but they remove the contrast signaled by 'though'. This is a classic trap pair.",
   "সাধারণত _____ হলেও বাজেট কমানো হলে কমিটির প্রধান প্রকাশ্যে রেগে গেলেন। composed = শান্ত; imperturbable = অবিচল; irascible = বদমেজাজি; volatile = অস্থির।")
se("The theory was once _____, but new data have made it almost impossible to defend.",
   ["discredited", "orthodox", "heterodox", "mainstream", "obscure", "untested"], [1, 3], 2,
   "'Once X, but now hard to defend' means it used to be widely accepted: <b>orthodox</b>, <b>mainstream</b>.",
   "'Discredited' describes it now, not 'once'.",
   "তত্ত্বটি একসময় _____ ছিল, কিন্তু নতুন তথ্যের কারণে এখন একে সমর্থন করা প্রায় অসম্ভব। orthodox = প্রচলিত, সর্বজনগ্রাহ্য; mainstream = মূলধারার; heterodox = প্রচলিত মতের বিরোধী।")
se("The company's growth was so _____ that analysts who had predicted its failure were forced to revise their forecasts.",
   ["sluggish", "meteoric", "erratic", "explosive", "modest", "deceptive"], [1, 3], 1,
   "Growth that forces pessimists to change their minds is very fast: <b>meteoric</b>, <b>explosive</b>.",
   "'Meteoric' means very rapid (like a meteor), not 'about weather'.",
   "কোম্পানির প্রবৃদ্ধি এত _____ ছিল যে ব্যর্থতার পূর্বাভাস দেওয়া বিশ্লেষকদের মত বদলাতে হলো। meteoric/explosive = দ্রুত ও বিস্ময়কর; sluggish = মন্থর।")
se("The new manager's _____ remarks offended several staff members, who felt she had been needlessly harsh.",
   ["tactful", "caustic", "rambling", "mordant", "flattering", "tentative"], [1, 3], 3,
   "'Needlessly harsh' = bitter and sharp: <b>caustic</b>, <b>mordant</b>.",
   "'Mordant' (biting, sarcastic) is a hard word; learn it with 'caustic' and 'acerbic'.",
   "নতুন ম্যানেজারের _____ মন্তব্যে কয়েকজন কর্মী আহত হয়েছিলেন। caustic = তীক্ষ্ণ ও কটু; mordant = ব্যঙ্গাত্মক, কামড়ানো; tactful = বিবেচনাশীল; tentative = দ্বিধাগ্রস্ত।")
se("Although the evidence was _____, the prosecutor presented it as if it were overwhelming.",
   ["compelling", "flimsy", "voluminous", "tenuous", "damning", "recent"], [1, 3], 2,
   "'Although ... as if it were overwhelming' contrasts with weak evidence: <b>flimsy</b>, <b>tenuous</b>.",
   "'Compelling' and 'damning' mean strong; they remove the contrast.",
   "প্রমাণ _____ হলেও প্রসিকিউটর এমনভাবে উপস্থাপন করলেন যেন তা অকাট্য। flimsy/tenuous = দুর্বল, ঠুনকো; damning = দোষ প্রমাণকারী।")
se("Far from being _____, the professor welcomed students who challenged her views.",
   ["open-minded", "dogmatic", "receptive", "eloquent", "doctrinaire", "distracted"], [1, 4], 2,
   "'Far from X, she welcomed challenges' means X = rigid in belief: <b>dogmatic</b>, <b>doctrinaire</b>.",
   "'Open-minded' and 'receptive' pair up, but they agree with the sentence instead of contrasting with it.",
   "অধ্যাপক মোটেই _____ ছিলেন না; যারা তার মতকে চ্যালেঞ্জ করত, তাদের তিনি স্বাগত জানাতেন। dogmatic/doctrinaire = মতান্ধ, গোঁড়া; receptive = গ্রহণশীল।")
se("The reporter's account was praised for being _____: it neither exaggerated the danger nor dismissed it.",
   ["sensational", "measured", "alarmist", "balanced", "cursory", "lyrical"], [1, 3], 1,
   "Neither exaggerating nor dismissing = moderate: <b>measured</b>, <b>balanced</b>.",
   "'Sensational' and 'alarmist' mean exaggerated.",
   "প্রতিবেদকের বিবরণ _____ হওয়ার জন্য প্রশংসিত হলো: বিপদকে বাড়িয়েও বলেনি, উড়িয়েও দেয়নি। measured = পরিমিত; balanced = ভারসাম্যপূর্ণ; alarmist = আতঙ্ক সৃষ্টিকারী।")
se("The economist's forecast proved _____: within a year, the recession she predicted had arrived.",
   ["mistaken", "prescient", "premature", "prophetic", "vague", "unpopular"], [1, 3], 2,
   "The prediction came true, so it was <b>prescient</b> and <b>prophetic</b> (seeing the future).",
   "'Premature' would mean it came too early, but the recession did arrive as predicted.",
   "অর্থনীতিবিদের পূর্বাভাস _____ প্রমাণিত হলো: এক বছরের মধ্যে তার বলা মন্দা এসে পড়ল। prescient/prophetic = দূরদর্শী, ভবিষ্যদ্বাণীমূলক।")
se("Many viewers found the film's plot _____, with so many twists that it was hard to follow.",
   ["transparent", "convoluted", "predictable", "labyrinthine", "sentimental", "brisk"], [1, 3], 2,
   "Too many twists, hard to follow = complicated: <b>convoluted</b>, <b>labyrinthine</b> (like a maze).",
   "'Transparent' and 'predictable' are the opposite.",
   "অনেক দর্শক ছবির কাহিনি _____ মনে করেছেন, এত মোড় যে অনুসরণ করা কঠিন। convoluted = জটিল, প্যাঁচানো; labyrinthine = গোলকধাঁধার মতো।")
se("Although he was _____ by nature, the scientist forced himself to speak at conferences.",
   ["gregarious", "diffident", "arrogant", "timid", "curious", "garrulous"], [1, 3], 2,
   "He had to FORCE himself to speak, so by nature he was shy: <b>diffident</b>, <b>timid</b>.",
   "'Gregarious' and 'garrulous' describe someone who would speak easily.",
   "স্বভাবে _____ হলেও বিজ্ঞানী নিজেকে জোর করে সম্মেলনে কথা বলাতেন। diffident = আত্মবিশ্বাসহীন, লাজুক; timid = ভীরু; gregarious = মিশুক।")
se("The landlord's _____ approach to repairs meant that tenants often waited months for broken heaters to be fixed.",
   ["prompt", "dilatory", "expensive", "sluggish", "careful", "energetic"], [1, 3], 3,
   "Waiting months = slow to act: <b>dilatory</b>, <b>sluggish</b>.",
   "'Dilatory' (causing delay) is a common hard GRE word.",
   "বাড়িওয়ালার _____ মেরামত পদ্ধতির কারণে ভাড়াটেরা প্রায়ই নষ্ট হিটার ঠিক করার জন্য মাসের পর মাস অপেক্ষা করত। dilatory = দীর্ঘসূত্রী, বিলম্বকারী; sluggish = মন্থর; prompt = তাৎক্ষণিক।")
se("Her reputation was _____ by rumors that later proved entirely false.",
   ["enhanced", "sullied", "established", "tarnished", "ignored", "overlooked"], [1, 3], 2,
   "False rumors damage a reputation: <b>sullied</b>, <b>tarnished</b>.",
   "'Enhanced' is the opposite.",
   "পরে সম্পূর্ণ মিথ্যা প্রমাণিত গুজবে তার সুনাম _____ হয়েছিল। sully/tarnish = কলঙ্কিত করা, মলিন করা।")
se("The senator's speech was _____, full of grand words but almost empty of content.",
   ["pithy", "bombastic", "sincere", "grandiloquent", "laconic", "technical"], [1, 3], 3,
   "Grand words, little content = <b>bombastic</b>, <b>grandiloquent</b> (pompous in language).",
   "'Pithy' and 'laconic' mean short and meaningful, the opposite.",
   "সিনেটরের ভাষণ ছিল _____, বড় বড় শব্দে ভরা কিন্তু প্রায় সারহীন। bombastic/grandiloquent = আড়ম্বরপূর্ণ, বাগাড়ম্বরপূর্ণ; pithy = সংক্ষিপ্ত ও সারগর্ভ।")
se("Because resources were _____, the team had to choose carefully which experiments to run.",
   ["abundant", "scarce", "shared", "limited", "costly", "renewable"], [1, 3], 1,
   "Choosing carefully means not enough resources: <b>scarce</b>, <b>limited</b>.",
   "'Costly' fits by meaning but has no partner; 'scarce'/'limited' is the true pair.",
   "সম্পদ _____ হওয়ায় দলকে সাবধানে বাছাই করতে হয়েছিল কোন পরীক্ষাগুলো চালাবে। scarce/limited = স্বল্প, সীমিত; abundant = প্রচুর।")
se("The once-_____ industrial town now has empty factories and a shrinking population.",
   ["declining", "thriving", "polluted", "flourishing", "isolated", "historic"], [1, 3], 1,
   "'Once ... now empty' means it used to be successful: <b>thriving</b>, <b>flourishing</b>.",
   "'Declining' describes the present, not the past.",
   "একসময়ের _____ শিল্পনগরীতে এখন খালি কারখানা আর কমতে থাকা জনসংখ্যা। thriving/flourishing = সমৃদ্ধ, উন্নতিশীল।")
se("Critics called the agreement _____, arguing that its vague terms would be impossible to enforce.",
   ["binding", "toothless", "historic", "ineffectual", "rigorous", "secret"], [1, 3], 2,
   "Impossible to enforce means without power: <b>toothless</b>, <b>ineffectual</b>.",
   "'Binding' and 'rigorous' suggest strong enforcement.",
   "সমালোচকরা চুক্তিটিকে _____ বললেন, কারণ এর অস্পষ্ট শর্ত প্রয়োগ করা অসম্ভব। toothless = ক্ষমতাহীন; ineffectual = অকার্যকর; binding = বাধ্যতামূলক।")

# =====================================================================
# READING COMPREHENSION (45)
# =====================================================================
passage("P1", [[
 "In 1963, the ecologist Robert Paine began a simple experiment on the rocky shore of Makah Bay in Washington State.",
 "On one stretch of shoreline he repeatedly removed every individual of a single predator, the sea star <i>Pisaster ochraceus</i>, and tossed it back into the ocean; a nearby stretch was left untouched as a control.",
 "Conventional wisdom at the time held that a community's stability depended mainly on the producers at its base, so removing one predator was expected to change little.",
 "Instead, the experimental plot was transformed.",
 "Freed from predation, the mussel <i>Mytilus californianus</i> spread across the rock, crowding out barnacles, limpets, and algae, and within a few years the number of species in the plot had dropped by roughly half."],[
 "Paine later coined the term \"keystone species\" for a species whose effect on its community is far larger than its abundance would suggest.",
 "The idea proved influential, but it has also been stretched.",
 "Conservation campaigns now apply the label to almost any charismatic animal, which risks emptying it of meaning.",
 "A keystone, in Paine's sense, is defined not by how much people value it but by what happens when it is gone, and that can be established only by careful experiment or observation, not by assumption."]],
 "সারসংক্ষেপ: 1963 সালে বাস্তুবিজ্ঞানী রবার্ট পেইন সমুদ্রতীর থেকে একটি শিকারি তারামাছ (Pisaster) সরিয়ে দেন। আশা ছিল তেমন পরিবর্তন হবে না, কিন্তু ঝিনুক (mussel) সব জায়গা দখল করে এবং প্রজাতির সংখ্যা প্রায় অর্ধেক হয়ে যায়। এ থেকে 'keystone species' (মূল ভিত্তি প্রজাতি) ধারণা আসে। লেখক সতর্ক করেন: এখন যে কোনো আকর্ষণীয় প্রাণীকে এই নাম দেওয়া হচ্ছে, অথচ এটি প্রমাণ করতে হয় পরীক্ষা দিয়ে।")
rc("P1", "The primary purpose of the passage is to",
   ["argue that sea stars are more important to ecosystems than mussels",
    "describe an experiment and caution against a loose use of the concept it inspired",
    "challenge the results of Paine's experiment",
    "explain why producers determine the stability of a community",
    "propose a new method for identifying keystone species"], [1], 2,
   "Paragraph 1 describes Paine's experiment; paragraph 2 says the term is now 'stretched'. Choice B covers both.",
   "A main-purpose answer must cover the WHOLE passage. A covers only a detail; C is never stated.",
   "অনুচ্ছেদের মূল উদ্দেশ্য কী? উত্তর: একটি পরীক্ষা বর্ণনা করা এবং তা থেকে আসা ধারণার অযথা ব্যবহারের বিরুদ্ধে সতর্ক করা।")
rc("P1", "It can be inferred from the passage that, before Paine's experiment, most ecologists would have expected the removal of <i>Pisaster</i> to",
   ["have little effect on the community's diversity",
    "cause mussels to decline sharply",
    "increase the number of species in the plot",
    "eliminate the producers at the base of the community",
    "make the sea star a keystone species"], [0], 2,
   "Sentence 3: 'removing one predator was expected to change little.'",
   "An inference must be strongly supported by a specific line. Find the line before choosing.",
   "পেইনের পরীক্ষার আগে বেশিরভাগ বাস্তুবিজ্ঞানী কী আশা করতেন? উত্তর: বৈচিত্র্যে তেমন প্রভাব পড়বে না।")
rc("P1", "The author mentions \"conservation campaigns\" primarily in order to",
   ["praise efforts to protect charismatic animals",
    "illustrate a way in which the concept of a keystone species has been misapplied",
    "show that Paine's results have been confirmed in other habitats",
    "suggest that the public values sea stars more than mussels",
    "explain how Paine chose the species he removed"], [1], 1,
   "The next words say this use 'risks emptying it of meaning', which is a criticism of how the term is used.",
   "For 'in order to' questions, ask: what job does this detail do in the argument?",
   "লেখক 'সংরক্ষণ প্রচারণা' উল্লেখ করেছেন কেন? উত্তর: ধারণাটির ভুল প্রয়োগের উদাহরণ দেখাতে।")
rc("P1", "According to the passage, which of the following occurred in the experimental plot after <i>Pisaster</i> was removed? Select ALL that apply.",
   ["Mussels became more widespread.",
    "Some species of algae were crowded out.",
    "<i>Pisaster</i> returned to the plot within a few years."], [0, 1], 2,
   "Sentence 5: mussels 'spread across the rock, crowding out ... algae'. The return of <i>Pisaster</i> is never mentioned (Paine kept removing it).",
   "For select-all questions, judge each choice alone as true or false based on the text.",
   "পরীক্ষামূলক এলাকায় কী ঘটেছিল? ঝিনুক ছড়িয়ে পড়েছিল এবং শৈবাল সরে গিয়েছিল। তারামাছ ফিরে আসার কথা বলা হয়নি।", multi=True)

passage("P2", [[
 "Popular accounts of Impressionism often tell a story of brave outsiders scorned by a hostile establishment.",
 "The story has a basis in fact.",
 "When the painters Monet, Edgar Degas, Camille Pissarro, and others mounted an independent exhibition in Paris in 1874, the critic Louis Leroy mocked Monet's <i>Impression, Sunrise</i>, and his sarcastic use of the word \"impressionists\" gave the movement its name.",
 "Yet the familiar narrative leaves out a good deal.",
 "Several critics wrote thoughtful, even admiring, reviews of the same exhibition, and some of the painters, Degas among them, came from comfortable families and did not depend on sales to survive.",
 "By the 1880s, the dealer Paul Durand-Ruel was selling Impressionist works to collectors in the United States with considerable success."],[
 "None of this means the painters faced no resistance; many struggled for years.",
 "But the myth of universal rejection serves later audiences more than it describes the past.",
 "It flatters viewers, who can imagine that they, unlike the philistines of 1874, would have recognized genius at once, and it obscures the role that dealers, patrons, and sympathetic critics played in building the reputations we now take for granted."]],
 "সারসংক্ষেপ: জনপ্রিয় গল্প বলে ইম্প্রেশনিস্ট শিল্পীরা সবার কাছে প্রত্যাখ্যাত হয়েছিলেন। এর কিছু সত্যতা আছে (1874 সালে সমালোচক লেরয় ব্যঙ্গ করেছিলেন), কিন্তু কিছু সমালোচক প্রশংসাও করেছিলেন, কয়েকজন শিল্পী ধনী পরিবারের ছিলেন এবং 1880-এর দশকে ডুরঁ-রুয়েল আমেরিকায় তাদের ছবি সফলভাবে বিক্রি করতেন। লেখকের মতে 'সবাই প্রত্যাখ্যান করেছিল' এই মিথ আজকের দর্শকদের আত্মতুষ্টি দেয় এবং ডিলার ও পৃষ্ঠপোষকদের ভূমিকা আড়াল করে।")
rc("P2", "The author's attitude toward the \"popular accounts\" of Impressionism is best described as",
   ["enthusiastic endorsement", "complete rejection", "qualified skepticism", "amused indifference", "nostalgic admiration"], [2], 2,
   "The author says the story 'has a basis in fact' but 'leaves out a good deal'. That is partial agreement with doubt: <b>qualified skepticism</b>.",
   "GRE authors are rarely extreme. Words like 'complete' and 'enthusiastic' are often wrong.",
   "জনপ্রিয় বিবরণের প্রতি লেখকের মনোভাব: শর্তযুক্ত সংশয় (আংশিক সত্য মানেন, তবে সম্পূর্ণ নয়)।")
rc("P2", "The author mentions Paul Durand-Ruel primarily to",
   ["identify the critic who named the movement",
    "provide evidence that the Impressionists found a market for their work",
    "argue that American collectors had better taste than French critics",
    "show that the 1874 exhibition was a commercial failure",
    "explain why Degas did not depend on sales"], [1], 1,
   "Durand-Ruel was 'selling Impressionist works ... with considerable success'. This is evidence against the story of total rejection.",
   "Choice C goes beyond the text; the passage never compares tastes.",
   "পল ডুরঁ-রুয়েলের উল্লেখ কেন? উত্তর: ইম্প্রেশনিস্টদের কাজের বাজার ছিল, তার প্রমাণ দিতে।")
rc("P2", "The passage suggests which of the following about the \"myth of universal rejection\"? Select ALL that apply.",
   ["It contains some truth.",
    "It appeals to modern viewers' sense of their own good judgment.",
    "It was invented by Durand-Ruel to raise prices."], [0, 1], 2,
   "A: 'The story has a basis in fact.' B: 'It flatters viewers, who can imagine that they ... would have recognized genius.' C is never stated.",
   "Do not choose answers that sound clever but have no support in the text.",
   "'সবাই প্রত্যাখ্যান করেছিল' মিথ সম্পর্কে কী বলা যায়? এতে কিছু সত্য আছে এবং এটি আধুনিক দর্শকদের আত্মতুষ্টি দেয়।", multi=True)
rc("P2", "In the context in which it appears, \"flatters\" most nearly means",
   ["gratifies", "exaggerates", "deceives", "misrepresents", "imitates"], [0], 2,
   "The myth lets viewers feel good about themselves: it <b>gratifies</b> (pleases) them.",
   "For vocabulary-in-context, replace the word with each choice and reread the sentence.",
   "এই প্রসঙ্গে 'flatters' মানে খুশি করা, তুষ্ট করা (gratifies)।")

passage("P3", [[
 "In a well-known 1974 study, Amos Tversky and Daniel Kahneman spun a wheel of fortune that was rigged to stop at either 10 or 65, then asked participants whether the percentage of African nations in the United Nations was higher or lower than that number, and finally asked for their own estimate.",
 "Participants who saw 10 gave a median estimate of 25 percent; those who saw 65 gave a median estimate of 45 percent.",
 "The number on the wheel carried no information, yet it pulled judgments toward itself, an effect the authors called anchoring."],[
 "One might suspect that anchoring afflicts only people guessing about unfamiliar matters.",
 "Later research suggests otherwise.",
 "In one study, experienced real estate agents who toured the same house but were given different listing prices produced appraisals that moved in the direction of the listed price, even though most agents denied that the price had influenced them.",
 "Expertise, it seems, may change what people know without changing how they reach a judgment."]],
 "সারসংক্ষেপ: 1974 সালে টভারস্কি ও কানেম্যান দেখান, একটি এলোমেলো সংখ্যা (10 বা 65) মানুষের অনুমানকে সেই সংখ্যার দিকে টেনে নেয়। একে বলে anchoring (নোঙর প্রভাব)। পরে দেখা গেছে অভিজ্ঞ রিয়েল এস্টেট এজেন্টরাও তালিকাভুক্ত দামের দ্বারা প্রভাবিত হন, যদিও তারা তা অস্বীকার করেন। অর্থাৎ দক্ষতা জ্ঞান বাড়ায়, কিন্তু বিচার করার পদ্ধতি নাও বদলাতে পারে।")
rc("P3", "The second paragraph primarily serves to",
   ["describe the method of the 1974 study in more detail",
    "address a possible objection about how widely the effect applies",
    "argue that real estate agents are less skilled than they claim",
    "show that anchoring disappears when people are experts",
    "propose a way to prevent anchoring"], [1], 2,
   "It starts with a suspicion ('only people guessing about unfamiliar matters') and then answers it with evidence from experts.",
   "'One might suspect ... Later research suggests otherwise' is a typical objection-and-reply structure.",
   "দ্বিতীয় অনুচ্ছেদের কাজ: প্রভাবটি কতটা ব্যাপক সে বিষয়ে সম্ভাব্য আপত্তির জবাব দেওয়া।")
rc("P3", "The author mentions that most agents \"denied that the price had influenced them\" in order to suggest that",
   ["the agents were deliberately dishonest",
    "anchoring can operate without people being aware of it",
    "the listing prices were accurate",
    "experts are immune to anchoring",
    "the study's results were unreliable"], [1], 2,
   "The agents were influenced (their estimates moved) but did not notice it. So the effect can work without awareness.",
   "Choice A is too strong: denying an influence does not mean lying.",
   "এজেন্টরা প্রভাব অস্বীকার করেছেন, এটি বলার উদ্দেশ্য: anchoring মানুষের অজান্তেই কাজ করতে পারে।")
rc("P3", "Which of the following, if true, would most seriously weaken the claim made in the last sentence of the passage?",
   ["Novices are more strongly anchored than experts in some tasks.",
    "Experts trained to recognize anchors produce estimates that are not affected by arbitrary numbers.",
    "The 1974 study used students as participants.",
    "Real estate agents usually see listing prices before touring a house.",
    "Anchoring has been found in judgments about prices of consumer goods."], [1], 3,
   "The claim: expertise does not change how judgments are made. If trained experts are NOT anchored, then expertise CAN change the process. This weakens the claim.",
   "To weaken, find a fact that shows the opposite of the conclusion. Choice A is close, but 'more strongly' still allows experts to be anchored.",
   "শেষ বাক্যের দাবিকে সবচেয়ে বেশি দুর্বল করে কোনটি? যদি প্রশিক্ষিত বিশেষজ্ঞরা এলোমেলো সংখ্যায় প্রভাবিত না হন।")

passage("P4", [[
 "Type Ia supernovae became central to cosmology because they are nearly, though not exactly, uniform in peak brightness.",
 "In the 1990s astronomers showed that the differences could be largely corrected: supernovae that fade more slowly after peak are intrinsically brighter.",
 "Once this correction is applied, a supernova's apparent brightness indicates its distance.",
 "In 1998 two independent teams used this method and found that distant supernovae were fainter than expected in a universe whose expansion was slowing.",
 "The most direct interpretation was that the expansion is accelerating."],[
 "The method rests on an assumption that is easy to state and hard to test: that corrected supernovae at great distances behave like corrected supernovae nearby.",
 "Distant supernovae are seen as they were billions of years ago, when their host galaxies were younger and their stellar populations differed.",
 "If the stars that explode were systematically different in the past, a residual bias could survive the standard correction.",
 "For this reason, many researchers now compare supernova brightness with properties of the host galaxy, such as its stellar mass or the age of its stars, and add further corrections when a trend appears.",
 "Whether such trends are large enough to alter the cosmological conclusions remains under active debate."]],
 "সারসংক্ষেপ: Type Ia সুপারনোভার সর্বোচ্চ উজ্জ্বলতা প্রায় একই রকম, এবং যেগুলো ধীরে নিভে যায় সেগুলো আসলে বেশি উজ্জ্বল; এই সংশোধনের পর এদের দূরত্ব মাপা যায়। 1998 সালে দুটি দল দেখে দূরের সুপারনোভা প্রত্যাশার চেয়ে ম্লান, অর্থাৎ মহাবিশ্বের প্রসারণ ত্বরান্বিত হচ্ছে। কিন্তু পদ্ধতিটি ধরে নেয় দূরের ও কাছের সুপারনোভা একই রকম আচরণ করে। দূরের সুপারনোভা অতীতের, তখন হোস্ট গ্যালাক্সি তরুণ ছিল; তাই গবেষকরা হোস্ট গ্যালাক্সির ভর বা বয়সের সাথে উজ্জ্বলতা মিলিয়ে দেখেন। এই প্রভাব কতটা বড় তা নিয়ে বিতর্ক চলছে।")
rc("P4", "According to the passage, a Type Ia supernova that fades slowly after its peak is",
   ["closer to Earth than one that fades quickly",
    "intrinsically brighter than one that fades quickly",
    "found mainly in young host galaxies",
    "unsuitable for measuring distances",
    "older than one that fades quickly"], [1], 1,
   "Sentence 2: 'supernovae that fade more slowly after peak are intrinsically brighter.'",
   "'According to the passage' questions are detail questions: find the line, do not infer.",
   "যে সুপারনোভা সর্বোচ্চ উজ্জ্বলতার পর ধীরে ম্লান হয়, তা প্রকৃতপক্ষে বেশি উজ্জ্বল।")
rc("P4", "The \"assumption\" mentioned at the beginning of the second paragraph is that",
   ["the expansion of the universe is accelerating",
    "corrected supernovae far away have the same intrinsic properties as corrected supernovae nearby",
    "host galaxies do not change over time",
    "all supernovae have exactly the same peak brightness",
    "the two teams in 1998 used the same data"], [1], 2,
   "The same sentence defines it after the colon: 'corrected supernovae at great distances behave like corrected supernovae nearby.'",
   "Choice D is wrong: paragraph 1 says they are 'nearly, though not exactly' uniform.",
   "দ্বিতীয় অনুচ্ছেদের 'অনুমান': দূরের সংশোধিত সুপারনোভা কাছের সংশোধিত সুপারনোভার মতোই আচরণ করে।")
rc("P4", "The passage implies that which of the following could produce a residual bias in supernova distances? Select ALL that apply.",
   ["Systematic differences, over cosmic time, in the stars that explode",
    "Differences in host-galaxy properties that are related to supernova brightness",
    "The fact that the two 1998 teams worked independently"], [0, 1], 2,
   "A is stated directly ('If the stars that explode were systematically different'). B is why researchers compare brightness with host mass or age. C is not presented as a problem.",
   "Independent teams finding the same result is a strength, not a source of bias.",
   "কোনগুলো অবশিষ্ট পক্ষপাত (bias) তৈরি করতে পারে? সময়ের সাথে বিস্ফোরিত নক্ষত্রের পার্থক্য এবং উজ্জ্বলতার সাথে সম্পর্কিত হোস্ট গ্যালাক্সির বৈশিষ্ট্য।", multi=True)
rc("P4", "The author's stance on the question raised in the final sentence is best described as",
   ["confident that host-galaxy trends overturn the 1998 result",
    "dismissive of the importance of host-galaxy properties",
    "neutral, presenting the question as unresolved",
    "certain that the trends are too small to matter",
    "hostile to the use of supernovae in cosmology"], [2], 1,
   "'Remains under active debate' takes no side.",
   "When the author only reports a debate, the stance is neutral.",
   "শেষ বাক্যের প্রশ্নে লেখকের অবস্থান: নিরপেক্ষ, বিষয়টি এখনো অমীমাংসিত।")

passage("P5", [[
 "Each autumn, monarch butterflies from eastern North America fly as far as 4,000 kilometers to a few mountain forests in central Mexico.",
 "What makes the journey remarkable is that no individual butterfly has made it before: the butterflies that fly south are several generations removed from those that left Mexico the previous spring.",
 "The route, therefore, cannot be learned; it must somehow be inherited."],[
 "Part of the answer appears to be a sun compass.",
 "Because the sun moves across the sky during the day, a compass based on it would be useless without a clock, and monarchs have one: butterflies whose daily rhythm is shifted by keeping them under artificial light fly in the wrong direction when released.",
 "Surprisingly, a key part of this clock is located not in the brain but in the antennae.",
 "Yet a sun compass tells a butterfly only which way to go, not where to stop, and how monarchs recognize their small wintering sites remains largely unknown."]],
 "সারসংক্ষেপ: প্রতি শরতে মোনার্ক প্রজাপতি 4,000 কিমি পর্যন্ত উড়ে মেক্সিকোর বনে যায়, অথচ কোনো প্রজাপতি আগে এই পথে যায়নি; তাই পথটি শেখা নয়, উত্তরাধিকারসূত্রে পাওয়া। এর একটি ব্যাখ্যা সূর্য-কম্পাস, যার জন্য একটি ঘড়ি দরকার; কৃত্রিম আলোতে দৈনিক ছন্দ বদলালে প্রজাপতি ভুল দিকে ওড়ে। এই ঘড়ির একটি মূল অংশ শুঁড়ে (antennae)। তবে কোথায় থামতে হবে তা তারা কীভাবে চেনে, এখনো অজানা।")
rc("P5", "The primary purpose of the passage is to",
   ["describe a puzzle and a partial explanation for it",
    "argue that monarch migration is learned from older butterflies",
    "compare the navigation of monarchs with that of birds",
    "explain how monarchs choose their wintering sites",
    "criticize experiments that use artificial light"], [0], 2,
   "Paragraph 1 presents the puzzle (an inherited route). Paragraph 2 gives part of the answer (sun compass) and says some questions remain.",
   "Choice D is wrong: the passage says the wintering-site question 'remains largely unknown'.",
   "অনুচ্ছেদের মূল উদ্দেশ্য: একটি রহস্য এবং তার আংশিক ব্যাখ্যা বর্ণনা করা।")
sel("P5", "Select the sentence in the passage that provides experimental evidence that the monarchs' compass depends on an internal clock.", 4, 2,
   "The fifth sentence describes clock-shifted butterflies flying in the wrong direction: this is the experimental evidence.",
   "For select-in-passage questions, look for the exact sentence that does the named job, not one that is only on the same topic.",
   "কোন বাক্যে পরীক্ষামূলক প্রমাণ আছে যে কম্পাসটি অভ্যন্তরীণ ঘড়ির উপর নির্ভরশীল? কৃত্রিম আলোতে ছন্দ বদলানো প্রজাপতির ভুল দিকে ওড়ার বাক্যটি।")
rc("P5", "It can be inferred from the passage that a monarch whose daily rhythm had been shifted would most likely",
   ["fail to find its wintering site even if it flew in the right direction",
    "misjudge the position of the sun and fly in the wrong direction",
    "lose the use of its antennae",
    "learn the correct route from other butterflies",
    "stop migrating altogether"], [1], 2,
   "The passage says such butterflies 'fly in the wrong direction when released', because the clock is used to interpret the sun's position.",
   "Stay close to the text. E is too extreme; nothing says they stop migrating.",
   "যে মোনার্কের দৈনিক ছন্দ পরিবর্তিত, সে সম্ভবত সূর্যের অবস্থান ভুল বুঝে ভুল দিকে উড়বে।")
rc("P5", "The final sentence of the passage serves mainly to",
   ["refute the sun compass explanation",
    "indicate that the explanation given in the second paragraph is incomplete",
    "summarize the evidence for an inherited route",
    "introduce a new experiment on wintering sites",
    "explain why the clock is in the antennae"], [1], 2,
   "'Yet a sun compass tells ... only which way to go, not where to stop' shows a limit of the explanation, not a refutation.",
   "'Incomplete' is not the same as 'wrong'. Choice A is too strong.",
   "শেষ বাক্যের কাজ: দেখানো যে দ্বিতীয় অনুচ্ছেদের ব্যাখ্যা অসম্পূর্ণ।")

passage("P6", [[
 "Historians have long credited the printing press with enabling the Protestant Reformation.",
 "When Martin Luther published his criticisms of the Church in 1517, printers in many German cities quickly reproduced his pamphlets, and within a few years his writings were among the most widely printed texts in Europe.",
 "Earlier reformers, it is often said, failed because their ideas could be copied only by hand and were easily suppressed."],[
 "This account is not wrong, but it can make technology seem to act on its own.",
 "Printers were businessmen; they printed Luther because his pamphlets sold.",
 "Many buyers could not read and heard the texts read aloud in taverns and marketplaces, so oral culture remained central to the movement's spread.",
 "Moreover, the same presses served Luther's opponents, who printed replies of their own.",
 "The press, in short, amplified a conflict that had social and political roots; it did not by itself decide the outcome."]],
 "সারসংক্ষেপ: ইতিহাসবিদরা বলেন ছাপাখানা প্রোটেস্ট্যান্ট সংস্কার আন্দোলন সম্ভব করেছে, কারণ লুথারের লেখা দ্রুত ছাপা হয়ে ছড়িয়েছিল। লেখক বলেন এটি ভুল নয়, তবে প্রযুক্তিকে একক কারণ মনে হয়। মুদ্রকরা ব্যবসায়ী ছিলেন, অনেক ক্রেতা পড়তে পারতেন না এবং মুখে শুনে জানতেন, আর লুথারের বিরোধীরাও ছাপাখানা ব্যবহার করেছিল। তাই ছাপাখানা একটি সামাজিক-রাজনৈতিক দ্বন্দ্বকে জোরালো করেছিল, একা ফলাফল ঠিক করেনি।")
rc("P6", "Which of the following best describes the main point of the passage?",
   ["The printing press played no real role in the Reformation.",
    "A common account of the Reformation is partly right but gives technology too much independent power.",
    "Luther's opponents were more skilled at using the press than Luther was.",
    "Oral culture was more important than printing in every period of history.",
    "Earlier reformers failed only because they lacked printing."], [1], 2,
   "'This account is not wrong, but it can make technology seem to act on its own.' The author qualifies, not rejects, the standard view.",
   "Choice A is too extreme; choice E repeats the view the author qualifies.",
   "মূল বক্তব্য: প্রচলিত ব্যাখ্যা আংশিক সঠিক, কিন্তু প্রযুক্তিকে অতিরিক্ত স্বাধীন শক্তি দেয়।")
rc("P6", "The statement \"Printers were businessmen\" is used primarily to suggest that",
   ["printers opposed Luther's ideas",
    "commercial motives, not technology alone, shaped which texts spread",
    "printing was too expensive for most people",
    "Luther paid printers to reproduce his work",
    "the Church controlled most printing presses"], [1], 2,
   "The next words: 'they printed Luther because his pamphlets sold.' Human choices driven by profit shaped the spread.",
   "Look at the sentence right after a quoted phrase; it usually explains the purpose.",
   "'মুদ্রকরা ব্যবসায়ী ছিলেন' কথাটির উদ্দেশ্য: শুধু প্রযুক্তি নয়, বাণিজ্যিক উদ্দেশ্যও ঠিক করত কোন লেখা ছড়াবে।")
rc("P6", "Which of the following does the author present as reasons to doubt that printing alone explains the Reformation's outcome? Select ALL that apply.",
   ["Many people learned of the texts by hearing them read aloud.",
    "Opponents of Luther also used the printing press.",
    "Luther's handwritten manuscripts were lost before they could be printed."], [0, 1], 2,
   "A and B are stated in paragraph 2. C is not in the passage.",
   "A choice can sound historical and still be wrong if the passage does not say it.",
   "কোনগুলো দেখায় যে কেবল ছাপাখানা ফলাফল নির্ধারণ করেনি? মুখে শুনে জানা এবং বিরোধীদেরও ছাপাখানা ব্যবহার।", multi=True)
rc("P6", "In the context in which it appears, \"amplified\" most nearly means",
   ["intensified", "explained", "created", "ended", "recorded"], [0], 1,
   "The press made an existing conflict stronger and louder: <b>intensified</b>.",
   "'Created' is wrong because the conflict already 'had social and political roots'.",
   "এই প্রসঙ্গে 'amplified' মানে তীব্রতর করা (intensified)।")

passage("P7", [[
 "Translators often describe their work as a choice between fidelity and readability: a translation can follow the original closely and sound awkward, or read smoothly and drift from the source.",
 "Whoever frames the problem this way, however, assumes that the meaning of a text is fixed and that only its surface changes in translation.",
 "If, instead, meaning depends partly on the sound and rhythm of the words, then a smooth translation that loses the rhythm is not more readable but less faithful, and the supposed choice turns out to be a false one."]],
 "সারসংক্ষেপ: অনুবাদকরা প্রায়ই বলেন তাদের বেছে নিতে হয় বিশ্বস্ততা (মূলের কাছাকাছি) আর পাঠযোগ্যতার (মসৃণ ভাষা) মধ্যে। লেখক বলেন এই ধারণা ধরে নেয় অর্থ স্থির, শুধু বাইরের রূপ বদলায়। কিন্তু অর্থ যদি শব্দের ধ্বনি ও ছন্দের উপরও নির্ভর করে, তবে ছন্দ হারানো অনুবাদ কম বিশ্বস্ত, তাই এই 'বাছাই' আসলে মিথ্যা দ্বৈততা।")
rc("P7", "The author's main point is that",
   ["translators should always prefer readability",
    "a common way of describing translation rests on a questionable assumption",
    "the rhythm of a text is less important than its meaning",
    "awkward translations are more faithful than smooth ones",
    "translation is impossible"], [1], 2,
   "The author says the fidelity/readability choice 'assumes that the meaning ... is fixed' and may be 'a false one'.",
   "D reverses the argument: the author does not praise awkwardness.",
   "লেখকের মূল বক্তব্য: অনুবাদ বর্ণনার প্রচলিত ধরন একটি প্রশ্নসাপেক্ষ অনুমানের উপর দাঁড়িয়ে।")
rc("P7", "The author would most likely agree with which of the following?",
   ["The sound and rhythm of words can be part of a text's meaning.",
    "Meaning is completely independent of language.",
    "A translation that reads smoothly is always more faithful.",
    "Translators should avoid poetry.",
    "Fidelity and readability are the same thing."], [0], 2,
   "The last sentence builds on the idea that 'meaning depends partly on the sound and rhythm of the words'.",
   "An 'author would agree' answer must match the author's own view, not a view the author criticizes.",
   "লেখক কোনটির সাথে একমত হবেন? শব্দের ধ্বনি ও ছন্দও লেখার অর্থের অংশ হতে পারে।")

passage("P8", [[
 "In 1912 the German meteorologist Alfred Wegener proposed that the continents had once been joined and had since drifted apart.",
 "He pointed to the matching coastlines of South America and Africa, to similar fossils on continents now separated by oceans, and to rock formations that seemed to continue from one continent to another.",
 "Most geologists rejected the idea.",
 "Their objection was not mainly to Wegener's evidence but to the absence of a mechanism: no one could explain what force could push continents through the solid ocean floor."],[
 "The question was reopened in the 1950s and 1960s by evidence from the seafloor itself.",
 "Surveys revealed that rocks on either side of mid-ocean ridges carry stripes of alternating magnetic orientation, arranged symmetrically about the ridge.",
 "In 1963 Frederick Vine and Drummond Matthews (and, independently, Lawrence Morley) explained the stripes as a record of new crust forming at the ridges and spreading outward while Earth's magnetic field periodically reversed.",
 "The ocean floor was not a barrier the continents plowed through; it was itself moving.",
 "Within a decade, the theory of plate tectonics had become the framework of the earth sciences."],[
 "The episode is sometimes told as the story of a visionary ignored by narrow-minded colleagues.",
 "A fairer reading is that the skeptics were asking a reasonable question, and that the theory won acceptance once that question received an answer."]],
 "সারসংক্ষেপ: 1912 সালে ভেগেনার বলেন মহাদেশগুলো একসময় যুক্ত ছিল এবং পরে সরে গেছে। ভূতত্ত্ববিদরা মূলত প্রমাণ নয়, কৌশল (mechanism) না থাকার কারণে আপত্তি করেন। 1960-এর দশকে সমুদ্রতলের চৌম্বক ডোরা দেখায় নতুন ভূত্বক মধ্য-সামুদ্রিক শৈলশিরায় তৈরি হয়ে ছড়িয়ে পড়ে, অর্থাৎ সমুদ্রতলই সরছে। এক দশকের মধ্যে প্লেট টেকটোনিক্স গৃহীত হয়। লেখকের মতে সংশয়ীরা সংকীর্ণমনা ছিলেন না, তারা যুক্তিসঙ্গত প্রশ্ন করেছিলেন।")
rc("P8", "The primary purpose of the passage is to",
   ["defend Wegener against his modern critics",
    "trace how a theory gained acceptance and offer a view on how that history should be interpreted",
    "explain in technical detail how magnetic stripes form",
    "argue that geologists in the early twentieth century were narrow-minded",
    "compare the work of Vine, Matthews, and Morley"], [1], 3,
   "Paragraphs 1 and 2 tell the history; paragraph 3 gives the author's interpretation ('A fairer reading ...').",
   "D is the view the author rejects.",
   "অনুচ্ছেদের মূল উদ্দেশ্য: একটি তত্ত্ব কীভাবে গৃহীত হলো তা বর্ণনা এবং সেই ইতিহাস কীভাবে বোঝা উচিত তা বলা।")
rc("P8", "According to the passage, the main reason most geologists rejected Wegener's proposal was that",
   ["his fossil evidence was inaccurate",
    "he was a meteorologist rather than a geologist",
    "no one could explain what force could move the continents",
    "the coastlines of South America and Africa do not match",
    "magnetic stripes contradicted his idea"], [2], 1,
   "'Their objection was not mainly to Wegener's evidence but to the absence of a mechanism.'",
   "B may sound plausible from general knowledge, but the passage does not give it as the reason.",
   "ভূতত্ত্ববিদরা মূলত কেন ভেগেনারের ধারণা প্রত্যাখ্যান করেছিলেন? কোন শক্তি মহাদেশ সরায় তা কেউ ব্যাখ্যা করতে পারেননি।")
sel("P8", "Select the sentence in the passage in which the author reinterprets the role of the ocean floor in continental motion.", 7, 2,
   "'The ocean floor was not a barrier the continents plowed through; it was itself moving.' This changes the role of the seafloor from obstacle to moving part.",
   "The sentence before it explains the stripes; the reinterpretation comes in the next sentence.",
   "কোন বাক্যে লেখক মহাদেশের চলনে সমুদ্রতলের ভূমিকা নতুনভাবে ব্যাখ্যা করেছেন? 'সমুদ্রতল বাধা ছিল না; এটি নিজেই সরছিল।'")
rc("P8", "The author's attitude toward the geologists who rejected Wegener's proposal is best described as",
   ["contemptuous", "sympathetic understanding", "uncritical admiration", "complete indifference", "bitter resentment"], [1], 2,
   "The author says 'the skeptics were asking a reasonable question'. That is understanding, not admiration.",
   "'Uncritical admiration' is too strong; the author does not praise them, only defends their reasoning.",
   "ভেগেনারের বিরোধী ভূতত্ত্ববিদদের প্রতি লেখকের মনোভাব: সহানুভূতিশীল বোঝাপড়া।")

passage("P9", [[
 "In 1865 the English economist William Stanley Jevons observed that improvements in the efficiency of steam engines had not reduced Britain's consumption of coal; they had increased it.",
 "Cheaper power made steam engines profitable in many new industries, and total demand rose faster than efficiency improved.",
 "Economists now call the general phenomenon the rebound effect: when efficiency lowers the cost of using a resource, people use more of it, offsetting some of the expected savings."],[
 "How large the rebound is remains disputed.",
 "For household appliances, most studies find that it consumes only a small part of the savings; a more efficient refrigerator is not opened more often.",
 "For energy-intensive industries in fast-growing economies, some economists argue that the rebound can exceed 100 percent, as Jevons claimed for coal.",
 "Policies that rely on efficiency alone may therefore work well in some sectors and poorly in others."]],
 "সারসংক্ষেপ: 1865 সালে জেভন্স দেখেন বাষ্পীয় ইঞ্জিন দক্ষ হওয়ায় কয়লার ব্যবহার কমেনি, বরং বেড়েছে, কারণ সস্তা শক্তি নতুন শিল্পে ইঞ্জিন লাভজনক করেছিল। একে বলে rebound effect: দক্ষতা খরচ কমালে মানুষ বেশি ব্যবহার করে। এর মাত্রা নিয়ে বিতর্ক আছে: গৃহস্থালি যন্ত্রে প্রভাব ছোট, কিন্তু দ্রুত বর্ধনশীল অর্থনীতির শক্তি-নির্ভর শিল্পে তা 100% ছাড়াতে পারে। তাই শুধু দক্ষতা-নির্ভর নীতি সব খাতে সমান কাজ করে না।")
rc("P9", "The author presents Jevons's observation about coal primarily as an example of",
   ["a rebound effect large enough to increase total consumption",
    "a policy that successfully reduced energy use",
    "a rebound effect that consumed only a small part of the savings",
    "an error in nineteenth-century economics",
    "the effect of household appliances on demand"], [0], 2,
   "Efficiency 'had not reduced ... consumption; they had increased it'. That is a rebound above 100 percent.",
   "C describes household appliances, the opposite case.",
   "জেভন্সের কয়লার পর্যবেক্ষণ কিসের উদাহরণ? এমন rebound effect যা মোট ব্যবহারই বাড়িয়ে দেয়।")
rc("P9", "The author mentions the refrigerator in order to",
   ["illustrate a case in which the rebound effect is small",
    "show that the rebound effect never occurs",
    "argue that household efficiency policies are useless",
    "give an example of a rebound above 100 percent",
    "explain how Jevons studied coal"], [0], 1,
   "A more efficient refrigerator does not lead to more use, so the rebound is small for appliances.",
   "B is too extreme: 'a small part of the savings' is still some rebound.",
   "রেফ্রিজারেটরের উদাহরণ কেন? দেখাতে যে কিছু ক্ষেত্রে rebound effect ছোট।")
rc("P9", "Which of the following can be inferred from the passage? Select ALL that apply.",
   ["Improvements in efficiency do not always reduce total consumption of a resource.",
    "The size of the rebound effect may depend on the sector of the economy.",
    "Jevons opposed improvements in the efficiency of steam engines."], [0, 1], 2,
   "A follows from the coal example. B follows from the contrast between appliances and industries. C: Jevons only observed the effect; no opinion is given.",
   "Separate what a person observed from what they wanted. The passage reports only the observation.",
   "অনুচ্ছেদ থেকে কী অনুমান করা যায়? দক্ষতা সবসময় মোট ব্যবহার কমায় না, এবং rebound effect খাতভেদে ভিন্ন হতে পারে।", multi=True)

passage("P10", [[
 "An unreliable narrator is usually defined as one whose account the reader has reason to doubt.",
 "The definition sounds simple, but it hides a difficulty: doubt requires a standard.",
 "Readers judge a narrator unreliable by comparing the narration with what they believe about the world, about human motives, and about how stories normally work.",
 "Two readers with different beliefs may therefore disagree about whether the same narrator can be trusted.",
 "Some critics conclude that unreliability lies in the reader rather than in the text.",
 "This goes too far.",
 "Authors can and do plant clues, such as contradictions between a narrator's claims and the events the narrator describes, that almost any attentive reader will notice."]],
 "সারসংক্ষেপ: 'অবিশ্বস্ত কথক' মানে এমন কথক যার বর্ণনায় পাঠকের সন্দেহের কারণ আছে। কিন্তু সন্দেহ করতে একটি মানদণ্ড লাগে, আর পাঠকরা নিজেদের বিশ্বাস দিয়ে বিচার করেন; তাই ভিন্ন পাঠক ভিন্ন সিদ্ধান্তে আসতে পারেন। কিছু সমালোচক বলেন অবিশ্বস্ততা পাঠকের মধ্যে, লেখায় নয়। লেখক বলেন এটি বাড়াবাড়ি, কারণ লেখকরা ইচ্ছাকৃত সূত্র রাখেন (যেমন কথকের দাবি ও ঘটনার অমিল) যা প্রায় সব মনোযোগী পাঠক ধরতে পারেন।")
rc("P10", "The author regards the conclusion of \"some critics\" as",
   ["correct and important", "overstated", "irrelevant to literature", "proven by the definition", "a matter of taste only"], [1], 2,
   "'This goes too far.' The author thinks the critics have a point but push it too far: <b>overstated</b>.",
   "Look for short evaluative sentences like 'This goes too far'; they reveal the author's view.",
   "'কিছু সমালোচক' এর সিদ্ধান্তকে লেখক কীভাবে দেখেন? অতিরঞ্জিত (overstated) হিসেবে।")
rc("P10", "The \"difficulty\" mentioned in the second sentence refers to the fact that",
   ["many novels have more than one narrator",
    "judging a narrator unreliable depends on the reader's own standards",
    "authors rarely plant clues",
    "readers seldom notice contradictions",
    "the definition of a narrator is unclear"], [1], 2,
   "After the colon: 'doubt requires a standard', and readers use their own beliefs as the standard.",
   "The answer is usually right next to the word in question, often after a colon.",
   "দ্বিতীয় বাক্যের 'অসুবিধা' কী? কথককে অবিশ্বস্ত বলা পাঠকের নিজস্ব মানদণ্ডের উপর নির্ভর করে।")
rc("P10", "The author mentions \"contradictions between a narrator's claims and the events the narrator describes\" primarily to",
   ["give an example of evidence in the text that does not depend heavily on readers' beliefs",
    "show that all narrators are unreliable",
    "support the critics' conclusion",
    "explain why readers disagree",
    "define the term 'narrator'"], [0], 3,
   "These clues are noticed by 'almost any attentive reader', so they are in the text, not in the reader. This answers the critics.",
   "C reverses the purpose: the example is used AGAINST the critics.",
   "কথকের দাবি ও ঘটনার অমিলের উল্লেখ কেন? এমন প্রমাণের উদাহরণ দিতে যা লেখার মধ্যেই আছে, পাঠকের বিশ্বাসের উপর বেশি নির্ভর করে না।")

# --- Short argument (critical reasoning) questions: each is its own one-paragraph passage ---
def cr(pid, text, bn_text, q, opts, ans, diff, solve, expl, bn):
    passage(pid, [[text]], bn_text)
    rc(pid, q, opts, ans, diff, solve, expl, bn)

cr("A1", "City X installed brighter streetlights in its downtown district last year. Since then, reported nighttime burglaries downtown have fallen by 30 percent. The city council concludes that brighter lighting deters burglary and plans to install the new lights throughout the city.",
   "শহর X গত বছর ডাউনটাউনে উজ্জ্বল বাতি লাগিয়েছে; এরপর রাতের চুরি 30% কমেছে। কাউন্সিল সিদ্ধান্ত নিয়েছে উজ্জ্বল বাতি চুরি ঠেকায়, তাই সারা শহরে লাগাবে।",
   "Which of the following, if true, most seriously weakens the council's conclusion?",
   ["Residents of other districts have asked for brighter lights.",
    "During the same year, the city doubled police patrols in the downtown district but not elsewhere.",
    "Brighter streetlights use less electricity than the old ones.",
    "Burglaries in the downtown district had been rising for five years before the lights were installed.",
    "Most burglaries in the city happen at night."], [1], 1,
   "Doubled patrols give another cause for the fall in burglaries. The lights may not be the reason.",
   "To weaken a cause-and-effect claim, look for an alternative cause that happened at the same time.",
   "কাউন্সিলের সিদ্ধান্তকে সবচেয়ে বেশি দুর্বল করে কোনটি? একই সময়ে ডাউনটাউনে পুলিশ টহল দ্বিগুণ করা হয়েছিল (বিকল্প কারণ)।")
cr("A2", "A university reports that its new tutoring program raised students' grades: students who used the program earned higher grades last semester than students who did not.",
   "একটি বিশ্ববিদ্যালয় বলছে তাদের নতুন টিউটরিং প্রোগ্রাম গ্রেড বাড়িয়েছে, কারণ যারা প্রোগ্রাম ব্যবহার করেছে তাদের গ্রেড বেশি।",
   "Which of the following, if true, most strengthens the university's claim?",
   ["The program was free for all students.",
    "Before the program began, the students who later used it had grades similar to those of students who did not.",
    "Tutors in the program were graduate students.",
    "Students who used the program reported that they enjoyed it.",
    "Some students who did not use the program also earned high grades."], [1], 2,
   "If the two groups started equal, the later difference is more likely due to the program, not to better students choosing to join.",
   "Self-selection is a common flaw: motivated students may join programs. Removing it strengthens the claim.",
   "দাবিটিকে সবচেয়ে বেশি শক্তিশালী করে: প্রোগ্রাম শুরুর আগে দুই দলের গ্রেড একই রকম ছিল।")
cr("A3", "Although the number of new cars sold in Country Y rose sharply last year, total gasoline consumption in Country Y fell.",
   "দেশ Y এ গত বছর নতুন গাড়ি বিক্রি অনেক বেড়েছে, তবুও মোট পেট্রোল ব্যবহার কমেছে।",
   "Which of the following, if true, best explains the apparent discrepancy?",
   ["Gasoline prices in Country Y rose slightly last year.",
    "Most of the new cars were electric or highly fuel-efficient models that replaced older, less efficient cars.",
    "Country Y imports most of its gasoline.",
    "Car sales also rose in neighboring countries.",
    "Many people in Country Y own more than one car."], [1], 1,
   "If new cars replaced old gas-heavy cars and used little or no gasoline, more cars can mean less gasoline.",
   "For paradox questions, find a fact that makes BOTH statements true together.",
   "আপাত বৈপরীত্য কোনটি ব্যাখ্যা করে? নতুন গাড়িগুলোর বেশিরভাগ বৈদ্যুতিক বা জ্বালানি-সাশ্রয়ী, যা পুরোনো গাড়ির জায়গা নিয়েছে।")
cr("A4", "Professor: Students who take notes by hand remember more of a lecture than students who type their notes. Therefore, banning laptops in my lecture hall will improve how much my students remember.",
   "অধ্যাপক: হাতে নোট নেওয়া ছাত্ররা টাইপ করা ছাত্রদের চেয়ে বেশি মনে রাখে। তাই আমার ক্লাসে ল্যাপটপ নিষিদ্ধ করলে ছাত্রদের মনে রাখা বাড়বে।",
   "The professor's argument depends on which of the following assumptions?",
   ["Most students prefer to type their notes.",
    "Students who are not allowed laptops will take notes by hand rather than take no notes at all.",
    "Handwritten notes are always neater than typed notes.",
    "Laptops are expensive.",
    "Some students already take notes by hand."], [1], 2,
   "If students without laptops simply stop taking notes, memory may not improve. The argument needs them to switch to handwriting.",
   "Negation test: if B were false (students take no notes), the conclusion falls apart. So B is the assumption.",
   "অধ্যাপকের যুক্তি কোন অনুমানের উপর নির্ভর করে? ল্যাপটপ না থাকলে ছাত্ররা নোট নেওয়া বন্ধ না করে হাতে লিখবে।")
cr("A5", "A study found that people who drink green tea every day have lower rates of heart disease than people who do not. The researchers concluded that green tea protects against heart disease.",
   "একটি গবেষণায় দেখা গেছে যারা প্রতিদিন গ্রিন টি পান করে তাদের হৃদরোগ কম। গবেষকরা সিদ্ধান্ত নিলেন গ্রিন টি হৃদরোগ থেকে রক্ষা করে।",
   "Which of the following, if true, most seriously weakens the researchers' conclusion?",
   ["Green tea contains several antioxidants.",
    "People who drink green tea every day are also much more likely to exercise regularly and eat a low-fat diet.",
    "Black tea is more popular than green tea.",
    "The study included both men and women.",
    "Heart disease is a leading cause of death."], [1], 1,
   "Exercise and diet are other causes that could explain lower heart disease. Correlation is not causation.",
   "Look for a third factor that is linked to both the 'cause' and the 'effect'.",
   "গবেষকদের সিদ্ধান্ত দুর্বল করে: যারা গ্রিন টি পান করে তারা বেশি ব্যায়াম করে ও কম চর্বিযুক্ত খাবার খায় (অন্য কারণ)।")
cr("A6", "Every member of the chess club also belongs to the math club. Some members of the math club belong to the drama club. No member of the drama club is on the debate team.",
   "দাবা ক্লাবের সব সদস্য গণিত ক্লাবেরও সদস্য। গণিত ক্লাবের কিছু সদস্য নাট্য ক্লাবে আছে। নাট্য ক্লাবের কেউ বিতর্ক দলে নেই।",
   "If the statements above are true, which of the following must also be true?",
   ["Some members of the chess club belong to the drama club.",
    "No member of the chess club is on the debate team.",
    "Some members of the math club are not on the debate team.",
    "All members of the math club belong to the chess club.",
    "Some members of the debate team belong to the math club."], [2], 3,
   "Some math members are in drama, and no drama member is on debate. So those math members are not on debate. C must be true.",
   "A, B, and E might be true but are not forced. 'Must be true' needs a chain with no gaps.",
   "উপরের বক্তব্য সত্য হলে কোনটি অবশ্যই সত্য? গণিত ক্লাবের কিছু সদস্য বিতর্ক দলে নেই (যারা নাট্য ক্লাবে আছে)।")
cr("A7", "Hospital X has a higher death rate among its patients than Hospital Y, yet most medical experts rate Hospital X as the better hospital.",
   "হাসপাতাল X এ রোগীর মৃত্যুহার হাসপাতাল Y এর চেয়ে বেশি, তবুও বেশিরভাগ বিশেষজ্ঞ X কে ভালো হাসপাতাল মনে করেন।",
   "Which of the following, if true, best resolves the apparent paradox?",
   ["Hospital X is larger than Hospital Y.",
    "Hospital X treats most of the region's critically ill patients, while Hospital Y treats mainly routine cases.",
    "Hospital Y has newer buildings.",
    "Doctors at Hospital X earn higher salaries.",
    "Hospital Y is located in a city center."], [1], 1,
   "Sicker patients die more often even with better care. So a higher death rate can come from harder cases, not worse care.",
   "Comparing raw rates between groups that differ in a hidden way is a classic trap.",
   "আপাত বৈপরীত্যের সমাধান: হাসপাতাল X অঞ্চলের বেশিরভাগ গুরুতর রোগীর চিকিৎসা করে, Y মূলত সাধারণ রোগী দেখে।")
cr("A8", "Some economists argue that raising the minimum wage reduces employment. <b>In several regions that raised the minimum wage, employment did not fall.</b> However, this does not settle the matter, since <b>those regions were experiencing strong economic growth at the time.</b>",
   "কিছু অর্থনীতিবিদ বলেন ন্যূনতম মজুরি বাড়ালে কর্মসংস্থান কমে। প্রথম মোটা অংশ: যেসব অঞ্চলে মজুরি বাড়ানো হয়েছে সেখানে কর্মসংস্থান কমেনি। দ্বিতীয় মোটা অংশ: ওই অঞ্চলগুলোতে তখন শক্তিশালী অর্থনৈতিক প্রবৃদ্ধি চলছিল।",
   "In the argument above, the two portions in <b>boldface</b> play which of the following roles?",
   ["The first is the conclusion; the second supports it.",
    "The first is evidence that appears to count against the economists' claim; the second is a consideration that weakens the force of that evidence.",
    "The first supports the economists' claim; the second contradicts it.",
    "Both are evidence for the economists' claim.",
    "The first is an assumption; the second is the conclusion."], [1], 3,
   "Employment not falling seems to refute the economists. Strong growth could have hidden a negative effect, so it weakens that evidence.",
   "For boldface questions, label each part (claim, evidence, counter-evidence) before reading the choices.",
   "মোটা অক্ষরের দুই অংশের ভূমিকা: প্রথমটি অর্থনীতিবিদদের দাবির বিরুদ্ধে প্রমাণ মনে হয়; দ্বিতীয়টি সেই প্রমাণের জোর কমায়।")
cr("A9", "Company Z plans to cut its office heating costs by switching to a four-day work week and closing its offices on Fridays.",
   "কোম্পানি Z চার দিনের কর্মসপ্তাহ চালু করে শুক্রবার অফিস বন্ধ রেখে গরম রাখার খরচ কমাতে চায়।",
   "Which of the following, if true, most strongly supports the prediction that the plan will reduce heating costs?",
   ["Employees prefer a four-day work week.",
    "Most of the company's heating costs come from heating the offices during working hours, and the heating can be turned off when the offices are closed.",
    "Heating costs have risen in recent years.",
    "Some employees will work from home on Fridays.",
    "The company's offices are in a cold climate."], [1], 2,
   "The plan only saves money if heating can be cut on the closed day. B confirms this.",
   "A plan works only if its key mechanism works. Find the choice that confirms the mechanism.",
   "পরিকল্পনাটি খরচ কমাবে, এটি সবচেয়ে বেশি সমর্থন করে: বেশিরভাগ খরচ কর্মঘণ্টায় হয় এবং অফিস বন্ধ থাকলে হিটার বন্ধ রাখা যায়।")
cr("A10", "Ninety percent of the people surveyed at a city gym said that exercise is very important to them. Therefore, most people in the city consider exercise very important.",
   "শহরের একটি জিমে জরিপ করা মানুষের 90% বলেছে ব্যায়াম তাদের কাছে খুব গুরুত্বপূর্ণ। তাই শহরের বেশিরভাগ মানুষ ব্যায়ামকে খুব গুরুত্বপূর্ণ মনে করে।",
   "Which of the following best describes the flaw in the argument?",
   ["It uses a sample that is unlikely to represent the city's population.",
    "It assumes that exercise is good for health.",
    "It confuses a cause with an effect.",
    "It relies on the opinion of an expert.",
    "It uses the word 'important' in two different senses."], [0], 1,
   "People at a gym are more likely to value exercise than average people. The sample is biased.",
   "Check every survey argument: WHO was asked? Is that group like the whole population?",
   "যুক্তির ত্রুটি: নমুনাটি (জিমে আসা মানুষ) শহরের সব মানুষের প্রতিনিধিত্ব করে না।")

assert len(VERBAL) == 100, len(VERBAL)
