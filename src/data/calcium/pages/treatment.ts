import type { CalciumPage } from '../types';

/**
 * /calcium-score/treatment/ — "what is the treatment for a high calcium
 * score" (1,500/mo, KD 4). Information gain: guideline actions by score band
 * in one table, the two statin NNT estimates that disagree and why, aspirin
 * benefit against bleeding by score, and why a score can rise on a statin.
 */
export const treatment: CalciumPage = {
  slug: 'treatment',
  keyword: 'what is the treatment for a high calcium score',
  alsoTargets: ['treatment for high calcium score', 'calcium score treatment', 'statin calcium score', 'aspirin calcium score'],
  title: 'What is the treatment for a high calcium score?',
  metaTitle: 'Treatment for a high calcium score: statins, aspirin, next steps',
  metaDescription:
    'What guidelines recommend at each calcium score, who benefits from a statin or aspirin according to the studies, and why your score may rise on treatment.',
  status: 'draft',
  updated: '2026-12-01',

  answer:
    'Treatment for a high calcium score is mainly a statin, plus the usual work on blood pressure, smoking, diabetes and weight. The ACC/AHA prevention guideline says that with a score of 100 or higher, or at the 75th percentile or higher, it is reasonable to start a statin. [src:acc-aha2019] Aspirin is a narrower call, and there is no procedure to remove calcium. A score that rises on a statin does not mean the statin is failing.',
  answerFacts: ['cac-tx-006'],

  sections: [
    {
      id: 'by-score',
      heading: 'What do guidelines recommend at each score?',
      blocks: [
        {
          type: 'table',
          caption: 'ACC/AHA guideline actions by calcium score, for adults at intermediate risk',
          columns: ['Score', 'What the guideline says'],
          rows: [
            [
              'Zero',
              'Reasonable to withhold a statin and reassess in 5 to 10 years, unless you have diabetes, a family history of premature heart disease or smoke',
            ],
            ['1 to 99', 'Reasonable to start a statin at age 55 or older'],
            ['100 or higher, or 75th percentile or higher', 'Reasonable to start a statin'],
          ],
          note: 'From the 2019 ACC/AHA primary prevention guideline, for adults at intermediate (7.5% to under 20%) or selected borderline (5% to under 7.5%) 10-year risk. [src:acc-aha2019]',
          facts: ['cac-zero-016', 'cac-tx-006', 'cac-tx-007'],
          sourceId: 'acc-aha2019',
        },
        {
          type: 'p',
          text: 'The cholesterol guideline from the same societies was firmer at the top: with a score of 100 or more, or at or above the 75th percentile, "statin therapy is indicated unless otherwise deferred by the outcome of clinician–patient risk discussion." [src:aha-acc2018]',
          facts: ['cac-tx-008'],
        },
        {
          type: 'p',
          text: 'A new ACC/AHA cholesterol guideline was published in 2026. According to a MESA analysis in JAMA, it newly recommends selective calcium scoring for people whose 10-year risk on the PREVENT equations is 3% to less than 10%. [src:huang2026] A JAMA analysis by one of its writing-committee members says it treats a score of 0 as a reason to delay or avoid statins. [src:anderson2026] We have not yet been able to check these descriptions against the guideline text, and this section will be updated when we have.',
          facts: ['cac-tx-009', 'cac-tx-010'],
        },
      ],
    },
    {
      id: 'statins',
      heading: 'How much does a statin help at each score?',
      blocks: [
        {
          type: 'p',
          text: 'The more calcium, the more a statin is likely to help. Two studies put numbers on it, and they disagree in an instructive way.',
          facts: [],
        },
        {
          type: 'table',
          caption: 'People who need to take a statin to prevent one cardiovascular event, by calcium score',
          columns: ['Study', 'Score 0', 'Score 1–100', 'Score above 100'],
          rows: [
            ['Mitchell et al.: 13,644 Walter Reed patients, observed outcomes', 'No benefit seen', '100', '12'],
            ['Mortensen et al.: MESA, assumed 30% risk reduction', '87', 'not reported', '19'],
          ],
          note: 'Both are 10-year estimates for heart attack, stroke or cardiovascular death. Mitchell measured what happened to people who did and did not take statins. Mortensen assumed a statin cuts risk by 30% for everyone and applied it to MESA event rates. [src:mitchell2018] [src:mortensen2018]',
          facts: ['cac-tx-001', 'cac-tx-003'],
          sourceId: 'mitchell2018',
        },
        {
          type: 'p',
          text: 'The gap at a score of zero is the point. When researchers assume a statin helps everyone equally, a zero still yields a modest benefit. When they look at what actually happened, statin users with a zero did no better than non-users (adjusted subhazard ratio 1.00), while those with any calcium had a 24% reduction in major events. [src:mitchell2018]',
          facts: ['cac-tx-002'],
        },
      ],
    },
    {
      id: 'aspirin',
      heading: 'Should you take aspirin for a high calcium score?',
      blocks: [
        {
          type: 'p',
          text: 'Possibly, if the score is high and your bleeding risk is low; that is a conversation for your doctor. In a MESA analysis, with a score of 100 or more, aspirin was estimated to prevent one cardiovascular event for every 140 people treated for 5 years, against one major bleed for every 518. With a score of 0 the balance reversed: 1,190 treated per event prevented, against 567 per bleed. [src:cainzos2020]',
          facts: ['cac-tx-005'],
        },
        {
          type: 'p',
          text: 'Those numbers come from a model that applies assumed effects of aspirin to MESA event rates. We found no trial that selected people for aspirin by their calcium score. [src:cainzos2020]',
          facts: ['cac-tx-005'],
        },
      ],
    },
    {
      id: 'very-high',
      heading: 'What if your score is over 1,000?',
      blocks: [
        {
          type: 'p',
          text: 'Researchers increasingly treat it like established heart disease. In MESA, a score of 1,000 corresponded to 3.4 heart attacks, strokes or cardiovascular deaths per 100 person-years, similar to the 3.3 in the FOURIER trial of patients who had already had one. [src:peng2021]',
          facts: ['cac-high-009'],
        },
        {
          type: 'p',
          text: 'The CAC Consortium authors argue that many patients scoring 1,000 or more "are at extreme risk and can potentially be considered for the most aggressive therapies, including non-statin lipid lowering therapies such as ezetimibe or PCSK9 inhibitors." [src:peng2020] That is the authors’ view, not a guideline recommendation.',
          facts: ['cac-tx-013'],
        },
      ],
    },
    {
      id: 'score-rises',
      heading: 'Will treatment lower your calcium score?',
      blocks: [
        {
          type: 'p',
          text: 'Usually not, and it may go up. In a pooled analysis of 8 trials that tracked plaque with ultrasound inside the arteries, coronary calcium increased in every group, including people on high-intensity statins. The authors concluded that statins "promote coronary atheroma calcification" independently of shrinking plaque. [src:puri2015]',
          facts: ['cac-tx-012'],
        },
        {
          type: 'p',
          text: 'That fits what MESA found about density: at the same volume, denser calcium was associated with lower risk (hazard ratio 0.73 per standard deviation). [src:criqui2014] A repeat scan on treatment is a poor way to judge whether treatment is working.',
          facts: ['cac-high-015'],
        },
      ],
    },
    {
      id: 'stress-test',
      heading: 'Do you need a stress test or angiogram for a high score?',
      blocks: [
        {
          type: 'p',
          text: 'Not because of the score alone, if you have no symptoms; we found no guideline that recommends it. The CAC Consortium authors write that patients who are truly asymptomatic "should be managed with preventative risk-reducing medications only," and that a careful history is needed to make sure they really have no symptoms. [src:peng2020] If you have chest pain, unusual shortness of breath or reduced exercise tolerance, tell your doctor, because that changes the question.',
          facts: ['cac-tx-013'],
        },
      ],
    },
  ],

  faqs: [
    {
      q: 'Can you reverse a high calcium score?',
      a: 'No treatment is known to remove coronary calcium, and statins tend to make existing plaque denser. In a pooled analysis of 8 ultrasound trials, calcium increased even on high-intensity statins. [src:puri2015]',
      facts: ['cac-tx-012'],
    },
    {
      q: 'At what calcium score should you start a statin?',
      a: 'Under the 2019 ACC/AHA guideline, at 100 or more, at or above the 75th percentile, or at 1 to 99 if you are 55 or older, for adults at intermediate risk. [src:acc-aha2019]',
      facts: ['cac-tx-006'],
    },
  ],

  related: ['', 'high', 'zero', 'life-expectancy'],
  changelog: [{ date: '2026-12-01', note: 'Draft written from verified sources; awaiting writer rewrite and medical review.' }],
};
