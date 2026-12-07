/**
 * Every published roundup. Each one is mounted by its own page file under
 * src/pages/reviews/<use case>/ and listed under its condition in
 * src/data/reviews/catalog.ts.
 */
import { bestDiabeticSocks } from './best-diabetic-socks';
import { bestSocksForNeuropathy } from './best-socks-for-neuropathy';
import type { Roundup } from './types';

export const roundups: Roundup[] = [bestDiabeticSocks, bestSocksForNeuropathy];

/**
 * Pages live at a versioned path, /reviews/<use case>/<slug>/v1/, so a later
 * redesign can sit beside the current one. The bare path redirects to it
 * (vercel.json).
 */
export const roundupVersion = 'v1';
export const roundupPath = (r: Roundup) => `/reviews/${r.useCase}/${r.slug}/${roundupVersion}/`;

export function roundupBySlug(slug: string): Roundup {
  const r = roundups.find((x) => x.slug === slug);
  if (!r) throw new Error(`No roundup "${slug}" (src/data/roundups/index.ts)`);
  return r;
}

/* Shape checks, run when the module loads so a broken entry fails the build. */
const slugs = roundups.map((r) => r.slug);
const dupes = slugs.filter((s, i) => slugs.indexOf(s) !== i);
if (dupes.length) throw new Error(`Roundup slugs repeat: ${dupes.join(', ')}`);
for (const r of roundups) {
  r.picks.forEach((p, i) => {
    if (p.rank !== i + 1) throw new Error(`Roundup "${r.slug}": pick "${p.name}" is listed at position ${i + 1} but ranked ${p.rank}`);
  });
  if (r.seoTitle.length > 60) throw new Error(`Roundup "${r.slug}": seoTitle is over 60 characters`);
  if (r.meta.length > 160) throw new Error(`Roundup "${r.slug}": meta is over 160 characters`);
  if (r.thumb.length > 6) throw new Error(`Roundup "${r.slug}": thumb is over 6 characters`);
}

export type { Roundup };
