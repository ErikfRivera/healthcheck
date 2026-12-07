/**
 * Citation and inline-mark helpers for roundups (src/data/roundups/). Same
 * `[src:id]` tokens as the scan and article pages; the build fails on a
 * citation that points nowhere, a source nothing cites, or a repeated id.
 */
import type { Roundup } from '../data/roundups/types';
import { idsIn, sourceIndex } from './cite';

const TOKEN = /\[src:([a-z0-9-]+)\]/g;
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Every string on the page that may carry a citation or inline mark. */
export function roundupTexts(r: Roundup): string[] {
  return [
    r.lede,
    ...r.intro,
    r.guide.lead,
    ...r.guide.points.map((p) => p.body),
    r.picksIntro.lead,
    ...r.picks.flatMap((p) => [p.summary, ...p.pros, ...p.cons, p.note ?? '']),
    r.bottomLine.body,
    ...r.bottomLine.points,
    ...r.faqs.map((f) => f.a),
  ];
}

/** Throws on unknown, unused or repeated sources; returns the citation numberer. */
export function checkRoundup(r: Roundup) {
  const n = sourceIndex(r);
  const used = idsIn(roundupTexts(r));
  for (const id of used) n(id);
  const unused = r.sources.filter((s) => !used.has(s.id));
  if (unused.length) throw new Error(`Roundup "${r.slug}" lists sources nothing cites: ${unused.map((s) => s.id).join(', ')}`);
  const ids = r.sources.map((s) => s.id);
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dupes.length) throw new Error(`Roundup "${r.slug}" repeats source ids: ${dupes.join(', ')}`);
  return n;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The slug a /reviews/ link is tracked under, e.g. "best-diabetic-socks". */
const reviewSlug = (href: string) => href.replace(/\/$/, '').split('/').pop() ?? href;

/** Prose → HTML: links, *emphasis* and numbered citation links. The text is escaped. */
export function roundupHtml(text: string, n: (id: string) => number): string {
  return esc(text)
    .replace(TOKEN, (_, id) => `<a class="rl-cite" href="#src-${n(id)}" aria-label="Source ${n(id)}">[${n(id)}]</a>`)
    .replace(LINK, (_m, label: string, href: string) => {
      if (href.startsWith('/reviews/'))
        return `<a href="${href}" data-track="internal_link_click" data-target="${reviewSlug(href)}">${label}</a>`;
      if (/^https?:/.test(href)) return `<a href="${href}" rel="noopener" target="_blank">${label}</a>`;
      return `<a href="${href}">${label}</a>`;
    })
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

/** Prose with citations and marks removed, for JSON-LD and meta tags. */
export function roundupText(text: string): string {
  return text
    .replace(TOKEN, '')
    .replace(LINK, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\s+([.,;:])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** Prose → Markdown: citations become [n], site links become absolute. */
function roundupMd(text: string, n: (id: string) => number, origin: string): string {
  return text
    .replace(TOKEN, (_, id) => `[${n(id)}]`)
    .replace(LINK, (_m, label: string, href: string) =>
      href.startsWith('#') ? label : `[${label}](${new URL(href, origin).href})`,
    );
}

/** The Markdown twin of a roundup page. */
export function renderRoundupMarkdown(r: Roundup, url: string): string {
  const n = checkRoundup(r);
  const origin = new URL('/', url).href;
  const c = (t: string) => roundupMd(t, n, origin);
  const out: string[] = [
    `# ${r.h1}`,
    '',
    `> ${r.lede}`,
    '',
    `${r.updatedLabel}. ${r.checkedLabel}. Web version: ${url}`,
    '',
    `*${r.disclosure}*`,
    '',
    `*${r.medicalNote}*`,
    '',
    ...r.intro.flatMap((p) => [c(p), '']),
    `## ${r.guide.heading}`,
    '',
    c(r.guide.lead),
    '',
    ...r.guide.points.map((p) => `- **${p.title}** ${c(p.body)}`),
    '',
    `## ${r.picksIntro.heading}`,
    '',
    c(r.picksIntro.lead),
    '',
  ];
  for (const p of r.picks) {
    out.push(`### ${p.rank}. ${p.name}`, '');
    out.push(`${p.badge.replace(/^★\s*/, '')}. Score ${p.score}/10, grade ${p.grade}.${p.price ? ` ${p.price.main}${p.price.note ? ` ${p.price.note}` : ''}.` : ''}`, '');
    out.push(c(p.summary), '');
    out.push(...p.pros.map((x) => `- Pro: ${c(x)}`), ...p.cons.map((x) => `- Con: ${c(x)}`), '');
    out.push(`[${p.cta.label}](${p.cta.href})${p.cta.paid ? ' (paid link)' : ''}`, '');
    if (p.note) out.push(`*${p.note}*`, '');
  }
  out.push(`## ${r.bottomLine.heading}`, '', c(r.bottomLine.body), '', ...r.bottomLine.points.map((x) => `- ${c(x)}`), '');
  out.push(`## ${r.faqHeading}`, '');
  for (const f of r.faqs) out.push(`### ${f.q}`, '', c(f.a), '');
  out.push('## Sources', '');
  r.sources.forEach((s, i) => out.push(`${i + 1}. ${s.publisher}. [${s.title}](${s.url}).${s.detail ? ` ${s.detail}` : ''}`));
  out.push('', r.productData, '');
  return out.join('\n');
}
