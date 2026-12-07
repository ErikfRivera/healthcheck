/**
 * The trust pages: who HealthCheck is, how it is funded, how it reviews, tests
 * and scores, and how it corrects itself. One entry per page; `[page].astro`
 * renders them all, `utils/trustMarkdown.ts` their Markdown twins.
 *
 * Rules for this file:
 * - A policy is written as a rule we hold ourselves to. Anything that
 *   describes what has already happened (pages reviewed, products tested,
 *   corrections made) is computed from the site's data or stated with a date,
 *   so a page cannot claim more than the site holds.
 * - Inline links use `[label](/path/)` and `**bold**`. No other Markdown.
 * - Change a page's `updated` only when its content changes.
 * - PLACEHOLDER marks what the owner must confirm before launch.
 */
import { scans } from './scans';
import { reviewers, reviewCopy } from './reviewers';
import { draftEntries } from './reviews/catalog';
import { publishedArticles } from './articles';

export type Block =
  | { p: string }
  | { list: string[]; ordered?: boolean }
  | { table: { columns: string[]; rows: string[][] } };

export interface TrustSection {
  id: string;
  heading: string;
  blocks: Block[];
}

export interface TrustPage {
  slug: string;
  /** H1 and link label. */
  title: string;
  metaDescription: string;
  /** The page's answer, shown under the H1. */
  deck: string;
  updated: string;
  sections: TrustSection[];
}

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/* — the organization ──────────────────────────────────────────────────── */

export const org = {
  /** Named owner, shown on /about/ and in the Organization JSON-LD. */
  founder: 'Erik Rivera',
  founderRole: 'Founder and owner',
  /** The year of the relaunch as an independent research publisher. */
  relaunched: '2026',
  mission:
    'HealthCheck researches, tests and rates health products and services so you can spend money on your health with confidence.',
  /** The short form, used as the homepage headline and the footer line. */
  tagline: 'Independent research for every health purchase',
  vision:
    'A world where no one pays for a health product, test or scan without knowing what the evidence says, what it really costs and what the better alternatives are.',
  promise:
    'When you are about to spend money on your health, whether on a supplement, an at-home test, a telehealth plan or a body scan, we help you pick the right option quickly, without being overcharged or harmed.',
  /**
   * PLACEHOLDER inboxes: none has been confirmed as a working address.
   * Partnerships is separate on purpose, so commercial mail never reaches
   * the people who write and score reviews.
   */
  contacts: [
    { label: 'Editorial', email: 'editorial@healthcheck.org', use: 'Questions about a review, a source or our methods.' },
    { label: 'Corrections', email: 'corrections@healthcheck.org', use: 'Report an error on any page. We triage every report within two business days.' },
    { label: 'Press', email: 'press@healthcheck.org', use: 'Interview requests and questions about our data.' },
    { label: 'Partnerships and advertising', email: 'partnerships@healthcheck.org', use: 'Affiliate programs and advertising. This inbox is read by the business side only.' },
  ],
  /**
   * Affiliate networks and programs HealthCheck belongs to, named on
   * /how-we-make-money/. PLACEHOLDER: empty until the owner lists them. Add
   * each one here before its links go live.
   */
  affiliatePrograms: [] as string[],
} as const;

export const values = [
  { title: 'Readers before revenue.', copy: 'A commission never changes a rating. If the best option pays us nothing, we still recommend it and link to it.' },
  { title: 'Show the work.', copy: 'Every score links to a public rubric, test notes, photos and sources.' },
  { title: 'Evidence over hype.', copy: 'Claims are graded against human clinical evidence. When the evidence is weak, we say so.' },
  { title: 'Independence by structure, not promise.', copy: 'No products of our own, no paid placements, no sponsored reviews, and anonymous purchasing.' },
  { title: 'Accountable expertise.', copy: 'Named writers and named, credentialed reviewers, each with a dated sign-off.' },
  { title: 'Fresh or flagged.', copy: 'Every page shows when it was last tested, reviewed and updated, and why.' },
  { title: 'Fix it in public.', copy: 'Corrections are logged where readers can see them.' },
] as const;

/** What HealthCheck will never do. Shown on /mission/ and the homepage. */
export const never = [
  'Sell our own supplements, tests or any other health product.',
  'Take payment for a review, a rating or a place in a ranking.',
  'Publish a sponsored review.',
  'Let another company publish under our name to borrow our standing in search.',
  'Charge a clinic or imaging center to be listed, or to be ranked higher.',
  'Publish a customer review we did not collect ourselves, or one written by AI.',
  'Credit a medical reviewer who has not read the page.',
] as const;

export const independenceStatement =
  'HealthCheck is funded by affiliate commissions and, in limited, clearly labeled placements, advertising. Our editorial team chooses what to cover, buys products and services with its own money and without identifying itself, scores them against published criteria, and decides rankings before anyone on our business team sees the results. Business staff cannot view, edit or request changes to editorial content or ratings. We do not accept payment for coverage, rankings or reviews; we do not sell our own products; and we will not accept free products as a condition of coverage. When the best option has no affiliate program, we recommend it anyway. Every health claim is checked against published evidence and reviewed by a named, licensed professional before publication. HealthCheck does not provide medical advice.';

/** The affiliate disclosure. One wording everywhere, so it cannot drift. */
export const disclosure = {
  text: 'HealthCheck is independent and reader-supported. We may earn a commission when you buy through our links. This never affects our ratings.',
  linkLabel: 'How we make money',
  linkHref: '/how-we-make-money/',
  /** Printed beside every button that leads to a seller through a paid link. */
  paidLinkLabel: 'Paid link',
} as const;

/* — the scoring rubric ────────────────────────────────────────────────── */

/**
 * Rubric version 1.0. A change to a weight, a threshold or a criterion is a
 * new version with a changelog entry; published scores keep the version they
 * were scored under. The build fails if the weights do not total 100.
 */
export const rubric = {
  version: '1.0',
  effective: '2026-12-05',
  criteria: [
    { name: 'Evidence and efficacy', weight: 30, measures: 'What human clinical evidence shows the product does, graded A to D.' },
    { name: 'Safety and quality', weight: 20, measures: 'Third-party testing, clinician oversight, FDA status, recalls and warnings.' },
    { name: 'Cost and value', weight: 20, measures: 'The true cost per month or per result, including memberships and fees.' },
    { name: 'Experience', weight: 15, measures: 'Ordering, turnaround and support, measured in days and minutes.' },
    { name: 'Privacy and transparency', weight: 15, measures: 'Data sharing, clear pricing and how hard it is to cancel.' },
  ],
  thresholds: [
    { range: '8.5 to 10', label: 'Recommended' },
    { range: '7.0 to 8.4', label: 'Good option' },
    { range: 'Below 7.0', label: 'Not recommended' },
  ],
  safetyFloor: 5,
  modules: [
    { category: 'At-home tests', measured: ['Days from kit order to result', 'Number of biomarkers reported', 'Whether the lab is CLIA-certified and CAP-accredited', 'Whether a physician reviews the result'] },
    { category: 'Scans and imaging', measured: ['Scanner field strength and type', 'Whether a radiologist reads the scan', 'The policy for following up incidental findings', 'The all-in price, including the read'] },
    { category: 'Telehealth', measured: ['Time to a first appointment', 'Prescriber licensure in the tester’s state', 'How many steps it takes to cancel'] },
    { category: 'Supplements', measured: ['Label dose against the dose used in trials', 'Third-party certification such as NSF or USP', 'An independent lab assay, where we commission one'] },
  ],
  evidenceGrades: [
    { grade: 'A', meaning: 'Systematic reviews, meta-analyses or clinical guidelines agree, or several well-run randomized trials do.' },
    { grade: 'B', meaning: 'At least one well-run randomized controlled trial in people, without strong contrary evidence.' },
    { grade: 'C', meaning: 'Observational studies only, or small or conflicting trials. Labeled as such.' },
    { grade: 'D', meaning: 'No human evidence: animal or laboratory findings, traditional use, or the manufacturer’s own claims.' },
  ],
  changelog: [{ version: '1.0', date: '2026-12-05', note: 'First published rubric.' }],
} as const;

const weightTotal = rubric.criteria.reduce((n, c) => n + c.weight, 0);
if (weightTotal !== 100) throw new Error(`Rubric weights total ${weightTotal}, not 100 (src/data/trust.ts)`);

/** How often a page is checked again, and what forces an early check. */
export const reviewCadence = [
  ['Reviews and roundups', 'Every 6 months'],
  ['Prices and offers', 'Every 30 days'],
  ['Explainers and guides', 'Every 12 months'],
  ['Any page', 'At once after an FDA or FTC action, a recall, a price change of more than 10%, or an error a reader reports'],
];

/** Sources, strongest first. */
export const sourcingHierarchy = [
  'Systematic reviews, meta-analyses and clinical guidelines from bodies such as the USPSTF, the ACR and specialty societies.',
  'Randomized controlled trials.',
  'Regulatory sources: FDA databases, clearance status, warning letters and FTC actions.',
  'Observational studies, labeled as observational.',
  'Manufacturer data, used only for facts about the product such as price and specifications, never as proof that it works.',
];

/** Corrections made so far, newest first. Add an entry for every substantive correction. */
export const correctionsLog: { date: string; page: string; path: string; summary: string }[] = [];

/* — figures computed from the site ────────────────────────────────────── */

const reviewedScans = scans.filter((s) => s.reviewedBy);
const sourceCount = scans.reduce((n, s) => n + s.sources.length, 0);

export const status = {
  reviewedPages: reviewedScans.length,
  sources: sourceCount,
  reviewers: Object.keys(reviewers).length,
  inProgress: draftEntries.length,
  /** Product reviews published with test evidence and a score. None yet. */
  testedProducts: 0,
  articles: publishedArticles.length,
  line: `HealthCheck has published ${reviewedScans.length} medically reviewed pages on preventive scans and screening tests, citing ${sourceCount} sources, and ${publishedArticles.length} evidence guides to supplements, at-home tests and health products, written and fact-checked by our editors from ${publishedArticles.reduce((n, a) => n + a.sources.length, 0)} sources. The evidence guides summarize published research and guidelines; they are not hands-on tests. ${draftEntries.length} scored product reviews are in progress. None has been published, and no product has a score yet: a score appears only with the test evidence behind it.`,
} as const;

/* — the pages ─────────────────────────────────────────────────────────── */

const UPDATED = '2026-12-05';
const reviewerRows = Object.values(reviewers).map((r) => [
  `[${r.name}, ${r.credential}](${r.path})`,
  r.specialty,
  `${scans.filter((s) => s.reviewedBy?.reviewer === r.id).length} pages`,
  r.profiles.map((p) => `[${p.label}](${p.url})`).join(', '),
]);

export const trustPages: TrustPage[] = [
  {
    slug: 'about',
    title: 'About HealthCheck',
    metaDescription:
      'HealthCheck.org is an independent publisher of sourced research on health purchases. Who owns it, how it is funded and what it publishes.',
    deck: 'HealthCheck is an independent publisher of sourced research on the health products and services people buy for themselves. We sell no products of our own, and no company can pay for a review or a ranking.',
    updated: UPDATED,
    sections: [
      {
        id: 'what-we-do',
        heading: 'What does HealthCheck do?',
        blocks: [
          { p: 'HealthCheck reviews the health products and services people buy for themselves: preventive scans, at-home tests, devices, supplements, telehealth and more. Each review says what the evidence shows, what the product really costs, who should skip it and what the alternatives are.' },
          { p: status.line },
          { p: 'Our [mission, vision and values](/mission/) set out what we are for. Our [editorial policy](/editorial-policy/) and [testing methods](/how-we-test/) set out how we work.' },
        ],
      },
      {
        id: 'ownership',
        heading: 'Who owns HealthCheck?',
        blocks: [
          { p: `HealthCheck.org is owned by ${org.founder}, its founder. It is not owned by, and does not own, any company whose products it reviews.` },
          { p: 'The people who write, test and review are listed on the [team page](/team/). Physicians and other licensed professionals who check our pages are listed on the [medical review board](/medical-review-board/).' },
        ],
      },
      {
        id: 'funding',
        heading: 'How is HealthCheck funded?',
        blocks: [
          { p: 'HealthCheck is funded by affiliate commissions: when a reader buys through some of our links, the seller pays us a fee. We may also carry a small amount of advertising, always labeled. Neither can buy a review, a rating or a place in a ranking. [How we make money](/how-we-make-money/) explains the arrangement in full.' },
        ],
      },
      {
        id: 'history',
        heading: 'How did HealthCheck start?',
        blocks: [
          { p: `HealthCheck began with preventive imaging: plain, sourced guides to the scans sold without a referral, such as full-body MRI, coronary calcium CT and DEXA, and what they cost. In ${org.relaunched} it relaunched as an independent research publisher covering the wider set of health purchases. Scans and screening remain a core subject, with [twelve scans compared](/scans/) and [published MRI prices by city](/fl/mri/).` },
        ],
      },
      {
        id: 'contact',
        heading: 'How do you reach us?',
        blocks: [{ p: 'Editorial questions, corrections, press and partnerships each have their own inbox on the [contact page](/contact/).' }],
      },
    ],
  },
  {
    slug: 'mission',
    title: 'Mission, vision and values',
    metaDescription:
      'The HealthCheck mission: independent research for every health purchase. Our vision, the seven values we work by, and the things we will never do.',
    deck: `Our mission: ${org.mission}${status.testedProducts === 0 ? ' No product has been tested or scored yet; [how we test](/how-we-test/#status) says what has been published so far.' : ''}`,
    updated: UPDATED,
    sections: [
      {
        id: 'vision',
        heading: 'What is HealthCheck working toward?',
        blocks: [{ p: org.vision }, { p: `Our promise to readers: ${org.promise[0].toLowerCase()}${org.promise.slice(1)}` }],
      },
      {
        id: 'values',
        heading: 'What values does HealthCheck work by?',
        blocks: [{ list: values.map((v) => `**${v.title}** ${v.copy}`), ordered: true }],
      },
      {
        id: 'never',
        heading: 'What will HealthCheck never do?',
        blocks: [
          { list: [...never] },
          { p: 'These are structural limits, not intentions. A publisher that sells its own products cannot rank a category fairly, so we do not sell any. The [editorial policy](/editorial-policy/) explains how each limit is enforced.' },
        ],
      },
    ],
  },
  {
    slug: 'editorial-policy',
    title: 'Editorial policy',
    metaDescription:
      'How HealthCheck stays independent: the wall between editorial and business, medical review, sourcing standards and the checks every page must pass.',
    deck: 'Editorial decisions at HealthCheck are made by editors, on the evidence, before the business side sees them. This page sets out the rules, and what a page must pass before it is published.',
    updated: UPDATED,
    sections: [
      {
        id: 'independence',
        heading: 'How does HealthCheck stay independent?',
        blocks: [{ p: independenceStatement }],
      },
      {
        id: 'firewall',
        heading: 'How are editorial and business kept apart?',
        blocks: [
          {
            list: [
              'Editors decide what to cover, how to score it and how to rank it. Scores and rankings are then locked.',
              'Only after the lock does the business side add affiliate links. It cannot see drafts or scores before then. [How we make money](/how-we-make-money/) explains those links.',
              'A locked score or ranking can be reopened only by an editor, and the change is logged.',
              'Editors cannot see what any product pays in commission.',
              'If the best option has no affiliate program, we recommend it and link to it anyway.',
            ],
          },
        ],
      },
      {
        id: 'workflow',
        heading: 'What steps does a review go through?',
        blocks: [
          {
            list: [
              '**Brief and research.** An editor sets the question; a writer reviews the published evidence.',
              '**Testing.** A tester buys the product as an ordinary customer and records what happens. See [how we test](/how-we-test/).',
              '**Drafting and editing.**',
              '**Medical review.** A licensed professional matched to the topic reads the final text and signs off with a date.',
              '**Fact check.** Someone other than the writer checks every claim against its source, and every price and specification.',
              '**Compliance.** Disclosures, claims language and FDA status are checked.',
              '**Editorial lock.** Scores and rankings are fixed against the [published rubric](/how-we-test/#criteria).',
              '**Links.** The business side adds affiliate links.',
              '**Pre-publication checks,** listed below, then publication.',
              '**Re-review** on [a schedule](#freshness), and whenever something changes.',
            ],
            ordered: true,
          },
        ],
      },
      {
        id: 'medical-review',
        heading: 'What does “medically reviewed” mean?',
        blocks: [
          { p: `${reviewCopy.scope} The reviewer approves the final text, not an early draft. Their name, credential and the date of the review are printed on the page. If the page changes in substance after that date, it goes back for review.` },
          { p: 'A page no professional has read says so, names no reviewer, and is kept out of search results until it has been reviewed. Reviewers are listed on the [medical review board](/medical-review-board/).' },
        ],
      },
      {
        id: 'purchasing',
        heading: 'How does HealthCheck buy what it tests?',
        blocks: [
          { p: 'We buy products and services with our own money, as ordinary customers, without telling the company who we are. We do not use press accounts. If a company sends us a product without charge, we record and disclose it, and it never decides whether or how we cover that product.' },
        ],
      },
      {
        id: 'sourcing',
        heading: 'What sources does HealthCheck rely on?',
        blocks: [
          { p: 'We rank sources in this order and cite the strongest one available:' },
          { list: sourcingHierarchy, ordered: true },
          { p: 'Every claim that a product works or is safe carries an evidence grade from A to D, defined on the [testing page](/how-we-test/#evidence-grades). Animal and laboratory findings are labeled as such. Observational studies and traditional use do not, alone, support a health claim. Quotes are verbatim and linked.' },
        ],
      },
      {
        id: 'checks',
        heading: 'What must a page pass before it is published?',
        blocks: [
          {
            list: [
              'A named author and a named medical reviewer, both current, with the review dated after the last change of substance.',
              'The [affiliate disclosure](/how-we-make-money/#affiliate) above the first outbound link, and a “Paid link” label on every paid button.',
              'A source and an evidence grade for every claim about efficacy or safety.',
              'For a review or roundup: at least one dated test session with [evidence](/how-we-test/#evidence), the hours tested, and the rubric version.',
              'Prices and offers checked within the last 30 days.',
              'No score or ranking changed after the lock without a logged editor decision.',
              'A year in the title only if the page changed in substance within the last 90 days.',
              'Structured data that matches what is visible on the page.',
              'No customer reviews or testimonials we did not collect ourselves, and none written by AI.',
              'For a roundup: a standalone reason for every pick, and a link to its full review.',
            ],
            ordered: true,
          },
          { p: 'Some of this is enforced by the site itself. It will not build if a citation points to a source that is not listed, or if a listed source is never cited.' },
        ],
      },
      {
        id: 'freshness',
        heading: 'How often are pages re-checked?',
        blocks: [{ table: { columns: ['Page type', 'Re-checked'], rows: reviewCadence } }],
      },
      {
        id: 'corrections',
        heading: 'How are errors corrected?',
        blocks: [
          { p: 'An error of substance is corrected with a dated note at the top of the page and added to a public log. Every report is triaged within two business days. The [corrections page](/corrections/) says how to report an error and lists what has been corrected.' },
        ],
      },
      {
        id: 'conflicts',
        heading: 'How are conflicts of interest handled?',
        blocks: [
          { p: 'Writers, testers and reviewers declare any financial tie to a company in the category they cover. A person with such a tie does not work on that category, and declared interests are shown on their profile. The [team page](/team/) and the [medical review board](/medical-review-board/) link to each profile.' },
        ],
      },
      {
        id: 'ai',
        heading: 'Does HealthCheck use AI?',
        blocks: [{ p: 'Yes, for research triage, drafting and checking, and never for testing, scoring or medical sign-off. The [AI policy](/ai-policy/) has the detail.' }],
      },
      {
        id: 'review-date',
        heading: 'When is this policy reviewed?',
        blocks: [{ p: `This policy is reviewed every year. It was last reviewed on ${fmt(UPDATED)}. HealthCheck does not provide medical advice; see a clinician about your own health.` }],
      },
    ],
  },
  {
    slug: 'how-we-test',
    title: 'How we test and score',
    metaDescription:
      'The HealthCheck scoring rubric for product reviews: five weighted criteria, evidence grades A to D and the score a recommendation needs. No product scored yet.',
    deck: `Every scored review uses one published rubric: five criteria, each scored from 0 to 10 and weighted, giving an overall score out of 10. This is rubric version ${rubric.version}, in effect from ${fmt(rubric.effective)}.${status.testedProducts === 0 ? ' No product has been tested or scored under it yet.' : ''}`,
    updated: UPDATED,
    sections: [
      {
        id: 'status',
        heading: 'What has HealthCheck tested so far?',
        blocks: [
          { p: status.line },
          { p: 'The [scan pages](/scans/) published so far are evidence reviews: they report what guidelines and studies say, with every figure cited, and they carry no score.' },
        ],
      },
      {
        id: 'criteria',
        heading: 'What criteria make up a score?',
        blocks: [
          { table: { columns: ['Criterion', 'Weight', 'What it measures'], rows: rubric.criteria.map((c) => [c.name, `${c.weight}%`, c.measures]) } },
          { p: 'Each criterion is scored from 0 to 10 against written descriptions of what each score means. The overall score is the weighted mean, shown to one decimal place. Each criterion score is printed on the review with a short reason and the evidence behind it.' },
        ],
      },
      {
        id: 'thresholds',
        heading: 'What score earns a recommendation?',
        blocks: [
          { table: { columns: ['Overall score', 'Verdict'], rows: rubric.thresholds.map((t) => [t.range, t.label]) } },
          { p: `A product that scores below ${rubric.safetyFloor} on safety and quality cannot be recommended, whatever its overall score.` },
        ],
      },
      {
        id: 'evidence-grades',
        heading: 'How are health claims graded?',
        blocks: [
          { table: { columns: ['Grade', 'What the evidence is'], rows: rubric.evidenceGrades.map((g) => [g.grade, g.meaning]) } },
          { p: 'We grade the claim, not the brand: a company repeating a claim does not make it better supported. These grades are separate from the source confidence tiers on our statistics pages, which rate how a number was collected. The [editorial policy](/editorial-policy/#sourcing) ranks the sources we rely on.' },
        ],
      },
      {
        id: 'categories',
        heading: 'What is measured in each category?',
        blocks: [
          { p: 'On top of the five criteria, each category has its own measurements:' },
          { table: { columns: ['Category', 'Measured in every test'], rows: rubric.modules.map((m) => [m.category, m.measured.join('; ') + '.']) } },
        ],
      },
      {
        id: 'purchase',
        heading: 'How are products bought and tested?',
        blocks: [
          { p: 'A tester buys the product or books the service as an ordinary customer, with our money and without saying who they work for. They follow a written protocol for the category and record what happens at each step. The [editorial policy](/editorial-policy/#purchasing) covers products a company sends without charge.' },
        ],
      },
      {
        id: 'evidence',
        heading: 'What evidence is kept from each test?',
        blocks: [
          {
            list: [
              'Dated photographs of the product as it arrived and in use.',
              'Timestamps from order to shipping to result.',
              'Screenshots of the ordering, results and cancellation screens.',
              'The receipt, with personal details removed.',
              'The tester’s notes.',
            ],
          },
          { p: 'A review states how many hours were spent, when the test was run and by whom. A review without test evidence carries no score.' },
        ],
      },
      {
        id: 'changelog',
        heading: 'How has the rubric changed?',
        blocks: [
          { table: { columns: ['Version', 'Date', 'Change'], rows: rubric.changelog.map((c) => [c.version, fmt(c.date), c.note]) } },
          { p: 'A change to a weight, a threshold or a criterion creates a new version. Each review shows the version it was scored under.' },
        ],
      },
    ],
  },
  {
    slug: 'how-we-make-money',
    title: 'How we make money',
    metaDescription:
      'How HealthCheck.org is funded: affiliate commissions and a small amount of labeled advertising. What neither can buy, and how paid links are marked.',
    deck: `HealthCheck earns money when readers buy through some of the links on our pages, and from a small amount of labeled advertising. Neither can buy a review, a rating or a ranking.${org.affiliatePrograms.length ? '' : ` As of ${fmt(UPDATED)}, no affiliate program is listed.`}`,
    updated: UPDATED,
    sections: [
      {
        id: 'affiliate',
        heading: 'What is an affiliate commission?',
        blocks: [
          { p: 'Some links on HealthCheck are affiliate links. If you buy after following one, the seller pays us a fee. You pay the same price either way.' },
          { p: `Pages with affiliate links carry this notice above the first link: “${disclosure.text}” Each button that leads to a seller through an affiliate link is also marked “${disclosure.paidLinkLabel}”.` },
        ],
      },
      {
        id: 'ratings',
        heading: 'Do commissions affect ratings?',
        blocks: [
          { p: 'No. Scores and rankings are decided and locked before the business side adds any link, and editors cannot see what a product pays. When the best option has no affiliate program, we recommend it and link to it without one. The [editorial policy](/editorial-policy/#firewall) describes the separation.' },
        ],
      },
      {
        id: 'programs',
        heading: 'Which affiliate programs does HealthCheck belong to?',
        blocks: [
          {
            p: org.affiliatePrograms.length
              ? `As of ${fmt(UPDATED)}: ${org.affiliatePrograms.join(', ')}.`
              : `As of ${fmt(UPDATED)}, no affiliate program is listed here. Each network or program is named on this page before its links appear on the site.`,
          },
        ],
      },
      {
        id: 'advertising',
        heading: 'Does HealthCheck carry advertising?',
        blocks: [
          { p: 'In limited placements, and always labeled “Advertisement” or “Sponsored”. An advertiser cannot buy coverage or a better score, and an advertisement is never placed inside a ranking. The [advertising policy](/advertising-policy/) lists what we accept and what we refuse.' },
        ],
      },
      {
        id: 'never',
        heading: 'What does HealthCheck not sell?',
        blocks: [
          { list: ['Products of our own. We have no house brand and will not start one.', 'Reviews, ratings or places in a ranking.', 'Sponsored reviews.', 'Sections of the site for other companies to publish in.', 'Listings. A clinic or imaging center cannot pay to be listed or to be ranked higher.'] },
          { p: 'A provider may ask us to [correct a fact](/corrections/) in its listing. That is free, and it does not change where the provider appears. The full list of what we will never do is on the [mission page](/mission/#never).' },
        ],
      },
    ],
  },
  {
    slug: 'advertising-policy',
    title: 'Advertising policy',
    metaDescription:
      'What advertising HealthCheck accepts and refuses, how advertisements are labeled, and why an advertiser cannot buy coverage, a score or a ranking.',
    deck: 'Advertising on HealthCheck is limited, labeled and kept apart from reviews. An advertiser cannot buy coverage, a score or a place in a ranking.',
    updated: UPDATED,
    sections: [
      {
        id: 'labeling',
        heading: 'How are advertisements labeled?',
        blocks: [
          { p: 'Every advertisement is marked “Advertisement” and every sponsored newsletter placement “Sponsored”, in text, next to the placement, on phones as well as on larger screens. An editorial verdict is never labeled as an advertisement, and an advertisement is never styled as a verdict.' },
        ],
      },
      {
        id: 'accepted',
        heading: 'What advertising does HealthCheck accept?',
        blocks: [
          { p: 'Advertising for lawful health products and services whose claims are supported by competent and reliable scientific evidence, from companies that agree to this policy.' },
        ],
      },
      {
        id: 'refused',
        heading: 'What advertising does HealthCheck refuse?',
        blocks: [
          {
            list: [
              'Drugs or devices that need FDA approval or clearance and do not have it.',
              'Any claim that a supplement or other unapproved product treats, cures or prevents a disease.',
              'Advertisements designed to look like HealthCheck reviews or ratings.',
              'Paid placement inside a “best of” list, a comparison or a provider listing.',
              'Tobacco, vaping and illegal products.',
            ],
          },
        ],
      },
      {
        id: 'separation',
        heading: 'Can an advertiser influence a review?',
        blocks: [
          { p: 'No. Advertisers do not see reviews before publication, cannot ask for changes, and cannot have coverage withheld. Advertising is handled by the business side, which has no say over what is written or how it is scored. See the [editorial policy](/editorial-policy/#firewall).' },
          { p: 'To ask about advertising, see [advertise with us](/advertise/).' },
        ],
      },
    ],
  },
  {
    slug: 'corrections',
    title: 'Corrections policy',
    metaDescription:
      'How to report an error on HealthCheck.org, how quickly we respond, how corrections are marked, and the public log of every correction of substance.',
    deck: 'If something on HealthCheck is wrong, tell us. We triage every report within two business days, correct errors of substance with a dated note on the page, and list each one here.',
    updated: UPDATED,
    sections: [
      {
        id: 'report',
        heading: 'How do you report an error?',
        blocks: [
          { p: `Email [${org.contacts[1].email}](mailto:${org.contacts[1].email}) with the page address and what is wrong, and a source if you have one. We reply to every report.` },
        ],
      },
      {
        id: 'policy',
        heading: 'How does HealthCheck correct errors?',
        blocks: [
          {
            list: [
              'Every report is triaged within two business days.',
              'An error of substance, such as a wrong figure, price, guideline position or safety statement, is corrected with a dated note at the top of the page saying what changed, and is added to the log below.',
              'A page corrected on a medical point goes back to its [medical reviewer](/medical-review-board/).',
              'Typos and broken links are fixed without a note.',
              'We do not quietly delete a claim we got wrong.',
            ],
          },
        ],
      },
      {
        id: 'log',
        heading: 'What has been corrected?',
        blocks: correctionsLog.length
          ? [{ table: { columns: ['Date', 'Page', 'What changed'], rows: correctionsLog.map((c) => [fmt(c.date), `[${c.page}](${c.path})`, c.summary]) } }]
          : [{ p: `No corrections of substance have been logged as of ${fmt(UPDATED)}.` }],
      },
    ],
  },
  {
    slug: 'ai-policy',
    title: 'AI policy',
    metaDescription:
      'Where HealthCheck uses AI tools (research triage, drafting and checking), where it never does (testing, scoring and medical sign-off), and who is accountable.',
    deck: 'HealthCheck uses AI tools to help research, draft and check pages. People do the testing, the scoring and the medical review, and a named person is accountable for every page.',
    updated: UPDATED,
    sections: [
      {
        id: 'uses',
        heading: 'Where does HealthCheck use AI?',
        blocks: [
          {
            list: [
              '**Research triage.** Finding and sorting studies, guidelines and regulatory records for an editor to read.',
              '**Drafting.** Producing and tightening drafts from the sources and test notes an editor supplies.',
              '**Checking.** Comparing a page against its sources and against the [pre-publication checks](/editorial-policy/#checks), and flagging pages due for re-review.',
            ],
          },
        ],
      },
      {
        id: 'limits',
        heading: 'Where does HealthCheck never use AI?',
        blocks: [
          {
            list: [
              '**Testing.** Products are bought and used by people.',
              '**Scoring.** Scores are set by editors against the [published rubric](/how-we-test/).',
              '**Medical sign-off.** A licensed professional reads the final text, as the [editorial policy](/editorial-policy/#medical-review) sets out. AI is never credited as an author or a reviewer.',
              '**Customer reviews.** We do not generate reviews or testimonials.',
              '**Images presented as evidence.** Test photographs are real photographs.',
            ],
          },
        ],
      },
      {
        id: 'accountability',
        heading: 'Who is accountable for a page AI helped with?',
        blocks: [
          { p: 'The people named on it. Every figure and quote is checked against its source by a person, whoever or whatever wrote the sentence, and errors are handled under the same [corrections policy](/corrections/).' },
        ],
      },
    ],
  },
  {
    slug: 'medical-review-board',
    title: 'Medical review board',
    metaDescription:
      'The licensed professionals who review HealthCheck pages, what a medical review covers, and the specialties we are still recruiting.',
    deck: 'A page is credited as medically reviewed only when a licensed professional has read its final text. These are the people who do that, and what their review covers.',
    updated: UPDATED,
    sections: [
      {
        id: 'reviewers',
        heading: 'Who reviews HealthCheck pages?',
        blocks: [
          { table: { columns: ['Reviewer', 'Specialty', 'Reviewed', 'Profiles'], rows: reviewerRows } },
          { p: 'Each profile states only what can be checked against a linked public record.' },
        ],
      },
      {
        id: 'scope',
        heading: 'What does a medical review cover?',
        blocks: [
          { p: reviewCopy.scope },
          { p: 'The reviewer approves the final text and the date of that approval is printed on the page. A change of substance sends the page back for review. The [editorial policy](/editorial-policy/#medical-review) says where medical review sits among the steps a page goes through.' },
        ],
      },
      {
        id: 'recruiting',
        heading: 'Which specialties is HealthCheck recruiting?',
        blocks: [
          { p: 'We match the reviewer to the topic. We are recruiting a radiologist for the imaging pages and a cardiologist for the heart pages, and will add a pharmacist and a registered dietitian for supplements. A seat stays empty until a real person fills it.' },
        ],
      },
      {
        id: 'conflicts',
        heading: 'Do reviewers have conflicts of interest?',
        blocks: [
          { p: 'Reviewers declare financial ties to companies in the categories they review, and do not review a category where they have one. Declared interests appear on the reviewer’s profile.' },
        ],
      },
    ],
  },
  {
    slug: 'team',
    title: 'The HealthCheck team',
    metaDescription: 'The people behind HealthCheck.org: its owner, the medical reviewers who check its pages, and how writers and testers are credited.',
    deck: 'The people responsible for HealthCheck. Former contributors stay listed and are marked as such.',
    updated: UPDATED,
    sections: [
      {
        id: 'people',
        heading: 'Who works on HealthCheck?',
        blocks: [
          {
            table: {
              columns: ['Name', 'Role'],
              rows: [
                [org.founder, org.founderRole],
                ...Object.values(reviewers).map((r) => [`[${r.name}, ${r.credential}](${r.path})`, `${reviewCopy.bioKicker}, ${r.specialty.toLowerCase()}`]),
              ],
            },
          },
          { p: 'Reviews not yet signed by a named writer are credited to the HealthCheck editorial team. Writers and testers are added here as their first pages are published.' },
        ],
      },
      {
        id: 'board',
        heading: 'Who checks the medical content?',
        blocks: [{ p: 'See the [medical review board](/medical-review-board/).' }],
      },
    ],
  },
  {
    slug: 'contact',
    title: 'Contact HealthCheck',
    metaDescription: 'How to contact HealthCheck.org: separate inboxes for editorial questions, corrections, press, and partnerships and advertising.',
    deck: 'Each kind of message has its own inbox. Partnerships and advertising are separate so that commercial mail never reaches the people who write and score reviews.',
    updated: UPDATED,
    sections: [
      {
        id: 'inboxes',
        heading: 'Who should you write to?',
        blocks: [
          { table: { columns: ['For', 'Email', 'Use it for'], rows: org.contacts.map((c) => [c.label, `[${c.email}](mailto:${c.email})`, c.use]) } },
          { p: 'The [corrections page](/corrections/) explains what happens after you report an error, and [advertise with us](/advertise/) what advertising can and cannot buy.' },
          { p: 'HealthCheck cannot answer questions about your own health. Please see a clinician.' },
        ],
      },
    ],
  },
];

export const trustPage = (slug: string) => trustPages.find((p) => p.slug === slug)!;
export const trustPath = (slug: string) => `/${slug}/`;

/** Shared labels for the trust pages. */
export const trustCopy = {
  breadcrumbHome: 'Home',
  updatedLabel: 'Updated',
  /** Heading over the links to the other trust pages. */
  moreHeading: 'More about how HealthCheck works',
  /** Homepage pledge section. */
  pledgeHeading: 'Our independence pledge',
  pledgeLead: 'We sell nothing but our research. HealthCheck will never:',
  pledgeLink: 'Our mission and values',
  /** Links under the homepage "How we review" section. */
  standardLinks: ['how-we-test', 'editorial-policy', 'how-we-make-money', 'medical-review-board'],
  /** Footer: trust pages grouped under "About HealthCheck" and "Policies". Every trust page must be in one. */
  footerAbout: ['about', 'mission', 'team', 'medical-review-board', 'contact'],
  footerPolicies: ['editorial-policy', 'how-we-test', 'how-we-make-money', 'advertising-policy', 'corrections', 'ai-policy'],
  reportError: 'Report an error',
} as const;
