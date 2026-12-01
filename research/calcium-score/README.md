# Calcium score hub: research files

Raw output of the research pass for the calcium score hub (2026-12-01). The
published facts database is `src/data/calcium/facts.ts`; these files keep the
full research, including facts not yet used and the percentile-model findings.

- `outcomes-facts.json`: 70 facts on scores of zero, high scores, mortality,
  treatment and prevalence. Every quote was checked against the fetched text
  (PMC full text or PubMed abstracts via NCBI E-utilities).
- `percentiles-facts.json`: 31 facts on CAC percentiles (MESA, Javaid 2022 for
  ages 30–45, Wang 2023 for ages 75+).
- `percentile-model.json`: what each percentile source publishes, with
  locators and raw text. Key finding: the MESA 45–84 reference percentiles are
  not published as tables or equations (nonparametric curves behind the MESA
  web tool), and the 75+ modelled percentiles exist only as a figure. Only the
  30–45 band has printed tables (75th–97.5th percentiles), and their reuse
  needs clearing with the authors or the publisher. The calculator and the
  by-age, average-60 and average-70 pages wait on that (plan §3B).
