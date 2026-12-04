/**
 * Shared settings for draft (sample-content) review pages under /reviews/.
 * Drafts are noindex and kept out of the sitemap (astro.config.mjs) until a
 * physician has reviewed them.
 */

/** The date the sample article content was last edited. Change it only when the content changes. */
export const DRAFT_UPDATED = '2026-12-04';

export const draftNotice =
  'Sample content. This review has not been medically reviewed yet, and no products have been tested. It shows how the finished review will be laid out.';
