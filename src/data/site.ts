/**
 * All site copy and configuration in one place.
 *
 * Every price and every statistic below is a PLACEHOLDER carried over from
 * the design. Swap them for real network numbers before launch — see the
 * `PLACEHOLDER` markers.
 */

export const site = {
  name: 'HealthCheck.org',
  /** The single call to action, used in the nav and the closing band. Says
   *  "compare", not "book": a booking flow does not exist yet, and the CTA
   *  must not promise one (content-effort audit, 2026-12-01). */
  ctaLabel: 'Compare scans',
  /** Where the CTA points. Root-relative so it also works from subpages. */
  ctaHref: '/scans/',
  /** Show per-scan pricing. Off until the PLACEHOLDER prices and averages
   *  below are replaced with real, sourced network numbers (BRAND.md §6). */
  showPricing: false,
  /** Show the four headline statistics. Off until they are real (see `stats`). */
  showStats: false,
} as const;

/** Root-relative anchors so the nav works from subpages too. */
export const nav = [
  { label: 'Scans', href: '/#scans' },
  { label: 'How it works', href: '/#how' },
  { label: 'Why proactive', href: '/#why' },
] as const;

export const hero = {
  /** Rendered as two stacked lines. */
  headline: ['Find it early.', 'Or rule it out.'],
  body: 'HealthCheck compares twelve preventive scans, from full-body MRI and heart CT to DEXA, by what each one finds, what it misses, which guideline bodies recommend it and for whom, and what it costs at published self-pay prices. Knowing is calmer than wondering.',
  searchCta: 'Find a scan',
  reassurance: 'Every price, statistic and quote is cited to its source. No sponsored rankings.',
} as const;

/** PLACEHOLDER — all four figures need real numbers. */
export const stats = [
  { value: '0', label: 'Referrals needed' },
  { value: '50%', label: 'Avg. savings vs. hospital list price' },
  { value: '500+', label: 'Partner imaging centers' },
  { value: '72hr', label: 'Radiologist-read results' },
] as const;

/**
 * The twelve scans. Each one's full content — the answer-first summary,
 * guideline table, sourced statistics, verbatim quotes, FAQ and sources —
 * lives in its own file under src/data/scans/ because a single entry runs to
 * several hundred lines. The shape is documented in src/data/scans/types.ts.
 * Keep the total divisible by 4 (see BRAND.md §7).
 */
export type { Scan } from './scans/types';
export { scans } from './scans';

/**
 * Shared copy for the scan pages. Section headings are question-shaped and
 * templated on each scan's `noun` ("a DEXA scan") so every H2 names the
 * entity and matches how people actually ask.
 */
export const scanPage = {
  kicker: 'Preventive scan',
  breadcrumb: { home: 'Home', scans: 'Scans' },
  alsoCalled: 'Also called',
  updatedLabel: 'Updated',
  reviewLabel: 'Sources reviewed',
  takeawaysLabel: 'Key takeaways',
  factsLabel: 'At a glance',
  factLabels: {
    cost: 'Published self-pay price',
    duration: 'Time in the scanner',
    radiation: 'Radiation',
    contrast: 'Contrast',
    prep: 'Preparation',
    results: 'Results',
    bestFor: 'Guideline-backed for',
  },
  headings: {
    detects: (noun: string) => `What does ${noun} detect?`,
    limits: (noun: string) => `What does ${noun} not detect?`,
    whoFor: (noun: string) => `Who should get ${noun}?`,
    notFor: (noun: string) => `Who should not get ${noun}?`,
    radiation: (noun: string) => `How much radiation does ${noun} involve?`,
    procedure: (noun: string) => `What happens during ${noun}?`,
    prep: (noun: string) => `How do you prepare for ${noun}?`,
    accuracy: (noun: string) => `How accurate is ${noun}?`,
    results: (noun: string) => `How are the results of ${noun} reported?`,
    stats: (noun: string) => `Key statistics on ${noun.replace(/^(a|an) /, '')} screening`,
    quotes: 'What the guidelines and experts say',
    cost: (noun: string) => `How much does ${noun} cost?`,
    faq: (noun: string) => `Common questions about ${noun}`,
    related: 'Related scans',
    sources: 'Sources',
  },
  guidelineColumns: ['Body', 'Year', 'Position', 'Grade'],
  /**
   * How the page was researched, shown above the source list. Built from the
   * scan's own data so the counts can't go stale. Keep it to what is true of
   * every page: no claims of testing or review that did not happen.
   */
  method: (m: { sources: number; publishers: number; guidelines: number; bodies: string[]; updated: string }) =>
    `This page draws on ${m.sources} sources from ${m.publishers} publishers, including ${m.guidelines} guideline positions from ${m.bodies.join(', ')}. Every figure is cited to its source, quotes are verbatim, and prices are as published by the cited providers, marketplaces and reports. Content last reviewed ${m.updated}.`,
  /** Line under the cost paragraph, pointing at the network price above it. */
  costNote:
    'HealthCheck prices are "from" prices for the scan and the radiologist read at partner imaging centers, and vary by center and location.',
  ctaLabel: 'Compare prices near you',
  /** Lead-in for the sourced price line shown under the answer while
   *  `site.showPricing` is off. */
  publishedPriceLabel: 'Published self-pay prices:',
  /** Shown when `site.showPricing` is on; the figures are placeholders. */
  avgLabel: 'Est. national average',
} as const;

/** The /scans/ comparison page. */
export const scansIndex = {
  path: '/scans/',
  title: 'Preventive scans compared',
  metaDescription:
    'Compare the 12 preventive scans and screening tests on HealthCheck.org: what each one detects, radiation dose, time, published self-pay price, and which guidelines recommend it.',
  kicker: 'The scans',
  headline: 'Which preventive scan is right for you?',
  answer:
    'The preventive scan with the strongest evidence depends on your age, sex and risk factors, not on which scan sees the most. Guideline bodies recommend low-dose lung CT for heavy current and former smokers aged 50 to 80, bone density testing for women 65 and older, an abdominal aortic ultrasound for men 65 to 75 who have ever smoked, and a coronary calcium scan when a statin decision is uncertain. Whole-body MRI and multi-cancer blood tests are not recommended by any major guideline body for people without symptoms, although they are sold to them. The table compares all twelve, with the published self-pay price range each scan page cites.',
  columns: ['Scan', 'Looks for', 'Radiation', 'Time', 'Published self-pay price', 'Guideline-backed for'],
  updatedLabel: 'Updated',
} as const;

/**
 * Shared copy for the "MRI in <city>, Florida" pages at /fl/mri/<slug>/.
 * Headings are question-shaped and name the city, so each passage matches
 * how people ask ("How much does an MRI cost in Tampa?") and stands alone
 * when an answer engine quotes it. Each city's own content lives in
 * src/data/locations/<slug>.ts.
 */
export const mriCityPage = {
  kicker: 'MRI in Florida',
  breadcrumb: { home: 'Home', hub: 'MRI in Florida' },
  title: (city: string) => `MRI in ${city}, Florida`,
  /** <title>: the page's question in the words people search with. */
  docTitle: (city: string) => `MRI in ${city}, FL: prices, imaging centers and open MRI — ${site.name}`,
  alsoCovers: 'Also covers',
  updatedLabel: 'Updated',
  sourcesLabel: 'sources',
  takeawaysLabel: 'Key takeaways',
  headings: {
    cost: (city: string) => `How much does an MRI cost in ${city}?`,
    where: (city: string) => `Where can you get an MRI in ${city}?`,
    hospitals: (city: string) => `Which hospitals in ${city} offer MRI?`,
    open: (city: string) => `Where can you get an open or wide-bore MRI in ${city}?`,
    fullBody: (city: string) => `Can you get a full-body MRI in ${city}?`,
    referral: (city: string) => `Do you need a referral for an MRI in ${city}?`,
    payLess: (city: string) => `How can you pay less for an MRI in ${city}?`,
    quotes: 'What local experts say',
    faq: (city: string) => `Common questions about getting an MRI in ${city}`,
    otherCities: 'MRI in other Florida cities',
    scans: 'MRI scans explained',
    sources: 'Sources',
  },
  priceColumns: ['What the price covers', 'Published price', 'Source'],
  providerColumns: ['Imaging center', 'Type', 'Location', 'MRI equipment and services', 'Published self-pay price'],
  noPrice: 'Not published',
  /** Shown under the provider table. HealthCheck has no partners here yet. */
  providerNote:
    'Listed from each center’s own published pages, in no particular order. HealthCheck is not affiliated with these centers and does not rank them. Call ahead to confirm equipment, hours and the current self-pay price.',
  fullBodyLink: 'What a full-body MRI finds, and what the guidelines say',
  ctaLabel: 'Compare preventive MRI scans',
  ctaHref: '/scans/',
  /** Scan pages linked from every city page. */
  relatedScans: ['full-body-mri', 'brain-mri', 'cardiac-mri'],
} as const;

/** The /fl/mri/ hub. Its statewide content lives in src/data/locations/florida.ts. */
export const mriFloridaHub = {
  path: '/fl/mri/',
  title: 'MRI in Florida',
  docTitle: `MRI in Florida: prices by city, referrals and your price rights — ${site.name}`,
  kicker: 'MRI in Florida',
  cityColumns: ['City', 'County', 'Published MRI prices', 'Imaging centers listed'],
  cityTableCaption: 'Florida cities with an MRI guide',
  quotesHeading: 'What experts say about shopping for an MRI',
  /** Sitewide footer link to the hub. */
  footerLink: 'MRI in Florida',
} as const;

/** The homepage section linking to the Florida city MRI pages. */
export const homeMriCities = {
  kicker: 'MRI in Florida',
  headline: 'What an MRI costs in your Florida city',
  body: 'Published cash prices, named imaging centers, hospital price ranges and open MRI options for twelve Florida cities, every figure sourced.',
  hubLink: 'MRI prices, referrals and your price rights across Florida',
  alsoCovers: 'also covers',
} as const;

/**
 * Describes what the site does today. HealthCheck has no booking flow,
 * partner network or questionnaire yet; do not describe one until it exists.
 */
export const steps = [
  {
    title: '1 — Check who it is for',
    copy: 'Each scan page leads with what the scan finds and misses, then a table of what USPSTF, ACC/AHA, ACR and other guideline bodies recommend, by age, sex and risk.',
  },
  {
    title: '2 — See the published price',
    copy: 'Each page lists self-pay prices published by marketplaces, hospitals and providers, with the source and date. In Florida, city pages name local MRI centers and their cash prices.',
  },
  {
    title: '3 — Take it to your doctor',
    copy: 'Bring the guideline table and the questions to your physician. A scan is worth having when its result would change what you do next.',
  },
] as const;

export const why = {
  kicker: 'Why proactive',
  headline: "Most serious conditions are silent until they aren't.",
  body: 'The healthcare system is built to react to symptoms. Proactive imaging flips the order: look first, so that if something is growing, you find it while it’s small, treatable, and on your terms.',
  /**
   * Drop a real photo at `public/why.jpg` (or point this at any path under
   * public/) and set it here: an MRI suite or a patient consult, never stock
   * (BRAND.md). While null the section shows its text only.
   */
  photo: null as { src: string; alt: string } | null,
} as const;

/** Editorial standards. Each line must be true of every scan and city page. */
export const guarantees = [
  {
    title: 'Every figure is sourced.',
    copy: 'Prices, statistics and quotes link to the page they came from. The build fails on an uncited source.',
  },
  {
    title: 'Guidelines, not marketing.',
    copy: 'Who a scan is for comes from USPSTF, ACC/AHA, ACR and other guideline bodies, including when they say not to screen.',
  },
  {
    title: 'No paid placement.',
    copy: 'HealthCheck is not affiliated with the centers it lists and does not rank them.',
  },
] as const;

/**
 * A real, consented member story, or null. Null hides the section: BRAND.md §6
 * says not to ship a placeholder, and a made-up patient story on a medical
 * site reads as a fabricated review.
 */
export const testimonial: { quote: string; attribution: string } | null = null;

export const faqs = [
  {
    q: 'Can I book a scan through HealthCheck?',
    a: 'Not yet. HealthCheck does not take bookings or payments today. Each scan page lists who publishes a self-pay price for that scan, and the Florida MRI pages name local imaging centers to call directly.',
  },
  {
    q: 'Where do the prices come from?',
    a: 'From the providers, marketplaces and price-transparency reports cited on each page, with the date the price was published. Prices change, so confirm the current self-pay price with the center before you go.',
  },
  {
    q: 'Do I need a referral?',
    a: 'It depends on the scan, the center and your insurer. The Florida MRI pages cover the rules there; elsewhere, ask the center when you call for its self-pay price.',
  },
  {
    q: 'Who reviews the scan pages?',
    a: 'Each scan page names its medical reviewer and the date of the last content review, and lists every source it draws on.',
  },
] as const;

export const closing = {
  headline: 'Know what a scan can tell you before you pay for it.',
} as const;

export const footer = {
  disclaimer:
    'HealthCheck.org is not a medical provider and does not diagnose or treat conditions. It does not perform, sell or book scans; scans are performed by licensed imaging centers. Screening is not a substitute for care from your physician.',
  copyright: `© ${new Date().getFullYear()} HealthCheck.org`,
} as const;

/**
 * The archive of pages restored from the former Health Check nutrition
 * program site (Heart & Stroke Foundation of Canada, 1999–2014). They live at
 * their original URLs because other sites still link to them. Content is in
 * src/content/legacy/; see legacy/README.md.
 */
export const legacyNotice =
  "An archived page from the former Health Check nutrition program site. Kept because other sites still link here. Not part of HealthCheck.org's imaging services.";

export const archive = {
  kicker: 'Archive',
  /** Appended to each archived page's <title>. */
  titleSuffix: `Archive — ${site.name}`,
  /** Kicker label per section of the old site, e.g. "Archive · Press release". */
  sectionLabels: {
    page: 'Nutrition',
    story: 'Press release',
    content: 'Blog post',
    blog: 'Blog',
    faq: 'FAQ',
    recipe: 'Recipe',
    other: 'Program',
  },
  /** Section order and headings on the /archive index. */
  sectionHeadings: {
    page: 'Nutrition and program pages',
    story: 'Press releases',
    content: 'Blog posts',
    blog: 'Blog indexes',
    faq: 'FAQ',
    recipe: 'Recipes',
    other: 'Program listings',
  },
  index: {
    path: '/archive',
    title: 'Archive',
    headline: 'Archived pages',
    body: 'Pages from the former Health Check nutrition program site, restored at their original addresses because other sites still link to them. They are kept as they were and are not part of HealthCheck.org’s imaging services.',
  },
  /** Prefix for a press release's date line, e.g. "Released 06-18-2014". */
  releasedLabel: 'Released',
  /** Label for the footer link to the archive index. */
  footerLink: 'Archive',
} as const;

export type LegacySection = keyof typeof archive.sectionLabels;
