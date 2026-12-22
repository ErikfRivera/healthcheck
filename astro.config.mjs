// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { scans } from './src/data/scans/index.ts';
import { cities, floridaUpdated } from './src/data/locations/index.ts';
import { statsPages } from './src/data/statistics/index.ts';
import { useCases, hubPage } from './src/data/reviews/catalog.ts';
import { reviewers } from './src/data/reviewers.ts';
import { publishedArticles } from './src/data/articles/index.ts';
import { roundups, roundupPath } from './src/data/roundups/index.ts';
import { diabeticGiftGuide } from './src/data/guides/diabetic-gift-guide.ts';
import { trustPages } from './src/data/trust.ts';

/** Condition pages that list no published page are noindex. Draft reviews get no page at all. */
const draftPaths = new Set(useCases.filter((u) => u.items.every((i) => i.status === 'draft')).map((u) => `/reviews/${u.slug}/`));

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
// The homepage also moves when its own copy changes (hubPage.updated).
lastmod.set(`${site}/`, [hubPage.updated, newest, ...publishedArticles.map((a) => a.updated), ...roundups.map((r) => r.updated)].sort().at(-1));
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
// A published condition page moves with the newest review it lists; a reviewer's
// profile with their latest review.
for (const a of publishedArticles) lastmod.set(`${site}/reviews/${a.useCase}/${a.slug}/`, a.updated);
for (const r of roundups) lastmod.set(`${site}${roundupPath(r)}`, r.updated);
for (const u of useCases) {
  const dates = u.items
    .map((i) =>
      i.status === 'reviewed'
        ? scans.find((s) => s.slug === i.scan)?.updated
        : i.status === 'published'
          ? publishedArticles.find((a) => a.slug === i.article)?.updated
          : i.status === 'roundup'
            ? roundups.find((r) => r.slug === i.roundup)?.updated
            : undefined,
    )
    .filter(Boolean);
  if (dates.length) lastmod.set(`${site}/reviews/${u.slug}/`, dates.sort().at(-1));
}
for (const r of Object.values(reviewers)) {
  const latest = scans.filter((s) => s.reviewedBy?.reviewer === r.id).map((s) => s.reviewedBy?.date).filter(Boolean).sort().at(-1);
  if (latest) lastmod.set(`${site}${r.path}`, latest);
}

/**
 * The chat widget (Base.astro) must never ship on a page under /reviews/.
 * After the build, every file written there is read, and the build fails if
 * one mentions the widget's host.
 */
const noChatWidgetOnReviews = {
  name: 'no-chat-widget-on-reviews',
  hooks: {
    /** @param {{ dir: URL }} options */
    'astro:build:done': ({ dir }) => {
      const root = join(fileURLToPath(dir), 'reviews');
      /** @type {string[]} */
      const offenders = [];
      /** @param {string} folder */
      const walk = (folder) => {
        for (const entry of readdirSync(folder, { withFileTypes: true })) {
          const path = join(folder, entry.name);
          if (entry.isDirectory()) walk(path);
          else if (readFileSync(path, 'utf8').includes('leadconnectorhq')) offenders.push(path);
        }
      };
      walk(root);
      if (offenders.length) throw new Error(`Chat widget found on review pages:\n${offenders.join('\n')}`);
    },
  },
};

// Check the emitted HTML, including any schema written by other templates.
const checkStructuredData = {
  name: 'check-structured-data',
  hooks: {
    /** @param {{ dir: URL }} options */
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      /** @param {string} path */
      const graph = (path) => {
        const html = readFileSync(join(root, path, 'index.html'), 'utf8');
        const nodes = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
          .flatMap(([, raw]) => {
            const data = JSON.parse(raw);
            return data['@graph'] ?? data;
          });
        if (!nodes.length || nodes.some(n => n['@type'] === 'Organization' && n.masthead))
          throw new Error(`Missing graph or invalid publisher at ${path}`);
        return nodes;
      };
      for (const scan of scans) {
        const path = `scans/${scan.slug}`;
        const nodes = graph(path);
        const page = nodes.find(n => n['@type'] === 'MedicalWebPage');
        const test = nodes.find(n => n['@id'] === page?.mainEntity?.['@id']);
        // No verified exact identity for these specific tests. Review additions individually.
        if (!test || test.sameAs || test.mainEntityOfPage?.['@id'] !== page['@id'] ||
            page.specialty === 'https://schema.org/Radiography' || test.procedureType === 'PhysicalExam' ||
            (scan.reviewedBy && !page.reviewedBy?.['@id']))
          throw new Error(`Invalid scan identity or review metadata at ${path}`);
      }
      for (const article of publishedArticles) {
        const path = `reviews/${article.useCase}/${article.slug}`;
        const nodes = graph(path);
        const page = nodes.find(n => n['@type'] === 'MedicalWebPage');
        const item = nodes.find(n => n['@type'] === 'Article');
        if (!item || !page || item.mainEntityOfPage?.['@id'] !== page['@id'] ||
            page.mainEntity?.['@id'] !== item['@id'])
          throw new Error(`Broken article relationship at ${path}`);
      }
      const latest = graph('').find(n => n['@id'] === site + '/#latest');
      const urls = [...hubPage.latest.side, ...hubPage.latest.more].filter(c => c.href).map(c => site + c.href);
      if (latest?.numberOfItems !== urls.length ||
          JSON.stringify(latest.itemListElement.map(i => i.url)) !== JSON.stringify(urls))
        throw new Error('Homepage list does not match the published cards');
    },
  },
};

export default defineConfig({
  site,
  // Restored legacy pages are linked both as /faq and /faq/; both must resolve.
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // The homepage design previews (/home-v1/ … /home-v4/, /home-pitch/) are noindex, as are condition pages with nothing published.
      filter: (page) => !/\/home-(v\d|pitch)\/$/.test(page) && !draftPaths.has(new URL(page).pathname),
      serialize(item) {
        const date = lastmod.get(item.url);
        return date ? { ...item, lastmod: date } : item;
      },
    }),
    noChatWidgetOnReviews,
    checkStructuredData,
  ],
});
