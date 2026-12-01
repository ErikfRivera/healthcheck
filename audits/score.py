"""Content-effort audit, 2026-11-28: per-page scores -> CSV. Rubric: Content Effort Audit SOP §6.
Run: python3 audits/score.py  (reads src/content/legacy for the archive rows)."""
import csv, glob, yaml

W = dict(C1=10, C2=15, C3=15, C4=20, C5=10, C6=15, C7=10, C8=5)

def score(c):
    app = {k: v for k, v in c.items() if v is not None}
    return round(sum(v / 2 * W[k] for k, v in app.items()) / sum(W[k] for k in app) * 100, 1)

def grade(s):
    return 'A' if s >= 80 else 'B' if s >= 60 else 'C' if s >= 40 else 'D' if s >= 20 else 'E'

# GSC 2026-08-28..2026-11-25 (clicks, impressions); referring domains from legacy/targets.csv / Ahrefs
gsc = {'/': (7, 55), '/scans/brain-mri/': (1, 65), '/scans/thyroid-ultrasound/': (1, 60),
       '/scans/full-body-mri/': (0, 392), '/scans/skin-cancer-screening/': (0, 376), '/scans/dexa-scan/': (0, 161),
       '/scans/low-dose-lung-ct/': (0, 108), '/scans/cardiac-mri/': (0, 77), '/scans/multi-cancer-blood-test/': (0, 62),
       '/scans/coronary-calcium-ct/': (0, 53), '/scans/comprehensive-blood-panel/': (0, 39), '/scans/ct-angiography/': (0, 38),
       '/scans/abdominal-ultrasound/': (0, 30), '/fl/mri/jacksonville/': (0, 135), '/fl/mri/fort-myers/': (0, 76),
       '/fl/mri/naples/': (0, 73), '/fl/mri/boca-raton/': (0, 65), '/fl/mri/west-palm-beach/': (0, 29),
       '/fl/mri/fort-lauderdale/': (0, 18), '/fl/mri/sarasota/': (0, 11), '/fl/mri/miami/': (0, 8), '/fl/mri/': (0, 7),
       '/fl/mri/st-petersburg/': (0, 7), '/fl/mri/tallahassee/': (0, 6), '/fl/mri/orlando/': (0, 4), '/fl/mri/tampa/': (0, 1),
       '/page/helping-you-eat-well': (0, 18), '/blogs/jweinfeld': (0, 6), '/restosearch_page_1': (0, 6),
       '/page/nutrients-women': (0, 5), '/page/products-overview': (0, 4), '/recipe/microwave-apple-crisp-omelette': (0, 2),
       '/content/dairy-milking-it-what-it’s-worth': (0, 1), '/page/what-consumers-say': (0, 1),
       '/recipe/granola-yogurt-parfait': (0, 1), '/restaurant-kids-menu': (0, 1)}

rows = []
def add(url, typ, purpose, query, rd, gates, before, after, evidence, unique, deliverable, action, fixes):
    clicks, impr = gsc.get(url, (0, 0))
    sb, sa = score(before), score(after)
    gb = 'Critical' if 'FAIL' in gates.values() else grade(sb)
    ga_gates = dict(gates)
    if url == '/':
        ga_gates['G2'] = 'PASS (fixed)'
    ga = 'Critical' if 'FAIL' in ga_gates.values() else grade(sa)
    rows.append(dict(URL=url, Type=typ, Purpose=purpose, PrimaryQuery=query, Clicks90d=clicks, Impressions90d=impr,
        RefDomains=rd, **{g: ga_gates.get(g, gates[g]) for g in gates},
        **{k + '_before': ('N/A' if before[k] is None else before[k]) for k in W},
        **{k + '_after': ('N/A' if after[k] is None else after[k]) for k in W},
        Evidence=evidence, UniqueElements=unique, DeliverablePosition=deliverable,
        ScoreBefore=sb, GradeBefore=gb, ScoreAfter=sa, GradeAfter=ga, Action=action, TopFixes=fixes,
        Owner='', Due='', Auditor='Claude (AI agent)', Reviewer='PENDING human sign-off', Date='2026-11-28'))

P = dict(G1='PASS', G2='PASS', G3='PASS', G4='PASS')

# Homepage
home = dict(C1=1, C2=2, C3=0, C4=0, C5=0, C6=0, C7=None, C8=0)
home_after = dict(home, C1=2, C8=1)  # 2026-12-01: copy reorganized around the reader's task; unbacked claims removed
add('/', 'Product/Category', 'Explain the marketplace and route people to a scan', 'cost of full body scan', 69,
    {**P, 'G2': 'FAIL'}, home, home_after,
    'C1 generic marketing sections; C2 hero states the offer in the first screen; C3/C4/C5 none: prices, stats, finder all placeholder, no provider network behind the finder; C6 empty "Photo —" slot; C8 "500+ partner imaging centers", "50% avg savings", "72hr", physician-reviewed questionnaire, money-back guarantee all unbacked, and city pages say "HealthCheck has no partners in these cities". 2026-12-01 after: C1=2, the three steps follow the reader’s task (who it is for, price, take it to your doctor); C8=1, booking, partner network, questionnaire, 72hr reads, refund guarantee and HSA claims removed, the CTA now says "Compare scans", and the homepage itself carries no citations. G2: literal "Placeholder testimonial — replace with a real member story" and "Photo — an MRI suite…" shipped live.',
    'none', 'offer in first screen (~40 words)',
    'Rewrite (modifier: 69 ref. domains, 7 clicks: never remove). Placeholders removed 2026-11-28; business claims need owner input.',
    '1) DONE 2026-12-01: network claims removed. 2) Lead with what is real today: sourced scan guides and Florida MRI price data. 3) Real photo and a consented member story only when they exist.')

# Scan pages
scans = {
 'full-body-mri': ('full body mri cost', True, 5, 'ONCO-RADS table with cancer rate per category (0.1% to 75%); SHIP 11.6% higher outpatient costs', 2),
 'brain-mri': ('brain mri cost', True, 5, 'incidental-findings table: 1 in 37 scans, 76.6% of referrals discharged or watched', 2),
 'coronary-calcium-ct': ('coronary calcium score test', False, 6, 'MESA risk ratios/event rates by score; $113 national median price list', 2),
 'low-dose-lung-ct': ('low dose ct lung screening cost', True, 4, 'named self-pay prices $99–$224', 2),
 'cardiac-mri': ('cardiac mri scan cost', True, 5, '$799 consumer heart screen vs diagnostic cardiac MRI', 2),
 'ct-angiography': ('ct angiography cost', True, 5, 'CPT 75574 price files across 57 Indiana hospitals ($253–$3,425, median $838)', 2),
 'dexa-scan': ('dexa scan cost', True, 4, 'hydration/glycogen effect on DEXA lean mass (+0.8 kg)', 2),
 'abdominal-ultrasound': ('abdominal ultrasound cost', True, 5, 'AAA diameter table with SVS surveillance intervals', 2),
 'thyroid-ultrasound': ('thyroid ultrasound', False, 4, 'ultrasound over-measures papillary cancers by 0.68 cm', 2),
 'skin-cancer-screening': ('skin cancer screening', False, 5, 'cost section absent from top 5; Cochrane dermoscopy 76–92% sensitivity', 2),
 'comprehensive-blood-panel': ('comprehensive blood panel test', False, 4, 'per-marker guideline-grade table (USPSTF, NLA, ADA)', 2),
 'multi-cancer-blood-test': ('multi-cancer early detection blood test', False, 5, 'NHS-Galleri missed primary endpoint (RR 1.03); FDA panel 7–2 vote', 2),
}
notes = {'thyroid-ultrasound': ' C8 resolved 2026-12-01: the MDsave URL is one single-body-area ultrasound listing covering thyroid and abdomen; range corrected to $116–$486 on both pages.',
         'comprehensive-blood-panel': ' C8 resolved 2026-12-01: checked against USPSTF; heart attacks = 12 trials/76,498 (RR 0.67), mortality = 18 trials/85,816 (RR 0.92). The accuracy paragraph had paired the MI figure with the mortality trial count; now labeled.',
         'ct-angiography': ' 2026-12-01: retitled "Coronary CT angiography" and added an FAQ, sourced to RadiologyInfo, saying other CT angiograms are different exams with different prices (intent gap for "ct angiography cost").'}
for slug, (q, costq, n, strongest, c8a) in scans.items():
    before = dict(C1=2, C2=0 if costq else 2, C3=1, C4=1, C5=2, C6=0, C7=2, C8=0)
    after = dict(before, C2=2, C6=1, C8=c8a)
    add(f'/scans/{slug}/', 'Article/Guide', f'Explain what a {slug.replace("-", " ")} finds, who it is for and what it costs', q, 0, P, before, after,
        'C1 question-ordered H2s, guideline table, no redundancy; C2 ' + ('cost-intent query but cost section was ~13th of 15 sections' if costq else 'two-sentence answer opens the page') +
        '; C3 guideline/results synthesis, nothing proprietary; C4 unique elements are third-party synthesis (ruling R1); C5 edge cases not in top 5; C6 before: no methodology, no original media, after: sourced methodology note; C7 who-should/should-not with guideline-tied reasons; C8 before: unsourced placeholder "From $X / est. national average" contradicted the cited cost section.' + notes.get(slug, ''),
        f'{n}: {strongest}', 'answer in first ~60 words; cost now under the answer',
        'Improve (targeted)', '1) Reviewer credited 2026-11-28; still needs an imaging specialist and verifiable credentials. 2) First-party price check: call 10+ centers, publish date and method. 3) Original media: redacted sample report, own scanner/suite photos.')

# City pages
cities = {'miami': 8, 'orlando': 8, 'tampa': 8, 'jacksonville': 7, 'fort-lauderdale': 7, 'st-petersburg': 7,
          'west-palm-beach': 7, 'boca-raton': 7, 'fort-myers': 7, 'tallahassee': 7, 'sarasota': 7, 'naples': 6}
for slug, n in cities.items():
    c = dict(C1=2, C2=2, C3=1, C4=1, C5=2, C6=1, C7=2, C8=1)
    ev_extra = ' 2026-12-01: number-swapped prose and FAQ answers reworded against Fort Myers.' if slug == 'naples' else ''
    add(f'/fl/mri/{slug}/', 'Local/Location', f'Tell someone in {slug.replace("-", " ").title()} what an MRI costs and where to get one', f'mri {slug.replace("-", " ")}', 0, P, c, c,
        'C1 named centers, equipment, prices in task order; C2 price answer is the first sentence; C3 compiled third-party price/equipment tables; C4 6–8 unique elements, none first-party (R1); C5 upright/wide-bore, prior auth, price rights; C6 brief sourcing note under the center table, no photos; C7 freestanding-vs-hospital recommendation; C8 sourced, but README flags population figures from search snippets as unverified. G4 PASS: 20–25% of sentences shared across siblings (statewide referral and price-rights passages, table notes).' + ev_extra,
        f'{n} (strongest: center-by-center table of equipment + published cash price vs hospital prices)', 'first sentence',
        'Improve (targeted)', '1) First-party: call each listed center, confirm self-pay price and open/wide-bore, publish date checked. 2) Add phone numbers and missing top-ranking centers (e.g. Stand Up MRI). 3) Reword number-swapped sentences (Fort Myers vs Naples 57% near-duplicate).')

hub_s = dict(C1=2, C2=2, C3=1, C4=1, C5=1, C6=0, C7=2, C8=2)
add('/scans/', 'Comparison', 'Help someone pick the right preventive scan', 'preventive scans compared', 0, P, hub_s, hub_s,
    'Answer-first judgment tied to guideline bodies; 12-row comparison table; no methodology or original media.', 'guideline synthesis across 12 tests', 'first sentence',
    'Improve (targeted)', '1) DONE 2026-12-01: cost column from facts.cost. 2) Methodology note. 3) Named reviewer.')
hub_f = dict(C1=2, C2=2, C3=1, C4=1, C5=2, C6=0, C7=2, C8=1)
add('/fl/mri/', 'Local/Location', 'Florida MRI prices by city, referral rules and price rights', 'mri cost florida', 0, P, hub_f, hub_f,
    'Statewide price ranges first; price-rights and $400 dispute threshold; city table. No methodology box; population/price spot-check pending (README).', 'price rights + statewide cash-price ranges', 'first sentence',
    'Improve (targeted)', '1) Methodology: when and how prices were collected. 2) First-party price checks. 3) Spot-check figures.')

# Archive (restored legacy pages): G1 FAIL by construction (crawl/Wayback copy, nothing added beyond a notice)
thin = {'/restaurant-kids-menu', '/restosearch_page_1', '/tips_tools', '/page/program-critieria'}
opinion = {'/content/confessions-former-football-wife', '/content/dairy-milking-it-what-it’s-worth',
           '/content/how-can-you-possibly-compare-one-food-another', '/content/making-a-difference-one-pizza-a-time'}
for f in sorted(glob.glob('src/content/legacy/*.md')):
    fm = yaml.safe_load(open(f).read().split('---')[1])
    p, rd, sec = fm['path'], fm['referringDomains'], fm['section']
    c = dict(C1=1, C2=2, C3=0, C4=0, C5=0, C6=0, C7=0, C8=1)
    typ, ev = 'Article/Guide', 'Restored verbatim from the old Heart & Stroke Health Check site; only an archive notice added.'
    if p in thin:
        c.update(C1=0, C2=1, C7=None); typ = 'Factual lookup'; ev += ' Thin listing for a defunct program.'
    if sec == 'recipe':
        c.update(C1=2, C4=1); typ = 'How-to'; ev += ' Program dietitian recipe.'
    if p in opinion:
        c.update(C4=1, C7=1); ev += ' First-person dietitian perspective (the old author, not HealthCheck).'
    if p == '/page/different-types-fat':
        c.update(C1=2)
    if p == '/page/canadas-food-guide':
        c.update(C8=0); ev += ' C8=0: describes the 2007 Food Guide, replaced in January 2019.'
    if p == '/page/nutrient-criteria-grocery':
        ev += ' Byte-identical duplicate of /page/nutrient-criteria-grocery-0.'
    if rd >= 5:
        act = 'Rewrite (modifier: ≥5 ref. domains, never remove): keep at path, add a dated HealthCheck editor’s note on what has changed since, with sources'
    elif p == '/page/nutrient-criteria-grocery':
        act = 'Consolidate → 301 to /page/nutrient-criteria-grocery-0'
    else:
        act = 'Noindex,follow (keep 200 at original path for the backlink)'
    gates = {**P, 'G1': 'FAIL'}
    add(p, typ, 'Archived page kept for inbound links', '', rd, gates, c, c, ev, 'n/a (copied)', 'after archive notice (~30 words)',
        act + ' — gate decision, needs human sign-off', 'See action.')

out = 'audits/content-effort-audit-2026-11.csv'
with open(out, 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
print(len(rows), 'rows ->', out)
from collections import Counter
for k in ('GradeBefore', 'GradeAfter'):
    print(k, Counter(r[k] for r in rows))
for r in rows[:2] + rows[14:16] + rows[-3:]:
    print(r['URL'], r['ScoreBefore'], r['GradeBefore'], r['ScoreAfter'], r['GradeAfter'])
