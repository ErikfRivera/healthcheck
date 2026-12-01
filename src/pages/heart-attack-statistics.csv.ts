import type { APIRoute } from 'astro';
import { heartAttackStatistics } from '../data/statistics';
import { renderStatsCsv } from '../utils/statsExport';

export const GET: APIRoute = ({ site }) =>
  new Response(renderStatsCsv(heartAttackStatistics, site), {
    headers: { 'Content-Type': 'text/csv; charset=utf-8' },
  });
