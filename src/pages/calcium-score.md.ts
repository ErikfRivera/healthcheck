import type { APIRoute } from 'astro';
import { calciumPages } from '../data/calcium';
import { renderCalciumMarkdown } from '../utils/calciumMarkdown';

export const GET: APIRoute = ({ site }) =>
  new Response(renderCalciumMarkdown(calciumPages.find((p) => p.slug === '')!, site), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
