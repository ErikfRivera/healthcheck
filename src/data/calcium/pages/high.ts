import type { CalciumPage } from '../types';

/**
 * /calcium-score/high/ — "high calcium score" (600/mo, KD 1), "elevated
 * calcium score" (250), "is a high calcium score a death sentence" (250),
 * "widowmaker calcium score" (450, answered honestly: no study supports a
 * specific widowmaker score).
 * Information gain: event and death rates by score band side by side from
 * three cohorts, the CAC ≥1,000 data, and what vessel count and density add.
 */
export const high: CalciumPage = {
  slug: 'high',
  keyword: 'high calcium score',
  alsoTargets: [
    'elevated calcium score',
    'what is a high calcium score',
    'is a high calcium score a death sentence',
    'widowmaker calcium score',
    'calcium score over 1000',
  ],
  title: 'What counts as a high calcium score, and how worried should you be?',
  metaTitle: 'High calcium score: what counts as high and what it means',
  metaDescription:
    'What counts as a high calcium score, how risk rises from 100 to over 1,000, what the widowmaker question gets wrong, and what studies show about outcomes.',
  status: 'draft',
  updated: '2026-12-01',

  answer:
    'Guidelines treat a calcium score of 100 or more, or one at or above the 75th percentile for your age, sex and race, as high enough that starting a statin is reasonable. [src:acc-aha2019] Risk keeps rising above that: in MESA, people at borderline risk with a score of 300 or more had a 14.3% chance of a heart attack, stroke or related event over 10 years. [src:huang2026] A high score is a strong reason to treat, not a verdict.',
  answerFacts: ['cac-tx-006', 'cac-high-002'],

  sections: [
    {
      id: 'what-counts',
      heading: 'What score counts as high?',
      blocks: [
        {
          type: 'p',
          text: 'There are two yardsticks, and a score can be high on one and not the other. The absolute one is 100: at 100 or more, the 2019 ACC/AHA prevention guideline says it is reasonable to start a statin for adults at intermediate risk. The relative one is the 75th percentile, meaning a score higher than three in four people of your age, sex and race. [src:acc-aha2019]',
          facts: ['cac-tx-006'],
        },
        {
          type: 'p',
          text: 'The relative yardstick matters most when you are young. In a large study of adults in their thirties and early forties, any calcium at all placed every woman above the 90th percentile for her age. [src:javaid2022] In adults 75 and older, 62.5% scored above 100, so the absolute cut-off flags most of them. [src:wang2023]',
          facts: ['cac-pct-012', 'cac-pct-021'],
        },
      ],
    },
    {
      id: 'risk-by-score',
      heading: 'How does risk rise with the score?',
      blocks: [
        {
          type: 'p',
          text: 'Steadily, with no level at which it flattens. The most recent MESA analysis looked at adults whose risk was borderline by the new PREVENT equations:',
          facts: [],
        },
        {
          type: 'chart',
          chart: {
            id: 'chart-risk-by-score',
            title: '10-year events climb from 1.9% at a score of 0 to 14.3% at 300 or more',
            alt: 'Bar chart of 10-year ASCVD event rates in MESA adults at borderline PREVENT risk by calcium score: 0, 1.9%; above 0 and under 100, 3.9%; 100 to under 300, 7.4%; 300 or more, 14.3%.',
            unit: '10-year ASCVD events, borderline risk',
            max: 16,
            bars: [
              { label: 'Score 0', value: 1.9, display: '1.9%' },
              { label: 'Above 0, under 100', value: 3.9, display: '3.9%' },
              { label: '100 to under 300', value: 7.4, display: '7.4%' },
              { label: '300 or more', value: 14.3, display: '14.3%', highlight: true },
            ],
            sourceLine: 'MESA, Huang et al., JAMA 2026',
            facts: ['cac-high-002'],
            sourceId: 'huang2026',
          },
        },
        {
          type: 'p',
          text: 'Death from any cause follows the same slope. In a registry of 25,253 people referred for scans, risk-adjusted death rates compared with a score of 0 were 2.2-fold for 11 to 100, 4.5-fold for 101 to 299, 9.2-fold for 400 to 699 and 12.5-fold above 1,000. [src:budoff2007]',
          facts: ['cac-mort-002', 'cac-mort-001'],
        },
        {
          type: 'p',
          text: 'Each doubling of the score was associated with a 14% relative increase in risk in MESA, after accounting for other risk factors. [src:budoff2018]',
          facts: ['cac-zero-003'],
        },
      ],
    },
    {
      id: 'over-1000',
      heading: 'What does a score over 1,000 mean?',
      blocks: [
        {
          type: 'p',
          text: 'It puts you in a group whose risk looks like that of people who have already had a heart attack or stroke. Only 3.8% of MESA participants scored 1,000 or more, and their average age was 71.7. [src:peng2021]',
          facts: ['cac-high-010'],
        },
        {
          type: 'list',
          items: [
            {
              text: 'In the CAC Consortium, after adjustment, scores of 1,000 or more carried 6.79 times the risk of dying of coronary disease and 2.89 times the risk of dying of any cause, compared with a score of 0. [src:peng2020]',
              facts: ['cac-high-003'],
            },
            {
              text: 'Compared with scores of 400 to 999, they carried 1.71 times the risk of cardiovascular death, and the risk curve showed "no clear evidence of a risk plateau." [src:peng2020]',
              facts: ['cac-high-004'],
            },
            {
              text: 'In MESA, a score of 1,000 corresponded to 3.4 heart attacks, strokes or cardiovascular deaths per 100 person-years, close to the 3.3 seen in the FOURIER trial of patients with established heart disease. [src:peng2021]',
              facts: ['cac-high-009'],
            },
            {
              text: 'In the CAC Consortium, a score of 781 matched the cardiovascular death rate of FOURIER’s patients, with a wide confidence range of 418 to 1,467. [src:dzaye2022]',
              facts: ['cac-high-012'],
            },
          ],
        },
        {
          type: 'p',
          text: 'Very high scores also go with illness outside the heart. In MESA, people scoring 1,000 or more had nearly double the risk (hazard ratio 1.95) of a first non-cardiovascular event such as cancer, kidney disease, pneumonia, COPD, dementia or hip fracture. [src:peng2021] Among people scoring 1,000 or more in the CAC Consortium, cardiovascular disease caused 42.6% of deaths and cancer 24.3%. [src:peng2020]',
          facts: ['cac-high-011', 'cac-high-006'],
        },
      ],
    },
    {
      id: 'death-sentence',
      heading: 'Is a high calcium score a death sentence?',
      blocks: [
        {
          type: 'p',
          text: 'No. Even in the highest band the large majority of people were alive a decade later: risk-adjusted ten-year survival was 87.8% with a score above 1,000, against 99.4% with a score of 0, in the 25,253-person registry. [src:budoff2007]',
          facts: ['cac-mort-001'],
        },
        {
          type: 'p',
          text: 'The score also overstates risk once age is accounted for. In MESA, the unadjusted risk of death was 6.65 times higher with a score of 1,000 or more than with 0; after adjusting for age and other risk factors it was 1.94 times. [src:peng2021] Most people with very high scores are older, and age itself explains much of the difference.',
          facts: ['cac-mort-006', 'cac-high-008'],
        },
        {
          type: 'p',
          text: 'And the score points to treatment that works best in exactly this group: in the Walter Reed cohort, 12 people with a score above 100 needed to take a statin over a decade to prevent one heart attack, stroke or cardiovascular death. [src:mitchell2018]',
          facts: ['cac-tx-001'],
        },
      ],
    },
    {
      id: 'which-arteries',
      heading: 'Does it matter which arteries the calcium is in? (The "widowmaker" question)',
      blocks: [
        {
          type: 'p',
          text: 'Somewhat, but not in the way the nickname suggests. "Widowmaker" refers to the left anterior descending artery, and many reports list a separate score for each artery. No study we found supports a specific "widowmaker score" that should change what you do.',
          facts: [],
        },
        {
          type: 'p',
          text: 'What the studies do show is that spread matters. In MESA, calcium in four vessels rather than one was associated with 1.9 to 3.5 times the risk of coronary and cardiovascular events, beyond the total score. After accounting for the total, left main calcium did not reach statistical significance, while right coronary artery calcium did. [src:blaha2016] A referral study of 23,058 patients found higher mortality with more vessels involved (hazard ratio 2.22 for four vessels against one) and with left main calcium. [src:totamaharaj2015]',
          facts: ['cac-high-014', 'cac-high-013'],
        },
        {
          type: 'p',
          text: 'Most people with scores of 1,000 or more (52.4%) had calcium in all four main arteries. [src:peng2020]',
          facts: ['cac-high-007'],
        },
      ],
    },
    {
      id: 'density',
      heading: 'Is all calcium equally bad?',
      blocks: [
        {
          type: 'p',
          text: 'No. The standard Agatston score rises with both the amount and the density of calcium, but in MESA the two pulled in opposite directions. At a given volume, denser calcium was associated with lower risk: each standard-deviation increase in density carried a hazard ratio of 0.73 for coronary events, while volume carried 1.81. [src:criqui2014]',
          facts: ['cac-high-015'],
        },
        {
          type: 'p',
          text: 'This is one reason a score can rise on a statin. In a pooled analysis of 8 trials using intravascular ultrasound, calcium increased in every group including people on high-intensity statins, and the authors concluded that statins "promote coronary atheroma calcification." [src:puri2015] A rising score on treatment is not, by itself, proof that treatment is failing.',
          facts: ['cac-tx-012'],
        },
      ],
    },
    {
      id: 'young',
      heading: 'What if you have a high score and are young?',
      blocks: [
        {
          type: 'p',
          text: 'Take it more seriously, not less. In the CARDIA study of adults aged 32 to 46, any calcium was associated with five times the risk of coronary events over 12.5 years (hazard ratio 5.0), and a score of 100 or more with 22.4 deaths per 100 participants. [src:carr2017] That second figure rests on very few deaths, so the exact rate is uncertain; the direction is not.',
          facts: ['cac-high-016'],
        },
      ],
    },
  ],

  faqs: [
    {
      q: 'Is a calcium score of 400 high?',
      a: 'Yes. In the 25,253-person registry, scores of 400 to 699 carried 9.2 times the risk-adjusted death risk of a score of 0. [src:budoff2007]',
      facts: ['cac-mort-002', 'cac-mort-001'],
    },
    {
      q: 'What is the highest calcium score?',
      a: 'There is no upper limit; scores above 1,000 are common in older adults. Among ARIC participants averaging 80.6 years old, 364 of 1,865 scored 1,000 or more. [src:dzaye2024]',
      facts: ['cac-prev-006'],
    },
    {
      q: 'Should you get a stress test for a high calcium score?',
      a: 'We found no guideline that recommends a stress test for a high score alone in someone with no symptoms. The CAC Consortium authors argue that truly asymptomatic patients with very high scores "should be managed with preventative risk-reducing medications only," after a careful history to confirm they have no symptoms. [src:peng2020]',
      facts: ['cac-tx-013'],
    },
  ],

  related: ['', 'treatment', 'life-expectancy', 'zero'],
  changelog: [{ date: '2026-12-01', note: 'Draft written from verified sources; awaiting writer rewrite and medical review.' }],
};
