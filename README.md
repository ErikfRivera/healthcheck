# HealthCheck.org

Landing page for HealthCheck.org — a marketplace connecting people with imaging
centers for proactive scans (full-body MRI, coronary calcium CT, DEXA, and
more) at upfront, comparable prices.

Built with [Astro](https://astro.build). Static output, no UI framework, one
small inline script.

## Getting started

```sh
npm install
npm run dev      # http://localhost:4321
```

| Command | Action |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Static build to `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm run check` | Astro + TypeScript diagnostics |

## Project layout

```
src/
  data/site.ts          All site copy and configuration — edit content here
  data/scans/<slug>.ts  One file per scan: the full, sourced page content
  data/scans/types.ts   The scan content model, with the writing rules
  layouts/Base.astro    Document shell, fonts, metadata, social/OG tags
  components/           One component per page section
  pages/                index, /scans/ hub, per-scan pages, SEO/agent endpoints
  scripts/finder.ts     Hero search → scan-grid filter
  styles/tokens.css     Design tokens — the source of truth for the look
  styles/global.css     Base elements and shared classes
  utils/markdown.ts     Renders site data to Markdown for the agent routes
  utils/cite.ts         Inline `[src:id]` citations → numbered footnotes
public/                 Static assets
BRAND.md                Brand and design guide — read before changing styles
```

**All copy lives in `src/data/`.** Site-wide copy is in `site.ts`; each scan's
page content is in `scans/<slug>.ts`. Text should not be edited inside component
markup. This extends to the Markdown mirrors: `src/utils/markdown.ts` renders
the same constants the components do, so the HTML and Markdown versions of a
page cannot drift apart.

## Scan pages

Each scan page is built from one data object (`src/data/scans/types.ts`) so the
HTML, the Markdown twin, the JSON-LD and the row on `/scans/` always agree. The
pages are written to be quoted by search engines and AI answer engines:

- **Answer first.** The page opens with a two-sentence definition, a key
  takeaways box and an at-a-glance table. Every section leads with its answer.
- **Question-shaped H2s** that name the scan ("Who should get a DEXA scan?"),
  templated in `scanPage.headings` from each scan's `noun`.
- **Every figure is cited.** Prose references a source with `[src:id]`, which
  renders as a numbered superscript linked to the Sources list. The build fails
  on an unknown id or an uncited source (`src/utils/cite.ts`).
- **Quotes are verbatim** from guideline bodies and named experts, with the
  source linked. Never paraphrase inside a quote.
- **Guideline table** per scan: body, year, position and grade, so "who is this
  for" is answered from USPSTF, ACC/AHA, ACR and others rather than asserted.
- **Results table** explaining how findings are scored (Agatston bands,
  Lung-RADS, T-scores, TI-RADS, CAD-RADS).
- **`updated`** is the date of the last substantive content review. It drives
  the visible date, `dateModified`, `article:modified_time` and the sitemap
  `lastmod`. Change it when the content changes, not on every deploy.

JSON-LD per scan page (`src/components/ScanStructuredData.astro`):
MedicalWebPage with citations, the test itself (ImagingTest, BloodTest or
MedicalProcedure with `usedToDiagnose`), BreadcrumbList and FAQPage, sharing
`@id`s with the homepage Organization and WebSite.

## Florida MRI pages

`/fl/mri/` is a statewide hub and `/fl/mri/<city>/` holds one page per city
(Miami, Orlando, Tampa, Jacksonville, Fort Lauderdale, St. Petersburg, West
Palm Beach, Boca Raton, Fort Myers, Tallahassee, Sarasota, Naples), chosen
from Ahrefs local search volume ("mri miami", "mri fort myers", "open mri
orlando" and so on). Statewide content is in `src/data/locations/florida.ts`,
each city in `src/data/locations/cities/<slug>.ts`, the shape and rules in
`src/data/locations/types.ts`, and the shared page copy in `site.ts`
(`mriCityPage`, `mriFloridaHub`).

- **Each city earns its page with its own data:** published self-pay prices,
  named imaging centers with their stated equipment, hospitals and full-body
  MRI clinics, all as server-rendered tables. Google treats city pages that
  differ only in the place name as scaled content abuse; do not add a city
  without that research.
- **Referral rules and price rights are written once** in `florida.ts`. City
  pages carry two short templated passages from it, citing the statewide
  sources (all `fl-` ids).
- **No affiliation.** HealthCheck has no partners in these cities. Listed
  centers come from their own pages and are not ranked.
- **Prices move.** MDsave and provider prices change often; re-check every
  city's figures before bumping its `updated` date. New Choice Health is used
  only for city medians and hospital-specific ranges, never its body-part
  ranges, which repeat across cities.

## Crawlers and agents

Each scan in `site.ts` has a stable `slug` and gets its own page at
`/scans/<slug>/`, generated by `src/pages/scans/[slug].astro`.

Routes for search engines and AI agents, all generated at build time:

| Route | Source |
| --- | --- |
| `/sitemap-index.xml` | `@astrojs/sitemap` — every HTML page, with `lastmod` on the home, `/scans/` and scan pages |
| `/robots.txt` | `src/pages/robots.txt.ts` — allows AI search and training crawlers by name, points at the sitemap |
| `/llms.txt` | `src/pages/llms.txt.ts` — index of the Markdown mirrors |
| `/index.md`, `/index.html.md` | Markdown mirror of the homepage |
| `/scans/`, `/scans/index.md` | Comparison table of all scans, and its Markdown twin |
| `/scans/<slug>.md` | Markdown mirror of each scan page |

Each HTML page links its Markdown twin via
`<link rel="alternate" type="text/markdown">`. The homepage emits JSON-LD
(Organization, WebSite, FAQPage) from `src/components/StructuredData.astro`;
Offer/price markup is deliberately deferred until real prices land (see below).

**Design changes start in `BRAND.md`.** It documents the color roles, type
scale, spacing rhythm, and the rules that keep the system coherent — including
which values are accessibility floors rather than taste.

## The scan finder

The hero's scan + ZIP search filters the scan grid client-side and scrolls to
it. There is no provider network behind it yet, so it says so plainly rather
than implying local results exist.

State lives in the query string (`?scan=07&zip=94110#scans`), which makes a
filtered view shareable and means the no-JavaScript fallback works: the form is
a plain GET, and the page reads those parameters back on load and applies the
same filter.

## Before launch

Every number on the site is a placeholder, marked `PLACEHOLDER` in
`src/data/site.ts`:

- [ ] Twelve scan prices and twelve national-average comparisons — each average
      must be sourced and datable
- [ ] Four headline statistics, including the basis for "50% average savings"
- [ ] The testimonial — replace with a real, consented member story
- [ ] A real photograph for the "Why proactive" section (set `why.photo`)
- [ ] Wire the "Book a scan" CTA to an actual booking flow
- [ ] Legal review of the medical disclaimer in the footer
- [ ] Add Offer/price structured data once real prices land (see the
      `TODO(launch)` in `src/components/StructuredData.astro`)
- [x] Named medical reviewer on the scan pages: Angel Rivera, MD
      (`src/data/reviewers.ts`, bio at `/reviewers/angel-rivera/`, `reviewedBy`
      in the JSON-LD), reviewed 2026-11-27 (`reviewedBy.date`, which also
      emits `lastReviewed`; update it on each re-review). Still to do: add his license
      number or NPI, board status and training, each with a link that verifies
      it; add a real headshot. His public profile lists psychiatry as his
      specialty, so a radiologist or the relevant specialist (cardiology for
      the heart scans) would strengthen review of the imaging pages
- [ ] Submit `sitemap-index.xml` in Google Search Console after deploy
- [ ] Verify the site in Bing Webmaster Tools, submit the sitemap and turn on
      IndexNow; Copilot and ChatGPT search retrieve through Bing
- [ ] Spot-check the Florida MRI pages before launch: the city population
      figures (several came from search snippets because census.gov blocked
      fetching), every provider's equipment and published price, and the
      statewide referral passage, which rests on the ACR practice standard
      and insurer rules rather than a Florida statute (none was found)
- [ ] Re-check every scan page's statistics and guideline positions annually
      and bump each scan's `updated` date when its content changes

The footer disclaimer is load-bearing: HealthCheck is a marketplace, not a
medical provider.

## Design source

This implementation follows a Claude Design prototype built on the Modernist
design system, retuned to the brand crimson `#c8102e`. `BRAND.md` is the
authority going forward.
