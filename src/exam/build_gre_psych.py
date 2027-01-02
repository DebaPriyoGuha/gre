"""GRE Psychology: twenty full model tests (about 144 questions, 2 hours each). Right answer is written first, then placed
at a balanced position. Areas and counts follow the official ETS outline (Biological 30, Cognitive 29, Social 19,
Developmental 18, Clinical 23, Measurement/Methodology/Other 25). Model Test 1 is hand-written, tests 2-20 come from
psych_bank (concepts), psych_bank2 (scenarios + statistics), psych_bank3 (concepts), psych_bank4 (scenarios).
Writes ../../GRE/github/gre/psychology/data.js"""
import json, os, random

Q = {
"Biological": [
 ("The neurotransmitter most directly involved in voluntary muscle movement at the neuromuscular junction is", ["acetylcholine", "serotonin", "GABA", "dopamine", "glutamate"], "Motor neurons release acetylcholine onto muscle fibers."),
 ("Parkinson's disease is mainly linked to the loss of dopamine-producing neurons in the", ["substantia nigra", "hippocampus", "cerebellum", "amygdala", "occipital lobe"], "Degeneration of the substantia nigra reduces dopamine in the basal ganglia."),
 ("The main inhibitory neurotransmitter in the adult brain is", ["GABA", "glutamate", "acetylcholine", "norepinephrine", "histamine"], "GABA is the brain's chief inhibitory transmitter."),
 ("An action potential is triggered when the membrane potential at the axon hillock", ["reaches threshold", "returns to resting potential", "becomes more negative", "stops changing", "equals the potassium equilibrium potential"], "Reaching threshold opens voltage-gated sodium channels."),
 ("The rising phase of the action potential is caused mainly by", ["sodium ions flowing into the cell", "potassium ions flowing into the cell", "chloride ions leaving the cell", "calcium leaving the cell", "the sodium-potassium pump"], "Voltage-gated Na⁺ channels open and Na⁺ rushes in."),
 ("Myelin increases conduction speed by", ["allowing saltatory conduction between nodes of Ranvier", "adding more sodium channels along the axon", "making the axon shorter", "releasing more neurotransmitter", "slowing ion movement at the nodes"], "The impulse jumps from node to node."),
 ("Damage to Wernicke's area most often produces", ["fluent speech with poor comprehension", "slow, effortful speech with good comprehension", "loss of vision", "loss of balance", "inability to recognize faces"], "Wernicke's aphasia is fluent but meaningless speech with poor understanding."),
 ("Prosopagnosia, the inability to recognize faces, is most associated with damage to the", ["fusiform gyrus", "Broca's area", "medulla", "hypothalamus", "corpus callosum"], "The fusiform face area is in the temporal lobe."),
 ("The structure that acts as the main relay station for sensory information to the cortex is the", ["thalamus", "hypothalamus", "pons", "cerebellum", "amygdala"], "Most senses (not smell) pass through the thalamus."),
 ("The suprachiasmatic nucleus of the hypothalamus mainly regulates", ["circadian rhythms", "fine motor control", "language", "short-term memory", "color vision"], "The SCN is the body's master clock."),
 ("Patient H.M., after removal of parts of both medial temporal lobes, could no longer", ["form new long-term declarative memories", "learn new motor skills", "recall childhood events", "speak", "recognize objects"], "He had anterograde amnesia for facts and events but could learn motor skills."),
 ("The amygdala is most closely linked to", ["fear and emotional learning", "balance", "language production", "the sleep cycle only", "visual processing"], "The amygdala processes threat and fear conditioning."),
 ("Split-brain patients shown a word only in the left visual field usually", ["cannot name it but can pick the object with the left hand", "can name it but not pick it", "can both name and pick it", "cannot see it at all", "name it with a delay"], "The left visual field goes to the right hemisphere, which usually cannot speak but controls the left hand."),
 ("The hormone released by the pineal gland that promotes sleep is", ["melatonin", "cortisol", "oxytocin", "insulin", "adrenaline"], "Melatonin rises in darkness."),
 ("The stress hormone released by the adrenal cortex is", ["cortisol", "insulin", "thyroxine", "prolactin", "melatonin"], "The HPA axis ends with cortisol release."),
 ("In the visual system, rods are mainly responsible for", ["vision in dim light", "color vision", "fine detail in the fovea", "depth perception only", "detecting motion only"], "Rods are sensitive in low light and do not code color."),
 ("The opponent-process theory of color vision best explains", ["negative afterimages", "trichromatic matching", "the blind spot", "accommodation of the lens", "dark adaptation"], "Staring at red leads to a green afterimage."),
 ("According to place theory, the pitch of a sound is coded by", ["where along the basilar membrane hair cells are most stimulated", "how often neurons fire", "the size of the eardrum", "the loudness of the sound", "the number of ossicles that move"], "Different frequencies peak at different places."),
 ("Most REM sleep occurs", ["in the later part of the night", "in the first hour of sleep", "only during naps", "evenly in every cycle", "before falling asleep"], "REM periods get longer toward morning."),
 ("Brain waves during deep (stage N3) sleep are mainly", ["delta waves", "beta waves", "alpha waves", "sleep spindles only", "gamma waves"], "Slow-wave sleep shows high-amplitude delta waves."),
 ("Long-term potentiation is best described as", ["a lasting increase in synaptic strength after repeated stimulation", "the death of unused neurons", "the growth of myelin", "a drop in neurotransmitter release", "the reuptake of serotonin"], "LTP is a cellular model of learning."),
 ("Selective serotonin reuptake inhibitors (SSRIs) work by", ["blocking the reuptake of serotonin into the presynaptic neuron", "destroying serotonin receptors", "increasing dopamine synthesis", "blocking GABA receptors", "stopping serotonin release"], "More serotonin stays in the synapse."),
 ("Twin studies estimate heritability by comparing", ["identical and fraternal twins", "twins and their parents only", "adopted and biological siblings only", "twins raised in different countries only", "twins of different ages"], "Greater similarity in identical twins suggests genetic influence."),
 ("The cerebellum is most involved in", ["coordination and timing of movement", "emotion", "language comprehension", "hunger", "visual recognition"], "Damage causes clumsy, uncoordinated movement."),
 ("The somatosensory cortex is located in the", ["parietal lobe", "occipital lobe", "frontal lobe", "temporal lobe", "brainstem"], "It lies on the postcentral gyrus of the parietal lobe."),
 ("Damage to the ventromedial hypothalamus in rats typically leads to", ["overeating and weight gain", "loss of all eating", "blindness", "loss of balance", "loss of memory"], "The classic VMH lesion causes overeating (hyperphagia)."),
 ("The James-Lange theory of emotion states that", ["we feel emotion after we notice bodily changes", "emotion and arousal happen at the same time", "emotion requires cognitive labeling of arousal", "emotions are learned by imitation", "emotions come only from the amygdala"], "We feel afraid because we notice our racing heart."),
],
"Cognitive": [
 ("In classical conditioning, a previously neutral stimulus that comes to elicit a response is called the", ["conditioned stimulus", "unconditioned stimulus", "unconditioned response", "reinforcer", "discriminative stimulus"], "Pavlov's bell became the conditioned stimulus."),
 ("When a conditioned response reappears after a rest period following extinction, this is called", ["spontaneous recovery", "generalization", "discrimination", "higher-order conditioning", "habituation"], "The response returns weakly after a pause."),
 ("A reinforcement schedule that produces high, steady responding that is very resistant to extinction is", ["variable ratio", "fixed interval", "fixed ratio", "continuous", "variable interval with long delays"], "Slot machines use variable-ratio schedules."),
 ("Removing a pleasant stimulus to decrease a behavior is", ["negative punishment", "negative reinforcement", "positive punishment", "positive reinforcement", "extinction"], "Taking away a phone (pleasant) to reduce a behavior."),
 ("Garcia's taste-aversion studies showed that", ["some associations are learned more easily than others", "any stimulus can be paired with any response equally well", "learning needs many trials", "punishment never works", "rats cannot learn from nausea"], "Rats linked taste with sickness quickly, even after long delays."),
 ("Learning that is not shown until there is a reason to show it is called", ["latent learning", "insight learning", "observational learning", "shaping", "habituation"], "Tolman's rats revealed maze learning when food was introduced."),
 ("Bandura's Bobo doll study demonstrated", ["observational learning", "classical conditioning", "learned helplessness", "imprinting", "operant extinction"], "Children imitated an aggressive adult model."),
 ("The capacity of short-term memory, according to Miller, is about", ["7 ± 2 items", "3 ± 1 items", "20 items", "unlimited", "100 items"], "Miller's 'magical number seven, plus or minus two'."),
 ("Better recall of the first items in a list is called the", ["primacy effect", "recency effect", "von Restorff effect", "spacing effect", "testing effect"], "Early items get more rehearsal."),
 ("Recalling information better when the setting at recall matches the setting at learning is", ["context-dependent memory", "proactive interference", "the serial position effect", "chunking", "the misinformation effect"], "Divers recalled best in the same environment."),
 ("Old learning interfering with recall of new learning is", ["proactive interference", "retroactive interference", "decay", "repression", "consolidation"], "Pro- = forward: the old disrupts the new."),
 ("Loftus's car-crash study, in which the verb 'smashed' led to higher speed estimates, showed", ["the misinformation effect", "flashbulb memory", "the testing effect", "source amnesia only", "state-dependent memory"], "Wording after an event changed memories of it."),
 ("Memory for how to ride a bicycle is an example of", ["procedural memory", "episodic memory", "semantic memory", "sensory memory", "prospective memory"], "Skills are procedural (implicit) memory."),
 ("In Baddeley's working memory model, the component that coordinates the others is the", ["central executive", "phonological loop", "visuospatial sketchpad", "episodic buffer", "long-term store"], "The central executive controls attention."),
 ("Judging the likelihood of an event by how easily examples come to mind is the", ["availability heuristic", "representativeness heuristic", "anchoring effect", "framing effect", "confirmation bias"], "Plane crashes seem common because they are memorable."),
 ("Preferring 'a 90% survival rate' to 'a 10% death rate' for the same surgery shows", ["framing", "anchoring", "belief perseverance", "functional fixedness", "the sunk cost effect"], "The same facts described differently change choices."),
 ("Failing to see that a box of tacks can be used as a candle holder is an example of", ["functional fixedness", "mental set only", "insight", "the availability heuristic", "overconfidence"], "Duncker's candle problem."),
 ("The smallest unit of sound that can change meaning in a language is a", ["phoneme", "morpheme", "syntax rule", "semantic unit", "pragmatic cue"], "Bat vs. pat differ by one phoneme."),
 ("The idea that language shapes how we think is the", ["linguistic relativity (Whorf) hypothesis", "nativist theory", "critical period hypothesis", "universal grammar", "two-word stage"], "Whorf proposed that language influences thought."),
 ("Selective attention to one voice in a noisy room is called the", ["cocktail party effect", "change blindness", "inattentional blindness", "Stroop effect", "attentional blink"], "We can still notice our own name."),
 ("In the Stroop task, naming the ink color of the word 'RED' printed in blue is slow because", ["reading is automatic and interferes", "colors are hard to see", "people forget the instructions", "blue is harder to name", "short-term memory is full"], "Automatic word reading conflicts with color naming."),
 ("Weber's law states that the just noticeable difference is", ["a constant proportion of the original stimulus", "always the same absolute amount", "larger for weak stimuli", "unrelated to stimulus size", "fixed at 10 units"], "A heavier weight needs a larger change to be noticed."),
 ("Signal detection theory separates sensitivity from", ["response bias (criterion)", "absolute threshold", "sensory adaptation", "attention span", "reaction time"], "d′ measures sensitivity, the criterion measures bias."),
 ("Seeing a group of dots as a single shape because they are close together is the Gestalt principle of", ["proximity", "similarity", "closure", "continuity", "figure-ground"], "Near items are grouped."),
 ("Depth cues that need only one eye, such as linear perspective, are called", ["monocular cues", "binocular cues", "retinal disparity", "convergence cues", "vestibular cues"], "Painters use monocular cues on a flat canvas."),
 ("Spreading study sessions over time instead of cramming improves retention. This is the", ["spacing effect", "primacy effect", "chunking effect", "encoding specificity", "overlearning"], "Distributed practice beats massed practice."),
 ("Craik and Lockhart's levels-of-processing view predicts best memory after", ["thinking about meaning", "repeating the sound", "noting the font", "counting letters", "reading quickly"], "Deep (semantic) processing improves recall."),
 ("Chomsky argued that children acquire language easily because of", ["an innate language acquisition device", "reinforcement of each word", "imitation alone", "formal teaching", "high intelligence only"], "Nativist view of language."),
 ("Learned helplessness, as studied by Seligman, occurs when", ["repeated uncontrollable events lead an animal to stop trying", "a behavior is rewarded every time", "a stimulus is paired with food", "an animal imitates another", "punishment is predictable"], "Dogs that could not escape shocks later did not try."),
],
"Social": [
 ("Explaining others' behavior by their personality while underestimating situational factors is the", ["fundamental attribution error", "self-serving bias", "actor-observer bias only", "false consensus effect", "halo effect"], "We blame character over circumstances."),
 ("Festinger and Carlsmith found that people paid $1 rather than $20 for lying later", ["rated the boring task as more enjoyable", "refused to lie", "rated the task as more boring", "asked for more money", "forgot the task"], "Low payment created more dissonance, so attitudes changed."),
 ("In Asch's line experiments, conformity", ["dropped sharply when one other person gave the correct answer", "rose when the group was smaller than three", "never happened", "was highest when answers were private", "depended only on intelligence"], "One ally greatly reduced conformity."),
 ("In Milgram's obedience studies, the percentage of participants who went to the maximum shock was about", ["65%", "5%", "25%", "90%", "100%"], "About two thirds obeyed fully in the baseline study."),
 ("The bystander effect means that a person is less likely to help when", ["more people are present", "the victim is a friend", "the situation is clear", "they are in a good mood", "they have training"], "Responsibility is diffused among many."),
 ("Better performance on easy tasks but worse on hard tasks when others are watching is", ["social facilitation", "social loafing", "deindividuation", "group polarization", "groupthink"], "Zajonc: arousal strengthens dominant responses."),
 ("People exerting less effort when working in a group than alone is", ["social loafing", "social facilitation", "conformity", "obedience", "reactance"], "Individual effort is less visible in groups."),
 ("Group discussion that strengthens members' initial leanings is", ["group polarization", "groupthink", "deindividuation", "risky shift reversal", "social inhibition"], "Like-minded groups become more extreme."),
 ("Getting a large request accepted by first asking for a small one is the", ["foot-in-the-door technique", "door-in-the-face technique", "low-ball technique", "that's-not-all technique", "reciprocity norm"], "Small commitment first."),
 ("The elaboration likelihood model says that when people are motivated and able to think, persuasion follows the", ["central route", "peripheral route", "heuristic route", "emotional route only", "subliminal route"], "Strong arguments matter on the central route."),
 ("Liking something more simply because we have seen it often is the", ["mere exposure effect", "matching hypothesis", "similarity effect", "reciprocity effect", "contrast effect"], "Zajonc showed familiarity breeds liking."),
 ("Sherif's Robbers Cave study reduced conflict between groups mainly through", ["superordinate goals", "competition", "separating the groups", "punishment", "lectures"], "Shared goals needing cooperation reduced hostility."),
 ("A false belief that leads to its own fulfillment is a", ["self-fulfilling prophecy", "self-serving bias", "just-world belief", "cognitive dissonance", "stereotype threat only"], "Rosenthal's teacher-expectation study."),
 ("Worse test performance caused by fear of confirming a negative group stereotype is", ["stereotype threat", "the halo effect", "prejudice", "outgroup homogeneity", "learned helplessness"], "Steele and Aronson showed this effect."),
 ("Seeing members of other groups as 'all alike' is the", ["outgroup homogeneity effect", "ingroup bias", "false consensus effect", "contact hypothesis", "scapegoat theory"], "We see more variety in our own group."),
 ("Taking credit for success but blaming failure on the situation is the", ["self-serving bias", "fundamental attribution error", "hindsight bias", "spotlight effect", "overconfidence"], "It protects self-esteem."),
 ("Groupthink is most likely in groups that are", ["highly cohesive with a strong leader and isolated from outside views", "large and diverse", "new and informal", "encouraged to disagree", "working on simple tasks"], "Janis described these conditions."),
 ("Zimbardo's Stanford prison study is most often cited to show the power of", ["social roles and situations", "genetic aggression", "intelligence", "conformity to a majority's line judgments", "classical conditioning"], "Participants quickly adopted guard and prisoner roles."),
 ("Kelley's covariation model uses consistency, distinctiveness and", ["consensus", "conformity", "compliance", "cohesion", "credibility"], "Three kinds of information guide attributions."),
],
"Developmental": [
 ("According to Piaget, children first understand conservation in the", ["concrete operational stage", "sensorimotor stage", "preoperational stage", "formal operational stage", "latency stage"], "About ages 7 to 11."),
 ("A child who thinks a doll 'feels sad' when dropped shows", ["animism", "conservation", "object permanence", "abstract reasoning", "reversibility"], "Preoperational children give life to objects."),
 ("Vygotsky's zone of proximal development refers to tasks a child", ["can do with help but not alone", "can already do alone", "cannot do even with help", "learns only from peers", "masters through punishment"], "Scaffolding works inside this zone."),
 ("In the Strange Situation, an infant who is distressed when the mother leaves and is quickly comforted when she returns shows", ["secure attachment", "avoidant attachment", "resistant attachment", "disorganized attachment", "no attachment"], "Ainsworth's secure pattern."),
 ("Harlow's monkeys preferred the cloth mother to the wire mother that gave milk, showing the importance of", ["contact comfort", "feeding", "imprinting on sound", "punishment", "visual novelty"], "Comfort mattered more than food."),
 ("Erikson's main conflict of adolescence is", ["identity versus role confusion", "trust versus mistrust", "intimacy versus isolation", "industry versus inferiority", "integrity versus despair"], "Teens build a sense of identity."),
 ("Kohlberg's postconventional morality is based on", ["universal ethical principles", "avoiding punishment", "approval from others", "following the law strictly", "personal reward"], "The highest stage looks beyond laws."),
 ("Baumrind's parenting style that combines high warmth with high, reasonable demands is", ["authoritative", "authoritarian", "permissive", "neglectful", "indulgent"], "Associated with good outcomes in many studies."),
 ("Infants show stranger anxiety at about", ["8 months", "1 week", "3 years", "5 years", "12 years"], "It typically appears around 8 to 9 months."),
 ("Teratogens are", ["agents that can harm prenatal development", "genes for intelligence", "reflexes in newborns", "hormones of puberty", "early language sounds"], "Examples include alcohol and some drugs."),
 ("The rooting reflex is a newborn's tendency to", ["turn toward a touch on the cheek", "grasp an object in the palm", "spread arms when startled", "step when held upright", "fan the toes when the foot is stroked"], "It helps the baby find the nipple."),
 ("Understanding that others have beliefs different from one's own is called", ["theory of mind", "egocentrism", "object permanence", "conservation", "metacognition"], "False-belief tasks test it around age 4."),
 ("Crystallized intelligence tends to", ["stay stable or rise into old age", "fall sharply after age 20", "disappear in adulthood", "peak in early childhood", "vary only with mood"], "Knowledge and vocabulary keep growing."),
 ("A longitudinal study", ["follows the same people over time", "compares different age groups at one time", "uses only twins", "tests people once", "studies only animals"], "It tracks change within individuals."),
 ("Cohort effects are a main weakness of", ["cross-sectional designs", "longitudinal designs", "case studies", "experiments with random assignment", "twin studies"], "Age groups also differ by generation."),
 ("Imprinting, as studied by Lorenz, happens during a", ["critical period shortly after birth", "period in adolescence", "lifelong process", "period after weaning only", "period of REM sleep"], "Goslings followed the first moving object."),
 ("Piaget's term for fitting new information into existing schemas is", ["assimilation", "accommodation", "equilibration", "conservation", "centration"], "Accommodation changes the schema instead."),
 ("Children typically say their first words at about", ["12 months", "3 months", "24 months", "36 months", "6 weeks"], "Around the first birthday."),
 ("Kübler-Ross proposed stages of", ["coping with dying", "moral reasoning", "cognitive growth", "attachment", "language learning"], "Denial, anger, bargaining, depression, acceptance."),
],
"Clinical": [
 ("The diagnostic manual most widely used by psychologists in the United States is the", ["DSM-5-TR", "ICD-3", "MMPI-2", "WAIS-IV", "Rorschach"], "The current edition is DSM-5-TR (2022)."),
 ("Persistent, unwanted thoughts with repetitive behaviors to reduce anxiety describe", ["obsessive-compulsive disorder", "generalized anxiety disorder", "panic disorder", "specific phobia", "bipolar disorder"], "Obsessions plus compulsions."),
 ("Recurrent unexpected attacks of intense fear with physical symptoms define", ["panic disorder", "agoraphobia only", "PTSD", "OCD", "social anxiety disorder"], "Attacks peak within minutes."),
 ("The most effective behavioral treatment for specific phobias is", ["exposure therapy", "free association", "psychosurgery", "dream analysis", "hypnosis"], "Gradual or intense exposure reduces fear."),
 ("Systematic desensitization pairs relaxation with", ["a graded hierarchy of feared situations", "electric shock", "dream interpretation", "medication only", "aversive smells"], "Wolpe's counterconditioning method."),
 ("Hallucinations and delusions are called", ["positive symptoms of schizophrenia", "negative symptoms of schizophrenia", "symptoms of mania only", "dissociative symptoms", "personality traits"], "They add something to normal experience."),
 ("Flat affect and lack of motivation in schizophrenia are", ["negative symptoms", "positive symptoms", "side effects only", "mood symptoms of mania", "catatonic signs only"], "They are a loss of normal functions."),
 ("Typical antipsychotic drugs mainly block", ["dopamine D2 receptors", "serotonin reuptake", "GABA receptors", "acetylcholine release", "glutamate synthesis"], "The dopamine hypothesis of schizophrenia."),
 ("Lithium is most often used to treat", ["bipolar disorder", "phobias", "insomnia", "ADHD", "autism"], "A classic mood stabilizer."),
 ("Beck's cognitive therapy targets", ["automatic negative thoughts", "unconscious conflicts", "reinforcement schedules only", "dream symbols", "family roles only"], "Challenging distorted thinking."),
 ("Rogers's client-centered therapy emphasizes", ["unconditional positive regard", "interpreting dreams", "token economies", "challenging irrational beliefs aggressively", "medication"], "Empathy, genuineness and acceptance."),
 ("Ellis's rational emotive behavior therapy is based on the idea that", ["irrational beliefs cause emotional distress", "early childhood conflicts must be uncovered", "behavior is only learned by modeling", "biology fully determines mood", "dreams reveal wishes"], "The ABC model."),
 ("Exposure to trauma followed by flashbacks, avoidance and hyperarousal for over a month suggests", ["PTSD", "acute stress disorder", "GAD", "specific phobia", "conversion disorder"], "Symptoms lasting more than a month indicate PTSD."),
 ("A pattern of instability in relationships, self-image and emotions with impulsivity describes", ["borderline personality disorder", "antisocial personality disorder", "schizoid personality disorder", "OCPD", "narcissistic personality disorder"], "BPD; dialectical behavior therapy was developed for it."),
 ("Dialectical behavior therapy was first developed for", ["borderline personality disorder", "schizophrenia", "autism", "dementia", "insomnia"], "Linehan developed DBT."),
 ("The diathesis-stress model says that disorders arise from", ["a vulnerability combined with stressful events", "stress alone", "genes alone", "poor parenting alone", "brain injury alone"], "Predisposition plus stressor."),
 ("Major depressive disorder requires symptoms for at least", ["2 weeks", "2 days", "6 months", "1 year", "1 month of mania"], "DSM criterion: two weeks."),
 ("Persistent excessive worry about many things for at least six months is", ["generalized anxiety disorder", "panic disorder", "OCD", "adjustment disorder", "specific phobia"], "GAD's defining feature."),
 ("Anorexia nervosa is characterized by", ["restriction of food and significantly low body weight", "binge eating with no compensation", "eating non-food items", "regurgitating food", "eating only at night"], "Plus intense fear of gaining weight."),
 ("A token economy is a treatment based on", ["operant conditioning", "classical conditioning", "psychoanalysis", "humanistic theory", "biofeedback only"], "Tokens reinforce target behaviors."),
 ("The MMPI is primarily a", ["self-report personality inventory", "projective test", "intelligence test", "neurological exam", "achievement test"], "True/false items with validity scales."),
 ("The Rorschach and the TAT are examples of", ["projective tests", "objective inventories", "aptitude tests", "IQ tests", "behavioral observations"], "Ambiguous stimuli reveal inner processes."),
 ("Transference in psychoanalysis is", ["redirecting feelings about important others onto the therapist", "the therapist's notes", "forgetting painful memories", "learning a new behavior", "dreaming about therapy"], "A key focus of analysis."),
 ("Autism spectrum disorder in DSM-5 is defined by difficulties in social communication and", ["restricted, repetitive behaviors or interests", "high intelligence", "hallucinations", "mood swings", "late language only"], "Two core domains."),
 ("Electroconvulsive therapy is used today mainly for", ["severe depression that does not respond to other treatment", "mild anxiety", "phobias", "ADHD", "insomnia"], "Often effective for treatment-resistant depression."),
],
"Measurement and Methods": [
 ("A test that gives similar scores when taken twice has high", ["test-retest reliability", "construct validity", "face validity", "standardization", "norm referencing"], "Consistency over time."),
 ("How well a test measures what it claims to measure is its", ["validity", "reliability", "standard error", "difficulty", "discrimination index"], "Validity is accuracy of measurement."),
 ("In an experiment, the variable the researcher manipulates is the", ["independent variable", "dependent variable", "confounding variable", "control variable", "random variable"], "The DV is what is measured."),
 ("Random assignment to groups mainly helps", ["make groups equivalent before treatment", "make results generalizable to the population", "reduce sample size", "remove the need for a control group", "measure reliability"], "It controls for preexisting differences."),
 ("Random sampling mainly helps", ["external validity (generalization)", "internal validity", "reliability", "blinding", "manipulation checks"], "The sample represents the population."),
 ("A correlation of r = −0.85 indicates", ["a strong negative relationship", "a weak relationship", "no relationship", "a strong positive relationship", "that one variable causes the other"], "Size shows strength, sign shows direction."),
 ("In a normal distribution, about what percent of scores fall within one standard deviation of the mean?", ["68%", "50%", "95%", "99.7%", "34%"], "The 68-95-99.7 rule."),
 ("An IQ score of 130 on a test with mean 100 and SD 15 is how many standard deviations above the mean?", ["2", "1", "1.5", "3", "30"], "(130 − 100)/15 = 2."),
 ("A Type I error is", ["rejecting a true null hypothesis", "failing to reject a false null hypothesis", "using the wrong test", "a small sample", "a coding mistake"], "A false positive."),
 ("Increasing sample size, with all else equal, generally", ["increases statistical power", "increases Type I error rate", "lowers reliability", "reduces validity", "changes the alpha level"], "Larger samples detect real effects more often."),
 ("The median is preferred over the mean when", ["the distribution is strongly skewed", "data are normally distributed", "there are no outliers", "the sample is large", "data are categorical"], "The median resists outliers."),
 ("A double-blind study is designed to reduce", ["experimenter and participant expectation effects", "sampling error", "attrition", "ceiling effects", "order effects"], "Neither side knows who gets the treatment."),
 ("Counterbalancing in a within-subjects design controls for", ["order effects", "selection bias", "attrition", "regression to the mean only", "demand characteristics only"], "Varying condition order."),
 ("A variable that varies with the independent variable and offers another explanation is a", ["confound", "moderator", "dependent variable", "covariate by design", "manipulation check"], "It threatens internal validity."),
 ("A measure of the proportion of variance in the DV explained by group membership in ANOVA is", ["eta squared", "the p value", "Cronbach's alpha", "the median", "the range"], "An effect-size measure."),
 ("Cronbach's alpha estimates", ["internal consistency reliability", "test-retest reliability", "criterion validity", "inter-rater agreement only", "statistical power"], "How well items hang together."),
 ("The ethical principle that participants must be told what a study involves before agreeing is", ["informed consent", "debriefing", "confidentiality", "beneficence", "anonymity"], "Required before participation."),
 ("Extreme scores tending to move closer to the mean when measured again is", ["regression to the mean", "the placebo effect", "a ceiling effect", "maturation", "practice effect"], "A statistical artifact."),
 ("A test with very easy items so most people score near the top has a", ["ceiling effect", "floor effect", "halo effect", "order effect", "placebo effect"], "Scores bunch at the maximum."),
 ("Behaviorism, as founded by Watson, focused on", ["observable behavior", "the unconscious", "conscious experience by introspection", "free will", "the meaning of dreams"], "Watson's 1913 manifesto."),
 ("Wundt established the first psychology laboratory in", ["Leipzig in 1879", "Vienna in 1900", "Harvard in 1850", "Paris in 1905", "London in 1920"], "Often marked as the start of modern psychology."),
 ("Functionalism, associated with William James, studied", ["the purpose of mental processes", "the structure of consciousness by introspection only", "unconscious drives", "stimulus-response links only", "computer models of mind"], "How the mind helps us adapt."),
 ("Maslow's hierarchy places at the top", ["self-actualization", "safety", "esteem", "belonging", "physiological needs"], "The highest level of needs."),
 ("Yerkes-Dodson law states that performance is best at", ["a moderate level of arousal", "the highest arousal", "the lowest arousal", "any arousal level", "zero motivation"], "An inverted-U relationship."),
 ("The 'Big Five' personality traits include openness, conscientiousness, extraversion, agreeableness and", ["neuroticism", "psychoticism", "intelligence", "introversion", "dominance"], "OCEAN."),
],
}
from collections import defaultdict
from psych_bank import groups, STEMS
from psych_bank2 import SCEN, stats_items
from psych_bank3 import groups3
from psych_bank4 import SCEN2

# Official ETS question counts per content area (about 144 questions in all).
QUOTA = {"Biological": 30, "Cognitive": 29, "Social": 19, "Developmental": 18, "Clinical": 23, "Measurement and Methods": 25}
NT = 19  # generated tests: Model Tests 2-20

def positions(n, seed):
    """Balanced answer positions: each of A-E about n/5 times, in random order."""
    p = [i % 5 for i in range(n)]; random.Random(seed).shuffle(p); return p

def finish(raw, seed):
    pos, rnd, its = positions(len(raw), "pos" + seed), random.Random("opt" + seed), []
    for (area, q, right, wrongs, why), p in zip(raw, pos):
        w = list(wrongs); rnd.shuffle(w)
        its.append({"skill": area, "q": q, "opts": w[:p] + [right] + w[p:], "ans": p, "why": why})
    return its

# ---------------- Model Test 1: hand-written, moved to the official area counts ----------------
OUT_OF_MT1 = ("Children typically say their first words at about", "The diagnostic manual most widely used by psychologists",
              "Dialectical behavior therapy was first developed for")          # go to the generated pool
INTO_MT1 = ("Complete damage to the right optic tract causes", "Before epilepsy surgery, a barbiturate", "Mice that lack the gene for leptin")
mt1, moved_out = [], []
for area, lst in Q.items():
    for q, opts, why in lst:
        (moved_out if q.startswith(OUT_OF_MT1) else mt1).append((area, q, opts[0], opts[1:], why))
pool_scen = list(SCEN) + [s for s in SCEN2 if not s[1].startswith(INTO_MT1)] + moved_out
mt1 += [s for s in SCEN2 if s[1].startswith(INTO_MT1)]
assert len(moved_out) == 3 and len(mt1) == 144, (len(moved_out), len(mt1))
random.Random("gre-psych-order").shuffle(mt1)
TESTS = [{"name": "Model Test 1", "items": finish(mt1, "t1")}]

# ---------------- Model Tests 2-20: concept banks + applied scenarios + generated statistics ----------------
cap = lambda x: x[0].upper() + x[1:]
WHY = {"concept": "<b>{T}</b>: {d}.", "structure": "The {t} is most involved in {d}.", "drug": "{T} {d}.", "disorder": "{T} is characterized by {d}.", "person": "{T} {v} best known for {d}."}
def make(area, kind, pairs, j, forward, rnd):
    t, d = pairs[j]; others = [k for k in range(len(pairs)) if k != j]; pick = rnd.sample(others, 4)
    v = "are" if " and " in t else "is"
    if kind == "structure" and (t[0].isupper() or t.startswith("area ")):   # proper names take no article
        t_art = t
    else:
        t_art = "the " + t
    why = WHY[kind].format(t=t, T=cap(t), d=d, v=v).replace("The " + t, cap(t_art))
    plural = kind == "structure" and t in ("basal ganglia", "raphe nuclei", "mammillary bodies")
    if plural: why = why.replace(" is most involved", " are most involved")
    if forward:
        q = STEMS[kind][0].format(d=d); right, wrongs = t, [pairs[k][0] for k in pick]
    else:
        q = STEMS[kind][1].format(t=t, T=cap(t)).replace(" is best known for", f" {v} best known for").replace("The " + t, cap(t_art)); right, wrongs = d, [pairs[k][1] for k in pick]
        if plural: q = q.replace(" is most involved", " are most involved")
    return (area, q, right, wrongs, why)

seen = {x[1] for x in mt1}
def fresh(item):
    if item[1] in seen: return False
    seen.add(item[1]); return True
fwd, rev, scen = defaultdict(list), defaultdict(list), defaultdict(list)
rnd = random.Random("psy-bank")
for gi, (area, kind, pairs) in enumerate(groups() + groups3()):
    order = list(range(len(pairs))); rnd.shuffle(order)
    for j in order:
        f, r = make(area, kind, pairs, j, True, rnd), make(area, kind, pairs, j, False, rnd)
        if fresh(f): fwd[area].append((f"{gi}-{j}", f))
        if fresh(r): rev[area].append((f"{gi}-{j}", r))
for s in pool_scen:
    if fresh(s): scen[s[0]].append(s)
buckets = [[] for _ in range(NT)]
unused = {}
for area, qa in QUOTA.items():
    N, r2 = NT * qa, random.Random("rev" + area)
    seq = [x for _, x in fwd[area]]; home = {k: i % NT for i, (k, _) in enumerate(fwd[area])}   # forwards dealt round-robin
    sc = scen[area][:]; r2.shuffle(sc); seq += sc
    rv = rev[area][:]; r2.shuffle(rv)
    need_rev = N - len(seq)
    assert need_rev >= 0, (area, len(seq), N)
    n_stats = max(0, need_rev - len(rv))
    if n_stats:
        assert area == "Measurement and Methods", (area, need_rev, len(rv))
        st = [s for s in stats_items(n_stats + 40) if fresh(s)][:n_stats]
        assert len(st) == n_stats, (len(st), n_stats)
        seq += st
    unused[area] = max(0, len(rv) - need_rev)
    rv = rv[:need_rev]
    per = [[] for _ in range(NT)]
    for i, x in enumerate(seq):
        per[i % NT].append(x)
    # reverse items: fill the remaining room, never in the test that holds the same fact's forward question
    room = [qa - len(p) for p in per]
    placed = {}   # id of a placed reverse item -> (key, test)
    for k, x in rv:
        ok = [t for t in range(NT) if room[t] > 0 and t != home.get(k)]
        if not ok:   # the only room left is in the test holding this fact's forward item: move another reverse item there
            t0 = next(t for t in range(NT) if room[t] > 0)
            mv = next(((y, t) for y in sum(per, []) for kk, t in [placed.get(id(y), (None, None))] if kk is not None and t != t0 and home.get(kk) != t0), None)
            assert mv, area
            y, t = mv; per[t].remove(y); per[t0].append(y); placed[id(y)] = (placed[id(y)][0], t0); room[t0] -= 1; room[t] += 1; ok = [t]
        best = max(room[t] for t in ok); t = r2.choice([t for t in ok if room[t] == best])
        per[t].append(x); room[t] -= 1; placed[id(x)] = (k, t)
    assert all(len(p) == qa for p in per), (area, [len(p) for p in per])
    for t in range(NT):
        buckets[t] += per[t]
for t, b in enumerate(buckets):
    random.Random(f"order{t}").shuffle(b)
    TESTS.append({"name": f"Model Test {t + 2}", "items": finish(b, f"t{t + 2}")})
print("per test", [len(x["items"]) for x in TESTS], "unused reverse items", unused)

VERSION = "2027.01.02.1"
EXAM = {"tests": [{"name": x["name"], "sections": [{"name": "Psychology", "minutes": 120, "intro": f"{len(x['items'])} questions. Each has five choices. There is no penalty for guessing.", "items": x["items"]}]} for x in TESTS],
        "beta": False, "voiceBase": 0, "id": "gre-psychology", "title": "GRE Psychology Test", "short": "GRE Psychology", "version": VERSION,
        "intro": "Twenty full model tests in the format of the GRE Psychology Subject Test, each with about 144 five-choice questions in 2 hours, covering biological, cognitive, social, developmental and clinical psychology, plus measurement, methodology and history.",
        "scoreNote": "This is a raw count of correct answers, not an official scaled score (200 to 990)."}
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "GRE", "github", "gre", "psychology", "data.js")
open(out, "w", encoding="utf-8").write("window.EXAM = " + json.dumps(EXAM, ensure_ascii=False) + ";\n")
print("wrote", out)
