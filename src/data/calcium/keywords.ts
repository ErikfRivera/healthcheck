/**
 * Keywords owned by URLs outside the hub. A hub page may not target any of
 * these, so the scan page and the hub never compete for the same query
 * (plan §4, cannibalization rule). The scan page keeps booking intent.
 */
export const reservedKeywords: { url: string; keywords: string[] }[] = [
  {
    url: '/scans/coronary-calcium-ct/',
    keywords: [
      'calcium score test near me',
      'coronary calcium score test near me',
      'calcium score testing near me',
      'calcium heart scan near me',
      'heart scan near me',
    ],
  },
  { url: '/heart-attack-statistics/', keywords: ['heart attack statistics'] },
];

/**
 * Stock phrases that read as filler or template (BRAND.md §1, plan §5).
 * Matched case-insensitively on whole words in every block, FAQ and answer.
 */
export const bannedPhrases: string[] = [
  'delve',
  "in today's world",
  'in today’s world',
  "it's important to note",
  'it’s important to note',
  'it is important to note',
  'navigate',
  'navigating',
  'landscape',
  'journey',
  'unlock',
  'empower',
  'game-changer',
  'game changer',
  'in conclusion',
  'when it comes to',
  'plays a crucial role',
  'a testament to',
  'look no further',
  'whether you’re',
  "whether you're",
  'rest assured',
  'peace of mind',
  'holistic',
  'cutting-edge',
  'state-of-the-art',
  'robust',
  'seamless',
  'leverage',
  'furthermore',
  'moreover',
  'additionally,',
  'in summary',
  'ultimately,',
];

/** Sentences allowed to repeat across hub pages (fixed labels, disclaimers). */
export const repeatAllowlist: string[] = [];
