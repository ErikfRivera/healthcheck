/**
 * The statistics pages. Each file holds one page's verified statistics
 * database and copy; see types.ts for the shape and the rules the build
 * enforces.
 */
import type { StatsPage } from './types';
import { heartAttackStatistics } from './heart-attack';

export const statsPages: StatsPage[] = [heartAttackStatistics];

export { heartAttackStatistics };
