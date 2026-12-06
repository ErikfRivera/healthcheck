/**
 * All site copy and configuration in one place.
 *
 * Every price and every statistic below is a PLACEHOLDER carried over from
 * the design. Swap them for real network numbers before launch — see the
 * `PLACEHOLDER` markers.
 */

export const site = {
  name: 'HealthCheck.org',
  /** The single call to action, used in the nav and the closing band. */
  ctaLabel: 'Browse reviews',
  /** Where the CTA points. Root-relative so it also works from subpages. */
  ctaHref: '/#explore',
  /** Show per-scan pricing. Off until the PLACEHOLDER prices and averages
   *  below are replaced with real, sourced network numbers (BRAND.md §6). */
  showPricing: false,
  /** Show the four headline statistics. Off until they are real (see `stats`). */
  showStats: false,
  /** What the default share image (public/og.png) shows, for og:image:alt. */
  shareImageAlt:
    'HealthCheck. Independent research for every health purchase. Diabetes, heart health, cancer screening, foot neuropathy, back pain and joint pain.',
} as const;

/** Root-relative anchors so the nav works from subpages too. */
export const nav = [
  { label: 'Reviews', href: '/#explore' },
  { label: 'Scans', href: '/scans/' },
  { label: 'Guides', href: '/#guides' },
  { label: 'How we test', href: '/how-we-test/' },
  { label: 'About', href: '/about/' },
] as const;

/** Labels the header needs beyond its links. */
export const navCopy = {
  /** Accessible name of the main navigation. */
  label: 'Main',
  /** Accessible name of the small-screen menu button. */
  menu: 'Menu',
  /** The header button on the reviews hub and the pages under /reviews/. */
  reviewsCta: { label: 'Browse reviews', href: '/#explore' },
} as const;

export const hero = {
  /** Rendered as two stacked lines. */
  headline: ['Find it early.', 'Or rule it out.'],
  body: 'HealthCheck connects you with trusted imaging centers near you for full-body MRI, heart CT, DEXA and other preventive scans. No referral needed, and a board-certified radiologist walks you through your results within days. Knowing is calmer than wondering.',
  searchCta: 'Compare prices near you',
  reassurance: 'Upfront prices. No membership fees. No surprise bills.',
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
/** The jump-link list near the top of long pages (PageToc.astro). */
export const pageToc = { label: 'On this page' };

export const scanPage = {
  /** The <title>: short enough (under 60 characters for every scan) to show whole in results. */
  docTitle: (title: string) => `${title}: what it detects, accuracy and cost`,
  kicker: 'Preventive scan',
  breadcrumb: { home: 'Home', scans: 'Scans' },
  alsoCalled: 'Also called',
  updatedLabel: 'Updated',
  reviewLabel: 'Sources reviewed',
  takeawaysLabel: 'Key takeaways',
  factsLabel: 'At a glance',
  factLabels: {
    cost: 'Published self-pay price',
    duration: 'Time it takes',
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
    /** Tests with no ionizing radiation get a yes-or-no question. */
    radiation: (noun: string, ionizing = true) =>
      ionizing ? `How much radiation does ${noun} involve?` : `Does ${noun} use radiation?`,
    procedure: (noun: string) => `What happens during ${noun}?`,
    prep: (noun: string) => `How do you prepare for ${noun}?`,
    accuracy: (noun: string) => `How accurate is ${noun}?`,
    results: (noun: string) => `How are the results of ${noun} reported?`,
    /** No "screening" suffix: several of these tests are not screening tests and their pages say so. */
    stats: (noun: string) => `Key statistics: ${noun.replace(/^(a|an) /, '')}`,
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
    'Prices are published self-pay prices from the cited providers and marketplaces, and vary by center and location.',
  ctaLabel: 'Compare all twelve scans',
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
    'Twelve preventive scans and health screening tests compared: what each looks for, its radiation dose, how long it takes, and who guidelines recommend it for.',
  kicker: 'The scans',
  headline: 'Which preventive scans and screening tests are worth getting?',
  answer:
    'The preventive scan with the strongest evidence depends on your age, sex and risk factors, not on which scan sees the most. Guideline bodies recommend low-dose lung CT for heavy current and former smokers aged 50 to 80, bone density testing for women 65 and older, an abdominal aortic ultrasound for men 65 to 75 who have ever smoked, and a coronary calcium scan when a statin decision is uncertain. Whole-body MRI and multi-cancer blood tests are not recommended by any major guideline body for people without symptoms, although they are sold to them. The table compares all twelve.',
  /** Heading over the comparison table, so the table is its own quotable section. */
  tableHeading: 'How do the twelve preventive scans compare?',
  columns: ['Scan', 'Looks for', 'Radiation', 'Time', 'Guideline-backed for'],
  updatedLabel: 'Updated',
} as const;

/**
 * Shared copy for "<topic> statistics" pages (src/data/statistics/). Headings
 * name the topic so each section stands alone when quoted.
 */
export const statsCopy = {
  kicker: 'Statistics',
  breadcrumb: { home: 'Home', stats: 'Statistics' },
  updatedLabel: 'Data updated',
  nextLabel: 'Next review',
  statsLabel: 'verified statistics',
  sourcesLabel: 'primary sources',
  reviewNote:
    'Researched and compiled by HealthCheck’s editors from primary sources. This page has not yet been medically reviewed.',
  keyHeading: (keyword: string) => `Key ${keyword}`,
  tocLabel: 'On this page',
  dataYear: 'Data year',
  tierLabel: 'Tier',
  linkLabel: 'Link to this statistic',
  conflictsHeading: (keyword: string) => `Why do ${keyword} disagree?`,
  mythsHeading: (keyword: string) => `Myths and unsourced ${keyword}`,
  mythsLead:
    'These numbers are repeated widely. We traced each one to its origin and report what the primary source actually says.',
  verdictLabel: 'Verdict',
  repeatedByLabel: 'Repeated by',
  methodHeading: 'How we sourced and verified these statistics',
  methodCounts: (m: { facts: number; stats: number; sources: number; publishers: number; tiers: Record<string, number> }) =>
    `The ${m.stats} statistics on this page rest on ${m.facts} verified source passages from ${m.sources} primary sources and ${m.publishers} publishers. By confidence tier: ${Object.entries(m.tiers)
      .sort()
      .map(([t, c]) => `${c} tier ${t}`)
      .join(', ')}.`,
  tiers: {
    A: 'Official statistics or peer-reviewed research with full methods: CDC and NCHS, peer-reviewed journals, the AHA statistical update.',
    B: 'Reputable research with disclosed methods: professional-society surveys, registries, large health-system studies.',
    C: 'Commercial or trade research, or partial methods. The sponsor is named in the sentence.',
    D: 'Secondary reports. Used only as "as reported by", never as a key statistic.',
  },
  citeHeading: 'Cite this page or download the data',
  citeLead:
    'Writers and researchers are welcome to quote these statistics. Please cite the original source named in each sentence, and link to this page if our explanation or chart helped.',
  attributionLabel: 'Attribution',
  citeLine: (p: { title: string; updated: string; url: string }) =>
    `Source: HealthCheck.org, “${p.title},” updated ${p.updated}, ${p.url}`,
  citeApa: (p: { title: string; updated: string; url: string }) => {
    const d = new Date(p.updated);
    const month = d.toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' });
    return `HealthCheck.org. (${d.getUTCFullYear()}, ${month} ${d.getUTCDate()}). ${p.title}. ${p.url}`;
  },
  downloadLabel: 'Download the data (CSV)',
  downloadNote:
    ' Every statistic with its source, URL, verbatim quote, data year and confidence tier.',
  faqHeading: 'Frequently asked questions',
  relatedHeading: 'Related HealthCheck guides',
  sourcesHeading: 'Sources',
  changelogHeading: 'Changelog and corrections',
  nextReviewLine: (date: string, trigger: string) => `Next scheduled review: ${date}. ${trigger}`,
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
    open: (city: string) => `Where can you get an open, stand-up or wide-bore MRI in ${city}?`,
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
  docTitle: `MRI cost in Florida: prices by city and your price rights — ${site.name}`,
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

export const steps = [
  {
    title: '1 — Choose your scan',
    copy: 'Pick from full-body MRI, heart CT, DEXA and more. A short health questionnaire confirms the scan is right for you — reviewed by a physician, at no charge.',
  },
  {
    title: '2 — Book near you',
    copy: "Choose a partner imaging center from our network. Transparent, upfront pricing — most scans cost less than a month of the average family's health insurance premium.",
  },
  {
    title: '3 — Own your results',
    copy: 'A board-certified radiologist reads your scan within 72 hours. You get the full report and images — yours to keep, share with your doctor, or compare year over year.',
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

export const guarantees = [
  {
    title: 'Money-back guarantee.',
    copy: "Full refund if you don't receive care. No questions, no fees.",
  },
  {
    title: 'The price is the price.',
    copy: 'One upfront number covers the scan and the radiologist read. No bill arrives later.',
  },
  {
    title: 'HSA / FSA eligible.',
    copy: 'Most scans qualify, and purchases may count toward a high-deductible plan.',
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
    q: 'Who can use HealthCheck?',
    a: 'Anyone. You do not need a referral, a diagnosis, or insurance. A short health questionnaire, reviewed by a physician at no charge, confirms each scan is appropriate for you.',
  },
  {
    q: 'Does it work with insurance, HSA or FSA?',
    a: 'Scans are self-pay at transparent prices, and most are HSA/FSA eligible. If you have a high-deductible plan, your purchase may count toward your deductible — we provide the itemized receipt to submit.',
  },
  {
    q: 'What if something is found?',
    a: 'Your radiologist report flags anything that needs follow-up, in plain language. We help you share images and results with your own doctor — they are yours to keep.',
  },
  {
    q: 'What if I change my mind?',
    a: 'Full refund if you have not received care. No questions, no fees.',
  },
] as const;

export const closing = {
  headline: 'Peace of mind is bookable.',
} as const;

export const footer = {
  disclaimer:
    'HealthCheck.org is an independent publisher, not a medical provider. It does not provide medical advice, diagnosis or treatment, and nothing here is a substitute for care from your own clinician. We may earn a commission when you buy through links on this site; that never affects our ratings.',
  copyright: `© ${new Date().getFullYear()} HealthCheck.org`,
  /** One line under the footer logo. */
  tagline: 'Independent research for every health purchase.',
  /** Column headings. The `company` links repeat in the dark strip. */
  columns: { reviews: 'Reviews by condition', scans: 'Preventive scans', guides: 'Guides and data', company: 'HealthCheck' },
  howWeReview: 'How we review',
  /** HealthCheck's own social profiles. Shown in the footer and listed as the Organization's `sameAs`. */
  social: [
    { label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/healthcheckorg' },
    { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/healthcheckorg' },
  ],
  socialLabel: 'Follow HealthCheck',
} as const;

/**
 * /advertise/: where the footer's "Advertise with us" link goes.
 * PLACEHOLDER: `email` has not been confirmed as a working inbox.
 */
export const advertise = {
  path: '/advertise/',
  title: 'Advertise with us',
  metaDescription: 'Advertise on HealthCheck.org to reach readers researching a health product, scan or test. Advertising is labeled and cannot buy coverage, a rating or a ranking.',
  deck: 'HealthCheck is written for people researching a health product, scan or test before they buy. We carry a small amount of advertising, always labeled and kept apart from our reviews.',
  /** What advertising cannot buy. Shown above the contact panel. */
  limits: 'Advertising never buys coverage, a rating or a place in a ranking, and advertisers do not see reviews before they are published.',
  policyLink: { label: 'Read the advertising policy', href: '/advertising-policy/' },
  contactHeading: 'Get in touch',
  contactBody: 'Tell us about your product, who it is for and what you have in mind. We will reply with what is available.',
  email: 'partnerships@healthcheck.org',
  emailLabel: 'Email us',
  breadcrumbHome: 'Home',
} as const;

/**
 * The archive of pages restored from the former Health Check nutrition
 * program site (Heart & Stroke Foundation of Canada, 1999–2014). They live at
 * their original URLs because other sites still link to them. Content is in
 * src/content/legacy/; see legacy/README.md.
 */
export const legacyNotice =
  'An older page, kept as it was. It is no longer updated.';

export const archive = {
  kicker: 'Archive',
  /** Appended to each archived page's <title>. */
  titleSuffix: `Archive — ${site.name}`,
  /** Archive page title: the site name is dropped when it would push the title past what a result shows. */
  docTitle: (title: string) =>
    `${title} — Archive — ${site.name}`.length <= 60 ? `${title} — Archive — ${site.name}` : `${title} — Archive`,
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
    body: 'Older pages, kept as they were. They are no longer updated.',
    metaDescription: 'An index of older pages kept at their original addresses: nutrition pages, press releases, blog posts and recipes. They are no longer updated.',
  },
  /** Prefix for a press release's date line, e.g. "Released 06-18-2014". */
  releasedLabel: 'Released',
  /** Label for the footer link to the archive index. */
  footerLink: 'Archive',
} as const;

export type LegacySection = keyof typeof archive.sectionLabels;
