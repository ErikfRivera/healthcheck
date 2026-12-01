/**
 * The content model for the calcium score hub (/calcium-score/ and its
 * spokes). Plan: plans/calcium-score-hub.md.
 *
 * All pages share one verified facts database (facts.ts). Every number in
 * every block must appear in the stored quote of a fact the block names; the
 * build fails otherwise (src/utils/calciumCheck.ts), along with:
 *   - unknown or uncited sources, unknown facts;
 *   - a primary keyword claimed by two URLs;
 *   - banned stock phrases (BRAND.md §1, plan §5);
 *   - any sentence of eight or more words repeated on two hub pages.
 *
 * Pages ship as `status: 'draft'` until a named writer has rewritten the
 * prose and a medical reviewer has signed off. Drafts are built (so the
 * checks run) but are noindexed and left out of the sitemap, llms.txt and
 * every internal link.
 */
import type { Fact, Source, BarChart } from '../statistics/types';
import type { ReviewerId } from '../reviewers';

export type { Fact, Source, BarChart };

export interface Para {
  type: 'p';
  text: string;
  facts: string[];
}

export interface List {
  type: 'list';
  ordered?: boolean;
  items: { text: string; facts: string[] }[];
}

export interface Table {
  type: 'table';
  caption: string;
  columns: string[];
  rows: string[][];
  note?: string;
  facts: string[];
  sourceId: string;
}

/** A pull-out with a short label, for the one thing a reader must not miss. */
export interface Callout {
  type: 'callout';
  label: string;
  text: string;
  facts: string[];
}

export interface Chart {
  type: 'chart';
  chart: BarChart;
}

/** The percentile calculator (src/components/CacCalculator.astro). */
export interface Calculator {
  type: 'calculator';
  /** Pre-fill the age field, e.g. 60 on the age-60 page. */
  presetAge?: number;
}

/** Server-rendered percentile table for one age, or for every age. */
export interface PercentileTable {
  type: 'percentiles';
  /** One age (e.g. 60), or omit for the full age-by-age table. */
  age?: number;
}

export type Block = Para | List | Table | Callout | Chart | Calculator | PercentileTable;

export interface Section {
  id: string;
  /** Question-led where a real question exists. */
  heading: string;
  blocks: Block[];
}

export interface Faq {
  q: string;
  a: string;
  facts: string[];
}

export interface CalciumPage {
  /** '' for the hub at /calcium-score/, else the spoke segment. Stable. */
  slug: string;
  /** The one query this URL owns. Unique across the hub and the scan pages. */
  keyword: string;
  /** Close variants this page also answers; also unique across URLs. */
  alsoTargets: string[];
  /** H1, phrased as the reader asks. */
  title: string;
  /** <title>, under 60 characters before the site name. */
  metaTitle: string;
  metaDescription: string;
  status: 'draft' | 'published';
  /** ISO date of the last substantive content change. */
  updated: string;
  /** Set only after the reviewer has read and approved this page. */
  reviewedBy?: { reviewer: ReviewerId; date: string };
  /** Direct answer, first thing under the H1, about 60 words. */
  answer: string;
  answerFacts: string[];
  sections: Section[];
  faqs: Faq[];
  /** Slugs of sibling pages to link ('' is the hub). */
  related: string[];
  changelog: { date: string; note: string }[];
}
