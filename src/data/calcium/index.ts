/**
 * The calcium score hub: its pages, the shared facts database and helpers.
 * Plan: plans/calcium-score-hub.md. Types and rules: types.ts.
 */
import type { CalciumPage } from './types';
import { facts, sources } from './facts';
import { hub } from './pages/hub';
import { zero } from './pages/zero';
import { high } from './pages/high';
import { lifeExpectancy } from './pages/life-expectancy';
import { treatment } from './pages/treatment';

/*
 * Phase 1 (plan §4). The by-age, average-60 and average-70 pages wait for the
 * MESA percentile data: it is not published as tables or equations.
 */
export const calciumPages: CalciumPage[] = [hub, zero, high, lifeExpectancy, treatment];

export { facts as calciumFacts, sources as calciumSources };

export const calciumPath = (p: Pick<CalciumPage, 'slug'>) => `/calcium-score/${p.slug ? `${p.slug}/` : ''}`;

/** Pages that may be indexed and linked from the rest of the site. */
export const publishedCalciumPages = calciumPages.filter((p) => p.status === 'published');
