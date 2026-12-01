/**
 * The verified facts database shared by every calcium score hub page.
 * One row per source passage; see src/data/statistics/types.ts (Fact) for
 * the fields. Filled in as research is verified.
 */
import type { Fact, Source } from './types';

export const facts: Fact[] = [];

export const sources: Source[] = [];
