/**
 * Markdown twin of a calcium score hub page (/calcium-score.md,
 * /calcium-score/<slug>.md), rendered from the same data as the HTML after
 * the same hub-wide check.
 */
import type { CalciumPage } from '../data/calcium/types';
import { calciumPages, calciumFacts, calciumSources, calciumPath } from '../data/calcium';
import { checkCalciumHub, pageSources } from './calciumCheck';
import { citeMd } from './cite';
import { calciumCopy, footer } from '../data/site';

export function renderCalciumMarkdown(page: CalciumPage, origin: URL | undefined): string {
  checkCalciumHub(calciumPages, calciumFacts, calciumSources);
  const sources = pageSources(page, calciumSources);
  const idx = new Map(sources.map((s, i) => [s.id, i + 1]));
  const n = (id: string) => idx.get(id)!;
  const md = (t: string) => citeMd(t, n);
  const abs = (p: string) => (origin ? new URL(p, origin).href : p);
  const out: string[] = [`# ${page.title}`, ''];
  if (page.status === 'draft') out.push(`> ${calciumCopy.draftBanner}`, '');
  out.push(`${calciumCopy.updatedLabel} ${page.updated}. ${page.reviewedBy ? `${calciumCopy.reviewedBy} ${page.reviewedBy.reviewer}, ${page.reviewedBy.date}.` : calciumCopy.notReviewed}`, '');
  out.push(md(page.answer), '');
  for (const s of page.sections) {
    out.push(`## ${s.heading}`, '');
    for (const b of s.blocks) {
      if (b.type === 'p') out.push(md(b.text), '');
      if (b.type === 'callout') out.push(`**${b.label}** ${md(b.text)}`, '');
      if (b.type === 'list') out.push(...b.items.map((it, i) => `${b.ordered ? `${i + 1}.` : '-'} ${md(it.text)}`), '');
      if (b.type === 'table') {
        out.push(`**${b.caption}** [${n(b.sourceId)}]`, '', `| ${b.columns.join(' | ')} |`, `| ${b.columns.map(() => '---').join(' | ')} |`);
        out.push(...b.rows.map((r) => `| ${r.map(md).join(' | ')} |`), '');
        if (b.note) out.push(md(b.note), '');
      }
      if (b.type === 'chart') {
        const c = b.chart;
        out.push(`**${c.title}** (${c.sourceLine} [${n(c.sourceId)}])`, '', `| Group | ${c.unit} |`, '| --- | --- |');
        out.push(...c.bars.map((x) => `| ${x.label} | ${x.display} |`), '');
      }
    }
  }
  if (page.faqs.length) {
    out.push(`## ${calciumCopy.faqHeading}`, '');
    for (const f of page.faqs) out.push(`### ${f.q}`, '', md(f.a), '');
  }
  const related = page.related.map((slug) => calciumPages.find((p) => p.slug === slug)!).filter((p) => page.status === 'draft' || p.status === 'published');
  if (related.length) out.push(`## ${calciumCopy.relatedHeading}`, '', ...related.map((p) => `- [${p.title}](${abs(calciumPath(p))})`), '');
  out.push(`## ${calciumCopy.howWeKnowHeading}`, '', calciumCopy.conflict, '');
  sources.forEach((s, i) => out.push(`${i + 1}. [${s.title}](${s.url}). ${s.publisher}, ${s.date}.`));
  out.push('', `> ${footer.disclaimer}`, '');
  return out.join('\n');
}
