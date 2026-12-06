/**
 * Published evidence articles: /reviews/<condition>/<slug>/.
 *
 * Each article is an evidence guide to one kind of health product or test
 * (what it is, what the research and guideline bodies say, who it suits, who
 * should skip it, what it costs). It is not a hands-on product test: it names
 * no "picks", scores nothing, and never claims a product was tested
 * (CLAUDE.md, trust.ts). Written and fact-checked by the HealthCheck editorial
 * team; no physician is credited unless one has read the page.
 *
 * Writing rules, built for search and AI answer engines:
 * - `answer` is two sentences: the definition, then the direct answer.
 * - Every heading is a question or names the product, so a section quoted
 *   alone still makes sense.
 * - Every statistic and every quote cites a source with `[src:id]`; the build
 *   fails on an unknown id or a source nothing cites.
 * - Quotes are verbatim from the cited page.
 */
import type { Source } from '../scans/types';

export type { Source };

export interface ArticleSection {
  /** Anchor id, kebab-case. */
  id: string;
  /** Question-shaped H2. */
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: { caption: string; columns: string[]; rows: string[][] };
}

export interface PublishedArticle {
  /** URL slug; the page lives at /reviews/<useCase>/<slug>/. */
  slug: string;
  /** Condition slug from catalog.ts (diabetes, sleep, back-pain…). */
  useCase: string;
  /** Card title and breadcrumb label. */
  title: string;
  /** H1, phrased the way people ask. */
  question: string;
  /** <title>, under 60 characters, without the site name. */
  seoTitle: string;
  /** Meta description, 140–160 characters. */
  meta: string;
  /** One line for the review card. */
  dek: string;
  type:
    | 'At-home tests'
    | 'Devices and wearables'
    | 'Pain relief and mobility'
    | 'Supplements'
    | 'Sleep products'
    | 'Footwear and apparel';
  format: 'Best of' | 'Review' | 'Compared';
  /** Short word set large on the card thumbnail, at most 6 characters. */
  thumb: string;
  /** YYYY-MM-DD. */
  published: string;
  /** YYYY-MM-DD, date of the last substantive content change. */
  updated: string;
  /** Two sentences: definition, then direct answer. May cite. */
  answer: string;
  /** 4–6 standalone sentences. */
  takeaways: string[];
  /** Label/value rows for an at-a-glance table under the takeaways. */
  atAGlance: { label: string; value: string }[];
  /** The body: 4–7 question-shaped sections. */
  sections: ArticleSection[];
  whoFor: string[];
  notFor: string[];
  /** When to see a doctor instead of, or as well as, buying the product. */
  doctor: string;
  /** What it costs; prices with the source and month checked. */
  cost: string;
  /** 5–8 questions people search, answered in 2–3 sentences each. */
  faqs: { q: string; a: string }[];
  /** Verbatim quotes from guideline bodies or named experts. */
  quotes?: { text: string; attribution: string; sourceId: string }[];
  sources: Source[];
  /** Question-shaped headings for the fixed sections, naming the product. */
  headings?: { whoFor?: string; notFor?: string; cost?: string };
}

/** The fixed-section headings, with defaults built from the title. */
export function fixedHeadings(a: PublishedArticle) {
  const noun = a.title.replace(/ compared$/, '').replace(/^Do (.*) work\?$/, '$1').toLowerCase();
  const short = a.title.replace(/ compared$/, '').replace(/^Do (.*) work\?$/, (_, x: string) => x[0].toUpperCase() + x.slice(1));
  return {
    glance: `${short} at a glance`,
    whoFor: a.headings?.whoFor ?? `Who should consider ${noun}?`,
    notFor: a.headings?.notFor ?? `Who should skip ${noun}?`,
    cost: a.headings?.cost ?? `How much do ${noun} cost?`,
    doctor: 'When should you see a doctor?',
    faq: 'Frequently asked questions',
    quotes: 'What do health authorities say?',
    sources: 'Sources',
  };
}
