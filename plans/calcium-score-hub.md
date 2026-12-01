# Calcium Score Hub: build plan

**Status:** 2026-12-01. Phase 1 partly built as drafts (noindexed): `/calcium-score/`, `/zero/`, `/high/`,
`/life-expectancy/`, `/treatment/`. **Blocked:** the percentile calculator and the by-age, average-60 and average-70
pages. Research found that MESA's 45–84 reference percentiles are not published as tables or equations, the 75+
percentiles exist only as a figure, and the 30–45 tables need reuse clearance (see `research/calcium-score/README.md`).
Next step: request the data or permission from the MESA Coordinating Center and the 30–45 and 75+ authors.
**Goal:** Make healthcheck.org the most useful source on the web for anyone who is getting, or has just got, a coronary
artery calcium (CAC) score. Win on work nobody else has done, not on word count.

---

## 1. Why this, why now

### Demand

Ahrefs, US, 2026-12-01. Volume is monthly searches, KD is keyword difficulty, TP is traffic potential.

| Cluster | Keyword | Volume | KD |
|---|---|---|---|
| Head | calcium score test | 37,000 | 28 |
| | coronary calcium score | 13,000 | 36 |
| | calcium score | 11,000 | 36 |
| | ct calcium score | 9,200 | 30 |
| By age | calcium score by age | 6,500 | 7 |
| | average calcium score 60 year old | 6,100 | 0 |
| | average calcium score 70 year old | 4,800 | 0 |
| | normal calcium score by age | 1,700 | 7 |
| | age calcium score chart | 1,500 | 5 |
| | average calcium score 50 / 65 year old | 600 / 300 | n/a |
| After the result | what is the treatment for a high calcium score | 1,500 | 4 |
| | agatston calcium score | 1,400 | 8 |
| | life expectancy with high calcium score | 1,200 | 0 |
| | calcium score test results | 700 | 31 |
| | high calcium score | 600 | 1 |
| | widowmaker calcium score | 450 | 2 |
| | can you lower your calcium score / how to lower | 400 / 350 | 1 / 13 |
| | life expectancy with calcium score 1000 | 300 | 0 |
| | calcium score of 0 | 250 | 1 |
| | is a high calcium score a death sentence | 250 | 1 |
| Cost and access | calcium score test near me | 2,000 | 2 |
| | heart scan near me | 1,300 | 0 |
| | $49 heart scan near me | 700 | 0 |
| | coronary calcium scan cost (TP 9,100) | 500 | 4 |
| | calcium score test cost | 450 | 3 |
| | ct coronary calcium score cpt code | 350 | 1 |
| | elevated calcium score icd 10 | 250 | 0 |
| Comparison | cleerly heart scan | 1,700 | 0 |
| | heart calcium scan controversy | 450 | 3 |
| | mesa calcium score | 200 | 4 |
| Local | heart scan houston / okc / los angeles; calcium score test in Atlanta-area suburbs | 70–150 each | — |

### The ranking pages are weak where the demand is easiest

- **"calcium score by age":**
  - #2 is a Texas clinic blog: DR 13, 0 referring domains, about 6,300 visits a month.
  - #5 is a scan seller (DR 42), #7 a wellness brand (DR 50), #8 a clinic page (DR 40).
  - Only MESA (#4) has the underlying data, and its page is a bare researcher tool with no explanation.
- **"calcium score test":** Cleveland Clinic, AHA and Mayo (DR 91–92). This is a long-term target; we earn it through
  the spokes and links, not by attacking it head-on.
- **"coronary calcium scan cost":** AHA, GoodRx (DR 85, 23 referring domains), UCHealth, and a Dallas clinic at DR 27.
  None has a national price dataset.

### Our own evidence

- `/scans/coronary-calcium-ct/` already exists and is fully sourced.
- `/heart-attack-statistics/` gives us a sourced statistics base and the number-in-quote build check to reuse.
- dexascans.com shows that this portfolio's city pages earn clicks (Miami: 100 clicks and 7,894 impressions in the last
  90 days).

---

## 2. The thesis: information gain comes from work, not words

Every page in the hub must contain at least one thing a reader cannot get from the current top 10. We have nine sources
of that, ranked by how hard they are for a competitor to copy:

| # | Asset | Why nobody else has it | Effort |
|---|---|---|---|
| A | **National CAC price survey.** Phone calls plus hospital price-transparency files. | Takes hundreds of calls and file parsing; first-party data. | High |
| B | **Percentile calculator for ages 30–84+.** Combines MESA (45–84), the harmonized young-adult percentiles (30–45) and the ARIC/MESA 75+ values. | Competitors link to MESA's tool or copy one chart. Nobody joins the three or explains the output. | Medium |
| C | **"What your score means" outcome tables.** Event rates, mortality and statin number-needed-to-treat by score band, from the primary studies. | Exists only in separate journal tables. | Medium |
| D | **State coverage law tracker.** Which states require insurers to cover the scan, with statute text. | Scattered across legislature sites; not compiled anywhere we found. | Medium |
| E | **Annotated real reports.** 3–5 consented, redacted CAC reports, explained line by line. | Requires real patients and consent. | Medium |
| F | **Expert interviews.** Two cardiologists and one cardiac radiologist, on the record, with named quotes. | Requires access and time. | Medium |
| G | **Consented case files.** People who got a score, what it was, what they and their doctor did next. | Requires real people. | Medium |
| H | **Original charts generated from the models.** For example, the share of people your age with a score of 0, by sex and race. | New visualizations from public models. | Low |
| I | **Original photography.** A scanner suite and a report on screen, desaturated per BRAND.md §5. | Requires a site visit. | Low |

A page that has none of A–I does not ship.

---

## 3. The information-gain assets in detail

### A. National CAC price survey (the flagship)

- **What:**
  - Self-pay price for a CAC scan (CPT 75571) at a defined sample of facilities in the top 50 US metros: hospitals,
    independent imaging centers, and the "$49 heart scan" hospital programs.
  - What the price includes: radiologist read, percentile on the report, a copy of the images.
  - Whether a doctor's order is needed, wait time, how fast results come back, and whether CT angiography can be added
    the same day.
- **Method:**
  1. **Hospital price-transparency files.** Federal rules require hospitals to publish machine-readable price files.
     Extract the cash price and the minimum and maximum negotiated rates for CPT 75571 from each sample hospital.
     Record the file URL, file date and row.
  2. **Phone survey (mystery shop).** Two callers per metro use a fixed script: "I'm paying myself. What's the total
     price for a coronary calcium score, and what's included?" Log the date, the time, who answered (role, not name)
     and the answers. Target n ≥ 300 facilities; publish the n.
  3. **Published prices.** Capture facility web pages with the price and an archive link.
  4. **Reconcile.** Where the file, the phone answer and the web price disagree, publish all of them. The gap between
     the posted file price and what the front desk quotes is itself a finding.
- **Output:**
  - `/calcium-score/cost/` with a national median, a range and metro tables.
  - A downloadable dataset (CSV with Dataset JSON-LD).
  - A methodology page.
  - One press release: "What a heart scan costs in 50 US cities".
  - It also feeds the local pages (§4, phase 3).
- **Refresh:** quarterly for the 50-metro table; promo programs monthly.
- **Rules:**
  - No price is shown without a source and a date.
  - Promo prices are labelled as promotions.
  - Our own marketplace prices are never mixed into survey results.

### B. CAC percentile calculator, ages 30 to 84+

- **Inputs:** age, sex, race or ethnicity (where the model uses it), and the CAC score.
- **Outputs:**
  - The percentile.
  - The chance of having any calcium at that age.
  - The 25th, 50th, 75th and 90th percentile scores for that age group.
  - A plain-language sentence, with the caveat MESA itself states: a percentile shows standing relative to peers, not
    risk on its own.
- **Data:**
  - Ages 45–84: McClelland et al., *Circulation* 2006, the model behind MESA's
    [CAC reference tool](https://mesa-nhlbi.org/node/51).
  - Ages 30–45: the harmonized percentiles from CARDIA, MESA and other cohorts (Javaid et al., 2022)
    ([PMC9179003](https://pmc.ncbi.nlm.nih.gov/articles/PMC9179003)).
  - Ages 75+: the ARIC/MESA older-adult percentiles (2023–2024), which put the 75th percentile higher for older Black
    adults, especially women, than older thresholds.
- **Before building:**
  - Get the published coefficients or tables, not values scraped from MESA's tool.
  - If coefficients aren't published, ask the MESA Coordinating Center (University of Washington) for written
    permission or the coefficients.
  - Same for the young-adult tool.
- **Validation:**
  - 60 test cases (each age band, sex and race) must match MESA's own tool, or the published tables, to the integer
    percentile.
  - The test cases live in the repo and run in CI.
  - A cardiologist signs off.
- **Ships as:**
  - A server-rendered percentile table, crawlable and usable without JavaScript.
  - A small vanilla-JS island for the calculator; no framework.
  - An HTML results sentence that can be shared and quoted.
- **Second calculator (phase 2):** the MESA 10-year coronary heart disease risk score with CAC (McClelland et al.,
  *JACC* 2015). Adding CAC raised the C-statistic from 0.75 to 0.80
  ([PubMed 26449133](https://pubmed.ncbi.nlm.nih.gov/26449133/)). Same rules: published equation, permission if
  needed, test cases against MESA's own calculator.

### C. "What your score means" outcome tables

Every figure goes into the facts database with a verbatim quote, the same way as `/heart-attack-statistics/`.

- **10-year event rates by CAC band, sex, age and race:** MESA, Budoff et al., *Eur Heart J* 2018. Already in our facts
  database.
- **Scores of 1,000 or more:**
  - CAC Consortium, Peng et al., *JACC: Cardiovascular Imaging* 2020: 66,636 people followed for a mean of 12.3 years.
  - Compared with a score of 0, risk was 6.79 times for coronary death, 5.04 times for cardiovascular death and
    2.89 times for death from any cause.
  - The study found no plateau in risk as scores rise
    ([PMC6745300](https://pmc.ncbi.nlm.nih.gov/articles/PMC6745300)).
- **Statin benefit by score:**
  - Mitchell et al., *JACC* 2018, 13,644 patients.
  - Statin use was associated with fewer major cardiovascular events only when calcium was present (adjusted
    subhazard ratio 0.76).
  - Number needed to treat over 10 years: 100 for CAC 1–100, 12 for CAC above 100. No detectable benefit at CAC 0.
  - Present it alongside MESA's Mortensen et al. 2018 numbers, which differ (87 at CAC 0, 19 above 100), and explain
    why.
- **Mortality by score for "life expectancy" searches:** CAC Consortium all-cause mortality by band.
  - **Framing rule:** relative risk and absolute event rates, never a "years left" number. No study gives life
    expectancy by score, and we say so plainly. That honest answer is itself the information gain against pages
    that invent one.
- **Guideline actions by band:** ACC/AHA 2019 (already in our facts database) and the 2026 AHA/ACC cholesterol
  guideline. Check what changed for CAC in 2026.

### D. State coverage law tracker

- **Seed list (every item to be verified against statute text before publishing):**
  - **Texas:** Insurance Code §1376.003, from HB 1290 (2009). Coverage of the scan for certain at-risk people.
  - **New Mexico:** a heart artery calcium scan coverage provision in the insurance code (59A-46-50.5 and related
    sections).
  - **Bills, status unconfirmed:**
    - New York S10480 (2025).
    - Illinois HB4207 (coverage for ages 40–75 from 2028 if passed).
    - Kentucky HB 642 (2024).
    - Vermont H0676 (2023).
    - Maryland HB 666 / SB 60 (2025). The Maryland Health Care Commission published a calcium score testing analysis
      in November 2025.
  - **Connecticut:** reported in a forum post as covering scans from 2025. Unverified.
- **Columns:** state, law or bill, status (in force / pending / failed), who qualifies, cost-sharing rules, effective
  date, statute link, date verified.
- **Also covers:**
  - Medicare: no routine screening coverage. Verify the current NCD/LCD position.
  - HSA/FSA eligibility.
  - CPT 75571 and ICD-10 coding: these serve the 350 + 250 searches a month on codes.
- **Refresh:** monthly during legislative sessions.

### E–G. Reports, experts, case files

- **Annotated reports:**
  - Recruit through the reviewer's practice or a partner center.
  - Written consent, full redaction, and the image redrawn as an annotated diagram where needed.
  - Explain each part: total Agatston score, per-artery scores (left main, LAD, LCx, RCA), volume and density if
    reported, percentile, incidental findings, and the radiologist's impression.
  - This anchors `/calcium-score/results/`, `/calcium-score/agatston/` and the widowmaker page.
- **Experts:**
  - Two preventive cardiologists and one cardiac radiologist.
  - 45-minute recorded interviews with a fixed question list. Quotes are approved by the interviewee and attributed by
    name and credential.
  - One of them becomes the hub's medical reviewer. Current site reviewer: psychiatry, which is not appropriate here.
- **Case files:**
  - 6–10 people, with scores ranging from 0 to over 1,000.
  - Their words, what their doctor recommended, and what changed.
  - Consent form, first name or pseudonym, and age band only.
  - No outcomes claims beyond what the person says happened to them.

### H–I. Original charts and photos

- **Charts:**
  - Generated at build time from the percentile models: the share with CAC of 0 by age, and the median score by age,
    sex and race.
  - Same inline-SVG component and source-line rule as the statistics page.
- **Photos:** one half-day shoot at a partner imaging center. Scanner, technologist (consented), report on screen.
  Desaturated per brand.

---

## 4. Site architecture

The hub lives at `/calcium-score/`. Every spoke links to the hub and to 2–4 siblings. The hub links to every spoke.

**Cannibalization rule.** `/scans/coronary-calcium-ct/` stays as the product page: what the scan is, who should get one,
and booking or comparison. It re-targets "calcium score test near me" and booking intent, and links to the hub for
everything else. The hub targets the informational head terms. Each target keyword is mapped to exactly one URL in
`src/data/calcium/keywords.ts`, which a build check enforces.

| URL | Primary keyword (volume) | Also serves | Information-gain asset | Phase |
|---|---|---|---|---|
| `/calcium-score/` | calcium score (11,000), coronary calcium score (13,000) | calcium score test, ct calcium score | Overview plus calculator entry, outcome table summary, expert quotes | 1 |
| `/calcium-score/by-age/` | calcium score by age (6,500) | normal by age, age chart, average by age chart | **Calculator (B)**, full percentile tables, chart H | 1 |
| `/calcium-score/average-60-year-old/` | average calcium score 60 year old (6,100) | 60 woman, 60 man | Model output for age 60 by sex and race, case file at 60 | 1 |
| `/calcium-score/average-70-year-old/` | average calcium score 70 year old (4,800) | 70 woman (300) | Same, using the 75+ data near the edge | 1 |
| `/calcium-score/average-50-year-old/` | average calcium score 50 year old (600) | 65 (300) | Same | 2 |
| `/calcium-score/0/` | calcium score of 0 (250) | power of zero, warranty period | Outcome table C, when to rescan (guideline), case file | 1 |
| `/calcium-score/high/` | high calcium score (600) | elevated (250), "death sentence" (250) | Outcome table C by band, expert interview | 1 |
| `/calcium-score/over-1000/` | life expectancy with calcium score 1000 (300) | CAC 1000 | CAC Consortium ≥1,000 data, case file | 2 |
| `/calcium-score/life-expectancy/` | life expectancy with high calcium score (1,200) | | Honest answer, mortality by band, expert | 1 |
| `/calcium-score/treatment/` | what is the treatment for a high calcium score (1,500) | next steps | Guideline actions by band, statin NNT (C), what to ask your doctor | 1 |
| `/calcium-score/lower/` | can you lower your calcium score (400) | how to lower (350), naturally (250) | Evidence that scores can rise on statins as plaque calcifies (verify), expert | 2 |
| `/calcium-score/results/` | calcium score test results (700) | interpretation (250), ranges (1,400) | **Annotated real reports (E)** | 2 |
| `/calcium-score/agatston/` | agatston calcium score (1,400) | total agatston (250) | How the score is computed, worked example from a real report | 2 |
| `/calcium-score/widowmaker/` | widowmaker calcium score (450) | LAD score | Per-artery scores from annotated reports | 2 |
| `/calcium-score/cost/` | coronary calcium scan cost (500, TP 9,100) | test cost (450), $49 heart scan (700), price | **National price survey (A)** | 2 |
| `/calcium-score/insurance/` | is a calcium score covered by insurance (verify volume) | CPT code (350), ICD-10 (250), HSA | **State law tracker (D)** | 2 |
| `/calcium-score/controversy/` | heart calcium scan controversy (450) | USPSTF, radiation | Balanced: USPSTF "I" statement, DANCAVAS I and II, incidental findings | 2 |
| `/calcium-score/vs-ct-angiography/` | calcium score vs ct angiogram (verify) | | SCOT-HEART, what each scan sees | 2 |
| `/calcium-score/cleerly/` | cleerly heart scan (1,700) | locations (90) | Factual explainer of AI plaque analysis, evidence, price, how it differs | 2 |
| `/calcium-score/mesa/` | mesa calcium score (200) | mesa risk score | **MESA risk calculator (B2)** | 2 |
| `/calcium-score/prep/` | prep for ct calcium score test (200) | how long it takes (300 + 600) | Survey data on visit length and prep rules (A) | 3 |
| `/calcium-score/[state]/[city]/` | heart scan [city], calcium score test [city] | | Price survey rows for that metro (A) | 3 |

### Local pages (phase 3) are gated by data, not by a city list

A city page is generated only when it has **at least 5 facilities with a sourced, dated price** and at least one
first-party element:
- a phone-verified price,
- a local expert quote,
- or local coverage law.

A build check enforces this, like `statsCheck.ts`, and extends the content-effort audit's G4 rule: the build fails if
two city pages share more than 30% of their sentences.

**Order:**
1. Florida: the MRI pages already exist, and the Sarasota and Tampa heart-scan searches are real.
2. Metro Atlanta: suburban calcium score searches at 70–80 each.
3. Texas: the state coverage law gives local information gain, and Houston/Dallas heart-scan demand.
4. Oklahoma City: "$49/$79 heart scan" programs.
5. The remaining top metros as the survey covers them.

---

## 5. Production standard: written by people, provable on the page

Google's position is that how content is produced matters less than whether it is helpful and original. The surest way
to have no "AI footprint" is to publish what a model cannot produce: our own data, named people and real documents.
This standard makes that the default.

### Roles

| Role | Who | Owns |
|---|---|---|
| Editor-in-chief | Named person on staff | Final call, voice, corrections |
| Medical writer | Named human writer with health-writing credentials and a bio page | All published prose |
| Medical reviewer | Cardiologist or cardiac radiologist | Clinical accuracy, credited only after review |
| Data lead | Analyst | Price survey, calculators, test cases |
| Research and verification | Agents, under the rules in `/heart-attack-statistics/` | Source retrieval, quote storage, number-in-quote checks, keyword data |

### Where AI is and isn't used

- **Used for:**
  - Finding and fetching sources and storing verbatim quotes.
  - Parsing hospital price files.
  - Building the calculators and their tests.
  - Running the build checks.
  - Producing a research brief per page: facts, conflicts, open questions.
- **Not used for:**
  - Published prose. The writer drafts from the brief and the facts database, in their own words.
  - Patient stories. These come from interviews.
  - Expert quotes. Recorded and approved by the expert.
  - Verdicts and recommendations. These come from the editor and the reviewer.

### Voice rules

These extend BRAND.md §1.

- **Lead with the specific answer:** a number, a name or a date. Never open with a definition the reader already typed.
- **Write from the reporting:** "We called 312 imaging centers in November" beats "Prices vary widely".
- **Have a view and give the reason.** For example: "If your score is 0 and you don't smoke, most of the evidence says
  a statin won't help you yet." Attribute it to the reviewer or the guideline.
- **Let paragraph length vary with the content.** Some sections are two sentences; the methodology runs long.
- **Keep the source's numbers and verbs.** No rounding that changes meaning, no "studies show".
- **Banned phrases and patterns**, enforced by a lint script in the build:
  - "delve", "in today's world", "it's important to note", "navigate", "landscape", "journey", "unlock", "empower",
    "game-changer", "in conclusion", "when it comes to", "plays a crucial role", "a testament to", "not only … but also"
    as a crutch.
  - Three-item lists used as rhythm rather than content.
  - Rhetorical-question openers.
  - Sign-off summaries that repeat the page.
- **Same-sentence check across pages:** no sentence of eight words or more may appear on more than one hub page, except
  the disclaimer and fixed labels. This catches templated text.

### Evidence shown on every page

- Byline: writer, with bio.
- "Medically reviewed by", with the date of review.
- "Last updated", changed only when content changes.
- A "How we know" block: sources, calls made, interviews.
- Corrections log.
- The marketplace conflict-of-interest line. HealthCheck sells scans, so we say so, and we report the trials that found
  no benefit.

---

## 6. Technical build

- **Data:**
  - `src/data/calcium/` holds:
    - the facts database, reusing the `Fact` type and `statsCheck` from `src/data/statistics/`;
    - the percentile model coefficients and their test cases;
    - the price survey;
    - the state law table;
    - the keyword-to-URL map.
  - Prices live in `src/data/calcium/prices/*.csv` with one row per observation (facility, metro, source type, price,
    date, URL or call log id).
- **Calculators:**
  - Pure TypeScript functions in `src/utils/cac/` with unit tests.
  - The page renders the tables on the server and adds a small script for interaction.
  - No third-party scripts. Nothing the user enters leaves the browser; say so on the page.
- **Templates:**
  - `CalciumHubPage.astro` and `CalciumSpokePage.astro` share the statistics components: key facts, charts, conflicts,
    FAQ, sources, changelog.
  - Every spoke has a question-led H1, a direct answer in the first 60 words and its information-gain block above the
    fold.
- **Structured data:**
  - Every page: MedicalWebPage with `reviewedBy` and `lastReviewed` once a reviewer has signed off, plus BreadcrumbList.
  - Pages with downloadable data (cost, by-age, insurance): Dataset.
  - Calculators: WebApplication.
  - FAQPage where FAQs exist; harmless, though Google no longer shows FAQ rich results.
- **Build checks:**
  - Number-in-quote.
  - Unique-keyword mapping.
  - Banned-phrase lint.
  - Cross-page sentence overlap.
  - City-page data gate.
  - Calculator test cases.
- **Agent surfaces:**
  - Markdown twins.
  - `llms.txt` entries.
  - The CSVs linked from each page.

---

## 7. Distribution

1. **Price survey launch.** A data story ("What a heart scan costs in 50 cities, and why the posted price and the phone
   quote differ"), pitched to health and consumer reporters on their beat, with the reviewer available for interviews.
2. **Link reclamation.** Sites that link to competitor pages:
   - southdenver.com's calcium score page has 1,326 referring domains;
   - the MESA tool has 28.
   Offer the calculator and the 30–84+ coverage as the more complete resource.
3. **Journalist requests.** Answer heart-scan queries on Featured.com, Qwoted and Source of Sources with a survey figure
   and a reviewer quote.
4. **Internal links** from `/heart-attack-statistics/`, `/scans/coronary-calcium-ct/`, `/scans/ct-angiography/` and the
   homepage.
5. **AI answers.** Track mentions and citations for calcium score prompts in Ahrefs Brand Radar. The CSV and Markdown
   twins make the numbers easy to quote correctly.

---

## 8. Measurement

- Create a "Calcium score" content group in SEO Gets covering `/calcium-score/` and `/scans/coronary-calcium-ct/`.
- **Day 28:** indexed pages, impressions by spoke, average position for the by-age cluster.
- **Day 90:** clicks, CTR against position, referring domains to `/calcium-score/cost/` and the calculator.
- **Targets for month 6** (directional, not promised):
  - Top 5 for "calcium score by age" and the age-specific queries, where competitors are DR 13–50.
  - Top 10 for "coronary calcium scan cost".
  - At least 30 referring domains to the cost study.
- Re-run the content-effort audit on every hub page. Required grade: A, which needs first-party evidence. Pages below B
  are reworked.

---

## 9. Timeline

| Weeks | Work |
|---|---|
| 1–2 | Recruit the cardiology reviewer and the medical writer. Request percentile and risk-score coefficients and permissions. Freeze the call script and sampling frame. Map keywords to URLs. |
| 2–4 | Build and validate the percentile calculator (B), with test cases. Facts database for outcome tables (C). Expert interviews (F). |
| 4–6 | **Phase 1 ships:** hub, by-age with calculator, average-60, average-70, 0, high, life-expectancy, treatment. Reviewer sign-off on each. |
| 4–10 | Price survey (A): parse hospital files, run calls, reconcile. Verify the state law tracker (D). Collect annotated reports and case files (E, G). Photo shoot (I). |
| 10–12 | **Phase 2 ships:** cost study and dataset, insurance and state laws, results, agatston, widowmaker, controversy, vs-CTA, Cleerly, MESA risk calculator, average-50, over-1000, lower. Press launch. |
| 12+ | **Phase 3:** local pages in data-gated order. Quarterly price refresh; monthly law refresh during sessions. |

---

## 10. Risks and how we handle them

| Risk | Handling |
|---|---|
| YMYL: a wrong number could change a medical decision | Number-in-quote check, a cardiology reviewer per page, a corrections log, the "talk to your doctor" line kept specific to the decision |
| Calculator misuse ("my percentile is fine, so I'm fine") | Show MESA's own caveat in the result. Link percentile to absolute risk via the outcome tables. Flag smokers, diabetes and family history as the guideline exceptions. |
| Licensing of MESA and young-adult percentile models | Published coefficients only, or written permission. If permission is refused, render the published tables without an interactive tool. |
| Price data goes stale | Every price dated. Quarterly refresh. Promos monthly. Show "price as of" on each row. |
| State law errors | Statute links. A "verified on" date per row. Bills labelled as bills. |
| Cannibalization with `/scans/coronary-calcium-ct/` | Keyword map with a build check; the scan page re-scoped to booking intent |
| Thin or templated local pages | Data gate and cross-page overlap check |
| Conflict of interest (we sell scans) | Disclosed on every page. Null trials reported in full. Reviewer independence stated. |

---

## 11. Decisions needed from you

1. **Budget for the price survey:** about 300 calls plus file parsing, two callers. In-house, or a contracted
   mystery-shop firm?
2. **Who is the named medical writer?** Who is the cardiology reviewer, and can we pay for interviews and review time?
3. **Scope of the hub relative to the existing scan page:** confirm the re-scoping in §4.
4. **Dataset license** for the price data and percentile tables (for example CC BY 4.0). This is also open for
   `/heart-attack-statistics/`.
5. **Patient recruitment for reports and case files:** through which partner centers, and under which consent form?
   Legal review needed.
