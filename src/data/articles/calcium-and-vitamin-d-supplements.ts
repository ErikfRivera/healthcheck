import type { PublishedArticle } from './types';

export const calciumAndVitaminDSupplements: PublishedArticle = {
  slug: 'calcium-and-vitamin-d-supplements',
  useCase: 'bone-health',
  title: 'Calcium and vitamin D supplements',
  headings: { whoFor: 'Who should take calcium and vitamin D supplements?', notFor: 'Who should skip calcium and vitamin D supplements?', cost: 'How much do calcium and vitamin D supplements cost?' },
  question: 'Do calcium and vitamin D supplements prevent fractures?',
  seoTitle: 'Do calcium and vitamin D supplements prevent fractures?',
  meta: 'Calcium and vitamin D supplements for bone health: what USPSTF, VITAL and the 2024 Endocrine Society guideline found, how much you need, and who benefits.',
  dek: 'What the big trials and guidelines say about calcium and vitamin D for fracture prevention, how much you need, and who actually benefits.',
  type: 'Supplements',
  format: 'Review',
  thumb: 'Vit D',
  published: '2026-12-05',
  updated: '2026-12-05',

  answer:
    'Calcium and vitamin D supplements are pills, chews or liquids that add the two nutrients bones depend on, usually sold together and often taken to prevent osteoporosis and fractures. For healthy adults living at home who are not deficient, large trials show little or no fracture protection, and the U.S. Preventive Services Task Force recommends against low-dose combinations for this purpose; the clearest benefit is in frail older people in care homes, people with vitamin D deficiency, and people being treated for osteoporosis. [src:uspstf-2018] [src:avenell-2014]',

  takeaways: [
    'The U.S. Preventive Services Task Force recommends against daily supplementation with 400 IU or less of vitamin D and 1,000 mg or less of calcium to prevent fractures in postmenopausal women living in the community (Grade D). [src:uspstf-2018]',
    'In the VITAL trial of 25,871 generally healthy adults, 2,000 IU of vitamin D3 a day for a median of 5.3 years did not lower total, nonvertebral or hip fractures compared with placebo. [src:leboff-2022]',
    'Vitamin D combined with calcium does reduce hip fractures modestly, and the benefit is largest in institutions: about nine fewer hip fractures per 1,000 residents a year, against about one fewer per 1,000 people living in the community. [src:avenell-2014]',
    'Adults need 1,000 to 1,200 mg of calcium and 600 to 800 IU of vitamin D a day, and most people can get the calcium from food. [src:ods-calcium] [src:ods-vitd-hp]',
    'In the Women’s Health Initiative, 1,000 mg of calcium plus 400 IU of vitamin D daily raised the risk of kidney stones by 17%. [src:jackson-2006]',
    'The Endocrine Society’s 2024 guideline advises against routine vitamin D blood testing and against doses above the recommended intake for healthy adults under 75. [src:endocrine-2024]',
  ],

  atAGlance: [
    { label: 'What it is', value: 'Calcium (usually carbonate or citrate) and vitamin D (D3 or D2), alone or combined [src:ods-calcium-hp]' },
    { label: 'Daily need, adults', value: 'Calcium 1,000 to 1,200 mg; vitamin D 600 IU (800 IU over 70) [src:ods-calcium] [src:ods-vitd-hp]' },
    { label: 'Upper limit, adults', value: 'Calcium 2,000 to 2,500 mg; vitamin D 4,000 IU from all sources [src:ods-calcium] [src:ods-vitd-hp]' },
    { label: 'Healthy adults at home', value: 'No clear fracture benefit; USPSTF Grade D for low doses in postmenopausal women [src:uspstf-2018]' },
    { label: 'Who benefits most', value: 'Care-home residents, people with deficiency, people on osteoporosis treatment [src:avenell-2014] [src:chapuy-1992]' },
    { label: 'Main risks', value: 'Kidney stones, constipation and bloating; high calcium with too much vitamin D [src:jackson-2006] [src:ods-calcium-hp]' },
    { label: 'Interactions', value: 'Levothyroxine, quinolone antibiotics, dolutegravir, thiazide diuretics, osteoporosis drugs [src:ods-calcium] [src:ods-vitd-hp]' },
  ],

  sections: [
    {
      id: 'how-much',
      heading: 'How much calcium and vitamin D do adults need each day?',
      paragraphs: [
        'Most adults need 1,000 mg of calcium a day, rising to 1,200 mg for women over 50 and everyone over 70, plus 600 IU (15 mcg) of vitamin D a day, rising to 800 IU (20 mcg) after age 70. [src:ods-calcium] [src:ods-vitd-hp] These targets come from the Food and Nutrition Board and were set to cover nearly all healthy people, assuming little sun exposure. [src:ods-vitd-hp]',
        'The upper limits matter as much as the targets. The tolerable upper intake for calcium is 2,500 mg a day for adults up to 50 and 2,000 mg from age 51, and it counts food, drinks and supplements together. [src:ods-calcium] For vitamin D the adult upper limit is 4,000 IU (100 mcg) a day; the Food and Nutrition Board noted that toxicity symptoms are unlikely below 10,000 IU a day but that intakes under the limit might still cause harm over time. [src:ods-vitd-hp]',
        'Vitamin D status is measured as serum 25-hydroxyvitamin D. Levels below 12 ng/mL (30 nmol/L) are linked with deficiency, 12 to under 20 ng/mL is generally considered inadequate, 20 ng/mL (50 nmol/L) or more is adequate for most people, and levels above 50 ng/mL (125 nmol/L) are linked with potential harm. [src:ods-vitd-hp]',
      ],
      table: {
        caption: 'Recommended daily intake and upper limit for adults',
        columns: ['Group', 'Calcium need', 'Calcium upper limit', 'Vitamin D need', 'Vitamin D upper limit'],
        rows: [
          ['Adults 19 to 50', '1,000 mg [src:ods-calcium]', '2,500 mg [src:ods-calcium]', '600 IU (15 mcg) [src:ods-vitd-hp]', '4,000 IU (100 mcg) [src:ods-vitd-hp]'],
          ['Men 51 to 70', '1,000 mg [src:ods-calcium]', '2,000 mg [src:ods-calcium]', '600 IU (15 mcg) [src:ods-vitd-hp]', '4,000 IU (100 mcg) [src:ods-vitd-hp]'],
          ['Women 51 to 70', '1,200 mg [src:ods-calcium]', '2,000 mg [src:ods-calcium]', '600 IU (15 mcg) [src:ods-vitd-hp]', '4,000 IU (100 mcg) [src:ods-vitd-hp]'],
          ['Adults over 70', '1,200 mg [src:ods-calcium]', '2,000 mg [src:ods-calcium]', '800 IU (20 mcg) [src:ods-vitd-hp]', '4,000 IU (100 mcg) [src:ods-vitd-hp]'],
          ['Pregnant or breastfeeding, 19 and over', '1,000 mg [src:ods-calcium]', '2,500 mg [src:ods-calcium]', '600 IU (15 mcg) [src:ods-vitd-hp]', '4,000 IU (100 mcg) [src:ods-vitd-hp]'],
        ],
      },
    },
    {
      id: 'food-first',
      heading: 'Can you get enough calcium and vitamin D from food instead of supplements?',
      paragraphs: [
        'For calcium, usually yes. Milk, yogurt and cheese are the main sources for most Americans, and canned sardines or salmon with bones, kale, broccoli, bok choy, calcium-set tofu and fortified juices, plant milks and cereals add to the total. [src:ods-calcium] An 8-ounce cup of plain low-fat yogurt provides about 415 mg, a cup of nonfat milk about 299 mg, and a cup of calcium-fortified soymilk about 299 mg. [src:ods-calcium-hp] The federal Dietary Guidelines advise getting most nutrients from food, with supplements filling gaps that diet cannot. [src:ods-calcium]',
        'Vitamin D is harder. Few foods naturally contain it; fatty fish such as trout, salmon, tuna and mackerel and fish liver oils are among the best sources, and fortified foods supply most of the vitamin D in American diets. [src:ods-vitd-hp] People who eat little fish or fortified dairy, who get little sun, or who are older may struggle to reach 600 to 800 IU from food alone, which is where a supplement is most reasonable.',
        'Groups more likely to fall short on calcium include postmenopausal women, who absorb and retain less of it, and people who avoid dairy because of lactose intolerance, milk allergy or a vegan diet. [src:ods-calcium] A practical approach is to add up a typical day’s calcium from food first and supplement only the shortfall, rather than taking a full 1,000 to 1,200 mg tablet on top of a dairy-rich diet.',
      ],
    },
    {
      id: 'fracture-evidence',
      heading: 'Do calcium and vitamin D supplements prevent fractures in healthy adults?',
      paragraphs: [
        'For healthy adults living at home who do not have osteoporosis or vitamin D deficiency, the best trials show little or no benefit. In 2018 the USPSTF reviewed 11 randomized trials in 51,419 community-dwelling adults 50 and older and recommended against daily supplementation with 400 IU or less of vitamin D and 1,000 mg or less of calcium for postmenopausal women (Grade D), finding the evidence insufficient for higher doses and for men and premenopausal women (Grade I). [src:uspstf-2018] [src:ods-vitd-hp]',
        'The largest recent trial points the same way. VITAL’s fracture study gave 2,000 IU of vitamin D3 a day or placebo to 25,871 adults (men 50 and older and women 55 and older) for a median of 5.3 years: fractures occurred in 769 of 12,927 people on vitamin D and 782 of 12,944 on placebo, a hazard ratio of 0.98, with no effect on nonvertebral or hip fractures either. [src:leboff-2022] Most participants were not deficient; only 2.4% started below 12 ng/mL. [src:ods-vitd-hp]',
        'The Women’s Health Initiative gave 36,282 postmenopausal women 1,000 mg of calcium carbonate plus 400 IU of vitamin D3 daily or placebo for about seven years. Hip bone density was 1.06% higher in the supplement group, but hip fractures were not significantly reduced (hazard ratio 0.88, 95% CI 0.72 to 1.08), and kidney stones increased. [src:jackson-2006] Among women who kept taking their pills, the hip fracture hazard ratio fell to 0.71, which is one reason the debate has not closed. [src:jackson-2006]',
      ],
      table: {
        caption: 'Key fracture trials and reviews of calcium and vitamin D',
        columns: ['Study', 'Who', 'What they took', 'Fracture result'],
        rows: [
          ['Chapuy, NEJM 1992', '3,270 ambulatory women, mean age 84 [src:chapuy-1992]', '1,200 mg calcium plus 800 IU vitamin D3 daily, 18 months [src:chapuy-1992]', 'Hip fractures 43% lower; nonvertebral fractures 32% lower [src:chapuy-1992]'],
          ['Women’s Health Initiative, NEJM 2006', '36,282 postmenopausal women [src:ods-vitd-hp]', '1,000 mg calcium plus 400 IU vitamin D3 daily, about 7 years [src:ods-vitd-hp]', 'Hip fracture HR 0.88, not significant; kidney stones HR 1.17 [src:jackson-2006]'],
          ['Cochrane review, 2014', '53 trials, 91,791 people [src:avenell-2014]', 'Vitamin D alone or with calcium [src:avenell-2014]', 'Vitamin D alone: no hip fracture benefit (RR 1.12). With calcium: hip fracture RR 0.84 [src:avenell-2014]'],
          ['USPSTF review, 2018', '51,419 community-dwelling adults 50+ [src:ods-vitd-hp]', 'Vitamin D, calcium or both [src:ods-vitd-hp]', 'Insufficient evidence of benefit; Grade D for low doses [src:uspstf-2018]'],
          ['VITAL, NEJM 2022', '25,871 generally healthy adults [src:leboff-2022]', '2,000 IU vitamin D3 daily, median 5.3 years [src:leboff-2022]', 'Total fracture HR 0.98; no effect on hip or nonvertebral fractures [src:leboff-2022]'],
        ],
      },
    },
    {
      id: 'who-benefits',
      heading: 'Who does benefit from calcium and vitamin D supplements?',
      paragraphs: [
        'The fracture benefit is concentrated in people at high risk who are likely to be short of both nutrients. The 2014 Cochrane review found that vitamin D alone is unlikely to prevent fractures, but vitamin D with calcium cut hip fracture risk by about 16% (risk ratio 0.84). [src:avenell-2014] In absolute terms that is about one fewer hip fracture per 1,000 older adults a year in the community, against about nine fewer per 1,000 a year in institutions such as nursing homes. [src:avenell-2014]',
        'The classic example is a French trial in 3,270 healthy ambulatory women with an average age of 84: 1,200 mg of calcium plus 800 IU of vitamin D3 daily for 18 months lowered hip fractures by 43% and other nonvertebral fractures by 32%. [src:chapuy-1992] Notably, the USPSTF recommendations specifically exclude people living in nursing homes or other institutional care. [src:uspstf-2018]',
      ],
      bullets: [
        'People with diagnosed vitamin D deficiency, who need treatment rather than prevention doses, and whom the USPSTF recommendation does not cover. [src:uspstf-2018]',
        'People taking osteoporosis medicine. Patients on alendronate, for example, are told to get plenty of calcium and vitamin D while on the drug, from food or, if needed, a supplement their doctor recommends. [src:medlineplus-alendronate]',
        'Older adults in nursing homes or other care settings, where trials show the largest absolute reduction in hip fractures. [src:avenell-2014]',
        'People who cannot meet their calcium need from food, such as those avoiding dairy. [src:ods-calcium]',
        'Adults 75 and older, for whom the Endocrine Society suggests empiric vitamin D because of its potential to lower mortality, though it did not identify an optimal dose. [src:endocrine-2024]',
      ],
    },
    {
      id: 'carbonate-vs-citrate',
      heading: 'Calcium carbonate or calcium citrate: which calcium supplement is better?',
      paragraphs: [
        'Both work; the right one depends on how you take it and your stomach. Calcium carbonate is 40% calcium by weight, so fewer or smaller tablets deliver a given dose, but it needs stomach acid and is best taken with a meal. [src:ods-calcium-hp] Calcium citrate is only 21% calcium, so you need more tablet mass for the same dose, but it is absorbed well with or without food and is easier for people with low stomach acid, a condition most common in older people. [src:ods-calcium-hp] [src:ods-calcium]',
        'Whichever you choose, take no more than 500 mg at a time. Absorption is highest at doses of 500 mg or less; the body absorbs about 36% of a 300 mg dose but only 28% of a 1,000 mg dose. [src:ods-calcium-hp] The Supplement Facts panel lists elemental calcium, so compare that number rather than the weight of the compound. [src:ods-calcium-hp]',
      ],
      table: {
        caption: 'Calcium carbonate compared with calcium citrate',
        columns: ['Feature', 'Calcium carbonate', 'Calcium citrate'],
        rows: [
          ['Calcium by weight', '40% [src:ods-calcium-hp]', '21% [src:ods-calcium-hp]'],
          ['Take with food?', 'Yes, absorbed best with a meal [src:ods-calcium]', 'With or without food [src:ods-calcium]'],
          ['Low stomach acid or acid-reducing drugs', 'Absorbed less well [src:ods-calcium-hp]', 'Less dependent on stomach acid [src:ods-calcium-hp]'],
          ['Gas, bloating, constipation', 'More common, especially in older adults [src:ods-calcium-hp]', 'Less common [src:ods-calcium-hp]'],
          ['Also found in', 'Antacids such as Tums and Rolaids, about 270 to 400 mg per chew [src:ods-calcium-hp]', 'Stand-alone and combination supplements'],
        ],
      },
    },
    {
      id: 'd3-vs-d2',
      heading: 'Is vitamin D3 better than vitamin D2 in a supplement?',
      paragraphs: [
        'For most people, vitamin D3 (cholecalciferol) is the better pick. Both forms are well absorbed and both raise blood levels of 25-hydroxyvitamin D, but most evidence shows D3 raises those levels further and keeps them up longer than D2 (ergocalciferol). [src:ods-vitd-hp] D2 is made by irradiating yeast, so it suits people who avoid animal products; D3 is typically made from lanolin in sheep’s wool. [src:ods-vitd-hp]',
        'Daily dosing is preferred over occasional large doses. For people over 50 who need vitamin D, the Endocrine Society suggests daily vitamin D rather than intermittent high doses. [src:endocrine-2024] Labels list vitamin D in micrograms and sometimes IU; 1 mcg equals 40 IU. [src:ods-vitd-hp]',
      ],
    },
    {
      id: 'risks',
      heading: 'What are the risks and interactions of calcium and vitamin D supplements?',
      paragraphs: [
        'Kidney stones are the best documented harm. In the Women’s Health Initiative, the calcium-plus-vitamin-D group had a 17% higher risk of kidney stones (hazard ratio 1.17, 95% CI 1.02 to 1.34). [src:jackson-2006] The adult upper limits for calcium are based on that finding, although later reviews of shorter trials did not find the same link. [src:ods-calcium-hp] Some research has also raised concern that calcium supplements may increase cardiovascular risk, but the evidence is mixed. [src:ods-calcium-hp]',
        'Too much vitamin D causes high blood calcium, with nausea, vomiting, muscle weakness, excessive thirst and kidney stones, and in extreme cases kidney failure and heart rhythm problems; it almost always comes from supplements, not sun. [src:ods-vitd-hp] The Cochrane review found mild high blood calcium was more than twice as common with vitamin D (risk ratio 2.28) and a small increase in kidney disease with vitamin D and calcium (risk ratio 1.16), with no increase in deaths. [src:avenell-2014]',
      ],
      bullets: [
        'Levothyroxine is poorly absorbed within 4 hours of calcium carbonate. [src:ods-calcium]',
        'Quinolone antibiotics such as ciprofloxacin are poorly absorbed within 2 hours of a calcium supplement. [src:ods-calcium]',
        'Dolutegravir, an HIV drug, should be taken 2 hours before or 6 hours after calcium. [src:ods-calcium]',
        'Lithium plus calcium supplements can push blood calcium too high. [src:ods-calcium]',
        'Thiazide diuretics with vitamin D can raise blood calcium, especially in older adults or people with kidney problems. [src:ods-vitd-hp]',
        'Alendronate must be taken alone, with nothing else including vitamins or antacids for at least 30 minutes. [src:medlineplus-alendronate]',
      ],
    },
  ],

  whoFor: [
    'People whose diet cannot reach 1,000 to 1,200 mg of calcium a day, such as those who avoid dairy. [src:ods-calcium]',
    'Older adults living in nursing homes or other care settings, where calcium with vitamin D prevents the most hip fractures. [src:avenell-2014]',
    'People diagnosed with osteoporosis or vitamin D deficiency, under a clinician’s direction. [src:uspstf-2018]',
    'People taking osteoporosis medicines such as alendronate who need adequate calcium and vitamin D. [src:medlineplus-alendronate]',
    'Adults 75 and older, for whom the Endocrine Society suggests vitamin D. [src:endocrine-2024]',
  ],

  notFor: [
    'Healthy postmenopausal women living at home who hope low-dose calcium and vitamin D will prevent fractures; the USPSTF recommends against this. [src:uspstf-2018]',
    'People with a history of kidney stones, unless a clinician advises it, given the higher stone risk seen in the Women’s Health Initiative. [src:jackson-2006]',
    'Anyone already near the upper limits from fortified foods and other supplements. [src:ods-calcium]',
    'Healthy adults under 75 looking for disease prevention from vitamin D doses above the recommended intake. [src:endocrine-2024]',
  ],

  doctor:
    'See a clinician before starting if you have had a fracture from a minor fall, have been told you have osteoporosis or low bone density, have had kidney stones, have kidney disease or high blood calcium, or take levothyroxine, a quinolone antibiotic, dolutegravir, lithium, a thiazide diuretic or an osteoporosis drug. [src:ods-calcium] [src:ods-vitd-hp] A fracture or osteoporosis needs a treatment plan, not just a supplement, and USPSTF’s advice against routine supplements does not apply to those groups. [src:uspstf-2018] Get prompt care for nausea, vomiting, heavy thirst, confusion or weakness while taking high-dose vitamin D, which can signal high blood calcium. [src:ods-vitd-hp]',

  cost:
    'Calcium and vitamin D are among the cheapest supplements sold, and store-brand calcium carbonate with vitamin D3 is typically the least expensive option per dose. Because calcium citrate is 21% calcium against 40% for carbonate, you need roughly twice the tablet mass of citrate for the same elemental calcium, which usually means more tablets and a higher cost per day. [src:ods-calcium-hp] Calcium carbonate antacid chews provide about 270 to 400 mg of calcium each and can double as a supplement. [src:ods-calcium-hp] HealthCheck did not check retail prices for this guide.',

  faqs: [
    {
      q: 'Should postmenopausal women take calcium and vitamin D to prevent fractures?',
      a: 'Not routinely at low doses. The USPSTF recommends against 400 IU or less of vitamin D with 1,000 mg or less of calcium for community-dwelling postmenopausal women and says evidence is insufficient for higher doses. [src:uspstf-2018] Women with osteoporosis, deficiency or a prior fracture fall outside that advice and should follow their clinician.',
    },
    {
      q: 'Did the VITAL trial show vitamin D prevents broken bones?',
      a: 'No. Among 25,871 generally healthy adults, 2,000 IU of vitamin D3 daily for a median of 5.3 years did not lower total, nonvertebral or hip fractures compared with placebo. [src:leboff-2022] Most participants were not deficient, so the result does not apply to people who are.',
    },
    {
      q: 'How much vitamin D should I take a day?',
      a: 'The recommended intake is 600 IU (15 mcg) a day for adults up to 70 and 800 IU (20 mcg) after 70, and the upper limit is 4,000 IU from all sources. [src:ods-vitd-hp] People being treated for deficiency may be prescribed more for a period.',
    },
    {
      q: 'Is it better to take calcium carbonate or calcium citrate?',
      a: 'Calcium carbonate packs more calcium per tablet (40%) but should be taken with food; calcium citrate (21%) works with or without food and suits people with low stomach acid. [src:ods-calcium-hp] Either way, take 500 mg or less at a time. [src:ods-calcium]',
    },
    {
      q: 'Can calcium supplements cause kidney stones?',
      a: 'They can. In the Women’s Health Initiative, 1,000 mg of calcium plus 400 IU of vitamin D daily raised kidney stone risk by 17%. [src:jackson-2006] Calcium from food has not raised the same concern, which is one reason to get as much as you can from diet.',
    },
    {
      q: 'Do I need a vitamin D blood test before taking vitamin D?',
      a: 'Usually not. The Endocrine Society’s 2024 guideline suggests against routine 25-hydroxyvitamin D testing in the general populations it considered, including healthy adults, people with obesity and people with darker skin. [src:endocrine-2024] Testing still makes sense when a clinician suspects deficiency or a condition that affects absorption.',
    },
    {
      q: 'Is vitamin D3 better than D2?',
      a: 'For most people, yes. Both raise vitamin D levels, but D3 raises them further and keeps them up longer. [src:ods-vitd-hp] D2 is a reasonable option for vegans because it is made from yeast. [src:ods-vitd-hp]',
    },
    {
      q: 'Can I take calcium with my thyroid medicine?',
      a: 'Not at the same time. Levothyroxine is not absorbed well when taken within 4 hours of a calcium carbonate supplement. [src:ods-calcium] Ask your pharmacist to help you plan the timing.',
    },
  ],

  quotes: [
    {
      text: 'These recommendations do not apply to persons with a history of osteoporotic fractures, increased risk for falls, or a diagnosis of osteoporosis or vitamin D deficiency.',
      attribution: 'U.S. Preventive Services Task Force, 2018',
      sourceId: 'uspstf-2018',
    },
    {
      text: 'The panel suggests against empiric vitamin D supplementation above the current DRI to lower the risk of disease in healthy adults younger than 75 years.',
      attribution: 'Endocrine Society clinical practice guideline, 2024',
      sourceId: 'endocrine-2024',
    },
  ],

  sources: [
    { id: 'ods-calcium-hp', title: 'Calcium: Fact Sheet for Health Professionals', publisher: 'NIH Office of Dietary Supplements', url: 'https://ods.od.nih.gov/factsheets/Calcium-HealthProfessional/', date: 'accessed 2026-12' },
    { id: 'ods-calcium', title: 'Calcium: Fact Sheet for Consumers', publisher: 'NIH Office of Dietary Supplements', url: 'https://ods.od.nih.gov/factsheets/Calcium-Consumer/', date: 'accessed 2026-12' },
    { id: 'ods-vitd-hp', title: 'Vitamin D: Fact Sheet for Health Professionals', publisher: 'NIH Office of Dietary Supplements', url: 'https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/', date: 'accessed 2026-12' },
    { id: 'uspstf-2018', title: 'Vitamin D, Calcium, or Combined Supplementation for the Primary Prevention of Fractures in Community-Dwelling Adults: Preventive Medication', publisher: 'U.S. Preventive Services Task Force', url: 'https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/vitamin-d-calcium-or-combined-supplementation-for-the-primary-prevention-of-fractures-in-adults-preventive-medication', date: '2018-04-17' },
    { id: 'leboff-2022', title: 'Supplemental Vitamin D and Incident Fractures in Midlife and Older Adults (VITAL)', publisher: 'LeBoff MS, Chou SH, Ratliff KA, et al. New England Journal of Medicine 387(4):299', url: 'https://doi.org/10.1056/NEJMoa2202106', date: '2022-07-28' },
    { id: 'jackson-2006', title: 'Calcium plus Vitamin D Supplementation and the Risk of Fractures (Women’s Health Initiative)', publisher: 'Jackson RD, LaCroix AZ, Gass M, et al. New England Journal of Medicine 354(7):669', url: 'https://doi.org/10.1056/NEJMoa055218', date: '2006-02-16' },
    { id: 'avenell-2014', title: 'Vitamin D and vitamin D analogues for preventing fractures in post-menopausal women and older men', publisher: 'Avenell A, Mak JC, O’Connell D. Cochrane Database of Systematic Reviews CD000227', url: 'https://doi.org/10.1002/14651858.CD000227.pub4', date: '2014-04-14' },
    { id: 'chapuy-1992', title: 'Vitamin D3 and Calcium to Prevent Hip Fractures in Elderly Women', publisher: 'Chapuy MC, Arlot ME, Duboeuf F, et al. New England Journal of Medicine 327(23):1637', url: 'https://doi.org/10.1056/NEJM199212033272305', date: '1992-12-03' },
    { id: 'endocrine-2024', title: 'Vitamin D for the Prevention of Disease: An Endocrine Society Clinical Practice Guideline', publisher: 'Demay MB, Pittas AG, Bikle DD, et al. Journal of Clinical Endocrinology & Metabolism 109(8):1907', url: 'https://doi.org/10.1210/clinem/dgae290', date: '2024-07-12' },
    { id: 'medlineplus-alendronate', title: 'Alendronate: MedlinePlus Drug Information', publisher: 'MedlinePlus, U.S. National Library of Medicine', url: 'https://medlineplus.gov/druginfo/meds/a601011.html', date: '2026-05-15' },
  ],
};
