import type { CalciumPage } from '../types';

/**
 * /calcium-score/life-expectancy/ — "life expectancy with high calcium
 * score" (1,200/mo, KD 0) and "life expectancy with high calcium score 1000"
 * (300). Information gain: the honest answer (no study reports life
 * expectancy in years by calcium score; our PubMed search found none) and the
 * measures that do exist, including MESA's arterial-age table.
 */
export const lifeExpectancy: CalciumPage = {
  slug: 'life-expectancy',
  keyword: 'life expectancy with high calcium score',
  alsoTargets: ['life expectancy with high calcium score 1000', 'calcium score life expectancy', 'arterial age calcium score'],
  title: 'What is life expectancy with a high calcium score?',
  metaTitle: 'Life expectancy with a high calcium score: what studies show',
  metaDescription:
    'No study gives life expectancy in years by calcium score. Here is what the research does measure: survival, death rates by score and arterial age.',
  status: 'draft',
  updated: '2026-12-01',

  answer:
    'No study we could find reports life expectancy in years for a given calcium score, so any page that gives you a number of years is guessing. What studies do report is survival over a fixed period: in a registry of 25,253 people, risk-adjusted ten-year survival was 99.4% with a score of 0 and 87.8% with a score above 1,000. [src:budoff2007] Most people with a high score are alive a decade later, and treatment lowers the risk further.',
  answerFacts: ['cac-mort-001'],

  sections: [
    {
      id: 'why-no-number',
      heading: 'Why is there no life expectancy figure for each score?',
      blocks: [
        {
          type: 'p',
          text: 'Because the studies that followed people after a calcium scan ran for years, not a lifetime, and they report what happened in that window: survival percentages, death rates per year, and how many times more likely death was than with a score of zero. Turning those into "years of life left" would need assumptions about the decades after follow-up ended, which none of the authors make.',
          facts: [],
        },
        {
          type: 'p',
          text: 'We searched PubMed for studies reporting life expectancy or years of life by coronary calcium score and found none; the results were reviews, cost models and unrelated work. If one is published, this page will change.',
          facts: [],
        },
      ],
    },
    {
      id: 'survival',
      heading: 'What do survival studies show?',
      blocks: [
        {
          type: 'table',
          caption: 'Survival and death rates by calcium score in three cohorts',
          columns: ['Study', 'Score 0', 'Higher scores'],
          rows: [
            [
              'Budoff et al.: 25,253 people referred for scans, mean 6.8 years',
              '99.4% risk-adjusted ten-year survival',
              '87.8% above 1,000 [src:budoff2007]',
            ],
            [
              'Valenti et al.: 9,715 people, mean 14.6 years',
              '95.1% survival',
              '83.7% with any calcium [src:valenti2015]',
            ],
            [
              'Blaha et al.: 44,052 people, mean 5.6 years',
              '0.87 deaths per 1,000 person-years',
              '1.92 for scores of 1–10; 7.48 above 10 [src:blaha2009]',
            ],
          ],
          note: 'All three are groups referred by doctors for scans, not random samples of the population. Survival is from any cause.',
          facts: ['cac-mort-001', 'cac-zero-007', 'cac-zero-004'],
          sourceId: 'budoff2007',
        },
        {
          type: 'p',
          text: 'In a clinical cohort followed for a median of 11.0 years, the risk of death compared with a score of 0 was 1.5 times for scores of 1 to 99, 1.8 times for 100 to 399 and 2.6 times for 400 or more. [src:nakanishi2016]',
          facts: ['cac-mort-004'],
        },
      ],
    },
    {
      id: 'age-explains',
      heading: 'How much of the risk is just age?',
      blocks: [
        {
          type: 'p',
          text: 'A lot. People with very high scores are older on average, and older people die at higher rates whatever their score. MESA shows the size of the effect. Before adjustment, people scoring 1,000 or more were 6.65 times as likely to die during follow-up as people scoring 0; after adjusting for age and other risk factors, 1.94 times. For scores of 400 to 999 the ratio fell from 4.23 to 1.48. [src:peng2021]',
          facts: ['cac-mort-006', 'cac-high-008'],
        },
        {
          type: 'p',
          text: 'That adjusted figure is the fairer one to apply to yourself, because it compares you with people of the same age and risk profile.',
          facts: [],
        },
      ],
    },
    {
      id: 'arterial-age',
      heading: 'What is "arterial age" and how is it calculated?',
      blocks: [
        {
          type: 'p',
          text: 'The closest thing to a single number is arterial age, a method from MESA investigators. It asks: at what age would someone with no calcium information have the same expected coronary risk as you do, given your score? The formula they derived is 39.1 + 7.25 × ln(CAC+1). [src:mcclelland2009]',
          facts: ['cac-mort-009'],
        },
        {
          type: 'table',
          caption: 'Arterial age for a given calcium score (MESA)',
          columns: ['Calcium score', 'Arterial age'],
          rows: [
            ['0', '39'],
            ['10', '56'],
            ['100', '73'],
            ['200', '78'],
            ['400', '83'],
            ['1,000', '89'],
          ],
          note: 'Arterial age describes short-term coronary risk; MESA’s follow-up for this analysis averaged 4 years. It is not an estimate of how long you will live. [src:mcclelland2009]',
          facts: ['cac-mort-008', 'cac-mort-009'],
          sourceId: 'mcclelland2009',
        },
        {
          type: 'p',
          text: 'In MESA, arterial age predicted coronary events better than actual age (area under the curve 0.83 against 0.76). [src:mcclelland2009] A separate long-term study found that a score of 0 corresponded to a vascular age 10 years below actual age for people in their 60s and 20 years below for people in their 70s. [src:valenti2015]',
          facts: ['cac-mort-010', 'cac-mort-007'],
        },
      ],
    },
    {
      id: 'over-1000',
      heading: 'What about a score of 1,000 or more?',
      blocks: [
        {
          type: 'p',
          text: 'In the CAC Consortium, people scoring 1,000 or more died at 18.8 per 1,000 person-years from any cause, against 9.8 for scores of 400 to 999. [src:peng2020] Cardiovascular disease caused 42.6% of their deaths and cancer 24.3%. [src:peng2020]',
          facts: ['cac-high-005', 'cac-high-006'],
        },
        {
          type: 'p',
          text: 'Very high scores were also associated with conditions outside the heart. In MESA, scores above 400 carried higher risk of cancer (hazard ratio 1.53), chronic kidney disease (1.70), COPD (2.71) and hip fracture (4.29) than a score of 0. [src:handy2016] Calcium in the arteries appears to track overall ageing, not only heart disease.',
          facts: ['cac-mort-011'],
        },
      ],
    },
    {
      id: 'what-changes-it',
      heading: 'What improves the outlook?',
      blocks: [
        {
          type: 'p',
          text: 'Treatment matters most in the highest bands. Among Walter Reed patients with a score above 100, statins were associated with a number needed to treat of 12 over a decade to prevent one heart attack, stroke or cardiovascular death; with a score of 0 there was no measurable benefit. [src:mitchell2018]',
          facts: ['cac-tx-001'],
        },
        {
          type: 'p',
          text: 'For aspirin, the calculation flips at higher scores: in MESA, with a score of 100 or more, aspirin was estimated to prevent more events than it caused major bleeds over 5 years (140 people treated per event prevented, 518 per bleed caused). [src:cainzos2020] That is a decision to make with your doctor, because bleeding risk varies from person to person.',
          facts: ['cac-tx-005'],
        },
      ],
    },
  ],

  faqs: [
    {
      q: 'Can you live a long life with a high calcium score?',
      a: 'Many people do. In the 25,253-person registry, 87.8% of people with scores above 1,000 were alive after ten years once age and risk factors were accounted for. [src:budoff2007]',
      facts: ['cac-mort-001'],
    },
    {
      q: 'Does a calcium score of 0 mean you will live longer?',
      a: 'It is associated with lower death rates. Among 9,715 people followed for 14.6 years, survival was 95.1% with a zero and 83.7% with any calcium. [src:valenti2015]',
      facts: ['cac-zero-007'],
    },
  ],

  related: ['', 'high', 'treatment', 'zero'],
  changelog: [{ date: '2026-12-01', note: 'Draft written from verified sources; awaiting writer rewrite and medical review.' }],
};
