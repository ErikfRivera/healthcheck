# Heart attack statistics page: research notes, 2026-12-01

**Page:** `/heart-attack-statistics/`
**Built by:** Claude (AI agent)
**Status:** Unreviewed. Needs editorial sign-off. No medical reviewer is credited.

## 1. Why this keyword

Source: Ahrefs Keywords Explorer, US, 2026-12-01. Candidates were "statistics/stats" keywords related to heart disease, heart
scans and diagnostics. Volume is monthly US searches; KD is keyword difficulty.

| Keyword | Volume | KD | Traffic potential |
|---|---|---|---|
| stroke statistics | 400 | 62 | 300 |
| heart disease statistics | 350 | 76 | 2,400 |
| **heart attack statistics** | **200** | **56** | **2,100** |
| cardiovascular disease statistics | 150 | 74 | 2,200 |
| hypertension statistics | 150 | 78 | 1,100 |
| heart failure statistics | 100 | 49 | 90 |
| cardiac arrest statistics | 80 | 61 | 700 |
| mri statistics | 20 | 28 | 1,700 |

**"Heart attack statistics" was chosen.** It has the lowest KD of the head terms with real volume, and it fits HealthCheck's
heart scans (calcium score, CT angiography). Related searches the same page can answer add about 450 searches a month:
- heart attack survival rate statistics: 70
- heart attack statistics by year: 60
- heart attack stats: 50
- heart attack statistics by age: 30
- snow shoveling heart attack statistics: 200, KD 0

"Stroke statistics" has more volume. It fits the scans less well, and every page in its top 10 is DR 47 or higher.

**SERP weak points (top 10).** Most top results are DR 90+ CDC, AHA and WHO pages. Three are beatable:
- A Colorado state page with 2 referring domains. It repeats figures from the AHA's 2011 update.
- A 2022 CVRTI listicle with 0 referring domains and unsourced claims ("a heart disease death every 30 seconds").
- A Stanford news story, not a statistics page.

## 2. How the page was built

Five research agents worked in parallel, one per theme: incidence, mortality, symptoms and risk, scans and cost, and
triggers, global data and myths. Each was told to cite the collector of each number, never write a number from memory,
and store a verbatim quote that contains every published number.

- 142 candidate rows came back. **121 facts from 72 sources were kept.** They back 112 published statistics.
- `src/utils/statsCheck.ts` runs the number-in-quote check on every build.
- The quotes behind the most-cited AHA 2026 figures were re-checked against the text of the downloaded At-a-Glance PDF.

**Rows left out, and why:**

| Rows | Reason |
|---|---|
| ha-risk-009, ha-risk-010, ha-risk-011 | The quotes came through a summarising fetch tool and could not be checked against raw text. The VIRGO chest-pain figure was kept from the PubMed abstract instead. |
| ha-scan-026, ha-mort-027 | CDC page quotes put together from summariser fragments. |
| ha-mort-026 | The AHA 2012 text behind "50% of men / 64% of women" came only from a search-index copy. |
| ha-scan-024, ha-scan-025 | AHA 2025 cost figures, superseded by the AHA 2026 figures: $414.7B for all CVD and $124.9B for coronary heart disease. |
| ha-scan-028, ha-inc-023, ha-glob-008 | Tier X, or a superseded estimate (GBD 2021, WHF 2021). |
| ha-mort-025 | Unused. |
| Several ha-myth-*, ha-glob-* rows | Duplicates of rows kept in another theme. |

**Sentences the check rejected while drafting, and how each was fixed:**
- "34% higher odds" was derived from OR 1.34. The page now gives the odds ratio itself.
- "37% higher" was derived from IRR 1.37. The page now gives the ratio itself.
- "240 mg/dL" was not in the stored quote. It was removed.

## 3. What only this page has

- **Origins of the most-repeated numbers.** CDC's "every 40 seconds", "805,000" and "1 in 5 silent" are AHA figures built from
  ARIC data for 2005–2014. They are still printed in the 2026 AHA update.
- **Conflicts explained:**
  - Annual heart attacks: 805,000 vs 720,000.
  - Silent heart attacks: 1 in 5 vs over 45%.
  - Heart attack death counts and rates across AHA, JAHA and JACC.
  - Share of adults who have had a heart attack: 3.2% vs 2.8%.
  - Global cardiovascular deaths: WHO vs GBD.
  - Chest-pain ER visits: 6.5 million vs 8.4 million.
- **Balanced heart-scan evidence:** MESA risk by calcium score, ICONIC, SCOT-HEART at 5 and 10 years, DANCAVAS I and II
  (null results), and the USPSTF "I" statement.
- **Every statistic** has its own anchor link, a data-year and tier label, and a row in the CSV download.

## 4. Open items

1. **Editorial sign-off** on the page and on the myth verdicts.
2. **Medical review.** Credit a reviewer only after they have read the page; a cardiologist is ideal. The current
   reviewer's listed specialty is psychiatry.
3. **Dataset license.** Choose one for the CSV (for example CC BY 4.0) and add `license` to the Dataset JSON-LD.
4. **Outreach targets** (SOP Part 6). Pages citing the outdated Colorado "1.2 million" figure, the CVRTI "every 30 seconds"
   claim, or "20% of heart attacks are under 40". Find them with Ahrefs backlink and anchor reports on those URLs.
5. **AHA 2026 full report.** The Circulation report (doi 10.1161/CIR.0000000000001412) returned HTTP 403 to every fetch.
   The 2026 figures come from the AHA's own fact sheets. Fill in any chapter-level detail (prevalence tables, survival)
   from the full report when it can be read, and replace the 2025-edition figures.
6. **Refresh.** Check GSC at 28 and 90 days after deploy. Re-check everything when the AHA 2027 update is published
   (late January 2027).
