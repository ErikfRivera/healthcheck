import type { PublishedArticle } from './types';

export const atHomeA1cTestKits: PublishedArticle = {
  slug: 'at-home-a1c-test-kits',
  useCase: 'diabetes',
  title: 'At-home A1C test kits',
  headings: { whoFor: 'Who should use an at-home A1C test?', notFor: 'Who should skip an at-home A1C test?', cost: 'How much does an at-home A1C test cost?' },
  question: 'Are at-home A1C test kits accurate?',
  seoTitle: 'Are at-home A1C test kits accurate? What to know',
  meta: "How accurate at-home A1C tests are, which are FDA-cleared, why they can’t diagnose diabetes, what skews results, how often to test and what kits cost.",
  dek: "Finger-prick A1C kits can track diabetes control, but they are cleared for monitoring, not diagnosis. Here is what the FDA labels, the NGSP standard and the studies say.",
  type: 'At-home tests',
  format: 'Review',
  thumb: 'A1C',
  published: '2026-12-05',
  updated: '2026-12-05',

  answer:
    "An at-home A1C test kit measures hemoglobin A1C, a blood marker of your average blood sugar over roughly the past three months, either with a small analyzer you use at home or with a finger-prick sample you mail to a lab. FDA-cleared kits that use NGSP-certified methods can be reasonably accurate for tracking diabetes control, but they are cleared for monitoring, not for diagnosing or screening, so a high home result needs a confirmatory lab test ordered by a clinician. [src:niddk-a1c] [src:fda-k141944] [src:ada-soc-2026-diagnosis]",

  takeaways: [
    "An A1C of 5.7% to 6.4% indicates prediabetes and 6.5% or higher indicates diabetes, but the American Diabetes Association says the test used for diagnosis should be done in a laboratory with an NGSP-certified method. [src:ada-soc-2026-diagnosis]",
    "FDA-cleared home and mail-in A1C kits carry labels limiting them to monitoring people who already have diabetes; the mail-in Home Access and Q-Pad tests state they are not to be used to diagnose or screen for diabetes. [src:fda-k141944] [src:fda-k231465]",
    "Even a well-run lab test varies: an A1C of 6.8% on one test could read anywhere from 6.4% to 7.2% on a repeat of the same sample. [src:niddk-a1c]",
    "Anemia, iron deficiency, recent blood loss or transfusion, kidney failure, dialysis, pregnancy and some hemoglobin variants can make A1C read falsely high or low. [src:niddk-a1c] [src:ada-soc-2026-diagnosis]",
    "About 11.0 million U.S. adults have diabetes without knowing it, and an estimated 115.2 million adults have prediabetes. [src:cdc-ndsr]",
    "People with diabetes should have an A1C at least twice a year, and people with prediabetes should be retested yearly. [src:niddk-a1c] [src:ada-soc-2026-diagnosis]",
  ],

  atAGlance: [
    { label: 'What it measures', value: 'Average blood glucose over about the past 3 months [src:niddk-a1c]' },
    { label: 'Diagnostic cutoffs (lab test)', value: 'Below 5.7% normal; 5.7% to 6.4% prediabetes; 6.5% or higher diabetes [src:ada-soc-2026-diagnosis]' },
    { label: 'Cleared uses of home kits', value: 'Monitoring people with diabetes; not diagnosis or screening [src:fda-k090413] [src:fda-k141944]' },
    { label: 'Accuracy standard to look for', value: 'NGSP certification: 36 of 40 results within ±5% of a reference lab [src:ngsp-criteria]' },
    { label: 'Who should not rely on it', value: 'People with anemia, hemoglobin variants, kidney failure or dialysis, or who are pregnant [src:ada-soc-2026-diagnosis]' },
    { label: 'Fasting needed', value: 'No [src:niddk-a1c]' },
    { label: 'Typical cost (December 2026)', value: '$39 for a self-ordered lab-drawn test at Labcorp; $64.99 for a 4-test home analyzer pack [src:labcorp-ondemand-prices] [src:tdhealthstore-a1cnow]' },
  ],

  sections: [
    {
      id: 'what-does-an-a1c-test-measure',
      heading: 'What does an at-home A1C test measure?',
      paragraphs: [
        "An at-home A1C test measures the share of your hemoglobin, the oxygen-carrying protein in red blood cells, that has glucose attached to it. Because red blood cells live for a few months, the result reflects your average blood glucose over roughly the past three months rather than your sugar level at the moment of the finger prick. [src:niddk-a1c]",
        "That is why A1C needs no fasting and can be taken at any time of day. [src:niddk-a1c] It is also why A1C cannot show short-term swings: a week of high readings or a single low will barely move it. People who use insulin or have frequent lows still need a glucose meter or continuous glucose monitor for day-to-day decisions.",
        "The American Diabetes Association (ADA) uses these A1C ranges for adults who are not pregnant, when the test is done in a laboratory with an NGSP-certified method: [src:ada-soc-2026-diagnosis]",
      ],
      table: {
        caption: 'A1C ranges used for diagnosis (ADA Standards of Care 2026, laboratory test)',
        columns: ['A1C result', 'Category', 'What usually happens next'],
        rows: [
          ['Below 5.7%', 'Normal', 'Repeat screening at least every 3 years from age 35, sooner with risk factors [src:ada-soc-2026-diagnosis]'],
          ['5.7% to 6.4%', 'Prediabetes', 'Retest yearly and work on risk reduction [src:ada-soc-2026-diagnosis]'],
          ['6.5% or higher', 'Diabetes (if confirmed)', 'A second test on a different day confirms the diagnosis unless symptoms are clear [src:niddk-a1c]'],
        ],
      },
    },
    {
      id: 'are-at-home-a1c-tests-fda-cleared',
      heading: 'Are at-home A1C test kits FDA-cleared, and what for?',
      paragraphs: [
        "Several at-home A1C tests are FDA-cleared, but the home and mail-in A1C kits in FDA records reviewed for this guide are cleared for monitoring diabetes, not for diagnosing it. The FDA regulates glycosylated hemoglobin assays as Class II devices. [src:fda-864-7470]",
        "There are two basic designs. A home analyzer gives a result in minutes: the A1CNow Self Check, for example, was cleared for home and professional use for monitoring glycemic control in people with diabetes. [src:fda-k090413] A mail-in kit has you collect drops of blood onto filter paper and post it to a laboratory: the Home Access A1C Test is cleared for monitoring the long-term control of blood sugar in people with diabetes, and its label says it is not to be used to diagnose or screen for diabetes. [src:fda-k141944] A newer mail-in test, the Q-Pad A1c Test, measures A1C from menstrual blood collected on a modified pad; it is cleared over the counter for monitoring women with diabetes and carries the same no-diagnosis, no-screening limit. [src:fda-k231465]",
        "This matters because many direct-to-consumer A1C kits are marketed with words like “diabetes risk” or “screening.” Some of those are laboratory-developed services run by CLIA-certified labs rather than FDA-cleared home devices. CLIA is the federal program, run by the Centers for Medicare & Medicaid Services, that sets quality standards for laboratories testing human samples. [src:cms-clia] A CLIA-certified lab is a meaningful quality floor, but it is not the same as FDA clearance for home diagnosis, and no home kit replaces the confirmatory test the ADA calls for. [src:ada-soc-2026-diagnosis]",
      ],
      bullets: [
        "Check the box or website for an FDA 510(k) number and read the intended use; “monitoring” is the norm. [src:fda-k141944]",
        "Look for a statement that the method is NGSP-certified; certificates expire after one year, so the claim should be current. [src:ngsp-criteria]",
        "For mail-in kits, confirm the testing lab is CLIA-certified. [src:cms-clia]",
      ],
    },
    {
      id: 'how-accurate-are-at-home-a1c-tests',
      heading: 'How accurate are at-home A1C test kits compared with a lab?',
      paragraphs: [
        "Well-made A1C kits used correctly can come close to a lab result, but accuracy varies by device, by how the kit is stored and handled, and by the user’s technique. The benchmark is the NGSP, which certifies that A1C methods give results comparable with those used in the landmark Diabetes Control and Complications Trial. [src:niddk-a1c] To be certified, a manufacturer must get at least 36 of 40 patient samples within ±5% of a secondary reference laboratory, and the certificate lasts one year. [src:ngsp-criteria] The Home Access mail-in test’s FDA summary, for example, states that it is NGSP-certified. [src:fda-k141944]",
        "Independent testing shows devices are not interchangeable. A 2018 evaluation of four point-of-care A1C analyzers found two with excellent performance, one acceptable, and one (the A1Care) that failed all criteria because its results varied too much. [src:lenters-westra-2018] Those were clinic devices, but the lesson carries over to home analyzers: certification and published data matter.",
        "Real-world use adds error. In a community clinic study of the single-use A1CNow+ device, readings differed from a standardized venous lab test by an average of 0.68 to 1.36 percentage points before the clinic standardized how test strips were stored; after that, the gap narrowed to 0.33 to 0.41 points in people with prediabetes or controlled diabetes but stayed at 1.26 points in people with uncontrolled diabetes. [src:semreen-2021] A difference of half a point is enough to move someone across the 5.7% or 6.5% line, which is one reason home results should not be used to diagnose.",
        "Even laboratory A1C has some built-in wobble. The NIDDK gives the example that a result of 6.8% could come back anywhere from 6.4% to 7.2% if the same blood sample were tested again. [src:niddk-a1c]",
      ],
    },
    {
      id: 'what-makes-a1c-results-wrong',
      heading: 'What conditions make A1C test results inaccurate?',
      paragraphs: [
        "Anything that changes how long red blood cells live, or that interferes with the chemistry of a particular test, can make A1C read falsely high or low. The ADA lists altered red blood cell turnover (anemia, iron status, splenectomy, blood loss, transfusion, hemolysis, G6PD deficiency, erythropoietin treatment), HIV, cirrhosis, kidney failure, dialysis and pregnancy among the factors that affect A1C. [src:ada-soc-2026-diagnosis] It says A1C may not be a suitable diagnostic test in people with anemia, people treated with erythropoietin, or people on hemodialysis or HIV treatment. [src:ada-soc-2026-diagnosis]",
        "Iron-deficiency anemia can push A1C falsely high, while conditions that shorten red cell life, such as recent blood loss, sickle cell disease or hemodialysis, can shift results too. [src:niddk-a1c]",
        "Hemoglobin variants are a particular problem for home kits. Variants are more common in people of African, Mediterranean or Southeast Asian descent, most carriers have no symptoms, and some A1C methods give falsely high or low results in their presence. [src:niddk-a1c] The Home Access mail-in test’s labeling, for instance, warns users not to use it if they have hemoglobin S, hemoglobin C or elevated hemoglobin F. [src:fda-k141944]",
        "Pregnancy changes the picture as well. Doctors may use A1C early in pregnancy to look for diabetes that was present beforehand, but gestational diabetes is checked with glucose tolerance tests, usually between 24 and 28 weeks. [src:niddk-a1c]",
      ],
      bullets: [
        "If your home A1C and your glucose readings do not match, suspect interference and ask for a lab test with a different method. [src:ada-soc-2026-diagnosis]",
        "If you have sickle cell trait or another known variant, ask your clinician which A1C method is reliable for you; the NGSP keeps a list of assay interferences. [src:ada-soc-2026-diagnosis]",
      ],
    },
    {
      id: 'who-should-use-an-at-home-a1c-test',
      heading: 'Who should use an at-home A1C test, and can it screen for diabetes?',
      paragraphs: [
        "At-home A1C tests are most useful for people already diagnosed with diabetes who want an extra check between appointments, and least useful as a stand-alone screening test. The ADA recommends that point-of-care A1C testing for screening and diagnosis be limited to FDA-approved devices in CLIA-certified labs doing moderate-complexity or higher testing with trained staff. [src:ada-soc-2026-diagnosis] The NIDDK is blunter: point-of-care tests should not be used for diagnosis. [src:niddk-a1c]",
        "The case for knowing your number is strong. The CDC estimates 40.1 million Americans, 12.0% of the population, had diabetes in 2023, and 27.6% of adults with diabetes, about 11.0 million people, were undiagnosed. [src:cdc-ndsr] Another 115.2 million adults have prediabetes, including an estimated 52.1% of people 65 and older. [src:cdc-ndsr]",
        "So a home or mail-in kit can be a prompt: a result of 5.7% or more is a good reason to book a visit. [src:ada-soc-2026-diagnosis] But a normal home result does not rule anything out if you have symptoms or strong risk factors, and an abnormal one is not a diagnosis. The ADA recommends screening everyone from age 35, and testing at any age for adults with overweight or obesity who have one or more other risk factors, using a lab A1C, fasting glucose or glucose tolerance test, any of which a primary care visit can arrange. [src:ada-soc-2026-diagnosis]",
      ],
    },
    {
      id: 'how-often-to-test-a1c',
      heading: 'How often should you check your A1C at home?',
      paragraphs: [
        "Most people with diabetes need an A1C at least twice a year, and more often when treatment is changing or goals are not being met. [src:niddk-a1c] Because A1C reflects about three months of glucose [src:niddk-a1c], checking it much more often than that tells you little that is new.",
        "For people without diabetes, the ADA suggests yearly testing if you have prediabetes and repeat screening at least every three years if your results are normal. [src:ada-soc-2026-diagnosis] A home kit can fill a gap between those checks, but it should not replace the lab test your clinician uses to adjust treatment.",
      ],
    },
  ],

  whoFor: [
    "Adults already diagnosed with diabetes who want to monitor control between clinic visits. [src:fda-k090413]",
    "People who live far from a lab or have trouble getting to appointments, as a prompt to seek care. [src:fda-k141944]",
    "People with prediabetes who want to track progress, alongside their yearly clinic test. [src:ada-soc-2026-diagnosis]",
  ],
  notFor: [
    "Anyone trying to diagnose or rule out diabetes; home kits are not cleared for that. [src:fda-k141944] [src:fda-k231465]",
    "People with anemia, recent blood loss or transfusion, kidney failure or dialysis, or who take erythropoietin. [src:ada-soc-2026-diagnosis]",
    "People with hemoglobin S, C or elevated hemoglobin F, unless the kit states it is unaffected. [src:fda-k141944]",
    "Pregnant people, who need glucose-based testing for gestational diabetes. [src:niddk-a1c]",
    "Anyone with symptoms of high blood sugar such as heavy thirst, frequent urination or unexplained weight loss, who should see a clinician promptly. [src:ada-soc-2026-diagnosis]",
  ],

  doctor:
    "See a clinician if a home A1C is 5.7% or higher, so it can be confirmed with an NGSP-certified laboratory test; a diabetes diagnosis needs a second abnormal result unless symptoms are obvious. [src:ada-soc-2026-diagnosis] [src:niddk-a1c] Seek care promptly for excessive thirst, frequent urination or unexplained weight loss, which can signal high blood sugar regardless of your A1C. [src:ada-soc-2026-diagnosis] If you have diabetes, talk to your care team before changing any medicine on the basis of a home reading, and ask for a lab test if home results do not match your glucose meter. [src:ada-soc-2026-diagnosis]",

  cost:
    "Prices checked in December 2026: Labcorp OnDemand listed its Diabetes Risk (HbA1c) Test at $39, with the blood drawn at a Labcorp location. [src:labcorp-ondemand-prices] Mail-in fingerstick kits from consumer testing companies usually cost more than a self-ordered lab draw. An online diabetes-supply retailer listed a four-test A1CNow Self Check home analyzer pack at $64.99, though it showed as sold out. [src:tdhealthstore-a1cnow] An A1C ordered by your own clinician as part of diabetes screening or care is usually covered by insurance, which often makes it the cheapest route.",

  faqs: [
    {
      q: 'Are at-home A1C tests as accurate as a lab test?',
      a: "Good kits using NGSP-certified methods can come close, but they are less reliable than a venous lab draw. [src:ngsp-criteria] In one clinic study, a single-use A1C device differed from the lab by 0.33 to 1.26 percentage points depending on the patient group. [src:semreen-2021]",
    },
    {
      q: 'Can I diagnose diabetes with a home A1C test?',
      a: "No. FDA-cleared home and mail-in A1C tests are labeled for monitoring, and mail-in kits such as Home Access state they are not to be used to diagnose or screen for diabetes. [src:fda-k141944] The ADA says diagnostic A1C should be done in a lab using an NGSP-certified method. [src:ada-soc-2026-diagnosis]",
    },
    {
      q: 'What A1C level is prediabetes?',
      a: "An A1C of 5.7% to 6.4% indicates prediabetes, and 6.5% or higher indicates diabetes when confirmed. [src:ada-soc-2026-diagnosis] Within the prediabetes range, a higher A1C means a higher risk of developing diabetes. [src:niddk-a1c]",
    },
    {
      q: 'Do I need to fast before an A1C test?',
      a: "No. A1C reflects average glucose over about three months, so it can be taken at any time of day without fasting. [src:niddk-a1c]",
    },
    {
      q: 'What can make an A1C result falsely high or low?',
      a: "Iron-deficiency anemia, blood loss, transfusion, kidney failure, dialysis, pregnancy and some hemoglobin variants can all distort A1C. [src:niddk-a1c] [src:ada-soc-2026-diagnosis]",
    },
    {
      q: 'How often should I check my A1C?',
      a: "People with diabetes should test at least twice a year, more often if not meeting goals. [src:niddk-a1c] People with prediabetes should be tested yearly. [src:ada-soc-2026-diagnosis]",
    },
    {
      q: 'How much does an at-home A1C test cost?',
      a: "In December 2026, Labcorp OnDemand listed a self-ordered A1C test with a blood draw at its locations at $39; mail-in fingerstick kits generally cost more. [src:labcorp-ondemand-prices] A four-test home analyzer pack was listed at $64.99. [src:tdhealthstore-a1cnow]",
    },
    {
      q: 'What does NGSP certified mean on an A1C test?',
      a: "It means the method gave results within ±5% of a reference laboratory on at least 36 of 40 samples, traceable to the Diabetes Control and Complications Trial standard. [src:ngsp-criteria] Certification lasts one year. [src:ngsp-criteria]",
    },
  ],

  quotes: [
    {
      text: 'Point-of-care A1C testing for diabetes screening and diagnosis should be restricted to devices approved for diagnosis by the U.S. Food and Drug Administration at Clinical Laboratory Improvement Amendments–certified laboratories that perform testing of moderate complexity or higher by trained personnel.',
      attribution: 'American Diabetes Association, Standards of Care in Diabetes—2026, recommendation 2.2b',
      sourceId: 'ada-soc-2026-diagnosis',
    },
    {
      text: 'Blood samples analyzed in a doctor’s office or clinic, known as point-of-care tests, should not be used for diagnosis.',
      attribution: 'National Institute of Diabetes and Digestive and Kidney Diseases',
      sourceId: 'niddk-a1c',
    },
  ],

  sources: [
    { id: 'ada-soc-2026-diagnosis', title: '2. Diagnosis and Classification of Diabetes: Standards of Care in Diabetes—2026', publisher: 'American Diabetes Association (Diabetes Care)', url: 'https://doi.org/10.2337/dc26-S002', date: '2026' },
    { id: 'niddk-a1c', title: 'The A1C Test & Diabetes', publisher: 'National Institute of Diabetes and Digestive and Kidney Diseases', url: 'https://www.niddk.nih.gov/health-information/diagnostic-tests/a1c-test', date: '2018' },
    { id: 'cdc-ndsr', title: 'National Diabetes Statistics Report', publisher: 'Centers for Disease Control and Prevention', url: 'https://www.cdc.gov/diabetes/php/data-research/index.html', date: '2026-09-16' },
    { id: 'ngsp-criteria', title: 'Summary of NGSP Criteria', publisher: 'NGSP', url: 'https://ngsp.org/critsumm.asp', date: 'accessed 2026-12' },
    { id: 'fda-864-7470', title: '21 CFR 864.7470: Glycosylated hemoglobin assay', publisher: 'U.S. Food and Drug Administration (Electronic Code of Federal Regulations)', url: 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-864/subpart-H/section-864.7470', date: 'accessed 2026-12' },
    { id: 'fda-k090413', title: '510(k) Summary K090413: A1CNow+ (professional use) and A1CNow Self Check (home use)', publisher: 'U.S. Food and Drug Administration', url: 'https://www.accessdata.fda.gov/cdrh_docs/pdf9/K090413.pdf', date: '2009-05-14' },
    { id: 'fda-k141944', title: '510(k) Summary K141944: Home Access A1C Test', publisher: 'U.S. Food and Drug Administration', url: 'https://www.accessdata.fda.gov/cdrh_docs/pdf14/K141944.pdf', date: '2015-03-13' },
    { id: 'fda-k231465', title: '510(k) Summary K231465: Q-Pad Test System', publisher: 'U.S. Food and Drug Administration', url: 'https://www.accessdata.fda.gov/cdrh_docs/pdf23/K231465.pdf', date: '2023-12-06' },
    { id: 'lenters-westra-2018', title: 'Evaluation of Four HbA1c Point-of-Care Devices Using International Quality Targets: Are They Fit for the Purpose? (Lenters-Westra E, English E)', publisher: 'Journal of Diabetes Science and Technology', url: 'https://doi.org/10.1177/1932296818785612', date: '2018' },
    { id: 'semreen-2021', title: 'Accuracy of a Point-of-Care Hemoglobin A1c Assay: A Community Outreach Project (Semreen N, et al.; meeting abstract)', publisher: 'Journal of the Endocrine Society', url: 'https://europepmc.org/articles/PMC8265968', date: '2021' },
    { id: 'cms-clia', title: 'Clinical Laboratory Improvement Amendments (CLIA)', publisher: 'Centers for Medicare & Medicaid Services', url: 'https://www.cms.gov/medicare/quality/clinical-laboratory-improvement-amendments', date: '2026-11-27' },
    { id: 'labcorp-ondemand-prices', title: 'Diabetes & Kidney Function tests (Diabetes Risk HbA1c Test and At-Home Collection Test)', publisher: 'Labcorp OnDemand', url: 'https://www.ondemand.labcorp.com/catalog?category=21', date: 'accessed 2026-12' },
    { id: 'tdhealthstore-a1cnow', title: 'A1CNow Self Check - 4 Count At-Home A1C Test Kit', publisher: 'TD Health Store', url: 'https://tdhealthstore.com/collections/a1cnow%C2%AE-self-check', date: 'accessed 2026-12' },
  ],
};
