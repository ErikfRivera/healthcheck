/**
 * The number-in-quote check shared by every page built on a verified facts
 * database (statistics pages, the calcium score hub). A sentence passes only
 * if each number in it appears in the stored verbatim quote, or the data
 * year, of a fact it names, or is the publication year of that fact's source.
 */
import type { Fact } from '../data/statistics/types';

export const CITE = /\[src:([a-z0-9-]+)\]/g;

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
export function numbersInSource(text: string): string[] {
  const joined = text.replace(/(\d)[    ](?=\d{3}(?!\d))/g, '$1');
  return [...numbersIn(text), ...numbersIn(joined)];
}

/** Numbers the given facts vouch for. */
export function vouched(facts: Fact[], pubYear: (sourceId: string) => string): Set<string> {
  const set = new Set<string>();
  for (const f of facts) {
    for (const n of numbersInSource(`${f.quote} ${f.dataYear}`)) set.add(n);
    set.add(pubYear(f.sourceId));
  }
  return set;
}

/** Numbers in `text` that none of `facts` vouch for. */
export function unbackedNumbers(text: string, facts: Fact[], pubYear: (sourceId: string) => string): string[] {
  const ok = vouched(facts, pubYear);
  return numbersIn(text).filter((n) => !ok.has(n));
}
