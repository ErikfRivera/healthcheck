import type { APIRoute, GetStaticPaths } from 'astro';
import { reviewers, type Reviewer } from '../../data/reviewers';
import { renderReviewerMarkdown } from '../../utils/markdown';

/** Markdown twin of each reviewer bio page, at /reviewers/<id>.md. */
export const getStaticPaths = (() =>
  Object.values(reviewers).map((r) => ({ params: { id: r.id }, props: { reviewer: r as Reviewer } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(renderReviewerMarkdown(props.reviewer as Reviewer), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
