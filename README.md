# HealthCheck.org

HealthCheck.org is an independent health-purchase research publisher: sourced,
medically reviewed reviews of the health products and services people buy for
themselves. It sells no products of its own.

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
  data/reviews/         The reviews hub: catalog.ts (conditions, cards, homepage
                        copy), articles.ts (planning notes for draft reviews)
  data/articles/        Published evidence guides, one file per guide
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

## Reviews hub and published guides

The homepage (`src/pages/index.astro`) is the reviews hub: published pages
grouped by condition, built from `src/data/reviews/catalog.ts`. Each condition
has a page at `/reviews/<condition>/`, and each published evidence guide a page
at `/reviews/<condition>/<slug>/` with a Markdown twin at `<slug>.md`.

Evidence guides live in `src/data/articles/<slug>.ts` (shape and rules in
`src/data/articles/types.ts`, registry in `index.ts`), and are listed in the
catalog with `article('<slug>')`. They are written for search and AI answer
engines: a question-shaped H1, a two-sentence answer, key takeaways, an
at-a-glance table, question-shaped H2s that lead with their answer, quotes
from health authorities, who it suits and who should skip it, when to see a
doctor, cost, a visible FAQ mirrored in `FAQPage` JSON-LD, and numbered
sources. Every figure cites a source with `[src:id]`; the build fails on an
unknown id or a source nothing cites (`src/utils/articleCite.ts`).

Evidence guides summarize published research and guideline positions. They
are written and fact-checked by the editorial team, are not hands-on product
tests (no picks, scores or rankings) and credit no physician until one has
read the page.

Product roundups ("best of" pages) live in `src/data/roundups/` (shape in
`types.ts`, registry in `index.ts`) and are listed in the catalog with
`roundup('<slug>')`. Each one is mounted by its own small page file under
`src/pages/reviews/<condition>/`, with a `.md.ts` twin beside it, and rendered
by `src/components/roundup/Roundup.astro`: hero, buying guide, ranked picks,
bottom line, FAQ and sources, in the page-scoped `rl-` look of the approved
mockups. Citations work as on the guides (`src/utils/roundupCite.ts` fails the
build on an unknown or unused source). A pick's `cta.paid` sets
`rel="sponsored nofollow"` and the "Paid link" label. JSON-LD carries Article,
ItemList and FAQPage, and never AggregateRating. Links carry `data-track`
attributes (`cta_click` with `data-rank` and `data-position`, `quicklink_click`,
`toc_click`, `faq_open`, `internal_link_click`); a small script in the component
forwards them to `window.posthog.capture` and `gtag` when either is on the
page. Neither analytics snippet is installed yet. Images are in
`public/reviews/<slug>/`.

Draft entries in the catalog (`status: 'draft'`) are planning notes for future
scored reviews (`src/data/reviews/articles.ts`). They get no page and are not
shown on the homepage or condition pages.

## Trust pages, rubric and disclosure

`src/data/trust.ts` holds the mission, values, independence statement, the
scoring rubric and the copy for eleven trust pages: `/about/`, `/mission/`,
`/editorial-policy/`, `/how-we-test/`, `/how-we-make-money/`,
`/advertising-policy/`, `/corrections/`, `/ai-policy/`,
`/medical-review-board/`, `/team/` and `/contact/`. `src/pages/[page].astro`
renders them, `[page].md.ts` their Markdown twins. They are linked from the
footer, listed in `llms.txt` and the sitemap, and referenced from the
Organization JSON-LD (`src/utils/org.ts`: `publishingPrinciples`,
`correctionsPolicy`, `ownershipFundingInfo`, `masthead` and so on).

- **Policies are rules; history is computed.** Anything that says what has
  already happened (pages reviewed, products tested, corrections logged) comes
  from the data, so a trust page cannot claim more than the site holds. No
  product has been tested or scored yet, and `/how-we-test/` says so.
- **The rubric is versioned** (`rubric` in `trust.ts`): five weighted
  criteria, score thresholds, evidence grades A to D and per-category
  measurements. The build fails if the weights do not total 100. A change is a
  new version with a `changelog` entry.
- **One disclosure wording** (`disclosure` in `trust.ts`), rendered by
  `Disclosure.astro` under the byline of every review. Any page that gains
  paid links needs it above the first link, a "Paid link" label on each paid
  button, and `rel="sponsored nofollow"` on the link.
- **Corrections** go in `correctionsLog`; affiliate programs in
  `org.affiliatePrograms` before their links go live.

Not built yet from the relaunch plan: the Supabase data model and editorial
workflow, `/go/` affiliate redirects (already disallowed in `robots.txt`), the
automated pre-publish gate beyond the citation checks, the `/best/`,
`/compare/`, `/cost/`, `/deals/`, `/learn/` and provider-directory URL
structure, and the legal pages (privacy, terms, accessibility).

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

## Statistics pages

`/heart-attack-statistics/` is the first "<topic> statistics" page, built to
be the most carefully sourced page for its query. Its content is in
`src/data/statistics/heart-attack.ts`; the verified statistics database
behind it is `src/data/statistics/heart-attack-facts.ts`; the shape and
rules are in `src/data/statistics/types.ts`. `StatsArticle.astro` renders the
page, `StatsStructuredData.astro` its JSON-LD (Article, Dataset, FAQPage,
BreadcrumbList), and `src/utils/statsExport.ts` the Markdown twin
(`/heart-attack-statistics.md`) and the CSV download
(`/heart-attack-statistics.csv`, one row per statistic with its source URL,
verbatim quote, data year and confidence tier).

- **One fact per source passage.** A fact stores the collector's verbatim
  quote, locator, data year, method, confidence tier (A–D) and the date it
  was checked. Never add a fact from memory or from an aggregator; open the
  primary source and copy the passage.
- **Number-in-quote check.** `src/utils/statsCheck.ts` fails the build if any
  number in a sentence, chart, table, conflict, myth finding or FAQ is not in
  the quotes of the facts that sentence names (the source's publication year
  is allowed). It also fails on unknown or uncited sources and on unused
  facts. Derived figures ("34% higher" from an odds ratio of 1.34) fail on
  purpose: report the source's own number.
- **Disagreements are explained, not hidden** (`conflicts`), and widely
  repeated numbers are traced to their origin (`myths`).
- **Refresh.** `nextReview` is shown on the page. Re-check every AHA figure
  when the AHA publishes its January statistics update, and the CDC and CMS
  figures on their next release; add a `changelog` entry and change
  `updated` only when data change. Research notes and open items are in
  `audits/heart-attack-statistics-2026-12.md`.

## Crawlers and agents

Each scan in `site.ts` has a stable `slug` and gets its own page at
`/scans/<slug>/`, generated by `src/pages/scans/[slug].astro`.

Routes for search engines and AI agents, all generated at build time:

| Route | Source |
| --- | --- |
| `/sitemap-index.xml` | `@astrojs/sitemap` — every indexable HTML page, with `lastmod` from each page's own content date (`astro.config.mjs`); archived pages carry none |
| `/robots.txt` | `src/pages/robots.txt.ts` — allows AI search and training crawlers by name, points at the sitemap |
| `/llms.txt` | `src/pages/llms.txt.ts` — the Markdown mirrors grouped by section (scans, Florida MRI, data, about and policies, reviewers), with the archive under `Optional` |
| `/index.md`, `/index.html.md` | Markdown mirror of the homepage |
| `/scans/`, `/scans/index.md` | Comparison table of all scans, and its Markdown twin |
| `/scans/<slug>.md` | Markdown mirror of each scan page |
| `/heart-attack-statistics.md`, `.csv` | Markdown mirror and data download of the statistics page |

Every page's JSON-LD shares one Organization and one WebSite node
(`src/utils/org.ts`); pages with no schema of their own use `pageGraph` from
the same file. Titles on scan, Florida and statistics pages omit the site name
to stay under about 65 characters.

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

- [ ] Confirm the trust pages before launch (`src/data/trust.ts`): the four
      contact inboxes are unconfirmed, no mailing address is given, the
      affiliate program list is empty, and counsel should read the disclosure,
      the editorial and advertising policies and the independence statement
- [ ] Privacy policy, terms and accessibility statement do not exist yet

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
- [ ] `/heart-attack-statistics/` has no medical reviewer. Credit one (ideally
      a cardiologist) only after they have read it, and decide a license for
      the downloadable CSV before promoting it (the Dataset JSON-LD has none)
- [ ] Re-check every scan page's statistics and guideline positions annually
      and bump each scan's `updated` date when its content changes

The footer disclaimer is load-bearing: HealthCheck is a publisher, not a
medical provider, and does not give medical advice.

## Design source

This implementation follows a Claude Design prototype built on the Modernist
design system, retuned to the brand crimson `#c8102e`. `BRAND.md` is the
authority going forward.
