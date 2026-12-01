/**
 * The content model for a "<topic> statistics" page (for example
 * /heart-attack-statistics/). The page, its Markdown twin, its JSON-LD and
 * its CSV download are all rendered from one object of this shape.
 *
 * Every published number traces to a row in `facts`, the page's verified
 * statistics database. A fact stores the collector's URL (through its
 * source), a verbatim quote containing the number, the data year, a
 * confidence tier and the date it was verified. The build refuses to ship
 * (src/utils/statsCheck.ts):
 *   - a citation to an unknown source, or a source nothing cites;
 *   - a fact whose source does not exist, or a fact nothing uses;
 *   - a sentence whose digits do not all appear in the quotes of the facts
 *     it names (the "number-in-quote" check), so an agent or editor cannot
 *     drift a figure away from what the source says.
 *
 * Writing rules (BRAND.md §1 and §6, plus the stats SOP in README.md):
 * - Number early, population named, data year and source inline, so a
 *   sentence lifted out of the page keeps its attribution.
 * - Use the source's verbs ("associated with", not "causes").
 * - Never a number from memory. A fact exists only if its quote was copied
 *   from a fetched primary document.
 */

import type { Source } from '../scans/types';

export type { Source };

/** A: official statistics or peer-reviewed research with full methods. B: reputable
 *  non-government research with disclosed methods. C: commercial or trade research,
 *  or partial methods. D: secondary report. X: untraceable or contradicted. */
export type Tier = 'A' | 'B' | 'C' | 'D' | 'X';

export type Method =
  | 'vital statistics'
  | 'survey'
  | 'administrative data'
  | 'registry'
  | 'cohort'
  | 'model'
  | 'meta-analysis'
  | 'trial'
  | 'case-control'
  | 'guideline'
  | 'case-crossover';

/** One row of the verified statistics database. */
export interface Fact {
  /** Stable id, e.g. "ha-inc-001". Never reuse or renumber. */
  id: string;
  sourceId: string;
  /** Verbatim passage from the source that contains every number we publish from it. */
  quote: string;
  /** Where in the source: table, section, page. */
  locator: string;
  /** Reference period of the data, not the publication year. */
  dataYear: string;
  /** Who or what the number describes. */
  population: string;
  geography: string;
  method: Method;
  tier: Tier;
  /** YYYY-MM-DD the quote was checked against the live source. */
  verified: string;
  caveat?: string;
}

/** A published statistic: one self-contained sentence. */
export interface StatLine {
  /** Anchor id on the page (#ha-inc-001) and the row id in the CSV. Stable. */
  id: string;
  /** The headline figure, shown large in the key-stats grid. */
  value?: string;
  /** The full sentence, with `[src:id]` citations. */
  text: string;
  /** Facts whose quotes must contain every number in `text`. */
  facts: string[];
  /** One line of interpretation: what the number means for a reader. */
  context?: string;
}

/** A horizontal bar chart drawn as inline SVG, with its data table beside it. */
export interface BarChart {
  id: string;
  /** States the insight, not the topic. */
  title: string;
  /** Alt text: "[chart type] of [data] where [reason]". */
  alt: string;
  unit: string;
  /** Axis maximum; bars are measured from zero. */
  max: number;
  bars: { label: string; value: number; display: string; highlight?: boolean }[];
  /** Printed under the chart and drawn into the image itself. */
  sourceLine: string;
  facts: string[];
  sourceId: string;
}

export interface DataTable {
  caption: string;
  columns: string[];
  rows: string[][];
  note?: string;
  facts: string[];
  sourceId: string;
}

export interface Theme {
  /** Anchor id, e.g. "how-many". */
  id: string;
  /** Question-led H2, mirroring how people ask. */
  heading: string;
  /** The direct answer, two or three sentences, with citations. */
  answer: string;
  answerFacts: string[];
  stats: StatLine[];
  chart?: BarChart;
  table?: DataTable;
}

/** "Why do the numbers disagree?" One conflict, explained. */
export interface Conflict {
  id: string;
  question: string;
  /** Paragraphs, with citations. */
  body: string[];
  facts: string[];
}

/** A widely repeated number, traced to its origin. */
export interface Myth {
  id: string;
  claim: string;
  /** Who repeats it, in a few words. */
  repeatedBy: string;
  verdict: 'Accurate but dated' | 'Accurate' | 'Misleading' | 'Unsupported' | 'Outdated';
  /** What the primary source actually says, with citations. */
  finding: string;
  facts: string[];
}

export interface Faq {
  q: string;
  a: string;
  facts: string[];
}

export interface StatsPage {
  /** URL segment: /<slug>/. Stable, no year in it. */
  slug: string;
  /** Target query, e.g. "heart attack statistics". */
  keyword: string;
  /** The condition the page is about, for JSON-LD `about`. */
  about: { name: string; alternateName?: string; sameAs?: string[] };
  /** Short label for the site-wide footer link. */
  footerLink: string;
  /** H1 and <title> stem; carries the year and count. */
  title: string;
  metaDescription: string;
  /** ISO date of the last substantive data review. Change only when data changes. */
  updated: string;
  /** When the next scheduled refresh is due, and what triggers it. */
  nextReview: { date: string; trigger: string };
  /** Bottom line up front: the single most important number, with source and year. */
  intro: string;
  introFacts: string[];
  /** Ids of the StatLines shown in the key-statistics block, in order. */
  keyStats: string[];
  themes: Theme[];
  conflicts: Conflict[];
  myths: Myth[];
  /** How this page was sourced and verified; paragraphs. */
  methodology: string[];
  faqs: Faq[];
  /** Public corrections and update log, newest first. */
  changelog: { date: string; note: string }[];
  /** Internal links to the site's related pages. */
  related: { href: string; label: string; why: string }[];
  facts: Fact[];
  sources: Source[];
}
