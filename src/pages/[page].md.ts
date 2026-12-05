import type { APIRoute, GetStaticPaths } from 'astro';
import { trustPages, type TrustPage } from '../data/trust';
import { renderTrustMarkdown } from '../utils/trustMarkdown';

/** Markdown twin of each trust page, at /<slug>.md. */
export const getStaticPaths = (() => trustPages.map((p) => ({ params: { page: p.slug }, props: { page: p } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(renderTrustMarkdown(props.page as TrustPage), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
