import type { APIRoute, GetStaticPaths } from 'astro';
import { calciumPages } from '../../data/calcium';
import { renderCalciumMarkdown } from '../../utils/calciumMarkdown';

export const getStaticPaths: GetStaticPaths = () =>
  calciumPages.filter((p) => p.slug).map((page) => ({ params: { slug: page.slug }, props: { page } }));

export const GET: APIRoute = ({ props, site }) =>
  new Response(renderCalciumMarkdown(props.page, site), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
