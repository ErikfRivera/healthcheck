import type { PublishedArticle } from './types';

export const magnesiumForSleep: PublishedArticle = {
  slug: 'magnesium-for-sleep',
  useCase: 'sleep',
  title: 'Magnesium for sleep',
  headings: { whoFor: 'Who might try magnesium for sleep?', notFor: 'Who should skip magnesium supplements?', cost: 'How much do magnesium supplements cost?' },
  question: 'Does magnesium help you sleep?',
  seoTitle: 'Magnesium for sleep: does it work, which form, how much',
  meta: 'Does magnesium help you sleep? What the small trials show, glycinate vs citrate vs oxide vs threonate, the 350 mg supplement limit, and who should avoid it.',
  dek: 'Small trials show modest gains, mostly in older adults and people who eat too little of it.',
  type: 'Supplements',
  format: 'Review',
  thumb: 'Mg',
  published: '2026-12-05',
  updated: '2026-12-05',

  answer:
    'Magnesium is an essential mineral involved in more than 300 enzyme systems, including muscle and nerve function, and it is sold as a supplement in forms such as glycinate, citrate, oxide and L-threonate. It may help sleep a little: a meta-analysis of three small trials in older adults found people fell asleep about 17 minutes faster than on placebo, but the evidence is low quality and the benefit seems largest in people who get too little magnesium from food. [src:ods] [src:mah2021]',

  takeaways: [
    'The best summary of trials found magnesium shortened the time to fall asleep by 17.36 minutes in older adults with insomnia, but all three trials were at moderate-to-high risk of bias. [src:mah2021]',
    'A 2025 trial of 155 adults with poor sleep found 250 mg of elemental magnesium as bisglycinate modestly improved insomnia scores over four weeks, with a small effect size. [src:schuster2025]',
    'The safe upper limit for magnesium from supplements and medicines is 350 mg a day for adults; it does not include magnesium in food. [src:ods]',
    'About 48% of Americans get less magnesium from food and drinks than they need, and those with low dietary intake may benefit most from supplements. [src:ods] [src:schuster2025]',
    'People with kidney disease should not take magnesium supplements without medical advice, because damaged kidneys cannot clear the excess. [src:ods]',
    'Forms differ mainly in how much magnesium they carry and how often they cause diarrhea; no head-to-head trial shows one form is best for sleep. [src:mgchelate] [src:ods]',
  ],

  atAGlance: [
    { label: 'What it is', value: 'An essential mineral; a cofactor in more than 300 enzyme systems [src:ods]' },
    { label: 'Evidence for sleep', value: 'Small trials and systematic reviews; low to very low quality [src:mah2021] [src:arab2023]' },
    { label: 'Adult RDA (all sources)', value: '400 to 420 mg for men, 310 to 320 mg for women [src:ods]' },
    { label: 'Upper limit from supplements', value: '350 mg a day for adults [src:ods]' },
    { label: 'Doses studied for sleep', value: 'About 250 mg to 500 mg elemental magnesium a day [src:schuster2025] [src:abbasi2012]' },
    { label: 'Main side effect', value: 'Diarrhea, nausea and cramps, most often with oxide, carbonate, chloride and gluconate [src:ods]' },
    { label: 'Avoid or ask first', value: 'Kidney disease; bisphosphonates, tetracycline and quinolone antibiotics, diuretics [src:ods]' },
  ],

  sections: [
    {
      id: 'does-magnesium-help-sleep',
      heading: 'Does magnesium help you sleep? What the trials show',
      paragraphs: [
        'Magnesium may help some people fall asleep a little faster, but the trials are few, small and short. Researchers propose that magnesium calms the nervous system by acting on GABA and NMDA receptors, which is plausible biology rather than proof of benefit. [src:abbasi2012]',
        'The most-cited meta-analysis, published in 2021, found only three randomized trials comparing oral magnesium with placebo, covering 151 older adults in three countries. Pooled together, people taking magnesium fell asleep 17.36 minutes faster. Total sleep time rose by 16.06 minutes, but that difference was not statistically significant, and the authors rated the evidence low to very low quality. [src:mah2021]',
        'A broader 2023 systematic review of nine observational studies and trials, with 7,582 participants, found that people with better magnesium status tended to report better sleep, but the randomized trials gave contradictory results. The reviewers called for larger trials lasting more than 12 weeks. [src:arab2023]',
        'Newer trials point the same way: small, real-looking effects in people with mild sleep complaints, not a cure for insomnia. The table lists the main randomized trials.',
      ],
      table: {
        caption: 'Randomized trials of magnesium for sleep',
        columns: ['Trial', 'Who and how many', 'Magnesium given', 'Main result'],
        rows: [
          ['Abbasi 2012', '46 older adults with primary insomnia', '500 mg elemental magnesium a day as magnesium oxide, 8 weeks', 'Better subjective and objective insomnia measures than placebo [src:abbasi2012]'],
          ['Hausenblas 2024', '80 adults aged 35 to 55 with self-reported sleep problems', '1 g a day of magnesium L-threonate, 21 days', 'Better deep and REM sleep scores on a consumer ring and better morning alertness and mood [src:hausenblas2024]'],
          ['Nature and Science of Sleep 2025', '155 adults aged 18 to 65 with poor sleep', '250 mg elemental magnesium as bisglycinate, 4 weeks', 'Insomnia Severity Index fell 3.9 points vs 2.3 on placebo; small effect [src:schuster2025]'],
          ['Meta-analysis 2021', '3 trials, 151 older adults', 'Various oral doses', 'Fell asleep 17.36 minutes faster; low-quality evidence [src:mah2021]'],
        ],
      },
    },
    {
      id: 'best-form-of-magnesium-for-sleep',
      heading: 'Which form of magnesium is best for sleep: glycinate, citrate, oxide or L-threonate?',
      paragraphs: [
        'No trial has compared forms head to head for sleep, so the honest answer is the form you tolerate, at a dose that fits under the upper limit. Forms differ in two practical ways: how much elemental magnesium each gram of compound carries, and how well it dissolves and is absorbed.',
        'Magnesium oxide is about 60% magnesium by weight, while citrate is about 11%, bisglycinate about 14% and L-threonate about 8%. [src:mgchelate] That is why a magnesium oxide tablet can hold 400 mg of magnesium while a glycinate capsule holds far less. The fact sheet from the NIH Office of Dietary Supplements says forms that dissolve well in liquid are absorbed better, and that aspartate, citrate, lactate and chloride tend to be more bioavailable than oxide and sulfate. [src:ods]',
        'Check whether a figure on the label refers to elemental magnesium or to the weight of the whole compound, since the two can differ several-fold. [src:mgchelate] Label accuracy is a separate issue: a 2021 laboratory study of 116 magnesium supplements in Poland found 58.7% fell outside the allowed tolerance from the declared amount. [src:mglabel]',
      ],
      table: {
        caption: 'Common magnesium supplement forms compared',
        columns: ['Form', 'Magnesium by weight', 'Absorption and stomach effects', 'Sleep evidence'],
        rows: [
          ['Magnesium oxide', 'About 60% [src:mgchelate]', 'Less bioavailable than citrate; among the forms most often linked to diarrhea [src:ods]', 'Used in the 2012 trial in older adults [src:abbasi2012]'],
          ['Magnesium citrate', 'About 11% [src:mgchelate]', 'More bioavailable than oxide; dissolves well [src:ods]', 'No dedicated sleep trial found'],
          ['Magnesium glycinate (bisglycinate)', 'About 14% [src:mgchelate]', 'Less soluble in water than citrate [src:mgchelate]; not on the NIH list of forms most linked to diarrhea [src:ods]', 'One 2025 four-week trial, modest benefit [src:schuster2025]'],
          ['Magnesium L-threonate', 'About 8% [src:mgchelate]', 'Soluble; studied for its brain bioavailability [src:hausenblas2024]', 'One 2024 three-week trial, wearable-measured outcomes [src:hausenblas2024]'],
        ],
      },
    },
    {
      id: 'how-much-magnesium-for-sleep',
      heading: 'How much magnesium should you take for sleep?',
      paragraphs: [
        'Most sleep trials used roughly 250 mg to 500 mg of elemental magnesium a day, and the NIH sets the upper limit for supplemental magnesium at 350 mg a day for adults. [src:schuster2025] [src:abbasi2012] [src:ods] Staying at or under 350 mg from supplements keeps you within the limit; higher doses, like the 500 mg in the 2012 trial, belong under a clinician’s supervision.',
        'The recommended dietary allowance counts magnesium from every source, including food. It is 400 mg for men aged 19 to 30 and 420 mg after that, and 310 mg for women aged 19 to 30 and 320 mg after that. [src:ods] The upper limit is lower than the allowance because it covers only supplements and medicines, not food. [src:ods] Europe sets a lower supplement limit of 250 mg a day. [src:mgbioavail]',
        'For children and teenagers the supplement limit ranges from 65 mg to 350 mg depending on age, so adult-strength sleep products are not suitable for them. [src:ods] Antacids and laxatives also count toward the limit: one tablespoon of a common milk of magnesia product contains 500 mg of magnesium. [src:ods]',
      ],
      table: {
        caption: 'Magnesium RDA by age (all sources) and supplement upper limit',
        columns: ['Age', 'Men', 'Women', 'Supplement upper limit'],
        rows: [
          ['14 to 18', '410 mg', '360 mg', '350 mg [src:ods]'],
          ['19 to 30', '400 mg', '310 mg', '350 mg [src:ods]'],
          ['31 and older', '420 mg', '320 mg', '350 mg [src:ods]'],
          ['Pregnancy, 19 to 30', 'Not applicable', '350 mg', '350 mg [src:ods]'],
        ],
      },
    },
    {
      id: 'magnesium-deficiency-and-sleep',
      heading: 'Does magnesium help sleep only if you are deficient?',
      paragraphs: [
        'The evidence suggests people with low intake benefit most. In the 2025 bisglycinate trial, exploratory analyses found greater improvement in participants who reported less magnesium in their diet, and the authors suggested a subgroup of high responders. [src:schuster2025]',
        'Low intake is common. NHANES data from 2013 to 2016 showed 48% of Americans of all ages ate less magnesium than their estimated average requirement, with men over 70 and teenagers most likely to fall short. [src:ods] Symptomatic deficiency from diet alone is uncommon in otherwise healthy people, because the kidneys limit how much magnesium they excrete. [src:ods]',
        'Groups at higher risk of deficiency include people with gastrointestinal diseases, type 2 diabetes or alcohol dependence, and older adults, whose gut absorbs less magnesium and whose kidneys excrete more. [src:ods] Early signs include loss of appetite, nausea, vomiting, fatigue and weakness; numbness, cramps, seizures and abnormal heart rhythms can follow as it worsens. [src:ods] Blood tests are an imperfect guide, because less than 1% of the body’s magnesium is in the blood. [src:ods]',
        'Food is the first place to look: the NIH lists green leafy vegetables such as spinach, legumes, nuts, seeds and whole grains as good sources. [src:ods]',
      ],
    },
    {
      id: 'magnesium-safety-kidney-interactions',
      heading: 'Is magnesium safe? Kidney disease, drug interactions and side effects',
      paragraphs: [
        'Magnesium from food is not a safety concern for healthy people, but high doses from supplements or medicines can cause diarrhea, nausea and abdominal cramping. [src:ods] The forms most often reported to cause diarrhea are magnesium carbonate, chloride, gluconate and oxide. [src:ods]',
        'Kidney function is the key safety question. The risk of toxicity rises with impaired kidney function or kidney failure, because the body loses the ability to remove excess magnesium. [src:ods] Very large doses from laxatives and antacids, typically above 5,000 mg a day, have caused magnesium toxicity, including deaths, with symptoms such as low blood pressure, vomiting, difficulty breathing, irregular heartbeat and cardiac arrest. [src:ods]',
      ],
      bullets: [
        'Osteoporosis drugs (oral bisphosphonates such as alendronate): magnesium reduces their absorption, so take them at least 2 hours apart. [src:ods]',
        'Tetracycline and quinolone antibiotics (doxycycline, ciprofloxacin, levofloxacin): take the antibiotic at least 2 hours before or 4 to 6 hours after magnesium. [src:ods]',
        'Loop and thiazide diuretics (furosemide, hydrochlorothiazide) increase magnesium loss; potassium-sparing diuretics (spironolactone, amiloride) reduce it, which matters if you also supplement. [src:ods]',
        'Proton pump inhibitors for acid reflux can affect magnesium status; mention them to your clinician. [src:ods]',
        'Combination sleep products may add melatonin or herbs; check the full label so you know everything you are taking.',
      ],
    },
    {
      id: 'magnesium-vs-other-sleep-treatments',
      heading: 'How does magnesium compare with other sleep treatments?',
      paragraphs: [
        'Magnesium is a low-risk experiment for mild sleep trouble, not a replacement for proven insomnia care. The American College of Physicians strongly recommends cognitive behavioral therapy for insomnia (CBT-I) as the first treatment for every patient with chronic insomnia. [src:sateia2017]',
        'The 2021 meta-analysis authors concluded the literature was not good enough for physicians to make well-informed recommendations, while noting that magnesium is cheap and widely available. [src:mah2021] In practice, that means trying a modest dose for a few weeks, judging the result honestly, and stopping if nothing changes.',
      ],
    },
  ],

  whoFor: [
    'Older adults with mild insomnia symptoms, the group in most trials. [src:mah2021]',
    'Adults with self-reported poor sleep who eat few magnesium-rich foods. [src:schuster2025]',
    'People at higher risk of low magnesium, such as those with type 2 diabetes or gut conditions, after checking with a clinician. [src:ods]',
  ],
  notFor: [
    'Anyone with kidney disease or reduced kidney function, unless a clinician prescribes it. [src:ods]',
    'People taking bisphosphonates or tetracycline or quinolone antibiotics, unless doses are spaced as advised. [src:ods]',
    'Children and teens given adult-strength products; their upper limits are lower. [src:ods]',
    'People with long-standing insomnia, loud snoring or daytime sleepiness, who need an assessment rather than a supplement. [src:sateia2017]',
  ],

  doctor:
    'Talk to a clinician before taking magnesium if you have kidney disease, heart rhythm problems or take bisphosphonates, antibiotics, diuretics or proton pump inhibitors. [src:ods] See one for sleep that has been poor for months, because CBT-I is the first-line treatment for chronic insomnia, and for loud snoring, gasping at night or daytime sleepiness. [src:sateia2017] Seek urgent care for signs of magnesium toxicity such as vomiting, very low blood pressure, difficulty breathing or an irregular heartbeat. [src:ods]',

  cost:
    'Magnesium is among the cheaper supplements; oxide tablets usually cost least per dose, while glycinate, citrate and especially L-threonate cost more because each capsule carries less magnesium. We did not record specific prices. Compare products by cost per milligram of elemental magnesium, not per capsule, since the elemental share ranges from about 8% to about 60% by form. [src:mgchelate]',

  faqs: [
    {
      q: 'Which magnesium is best for sleep?',
      a: 'No trial has compared forms for sleep. Glycinate has one modest positive trial and is not among the forms the NIH links most often to diarrhea, while oxide carries the most magnesium per tablet but is less well absorbed. [src:schuster2025] [src:ods]',
    },
    {
      q: 'How much magnesium should I take for sleep?',
      a: 'Sleep trials have used about 250 mg to 500 mg of elemental magnesium a day. [src:schuster2025] [src:abbasi2012] The NIH upper limit for supplements is 350 mg a day for adults, so stay at or below that unless a clinician advises otherwise. [src:ods]',
    },
    {
      q: 'Does magnesium glycinate make you sleepy?',
      a: 'It is not a sedative. In a four-week trial, 250 mg of magnesium as bisglycinate modestly improved insomnia scores compared with placebo, with a small effect size. [src:schuster2025]',
    },
    {
      q: 'How long does magnesium take to work for sleep?',
      a: 'Trials measured results after three to eight weeks, not after one dose. [src:hausenblas2024] [src:abbasi2012] Give it a few weeks and stop if you notice no change.',
    },
    {
      q: 'Is it safe to take magnesium every night?',
      a: 'For healthy adults with normal kidney function, staying within 350 mg a day from supplements is considered safe. [src:ods] People with kidney problems should ask a clinician first because excess magnesium can build up. [src:ods]',
    },
    {
      q: 'Can you take magnesium and melatonin together?',
      a: 'Some combination sleep products contain both, and the NIH magnesium fact sheet does not address combining them. Count the magnesium toward the 350 mg supplement limit, and ask a pharmacist to check the full ingredient list against your other medicines. [src:ods]',
    },
    {
      q: 'What are signs of low magnesium?',
      a: 'Early signs include loss of appetite, nausea, vomiting, fatigue and weakness; numbness, cramps and heart rhythm changes can follow if it worsens. [src:ods]',
    },
  ],

  quotes: [
    {
      text: 'The Tolerable Upper Intake Level for supplemental magnesium is 350 mg for adults, and it ranges from 65 to 350 mg for children and adolescents, depending on age.',
      attribution: 'NIH Office of Dietary Supplements, Magnesium fact sheet for health professionals',
      sourceId: 'ods',
    },
    {
      text: 'The risk of magnesium toxicity increases with impaired renal function or kidney failure because the ability to remove excess magnesium is reduced or lost',
      attribution: 'NIH Office of Dietary Supplements, Magnesium fact sheet for health professionals',
      sourceId: 'ods',
    },
  ],

  sources: [
    { id: 'ods', title: 'Magnesium: Fact Sheet for Health Professionals', publisher: 'NIH Office of Dietary Supplements', url: 'https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/', date: 'accessed 2026-12' },
    { id: 'mah2021', title: 'Oral magnesium supplementation for insomnia in older adults: a Systematic Review & Meta-Analysis', publisher: 'Mah J, Pitre T. BMC Complementary Medicine and Therapies 21:125', url: 'https://pubmed.ncbi.nlm.nih.gov/33865376/', date: '2021' },
    { id: 'arab2023', title: 'The Role of Magnesium in Sleep Health: a Systematic Review of Available Literature', publisher: 'Arab A, Rafie N, Amani R, Shirani F. Biological Trace Element Research 201:121', url: 'https://pubmed.ncbi.nlm.nih.gov/35184264/', date: '2023' },
    { id: 'abbasi2012', title: 'The effect of magnesium supplementation on primary insomnia in elderly: A double-blind placebo-controlled clinical trial', publisher: 'Abbasi B et al. Journal of Research in Medical Sciences 17:1161', url: 'https://pubmed.ncbi.nlm.nih.gov/23853635/', date: '2012' },
    { id: 'hausenblas2024', title: 'Magnesium-L-threonate improves sleep quality and daytime functioning in adults with self-reported sleep problems: A randomized controlled trial', publisher: 'Hausenblas HA et al. Sleep Medicine: X 8:100121', url: 'https://pubmed.ncbi.nlm.nih.gov/39252819/', date: '2024' },
    { id: 'schuster2025', title: 'Magnesium Bisglycinate Supplementation in Healthy Adults Reporting Poor Sleep: A Randomized, Placebo-Controlled Trial', publisher: 'Schuster J et al. Nature and Science of Sleep 17:2027', url: 'https://pubmed.ncbi.nlm.nih.gov/40918053/', date: '2025-08-30' },
    { id: 'mgchelate', title: 'Synthesis and Chemical and Biological Evaluation of a Glycine Tripeptide Chelate of Magnesium (Table 1, magnesium content of common supplement forms)', publisher: 'Case DR, Zubieta J, Gonzalez R. Molecules 26', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8122334/', date: '2021' },
    { id: 'mgbioavail', title: 'Predicting and Testing Bioavailability of Magnesium Supplements', publisher: 'Nutrients 11(7):1663', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6683096/', date: '2019' },
    { id: 'mglabel', title: 'Is the Magnesium Content in Food Supplements Consistent with the Manufacturers’ Declarations?', publisher: 'Puścion-Jakubik A, Bartosiewicz N, Socha K. Nutrients 13(10):3416', url: 'https://pubmed.ncbi.nlm.nih.gov/34684417/', date: '2021-09-28' },
    { id: 'sateia2017', title: 'Clinical Practice Guideline for the Pharmacologic Treatment of Chronic Insomnia in Adults', publisher: 'Sateia MJ et al., American Academy of Sleep Medicine. Journal of Clinical Sleep Medicine 13(2):307', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5263087/', date: '2017' },
  ],
};
