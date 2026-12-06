/** Markdown twin of a condition page, /reviews/<condition>.md. */
import type { APIRoute, GetStaticPaths } from 'astro';
import { useCases, shownItems, toCard } from '../../data/reviews/catalog';
import { useCaseIntros } from '../../data/reviews/articles';
import { stripCites } from '../../utils/cite';

export const getStaticPaths: GetStaticPaths = () => useCases.map((useCase) => ({ params: { usecase: useCase.slug }, props: { useCase } }));

export const GET: APIRoute = ({ props }) => {
  const u = props.useCase as (typeof useCases)[number];
  const intro = useCaseIntros[u.slug];
  const lines = shownItems(u).map((i) => {
    const c = toCard(i);
    const when = c.review.kind === 'reviewed' ? `medically reviewed ${c.review.date}` : c.review.kind === 'editorial' ? `updated ${c.review.date}` : '';
    return `- [${c.title}](${c.href!.replace(/\/$/, '.md')}): ${stripCites(c.dek)}${when ? ` (${when})` : ''}`;
  });
  const body = [`# ${intro.question}`, '', `> ${intro.answer}`, '', `## ${u.name} guides and reviews`, '', ...lines, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
