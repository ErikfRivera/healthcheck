/**
 * The Markdown twin (/<slug>.md) and CSV download (/<slug>.csv) of a
 * statistics page. Both render from the same StatsPage object as the HTML,
 * after the same integrity check, so the three can't disagree.
 */
import type { StatsPage, Fact } from '../data/statistics/types';
import { citeMd, sourceIndex, stripCites } from './cite';
import { checkStatsPage } from './statsCheck';
import { footer, statsCopy } from '../data/site';

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export function renderStatsMarkdown(page: StatsPage, origin: URL | undefined): string {
  checkStatsPage(page);
  const n = sourceIndex(page);
  const md = (t: string) => citeMd(t, n);
  const url = origin ? new URL(`/${page.slug}/`, origin).href : `/${page.slug}/`;
  const byId = new Map(page.themes.flatMap((t) => t.stats).map((s) => [s.id, s]));
  const out: string[] = [
    `# ${page.title}`,
    '',
    `${statsCopy.updatedLabel} ${fmt(page.updated)}. ${statsCopy.reviewNote}`,
    '',
    md(page.intro),
    '',
    `## ${statsCopy.keyHeading(page.keyword)}`,
    '',
    ...page.keyStats.map((id) => `- **${byId.get(id)!.value}**: ${md(byId.get(id)!.text)}`),
    '',
  ];
  for (const t of page.themes) {
    out.push(`## ${t.heading}`, '', md(t.answer), '');
    for (const s of t.stats) {
      out.push(`- ${md(s.text)}${s.context ? ` ${s.context}` : ''}`);
    }
    out.push('');
    if (t.chart) {
      out.push(`**${t.chart.title}** (${t.chart.sourceLine} [${n(t.chart.sourceId)}])`, '');
      out.push(`| Group | ${t.chart.unit} |`, '| --- | --- |');
      for (const b of t.chart.bars) out.push(`| ${b.label} | ${b.display} |`);
      out.push('');
    }
    if (t.table) {
      out.push(`**${t.table.caption}** [${n(t.table.sourceId)}]`, '');
      out.push(`| ${t.table.columns.join(' | ')} |`, `| ${t.table.columns.map(() => '---').join(' | ')} |`);
      for (const r of t.table.rows) out.push(`| ${r.join(' | ')} |`);
      if (t.table.note) out.push('', md(t.table.note));
      out.push('');
    }
  }
  out.push(`## ${statsCopy.conflictsHeading(page.keyword)}`, '');
  for (const c of page.conflicts) out.push(`### ${c.question}`, '', ...c.body.flatMap((p) => [md(p), '']));
  out.push(`## ${statsCopy.mythsHeading(page.keyword)}`, '', statsCopy.mythsLead, '');
  for (const m of page.myths) {
    out.push(`### “${m.claim}”`, '', `**${statsCopy.verdictLabel}: ${m.verdict}.** ${statsCopy.repeatedByLabel}: ${m.repeatedBy}.`, '', md(m.finding), '');
  }
  out.push(`## ${statsCopy.methodHeading}`, '', ...page.methodology.flatMap((p) => [md(p), '']));
  out.push(`## ${statsCopy.citeHeading}`, '', statsCopy.citeLead, '');
  out.push(statsCopy.citeLine({ title: page.title, updated: fmt(page.updated), url }), '');
  out.push(`Data: ${origin ? new URL(`/${page.slug}.csv`, origin).href : `/${page.slug}.csv`}`, '');
  out.push(`## ${statsCopy.faqHeading}`, '');
  for (const f of page.faqs) out.push(`### ${f.q}`, '', md(f.a), '');
  out.push(`## ${statsCopy.sourcesHeading}`, '');
  page.sources.forEach((s, i) => out.push(`${i + 1}. [${s.title}](${s.url}). ${s.publisher}, ${s.date}.`));
  out.push('', `## ${statsCopy.changelogHeading}`, '');
  for (const c of page.changelog) out.push(`- ${c.date}: ${c.note}`);
  out.push('', `> ${footer.disclaimer}`, '');
  return out.join('\n');
}

const csvCell = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);

/** One row per published statistic, joined to the facts and sources behind it. */
export function renderStatsCsv(page: StatsPage, origin: URL | undefined): string {
  checkStatsPage(page);
  const factById = new Map<string, Fact>(page.facts.map((f) => [f.id, f]));
  const srcById = new Map(page.sources.map((s) => [s.id, s]));
  const url = origin ? new URL(`/${page.slug}/`, origin).href : `/${page.slug}/`;
  const header = [
    'stat_id', 'theme', 'statistic', 'data_year', 'population', 'geography', 'method', 'confidence_tier',
    'source_publisher', 'source_title', 'source_url', 'verbatim_quote', 'locator', 'verified', 'caveat', 'page_url',
  ];
  const rows: string[][] = [];
  for (const t of page.themes) {
    for (const s of t.stats) {
      const facts = s.facts.map((id) => factById.get(id)!);
      const join = (fn: (f: Fact) => string) => [...new Set(facts.map(fn))].join(' | ');
      rows.push([
        s.id,
        stripCites(t.heading),
        stripCites(s.text),
        join((f) => f.dataYear),
        join((f) => f.population),
        join((f) => f.geography),
        join((f) => f.method),
        join((f) => f.tier),
        join((f) => srcById.get(f.sourceId)!.publisher),
        join((f) => srcById.get(f.sourceId)!.title),
        join((f) => srcById.get(f.sourceId)!.url),
        join((f) => f.quote),
        join((f) => f.locator),
        join((f) => f.verified),
        join((f) => f.caveat ?? ''),
        `${url}#${s.id}`,
      ]);
    }
  }
  return [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\n') + '\n';
}
