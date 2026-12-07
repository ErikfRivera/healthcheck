/**
 * The review catalog: what HealthCheck reviews, organized two ways.
 *
 * - Use cases: the condition or goal a reader starts from ("I have
 *   diabetes", "my back hurts"). These drive the homepage modules.
 * - Product types: what kind of thing is being reviewed (a device, a test,
 *   a supplement). Shown as a label on every card.
 *
 * Review formats follow how people search: "best of" roundups, single
 * product reviews, and head-to-head comparisons.
 *
 * PLACEHOLDER CONTENT. Every entry with `status: 'draft'` is a planned review,
 * not a written one: the title and dek describe what the review will cover,
 * and no reviewer is credited. A draft must never carry `reviewedBy`; credit a
 * physician only after they have read the finished page (reviewers.ts).
 * Entries with `scan` point at one of the twelve real, reviewed scan pages.
 */
import { products, ledger, type ProductRow } from '../homeVariants';
import { icon, tones, defaultTone } from './icons';
import { publishedArticles, articleBySlug } from '../articles';
import { roundups, roundupBySlug, roundupPath } from '../roundups';

export type ProductType =
  | 'Preventive scans'
  | 'At-home tests'
  | 'Devices and wearables'
  | 'Pain relief and mobility'
  | 'Supplements'
  | 'Sleep products'
  | 'Footwear and apparel';

export type Format = 'Best of' | 'Review' | 'Compared';

export interface DraftReview {
  status: 'draft';
  title: string;
  /** What the review will cover, in one sentence. Not a finding. */
  dek: string;
  type: ProductType;
  format: Format;
  /** Short word set large on the card's thumbnail. Keep to 6 characters. */
  thumb: string;
  /** URL slug, derived from the title; keys `articles` in articles.ts. */
  slug: string;
  /** Page path, /reviews/<use case>/<slug>/. Set once useCases is built. */
  path: string;
}

export interface ScanRef {
  status: 'reviewed';
  scan: string;
  thumb: string;
}

/** A published evidence article (src/data/articles/), at /reviews/<use case>/<slug>/. */
export interface ArticleRef {
  status: 'published';
  article: string;
}

/** A published product roundup (src/data/roundups/), at /reviews/<use case>/<slug>/. */
export interface RoundupRef {
  status: 'roundup';
  roundup: string;
}

export type CatalogItem = DraftReview | ScanRef | ArticleRef | RoundupRef;

export interface UseCase {
  slug: string;
  name: string;
  /** One line for the "explore by condition" tile. */
  blurb: string;
  items: CatalogItem[];
}

const draft = (title: string, dek: string, type: ProductType, format: Format, thumb: string): DraftReview => ({
  status: 'draft',
  title,
  dek,
  type,
  format,
  thumb,
  slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  path: '',
});
const scan = (slug: string, thumb: string): ScanRef => ({ status: 'reviewed', scan: slug, thumb });
const roundup = (slug: string): RoundupRef => {
  roundupBySlug(slug);
  return { status: 'roundup', roundup: slug };
};
const article = (slug: string): ArticleRef => {
  if (!publishedArticles.some((a) => a.slug === slug)) throw new Error(`No published article "${slug}" (src/data/articles/index.ts)`);
  return { status: 'published', article: slug };
};

export const productTypes: { name: ProductType; blurb: string }[] = [
  { name: 'Preventive scans', blurb: 'MRI, CT, ultrasound and DEXA, bought without a referral' },
  { name: 'At-home tests', blurb: 'Mail-in blood, gut, hormone and A1C kits' },
  { name: 'Devices and wearables', blurb: 'Monitors, trackers and smart devices' },
  { name: 'Pain relief and mobility', blurb: 'TENS units, braces, supports and massagers' },
  { name: 'Supplements', blurb: 'Vitamins, minerals and the claims made for them' },
  { name: 'Sleep products', blurb: 'Mattresses, pillows, trackers and sleep aids' },
  { name: 'Footwear and apparel', blurb: 'Shoes, socks and compression wear' },
];

export const useCases: UseCase[] = [
  {
    slug: 'diabetes',
    name: 'Diabetes',
    blurb: 'Monitoring blood sugar, protecting feet, testing at home',
    items: [
      draft('Best continuous glucose monitors', 'How over-the-counter and prescription CGMs compare on accuracy, wear time, apps and cost.', 'Devices and wearables', 'Best of', 'CGM'),
      draft('Best blood glucose meters', 'Fingerstick meters compared on accuracy standards, strip prices and ease of use.', 'Devices and wearables', 'Best of', 'Meter'),
      roundup('best-diabetic-socks'),
      article('at-home-a1c-test-kits'),
    ],
  },
  {
    slug: 'foot-neuropathy',
    name: 'Foot neuropathy',
    blurb: 'Shoes, devices and creams for numb or painful feet',
    items: [
      roundup('best-socks-for-neuropathy'),
      draft('Best shoes for peripheral neuropathy', 'What podiatrists look for in shoes for numb feet: depth, seams, width and support.', 'Footwear and apparel', 'Best of', 'Shoes'),
      article('topical-creams-for-nerve-pain'),
      article('red-light-therapy-for-neuropathy'),
      draft('Best foot massagers for neuropathy', 'Which massagers are safe for reduced sensation, and which to avoid.', 'Pain relief and mobility', 'Best of', 'Massage'),
    ],
  },
  {
    slug: 'back-pain',
    name: 'Back pain',
    blurb: 'Relief devices, supports and better sleep for your back',
    items: [
      article('tens-units-for-back-pain'),
      draft('Best mattresses for back pain', 'Firmness, support and trial periods, measured against what the research says.', 'Sleep products', 'Best of', 'Bed'),
      draft('Lumbar support cushions', 'Office and car cushions compared on shape, firmness and adjustability.', 'Pain relief and mobility', 'Compared', 'Lumbar'),
      article('do-posture-correctors-work'),
    ],
  },
  {
    slug: 'heart-health',
    name: 'Heart health',
    blurb: 'Blood pressure, heart rhythm and heart scans',
    items: [
      draft('Best home blood pressure monitors', 'Validated upper-arm and wrist monitors compared on accuracy, cuff fit and price.', 'Devices and wearables', 'Best of', 'BP'),
      draft('ECG smartwatches and patches', 'Which wearables record an ECG, what they detect, and their false alarm rates.', 'Devices and wearables', 'Compared', 'ECG'),
      scan('coronary-calcium-ct', 'CT'),
      scan('cardiac-mri', 'MRI'),
    ],
  },
  {
    slug: 'joint-pain',
    name: 'Joint pain and arthritis',
    blurb: 'Braces, heat and supplements for knees, hands and hips',
    items: [
      draft('Best knee braces for arthritis', 'Sleeves, hinged and unloader braces compared, and who each one suits.', 'Pain relief and mobility', 'Best of', 'Knee'),
      article('glucosamine-and-chondroitin'),
      draft('Best heating pads', 'Electric, microwavable and wearable heat compared on safety and auto shut-off.', 'Pain relief and mobility', 'Best of', 'Heat'),
    ],
  },
  {
    slug: 'sleep',
    name: 'Sleep',
    blurb: 'Tracking, snoring and what actually helps you sleep',
    items: [
      draft('Best sleep trackers', 'Rings, watches and bedside devices compared against lab sleep studies.', 'Devices and wearables', 'Best of', 'Ring'),
      article('melatonin-supplements'),
      article('magnesium-for-sleep'),
      article('anti-snoring-devices'),
    ],
  },
  {
    slug: 'bone-health',
    name: 'Bone health',
    blurb: 'Bone density, supplements and fall safety',
    items: [
      scan('dexa-scan', 'DEXA'),
      article('calcium-and-vitamin-d-supplements'),
      draft('Best fall-detection devices', 'Pendants and watches that call for help, compared on detection, range and fees.', 'Devices and wearables', 'Best of', 'Alert'),
    ],
  },
  {
    slug: 'cancer-screening',
    name: 'Cancer screening',
    blurb: 'Scans and blood tests sold for early detection',
    items: [scan('full-body-mri', 'MRI'), scan('low-dose-lung-ct', 'CT'), scan('skin-cancer-screening', 'Skin'), scan('multi-cancer-blood-test', 'Labs')],
  },
];

for (const u of useCases) for (const i of u.items) if (i.status === 'draft') i.path = `/reviews/${u.slug}/${i.slug}/`;

/** What a reader sees under a condition: published pages only. Drafts are planning notes and are not shown. */
export const shownItems = (u: UseCase) => u.items.filter((i) => i.status !== 'draft');

/** Every draft review with the use case it sits under. */
export const draftEntries = useCases.flatMap((u) =>
  u.items.filter((i): i is DraftReview => i.status === 'draft').map((item) => ({ useCase: u, item })),
);

/* — cards ─────────────────────────────────────────────────────────────── */

/** What a review card renders, whatever kind of entry it came from. */
export interface Card {
  key: string;
  href: string | null;
  title: string;
  kicker: string;
  /** The review format: Best of, Review or Compared. */
  corner: string;
  thumb: string;
  /** Line-icon path (icons.ts) and the condition's colors, for the thumbnail. */
  icon: string;
  tone: { tint: string; ink: string };
  dek: string;
  review:
    | { kind: 'reviewed'; name: string; credential: string; path: string; date: string }
    | { kind: 'editorial'; date: string }
    | { kind: 'draft' };
}

/** The condition an entry is filed under; a scan may sit under several, the first wins. */
const useCaseOf = (item: CatalogItem) =>
  useCases.find((u) =>
    u.items.some((i) =>
      item.status === 'reviewed'
        ? i.status === 'reviewed' && i.scan === item.scan
        : item.status === 'published'
          ? i.status === 'published' && i.article === item.article
          : item.status === 'roundup'
            ? i.status === 'roundup' && i.roundup === item.roundup
            : i === item,
    ),
  );

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export function toCard(item: CatalogItem): Card {
  if (item.status === 'roundup') {
    const r = roundupBySlug(item.roundup);
    return {
      key: r.slug,
      href: roundupPath(r),
      title: r.cardTitle,
      kicker: r.type,
      corner: r.format,
      thumb: r.thumb,
      icon: icon(r.thumb),
      tone: tones[r.useCase] || defaultTone,
      dek: r.dek,
      review: { kind: 'editorial', date: fmtDate(r.updated) },
    };
  }
  if (item.status === 'published') {
    const a = articleBySlug(item.article);
    return {
      key: a.slug,
      href: `/reviews/${a.useCase}/${a.slug}/`,
      title: a.title,
      kicker: a.type,
      corner: a.format,
      thumb: a.thumb,
      icon: icon(a.thumb),
      tone: tones[a.useCase] || defaultTone,
      dek: a.dek,
      review: { kind: 'editorial', date: fmtDate(a.updated) },
    };
  }
  const u = useCaseOf(item);
  const look = { icon: icon(item.thumb), tone: (u && tones[u.slug]) || defaultTone };
  if (item.status === 'reviewed') {
    const p = products.find((x) => x.slug === item.scan) as ProductRow;
    return {
      key: p.slug,
      href: p.href,
      title: p.title,
      kicker: 'Preventive scans',
      corner: 'Review',
      thumb: item.thumb,
      ...look,
      dek: p.copy,
      review: p.reviewer
        ? { kind: 'reviewed', name: p.reviewer.name, credential: p.reviewer.credential, path: p.reviewer.path, date: p.reviewedOn ?? '' }
        : { kind: 'draft' },
    };
  }
  return {
    key: item.slug,
    href: item.path,
    title: item.title,
    kicker: item.type,
    corner: item.format,
    thumb: item.thumb,
    ...look,
    dek: item.dek,
    review: { kind: 'draft' },
  };
}

export const catalogCounts = {
  useCases: useCases.length,
  articles: publishedArticles.length,
  roundups: roundups.length,
  drafts: useCases.flatMap((u) => u.items).filter((i) => i.status === 'draft').length,
  reviewed: products.length,
};

/* — homepage figures, computed from what is published ───────────────── */

const fmtShort = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const newestArticle = [...publishedArticles, ...roundups].map((a) => a.updated).sort().at(-1) ?? '';
const latestPage = [newestArticle, ledger.latestReview].sort().at(-1) as string;

/** True by construction: counts only pages that exist. */
export const hubLedger = {
  published: ledger.reviewed + publishedArticles.length + roundups.length,
  scans: ledger.reviewed,
  articles: publishedArticles.length,
  sources: ledger.sources + [...publishedArticles, ...roundups].reduce((n, a) => n + a.sources.length, 0),
  latest: latestPage,
  latestLabel: fmtShort(latestPage),
};

/** Published pages filed under a product type (scan reviews count as preventive scans). */
export const typeCount = (t: ProductType) =>
  t === 'Preventive scans' ? ledger.reviewed : [...publishedArticles, ...roundups].filter((a) => a.type === t).length;

/* — homepage copy (/) ─────────────────────────────────────────────────── */

const scanCards = (slugs: [string, string][]) => slugs.map(([s, t]) => toCard(scan(s, t)));
const articleCards = publishedArticles.map((a) => toCard({ status: 'published', article: a.slug }));

export const hubPage = {
  /** <title>, without the site name. */
  title: 'Independent health product reviews',
  /** Date the homepage's own content last changed; scans move it too. */
  updated: '2026-12-05',
  metaDescription:
    'Independent, sourced research on the health products, supplements, tests and scans you pay for yourself: what the evidence shows, what it costs and who should skip it.',
  /** The homepage H1. */
  headline: 'Independent research for every health purchase',
  deck: 'Plain, sourced guides to the health products and services sold straight to consumers: supplements, at-home tests, pain-relief devices, sleep aids and preventive scans. Find what the evidence shows, who should skip it, and what it costs.',
  exploreHeading: 'Explore by condition',
  allLink: (name: string) => `All ${name.toLowerCase()} guides`,
  trustLine: 'Every page cites its sources and is fact-checked by our editors; scan reviews are also checked by a named physician.',
  /** Labels for the count line under the trust line. The published pages are evidence guides and reviews, not scored product tests. */
  ledger: { reviewed: 'evidence guides and reviews published', sources: 'sources cited', latest: 'latest on' },
  latest: {
    heading: 'Latest guides and reviews',
    lead: articleCards[0],
    side: articleCards.slice(1, 5),
    /** A second row, so the newest work fills the top of the page. */
    more: [...articleCards.slice(5, 8), ...scanCards([['full-body-mri', 'MRI']])],
  },
  typesHeading: 'Browse by product type',
  formatsNote: 'Each page is an evidence review of one product or test, or a head-to-head comparison of the options.',
  trustHeading: 'How we review',
  guidesHeading: 'Guides and data',
  countLine: (published: number) => `${published} ${published === 1 ? 'guide' : 'guides'}`,
};
