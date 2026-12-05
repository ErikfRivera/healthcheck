# healthcheck.org

Astro 7 static site on Vercel. Read `README.md` for layout and `BRAND.md` before touching
styles or copy. All copy lives in `src/data/site.ts`, except each scan's full content, which
lives in `src/data/scans/<slug>.ts` (shape in `src/data/scans/types.ts`). Every statistic and
quote on a scan page must cite a source in that scan's `sources` list; the build fails on a
citation that points nowhere or a source nothing cites. Statistics pages
(`src/data/statistics/`, e.g. `/heart-attack-statistics/`) go further: every number must
appear in the stored verbatim quote of a fact it names, or the build fails (see README).

The trust pages (`/about/`, `/editorial-policy/`, `/how-we-test/` and the rest), the scoring
rubric and the affiliate disclosure live in `src/data/trust.ts`. HealthCheck is an independent
publisher: never add copy that claims a test, review or score that did not happen, and never a
house-brand product or paid placement.

`legacy/` holds the old site's crawl, the Ahrefs backlink export, and the plan for restoring
backlinked pages at their original URLs. Start with `legacy/README.md`; the task prompt is
`legacy/REBUILD_PROMPT.md`.
