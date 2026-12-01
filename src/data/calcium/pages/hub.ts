import type { CalciumPage } from '../types';

/**
 * /calcium-score/ — the hub. Owns "calcium score" (11,000/mo) and "coronary
 * calcium score" (13,000). The scan page /scans/coronary-calcium-ct/ keeps
 * booking intent (see keywords.ts).
 * Information gain: risk by score from three cohorts in one place, how
 * common calcium is at each age band (30–45, 45–84, 75+), and the guideline,
 * trial and screening evidence side by side.
 */
export const hub: CalciumPage = {
  slug: '',
  keyword: 'calcium score',
  alsoTargets: ['coronary calcium score', 'coronary artery calcium score', 'cac score', 'what is a calcium score'],
  title: 'Calcium score: what your number means',
  metaTitle: 'Calcium score explained: what your number means',
  metaDescription:
    'What a coronary calcium score measures, what 0, 1–99, 100+ and 1,000+ mean for risk, how common calcium is at your age, and what guidelines recommend next.',
  status: 'draft',
  updated: '2026-12-01',

  answer:
    'A calcium score measures how much calcified plaque a CT scan finds in the arteries that feed your heart. Zero means none was seen; anything above zero means plaque has started to form. Risk rises with the number: among MESA adults eligible for statins, heart attacks, strokes and related events occurred at 3.85 per 1,000 person-years with a score of 0, 9.44 with 1 to 100 and 18.86 above 100. [src:mortensen2018]',
  answerFacts: ['cac-high-001'],

  sections: [
    {
      id: 'bands',
      heading: 'What do calcium score numbers mean?',
      blocks: [
        {
          type: 'table',
          caption: 'Calcium score bands and what large studies found',
          columns: ['Score', 'What it means', 'What studies found'],
          rows: [
            ['0', 'No calcified plaque seen', '10-year event rates of 1.3% to 5.6% across age, sex and race groups in MESA [src:budoff2018]'],
            ['Above 0, under 100', 'Some plaque', 'At borderline risk, 3.9% had a 10-year event when the score was above 0 and under 100 [src:huang2026]'],
            ['100 to under 300', 'Moderate plaque; the guideline threshold for a statin', '7.4% at borderline risk [src:huang2026]'],
            ['300 or more', 'Extensive plaque', '14.3% at borderline risk [src:huang2026]'],
            ['1,000 or more', 'Very extensive plaque', '6.79 times the risk of coronary death of a score of 0 in the CAC Consortium [src:peng2020]'],
          ],
          note: 'The three middle rows come from MESA adults at borderline risk on the PREVENT equations, so rates are higher in people at higher baseline risk.',
          facts: ['cac-zero-001', 'cac-high-002', 'cac-high-003'],
          sourceId: 'huang2026',
        },
        {
          type: 'p',
          text: 'The score itself is the Agatston score: the CT measures each calcified spot and weights it by how dense it is. That weighting has a quirk. In MESA, at the same volume of calcium, denser calcium was associated with lower risk, not higher (hazard ratio 0.73 per standard deviation). [src:criqui2014]',
          facts: ['cac-high-015'],
        },
      ],
    },
    {
      id: 'normal-for-age',
      heading: 'What is a normal calcium score for your age?',
      blocks: [
        {
          type: 'p',
          text: 'Calcium becomes more common with every decade, so the same score means different things at forty and at eighty. Reports often give a percentile alongside the score, comparing you with people of the same age, sex and race. MESA, whose data underlie most of those percentiles, says a percentile "can indicate whether they have a high calcium score relative to others with the same age, gender, and race/ethnicity" but cannot by itself show that a patient is high risk. [src:mesa-tool]',
          facts: ['cac-pct-003'],
        },
        {
          type: 'table',
          caption: 'How common coronary calcium is, by age group',
          columns: ['Age group', 'Share with any calcium (score above 0)'],
          rows: [
            ['30 to 45', 'White men 26%, Black men 16%, White women 10%, Black women 7% [src:javaid2022]'],
            [
              '45 to 84 (MESA)',
              'Men: White 70.4%, Chinese 59.2%, Hispanic 56.5%, Black 52.1%. Women: White 44.6%, Chinese 41.9%, Black 36.5%, Hispanic 34.9% [src:bild2005]',
            ],
            ['75 and older', 'Score of 0 in only 4% of White men, 13% of Black men, 14% of White women and 18% of Black women [src:wang2023]'],
          ],
          note: 'Three different studies with different methods, so the bands do not join up exactly. By age 90, more than 95% of every sex and race group had some calcium. [src:wang2023]',
          facts: ['cac-prev-002', 'cac-pct-008', 'cac-pct-009', 'cac-pct-021', 'cac-pct-022', 'cac-pct-023'],
          sourceId: 'bild2005',
        },
        {
          type: 'p',
          text: 'Percentiles matter most when you are young. In the young-adult study’s own example, a 36-year-old White man with a score of just 8 was at the 91st percentile for his age, sex and race. [src:javaid2022] Among older adults the opposite problem appears: in people 75 and older, 62.5% scored above 100. [src:wang2023]',
          facts: ['cac-pct-020', 'cac-pct-021'],
        },
        {
          type: 'callout',
          label: 'Coming:',
          text: 'a percentile calculator covering young adults through the oldest age groups. MESA’s reference percentiles have not been published as tables, so we are requesting the data rather than estimating it.',
          facts: [],
        },
      ],
    },
    {
      id: 'next-steps',
      heading: 'What happens after you get your score?',
      blocks: [
        {
          type: 'p',
          text: 'For most people the score feeds one decision: whether to start a statin. The 2019 ACC/AHA prevention guideline, for adults at intermediate risk, says:',
          facts: ['cac-tx-006'],
        },
        {
          type: 'list',
          items: [
            {
              text: 'With a score of zero, it is reasonable to hold off on a statin and reassess in 5 to 10 years, unless you have diabetes, a family history of premature heart disease or smoke. [src:acc-aha2019]',
              facts: ['cac-zero-016'],
            },
            {
              text: 'With a score of 1 to 99, it is reasonable to start a statin at 55 or older. [src:acc-aha2019]',
              facts: ['cac-tx-006'],
            },
            {
              text: 'With a score of 100 or higher, or at the 75th percentile or higher, it is reasonable to start a statin. [src:acc-aha2019]',
              facts: ['cac-tx-006'],
            },
          ],
        },
        {
          type: 'p',
          text: 'Observed outcomes back that up. Among 13,644 patients scanned at Walter Reed, 12 people with a score above 100 needed a statin to prevent one heart attack, stroke or cardiovascular death, while those with a score of 0 showed no benefit. [src:mitchell2018]',
          facts: ['cac-tx-001'],
        },
      ],
    },
    {
      id: 'limits',
      heading: 'What can a calcium score miss?',
      blocks: [
        {
          type: 'list',
          items: [
            {
              text: 'Soft plaque. Among patients with chest pain and a score of 0 in the CONFIRM registry, 13% had non-obstructive narrowing and 3.5% a blockage of 50% or more on CT angiography. [src:villines2011]',
              facts: ['cac-zero-018'],
            },
            {
              text: 'Smokers and people with diabetes. In MESA, current smoking (hazard ratio 4.93) and diabetes (3.09) were risk factors for coronary events even with a score of 0. [src:budoff2009]',
              facts: ['cac-zero-022'],
            },
            {
              text: 'Progress on treatment. Statins tend to make plaque denser, and calcium increased even on high-intensity statins in a pooled analysis of 8 ultrasound trials. [src:puri2015]',
              facts: ['cac-tx-012'],
            },
          ],
        },
      ],
    },
    {
      id: 'screening-evidence',
      heading: 'Does screening with a calcium score prevent heart attacks?',
      blocks: [
        {
          type: 'p',
          text: 'That has not been shown. The US Preventive Services Task Force concluded that the evidence is insufficient to weigh the benefits and harms of adding a calcium score to standard risk assessment in adults without symptoms, and has an update in progress. [src:uspstf-cac]',
          facts: ['cac-shared-018'],
        },
        {
          type: 'p',
          text: 'The one large screening trial that included a calcium scan, DANCAVAS, invited 46,611 Danish men aged 65 to 74 to a package of cardiovascular screening. After a median of 5.6 years, 12.6% of the invited group and 13.1% of the control group had died, a difference that was not statistically significant (P = 0.06). [src:dancavas2022]',
          facts: ['cac-shared-004'],
        },
        {
          type: 'p',
          text: 'The scan’s costs are small but real: the Task Force puts its radiation at 0.4 to 2.1 mSv, which it calls relatively low, and notes incidental findings in 8% to 58% of scans across studies. [src:uspstf-cac]',
          facts: ['cac-shared-019'],
        },
      ],
    },
  ],

  faqs: [
    {
      q: 'What is a good calcium score?',
      a: 'Zero is the best result. In MESA, people with a score of 0 had 10-year event rates almost exclusively below 5%. [src:budoff2018]',
      facts: ['cac-zero-002'],
    },
    {
      q: 'What calcium score is considered high?',
      a: 'Guidelines use 100 or more, or the 75th percentile or higher for your age, sex and race, as the point where starting a statin is reasonable. [src:acc-aha2019]',
      facts: ['cac-tx-006'],
    },
    {
      q: 'What percentage of people have a calcium score of 0?',
      a: 'It depends heavily on age. Among MESA adults aged 45 to 84, 3,416 of 6,814 had a score of 0 at the start of the study. [src:peng2021] In adults 75 and older, it was 11%. [src:wang2023]',
      facts: ['cac-prev-001', 'cac-pct-021'],
    },
  ],

  related: ['zero', 'high', 'treatment', 'life-expectancy'],
  changelog: [{ date: '2026-12-01', note: 'Draft written from verified sources; awaiting writer rewrite and medical review.' }],
};
