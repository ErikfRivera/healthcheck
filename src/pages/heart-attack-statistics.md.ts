import type { APIRoute } from 'astro';
import { heartAttackStatistics } from '../data/statistics';
import { renderStatsMarkdown } from '../utils/statsExport';

export const GET: APIRoute = ({ site }) =>
  new Response(renderStatsMarkdown(heartAttackStatistics, site), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
