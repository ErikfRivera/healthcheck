// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { scans } from './src/data/scans/index.ts';
import { cities, floridaUpdated } from './src/data/locations/index.ts';
import { statsPages } from './src/data/statistics/index.ts';
import { useCases } from './src/data/reviews/catalog.ts';
import { diabeticGiftGuide } from './src/data/guides/diabetic-gift-guide.ts';
import { trustPages } from './src/data/trust.ts';

/** Pages under /reviews/ that are noindex: every draft, and each condition page that still lists one. */
const draftPaths = new Set(
  useCases.flatMap((u) => {
    const drafts = u.items.filter((i) => i.status === 'draft');
    return drafts.length ? [`/reviews/${u.slug}/`, ...drafts.map((d) => d.path)] : [];
  }),
);

const site = 'https://www.healthcheck.org';

/**
 * Honest lastmod dates: each scan page carries the date of its last content
 * review, and the two pages that list the scans (home and /scans/) move with
 * the newest of them. The same goes for the Florida MRI city pages and their
 * /fl/mri/ hub. Archived legacy pages get no lastmod on purpose — they
 * are kept as they were.
 */
const newest = scans.map((s) => s.updated).sort().at(-1);
/** @type {Map<string, string | undefined>} */
const lastmod = new Map();
lastmod.set(`${site}/`, newest);
lastmod.set(`${site}/scans/`, newest);
for (const s of scans) lastmod.set(`${site}/scans/${s.slug}/`, s.updated);
// The Florida MRI hub moves with the newest of its own content and its cities.
lastmod.set(`${site}/fl/mri/`, floridaUpdated);
for (const c of cities) lastmod.set(`${site}/fl/mri/${c.slug}/`, c.updated);
// Statistics pages move only when their data is reviewed.
for (const p of statsPages) lastmod.set(`${site}/${p.slug}/`, p.updated);
lastmod.set(`${site}/${diabeticGiftGuide.slug}/`, diabeticGiftGuide.updated);
// Trust pages (about, policies, methods) move when their text changes.
for (const p of trustPages) lastmod.set(`${site}/${p.slug}/`, p.updated);

export default defineConfig({
  site,
  // Restored legacy pages are linked both as /faq and /faq/; both must resolve.
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // The homepage design previews (/home-v1/ … /home-v4/, /home-pitch/) are noindex, as are draft reviews.
      filter: (page) => !/\/home-(v\d|pitch)\/$/.test(page) && !draftPaths.has(new URL(page).pathname),
      serialize(item) {
        const date = lastmod.get(item.url);
        return date ? { ...item, lastmod: date } : item;
      },
    }),
  ],
});
