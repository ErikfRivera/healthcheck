import type { PublishedArticle } from './types';

export const topicalCreamsForNervePain: PublishedArticle = {
  slug: 'topical-creams-for-nerve-pain',
  useCase: 'foot-neuropathy',
  title: 'Topical creams for nerve pain compared',
  headings: { whoFor: 'Who should try a topical cream for nerve pain?', notFor: 'Who should skip topical nerve-pain creams?', cost: 'How much do topical creams for nerve pain cost?' },
  question: 'Which topical creams work for nerve pain?',
  seoTitle: 'Topical creams for nerve pain: what works, compared',
  meta: 'Capsaicin, lidocaine, menthol and CBD creams for neuropathy compared: what Cochrane reviews and the AAN guideline show, how to apply them, safety on numb feet.',
  dek: 'The 8% capsaicin patch has the strongest evidence; drugstore creams and patches are cheaper but less proven.',
  type: 'Pain relief and mobility',
  format: 'Compared',
  thumb: 'Cream',
  published: '2026-12-05',
  updated: '2026-12-05',

  answer:
    'Topical creams and patches for nerve pain put a drug such as capsaicin, lidocaine or menthol on the skin over the painful area, so less of it reaches the rest of the body than with a pill. The best evidence is for the prescription 8% capsaicin patch (Qutenza), which is FDA-approved for diabetic foot neuropathy but helps only about one in ten more people than a control, while drugstore capsaicin, lidocaine, menthol and CBD products have weak or very limited trial support. [src:qutenza-fda] [src:derry2017]',

  takeaways: [
    'The prescription capsaicin 8% patch, Qutenza, gained FDA approval for neuropathic pain from diabetic peripheral neuropathy of the feet in July 2020 and is applied in a clinic for 30 minutes, no more often than every three months. [src:qutenza-fda] [src:qutenza-label]',
    'A 2017 Cochrane review of eight trials with 2,488 participants found high-concentration capsaicin gave about 10% more people meaningful relief than a control, with moderate to very low quality evidence. [src:derry2017]',
    'Cochrane reviewers found too little good evidence to say low-concentration capsaicin creams or topical lidocaine work for neuropathic pain, although some individual studies and clinical experience support lidocaine. [src:derry2012] [src:derry2014]',
    'The American Academy of Neurology says clinicians may offer topical capsaicin to people who prefer a topical option (Level C), while its first-line recommendation is one of four oral medicine classes (Level B). [src:aan2022]',
    'Evidence for menthol and CBD creams in neuropathy comes from small trials, and no CBD product other than one prescription seizure drug is FDA-approved. [src:ozdemir2024] [src:xu2020] [src:fda-cbd]',
    'Do not combine any of these products with heating pads, and check numb feet daily, because people with neuropathy may not notice a skin injury. [src:lidoderm-label] [src:medlineplus-foot]',
  ],

  atAGlance: [
    { label: 'Strongest evidence', value: 'Capsaicin 8% patch (Qutenza), FDA-approved for diabetic foot neuropathy in 2020 [src:qutenza-fda]' },
    { label: 'Guideline position', value: 'AAN: topical capsaicin may be offered when patients prefer topicals (Level C) [src:aan2022]' },
    { label: 'OTC capsaicin cream', value: 'Under 1% strength; insufficient evidence of meaningful benefit beyond placebo [src:derry2012]' },
    { label: 'Lidocaine', value: '4% OTC patches; 5% prescription patch approved for shingles pain; very low-quality evidence in neuropathy [src:salonpas-label] [src:lidoderm-label] [src:derry2014]' },
    { label: 'Menthol and CBD', value: 'Small trials only; CBD topicals are not FDA-approved drugs [src:ozdemir2024] [src:xu2020] [src:fda-cbd]' },
    { label: 'Main side effect', value: 'Burning and redness where capsaicin is applied; rare serious burns with the 8% patch [src:qutenza-label]' },
  ],

  sections: [
    {
      id: 'topical-nerve-pain-creams-compared',
      heading: 'Which topical creams for nerve pain work best? The options compared',
      paragraphs: [
        'The prescription capsaicin 8% patch is the only topical treatment with FDA approval specifically for diabetic foot neuropathy, and it has the largest body of randomized evidence. Everything else on the shelf, including low-strength capsaicin cream, 4% lidocaine patches, menthol rubs and CBD lotions, is either labeled for general aches or lacks good trials in neuropathy. [src:qutenza-label] [src:derry2012] [src:derry2014]',
        'Topicals appeal because the drug works mainly where it is applied, which suits people who cannot tolerate the drowsiness or dizziness of oral nerve-pain medicines. The American Academy of Neurology notes that dizziness, somnolence and fatigue occur with every class of oral medicine it reviewed, while application-site reactions are the typical problem with topicals. [src:aan2022]',
      ],
      table: {
        caption: 'Topical treatments for nerve pain compared',
        columns: ['Product', 'Strength and status', 'How it is used', 'Evidence in neuropathy', 'Main drawbacks'],
        rows: [
          ['Capsaicin cream (e.g. Zostrix)', 'Low strength such as 0.025%; over the counter [src:zostrix-label]', 'Thin layer 3 to 4 times a day; best results after 2 to 4 weeks [src:zostrix-label]', 'Insufficient; probably no meaningful effect beyond placebo [src:derry2012]', 'Burning and skin irritation, common enough to stop some users [src:derry2012]'],
          ['Capsaicin 8% patch (Qutenza)', 'Prescription; approved for diabetic foot neuropathy in 2020 [src:qutenza-fda]', 'Up to 4 patches on the feet for 30 minutes in a clinic, at most every 3 months [src:qutenza-label]', 'About 10% more people much improved than control [src:derry2017]', 'Intense burning during treatment; brief blood pressure rise; rare serious burns [src:qutenza-label]'],
          ['Lidocaine 4% patch or cream', 'Over the counter [src:salonpas-label]', 'One patch at a time, up to 8 hours, 3 to 4 times daily [src:salonpas-label]', 'Very low-quality evidence for lidocaine generally [src:derry2014]', 'Skin reactions; not for broken skin or with heating pads [src:salonpas-label]'],
          ['Lidocaine 5% patch (Lidoderm)', 'Prescription; approved for post-shingles nerve pain [src:lidoderm-label]', 'Up to 3 patches for up to 12 hours in 24 [src:lidoderm-label]', 'No good-quality trials; some patients helped [src:derry2014]', 'Caution with severe liver disease and some heart-rhythm drugs [src:lidoderm-label]'],
          ['Menthol', 'Over the counter rubs and gels', '1% applied twice daily in one trial [src:ozdemir2024]', 'One unblinded 60-person trial in chemotherapy neuropathy [src:ozdemir2024]', 'Not studied in diabetic neuropathy in large blinded trials'],
          ['CBD cream or oil', 'Unapproved; quality varies [src:fda-cbd]', 'Applied to the feet in one 4-week trial [src:xu2020]', 'One 29-person trial [src:xu2020]', 'No FDA review of dose, purity or effectiveness [src:fda-cbd]'],
        ],
      },
    },
    {
      id: 'does-capsaicin-cream-work-for-neuropathy',
      heading: 'Does capsaicin cream work for neuropathy?',
      paragraphs: [
        'Capsaicin works for neuropathy mainly in its high-strength prescription form; the evidence for low-strength drugstore creams is weak. Capsaicin, the compound that makes chili peppers hot, first makes skin nerve endings more sensitive and then, with repeated or concentrated exposure, desensitizes them. [src:derry2017]',
        'For creams under 1%, a Cochrane review found six placebo-controlled trials with 389 participants, all published before 1996, using 0.075% cream. Results were inconsistent and too sparse to pool, and the reviewers concluded low-concentration capsaicin is probably without meaningful effect beyond placebo. Skin reactions were common: for every 2.5 people using the cream, one extra person had a local reaction. [src:derry2012]',
        'The American Academy of Neurology takes a slightly more positive view. Combining one trial of the 8% patch and one of 0.075% cream, it judged capsaicin possibly more likely than placebo to improve pain in diabetic neuropathy, with a small effect and low confidence. [src:aan2022] That is why the guideline lists capsaicin among options clinicians may offer to people who prefer topicals, rather than as a first-line treatment.',
        'Over-the-counter capsaicin is labeled for minor muscle and joint aches, not neuropathy. One drugstore cream directs users to apply a thin film three to four times daily and says the best results typically come after two to four weeks of continuous use. [src:zostrix-label]',
      ],
    },
    {
      id: 'qutenza-capsaicin-patch-for-diabetic-neuropathy',
      heading: 'How well does the Qutenza capsaicin 8% patch work for diabetic foot neuropathy?',
      paragraphs: [
        'The Qutenza 8% capsaicin patch modestly reduces pain for some people with painful diabetic foot neuropathy, with one treatment lasting up to about three months. The FDA approved it for this use on July 17, 2020, having first approved it in 2009 for nerve pain after shingles. [src:qutenza-fda] [src:qutenza-label]',
        'In the 12-week trial behind the approval, average pain fell 30% with Qutenza and 22% with a placebo patch, a difference of about half a point on a 0-to-10 scale. [src:qutenza-label] Across all conditions, the 2017 Cochrane review found that about 10% more people reported being much or very much improved with the high-concentration patch than with a control, and that those who did respond often also slept better and had less fatigue and depression. In diabetic neuropathy specifically, one study of 369 participants showed that same roughly 10% advantage at 8 and 12 weeks. [src:derry2017]',
        'Each patch holds 179 mg of capsaicin, and a clinician can cut it to the shape of the painful area. The treatment area may first be numbed with a topical anesthetic, the patches stay on the feet for 30 minutes, and the label says the patch should be handled only by physicians or other healthcare professionals, not dispensed for home use. Treatment can be repeated every three months or as pain returns. [src:qutenza-label]',
      ],
    },
    {
      id: 'lidocaine-patches-for-nerve-pain',
      heading: 'Do lidocaine patches and creams help nerve pain?',
      paragraphs: [
        'Lidocaine patches help some people with nerve pain, but they have not been proven in high-quality trials for diabetic neuropathy. Lidocaine is a local anesthetic that numbs the skin. A 2014 Cochrane review found 12 small studies with 508 participants, judged all at high risk of bias, and concluded there was no good-quality evidence for topical lidocaine in neuropathic pain, even though individual studies and clinical experience suggested it helps some patients. [src:derry2014]',
        'The prescription 5% patch, Lidoderm, is FDA-approved only for pain after shingles (postherpetic neuralgia), so use for diabetic neuropathy is off-label. Its label allows up to three patches at once for up to 12 hours in a 24-hour period. [src:lidoderm-label] Over-the-counter patches contain 4% lidocaine; one widely sold brand directs one patch at a time, up to three to four times a day, removed after at most eight hours. [src:salonpas-label]',
        'Lidocaine is not mentioned among the topicals the American Academy of Neurology recommends for diabetic neuropathy, which reflects the thin trial evidence rather than proof that it fails. [src:aan2022] A lidocaine patch is a reasonable, low-cost experiment for a small, well-defined painful spot, but give it a fair trial and stop if it does not help.',
      ],
    },
    {
      id: 'menthol-and-cbd-creams-for-neuropathy',
      heading: 'Do menthol and CBD creams work for neuropathy?',
      paragraphs: [
        'Menthol and CBD creams for neuropathy have only small, early trials behind them. In a 2024 randomized trial, 60 women receiving chemotherapy for breast cancer either applied 1% menthol to their hands and feet twice daily or received standard care; the menthol group’s neuropathy symptoms improved more over six weeks. [src:ozdemir2024] The control group did not use a placebo cream, so expectation effects cannot be ruled out.',
        'For CBD, a four-week trial randomized 29 people with peripheral neuropathy of the legs to a CBD oil containing 250 mg per 3 fluid ounces or a placebo, and reported less intense and sharp pain and fewer cold and itchy sensations with CBD, with no adverse events. [src:xu2020] One trial of this size is not enough to recommend a product.',
        'CBD products also carry a quality problem. The FDA has approved only one CBD drug, Epidiolex, for certain seizure disorders, and says there are no other FDA-approved drug products containing CBD. CBD was not considered in the agency’s over-the-counter drug review, and the FDA has sent warning letters to firms marketing CBD to treat diseases. [src:fda-cbd] That means the strength and purity of a CBD lotion have not been checked by the FDA.',
      ],
    },
    {
      id: 'how-to-use-nerve-pain-creams-safely',
      heading: 'How do you apply nerve pain creams safely, especially on numb feet?',
      paragraphs: [
        'Apply nerve pain creams only to intact skin, keep them away from heat and eyes, and inspect your feet daily, because neuropathy can hide burns and blisters. People with peripheral neuropathy may have trouble sensing pain or temperature in their feet. [src:niddk-pn] MedlinePlus advises checking the feet every day and notes that warning signs such as redness, warmth or tenderness are often absent because of nerve damage. [src:medlineplus-foot]',
        'Capsaicin’s burning sensation is expected and, with regular use of a low-strength cream, usually fades within several days. [src:zostrix-label] With the 8% patch, substantial burning during and after application is common, blood pressure can rise briefly (by less than 10 mm Hg on average), and second- and third-degree burns have been reported, so the label calls for examining the feet before each treatment to detect skin lesions. [src:qutenza-label]',
      ],
      bullets: [
        'Capsaicin cream: use a thin layer, wash your hands right after unless treating them, avoid eyes and contact lenses, and do not apply heat or tight bandages to the area. Stop and call a doctor if blistering or severe burning persists. [src:zostrix-label]',
        'Lidocaine patches: do not use on wounds or damaged skin or with a heating pad, and stop if symptoms last more than seven days or a rash, blistering or swelling appears. [src:salonpas-label]',
        'Prescription lidocaine: heating pads or electric blankets over the patch may raise blood lidocaine levels; people with severe liver disease or taking class I antiarrhythmic drugs need extra caution. [src:lidoderm-label]',
        'Any product: never apply to open sores or ulcers on the feet, and have a clinician look at any new foot wound. [src:medlineplus-foot]',
      ],
    },
    {
      id: 'topical-creams-versus-oral-medicines',
      heading: 'Should you use a nerve pain cream instead of pills?',
      paragraphs: [
        'For most people with painful diabetic neuropathy, a topical is an add-on or an alternative for those who prefer it, not the first choice. The American Academy of Neurology recommends that clinicians offer tricyclic antidepressants, serotonin-norepinephrine reuptake inhibitors, gabapentinoids or sodium channel blockers (Level B), and recommends against opioids (Level B). [src:aan2022] For people who prefer topical, non-traditional or non-drug options, it says clinicians may offer topical capsaicin, exercise, cognitive behavioral therapy, tai chi or mindfulness (Level C). [src:aan2022]',
        'For chemotherapy-induced neuropathy, the American Society of Clinical Oncology found duloxetine to be the only agent with appropriate evidence for established painful neuropathy, and noted its benefit is limited. [src:asco2020] Whatever you choose, these treatments ease symptoms but do not repair nerve damage, so if one does not help, switching makes more sense than continuing. [src:niddk-pn]',
      ],
    },
  ],

  whoFor: [
    'People with painful diabetic foot neuropathy who cannot tolerate, or prefer to avoid, oral nerve-pain medicines and can attend a clinic for capsaicin 8% patch treatment. [src:aan2022] [src:qutenza-label]',
    'People with a small, defined painful area who want to try a low-cost over-the-counter lidocaine patch or capsaicin cream as an experiment. [src:salonpas-label] [src:zostrix-label]',
    'People already on an oral medicine who still have pain and want to add a topical, after checking with their prescriber. [src:aan2022]',
  ],

  notFor: [
    'Anyone with open sores, ulcers or damaged skin on the area to be treated. [src:qutenza-label] [src:salonpas-label]',
    'People who cannot check their feet daily, or have someone check them, for burns and blisters they may not feel. [src:medlineplus-foot]',
    'People with severe liver disease or on class I antiarrhythmic drugs using prescription lidocaine without medical advice. [src:lidoderm-label]',
    'Anyone hoping a cream will reverse numbness or nerve damage. [src:niddk-pn]',
  ],

  doctor:
    'See a clinician if nerve pain is new, spreading, or comes with weakness or balance problems, and before using topicals on the feet if you have diabetes and reduced sensation. Get prompt care for blisters, redness, swelling or any wound on a numb foot, and stop a cream immediately if blistering or severe burning develops. [src:medlineplus-foot] [src:zostrix-label] Ask your doctor about the capsaicin 8% patch or about an oral medicine from one of the four recommended classes if drugstore products have not helped after a fair trial. [src:aan2022] [src:qutenza-label]',

  cost:
    'Over-the-counter capsaicin creams and 4% lidocaine patches are sold at drugstores and are among the least expensive options. Prescription 5% lidocaine patches and the capsaicin 8% patch cost more, and the 8% patch is billed as a clinic procedure because only healthcare professionals may apply it, so coverage depends on your insurance plan. [src:qutenza-label] CBD lotions vary widely in price and are not FDA-reviewed drugs. [src:fda-cbd] HealthCheck did not collect individual retail prices for this article.',

  faqs: [
    {
      q: 'What is the best cream for nerve pain in the feet?',
      a: 'The best-studied topical for diabetic foot neuropathy is the prescription capsaicin 8% patch, Qutenza, which is FDA-approved for that use. [src:qutenza-fda] It helps about 10% more people than a control, so it is not a cure. [src:derry2017]',
    },
    {
      q: 'Does over-the-counter capsaicin cream work for neuropathy?',
      a: 'The evidence is weak. A Cochrane review found too little data to show that creams under 1% work, and concluded they probably have no meaningful effect beyond placebo. [src:derry2012] The AAN guideline rates capsaicin overall as possibly helpful with a small effect. [src:aan2022]',
    },
    {
      q: 'Do lidocaine patches work for diabetic neuropathy?',
      a: 'They help some people, but no good-quality randomized trials confirm it for neuropathic pain. [src:derry2014] The prescription 5% patch is FDA-approved only for pain after shingles. [src:lidoderm-label]',
    },
    {
      q: 'How long does it take for capsaicin cream to work?',
      a: 'Low-strength capsaicin cream is applied three to four times a day, and best results typically appear after two to four weeks of continuous use. [src:zostrix-label] The 8% patch is a single 30-minute clinic application that may be repeated every three months. [src:qutenza-label]',
    },
    {
      q: 'Is the burning from capsaicin cream normal?',
      a: 'Yes, a burning feeling is expected and usually fades within several days of regular use. Stop and contact a doctor if blistering occurs or severe burning persists. [src:zostrix-label]',
    },
    {
      q: 'Does CBD cream help neuropathy?',
      a: 'One 29-person, four-week trial reported less pain with a topical CBD oil, but that is not enough evidence to recommend it. [src:xu2020] CBD creams are not FDA-approved drugs, so their contents are not FDA-verified. [src:fda-cbd]',
    },
    {
      q: 'Is Qutenza painful?',
      a: 'It can be. The label warns of substantial burning during and after application, even after a numbing cream, and clinicians use cooling and pain medicine to manage it. [src:qutenza-label]',
    },
    {
      q: 'Can you use a heating pad with a nerve pain cream?',
      a: 'No. Lidocaine and capsaicin labels warn against heating pads or applying heat to the treated area, and people with diabetes should not use heating pads on their feet at all. [src:salonpas-label] [src:zostrix-label] [src:medlineplus-foot]',
    },
  ],

  quotes: [
    {
      text: 'In patients preferring topical, nontraditional, or nonpharmacologic interventions, providers may offer topicals (capsaicin, glyceryl trinitrate spray, Citrullus colocynthis), nontraditional (ginkgo biloba), and/or nonpharmacologic interventions (CBT, exercise, Tai Chi, mindfulness) (Level C).',
      attribution: 'American Academy of Neurology, painful diabetic polyneuropathy guideline update, recommendation 5b',
      sourceId: 'aan2022',
    },
    {
      text: 'Do not dispense QUTENZA to patients for self-administration or handling. Only physicians or healthcare professionals are to administer and handle QUTENZA.',
      attribution: 'Qutenza prescribing information',
      sourceId: 'qutenza-label',
    },
  ],

  sources: [
    { id: 'derry2017', title: 'Topical capsaicin (high concentration) for chronic neuropathic pain in adults', publisher: 'Derry S et al. Cochrane Database of Systematic Reviews, CD007393', url: 'https://doi.org/10.1002/14651858.CD007393.pub4', date: '2017' },
    { id: 'derry2012', title: 'Topical capsaicin (low concentration) for chronic neuropathic pain in adults', publisher: 'Derry S, Moore RA. Cochrane Database of Systematic Reviews, CD010111', url: 'https://doi.org/10.1002/14651858.CD010111', date: '2012' },
    { id: 'derry2014', title: 'Topical lidocaine for neuropathic pain in adults', publisher: 'Derry S et al. Cochrane Database of Systematic Reviews, CD010958', url: 'https://doi.org/10.1002/14651858.CD010958.pub2', date: '2014' },
    { id: 'aan2022', title: 'Oral and topical treatment of painful diabetic polyneuropathy: practice guideline update', publisher: 'Price R et al. American Academy of Neurology', url: 'https://www.aan.com/Guidelines/home/GetGuidelineContent/1038', date: '2022' },
    { id: 'asco2020', title: 'Prevention and Management of Chemotherapy-Induced Peripheral Neuropathy in Survivors of Adult Cancers: ASCO Guideline Update', publisher: 'Loprinzi CL et al. Journal of Clinical Oncology', url: 'https://doi.org/10.1200/JCO.20.01399', date: '2020' },
    { id: 'qutenza-label', title: 'QUTENZA (capsaicin) 8% topical system, prescribing information', publisher: 'DailyMed, U.S. National Library of Medicine', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3ffbbcb0-ad93-4f15-bb38-5da76a71c735', date: '2026-07-09' },
    { id: 'qutenza-fda', title: 'Drugs@FDA: QUTENZA, NDA 022395 (supplement 19, new indication, approved 07/17/2020)', publisher: 'U.S. Food and Drug Administration', url: 'https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=022395', date: '2020-07-17' },
    { id: 'lidoderm-label', title: 'LIDODERM (lidocaine patch 5%), prescribing information', publisher: 'DailyMed, U.S. National Library of Medicine', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=db0092f5-02a0-4076-ac32-969f075a6ab1', date: '2022-12' },
    { id: 'salonpas-label', title: 'Salonpas Lidocaine Pain Relieving patch (lidocaine 4%), Drug Facts', publisher: 'DailyMed, U.S. National Library of Medicine', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=63911880-8194-4c7d-a72f-cab94761b2d7', date: '2026-01-02' },
    { id: 'zostrix-label', title: 'Zostrix Original Strength (capsaicin) cream, Drug Facts', publisher: 'DailyMed, U.S. National Library of Medicine', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0eb78397-d6a1-4086-9d6c-02b45b3b9424', date: '2020-12-18' },
    { id: 'ozdemir2024', title: 'Topical menthol for chemotherapy-induced peripheral neuropathy: a randomised controlled trial in breast cancer', publisher: 'Ozdemir D et al. BMJ Supportive & Palliative Care', url: 'https://doi.org/10.1136/spcare-2023-004483', date: '2024' },
    { id: 'xu2020', title: 'The Effectiveness of Topical Cannabidiol Oil in Symptomatic Relief of Peripheral Neuropathy of the Lower Extremities', publisher: 'Xu DH, Cullen BD, Tang M, Fang Y. Current Pharmaceutical Biotechnology', url: 'https://doi.org/10.2174/1389201020666191202111534', date: '2020' },
    { id: 'fda-cbd', title: 'FDA Regulation of Cannabis and Cannabis-Derived Products, Including Cannabidiol (CBD)', publisher: 'U.S. Food and Drug Administration', url: 'https://www.fda.gov/news-events/public-health-focus/fda-regulation-cannabis-and-cannabis-derived-products-including-cannabidiol-cbd', date: '2024-07-16' },
    { id: 'medlineplus-foot', title: 'Diabetes - taking care of your feet', publisher: 'MedlinePlus, U.S. National Library of Medicine', url: 'https://medlineplus.gov/ency/patientinstructions/000081.htm', date: '2026-05-18' },
    { id: 'niddk-pn', title: 'Peripheral Neuropathy', publisher: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIH)', url: 'https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/nerve-damage-diabetic-neuropathies/peripheral-neuropathy', date: '2018' },
  ],
};
