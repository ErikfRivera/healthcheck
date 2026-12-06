/**
 * Citation helpers for published articles (src/data/articles/). Same
 * `[src:id]` tokens as the scan pages; the build fails on a citation that
 * points nowhere or a source nothing cites.
 */
import { fixedHeadings, type PublishedArticle } from '../data/articles/types';
import { citeMd, idsIn, sourceIndex, stripCites } from './cite';

/** Every string on the page that may carry a citation. */
export function articleTexts(a: PublishedArticle): string[] {
  return [
    a.answer,
    a.doctor,
    a.cost,
    ...a.takeaways,
    ...a.atAGlance.map((r) => r.value),
    ...a.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? []), ...(s.table ? s.table.rows.flat() : [])]),
    ...a.whoFor,
    ...a.notFor,
    ...a.faqs.map((f) => f.a),
  ];
}

/** Throws on unknown or unused sources; returns the citation numberer. */
export function checkArticle(a: PublishedArticle) {
  const n = sourceIndex(a);
  const used = idsIn(articleTexts(a), (a.quotes ?? []).map((q) => q.sourceId));
  for (const id of used) n(id);
  const unused = a.sources.filter((s) => !used.has(s.id));
  if (unused.length) throw new Error(`Article "${a.slug}" lists sources nothing cites: ${unused.map((s) => s.id).join(', ')}`);
  const ids = a.sources.map((s) => s.id);
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dupes.length) throw new Error(`Article "${a.slug}" repeats source ids: ${dupes.join(', ')}`);
  return n;
}

const fmtLong = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/** The Markdown twin of an article page. */
export function renderArticleMarkdown(a: PublishedArticle, url: string, siteName: string): string {
  const n = checkArticle(a);
  const c = (t: string) => citeMd(t, n);
  const out: string[] = [
    `# ${a.question}`,
    '',
    `> ${c(a.answer)}`,
    '',
    `By the ${siteName} editorial team. Updated ${fmtLong(a.updated)}. Web version: ${url}`,
    '',
    '## Key takeaways',
    '',
    ...a.takeaways.map((t) => `- ${c(t)}`),
    '',
    `## ${a.title} at a glance`,
    '',
    '| | |',
    '| --- | --- |',
    ...a.atAGlance.map((r) => `| ${r.label} | ${c(r.value).replace(/\|/g, '\\|')} |`),
    '',
  ];
  for (const s of a.sections) {
    out.push(`## ${s.heading}`, '', ...s.paragraphs.flatMap((p) => [c(p), '']));
    if (s.bullets) out.push(...s.bullets.map((b) => `- ${c(b)}`), '');
    if (s.table) {
      out.push(`*${s.table.caption}*`, '', `| ${s.table.columns.join(' | ')} |`, `| ${s.table.columns.map(() => '---').join(' | ')} |`);
      out.push(...s.table.rows.map((r) => `| ${r.map((x) => c(x).replace(/\|/g, '\\|')).join(' | ')} |`), '');
    }
  }
  const h = fixedHeadings(a);
  if (a.quotes?.length) {
    out.push(`## ${h.quotes}`, '');
    for (const q of a.quotes) out.push(`> “${q.text}” — ${q.attribution} [${n(q.sourceId)}]`, '');
  }
  out.push(`## ${h.whoFor}`, '', ...a.whoFor.map((t) => `- ${c(t)}`), '');
  out.push(`## ${h.notFor}`, '', ...a.notFor.map((t) => `- ${c(t)}`), '');
  out.push(`## ${h.doctor}`, '', c(a.doctor), '');
  out.push(`## ${h.cost}`, '', c(a.cost), '');
  out.push(`## ${h.faq}`, '');
  for (const f of a.faqs) out.push(`### ${f.q}`, '', c(f.a), '');
  out.push(`## ${h.sources}`, '');
  a.sources.forEach((s, i) => out.push(`${i + 1}. ${s.publisher}. [${s.title}](${s.url}). ${s.date}.`));
  out.push('');
  return out.join('\n');
}

export { stripCites };
