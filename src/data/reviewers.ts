/**
 * Medical reviewers. A reviewer is credited on a page only when that person
 * actually read and approved it: set `reviewedBy` on the scan, with the review
 * date once known. Credentials here are limited to what can be checked on a
 * public profile; add license, NPI, board status and training only with a
 * link that verifies them (BRAND.md §6, and Google's guidance that made-up or
 * inflated creator profiles are deception).
 */
export interface Reviewer {
  id: string;
  /** Name as printed, without credential. */
  name: string;
  credential: string;
  specialty: string;
  /** Job title as stated on the public profile. */
  title: string;
  /** Site path of the bio page. */
  path: string;
  /** Plain-language bio, limited to what the linked profiles state. */
  bio: string;
  /** Public profiles that back the bio. */
  profiles: { label: string; url: string }[];
}

export const reviewers = {
  'angel-rivera': {
    id: 'angel-rivera',
    name: 'Angel Rivera',
    credential: 'MD',
    specialty: 'Psychiatry',
    title: 'Psychiatrist',
    path: '/reviewers/angel-rivera/',
    bio: 'Angel Rivera, MD, is a psychiatrist. His published professional profile describes psychiatric work in hospital, community and correctional settings and an interest in telepsychiatry. He is also a medical reviewer for Strong Health.',
    profiles: [{ label: 'Strong Health reviewer profile', url: 'https://www.stronghealth.com/author/dr-angel-rivera/' }],
  },
} as const satisfies Record<string, Reviewer>;

export type ReviewerId = keyof typeof reviewers;

/** Copy for the reviewer line and bio page. */
export const reviewCopy = {
  byline: 'Medically reviewed by',
  onLabel: 'on',
  bioKicker: 'Medical reviewer',
  /** Meta description for a reviewer's page; the count comes from the pages that carry their review. */
  metaDescription: (name: string, credential: string, specialty: string, count: number) =>
    `${name}, ${credential}, reviews HealthCheck.org pages for medical accuracy. Specialty: ${specialty.toLowerCase()}. See the ${count} pages reviewed and the public profiles behind this bio.`,
  reviewedHeading: 'Pages reviewed',
  profilesHeading: 'Profiles',
  scope:
    'A medical review checks a page’s clinical statements, guideline positions and safety advice for accuracy. Prices and provider details are researched by HealthCheck and are not part of the review.',
} as const;
