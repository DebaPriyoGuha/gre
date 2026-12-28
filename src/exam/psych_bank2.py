"""GRE Psychology tests 2-10: applied scenario questions (hand-written) and generated statistics questions.
Scenario tuple: (area, question, right, [4 wrong], why)."""
import random
from fractions import Fraction

SCEN = [
 ("Biological", "After a stroke, a patient speaks slowly with great effort, leaving out small words, but understands speech well. The damage is most likely in", "Broca's area", ["Wernicke's area", "the occipital lobe", "the cerebellum", "the hippocampus"], "Effortful, non-fluent speech with good comprehension is Broca's aphasia."),
 ("Biological", "A patient with damage to the right parietal lobe shaves only the right side of his face and eats food only from the right side of the plate. This is", "hemispatial neglect", ["prosopagnosia", "anterograde amnesia", "Broca's aphasia", "blindsight"], "Right parietal damage often causes neglect of the left side of space."),
 ("Biological", "A man drinks heavily for years and develops severe memory loss and confabulation. The most likely cause is a deficiency of", "thiamine (vitamin B1)", ["vitamin C", "iron", "vitamin D", "calcium"], "Korsakoff syndrome results from thiamine deficiency."),
 ("Biological", "A rat with a lesion of the lateral hypothalamus is most likely to", "stop eating and lose weight", ["overeat and gain weight", "lose its sense of smell", "become unable to sleep", "lose all fear"], "The lateral hypothalamus is linked to starting eating."),
 ("Biological", "A person can point to objects in a blind part of the visual field while insisting they see nothing. This is called", "blindsight", ["neglect", "agnosia", "synesthesia", "change blindness"], "Visual processing outside V1 can guide action without awareness."),
 ("Biological", "A drug that binds to a receptor and blocks the neurotransmitter from acting is", "an antagonist", ["an agonist", "a reuptake inhibitor", "an enzyme", "a hormone"], "Antagonists block receptor activation."),
 ("Biological", "Shining a light in a dark room activates the eye's rods, but people cannot name colors. This is because rods", "contain only one type of photopigment", ["are found only in the fovea", "do not connect to the brain", "respond only to red light", "need bright light to work"], "With a single pigment, rods cannot compare wavelengths."),
 ("Biological", "When someone stares at a red square and then looks at a white wall, they see a green square. This is best explained by", "opponent-process theory", ["trichromatic theory", "place theory", "frequency theory", "gate-control theory"], "Red-green opponent cells rebound after fatigue."),
 ("Biological", "Rubbing an injured elbow seems to reduce the pain. The theory that best explains this is", "gate-control theory", ["opponent-process theory", "place theory", "James-Lange theory", "drive-reduction theory"], "Touch signals can close a spinal 'gate' for pain."),
 ("Biological", "A person deprived of REM sleep for several nights is allowed to sleep normally. Most likely, they will show", "REM rebound, with more REM than usual", ["no REM sleep for a week", "only stage N1 sleep", "less total sleep than usual", "immediate narcolepsy"], "The body makes up for lost REM."),
 ("Biological", "Identical twins raised apart have IQ scores that correlate strongly. This finding mainly suggests", "a genetic influence on IQ", ["that environment has no effect", "that IQ tests are invalid", "that twins share the same schools", "that IQ is fixed at birth"], "Similarity despite different homes points to genes."),
 ("Biological", "A hiker sees a snake, her heart races, and she then feels afraid. This sequence best fits", "the James-Lange theory", ["the Cannon-Bard theory", "the two-factor theory", "the Yerkes-Dodson law", "drive-reduction theory"], "Bodily change comes first, then the feeling."),
 ("Biological", "Lowering the amount of sodium outside a neuron would most directly make it harder to", "produce an action potential", ["release potassium", "keep the resting potential", "build myelin", "grow dendrites"], "The rising phase depends on sodium flowing in."),
 ("Biological", "In a patient whose corpus callosum has been cut, an object is placed in the left hand out of sight. The patient will most likely", "be unable to name it but able to choose it by touch with the left hand", ["name it at once", "be unable to feel it", "draw it with the right hand", "forget it immediately"], "The left hand reports to the right hemisphere, which usually cannot speak."),
 ("Cognitive", "A child bitten by a large dog now fears all dogs, even small ones. This is an example of", "stimulus generalization", ["stimulus discrimination", "extinction", "spontaneous recovery", "habituation"], "The fear spreads to similar stimuli."),
 ("Cognitive", "A teenager cleans her room so that her parents will stop nagging her. Her cleaning is maintained by", "negative reinforcement", ["positive reinforcement", "positive punishment", "negative punishment", "extinction"], "Removing an unpleasant stimulus increases the behavior."),
 ("Cognitive", "A worker is paid for every 20 shirts sewn. This is a", "fixed-ratio schedule", ["variable-ratio schedule", "fixed-interval schedule", "variable-interval schedule", "continuous schedule"], "A set number of responses earns the reward."),
 ("Cognitive", "Checking email, which brings new messages at unpredictable times, is reinforced on a", "variable-interval schedule", ["fixed-ratio schedule", "fixed-interval schedule", "variable-ratio schedule", "continuous schedule"], "Reward depends on time passing unpredictably."),
 ("Cognitive", "After learning Spanish, a student finds it harder to recall the French words she learned earlier. This is", "retroactive interference", ["proactive interference", "decay", "source amnesia", "encoding failure"], "New learning disrupts old memories."),
 ("Cognitive", "A student studies in a quiet room and later takes the exam in the same room, recalling more. This illustrates", "encoding specificity (context-dependent memory)", ["the spacing effect", "the serial position effect", "retroactive interference", "chunking"], "Matching context provides retrieval cues."),
 ("Cognitive", "People remember 'FBI-CIA-USA' more easily than 'F-B-I-C-I-A-U-S-A' as separate letters. This is due to", "chunking", ["priming", "rehearsal only", "interference", "the recency effect"], "Letters are grouped into familiar units."),
 ("Cognitive", "After hearing many news stories about plane crashes, a man thinks flying is more dangerous than driving. He is using", "the availability heuristic", ["the representativeness heuristic", "anchoring", "an algorithm", "functional fixedness"], "Vivid examples come to mind easily."),
 ("Cognitive", "A person who cannot think of using a coin as a screwdriver is showing", "functional fixedness", ["confirmation bias", "a mental set", "anchoring", "belief perseverance"], "The coin is seen only as money."),
 ("Cognitive", "Patients are more willing to have surgery described as having a '90 percent survival rate' than a '10 percent death rate'. This is", "the framing effect", ["the availability heuristic", "base-rate neglect", "anchoring", "the sunk cost fallacy"], "Same facts, different wording."),
 ("Cognitive", "In a study, people who saw a film of a car crash and were asked how fast the cars 'smashed' later reported broken glass that was not there. This illustrates", "the misinformation effect", ["proactive interference", "the testing effect", "source amnesia only", "flashbulb memory"], "Loftus and Palmer showed wording changes memory."),
 ("Cognitive", "A participant presses a key faster to 'nurse' after first seeing 'doctor'. This is evidence of", "semantic priming", ["chunking", "proactive interference", "the primacy effect", "habituation"], "Related concepts are activated."),
 ("Cognitive", "A rat that wandered a maze without food later runs it quickly once food is placed at the end. This shows", "latent learning", ["insight learning", "shaping", "classical conditioning", "habituation"], "Tolman's rats had formed a cognitive map."),
 ("Cognitive", "A person becomes nauseous after eating shrimp and later avoids shrimp, though the illness was caused by a virus. This is", "conditioned taste aversion", ["operant extinction", "habituation", "stimulus discrimination", "latent learning"], "One pairing with illness is enough."),
 ("Cognitive", "A participant can report any one row of a briefly flashed 3 x 4 letter grid if cued right after it disappears. This finding supports", "a brief visual sensory memory (iconic memory)", ["unlimited short-term memory", "the levels-of-processing view", "the recency effect", "proactive interference"], "Sperling's partial-report results."),
 ("Cognitive", "Students who quiz themselves remember more a week later than students who reread the same material. This is", "the testing effect", ["the spacing effect", "the primacy effect", "state-dependent memory", "chunking"], "Retrieval practice strengthens memory."),
 ("Cognitive", "In a 'shadowing' task, participants repeat a message in one ear and later cannot report what was said in the other ear. This supports", "selective attention models such as Broadbent's filter", ["unlimited attention capacity", "iconic memory", "feature integration only", "signal detection theory"], "Dichotic listening shows little processing of the unattended ear."),
 ("Cognitive", "A radiologist sets a low criterion and reports a tumor whenever there is any doubt. Compared with a stricter colleague, she will have more", "false alarms", ["misses", "correct rejections", "lower sensitivity", "lower hit rate"], "A liberal criterion raises hits and false alarms."),
 ("Social", "Students who wrote an essay supporting a tuition increase for low pay later favored the increase more than students paid well. This is best explained by", "cognitive dissonance theory", ["self-serving bias", "social facilitation", "the mere exposure effect", "groupthink"], "Insufficient justification leads to attitude change."),
 ("Social", "A salesperson first asks a customer to sign a petition, then later asks for a donation. The technique is", "foot-in-the-door", ["door-in-the-face", "low-ball", "that's-not-all", "reciprocity"], "A small request first."),
 ("Social", "Many people hear a cry for help from an apartment, but no one calls the police because each assumes someone else will. This illustrates", "diffusion of responsibility", ["social loafing", "groupthink", "deindividuation", "reactance"], "Responsibility spreads across bystanders."),
 ("Social", "A student says she failed an exam because the questions were unfair but that her friend failed because he is lazy. This shows", "the actor-observer bias", ["the false consensus effect", "the spotlight effect", "the halo effect", "the just-world hypothesis"], "Situation for self, traits for others."),
 ("Social", "A cyclist races faster when riding with others than when riding alone. This is", "social facilitation", ["social loafing", "deindividuation", "group polarization", "conformity"], "Others' presence improves well-learned performance."),
 ("Social", "Members of a tug-of-war team each pull less hard than they do alone. This is", "social loafing", ["social facilitation", "groupthink", "reactance", "obedience"], "Individual effort drops in groups."),
 ("Social", "After a group discussion, people who were mildly in favor of a risky plan become strongly in favor. This is", "group polarization", ["groupthink", "deindividuation", "the bystander effect", "minority influence"], "Discussion strengthens initial leanings."),
 ("Social", "A woman performs worse on a math test after being reminded that 'women are bad at math'. This is", "stereotype threat", ["a self-serving bias", "the overjustification effect", "reactance", "learned helplessness"], "Worry about confirming a stereotype."),
 ("Social", "A child who loved drawing loses interest after being paid for each picture. This is", "the overjustification effect", ["cognitive dissonance", "reactance", "the Premack principle", "learned helplessness"], "External rewards undermine intrinsic motivation."),
 ("Social", "A participant agrees with a group that a clearly shorter line is longest, though privately he knows it is wrong. His behavior reflects", "normative social influence", ["informational social influence", "obedience", "minority influence", "internalization"], "He conforms to fit in, as in Asch's studies."),
 ("Social", "Rival groups of boys at a camp began to cooperate after working together to fix the camp's water supply. This illustrates", "superordinate goals", ["the contact hypothesis without goals", "group polarization", "the jigsaw technique only", "deindividuation"], "Sherif's Robbers Cave study."),
 ("Social", "Told not to read a book, teenagers become more eager to read it. This illustrates", "reactance", ["cognitive dissonance", "the mere exposure effect", "foot-in-the-door", "obedience"], "Threats to freedom increase desire."),
 ("Social", "Fans in masks at a crowded stadium behave more aggressively than they would alone. This is best explained by", "deindividuation", ["social loafing", "groupthink", "social facilitation", "the bystander effect"], "Anonymity reduces self-restraint."),
 ("Social", "A jury member says, 'She was robbed because she walked home alone at night; she should have known better.' This reflects", "the just-world hypothesis", ["the actor-observer bias", "the false consensus effect", "the spotlight effect", "reactance"], "Belief that people get what they deserve leads to blaming victims."),
 ("Developmental", "A 4-year-old says a tall thin glass holds more juice than a short wide one, even after watching it being poured. The child lacks", "conservation", ["object permanence", "theory of mind", "assimilation", "attachment"], "Typical of the preoperational stage."),
 ("Developmental", "An 8-month-old searches for a toy after it is hidden under a blanket. The infant shows", "object permanence", ["conservation", "egocentrism", "formal operations", "centration"], "Objects exist even when out of sight."),
 ("Developmental", "A 3-year-old picks a toy truck as a birthday gift for her mother because she likes trucks herself. This shows", "egocentrism", ["conservation", "animism only", "theory of mind", "reversibility"], "She assumes others share her view."),
 ("Developmental", "A child calls a cow a 'doggie' because it has four legs. This is", "assimilation", ["accommodation", "conservation", "egocentrism", "reversibility"], "A new animal is fit into an existing schema."),
 ("Developmental", "A child learns that a horse is not a big dog and forms a new category. This is", "accommodation", ["assimilation", "centration", "animism", "habituation"], "The schema changes to fit new information."),
 ("Developmental", "A child can solve a puzzle only when a parent gives hints, which are slowly reduced as the child improves. This illustrates", "scaffolding", ["conservation", "imprinting", "egocentrism", "assimilation"], "Vygotsky's guided support."),
 ("Developmental", "In the Strange Situation, an infant barely reacts when the mother leaves and ignores her when she returns. This is", "insecure-avoidant attachment", ["secure attachment", "insecure-resistant attachment", "disorganized attachment", "stranger anxiety"], "Ainsworth's avoidant pattern."),
 ("Developmental", "A 2-year-old says 'more milk' and 'daddy go'. This is", "telegraphic speech", ["babbling", "holophrases", "overregularization", "cooing"], "Two-word utterances without function words."),
 ("Developmental", "A 4-year-old says 'I runned' and 'two mouses'. This is", "overregularization", ["overextension", "telegraphic speech", "fast mapping", "babbling"], "Applying grammar rules too widely."),
 ("Developmental", "A teenager commits to a career her parents chose without exploring other options. Marcia would call this", "identity foreclosure", ["identity achievement", "identity moratorium", "identity diffusion", "role confusion"], "Commitment without exploration."),
 ("Developmental", "A researcher compares memory in 20-, 40- and 60-year-olds tested in the same year. A drawback of this design is", "cohort effects", ["high attrition", "practice effects", "very long duration", "lack of age groups"], "Cross-sectional designs confound age with generation."),
 ("Developmental", "Ducklings follow the first moving object they see after hatching, even a person. This is", "imprinting", ["operant conditioning", "habituation", "insight", "object permanence"], "Lorenz's geese followed him."),
 ("Developmental", "A child thinks a story character will look for chocolate where it really is, not where the character last saw it. The child has not yet developed", "theory of mind", ["object permanence", "conservation", "attachment", "fine motor skills"], "She fails the false-belief task."),
 ("Developmental", "Infant monkeys spent most time clinging to a soft cloth mother even though a wire mother provided milk. This shows the importance of", "contact comfort", ["food in attachment", "imprinting", "object permanence", "stranger anxiety"], "Harlow's studies."),
 ("Developmental", "Parents who set clear rules, explain them and are warm and responsive are using", "authoritative parenting", ["authoritarian parenting", "permissive parenting", "uninvolved parenting", "helicopter parenting"], "Baumrind's most adaptive style."),
 ("Clinical", "A man believes that a famous singer is secretly in love with him, though they have never met. He has no other symptoms. The most likely diagnosis is", "delusional disorder", ["schizophrenia", "bipolar I disorder", "narcissistic personality disorder", "obsessive-compulsive disorder"], "A non-bizarre delusion without other psychotic symptoms."),
 ("Clinical", "A woman washes her hands 50 times a day because she fears germs, and she knows the fear is excessive. The best-supported treatment is", "exposure and response prevention", ["free association", "client-centered therapy", "electroconvulsive therapy", "flooding with a fake cure"], "ERP is the first-line psychological treatment for OCD."),
 ("Clinical", "A soldier has nightmares, flashbacks and avoids reminders of combat for months after returning. The diagnosis is most likely", "posttraumatic stress disorder", ["generalized anxiety disorder", "panic disorder", "specific phobia", "schizophrenia"], "Intrusions and avoidance after trauma."),
 ("Clinical", "A patient taking haloperidol for years develops involuntary movements of the lips and tongue. This side effect is", "tardive dyskinesia", ["serotonin syndrome", "lithium toxicity", "a manic episode", "catatonia"], "Linked to long-term dopamine blockade."),
 ("Clinical", "A therapist helps a client relax and then imagine a series of increasingly frightening scenes involving spiders. This technique is", "systematic desensitization", ["flooding", "aversive conditioning", "free association", "token economy"], "Relaxation paired with a fear hierarchy."),
 ("Clinical", "A client says, 'I failed one quiz, so I'm a complete failure.' A cognitive therapist would call this", "overgeneralization", ["sublimation", "projection", "transference", "reaction formation"], "Beck's cognitive distortions include overgeneralization."),
 ("Clinical", "A man angry at his boss comes home and yells at his dog. This defense mechanism is", "displacement", ["projection", "sublimation", "denial", "reaction formation"], "Redirecting the impulse to a safer target."),
 ("Clinical", "A person who dislikes a coworker becomes excessively friendly toward him. This defense mechanism is", "reaction formation", ["displacement", "projection", "rationalization", "regression"], "Acting opposite to one's true feelings."),
 ("Clinical", "A patient's speech jumps between unrelated topics: 'I went to the store, the moon is cheese, my sister flies.' This is an example of", "disorganized speech", ["a delusion", "a hallucination", "avolition", "flat affect"], "A positive symptom of schizophrenia."),
 ("Clinical", "A young woman eats very little, exercises excessively and sees herself as fat although she is underweight. The diagnosis is most likely", "anorexia nervosa", ["bulimia nervosa", "binge-eating disorder", "body dysmorphic disorder", "major depressive disorder"], "Restriction, low weight and fear of weight gain."),
 ("Clinical", "A man has had three weeks of sadness, poor sleep, loss of interest and thoughts of worthlessness, with no history of mania. The diagnosis is most likely", "major depressive disorder", ["bipolar II disorder", "cyclothymic disorder", "persistent depressive disorder", "generalized anxiety disorder"], "Two or more weeks of depressive symptoms."),
 ("Clinical", "A person feels sudden intense fear with a pounding heart and shortness of breath that peaks within minutes, and then worries about the next attack. The diagnosis is most likely", "panic disorder", ["generalized anxiety disorder", "specific phobia", "social anxiety disorder", "PTSD"], "Recurrent unexpected attacks plus worry."),
 ("Clinical", "A therapist offers unconditional positive regard and reflects the client's feelings without giving advice. The approach is", "client-centered therapy", ["psychoanalysis", "behavior therapy", "rational emotive behavior therapy", "dialectical behavior therapy"], "Rogers's humanistic approach."),
 ("Clinical", "In psychiatric wards, patients earn points for making their beds that can be exchanged for privileges. This is", "a token economy", ["systematic desensitization", "flooding", "aversion therapy", "free association"], "Secondary reinforcers shape behavior."),
 ("Clinical", "People who believe their grades depend mainly on luck and the teacher have", "an external locus of control", ["an internal locus of control", "high self-efficacy", "a growth mindset", "low neuroticism"], "Rotter's concept."),
 ("Measurement and Methods", "A researcher finds that ice cream sales and drownings rise together. The most likely explanation is", "a third variable such as hot weather", ["ice cream causes drowning", "drowning causes ice cream sales", "a Type II error", "random assignment"], "Correlation does not prove causation."),
 ("Measurement and Methods", "To test a new teaching method, students are randomly assigned to the new or old method. Random assignment mainly protects", "internal validity", ["external validity", "reliability", "content validity", "face validity"], "It equalizes groups on other variables."),
 ("Measurement and Methods", "Participants guess the hypothesis of a study and change their behavior to help the researcher. This is a problem of", "demand characteristics", ["attrition", "regression to the mean", "a ceiling effect", "low power"], "Cues reveal the hypothesis."),
 ("Measurement and Methods", "A new depression scale gives very similar scores when the same people take it two weeks apart. The scale has high", "test-retest reliability", ["content validity", "predictive validity", "inter-rater reliability", "face validity"], "Consistency over time."),
 ("Measurement and Methods", "A researcher increases the sample size of a study, keeping everything else the same. This will most likely", "increase statistical power", ["increase the Type I error rate", "decrease power", "change the alpha level", "remove the need for random assignment"], "Larger samples make real effects easier to detect."),
 ("Measurement and Methods", "In a study of a new drug, neither the patients nor the doctors rating improvement know who received the drug. This is", "a double-blind procedure", ["a single-blind procedure", "counterbalancing", "a quasi-experiment", "a case study"], "Both sides are unaware of the condition."),
 ("Measurement and Methods", "Students with the lowest scores on a first test, chosen for tutoring, score higher on a second test even without help. This may reflect", "regression to the mean", ["a practice ceiling", "a Type I error", "demand characteristics", "a cohort effect"], "Extreme scores tend to move toward the average."),
 ("Measurement and Methods", "A researcher studies one patient with a rare brain injury in great detail. This method is", "a case study", ["an experiment", "a survey", "a longitudinal panel", "a meta-analysis"], "In-depth study of a single person."),
 ("Measurement and Methods", "A study finds a correlation of r = -0.75 between hours of TV and grades. This means", "more TV is strongly associated with lower grades", ["TV causes lower grades", "there is no relationship", "more TV is linked to higher grades", "75 percent of students watch TV"], "A strong negative correlation, not proof of cause."),
 ("Measurement and Methods", "Before taking part, participants are told about the procedures and risks and agree to participate. This is", "informed consent", ["debriefing", "deception", "confidentiality", "random sampling"], "Required by ethics codes."),
 ("Measurement and Methods", "A researcher observes children's play in a park without interfering. This is", "naturalistic observation", ["a laboratory experiment", "a case study", "a survey", "a quasi-experiment"], "Behavior is recorded in its natural setting."),
]


def _opts(right, wrongs):
    return [str(right)] + [str(w) for w in wrongs]


def stats_items(n, seed="psy-stats"):
    rnd = random.Random(seed); out = []; seen = set()
    def num(v):
        if isinstance(v, float) and v.is_integer(): return str(int(v))
        return str(v)
    def add(q, right, wrongs, why):
        right, wrongs = num(right), [num(w) for w in wrongs]
        if q in seen or len(set(map(str, [right] + wrongs))) < 5: return
        seen.add(q); out.append(("Measurement and Methods", q, str(right), [str(w) for w in wrongs], why))
    gens = []
    def z():
        m = rnd.choice([50, 60, 70, 80, 100]); s = rnd.choice([5, 8, 10, 12, 15]); k = rnd.choice([-2, -1.5, -1, 0.5, 1, 1.5, 2, 2.5])
        x = m + k * s; x = int(x) if x == int(x) else x
        add(f"On a test with a mean of {m} and a standard deviation of {s}, what is the z-score for a raw score of {x}?", k, [-k, k + 1, k - 0.5, round(k * s / 10, 2) if k * s / 10 not in (k, -k) else k + 2], f"z = ({x} − {m}) / {s} = {num(k)}.")
    def pct():
        k, r = rnd.choice([(1, "about 68%"), (2, "about 95%"), (3, "about 99.7%")])
        add(f"In a normal distribution, roughly what percentage of scores lie within {k} standard deviation{'s' if k > 1 else ''} of the mean?", r, [x for x in ["about 34%", "about 50%", "about 68%", "about 95%", "about 99.7%", "about 84%"] if x != r][:4], "The 68-95-99.7 rule.")
    def iq():
        z, p = rnd.choice([(1, "about the 84th"), (-1, "about the 16th"), (2, "about the 98th"), (-2, "about the 2nd"), (0, "the 50th")])
        m, s = rnd.choice([(100, 15), (500, 100), (50, 10)])
        add(f"Scores are normally distributed with a mean of {m} and a standard deviation of {s}. A score of {m + z * s} falls at roughly which percentile?", p, [x for x in ["about the 2nd", "about the 16th", "the 50th", "about the 84th", "about the 98th", "about the 99.9th"] if x != p][:4], f"{m + z * s} is z = {z}; the normal curve gives {p} percentile.")
    def center():
        kind = rnd.choice(["median", "mean", "mode", "range"])
        while True:
            xs = sorted(rnd.sample(range(1, 30), 6)); xs.append(rnd.choice(xs)); xs.sort()
            if (sum(xs)) % 7 == 0: break
        mean = sum(xs) // 7; med = xs[3]; mode = max(set(xs), key=xs.count); rng = xs[-1] - xs[0]
        val = {"median": med, "mean": mean, "mode": mode, "range": rng}[kind]
        pool = [v for v in [med, mean, mode, rng, xs[2], xs[4], mean + 1, med + 2, rng - 1, xs[-1]] if v != val]
        wr = []
        for v in pool:
            if v not in wr: wr.append(v)
        lst = xs[:]; rnd.shuffle(lst)
        add(f"What is the {kind} of these scores: {', '.join(map(str, lst))}?", val, wr[:4], {"median": f"In order, the middle (4th) score is {med}.", "mean": f"The sum {sum(xs)} divided by 7 is {mean}.", "mode": f"{mode} appears most often.", "range": f"{xs[-1]} − {xs[0]} = {rng}."}[kind])
    def r2():
        r = rnd.choice([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, -0.4, -0.5, -0.6, -0.7, -0.8])
        v = round(r * r * 100)
        add(f"If the correlation between two variables is r = {r}, what percentage of the variance in one is explained by the other?", f"{v}%", [f"{round(abs(r) * 100)}%", f"{round(abs(r) * 50)}%", f"{min(99, v + 10)}%", f"{100 - v}%"], f"r squared = {r}² = {r * r:.2f}, or {v}%.")
    def dft():
        n1, n2 = rnd.randint(8, 40), rnd.randint(8, 40)
        add(f"An independent-samples t-test compares a group of {n1} with a group of {n2}. How many degrees of freedom does the test have?", n1 + n2 - 2, [n1 + n2, n1 + n2 - 1, n1 - 1, max(n1, n2) - 1], f"df = n₁ + n₂ − 2 = {n1 + n2 - 2}.")
    def dfc():
        r, c = rnd.randint(2, 5), rnd.randint(2, 5)
        add(f"A chi-square test of independence uses a table with {r} rows and {c} columns. How many degrees of freedom does it have?", (r - 1) * (c - 1), [r * c, r + c - 2, r * c - 1, (r - 1) + (c - 1) + 1], f"df = (rows − 1)(columns − 1) = {(r - 1) * (c - 1)}.")
    def se():
        n = rnd.choice([16, 25, 36, 49, 64, 100]); s = rnd.choice([4, 6, 8, 10, 12, 20])
        v = Fraction(s, int(n ** 0.5)); val = float(v)
        f = lambda x: (f"{x:.2f}".rstrip("0").rstrip("."))
        add(f"A sample of {n} scores has a standard deviation of {s}. What is the standard error of the mean?", f(val), [f(s / n), f(s), f(val * 2), f(s * n ** 0.5)], f"SE = s / √n = {s} / {int(n ** 0.5)} = {f(val)}.")
    def tscore():
        z = rnd.choice([-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2]); t = 50 + 10 * z
        add(f"T-scores have a mean of 50 and a standard deviation of 10. What T-score corresponds to z = {z}?", int(t), [int(50 + z), int(50 - 10 * z), int(100 + 15 * z), int(t + 5)], f"T = 50 + 10z = {int(t)}.")
    def factorial():
        a, b, c = rnd.choice([(2, 2, 1), (2, 3, 1), (3, 3, 1), (2, 2, 2), (2, 3, 2), (3, 4, 1), (2, 4, 1)])
        name = f"{a} × {b}" + (f" × {c}" if c > 1 else "")
        cells = a * b * c
        add(f"How many conditions (cells) does a {name} factorial design have?", cells, [a + b + c if c > 1 else a + b, cells + 1, cells * 2, (a + b) * c + 1 if (a + b) * c + 1 != cells else cells + 3], f"Multiply the levels: {name} = {cells}.")
    def variance():
        s = rnd.choice([2, 3, 4, 5, 6, 7, 8, 9, 10, 12])
        add(f"A set of scores has a standard deviation of {s}. What is its variance?", s * s, [s, 2 * s, s * s * 2, int(s ** 0.5) if int(s ** 0.5) not in (s, 2 * s) else s + 1], f"Variance = SD² = {s * s}.")
    def decision():
        a = rnd.choice([0.05, 0.01]); p = rnd.choice([0.002, 0.03, 0.04, 0.008, 0.07, 0.12, 0.2])
        rej = p < a
        right = "reject the null hypothesis" if rej else "fail to reject the null hypothesis"
        wr = ["fail to reject the null hypothesis" if rej else "reject the null hypothesis", "prove that the null hypothesis is true", "conclude that the effect must be large", "lower the alpha level after seeing the data"]
        add(f"A researcher sets alpha at {a} and obtains p = {p}. The correct decision is to", right, wr, f"p {'<' if rej else '≥'} α, so {right}.")
    def strongest():
        vals = rnd.sample([0.12, -0.25, 0.38, -0.47, 0.55, -0.63, 0.71, -0.86, 0.9, -0.3], 5)
        best = max(vals, key=abs)
        add(f"Which correlation coefficient shows the strongest relationship: {', '.join(f'r = {v}' for v in vals)}?", f"r = {best}", [f"r = {v}" for v in vals if v != best], "Strength depends on the absolute value, not the sign.")
    gens = [z, pct, iq, center, r2, dft, dfc, se, tscore, factorial, variance, decision, strongest]
    tries = 0
    while len(out) < n and tries < 5000:
        rnd.choice(gens)(); tries += 1
    return out
