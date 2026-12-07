import type { APIRoute } from 'astro';
import { bestDiabeticSocks as r } from '../../../../data/roundups/best-diabetic-socks';
import { roundupPath } from '../../../../data/roundups';
import { renderRoundupMarkdown } from '../../../../utils/roundupCite';

export const GET: APIRoute = ({ site: origin }) => {
  const url = new URL(roundupPath(r), origin ?? 'https://www.healthcheck.org').href;
  return new Response(renderRoundupMarkdown(r, url), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
