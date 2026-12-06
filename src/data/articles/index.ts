/**
 * Registry of published evidence articles. Add a new article's export here
 * and an `article('<slug>')` entry under its condition in catalog.ts.
 */
import type { PublishedArticle } from './types';
import { melatoninSupplements } from './melatonin-supplements';
import { magnesiumForSleep } from './magnesium-for-sleep';
import { antiSnoringDevices } from './anti-snoring-devices';
import { calciumAndVitaminDSupplements } from './calcium-and-vitamin-d-supplements';
import { glucosamineAndChondroitin } from './glucosamine-and-chondroitin';
import { doPostureCorrectorsWork } from './do-posture-correctors-work';
import { tensUnitsForBackPain } from './tens-units-for-back-pain';
import { atHomeA1cTestKits } from './at-home-a1c-test-kits';
import { redLightTherapyForNeuropathy } from './red-light-therapy-for-neuropathy';
import { topicalCreamsForNervePain } from './topical-creams-for-nerve-pain';

/** Newest first; ties keep this order. */
export const publishedArticles: PublishedArticle[] = [
  melatoninSupplements,
  calciumAndVitaminDSupplements,
  tensUnitsForBackPain,
  atHomeA1cTestKits,
  glucosamineAndChondroitin,
  topicalCreamsForNervePain,
  magnesiumForSleep,
  doPostureCorrectorsWork,
  antiSnoringDevices,
  redLightTherapyForNeuropathy,
].sort((a, b) => b.published.localeCompare(a.published));

export function articleBySlug(slug: string): PublishedArticle {
  const a = publishedArticles.find((x) => x.slug === slug);
  if (!a) throw new Error(`No published article "${slug}" (src/data/articles/index.ts)`);
  return a;
}

export const articlePath = (a: PublishedArticle) => `/reviews/${a.useCase}/${a.slug}/`;
