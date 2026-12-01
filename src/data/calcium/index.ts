/**
 * The calcium score hub: its pages, the shared facts database and helpers.
 * Plan: plans/calcium-score-hub.md. Types and rules: types.ts.
 */
import type { CalciumPage } from './types';
import { facts, sources } from './facts';

// Phase 1 pages are added here as they are written (plan §4).
export const calciumPages: CalciumPage[] = [];

export { facts as calciumFacts, sources as calciumSources };

export const calciumPath = (p: Pick<CalciumPage, 'slug'>) => `/calcium-score/${p.slug ? `${p.slug}/` : ''}`;

/** Pages that may be indexed and linked from the rest of the site. */
export const publishedCalciumPages = calciumPages.filter((p) => p.status === 'published');
