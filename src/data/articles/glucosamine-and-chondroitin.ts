import type { PublishedArticle } from './types';

export const glucosamineAndChondroitin: PublishedArticle = {
  slug: 'glucosamine-and-chondroitin',
  useCase: 'joint-pain',
  title: 'Glucosamine and chondroitin',
  headings: { whoFor: 'Who might try glucosamine and chondroitin?', notFor: 'Who should skip glucosamine and chondroitin?', cost: 'How much do glucosamine and chondroitin cost?' },
  question: 'Do glucosamine and chondroitin work for knee arthritis?',
  seoTitle: 'Do glucosamine and chondroitin work for knee arthritis?',
  meta: 'Glucosamine and chondroitin for osteoarthritis: what the GAIT trial and ACR guideline found, sulfate vs HCl, label accuracy, warfarin risk and who should skip.',
  dek: 'The evidence on glucosamine and chondroitin for knee, hip and hand osteoarthritis, which forms were studied, and the safety issues to check first.',
  type: 'Supplements',
  format: 'Review',
  thumb: 'Gluco',
  published: '2026-12-05',
  updated: '2026-12-05',

  answer:
    'Glucosamine and chondroitin are dietary supplements made from components of cartilage, sold alone or together to ease osteoarthritis pain and, in theory, slow joint wear. For most people with knee osteoarthritis they work little or no better than a placebo: the large GAIT trial found no significant benefit overall, and the American College of Rheumatology strongly recommends against glucosamine and against chondroitin for the knee and hip. [src:clegg-2006] [src:acr-2019]',

  takeaways: [
    'In the GAIT trial of 1,583 people with knee osteoarthritis, neither glucosamine, chondroitin nor the combination relieved pain significantly better than placebo after 24 weeks. [src:clegg-2006]',
    'The 2019 American College of Rheumatology and Arthritis Foundation guideline strongly recommends against glucosamine for knee, hip and hand osteoarthritis, and against chondroitin for the knee and hip. [src:acr-2019]',
    'Chondroitin is the one exception: the same guideline conditionally recommends it for hand osteoarthritis, based on a single trial. [src:acr-2019]',
    'Glucosamine and chondroitin can increase the effect of warfarin and raise the risk of serious bleeding, so people on warfarin should not take them. [src:medlineplus-glucosamine]',
    'Industry-independent trials show smaller effects than commercially funded ones, which is a large part of why guideline bodies disagree with some supplement ratings. [src:wandel-2010]',
  ],

  atAGlance: [
    { label: 'What it is', value: 'Glucosamine (sulfate or hydrochloride) and chondroitin sulfate, alone or combined [src:medlineplus-glucosamine]' },
    { label: 'Usual dose studied', value: 'Glucosamine 1,500 mg and chondroitin 1,200 mg a day [src:clegg-2006]' },
    { label: 'Knee pain evidence', value: 'No significant benefit over placebo overall in GAIT [src:clegg-2006]' },
    { label: 'Guideline position', value: 'ACR/AF 2019: strongly against glucosamine; chondroitin conditionally for hand OA only [src:acr-2019]' },
    { label: 'Joint structure', value: 'Effect on cartilage loss uncertain; trials inconsistent [src:nccih]' },
    { label: 'Main risks', value: 'Warfarin bleeding interaction; shellfish source; possible eye pressure and asthma concerns [src:medlineplus-glucosamine]' },
  ],

  sections: [
    {
      id: 'what-they-are',
      heading: 'What are glucosamine and chondroitin supplements?',
      paragraphs: [
        'Glucosamine and chondroitin are natural compounds in and around joint cartilage, sold in the United States as dietary supplements for osteoarthritis. Glucosamine supplements come as glucosamine sulfate, glucosamine hydrochloride or N-acetyl glucosamine, and the body uses glucosamine to build tendons, ligaments, cartilage and joint fluid. [src:medlineplus-glucosamine] Chondroitin sulfate is a building block of cartilage, usually made from shark or cow cartilage, and is commonly taken together with glucosamine. [src:medlineplus-chondroitin]',
        'Supplement glucosamine often comes from the shells of shrimp, lobster and crab. [src:medlineplus-glucosamine] In some other countries, certain preparations are sold as prescription drugs rather than supplements, and some of the more favorable research used those prescription formulations. [src:nccih]',
        'The idea behind them is that supplying cartilage building blocks might ease pain or slow the cartilage breakdown of osteoarthritis. Despite weak trial results, glucosamine remains among the most commonly used dietary supplements in the U.S., and the ACR panel noted that many patients believe it works. [src:acr-2019]',
      ],
    },
    {
      id: 'gait-trial',
      heading: 'What did the GAIT trial find about glucosamine and chondroitin for knee pain?',
      paragraphs: [
        'The Glucosamine/chondroitin Arthritis Intervention Trial (GAIT), published in 2006, found that neither supplement, alone or together, reduced knee pain effectively in the group as a whole. [src:clegg-2006] It randomly assigned 1,583 people with painful knee osteoarthritis to 1,500 mg of glucosamine a day, 1,200 mg of chondroitin sulfate a day, both, 200 mg of the prescription anti-inflammatory celecoxib, or placebo for 24 weeks. [src:clegg-2006]',
        'The main measure was whether knee pain fell by at least 20%. Placebo alone achieved that in 60.1% of people, which shows how strong the placebo response is in arthritis pain. Glucosamine beat placebo by 3.9 percentage points, chondroitin by 5.3 points and the combination by 6.5 points, none statistically significant; celecoxib beat placebo by 10.0 points, which was significant. [src:clegg-2006]',
        'One subgroup result is often quoted. In the 354 people with moderate-to-severe pain, 79.2% responded to the combination against 54.3% on placebo. [src:clegg-2006] The authors called this exploratory, meaning it suggests a question for future research rather than a proven benefit.',
      ],
      table: {
        caption: 'GAIT trial: share of people whose knee pain fell by 20% or more at 24 weeks',
        columns: ['Treatment (daily dose)', 'Difference from placebo', 'Statistically significant?'],
        rows: [
          ['Placebo', 'Reference: 60.1% responded [src:clegg-2006]', 'Not applicable'],
          ['Glucosamine 1,500 mg', '+3.9 percentage points [src:clegg-2006]', 'No (P=0.30) [src:clegg-2006]'],
          ['Chondroitin sulfate 1,200 mg', '+5.3 percentage points [src:clegg-2006]', 'No (P=0.17) [src:clegg-2006]'],
          ['Glucosamine plus chondroitin', '+6.5 percentage points [src:clegg-2006]', 'No (P=0.09) [src:clegg-2006]'],
          ['Celecoxib 200 mg', '+10.0 percentage points [src:clegg-2006]', 'Yes (P=0.008) [src:clegg-2006]'],
        ],
      },
    },
    {
      id: 'broader-evidence',
      heading: 'What does the wider research say about glucosamine and chondroitin?',
      paragraphs: [
        'Pooled analyses give a mixed but mostly unimpressive picture. A 2010 network meta-analysis in the BMJ of 10 large trials in 3,803 people with knee or hip osteoarthritis found pain reductions on a 10 cm scale of 0.4 cm for glucosamine, 0.3 cm for chondroitin and 0.5 cm for the combination, all below the 0.9 cm the authors set as the smallest difference patients would notice. [src:wandel-2010] It also found that industry-independent trials showed smaller effects than commercially funded ones. [src:wandel-2010]',
        'Chondroitin looks somewhat better in short studies. A 2015 Cochrane review of 43 trials found chondroitin reduced pain more than placebo in studies under six months, with an 8-point greater improvement on a 100-point scale, but rated most of the trials low quality. [src:singh-2015] In the two large, low-risk-of-bias trials, a 20% reduction in knee pain was reached by 53 of 100 people on chondroitin against 47 of 100 on placebo. [src:singh-2015]',
        'Effects on joint structure are uncertain. NCCIH notes that trials of joint space narrowing have been inconsistent: a GAIT-related U.S. study found no difference from placebo, while a 2015 Australian trial saw less narrowing with the combination. [src:nccih] For the hip, a 2008 trial of 222 people found two years of glucosamine sulfate no better than placebo for pain, function or joint structure. [src:nccih]',
      ],
    },
    {
      id: 'guidelines',
      heading: 'What do arthritis guidelines recommend about glucosamine and chondroitin?',
      paragraphs: [
        'The 2019 ACR and Arthritis Foundation guideline strongly recommends against glucosamine for knee, hip and hand osteoarthritis, and against chondroitin and glucosamine-chondroitin combinations for the knee and hip. [src:acr-2019] The panel said the data with the lowest risk of bias show no important benefit over placebo and raised concerns about publication bias in industry-sponsored studies. [src:acr-2019] It made chondroitin a conditional recommendation for hand osteoarthritis because a single trial suggested pain relief without harm. [src:acr-2019] That trial, in 162 people over six months, found greater improvement in hand pain and function with chondroitin than placebo. [src:nccih]',
        'Not every body agrees. NCCIH reports that the 2019 OARSI guideline also strongly recommends against glucosamine for knee osteoarthritis, while the 2021 American Academy of Orthopaedic Surgeons guideline lists glucosamine among supplements that may help pain and function in mild-to-moderate knee osteoarthritis. [src:nccih] The Natural Medicines monograph on MedlinePlus rates glucosamine sulfate likely effective for knee osteoarthritis pain after at least 4 weeks. [src:medlineplus-glucosamine] The difference partly reflects how much weight each body gives to older, industry-funded trials. [src:wandel-2010]',
      ],
      bullets: [
        'ACR/Arthritis Foundation 2019: strongly against glucosamine (knee, hip, hand); strongly against chondroitin (knee, hip); conditionally for chondroitin (hand). [src:acr-2019]',
        'OARSI 2019: strongly against glucosamine for knee osteoarthritis. [src:nccih]',
        'AAOS 2021: glucosamine may help mild-to-moderate knee osteoarthritis. [src:nccih]',
        'AAOS 2017 (hip): moderate-strength evidence does not support glucosamine sulfate. [src:nccih]',
      ],
    },
    {
      id: 'sulfate-vs-hcl',
      heading: 'Is glucosamine sulfate better than glucosamine hydrochloride?',
      paragraphs: [
        'Possibly, but the evidence is not clean. The MedlinePlus monograph says products containing glucosamine hydrochloride do not seem to work as well as glucosamine sulfate unless combined with other ingredients. [src:medlineplus-glucosamine] NCCIH reports that in a 2014 analysis of 25 studies, those using a prescription glucosamine formulation tended to have more favorable results, but warns this may reflect bias because most of those studies were older, industry-funded and at high risk of bias. [src:nccih]',
        'The ACR panel noted that there is no clear biological explanation for why the salt form should change efficacy. [src:acr-2019] If you try glucosamine anyway, the sulfate form is the one most often studied, at 1,500 mg a day. [src:medlineplus-glucosamine]',
      ],
    },
    {
      id: 'quality',
      heading: 'Do glucosamine and chondroitin supplements contain what the label says?',
      paragraphs: [
        'Not always. A 2002 laboratory analysis of 14 over-the-counter glucosamine sulfate products found the amount of glucosamine free base ranged from 41% to 108% of the label claim. [src:russell-2002] The MedlinePlus monograph also notes that some products have contained glucosamine hydrochloride when the label listed glucosamine sulfate. [src:medlineplus-glucosamine]',
        'To reduce the risk of a mislabeled product, look for an independent verification seal from a third-party testing program on the label, check that the label states the salt form (sulfate or hydrochloride) and milligrams per serving, and be wary of blends that add many other ingredients in small amounts. None of this makes the supplement more effective; it only makes it more likely you get the dose on the label.',
      ],
    },
    {
      id: 'safety',
      heading: 'Are glucosamine and chondroitin safe, and who should avoid them?',
      paragraphs: [
        'For most people they are low risk. NCCIH says no major safety problems have been found in large studies, and GAIT reported adverse events that were mild, infrequent and evenly spread across groups. [src:nccih] [src:clegg-2006] The ACR panel likewise judged the potential toxicity of glucosamine to be low. [src:acr-2019]',
        'The serious exception is warfarin. MedlinePlus rates glucosamine plus warfarin a major interaction and advises against the combination, because it can increase warfarin’s effect and the risk of serious bruising and bleeding. [src:medlineplus-glucosamine] An FDA review found 20 MedWatch reports of altered clotting in warfarin users taking glucosamine or glucosamine-chondroitin, including one brain bleed, plus 21 reports of raised INR in the World Health Organization database, 17 of which resolved when glucosamine was stopped. [src:knudsen-2008]',
      ],
      bullets: [
        'Warfarin: do not combine; glucosamine with or without chondroitin can raise bleeding risk. [src:medlineplus-glucosamine]',
        'Shellfish allergy: glucosamine is often made from shellfish shells, so talk to a clinician first. [src:medlineplus-glucosamine]',
        'Glaucoma: glucosamine might raise eye pressure. [src:medlineplus-glucosamine]',
        'Asthma: both glucosamine and chondroitin might make asthma worse. [src:medlineplus-glucosamine] [src:medlineplus-chondroitin]',
        'Diabetes: glucosamine may raise blood sugar in some people, though most research in people with diabetes shows no increase; monitor if you start it. [src:nccih] [src:medlineplus-glucosamine]',
        'Prostate cancer: MedlinePlus advises against chondroitin for people with prostate cancer or at high risk until more is known. [src:medlineplus-chondroitin]',
        'Pregnancy and breastfeeding: little is known about safety, so avoid. [src:nccih]',
      ],
    },
  ],

  whoFor: [
    'People with hand osteoarthritis who want to try chondroitin, the one use the ACR guideline conditionally supports. [src:acr-2019]',
    'People with knee osteoarthritis who understand the evidence is weak and want a time-limited trial alongside exercise and weight management, which the ACR strongly recommends. [src:acr-2019]',
    'People who cannot take anti-inflammatory drugs and have discussed options with their clinician, accepting that benefit over placebo is small or absent. [src:wandel-2010]',
  ],

  notFor: [
    'Anyone taking warfarin. [src:medlineplus-glucosamine]',
    'People with a shellfish allergy, unless a clinician approves a product. [src:medlineplus-glucosamine]',
    'People with glaucoma or asthma, without medical advice first. [src:medlineplus-glucosamine]',
    'People with prostate cancer or at high risk, for chondroitin. [src:medlineplus-chondroitin]',
    'Pregnant or breastfeeding people. [src:nccih]',
    'Anyone hoping to rebuild cartilage; effects on joint structure are uncertain. [src:nccih]',
  ],

  doctor:
    'See a clinician if joint pain comes with swelling, redness, warmth or fever, follows an injury, wakes you at night, or limits walking or daily tasks, since these need diagnosis rather than a supplement. The ACR’s strongest recommendations for knee and hip osteoarthritis are for exercise, weight loss when needed, self-management programs, tai chi, cane use and anti-inflammatory medicines, so ask about those first. [src:acr-2019] Talk to a clinician or pharmacist before starting if you take warfarin or another blood thinner, have diabetes, glaucoma, asthma or a shellfish allergy, or are pregnant. [src:medlineplus-glucosamine] [src:nccih]',

  cost:
    'Glucosamine and chondroitin are widely sold over the counter as single-ingredient and combination products. HealthCheck did not check retail prices for this guide. Because the doses studied were 1,500 mg of glucosamine and 1,200 mg of chondroitin a day, compare products by cost per daily dose at those amounts rather than per bottle. [src:clegg-2006] The authors of the 2010 BMJ network meta-analysis argued that health insurers should not cover these preparations, given the lack of a meaningful benefit. [src:wandel-2010]',

  faqs: [
    {
      q: 'Does glucosamine actually work for knee pain?',
      a: 'For most people, not much better than a placebo. In GAIT, glucosamine helped 3.9 percentage points more people than placebo, a difference that was not statistically significant. [src:clegg-2006] The ACR strongly recommends against it. [src:acr-2019]',
    },
    {
      q: 'Is glucosamine with chondroitin better than either alone?',
      a: 'Not clearly. In GAIT the combination did slightly better than placebo but not significantly so, apart from an exploratory subgroup with moderate-to-severe pain. [src:clegg-2006] A 2018 analysis of 29 studies found pain relief with each supplement alone but not with the combination. [src:nccih]',
    },
    {
      q: 'Can glucosamine rebuild cartilage?',
      a: 'There is no good evidence it does. NCCIH says it is uncertain whether glucosamine and chondroitin have any effect on joint structure, and trials have been inconsistent. [src:nccih] The 2010 BMJ meta-analysis found differences in joint space narrowing were minute. [src:wandel-2010]',
    },
    {
      q: 'How long does glucosamine take to work?',
      a: 'Studies supporting glucosamine sulfate used it for at least 4 weeks, and GAIT measured results at 24 weeks. [src:medlineplus-glucosamine] [src:clegg-2006] If you notice no change after about three months, there is little reason to keep paying for it.',
    },
    {
      q: 'Can I take glucosamine if I am allergic to shellfish?',
      a: 'Talk to your clinician first. Glucosamine is often produced from shrimp, lobster and crab shells. [src:medlineplus-glucosamine]',
    },
    {
      q: 'Is it safe to take glucosamine with warfarin?',
      a: 'No. Glucosamine with or without chondroitin can increase warfarin’s effect and the risk of serious bleeding, and MedlinePlus advises against the combination. [src:medlineplus-glucosamine] An FDA review of case reports linked the pair to raised INR and bleeding. [src:knudsen-2008]',
    },
    {
      q: 'Does glucosamine raise blood sugar?',
      a: 'It may in some people, according to NCCIH, though most research in people with diabetes has not shown an increase. [src:nccih] [src:medlineplus-glucosamine] If you have diabetes, check your readings when you start.',
    },
    {
      q: 'Does chondroitin help hand arthritis?',
      a: 'It may. The ACR conditionally recommends chondroitin for hand osteoarthritis, based on one trial in 162 people that found less hand pain and better function than placebo over six months. [src:acr-2019] [src:nccih]',
    },
  ],

  quotes: [
    {
      text: 'Glucosamine is strongly recommended against in patients with knee, hip, and/or hand OA.',
      attribution: 'American College of Rheumatology and Arthritis Foundation, 2019 osteoarthritis guideline',
      sourceId: 'acr-2019',
    },
    {
      text: 'No major safety problems have been identified in large studies of glucosamine and chondroitin for osteoarthritis.',
      attribution: 'National Center for Complementary and Integrative Health',
      sourceId: 'nccih',
    },
  ],

  sources: [
    { id: 'clegg-2006', title: 'Glucosamine, Chondroitin Sulfate, and the Two in Combination for Painful Knee Osteoarthritis (GAIT)', publisher: 'Clegg DO, Reda DJ, Harris CL, et al. New England Journal of Medicine 354(8):795', url: 'https://doi.org/10.1056/NEJMoa052771', date: '2006-02-23' },
    { id: 'nccih', title: 'Glucosamine and Chondroitin for Osteoarthritis: What You Need To Know', publisher: 'National Center for Complementary and Integrative Health (NIH)', url: 'https://www.nccih.nih.gov/health/glucosamine-and-chondroitin-for-osteoarthritis', date: '2023-10' },
    { id: 'acr-2019', title: '2019 American College of Rheumatology/Arthritis Foundation Guideline for the Management of Osteoarthritis of the Hand, Hip, and Knee', publisher: 'Kolasinski SL, Neogi T, Hochberg MC, et al. Arthritis & Rheumatology 72(2):220', url: 'https://doi.org/10.1002/art.41142', date: '2020' },
    { id: 'medlineplus-glucosamine', title: 'Glucosamine', publisher: 'MedlinePlus, U.S. National Library of Medicine (Natural Medicines monograph)', url: 'https://medlineplus.gov/druginfo/natural/807.html', date: '2026-11-02' },
    { id: 'medlineplus-chondroitin', title: 'Chondroitin Sulfate', publisher: 'MedlinePlus, U.S. National Library of Medicine (Natural Medicines monograph)', url: 'https://medlineplus.gov/druginfo/natural/744.html', date: '2026-11-02' },
    { id: 'singh-2015', title: 'Chondroitin for osteoarthritis', publisher: 'Singh JA, Noorbaloochi S, MacDonald R, et al. Cochrane Database of Systematic Reviews CD005614', url: 'https://doi.org/10.1002/14651858.CD005614.pub2', date: '2015-01-28' },
    { id: 'wandel-2010', title: 'Effects of glucosamine, chondroitin, or placebo in patients with osteoarthritis of hip or knee: network meta-analysis', publisher: 'Wandel S, Jüni P, Tendal B, et al. BMJ 341:c4675', url: 'https://doi.org/10.1136/bmj.c4675', date: '2010-09-16' },
    { id: 'knudsen-2008', title: 'Potential glucosamine-warfarin interaction resulting in increased international normalized ratio: case report and review of the literature and MedWatch database', publisher: 'Knudsen JF, Sokol GH. Pharmacotherapy 28(4):540', url: 'https://doi.org/10.1592/phco.28.4.540', date: '2008' },
    { id: 'russell-2002', title: 'Active ingredient consistency of commercially available glucosamine sulfate products', publisher: 'Russell AS, Aghazadeh-Habashi A, Jamali F. Journal of Rheumatology 29(11):2407', url: 'https://pubmed.ncbi.nlm.nih.gov/12415601/', date: '2002' },
  ],
};
