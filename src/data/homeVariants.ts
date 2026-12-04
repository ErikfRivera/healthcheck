/**
 * Copy and derived data for the four homepage concepts at /home-v1/ … /home-v4/.
 *
 * The brief: turn the homepage into a hub for the consumer health products
 * HealthCheck reviews, and make it plain that medical professionals review
 * them. These pages are design previews: they are `noindex` and left out of
 * the sitemap. Pick one, then fold it into `index.astro` and `site.ts`.
 *
 * Trust rules carried over from BRAND.md §6 and src/data/reviewers.ts:
 * - Every count below is computed from the real scan and statistics data, so
 *   it cannot claim more than the site holds.
 * - Only a reviewer who actually read a page is credited on it. Reviewer
 *   "seats" with no name are PLACEHOLDERS for the specialists still to be
 *   recruited; they are shown as open, never filled with an invented doctor.
 * - Categories beyond the twelve scans are PLACEHOLDERS: nothing in them has
 *   been reviewed, and they say so.
 */
import { scans } from './scans';
import { reviewers, reviewCopy } from './reviewers';
import { statsPages } from './statistics';
import { cities } from './locations';
import type { Scan } from './scans/types';

/** Removes inline `[src:id]` citation markers for short display strings. */
export const plain = (s: string) => s.replace(/\s*\[src:[^\]]+\]/g, '').trim();

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/* — derived, true-by-construction figures ─────────────────────────────── */

const reviewed = scans.filter((s) => s.reviewedBy);
const allSources = scans.flatMap((s) => s.sources);
const latestReview = reviewed
  .map((s) => s.reviewedBy?.date)
  .filter(Boolean)
  .sort()
  .at(-1) as string;

export const ledger = {
  products: scans.length,
  reviewed: reviewed.length,
  sources: allSources.length,
  publishers: new Set(allSources.map((s) => s.publisher)).size,
  guidelines: scans.reduce((n, s) => n + s.guidelines.length, 0),
  quotes: scans.reduce((n, s) => n + s.quotes.length, 0),
  physicians: Object.keys(reviewers).length,
  latestReview,
  latestReviewLabel: fmt(latestReview),
  statsFacts: statsPages.reduce((n, p) => n + p.facts.length, 0),
  statsSources: statsPages.reduce((n, p) => n + p.sources.length, 0),
  cities: cities.length,
};

/** One row per reviewed product, shaped for cards and tables. */
export interface ProductRow {
  num: string;
  slug: string;
  href: string;
  title: string;
  category: string;
  copy: string;
  bestFor: string;
  radiation: string;
  sources: number;
  guidelines: number;
  reviewer?: { name: string; credential: string; specialty: string; path: string };
  reviewedOn?: string;
}

/** Plain-language shelf for each scan modality. */
const categoryOf: Record<Scan['modality'], string> = {
  MRI: 'Imaging scans',
  CT: 'Imaging scans',
  Ultrasound: 'Imaging scans',
  'X-ray': 'Imaging scans',
  'Blood test': 'Blood tests',
  'Physical exam': 'Screening exams',
};

export const products: ProductRow[] = scans.map((s) => {
  const r = s.reviewedBy ? reviewers[s.reviewedBy.reviewer] : undefined;
  return {
    num: s.num,
    slug: s.slug,
    href: `/scans/${s.slug}/`,
    title: s.title,
    category: categoryOf[s.modality],
    copy: s.copy,
    bestFor: plain(s.facts.bestFor),
    radiation: plain(s.facts.radiation).split(/[:;(]/)[0].trim(),
    sources: s.sources.length,
    guidelines: s.guidelines.length,
    reviewer: r && { name: r.name, credential: r.credential, specialty: r.specialty, path: r.path },
    reviewedOn: s.reviewedBy?.date ? fmt(s.reviewedBy.date) : undefined,
  };
});

/**
 * Product categories. The first three hold the twelve reviewed scans; the
 * last three are PLACEHOLDERS for the consumer product lines the hub is meant
 * to grow into. Confirm or replace them before any of this ships.
 */
export const categories = [
  { name: 'Imaging scans', note: 'MRI, CT, ultrasound and DEXA', count: products.filter((p) => p.category === 'Imaging scans').length, href: '/scans/' },
  { name: 'Blood tests', note: 'Lab panels and multi-cancer tests', count: products.filter((p) => p.category === 'Blood tests').length, href: '/scans/comprehensive-blood-panel/' },
  { name: 'Screening exams', note: 'Skin checks and other in-person exams', count: products.filter((p) => p.category === 'Screening exams').length, href: '/scans/skin-cancer-screening/' },
  /* PLACEHOLDER categories: nothing reviewed yet. */
  { name: 'At-home test kits', note: 'Mail-in blood, gut and hormone kits', count: 0, href: null },
  { name: 'Wearables and monitors', note: 'Heart, sleep and blood-pressure devices', count: 0, href: null },
  { name: 'Supplements', note: 'Vitamins, minerals and longevity products', count: 0, href: null },
] as const;

/**
 * The review panel. Named reviewers come from reviewers.ts and are credited
 * with what their public profile states. Open seats are PLACEHOLDERS for the
 * specialists the README's launch list asks for (radiology, cardiology).
 */
export const panel = [
  ...Object.values(reviewers).map((r) => ({
    name: `${r.name}, ${r.credential}`,
    specialty: r.specialty,
    path: r.path as string | null,
    reviewedCount: scans.filter((s) => s.reviewedBy?.reviewer === r.id).length,
    open: false,
  })),
  { name: 'Seat open', specialty: 'Radiology', path: null, reviewedCount: 0, open: true },
  { name: 'Seat open', specialty: 'Cardiology', path: null, reviewedCount: 0, open: true },
];

/** The review standard. Each line describes what the scan pages already do. */
export const standard = [
  {
    title: 'A named physician signs off.',
    copy: 'Each review shows who medically reviewed it and on what date, with a link to their profile. If no physician has read a page, the page says so.',
  },
  {
    title: 'Every figure has a source.',
    copy: 'Statistics link to the study, guideline or report they came from. The site will not build if a citation points nowhere.',
  },
  {
    title: 'Guidelines before marketing.',
    copy: 'We lead with what USPSTF, ACC/AHA, ACR and other bodies recommend, including when they recommend against a test.',
  },
  {
    title: 'Quotes are verbatim.',
    copy: 'Experts and guideline bodies are quoted word for word and linked. We never paraphrase inside quotation marks.',
  },
  {
    title: 'Who it is not for.',
    copy: 'Every review has a section on who should not buy the product, and what it cannot detect.',
  },
  {
    title: 'Dated, and re-checked.',
    copy: 'Each review carries the date of its last content check and its last medical review. Both change only when the content does.',
  },
] as const;

/** The questions every product review answers, from the scan page template. */
export const reviewQuestions = [
  'What does it detect?',
  'What does it miss?',
  'Who should get it?',
  'Who should not?',
  'How accurate is it?',
  'What does it cost?',
] as const;

/** Copy shared by all four concepts. */
export const hub = {
  ctaLabel: 'Browse reviews',
  ctaHref: '/scans/',
  nav: [
    { label: 'Reviews', href: '#reviews' },
    { label: 'How we review', href: '#standard' },
    { label: 'Reviewers', href: '#reviewers' },
  ],
  reviewedBy: reviewCopy.byline,
  reviewScope: reviewCopy.scope,
  openSeatNote: 'To be named. We credit a reviewer only after they have read the page.',
  comingNote: 'Not yet reviewed',
  searchPlaceholder: 'Search a product, test or scan',
  searchCta: 'Find a review',
  allReviews: (n: number) => `All ${n} reviews`,
  guides: [
    {
      kicker: 'Data',
      title: 'Heart attack statistics',
      copy: `${ledger.statsFacts} verified source passages from ${ledger.statsSources} primary sources, with every number traced to its origin.`,
      href: `/${statsPages[0].slug}/`,
    },
    {
      kicker: 'Prices',
      title: 'MRI in Florida',
      copy: `Published cash prices and named imaging centers in ${ledger.cities} Florida cities, every figure sourced.`,
      href: '/fl/mri/',
    },
    {
      kicker: 'Compare',
      title: 'Preventive scans compared',
      copy: 'All twelve tests side by side: what each looks for, radiation, time, and which guidelines back it.',
      href: '/scans/',
    },
  ],
} as const;

/* — per-concept copy ─────────────────────────────────────────────────── */

export const variants = [
  {
    id: 1,
    path: '/home-v1/',
    name: 'Review desk',
    summary: 'Editorial front page. A signed review byline sits directly under the headline, then a ledger of the latest reviews.',
    kicker: 'Medically reviewed health products',
    headline: ['Read the review.', 'Then decide.'],
    body: 'HealthCheck reviews the health tests, scans and products sold straight to consumers. Each review is checked by a named physician, sourced line by line, and honest about who should skip it.',
    latestKicker: 'Latest reviews',
    closing: 'Read the evidence first.',
  },
  {
    id: 2,
    path: '/home-v2/',
    name: 'Reviewers first',
    summary: 'The physicians lead. The hero is the review panel itself, and every product card carries its reviewer and date.',
    kicker: 'Our medical review panel',
    headline: ['Checked by a physician.', 'Before you read it.'],
    body: 'Every product review on HealthCheck is read by a named medical reviewer before it is published. Their name, specialty and the review date are printed on the page.',
    panelKicker: 'Who reviews',
    productsKicker: 'Reviewed products',
    scopeKicker: 'What a medical review covers',
    closing: 'Every review is signed.',
  },
  {
    id: 3,
    path: '/home-v3/',
    name: 'Evidence ledger',
    summary: 'Proof by numbers. Real counts of sources, guidelines and reviews up top, then a comparison table of every product.',
    kicker: 'Evidence-based product reviews',
    headline: ['The evidence,', 'not the ad copy.'],
    body: 'Consumer health products make big promises. We check them against the guidelines and the research, cite every figure, and have a physician review the result.',
    ledgerLabels: {
      products: 'Products reviewed',
      sources: 'Sources cited',
      guidelines: 'Guideline positions',
      physicians: 'Named physician reviewer',
    },
    tableKicker: 'Compare every review',
    tableColumns: ['Product', 'Guideline-backed for', 'Sources', 'Medical review'],
    questionsKicker: 'Every review answers',
    closing: 'Compare before you buy.',
  },
  {
    id: 4,
    path: '/home-v4/',
    name: 'Category hub',
    summary: 'Shop-by-shelf. Categories first, with an annotated example that teaches visitors how to read a review byline.',
    kicker: 'HealthCheck reviews',
    headline: ['Health products,', 'reviewed by doctors.'],
    body: 'Scans, blood tests and the consumer health products that follow them. Browse by category, and see who checked each review and when.',
    categoriesKicker: 'Browse by category',
    anatomyKicker: 'How to read a review',
    anatomy: [
      { label: 'Medical reviewer', copy: 'The physician who checked the page, linked to their profile.' },
      { label: 'Review date', copy: 'The day they signed off. A new review means a new date.' },
      { label: 'Sources', copy: 'Every figure on the page, numbered and linked to where it came from.' },
      { label: 'Who should skip it', copy: 'Each review says who the product is not for.' },
    ],
    shelvesKicker: 'Reviewed so far',
    guidesKicker: 'Guides and data',
    closing: 'Start with the review.',
  },
] as const;

/* — Reviews hub (/home-reviews/) ─────────────────────────────────────────
   Layout pattern: a page header, a category sub-nav, then stacked modules,
   each an uppercase heading over a row of three or four cards. Modules are
   grouped by what a reader is worried about (heart, cancer, bones and
   organs), not by machine. There is no "most popular" module: we have no
   traffic data to rank by, and would not invent one. */

const bySlug = (slugs: string[]) => slugs.map((s) => products.find((p) => p.slug === s)!).filter(Boolean);

/** Short label set large in each card's typographic thumbnail. */
export const thumbLabel: Record<string, string> = {
  'full-body-mri': 'MRI',
  'brain-mri': 'MRI',
  'coronary-calcium-ct': 'CT',
  'low-dose-lung-ct': 'CT',
  'cardiac-mri': 'MRI',
  'ct-angiography': 'CTA',
  'dexa-scan': 'DEXA',
  'abdominal-ultrasound': 'US',
  'thyroid-ultrasound': 'US',
  'skin-cancer-screening': 'Skin',
  'comprehensive-blood-panel': 'Labs',
  'multi-cancer-blood-test': 'Labs',
};

export const reviewsHub = {
  title: 'HealthCheck Reviews',
  deck: 'Plain, sourced reviews of the scans, tests and health products sold straight to consumers. Each one says who it helps, who should skip it and what it costs, and is checked by a named physician.',
  subnav: [
    { label: 'Heart', href: '#heart' },
    { label: 'Cancer screening', href: '#cancer' },
    { label: 'Bones, organs and brain', href: '#body' },
    { label: 'Guidelines picks', href: '#picks' },
    { label: 'Guides and data', href: '#guides' },
  ],
  latest: {
    id: 'latest',
    heading: 'Latest',
    lead: bySlug(['full-body-mri'])[0],
    side: bySlug(['multi-cancer-blood-test', 'coronary-calcium-ct', 'comprehensive-blood-panel']),
  },
  modules: [
    {
      id: 'picks',
      heading: 'Backed by guidelines',
      note: 'Tests a major guideline body recommends for at least some people without symptoms.',
      items: bySlug(['low-dose-lung-ct', 'dexa-scan', 'abdominal-ultrasound', 'coronary-calcium-ct']),
    },
    { id: 'heart', heading: 'Heart', items: bySlug(['coronary-calcium-ct', 'cardiac-mri', 'ct-angiography']) },
    {
      id: 'cancer',
      heading: 'Cancer screening',
      items: bySlug(['full-body-mri', 'low-dose-lung-ct', 'skin-cancer-screening', 'multi-cancer-blood-test']),
    },
    {
      id: 'body',
      heading: 'Bones, organs and brain',
      items: bySlug(['brain-mri', 'dexa-scan', 'abdominal-ultrasound', 'thyroid-ultrasound']),
    },
  ],
  guidesHeading: 'Guides and data',
  /** PLACEHOLDER categories, shown as not yet reviewed. */
  comingHeading: 'Coming next',
  coming: categories.filter((c) => c.count === 0),
  trustHeading: 'How we review',
};
