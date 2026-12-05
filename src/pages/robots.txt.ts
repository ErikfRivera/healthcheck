import type { APIRoute } from 'astro';

/**
 * Everyone may crawl. The AI search and user-fetch agents are named
 * explicitly so the intent survives any future per-bot rule: these are the
 * crawlers that decide whether the site can be cited in ChatGPT, Claude,
 * Perplexity, Copilot and Google's AI features. Training crawlers (GPTBot,
 * ClaudeBot, Google-Extended) are allowed deliberately — being in the
 * training data is how an assistant knows a brand without searching.
 */
const searchBots = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'DuckAssistBot',
  'Applebot',
  'MistralAI-User',
  'Amazonbot',
  'meta-externalfetcher',
];

const trainingBots = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot', 'Applebot-Extended', 'meta-externalagent'];

export const GET: APIRoute = ({ site }) => {
  /* A crawler obeys only the most specific group that names it, so the
     disallows are repeated in every group. /go/ (affiliate redirects), /api/
     and /search are reserved: nothing is served there yet. */
  const rules = ['Allow: /', 'Disallow: /go/', 'Disallow: /api/', 'Disallow: /search'];
  const group = (agents: string[]) => [...agents.map((a) => `User-agent: ${a}`), ...rules, ''];
  const body = [
    '# AI search and answer engines',
    ...group(searchBots),
    '# AI training crawlers',
    ...group(trainingBots),
    '# Everyone else',
    'User-agent: *',
    ...rules,
    '',
    `Sitemap: ${new URL('sitemap-index.xml', site)}`,
    '',
  ].join('\n');
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
