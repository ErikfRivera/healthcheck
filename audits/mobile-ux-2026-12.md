# Mobile UX, SEO, AEO and GEO checklist — December 2026

Scope: every page on the site except `/diabetic-gift-guide/`, which is kept
exactly as published. Its HTML, CSS and Markdown output are byte-for-byte
unchanged by this work; the mobile rules live in `src/styles/mobile.css` and
`Base.astro` inlines them on every page but that one.

How it was checked: every built page (105, excluding the gift guide and the
noindex home-page design previews) was loaded in Playwright at 360 px and
390 px wide (iPhone 13 profile). Overflow, touch targets, input font sizes,
text sizes, tables, images, headings, titles, descriptions, canonicals and
JSON-LD were measured automatically. Representative pages were screenshotted
and then run through Lighthouse 12 (mobile).

## Results

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| `/` | 100 | 100 | 100 | 100 |
| `/reviews/sleep/` | 100 | 100 | 100 | 100 |
| `/reviews/sleep/melatonin-supplements/` | 99 | 100 | 100 | 100 |
| `/scans/brain-mri/` | 99 | 100 | 100 | 100 |
| `/fl/mri/miami/` | 99 | 100 | 100 | 100 |
| `/heart-attack-statistics/` | 99 | 100 | 100 | 100 |
| `/editorial-policy/` | 100 | 100 | 100 | 100 |

No page scrolls sideways at 360 px. No form control is below 16 px, so iOS
does not zoom on focus. No body text is below 12 px.

## Mobile UX best practices

Status: ✅ meets it · 🔧 fixed in this pass · ⏳ open

### Layout and viewport
- ✅ `width=device-width, initial-scale=1`, and pinch-zoom is never disabled.
- ✅ No horizontal page scroll at 360 px. Nothing is wider than the viewport
  outside a deliberate scroll container.
- ✅ Single-column reading width, 18–20 px side gutters, body text 16–19 px
  with 1.5+ line height.
- 🔧 `text-size-adjust: 100%`, so landscape rotation does not inflate text.
- 🔧 Jump links and `#src-n` citations land with space above the target
  (`scroll-margin-top`).

### Touch targets
- 🔧 Every interactive element is at least 24 × 24 px (WCAG 2.2 SC 2.5.8);
  navigation, footers and tables of contents are about 44 px tall.
  - Footer links went from 19 px tall to rows of about 41 px.
  - The breadcrumb, table-of-contents and condition sub-nav links all got
    44 px hit areas. The breadcrumb's visual size is unchanged.
  - Citation numbers ("3", "[3]") get an invisible hit area of about
    26 × 40 px around the digit, with no layout shift.
  - The "Chart data" disclosures gained padding.
- ✅ The menu button is 44 × 44 px. Buttons are at least 44 px tall.
- 🔧 `touch-action: manipulation` removes the double-tap delay, and the tap
  highlight is tinted in the brand green.

### Tables
- 🔧 Tables with three or more columns become labelled cards under 640 px.
  - The first column becomes the card title, and every other cell shows its
    column name beside its value (`data-label`).
  - Before this, the wide tables were cut off mid-word with no hint that they
    scrolled. These include the scan guideline and results tables, the scans
    comparison, the Florida provider and price tables, the evidence-guide
    tables, the statistics tables and the trust-page tables.
- ✅ Real `<table>` markup is kept: `<caption>`, `th scope="col"` and
  `th scope="row"`. Screen readers and crawlers still get a table, and only
  the visual layout changes.
- ✅ Two-column tables stay as tables; they fit at 360 px.

### Forms and buttons
- 🔧 The homepage search stacks on phones: a full-width 52 px select above a
  full-width 52 px button. Before, the button wrapped inside a pill-shaped
  border and left a lopsided box.
- ✅ Inputs and selects use 16 px text, so iOS does not zoom.
- ✅ Controls have visible labels or `aria-label`, and visible focus rings
  (`:focus-visible`).
- ✅ Forms are plain GET forms that work without JavaScript.

### Navigation
- ✅ A hamburger menu on small screens, built from `<details>`/`<summary>`,
  so it needs no JavaScript.
- 🔧 The condition sub-nav scrolls sideways with a fade on the right edge,
  which shows that more conditions follow.
- ✅ A skip link, a breadcrumb on every inner page, and an on-page table of
  contents on long pages.

### Media and performance
- ✅ Static HTML with about 0 KB of blocking JavaScript; Lighthouse
  performance is 99–100.
- ✅ The logo and icons are SVG with width and height set, so there is no
  layout shift.
- ⏳ The Google Fonts stylesheet is render-blocking. It is shared with the
  gift guide's `<head>`, so it was left alone. Self-hosting the two fonts with
  `font-display: swap` and a preload would remove it.
- ⏳ Images on the archived legacy pages (`/page/…`, `/story/…`) have no width
  and height. These pages are kept as they were crawled.

### Accessibility that matters most on phones
- ✅ One `<h1>` per page, and heading levels are not skipped on current pages.
  Legacy archive pages skip one level, as crawled.
- ✅ Colour contrast passes (Lighthouse 100). Link text names its destination.
- ✅ `lang="en"`, landmark elements and `aria-current` on the active nav item.

## SEO

- ✅ Unique `<title>` on every page. Titles run long are trimmed to about 60
  characters by dropping the site name (`Base.astro`).
- ✅ Meta descriptions are 140–160 characters, clamped to whole sentences.
- ✅ Every page has a canonical URL, and `robots` allows full snippets and
  large image previews.
- ✅ `sitemap-index.xml` carries honest `lastmod` dates from each page's
  content date. The ten evidence guides are included.
- ✅ Open Graph and Twitter cards with a 1200 × 630 share image and alt text.
- 🔧 Condition pages are now titled with their question ("Which sleep
  products are worth buying?") instead of "Sleep product reviews", matching
  how people search.

## AEO (answer engines: Google AI Overviews, featured snippets)

- ✅ Question-shaped H1 and H2s, each section answering first, and a
  two-sentence answer at the top of every guide and scan page.
- ✅ Key takeaways, at-a-glance tables and visible FAQs, with `FAQPage`
  JSON-LD mirroring the visible questions.
- ✅ `speakable` markup on the guides (title, answer, takeaways).
- ✅ Every statistic is cited inline to a numbered source, and quotes are
  verbatim.

## GEO (generative engines: ChatGPT, Perplexity, Claude, Gemini)

- ✅ `robots.txt` allows AI search and training crawlers by name.
- ✅ `llms.txt` lists every Markdown mirror by section. The ten guides are
  listed under "Supplements, at-home tests and health products".
- 🔧 Markdown twins now exist for the condition pages (`/reviews/<condition>.md`).
  Every guide, scan, city, statistics, trust and reviewer page already had
  one. Each HTML page links its twin with `<link rel="alternate"
  type="text/markdown">`.
- ✅ Entity consistency: one `Organization` and one `WebSite` node, shared by
  `@id` across every page's JSON-LD.

## Structured data

| Page type | JSON-LD |
| --- | --- |
| Homepage | Organization, WebSite, CollectionPage, ItemList of conditions, 🔧 ItemList of the latest guides |
| Condition page | CollectionPage with ItemList, BreadcrumbList |
| Evidence guide | MedicalWebPage (datePublished, dateModified, citation, speakable), BreadcrumbList, FAQPage, 🔧 Organization and WebSite nodes |
| Scan page | MedicalWebPage with reviewedBy, the test (ImagingTest, BloodTest or MedicalProcedure), BreadcrumbList, FAQPage |
| Statistics page | WebPage, Article, Dataset, FAQPage, BreadcrumbList |
| Florida city page | City, MedicalWebPage, ItemList of imaging centers, BreadcrumbList, FAQPage |

All JSON-LD blocks on all pages parse as valid JSON.

## Open items

- ⏳ Self-host the fonts (see Media and performance).
- ⏳ Add a physician reviewer to the evidence guides when one has read them.
  `reviewedBy` and `lastReviewed` then go into their JSON-LD.
- ⏳ Re-run this audit after any new page template:
  `node audit.js 360` against `astro preview` (script kept out of the repo),
  or Lighthouse mobile.
