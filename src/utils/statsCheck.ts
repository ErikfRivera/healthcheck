/**
 * Build-time integrity checks for a statistics page (see
 * src/data/statistics/types.ts). Any failure throws, so the page cannot be
 * built with a number that is not in its source's stored quote, a citation
 * that points nowhere, or a source or fact that nothing uses.
 */
import type { StatsPage, Fact } from '../data/statistics/types';

const CITE = /\[src:([a-z0-9-]+)\]/g;

/** Numbers in a string, commas removed: "805,000 in 2021" → ["805000", "2021"]. */
export function numbersIn(text: string): string[] {
  const clean = text
    .replace(CITE, '')
    .replace(/·/g, '.')
    // "9.3 million" and "9 300 000" are the same number.
    .replace(/(\d+(?:\.\d+)?) million\b/g, (_, n: string) => String(Math.round(Number(n) * 1e6)));
  return [...clean.matchAll(/\d[\d,]*(?:\.\d+)?/g)].map((m) => m[0].replace(/,(?=\d{3}\b)/g, '').replace(/,$/, ''));
}

/**
 * Numbers a source passage contains. Sources print thousands with commas,
 * spaces or thin spaces ("605 000"), so both readings are kept: the digit
 * groups joined and taken apart.
 */
function numbersInSource(text: string): string[] {
  const joined = text.replace(/(\d)[ \u00a0\u2009\u202f](?=\d{3}(?!\d))/g, '$1');
  return [...numbersIn(text), ...numbersIn(joined)];
}

/** Every piece of prose on the page, each paired with the facts that back it. */
export function claims(page: StatsPage): { where: string; text: string; facts: string[] }[] {
  const out: { where: string; text: string; facts: string[] }[] = [];
  out.push({ where: 'intro', text: page.intro, facts: page.introFacts });
  for (const t of page.themes) {
    out.push({ where: `${t.id} answer`, text: t.answer, facts: t.answerFacts });
    for (const s of t.stats) {
      out.push({ where: s.id, text: s.text, facts: s.facts });
      if (s.value) out.push({ where: `${s.id} value`, text: s.value, facts: s.facts });
    }
    if (t.chart) {
      const c = t.chart;
      out.push({ where: `${c.id} title`, text: c.title, facts: c.facts });
      for (const b of c.bars) out.push({ where: `${c.id} bar ${b.label}`, text: b.display, facts: c.facts });
    }
    if (t.table) {
      const tb = t.table;
      tb.rows.forEach((r, i) =>
        r.forEach((cell) => out.push({ where: `${t.id} table row ${i + 1}`, text: cell, facts: tb.facts })),
      );
      if (tb.note) out.push({ where: `${t.id} table note`, text: tb.note, facts: tb.facts });
    }
  }
  for (const c of page.conflicts) c.body.forEach((p) => out.push({ where: c.id, text: p, facts: c.facts }));
  for (const m of page.myths) {
    out.push({ where: m.id, text: m.finding, facts: m.facts });
  }
  for (const f of page.faqs) out.push({ where: `faq "${f.q}"`, text: f.a, facts: f.facts });
  return out;
}

/**
 * Numbers a fact may vouch for: those in its quote and its data year, plus
 * the publication year of its source, so a sentence can name the edition it
 * cites ("the 2026 Statistical Update").
 */
function vouched(facts: Fact[], pubYear: (sourceId: string) => string): Set<string> {
  const set = new Set<string>();
  for (const f of facts) {
    for (const n of numbersInSource(`${f.quote} ${f.dataYear}`)) set.add(n);
    set.add(pubYear(f.sourceId));
  }
  return set;
}

/** Throws with every problem found, or returns quietly. */
export function checkStatsPage(page: StatsPage): void {
  const errors: string[] = [];
  const sourceIds = new Set(page.sources.map((s) => s.id));
  const pubYear = (id: string) => page.sources.find((s) => s.id === id)?.date.slice(0, 4) ?? '';
  const factById = new Map(page.facts.map((f) => [f.id, f]));
  const usedFacts = new Set<string>();
  const citedSources = new Set<string>();

  if (factById.size !== page.facts.length) errors.push('duplicate fact ids');

  for (const f of page.facts) {
    if (!sourceIds.has(f.sourceId)) errors.push(`fact ${f.id} names unknown source "${f.sourceId}"`);
    if (f.tier === 'X') errors.push(`fact ${f.id} is tier X (untraceable) and cannot back a statement`);
  }

  const lineIds = new Set<string>();
  for (const t of page.themes) for (const s of t.stats) {
    if (lineIds.has(s.id)) errors.push(`duplicate stat id ${s.id}`);
    lineIds.add(s.id);
  }
  for (const id of page.keyStats) if (!lineIds.has(id)) errors.push(`keyStats names unknown stat ${id}`);

  const scanCites = (text: string, where: string) => {
    for (const m of text.matchAll(CITE)) {
      if (!sourceIds.has(m[1])) errors.push(`${where} cites unknown source "${m[1]}"`);
      citedSources.add(m[1]);
    }
  };

  for (const c of claims(page)) {
    scanCites(c.text, c.where);
    const facts = c.facts.map((id) => {
      const f = factById.get(id);
      if (!f) errors.push(`${c.where} names unknown fact "${id}"`);
      else usedFacts.add(id);
      return f;
    }).filter((f): f is Fact => Boolean(f));
    const ok = vouched(facts, pubYear);
    const missing = numbersIn(c.text).filter((n) => !ok.has(n));
    if (missing.length) {
      errors.push(`${c.where}: ${missing.join(', ')} not found in the quotes of [${c.facts.join(', ')}]`);
    }
  }
  for (const t of page.themes) {
    if (t.chart) citedSources.add(t.chart.sourceId);
    if (t.table) citedSources.add(t.table.sourceId);
  }
  page.methodology.forEach((p, i) => scanCites(p, `methodology ${i + 1}`));
  // A myth's claim is the text under test, so its numbers are not held to
  // the facts; the finding beneath it is.
  page.myths.forEach((m) => scanCites(m.claim, `${m.id} claim`));
  // A fact's own source counts as cited only through a sentence that uses it.
  for (const id of usedFacts) {
    const f = factById.get(id)!;
    if (!citedSources.has(f.sourceId)) {
      errors.push(`fact ${id} is used but its source "${f.sourceId}" is never cited inline`);
    }
  }

  for (const f of page.facts) if (!usedFacts.has(f.id)) errors.push(`fact ${f.id} is never used`);
  for (const s of page.sources) if (!citedSources.has(s.id)) errors.push(`source ${s.id} is never cited`);

  if (errors.length) {
    throw new Error(`Statistics page "${page.slug}" failed its integrity check:\n  - ${errors.join('\n  - ')}`);
  }
}
