import type { PublishedArticle } from './types';

export const melatoninSupplements: PublishedArticle = {
  slug: 'melatonin-supplements',
  useCase: 'sleep',
  title: 'Melatonin supplements',
  headings: { whoFor: 'Who should try melatonin?', notFor: 'Who should skip melatonin?', cost: 'How much do melatonin supplements cost?' },
  question: 'Does melatonin work for sleep, and how much should you take?',
  seoTitle: 'Melatonin for sleep: does it work, dose and safety',
  meta: 'Does melatonin work for sleep? What trials show for insomnia, jet lag, shift work and kids, the doses studied, label accuracy problems and who should skip it.',
  dek: 'Strong for jet lag and body-clock problems, weak for ordinary insomnia, and often mislabeled.',
  type: 'Supplements',
  format: 'Review',
  thumb: 'Mel',
  published: '2026-12-05',
  updated: '2026-12-05',

  answer:
    'Melatonin is a hormone the brain makes in response to darkness to set the body clock, and in the U.S. synthetic melatonin is sold as a dietary supplement. It works best for shifting the timing of sleep, as with jet lag and delayed sleep phase, while the American Academy of Sleep Medicine suggests against it for chronic insomnia because the evidence for that use is weak. [src:nccih] [src:sateia2017]',

  takeaways: [
    'Melatonin is a timing signal more than a sedative: the strongest evidence is for jet lag, where nine of ten trials found it reduced symptoms after flights crossing five or more time zones. [src:herxheimer2002]',
    'For chronic insomnia, the American Academy of Sleep Medicine suggests clinicians not use melatonin, a weak recommendation based on trials of 2 mg doses that showed no clinically meaningful benefit. [src:sateia2017]',
    'Labels are unreliable: in a 2023 test of 25 U.S. melatonin gummies, 22 were inaccurately labeled and actual melatonin ranged from 74% to 347% of the stated amount. [src:cohen2023]',
    'Doses as small as 0.1 mg to 0.3 mg can raise blood levels into the normal nighttime range, far below the 3 mg to 10 mg in many store products. [src:cohen2023]',
    'U.S. poison control reports of melatonin ingestion by children and teens rose 530% from 2012 to 2021, mostly accidental swallowing by young children at home. [src:lelak2022]',
    'In the United Kingdom melatonin is available only with a prescription, while in the U.S. it is not under FDA oversight like over-the-counter or prescription medicines. [src:nhs] [src:aasm-children]',
  ],

  atAGlance: [
    { label: 'What it is', value: 'A synthetic copy of the hormone the brain releases in darkness to signal night [src:nccih]' },
    { label: 'Best evidence', value: 'Jet lag after eastward flights across five or more time zones [src:herxheimer2002]' },
    { label: 'Weak or no support', value: 'Chronic insomnia in adults (AASM suggests against) [src:sateia2017]' },
    { label: 'Doses studied', value: '0.5 mg to 5 mg for jet lag; doses above 5 mg appear no more effective [src:herxheimer2002]' },
    { label: 'Common side effects', value: 'Headache, dizziness, nausea and sleepiness, usually mild [src:nccih]' },
    { label: 'Main interactions', value: 'Warfarin and other blood thinners, epilepsy medicines, fluvoxamine, the combined pill [src:nhs]' },
    { label: 'Regulation', value: 'Dietary supplement in the U.S.; prescription-only in the UK [src:aasm-children] [src:nhs]' },
  ],

  sections: [
    {
      id: 'what-is-melatonin',
      heading: 'What is melatonin and how does it affect sleep?',
      paragraphs: [
        'Melatonin is a hormone made by the pineal gland as light fades, and it tells the rest of the body that night has started. Light at night suppresses it, which is one reason screens and bright rooms can push sleep later. [src:nccih]',
        'Supplements are usually synthetic, though some are made from animal or microbial sources. Because melatonin mainly signals timing, it behaves differently from sedative sleeping pills: taken at the right hour it can move the body clock earlier, and taken at the wrong hour it can do little or even shift the clock the wrong way. The American Academy of Sleep Medicine notes that melatonin taken in the afternoon or evening shifts rhythms earlier, while a morning dose shifts them later. [src:nccih] [src:auger2015]',
        'That distinction explains most of the research. Melatonin performs well when the problem is a body clock out of step with the clock on the wall, such as after a long flight or in people whose sleep is stuck hours late. It performs poorly when the problem is lying awake for other reasons, which is most chronic insomnia.',
      ],
    },
    {
      id: 'does-melatonin-work',
      heading: 'Does melatonin work? The evidence by sleep problem',
      paragraphs: [
        'Melatonin has good evidence for jet lag, modest evidence for delayed sleep phase and some childhood sleep problems, and weak evidence for chronic insomnia and shift work. The table summarizes the main findings from reviews and guideline bodies.',
        'The insomnia finding surprises many people. The American Academy of Sleep Medicine’s 2017 guideline reviewed three trials of 2 mg melatonin in adults over 55 and judged the evidence very low quality; one trial measured sleep onset only 8.9 minutes faster than placebo, below the threshold the panel considered clinically significant. [src:sateia2017] The American College of Physicians reached a similar view and strongly recommends cognitive behavioral therapy for insomnia (CBT-I) as the first treatment. [src:nccih]',
        'For delayed sleep-wake phase disorder, where people cannot fall asleep until very late and struggle to wake, the academy issued a weak recommendation for strategically timed melatonin, noting low-quality and partly contradictory evidence. [src:auger2015] A later 2018 trial of 307 people found that melatonin taken one hour before the desired bedtime, combined with a set bedtime, helped them fall asleep about 34 minutes earlier. [src:nccih]',
      ],
      table: {
        caption: 'What the research shows for melatonin, by use',
        columns: ['Use', 'What the evidence shows', 'Strength'],
        rows: [
          ['Jet lag', 'Nine of ten trials found less jet lag after flights crossing five or more time zones when taken near bedtime at the destination [src:herxheimer2002]', 'Good'],
          ['Delayed sleep phase', 'About 34 minutes earlier sleep onset in a 307-person trial; AASM weak recommendation for [src:nccih] [src:auger2015]', 'Moderate to low'],
          ['Children with autism or ADHD', 'Fell asleep 37 and 20 minutes earlier on average in a 2019 review of 18 studies [src:nccih]', 'Moderate, short term only'],
          ['Shift work', 'About 24 more minutes of daytime sleep in one review of 7 studies; low-quality evidence [src:nccih]', 'Low'],
          ['Chronic insomnia in adults', 'No clinically meaningful benefit in 2 mg trials; AASM suggests against [src:sateia2017]', 'Weak against'],
          ['Older adults with dementia', 'AASM suggests avoiding melatonin for irregular sleep-wake rhythm in dementia [src:auger2015]', 'Weak against'],
        ],
      },
    },
    {
      id: 'melatonin-dose-and-timing',
      heading: 'How much melatonin should you take, and when?',
      paragraphs: [
        'For most adults the research supports a low dose taken at a deliberate time, not a large dose at lights-out. The body’s own nighttime levels can be reached with as little as 0.1 mg to 0.3 mg in young adults. [src:cohen2023]',
        'For jet lag, daily doses between 0.5 mg and 5 mg were similarly effective in the Cochrane review, with 5 mg helping people fall asleep a little faster; doses above 5 mg appeared no more effective, and a 2 mg slow-release form worked relatively poorly. The review found the timing mattered, with doses taken close to the target bedtime at the destination, between 10 p.m. and midnight. [src:herxheimer2002]',
        'For delayed sleep phase, positive adult studies used 5 mg taken between 7 p.m. and 9 p.m. for 28 days, and the best pediatric result used 0.15 mg per kilogram taken 1.5 to 2 hours before habitual bedtime. [src:auger2015] Those are clinical protocols worth setting up with a sleep clinician, because the right timing depends on when your body clock currently runs.',
      ],
      bullets: [
        'Start low: 0.5 mg worked about as well as 5 mg for jet lag, and doses above 5 mg added nothing. [src:herxheimer2002]',
        'Use it for a defined problem and period, such as a trip, rather than nightly for months; long-term safety data are lacking. [src:nccih]',
        'Avoid alcohol with melatonin, which can stop it working properly. [src:nhs]',
        'Plan for possible next-day grogginess; daytime sleepiness is one of the common side effects. [src:nhs]',
      ],
    },
    {
      id: 'melatonin-label-accuracy',
      heading: 'Do melatonin supplement labels match what is inside?',
      paragraphs: [
        'Often they do not. Because melatonin is a supplement in the U.S., no regulator checks each product’s dose before sale, and two independent laboratory studies found wide gaps between the label and the bottle.',
        'A 2017 study in the Journal of Clinical Sleep Medicine tested 31 melatonin supplements bought in Canada. Melatonin content ranged from 83% below to 478% above the label, and content varied by as much as 465% between lots of the same product. More than 71% missed their label claim by over 10%, and 26% contained serotonin, a related compound with drug effects. [src:erland2017]',
        'A 2023 JAMA study of 25 melatonin gummies sold in the U.S. found 22 inaccurately labeled. Only three were within 10% of the stated dose; actual melatonin ranged from 1.3 mg to 13.1 mg per serving, and one product contained no detectable melatonin but did contain 31.3 mg of CBD. [src:cohen2023] The authors calculated that children taking gummies as directed could be exposed to 40 to 130 times more melatonin than the amount needed to reach normal nighttime levels. [src:cohen2023]',
        'There is no way to verify a dose at home. A third-party certification seal shows a product was tested for what the label claims, but the studies above suggest assuming any given gummy could contain more or less than its label says.',
      ],
    },
    {
      id: 'melatonin-for-children',
      heading: 'Is melatonin safe for children?',
      paragraphs: [
        'Short-term melatonin at normal doses appears safe for most children, but sleep specialists advise talking to a clinician first and trying behavioral changes before any supplement. [src:nccih] [src:aasm-children] Side effects in children are usually mild and include drowsiness, bedwetting or more evening urination, headache, dizziness and agitation. [src:nccih]',
        'Accidental swallowing is the larger, measurable risk. A CDC report counted 260,435 melatonin ingestions among children and teens reported to U.S. poison centers from 2012 to 2021; yearly reports rose from 8,337 to 52,563. [src:lelak2022] Of those, 94.3% were unintentional and 83.8% involved children aged five or younger. [src:lelak2022]',
        'Most children had no serious harm, but 4,097 were hospitalized, 287 needed intensive care, five needed mechanical ventilation, and two children under two died at home. [src:lelak2022] The largest one-year jump, 37.9%, came between 2019 and 2020, at the start of the COVID-19 pandemic. [src:lelak2022] The American Academy of Sleep Medicine advises treating melatonin like any other medicine and keeping it out of children’s reach. [src:aasm-children]',
      ],
    },
    {
      id: 'melatonin-side-effects-interactions',
      heading: 'What are the side effects and drug interactions of melatonin?',
      paragraphs: [
        'Short-term use appears safe for most adults, with mild side effects such as headache, dizziness, nausea and sleepiness reported in a 2015 review. Long-term safety has not been well studied, and older people may stay drowsy longer because melatonin can remain active longer in their bodies. [src:nccih]',
        'Guideline authors have also noted headaches, low or high blood pressure, stomach upset, worsening depressive symptoms and impaired glucose tolerance in some reports, and advise caution with warfarin and in people with epilepsy based on case reports to the World Health Organization. [src:auger2015]',
      ],
      bullets: [
        'Blood thinners such as warfarin, and NSAIDs such as ibuprofen. [src:nhs]',
        'Anti-seizure medicines such as carbamazepine, and epilepsy itself. [src:nhs]',
        'Antidepressants such as fluvoxamine. [src:nhs]',
        'Other sleep medicines, such as zopiclone, which add to drowsiness. [src:nhs]',
        'The combined contraceptive pill and hormone replacement therapy. [src:nhs]',
        'Autoimmune conditions such as lupus, and liver or kidney problems, where the NHS says melatonin is not suitable. [src:nhs]',
      ],
    },
    {
      id: 'melatonin-regulation',
      heading: 'Why is melatonin sold over the counter in the U.S. but prescription-only elsewhere?',
      paragraphs: [
        'In the U.S., melatonin is regulated as a dietary supplement, which the FDA oversees less strictly than prescription or over-the-counter drugs. Several other countries require a prescription. [src:nccih]',
        'The UK is one example: the NHS lists melatonin as prescription-only and uses it for insomnia, sleep problems in people with learning disabilities and in children with ADHD, usually after other approaches have not worked. [src:nhs] The practical effect of the U.S. approach is the label variability described above: a prescription medicine must meet a specified dose, while supplement makers are responsible for their own quality checks. U.S. retail sales of melatonin rose about 150% from 2016 to 2020. [src:nccih]',
      ],
    },
  ],

  whoFor: [
    'Travelers crossing five or more time zones, especially flying east, who have had jet lag before. [src:herxheimer2002]',
    'Adults diagnosed with delayed sleep-wake phase disorder, using a timed dose agreed with a clinician. [src:auger2015]',
    'Children with autism, ADHD or delayed sleep phase whose clinician recommends it after behavioral steps. [src:nccih] [src:auger2015]',
    'Blind adults with non-24-hour sleep-wake rhythm disorder, for whom the AASM suggests timed melatonin. [src:auger2015]',
  ],
  notFor: [
    'Adults with long-standing insomnia looking for a nightly fix; CBT-I is the recommended first treatment. [src:nccih] [src:sateia2017]',
    'People taking warfarin or with epilepsy, unless a clinician supervises. [src:nccih]',
    'Older adults with dementia, for whom the AASM suggests avoiding melatonin for irregular sleep patterns. [src:auger2015]',
    'Pregnant or breastfeeding people, because research is lacking. [src:nccih]',
    'Anyone with an autoimmune condition, or liver or kidney problems, without medical advice. [src:nhs]',
  ],

  doctor:
    'See a clinician if trouble sleeping lasts more than a few weeks, if you snore loudly or stop breathing in sleep, or if you are sleepy during the day despite enough time in bed; these can signal insomnia that responds to CBT-I, sleep apnea or a circadian rhythm disorder. Ask before giving melatonin to a child, and before using it if you take blood thinners, anti-seizure medicine or antidepressants. [src:aasm-children] [src:nhs] Get emergency help if a child swallows a large amount, or for a seizure, chest pain or signs of a severe allergic reaction. [src:nhs]',

  cost:
    'Melatonin is one of the cheaper supplements on pharmacy shelves, and store-brand tablets usually cost less per dose than gummies or branded sleep blends. We did not record specific prices. Price does not predict dose accuracy: both independent label studies found mislabeling across product types and brands. [src:erland2017] [src:cohen2023]',

  faqs: [
    {
      q: 'How long does melatonin take to work?',
      a: 'Melatonin is a timing signal rather than a knockout pill, so how and when you take it matters more than speed. In the delayed sleep phase trial cited by NCCIH, people took it one hour before their desired bedtime. [src:nccih]',
    },
    {
      q: 'Is it safe to take melatonin every night?',
      a: 'Short-term use appears safe for most adults, but there are not enough long-term studies to say nightly use for months or years is safe. [src:nccih] If you need a sleep aid most nights, talk to a clinician about the cause and about CBT-I. [src:sateia2017]',
    },
    {
      q: 'Is 10 mg of melatonin too much?',
      a: 'It is far more than research suggests most people need: doses above 5 mg were no more effective for jet lag, and 0.1 mg to 0.3 mg can reach normal nighttime levels. [src:herxheimer2002] [src:cohen2023] Short-term use of up to 10 mg a day appears safe in healthy adults, according to a review cited by the AASM, but higher doses bring more side effects such as headache and sleepiness. [src:auger2015]',
    },
    {
      q: 'Can you overdose on melatonin?',
      a: 'Adults rarely have serious effects, but children who swallow gummies can. Of the children treated at a health care facility after melatonin ingestions from 2012 to 2021, 4,097 were hospitalized and 287 needed intensive care. [src:lelak2022]',
    },
    {
      q: 'Does melatonin help with jet lag?',
      a: 'Yes, it is the best-supported use. A Cochrane review found that 0.5 mg to 5 mg taken near bedtime at the destination reduced jet lag after flights crossing five or more time zones, with the benefit greatest when flying east. [src:herxheimer2002]',
    },
    {
      q: 'Are melatonin gummies accurately dosed?',
      a: 'Often not. In a 2023 JAMA study, only 3 of 25 U.S. melatonin gummies were within 10% of the labeled amount, and one contained CBD but no detectable melatonin. [src:cohen2023]',
    },
    {
      q: 'Why do I feel groggy after taking melatonin?',
      a: 'Next-day sleepiness is one of the most common side effects, and older people may be affected more because melatonin can stay active longer in their bodies. [src:nccih] [src:nhs] A lower dose or an earlier time may help; ask a clinician if it persists.',
    },
    {
      q: 'Do you need a prescription for melatonin?',
      a: 'Not in the U.S., where it is sold as a dietary supplement. [src:aasm-children] In the UK it is available only with a prescription. [src:nhs]',
    },
  ],

  quotes: [
    {
      text: 'Parents should talk to a health care professional before giving melatonin or any supplement to children.',
      attribution: 'American Academy of Sleep Medicine, health advisory on melatonin use in children and adolescents',
      sourceId: 'aasm-children',
    },
    {
      text: 'Some melatonin supplements may not contain what’s listed on the product label.',
      attribution: 'National Center for Complementary and Integrative Health',
      sourceId: 'nccih',
    },
  ],

  sources: [
    { id: 'nccih', title: 'Melatonin: What You Need To Know', publisher: 'National Center for Complementary and Integrative Health (NIH)', url: 'https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know', date: '2024-05' },
    { id: 'sateia2017', title: 'Clinical Practice Guideline for the Pharmacologic Treatment of Chronic Insomnia in Adults', publisher: 'Sateia MJ et al., American Academy of Sleep Medicine. Journal of Clinical Sleep Medicine 13(2):307', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5263087/', date: '2017' },
    { id: 'auger2015', title: 'Clinical Practice Guideline for the Treatment of Intrinsic Circadian Rhythm Sleep-Wake Disorders: An Update for 2015', publisher: 'Auger RR et al., American Academy of Sleep Medicine. Journal of Clinical Sleep Medicine 11(10):1199', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4582061/', date: '2015' },
    { id: 'herxheimer2002', title: 'Melatonin for the prevention and treatment of jet lag', publisher: 'Herxheimer A, Petrie KJ. Cochrane Database of Systematic Reviews, CD001520', url: 'https://pubmed.ncbi.nlm.nih.gov/11279722/', date: '2002' },
    { id: 'erland2017', title: 'Melatonin Natural Health Products and Supplements: Presence of Serotonin and Significant Variability of Melatonin Content', publisher: 'Erland LAE, Saxena PK. Journal of Clinical Sleep Medicine 13(2):275', url: 'https://pubmed.ncbi.nlm.nih.gov/27855744/', date: '2017-02-15' },
    { id: 'cohen2023', title: 'Quantity of Melatonin and CBD in Melatonin Gummies Sold in the US', publisher: 'Cohen PA, Avula B, Wang YH, Katragunta K, Khan I. JAMA 329(16):1401', url: 'https://doi.org/10.1001/jama.2023.2296', date: '2023-04-25' },
    { id: 'lelak2022', title: 'Pediatric Melatonin Ingestions — United States, 2012–2021', publisher: 'Lelak K et al. CDC Morbidity and Mortality Weekly Report 71(22):725', url: 'https://www.cdc.gov/mmwr/volumes/71/wr/mm7122a1.htm', date: '2022-06-03' },
    { id: 'aasm-children', title: 'Melatonin use in children and adolescents: health advisory', publisher: 'American Academy of Sleep Medicine', url: 'https://aasm.org/advocacy/position-statements/melatonin-use-in-children-and-adolescents-health-advisory/', date: '2022-09-09' },
    { id: 'nhs', title: 'Melatonin', publisher: 'NHS (UK)', url: 'https://www.nhs.uk/medicines/melatonin/', date: '2026-11-06' },
  ],
};
