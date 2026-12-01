import type { CalciumPage } from '../types';

/**
 * /calcium-score/zero/ — "calcium score of 0" (250/mo, KD 1), plus the
 * warranty-period and statin questions people ask after a zero.
 * Information gain: the two different "warranty period" definitions side by
 * side, warranty length by sex and race, and the cases where a zero does not
 * reassure, each from the primary study.
 */
export const zero: CalciumPage = {
  slug: 'zero',
  keyword: 'calcium score of 0',
  alsoTargets: ['calcium score 0', 'zero calcium score', 'cac score of zero', 'calcium score warranty period'],
  title: 'What does a calcium score of 0 mean?',
  metaTitle: 'Calcium score of 0: what it means and how long it lasts',
  metaDescription:
    'A calcium score of 0 means no calcified plaque was seen. What the studies show about risk, when a zero does not reassure, and when to rescan.',
  status: 'draft',
  updated: '2026-12-01',

  answer:
    'A calcium score of 0 means the CT found no calcified plaque in your coronary arteries. In the MESA study, people with a zero had 10-year rates of heart attack, stroke and related events between 1.3% and 5.6%, depending on age, sex and race. [src:budoff2018] It is the lowest-risk result the scan can give, though it does not rule out soft plaque, and its reassurance fades with time.',
  answerFacts: ['cac-zero-001'],

  sections: [
    {
      id: 'how-low',
      heading: 'How low is the risk with a zero?',
      blocks: [
        {
          type: 'p',
          text: 'Low, and measured in several large groups. Among 44,052 people referred for a calcium scan without symptoms, the 45% with a zero died at a rate of 0.87 per 1,000 person-years over about five and a half years, against 7.48 for those scoring above 10. [src:blaha2009]',
          facts: ['cac-zero-004'],
        },
        {
          type: 'p',
          text: 'A single-center study followed 9,715 people for a mean of 14.6 years. Survival was 95.1% with a score of 0 and 83.7% with any calcium. [src:valenti2015]',
          facts: ['cac-zero-007'],
        },
        {
          type: 'p',
          text: 'MESA investigators put it as a threshold: with a zero, 10-year event rates were almost exclusively below 5%; with 100 or more, consistently above 7.5%. [src:budoff2018] That 7.5% line is where cholesterol guidelines start recommending statins, which is why a zero so often changes the decision.',
          facts: ['cac-zero-002'],
        },
        {
          type: 'callout',
          label: 'Even a little calcium counts.',
          text: 'In MESA, a score of 1 to 10 carried about three times the risk of a hard coronary event that a zero did (hazard ratio 3.23). [src:budoff2009]',
          facts: ['cac-zero-022'],
        },
      ],
    },
    {
      id: 'when-zero-misleads',
      heading: 'When does a zero not mean low risk?',
      blocks: [
        {
          type: 'p',
          text: 'When you smoke, have diabetes or have a strong family history of early heart disease. Among people with a zero in the large referral study, smoking (hazard ratio 3.97) and diabetes (3.36) were associated with most of the few deaths that did occur. [src:blaha2009]',
          facts: ['cac-zero-005'],
        },
        {
          type: 'p',
          text: 'The long-term study found the same pattern: diabetes, active smoking and high blood pressure were each associated with higher mortality despite a zero, with hazard ratios of 2.53, 1.95 and 1.58. [src:valenti2015] In MESA, current smoking (4.93) and diabetes (3.09) were risk factors for coronary events among people with a score of 0. [src:budoff2009]',
          facts: ['cac-zero-010', 'cac-zero-022'],
        },
        {
          type: 'p',
          text: 'The guidelines carve out the same exceptions. The cholesterol guideline says statins may be withheld or delayed with a zero, "except in cigarette smokers, those with diabetes mellitus, and those with a strong family history of premature ASCVD." [src:aha-acc2018]',
          facts: ['cac-zero-017'],
        },
      ],
    },
    {
      id: 'soft-plaque',
      heading: 'Can you have plaque with a calcium score of 0?',
      blocks: [
        {
          type: 'p',
          text: 'Yes. Calcium scoring sees only calcified plaque, and soft plaque can be present without it. Most of the evidence comes from people who already had chest pain, so it overstates the problem for someone being screened without symptoms.',
          facts: [],
        },
        {
          type: 'list',
          items: [
            {
              text: 'In the international CONFIRM registry of patients with symptoms and a zero, 84% had no coronary disease on CT angiography, 13% had non-obstructive narrowing and 3.5% had a blockage of 50% or more. [src:villines2011]',
              facts: ['cac-zero-018'],
            },
            {
              text: 'A meta-analysis of over 92,000 chest-pain patients found non-obstructive plaque in 13% of stable patients with a zero, but a low annual event rate of 0.5%. [src:agha2022]',
              facts: ['cac-zero-020'],
            },
            {
              text: 'In a Bronx registry of patients with stable angina, 89 of 1,237 people with no calcium (7%) had plaque on CT angiography. [src:fattouh2023]',
              facts: ['cac-zero-021'],
            },
          ],
        },
        {
          type: 'p',
          text: 'If you have chest pain or shortness of breath on exertion, a zero is not a reason to skip further testing. In CONFIRM, symptomatic patients with a zero and a significant blockage had an event rate of 3.9%, against 0.8% for those with a zero and no obstructive disease. [src:villines2011]',
          facts: ['cac-zero-019'],
        },
      ],
    },
    {
      id: 'how-long',
      heading: 'How long does a zero last, and when should you rescan?',
      blocks: [
        {
          type: 'p',
          text: 'Researchers call this the "warranty period", and two studies define it differently, which is why you will see answers anywhere from three to fifteen years.',
          facts: [],
        },
        {
          type: 'table',
          caption: 'Two ways to measure how long a calcium score of 0 stays reassuring',
          columns: ['Study', 'What "warranty" means', 'Result'],
          rows: [
            [
              'Valenti et al., 9,715 people, 14.6 years of follow-up',
              'Yearly death rate stays below 1%',
              'Almost 15 years at low and intermediate risk; 5 to 6 years at high clinical risk [src:valenti2015]',
            ],
            [
              'Dzaye et al., MESA',
              'Time until a quarter of people with a zero develop some calcium (25% conversion)',
              '3.5 years in White men to 7.4 years in Chinese women; rescanning suggested at 3 to 7 years [src:dzaye2021]',
            ],
          ],
          facts: ['cac-zero-007', 'cac-zero-008', 'cac-zero-009', 'cac-zero-012', 'cac-zero-013'],
          sourceId: 'dzaye2021',
        },
        {
          type: 'p',
          text: 'The MESA analysis is the one to use for deciding when to rescan, because it tracks new calcium rather than deaths. New calcium appeared at about 2–3% per year in the first 2 years after a zero, rising to about 4–5% per year from years 4 to 10. [src:dzaye2021] Ten years on, 53% had a score above 0, 36% above 10 and 8% above 100. [src:dzaye2021]',
          facts: ['cac-prev-008', 'cac-zero-011'],
        },
        {
          type: 'p',
          text: 'Diabetes shortened the warranty most: 4.3 years instead of 6.9 in women, and 3.1 instead of 4.8 in men. [src:dzaye2021] The guideline’s 5-to-10-year window for reassessing assumes none of the exceptions above apply. [src:acc-aha2019]',
          facts: ['cac-zero-014', 'cac-zero-016'],
        },
        {
          type: 'chart',
          chart: {
            id: 'chart-warranty',
            title: 'A zero lasts about twice as long in Chinese men as in White men',
            alt: 'Bar chart of the MESA warranty period of a calcium score of 0, in years until 25% develop calcium: White men 3.5, White women 6.0, Chinese men 6.7, Chinese women 7.4.',
            unit: 'Years until 25% develop calcium',
            max: 8,
            bars: [
              { label: 'White men', value: 3.5, display: '3.5 yrs', highlight: true },
              { label: 'White women', value: 6.0, display: '6.0 yrs' },
              { label: 'Chinese men', value: 6.7, display: '6.7 yrs' },
              { label: 'Chinese women', value: 7.4, display: '7.4 yrs' },
            ],
            sourceLine: 'MESA, Dzaye et al., JACC Cardiovasc Imaging 2021',
            facts: ['cac-zero-013'],
            sourceId: 'dzaye2021',
          },
        },
        {
          type: 'p',
          text: 'Rescanning has a limit too: in MESA, 19% of all 10-year coronary events among people who started with a zero happened before a rescan at 3 to 5 years would have been done. [src:dzaye2021]',
          facts: ['cac-zero-015'],
        },
      ],
    },
    {
      id: 'statin',
      heading: 'Do you need a statin if your calcium score is 0?',
      blocks: [
        {
          type: 'p',
          text: 'Usually not yet, if you are at intermediate risk and none of the exceptions apply. The ACC/AHA prevention guideline says it is reasonable to withhold statins with a zero and reassess in 5 to 10 years, "as long as higher-risk conditions are absent (e.g., diabetes, family history of premature CHD, cigarette smoking)." [src:acc-aha2019]',
          facts: ['cac-zero-016'],
        },
        {
          type: 'p',
          text: 'The data behind that advice: among 13,644 patients scanned at Walter Reed, statin use was associated with fewer heart attacks, strokes and cardiovascular deaths in people with any calcium, but not in people without it (adjusted subhazard ratio 1.00). [src:mitchell2018] In a MESA model of women with a zero, the number needing a statin for 5 years to prevent one coronary event was more than 1,000. [src:mortensen2018]',
          facts: ['cac-tx-001', 'cac-tx-002', 'cac-zero-016', 'cac-tx-004'],
        },
        {
          type: 'p',
          text: 'Aspirin is a clearer no. In MESA, with a zero, aspirin was estimated to cause more major bleeds than the cardiovascular events it prevented over 5 years (1,190 people treated per event prevented, against 567 per bleed caused). [src:cainzos2020]',
          facts: ['cac-tx-005'],
        },
        {
          type: 'p',
          text: 'A newer cholesterol guideline was published in 2026. According to a JAMA analysis by one of its writing-committee members, it treats a score of 0 as a reason to delay or avoid statins. [src:anderson2026] We have not yet been able to check this against the guideline text.',
          facts: ['cac-tx-010'],
        },
      ],
    },
  ],

  faqs: [
    {
      q: 'Is a calcium score of 0 good?',
      a: 'It is the best result the scan can give. In a referral study of 44,052 people, those with a zero died at 0.87 per 1,000 person-years, against 7.48 with scores above 10. [src:blaha2009]',
      facts: ['cac-zero-004'],
    },
    {
      q: 'Can you have a heart attack with a calcium score of 0?',
      a: 'Yes, though it is uncommon. In MESA, 10-year event rates with a zero ranged from 1.3% to 5.6%, and smokers and people with diabetes made up a disproportionate share of events. [src:budoff2018] [src:budoff2009]',
      facts: ['cac-zero-001', 'cac-zero-022'],
    },
    {
      q: 'How often should you repeat a calcium score after a 0?',
      a: 'MESA investigators suggest considering a rescan in 3 to 7 years, sooner with diabetes. [src:dzaye2021]',
      facts: ['cac-zero-012'],
    },
  ],

  related: ['', 'high', 'treatment', 'life-expectancy'],
  changelog: [{ date: '2026-12-01', note: 'Draft written from verified sources; awaiting writer rewrite and medical review.' }],
};
