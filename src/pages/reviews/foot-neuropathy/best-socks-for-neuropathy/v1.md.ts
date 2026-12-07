import type { APIRoute } from 'astro';
import { bestSocksForNeuropathy as r } from '../../../../data/roundups/best-socks-for-neuropathy';
import { roundupPath } from '../../../../data/roundups';
import { renderRoundupMarkdown } from '../../../../utils/roundupCite';

export const GET: APIRoute = ({ site: origin }) => {
  const url = new URL(roundupPath(r), origin ?? 'https://www.healthcheck.org').href;
  return new Response(renderRoundupMarkdown(r, url), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
