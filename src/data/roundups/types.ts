/**
 * The content model for a product roundup ("best of") page at
 * /reviews/<use case>/<slug>/. Each roundup's page, Markdown twin and JSON-LD
 * are rendered from one object of this shape (src/components/roundup/).
 *
 * Text fields may carry three inline marks:
 * - `[src:id]` cites an entry in `sources`. The build fails on a citation that
 *   points nowhere or a source nothing cites (src/utils/roundupCite.ts).
 * - `[label](href)` is a link. Links to /reviews/ pages are tracked as
 *   `internal_link_click`.
 * - `*text*` is emphasis.
 */
import type { Source } from '../scans/types';

/** A source, with an optional line printed after its title (journal, issue, what was taken from it). */
export interface RoundupSource extends Source {
  detail?: string;
}

export interface RoundupImage {
  /** Site-relative path under public/. */
  src: string;
  alt: string;
  /** The file's real pixel size. */
  width: number;
  height: number;
}

/** Line icons for the buying-guide panels (drawn in Roundup.astro). */
export type GuideIcon = 'seam' | 'cuff' | 'drop' | 'layers' | 'sun' | 'expand' | 'thermo';

export interface GuidePoint {
  icon: GuideIcon;
  /** "1. No seams (or flat ones)". */
  title: string;
  body: string;
}

export interface PickCta {
  label: string;
  href: string;
  /**
   * True when HealthCheck may earn from the click (an affiliate link).
   * Paid links get rel="sponsored nofollow" and the "Paid link" label.
   */
  paid: boolean;
}

export interface Pick {
  /** 1 to 5, in the order shown. */
  rank: number;
  /** Text in the dark pill above the name, e.g. "#2". */
  badge: string;
  /** Short name for the jump links ("Orthofeet"). */
  shortName: string;
  name: string;
  /** The maker, for Product structured data. */
  brand: string;
  image: RoundupImage;
  score: string;
  grade: string;
  /** The grade spelled out for screen readers ("A plus"). */
  gradeSpoken: string;
  price?: { main: string; note?: string };
  summary: string;
  pros: string[];
  cons: string[];
  cta: PickCta;
  /** A line printed under the button, e.g. a maker's required wellness statement. */
  note?: string;
}

export interface Roundup {
  slug: string;
  /** Condition slug from src/data/reviews/catalog.ts. */
  useCase: string;
  /** The condition the page is about, as a MedicalCondition name in JSON-LD. */
  condition: string;
  /** Card title and breadcrumb label. */
  cardTitle: string;
  /** One line for the review card. */
  dek: string;
  /** Short word set large on the card thumbnail, at most 6 characters. */
  thumb: string;
  type: 'Footwear and apparel';
  format: 'Best of';
  /** <title>, without the site name. */
  seoTitle: string;
  meta: string;
  /** Small line above the H1. */
  eyebrow: string;
  h1: string;
  lede: string;
  /** YYYY-MM-DD. */
  published: string;
  updated: string;
  /** "Updated December 2026". */
  updatedLabel: string;
  checkedLabel: string;
  hero: RoundupImage;
  /** Share image (og:image), 1200 x 630, with text. Falls back to the hero photo. Rendered by brand/tools/render-roundup-og.cjs. */
  og?: { src: string; alt: string };
  intro: string[];
  /** Pill links under the byline. */
  toc?: { id: string; label: string }[];
  /** Label for the numbered jump links to each pick. */
  jumpLabel?: string;
  guide: {
    eyebrow: string;
    heading: string;
    lead: string;
    image: RoundupImage;
    caption: string;
    points: GuidePoint[];
  };
  picksIntro: { eyebrow: string; heading: string; lead: string };
  picks: Pick[];
  bottomLine: {
    badge: string;
    heading: string;
    scoreNote: string;
    body: string;
    points: string[];
    shippingNote: string;
  };
  faqHeading: string;
  faqs: { q: string; a: string }[];
  sources: RoundupSource[];
  /** Where the product facts came from and when they were checked. */
  productData: string;
}
