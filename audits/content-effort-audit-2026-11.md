# Content effort audit: healthcheck.org, 2026-11-28

Applies the Content Effort Audit SOP (Zyppy "Content Effort" signals plus Google QRG §3.2/§4.6.6
and the people-first content guidance) to every indexable page. The per-page sheet is
`content-effort-audit-2026-11.csv`, and `score.py` regenerates it.

**Auditor:** Claude (AI agent). **Reviewer:** pending. Per SOP §10, every gate decision and removal
below needs human sign-off. None of them has been carried out.

## 1. Scope and method

- **Pages:** 73 built, 72 audited. `/archive` is pure navigation and out of scope. The site has
  fewer than 500 URLs, so every page was audited, with no sampling.
- **Performance data:** Google Search Console via SEO Gets, 2026-08-28 to 2026-11-25. The whole
  site had 9 clicks: 7 on the homepage and 1 each on brain MRI and thyroid ultrasound. Referring
  domains come from the Ahrefs export in `legacy/targets.csv`.
- **Comparison sets (Step 5):** one web search per scan page and per city page for its primary
  GSC query, top 5 results, built by research agents. These are WebSearch results, not a true
  Google rank, so treat them as approximate.
- **Not run:** reverse-image checks. The scan, city and hub pages have no images. Archive images
  are the old site's own GIFs.

**Rulings log (calibration):**
- **R1. C4 credit for third-party synthesis.** A unique element built from third-party sources
  earns at most C4 = 1. A 2 needs HealthCheck's own data, testing, observation or interview.
  Google: "attribution or giving credit to other sources doesn't replace the need for original
  effort."
- **R2. C2 uses the page's dominant query.** For cost-intent pages, the deliverable is the price.
- **R3. C8 = 2 when every key claim carries a citation and no error was found.** Citations were
  checked for presence (the build enforces them), not re-verified figure by figure.

## 2. Grade distribution

"Before" is the live site on 2026-11-28. "After" is this branch.

| Grade | Before | After |
|---|---|---|
| A (80–100) | 0 | 0 |
| B (60–79) | 19 | 26 |
| C (40–59) | 7 | 0 |
| D (20–39) | 0 | 1 (homepage) |
| E (0–19) | 0 | 0 |
| Critical (gate failed) | 46 | 45 (archive) |

| Template | Pages | Before | After |
|---|---|---|---|
| Homepage | 1 | Critical (G2), 22 | D, 30.6 (2026-12-01) |
| Scan pages | 12 | 7 × C (47.5), 5 × B (62.5) | B, 72.5–75 |
| Florida city MRI | 12 | B, 72.5 | B, 72.5 (unchanged) |
| Hubs (`/scans/`, `/fl/mri/`) | 2 | B, 62.5 and 65 | unchanged |
| Archive (restored legacy) | 45 | Critical (G1); underlying 41 D, 4 E | unchanged, pending sign-off |

## 3. Gate failures (scaled-content risk)

- **G2, homepage. Fixed.** The live page showed "Placeholder testimonial — replace with a real
  member story" under a made-up patient quote, and an empty "Photo — an MRI suite or a patient
  consult" slot. BRAND.md §6: "Do not ship the placeholder."
- **G1, whole archive template (45 pages). Open.** The main content is copied verbatim from the
  old Heart & Stroke Health Check site, with only an archive notice added. Under the template
  rule (≥50% of pages fail a gate), this is one remediation item. It is a deliberate restore made
  for link equity (decisions of 2026-10-02), so the action set below keeps every URL serving a 200.
- **G3: pass everywhere.** No fabricated authors. The archive bylines are the real program
  dietitians.
- **G4: pass.** The city pages share 20–25% of sentences verbatim: the statewide referral and
  price-rights passages, plus table notes. That is well under the 80% threshold. Fort Myers and
  Naples are the closest pair (57% verbatim or near-verbatim) and should be reworded.

## 4. Most common low criteria (% of pages scoring 0, after)

| Criterion | % zero | Where |
|---|---|---|
| C6 Evidence of work | 67% | Archive and homepage; no page on the site has original photos or video |
| C3 Non-automatable value | 64% | Archive and homepage. Scan and city pages get 1 for compiled tables, nothing proprietary |
| C5 Beyond common facts | 64% | Archive and homepage |
| C4 First-party facts | 56% | No page has HealthCheck's own data, calls, tests or interviews |
| C7 Discussion | 55% | Archive |

**The site-wide gap is first-party evidence.** Scan and city pages are well curated, answer-first
and fully cited. The research agents found 4–8 elements on each that no top-5 result has, such as
ONCO-RADS cancer rates, MESA event rates by calcium score, and center-by-center equipment plus
cash price. All of it is synthesis of other people's data. Nothing on the site shows HealthCheck
doing the work itself.

## 5. Clicks at risk

7 of 9 organic clicks (78%) land on the homepage, which grades D after fixes (Critical before).
Every other click lands on B pages.

## 6. Changes made on this branch

| Change | Pages | Criterion |
|---|---|---|
| Hid placeholder prices and struck-through "est. national average" (`site.showPricing = false`). They were unsourced and contradicted each page's own cited cost section, e.g. DEXA showed "From $99, avg $225" over a cited $64–$432, $145 average | 12 scan pages, homepage grid, Markdown mirrors | C8 |
| Removed the placeholder testimonial, the four placeholder stats (`site.showStats = false`) and the empty photo slot | Homepage | G2, C8 |
| Added `facts.cost`, a one-line cited price range shown directly under the opening answer and first in At a glance. Most scan queries are cost queries, and the cited answer used to sit about 13th of 15 sections | 12 scan pages | C2 |
| Added a researched-how note above Sources, counted from each page's own data (sources, publishers, guideline bodies, review date) | 12 scan pages | C6 → 1 |

Each new price line reuses citations already on the page. The thyroid line uses the Healthline
range because its MDsave figure is in doubt (§7).

## 7. Action queue

**A. Needs sign-off: archive gate (G1), template-level**
1. **Rewrite (≥5 referring domains, never remove).** Add a dated HealthCheck editor's note on
   what has changed since, with sources. For example, Canada banned partially hydrogenated oils
   in 2018, the Food Guide was replaced in 2019, and the program ended in 2014. Pages:
   - `/page/different-types-fat` (18)
   - `/story/health-check-exit` (10)
   - `/page/helping-you-eat-well` (8)
   - `/faq` (6)
   - `/page/nutrient-criteria-grocery-0` (6)
   - `/story/health-check-media` (5)
2. **Consolidate.** `/page/nutrient-criteria-grocery` is byte-identical to `-grocery-0`. 301 it
   there.
3. **Noindex,follow the other 38 archive pages.** Keep them serving a 200 at the original path so
   the backlinks still resolve. They have 1–3 referring domains and no clicks in 90 days. The
   trade-off: Google eventually treats links on long-noindexed pages like nofollow. With 1–3
   domains each, the equity at stake is small.
   - `/page/canadas-food-guide` is also inaccurate: it describes the superseded 2007 guide.

**B. Homepage rewrite. Done 2026-12-01 (see §10); owner to confirm the new copy**

These claims remain live and unbacked:
- "500+ Partner imaging centers": hidden now, but "Choose a partner imaging center from our
  network" is still in How it works. The city pages say "HealthCheck has no partners in these
  cities."
- A physician-reviewed questionnaire, 72-hour radiologist reads, a money-back guarantee, and
  "connects you with trusted imaging centers near you". The finder has no provider network behind
  it.

Either substantiate these or reword them to what exists today: sourced guides and Florida MRI
price data.

**C. Accuracy items to verify. Thyroid and blood panel done 2026-12-01 (see §10)**
- **Thyroid ultrasound.** Its MDsave source has the same URL and figures as the abdominal
  ultrasound page ($116–$495, $220 average) under a different title. One of the two is wrong.
- **Comprehensive blood panel.** Statin evidence is given as 18 trials / 85,816 people in one
  place and 12 trials / 76,498 in another. These are probably different USPSTF outcomes. Label
  each.
- **Florida pages.** The README spot-check is still open, including population figures taken from
  search snippets.

**D. Improve: scan and city pages (B → A needs first-party work)**
1. ~~Name a physician reviewer with a bio page.~~ Done on 2026-11-28: Angel Rivera, MD, credited on
   all 12 scan pages, with a bio page and `reviewedBy` in the JSON-LD. Review date 2026-11-27. Still open:
   verifiable license, board and training details, a headshot, and a specialist reviewer for the
   imaging pages (his listed specialty is psychiatry).
2. Run a first-party price survey: call the centers listed on the city pages and a sample per
   scan, then publish the date, method and count. Each city page already tells readers to "call
   ahead". Do it for them.
3. Add original media: a redacted sample report, and photos of a real scanner or suite.
4. City pages:
   - Add phone numbers.
   - Add the top-ranking centers that are missing: Stand Up MRI of Fort Lauderdale, Saint Pete
     MRI, MRI Associates of Sarasota, Stand-Up MRI of SW Florida.
   - ~~Reword the number-swapped sentences shared by Fort Myers and Naples.~~ Done 2026-12-01 (Naples).
5. Scan pages, intent gaps from the comparison sets:
   - ~~"ct angiography cost" covers all CT angiography, but our page is coronary-only.~~ Done 2026-12-01:
     retitled "Coronary CT angiography", with a sourced FAQ saying other CT angiograms are different exams.
   - "comprehensive blood panel" returns CMP pages.
   - The multi-cancer page covers Galleri only.
6. ~~`/scans/`: add a cost column from `facts.cost`.~~ Done 2026-12-01.

## 8. Content-ops recommendations
- **Pre-publish gate (SOP Step 0).** Run the five questions on every new page. Require a
  methodology note and at least one first-party element before a page ships.
- **Ban placeholder copy on `main`.** Keep placeholder content behind flags (`showPricing`,
  `showStats`, `testimonial: null`) so it cannot reach production again.

## 9. Re-audit
- Re-score the homepage after the copy rewrite.
- Check GSC for the scan pages at 28 and 90 days after deploy, 2026-12-26 and 2027-02-26.
- Re-audit quarterly. Volume is too low for the top-20% rule to mean much yet.
- Note: `/carnivore-diet/` and `/stillman-diet/` show in 16-month GSC history and return 404. They
  are not indexable, so they are out of scope.

## 10. Re-audit pass, 2026-12-01

Worked the open items in §7 that need no owner input and no first-party material. `score.py`
regenerates the CSV with the new "after" scores.

| Change | Page(s) | Criterion | Score |
|---|---|---|---|
| Removed every homepage claim with nothing behind it: booking ("Book a scan", "Peace of mind is bookable"), partner network, physician questionnaire, 72-hour reads, money-back guarantee, "the price is the price", HSA/FSA. Steps now follow the reader's task: who the scan is for, the published price, taking it to your doctor. The guarantees became editorial standards that are true of every page. The FAQ says plainly that HealthCheck does not take bookings. The CTA reads "Compare scans" and points to `/scans/`. The footer disclaimer and the Organization description (`siteSummary`) now say HealthCheck does not perform, sell or book scans | `/`, every page's nav, CTA band and footer, `/llms.txt` | C1 1→2, C8 0→1 | 22.2 → 30.6 (D) |
| Verified the MDsave source in a browser. It is one "Ultrasound (one body area)" listing that covers thyroid, abdomen and other areas. Range corrected from $116–$495 to $116–$486. Source titles fixed on both pages. The thyroid At a glance price now uses MDsave. | thyroid and abdominal ultrasound | C8 1→2 (thyroid) | 72.5 → 75 |
| Checked against the USPSTF statement: heart attacks = 12 trials, 76,498 people (RR 0.67); all-cause mortality = 18 trials, 85,816 people (RR 0.92). The accuracy paragraph had paired the heart-attack figure with the mortality trial count. It also credited diabetes screening's Grade B to statins. Both fixed and labeled. | comprehensive blood panel | C8 1→2 | 72.5 → 75 |
| Retitled "Coronary CT angiography". Added an FAQ, sourced to RadiologyInfo, saying CT angiograms of other body areas are separate exams and the page's prices don't apply to them | CT angiography | C1/C5 intent | unchanged |
| Reworded the six number-swapped Naples sentences and FAQ answers. Added two comparisons computed from the page's own cited figures: hospital low end ≈ 3× the cheapest freestanding price, and NCH medians vs the $614 MDsave average | `/fl/mri/naples/` | G4 margin | unchanged |
| Added a published self-pay price column to the comparison table, from each page's cited `facts.cost` | `/scans/` + Markdown twin | C2 | unchanged |

`updated` moved to 2026-12-01 on the five pages whose content changed. The medical review date
(2026-11-27) did not move: the reviewer has not seen these edits.

### Still open

No page reaches grade A. That takes first-party evidence (C3, C4, C6), and an AI agent can't
produce it honestly. The fixes, in order of reach:
1. **Price survey (C4, C6).** Call the centers on the 12 city pages and a sample per scan.
   Publish the date, method and count. This one survey moves 24 pages.
2. **Original media (C6).** A redacted sample report per modality, and real photos of a scanner or
   suite (`why.photo`).
3. **Reviewer.** Add an imaging specialist for the radiology pages, with verifiable license and
   board details.
4. **Archive gate (§7A).** Needs sign-off: 6 editor's notes, a 301 for the duplicate grocery
   page, and noindex,follow on 38 pages. None of it has been done.
5. **Multi-cancer page.** It covers Galleri only. Adding the other MCED tests needs sourced
   research.
6. **Florida spot-check (§7C).** Still open.
