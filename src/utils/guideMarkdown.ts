/**
 * The Markdown twin (/reviews/diabetes/diabetic-gift-guide/v1.md) of the gift guide. It renders
 * the same object the HTML page does, so the two can't disagree.
 */
import { diabeticGiftGuide as g } from '../data/guides/diabetic-gift-guide';
import { footer } from '../data/site';

export function renderGiftGuideMarkdown(origin: URL | undefined): string {
  const abs = (path: string) => (origin ? new URL(path, origin).href : path);
  const items = [g.top, ...g.picks];
  const out: string[] = [
    `# ${g.title}`,
    '',
    g.dek,
    '',
    `*${g.kicker} · ${g.updatedLabel} · [${g.htmlLinkLabel}](${abs(`/${g.slug}/`)})*`,
    '',
    `![${g.hero.alt}](${abs(g.hero.image)})`,
    '',
    ...g.intro.flatMap((p) => [p, '']),
    `## ${g.criteria.heading}`,
    '',
    g.criteria.lead,
    '',
    ...g.criteria.rules.map((r, i) => `${i + 1}. ${r}`),
    '',
    `## ${g.quicklookHeading}`,
    '',
    `| ${g.tableColumns.join(' | ')} |`,
    `| ${g.tableColumns.map(() => '---').join(' | ')} |`,
    ...items.map((p, i) => `| ${i + 1} | ${p.label} | ${p.name} | ${p.brand} | [${p.cta.label}](${p.cta.href}) |`),
    '',
  ];
  items.forEach((p, i) => {
    out.push(`## ${i + 1}. ${p.name}`, '', `**${p.label}**`, '');
    if (i === 0) out.push(`${g.top.rating.text} · ${g.top.chips.join(' · ')}`, '');
    out.push(...p.body.flatMap((b) => [b, '']));
    if (i === 0) {
      const o = g.top.offer;
      out.push(`**${o.title}.** ${o.before}\`${o.code}\`${o.after}. ${g.top.note}`, '');
    }
    out.push(`[${p.cta.label}](${p.cta.href})`, '');
  });
  out.push(`## ${g.faqHeading}`, '', ...g.faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']));
  const b = g.bottomLine;
  out.push(
    `## ${b.heading}`,
    '',
    ...b.points.map((pt) => `- **${pt.label}:** ${pt.text}`),
    '',
    ...b.body.flatMap((p) => [p, '']),
    `[${b.cta.label}](${b.cta.href})`,
    '',
    '---',
    '',
    g.disclaimer,
    '',
    footer.disclaimer,
    '',
  );
  return out.join('\n');
}
