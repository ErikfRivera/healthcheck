/**
 * Copy for the brand-pitch homepage concept at /home-pitch/. It says what
 * HealthCheck is and what it stands for, and links to no content pages.
 * Voice rules: BRAND.md §1 (calm, plain, no fear, no exclamation marks).
 * Make no factual claim here that the business cannot stand behind.
 */
export const pitch = {
  nav: [
    { label: 'The problem', href: '#problem' },
    { label: 'What we do', href: '#what' },
    { label: 'What we believe', href: '#believe' },
  ],
  hero: {
    kicker: 'HealthCheck.org',
    headline: ['Health, without', 'the sales pitch.'],
    body: 'Scans, blood tests, home test kits and health devices are now sold straight to you. HealthCheck exists to say plainly what each one does, who it is for, and what it costs, with physicians checking the medicine.',
  },
  problem: {
    kicker: 'The problem',
    headline: 'The market moved faster than the advice.',
    points: [
      {
        title: 'Sold direct.',
        copy: 'Tests that once needed a doctor’s order can now be bought online. The doctor who would have said “you don’t need that” is no longer in the room.',
      },
      {
        title: 'Priced in the dark.',
        copy: 'The same test can cost ten times more across town, and the price is rarely shown until the bill arrives.',
      },
      {
        title: 'Sold with fear.',
        copy: 'Too much health marketing works by making you anxious, then selling the cure for the anxiety.',
      },
    ],
  },
  what: {
    kicker: 'What we do',
    steps: [
      {
        title: 'We read the evidence.',
        copy: 'What the research and the medical guidelines say, put in plain words. Not what the box says.',
      },
      {
        title: 'We say who it is not for.',
        copy: 'Some products help some people and do nothing for others. We say which is which, including when the answer is “most people can skip this”.',
      },
      {
        title: 'We show the price.',
        copy: 'What things actually cost, and where the numbers come from, so you can compare before you pay.',
      },
    ],
  },
  statement: 'Knowing is calmer than wondering.',
  believe: {
    kicker: 'What we believe',
    principles: [
      { title: 'Calm, not fear.', copy: 'We will never try to scare you into buying anything.' },
      { title: 'Guidelines before marketing.', copy: 'Medical bodies weigh the evidence for a living. We start with what they say.' },
      { title: 'Every number has a source.', copy: 'If we cannot show where a figure came from, we do not print it.' },
      { title: 'Physicians check the medicine.', copy: 'A licensed doctor reads our medical content before it goes out.' },
      { title: 'Plain words.', copy: 'No jargon, no “optimize”, no “unlock”. Just what it is and what it does.' },
      { title: 'You decide.', copy: 'We are not your doctor and we are not a store. We give you the facts and step aside.' },
    ],
  },
  audience: {
    kicker: 'Who it is for',
    headline: 'For people who pay for their own health, and want to spend it well.',
    body: 'You are curious about preventive care, you pay for a lot of it yourself, and you would rather compare than be sold to. HealthCheck is built for you.',
  },
  closing: 'Peace of mind starts with plain facts.',
} as const;
