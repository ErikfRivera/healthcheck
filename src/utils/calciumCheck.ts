/**
 * Build-time checks for the calcium score hub (see src/data/calcium/types.ts).
 * Runs over every hub page at once, because two of the rules (keyword
 * ownership and repeated sentences) are about pages relative to each other.
 */
import type { CalciumPage, Block, Fact, Source } from '../data/calcium/types';
import { reservedKeywords, bannedPhrases, repeatAllowlist } from '../data/calcium/keywords';
import { CITE, unbackedNumbers } from './factCheck';

interface Claim {
  where: string;
  text: string;
  facts: string[];
}

function blockClaims(b: Block, where: string): Claim[] {
  switch (b.type) {
    case 'p':
      return [{ where, text: b.text, facts: b.facts }];
    case 'callout':
      return [{ where: `${where} callout`, text: b.text, facts: b.facts }];
    case 'list':
      return b.items.map((it, i) => ({ where: `${where} item ${i + 1}`, text: it.text, facts: it.facts }));
    case 'table':
      return [
        ...b.rows.flatMap((r, i) => r.map((cell) => ({ where: `${where} table row ${i + 1}`, text: cell, facts: b.facts }))),
        ...(b.note ? [{ where: `${where} table note`, text: b.note, facts: b.facts }] : []),
        { where: `${where} table caption`, text: b.caption, facts: b.facts },
      ];
    case 'chart':
      return [
        { where: `${where} chart title`, text: b.chart.title, facts: b.chart.facts },
        ...b.chart.bars.map((bar) => ({ where: `${where} bar ${bar.label}`, text: bar.display, facts: b.chart.facts })),
      ];
    default:
      return [];
  }
}

/** Every checked piece of text on a page, with the facts that back it. */
export function pageClaims(page: CalciumPage): Claim[] {
  const id = page.slug || 'hub';
  return [
    { where: `${id} answer`, text: page.answer, facts: page.answerFacts },
    ...page.sections.flatMap((s) => s.blocks.flatMap((b) => blockClaims(b, `${id} §${s.id}`))),
    ...page.faqs.map((f) => ({ where: `${id} faq "${f.q}"`, text: f.a, facts: f.facts })),
  ];
}

/** Sources a page cites, in order of first citation, for its numbered list. */
export function pageSources(page: CalciumPage, sources: Source[]): Source[] {
  const order: string[] = [];
  const add = (id: string) => {
    if (!order.includes(id)) order.push(id);
  };
  for (const c of pageClaims(page)) for (const m of c.text.matchAll(CITE)) add(m[1]);
  for (const s of page.sections) for (const b of s.blocks) {
    if (b.type === 'table') add(b.sourceId);
    if (b.type === 'chart') add(b.chart.sourceId);
  }
  const byId = new Map(sources.map((s) => [s.id, s]));
  return order.map((id) => byId.get(id)).filter((s): s is Source => Boolean(s));
}

const norm = (s: string) =>
  s
    .replace(CITE, '')
    .toLowerCase()
    .replace(/[“”"’']/g, '')
    .replace(/\s+/g, ' ')
    .trim();

function sentences(text: string): string[] {
  return norm(text)
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.replace(/[.!?]+$/, ''))
    .filter((s) => s.split(' ').length >= 8);
}

export function checkCalciumHub(pages: CalciumPage[], facts: Fact[], sources: Source[]): void {
  const errors: string[] = [];
  const sourceIds = new Set(sources.map((s) => s.id));
  const pubYear = (id: string) => sources.find((s) => s.id === id)?.date.slice(0, 4) ?? '';
  const factById = new Map(facts.map((f) => [f.id, f]));
  const usedFacts = new Set<string>();
  const citedAnywhere = new Set<string>();

  if (factById.size !== facts.length) errors.push('duplicate fact ids');
  for (const f of facts) if (!sourceIds.has(f.sourceId)) errors.push(`fact ${f.id} names unknown source "${f.sourceId}"`);

  // Keyword ownership.
  const owner = new Map<string, string>();
  for (const r of reservedKeywords) for (const k of r.keywords) owner.set(k, r.url);
  const slugs = new Set<string>();
  for (const p of pages) {
    if (slugs.has(p.slug)) errors.push(`two pages share slug "${p.slug}"`);
    slugs.add(p.slug);
    const url = `/calcium-score/${p.slug ? `${p.slug}/` : ''}`;
    for (const k of [p.keyword, ...p.alsoTargets]) {
      const prev = owner.get(k.toLowerCase());
      if (prev && prev !== url) errors.push(`keyword "${k}" is claimed by ${url} and ${prev}`);
      owner.set(k.toLowerCase(), url);
    }
    for (const r of p.related) if (!pages.some((q) => q.slug === r)) errors.push(`${url} links unknown hub page "${r}"`);
  }

  // Facts, citations and numbers, page by page.
  const banned = bannedPhrases.map((b) => ({ b, re: new RegExp(`(^|[^a-z])${b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z]|$)`, 'i') }));
  const seen = new Map<string, string>();
  const allow = new Set(repeatAllowlist.map(norm));
  for (const p of pages) {
    const id = p.slug || 'hub';
    const pageCited = new Set<string>();
    const pageFacts = new Set<string>();
    const texts = [p.title, p.metaDescription, ...pageClaims(p).map((c) => c.text), ...p.sections.map((s) => s.heading), ...p.faqs.map((f) => f.q)];
    for (const c of pageClaims(p)) {
      for (const m of c.text.matchAll(CITE)) {
        if (!sourceIds.has(m[1])) errors.push(`${c.where} cites unknown source "${m[1]}"`);
        pageCited.add(m[1]);
        citedAnywhere.add(m[1]);
      }
      const fs = c.facts
        .map((fid) => {
          const f = factById.get(fid);
          if (!f) errors.push(`${c.where} names unknown fact "${fid}"`);
          else {
            usedFacts.add(fid);
            pageFacts.add(fid);
          }
          return f;
        })
        .filter((f): f is Fact => Boolean(f));
      const missing = unbackedNumbers(c.text, fs, pubYear);
      if (missing.length) errors.push(`${c.where}: ${missing.join(', ')} not found in the quotes of [${c.facts.join(', ')}]`);
    }
    for (const s of p.sections) for (const b of s.blocks) {
      if (b.type === 'table') pageCited.add(b.sourceId);
      if (b.type === 'chart') pageCited.add(b.chart.sourceId);
    }
    for (const sid of pageCited) citedAnywhere.add(sid);
    for (const fid of pageFacts) {
      const f = factById.get(fid)!;
      if (!pageCited.has(f.sourceId)) errors.push(`${id}: fact ${fid} is used but its source "${f.sourceId}" is not cited on the page`);
    }
    for (const t of texts) for (const { b, re } of banned) if (re.test(t)) errors.push(`${id}: banned phrase "${b}" in "${t.slice(0, 60)}…"`);
    for (const t of texts) for (const s of sentences(t)) {
      if (allow.has(s)) continue;
      const prev = seen.get(s);
      if (prev && prev !== id) errors.push(`sentence repeated on "${prev}" and "${id}": "${s.slice(0, 80)}…"`);
      seen.set(s, id);
    }
  }

  for (const f of facts) if (!usedFacts.has(f.id)) errors.push(`fact ${f.id} is never used`);
  for (const s of sources) if (!citedAnywhere.has(s.id)) errors.push(`source ${s.id} is never cited`);

  if (errors.length) throw new Error(`Calcium score hub failed its integrity check:\n  - ${errors.join('\n  - ')}`);
}
