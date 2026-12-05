/** Markdown twin of a trust page (src/data/trust.ts), at /<slug>.md. */
import { footer } from '../data/site';
import { trustCopy, type Block, type TrustPage } from '../data/trust';

const cell = (s: string) => s.replace(/\|/g, '\\|');

function block(b: Block): string {
  if ('p' in b) return b.p;
  if ('list' in b) return b.list.map((l, i) => `${b.ordered ? `${i + 1}.` : '-'} ${l}`).join('\n');
  const { columns, rows } = b.table;
  return [`| ${columns.join(' | ')} |`, `| ${columns.map(() => '---').join(' | ')} |`, ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`)].join('\n');
}

export function renderTrustMarkdown(page: TrustPage): string {
  return [
    `# ${page.title}`,
    '',
    `*${trustCopy.updatedLabel} ${page.updated}.*`,
    '',
    page.deck,
    '',
    ...page.sections.flatMap((s) => [`## ${s.heading}`, '', s.blocks.map(block).join('\n\n'), '']),
    '---',
    '',
    footer.disclaimer,
    '',
  ].join('\n');
}
