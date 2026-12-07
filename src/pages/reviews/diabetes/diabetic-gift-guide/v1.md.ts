import type { APIRoute } from 'astro';
import { renderGiftGuideMarkdown } from '../../../../utils/guideMarkdown';

/** Markdown twin of /reviews/diabetes/diabetic-gift-guide/v1/. */
export const GET: APIRoute = ({ site }) =>
  new Response(renderGiftGuideMarkdown(site), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
