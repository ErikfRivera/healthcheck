/**
 * SAMPLE ARTICLE CONTENT for the draft reviews in catalog.ts.
 *
 * These pages show the structure every HealthCheck review will follow, built
 * for search and AI answer engines (see the AEO notes in README):
 * a question-shaped H1, a two-sentence answer first, key takeaways, a picks
 * table, the selection criteria, who it is for and not for, when to see a
 * doctor, cost, a visible FAQ and the sources the finished review will cite.
 *
 * Rules for this file, because these are health pages (BRAND.md §6):
 * - General, conservative statements only. No statistics, no quotes, no
 *   product rankings and no named products: those arrive with the real
 *   review, each with a source.
 * - No reviewer is credited. A draft is never `reviewedBy` anyone.
 * - Every page shows "Medical review: pending", is noindex, and is left
 *   out of the sitemap. Publishing unreviewed placeholder pages for search
 *   is what Google calls scaled content abuse; these exist to show layout.
 */

export interface Article {
  /** H1 and <title>, phrased the way people ask. */
  question: string;
  meta: string;
  /** Two sentences: the definition, then the direct answer. */
  answer: string;
  takeaways: string[];
  /** Labels for the picks table; products are chosen during the review. */
  picks: { label: string; forWho: string }[];
  criteria: { name: string; why: string }[];
  whoFor: string[];
  notFor: string[];
  /** When to see a doctor instead of, or as well as, buying the product. */
  doctor: string;
  cost: string;
  faqs: { q: string; a: string }[];
  /** Bodies and documents the finished review will cite. */
  sources: string[];
}

export const articles: Record<string, Article> = {
  /* — Diabetes ─────────────────────────────────────────────────────── */
  'best-continuous-glucose-monitors': {
    question: 'What is the best continuous glucose monitor?',
    meta: 'How prescription and over-the-counter continuous glucose monitors compare on alerts, accuracy, wear time, compatibility and cost, and who each type suits.',
    answer:
      'A continuous glucose monitor (CGM) is a small wearable sensor that measures glucose in the fluid under the skin every few minutes and sends the readings to a phone or reader. The best CGM depends on whether you use insulin, whether you need alarms for low blood sugar, and whether you are buying a prescription or an over-the-counter model.',
    takeaways: [
      'Prescription CGMs offer high and low glucose alarms and can link to insulin pumps; over-the-counter CGMs are aimed at adults who do not use insulin.',
      'A CGM reads interstitial fluid, so its numbers lag behind a fingerstick, most noticeably when glucose is changing quickly.',
      'Wear time, warm-up period, app features and insurance coverage drive most of the difference in cost between models.',
      'A CGM informs decisions; changes to insulin or medication belong with your care team.',
    ],
    picks: [
      { label: 'Best overall', forWho: 'Most people who need alerts and a reliable app' },
      { label: 'Best for insulin users', forWho: 'Type 1 and insulin-treated type 2 diabetes, including pump users' },
      { label: 'Best over the counter', forWho: 'Adults not on insulin who want to see how food and activity affect glucose' },
      { label: 'Best for low-glucose alerts', forWho: 'People with frequent or unnoticed lows' },
    ],
    criteria: [
      { name: 'Accuracy and clearance', why: 'FDA clearance and the published accuracy data for each sensor.' },
      { name: 'Alerts', why: 'Configurable high, low and urgent-low alarms, and who can be notified.' },
      { name: 'Wear time and warm-up', why: 'How often the sensor is replaced and how long before readings start.' },
      { name: 'Compatibility', why: 'Phones, smartwatches, insulin pumps and sharing with caregivers.' },
      { name: 'Cost and coverage', why: 'Cash price per month and how insurers and Medicare cover it.' },
    ],
    whoFor: [
      'People with type 1 diabetes.',
      'People with type 2 diabetes who use insulin or have frequent low blood sugar.',
      'Adults without diabetes medication who want glucose feedback, ideally with input from a clinician.',
    ],
    notFor: [
      'Anyone hoping a CGM will diagnose diabetes. Diagnosis uses lab tests such as A1C or fasting glucose.',
      'Anyone who would act on a surprising reading without confirming it when it does not match how they feel.',
    ],
    doctor:
      'Talk to your clinician before using CGM readings to adjust insulin. Get urgent care for signs of very low or very high blood sugar, such as confusion, fainting, vomiting or fast, deep breathing.',
    cost: 'CGM cost depends on the sensor, how often it is replaced and whether insurance or Medicare covers it. The finished review will list current cash and covered prices for each pick, with the date they were checked.',
    faqs: [
      {
        q: 'Do you need a prescription for a continuous glucose monitor?',
        a: 'Not always. Some CGMs are sold over the counter, mainly for adults who do not use insulin. CGMs with alarms designed for insulin users generally need a prescription.',
      },
      {
        q: 'How accurate is a CGM compared with a fingerstick?',
        a: 'Current CGMs are accurate enough for everyday decisions in most situations, but readings can differ from a fingerstick, especially after meals or exercise when glucose moves quickly. Check with a fingerstick when a reading does not match your symptoms.',
      },
      {
        q: 'Can you shower or swim with a CGM?',
        a: 'Most current sensors are water resistant for showering and swimming within limits set by the manufacturer. Check each model’s instructions before swimming.',
      },
    ],
    sources: [
      'American Diabetes Association, Standards of Care in Diabetes',
      'U.S. Food and Drug Administration device clearances',
      'Manufacturer accuracy studies',
      'Medicare coverage policy for CGMs',
    ],
  },

  'best-blood-glucose-meters': {
    question: 'What is the best blood glucose meter?',
    meta: 'How fingerstick blood glucose meters compare on accuracy standards, test strip cost, ease of use and data sharing.',
    answer:
      'A blood glucose meter measures the sugar in a drop of blood from a fingerstick and shows the result in seconds. The best meter is one that meets current accuracy standards, uses test strips you can afford over a year, and is easy for you to read and handle.',
    takeaways: [
      'Test strips, not the meter, are the main long-term cost, so price the strips before choosing a meter.',
      'Meters sold in the U.S. are cleared by the FDA; many also state that they meet the international accuracy standard for home meters, ISO 15197.',
      'Large displays, spoken results and simple strip handling matter for people with limited vision or dexterity.',
      'A meter is still the way to check a CGM reading that does not match how you feel.',
    ],
    picks: [
      { label: 'Best overall', forWho: 'Most people testing once or several times a day' },
      { label: 'Best budget', forWho: 'People paying cash for strips' },
      { label: 'Best for low vision', forWho: 'People who need a large display or spoken results' },
      { label: 'Best for data sharing', forWho: 'People who share readings with a clinician or caregiver' },
    ],
    criteria: [
      { name: 'Accuracy', why: 'FDA clearance and the accuracy standard each meter states it meets.' },
      { name: 'Strip cost', why: 'Cash price per strip and how insurers cover them.' },
      { name: 'Ease of use', why: 'Display size, sample size, strip handling and coding.' },
      { name: 'Memory and apps', why: 'Stored readings, averages and export to a phone or clinic.' },
    ],
    whoFor: [
      'Anyone with diabetes whose care plan includes fingerstick checks.',
      'CGM users who need a backup and a way to confirm readings.',
    ],
    notFor: ['Anyone trying to diagnose diabetes at home. Diagnosis uses lab tests.'],
    doctor:
      'Ask your clinician how often to test and what targets to use. Get urgent care for symptoms of very low or very high blood sugar.',
    cost: 'The finished review will compare the meter price and the yearly strip cost for each pick at typical testing frequencies, with the date prices were checked.',
    faqs: [
      {
        q: 'Are cheaper blood glucose meters less accurate?',
        a: 'Not necessarily. Price reflects features and strip pricing more than accuracy. Check that the meter is FDA cleared and states the accuracy standard it meets.',
      },
      {
        q: 'Why do two meters give different readings?',
        a: 'Every meter has an allowed margin of error, and results also vary with the blood sample, hand washing, strip storage and temperature. Small differences between meters are expected.',
      },
      {
        q: 'Can you use any test strips with a meter?',
        a: 'No. Strips are made for specific meters. Using the wrong strips gives unreliable results.',
      },
    ],
    sources: [
      'U.S. Food and Drug Administration guidance on blood glucose monitoring systems',
      'ISO 15197 accuracy standard',
      'American Diabetes Association, Standards of Care in Diabetes',
    ],
  },

  'best-diabetic-socks': {
    question: 'What are the best diabetic socks?',
    meta: 'What diabetic socks do, who needs them, and how non-binding, seamless and moisture-wicking socks compare.',
    answer:
      'Diabetic socks are socks designed to protect feet with reduced sensation or circulation: they have non-binding tops, smooth or seamless toes, and fabrics that keep skin dry. They help most for people with diabetic neuropathy, swelling or a history of foot sores, and add little for people with healthy feet.',
    takeaways: [
      'Seams and tight elastic can rub or constrict without being felt when nerves are damaged.',
      'Moisture-wicking fabric helps keep skin dry, which lowers the chance of blisters and fungal infection.',
      'Diabetic socks are not the same as compression socks; compression should be chosen with a clinician if circulation is poor.',
      'No sock replaces a daily foot check.',
    ],
    picks: [
      { label: 'Best overall', forWho: 'Everyday wear with neuropathy' },
      { label: 'Best for swelling', forWho: 'People whose ankles or feet swell during the day' },
      { label: 'Best for warm weather', forWho: 'People whose feet sweat' },
    ],
    criteria: [
      { name: 'Non-binding top', why: 'Stays up without leaving a mark on the leg.' },
      { name: 'Seamless toe', why: 'No ridge to rub where sensation is reduced.' },
      { name: 'Fabric', why: 'Moisture-wicking blends that dry quickly.' },
      { name: 'Padding and fit', why: 'Cushioning without bunching inside the shoe.' },
    ],
    whoFor: [
      'People with diabetic peripheral neuropathy.',
      'People with foot swelling, previous ulcers or fragile skin.',
    ],
    notFor: [
      'People who need compression for a circulation problem; that is a separate product chosen with a clinician.',
    ],
    doctor:
      'See a clinician promptly for any foot sore, blister, color change or warmth that does not improve, especially if you have diabetes. Foot wounds in diabetes can worsen quickly.',
    cost: 'The finished review will list the price per pair for each pick and note which are eligible for HSA or FSA purchase.',
    faqs: [
      {
        q: 'What is the difference between diabetic socks and compression socks?',
        a: 'Diabetic socks are loose at the top and seamless to avoid rubbing and constriction. Compression socks squeeze the leg on purpose to help blood flow and should be chosen with a clinician if you have circulation problems.',
      },
      {
        q: 'Do you need diabetic socks if you have diabetes?',
        a: 'Not everyone with diabetes needs them. They help most when you have neuropathy, swelling or a history of foot problems.',
      },
      {
        q: 'How often should diabetic socks be replaced?',
        a: 'Replace socks when the fabric thins, the top loosens or the inside becomes rough, since those changes bring back the rubbing the sock is meant to prevent.',
      },
    ],
    sources: [
      'American Diabetes Association guidance on foot care',
      'American Podiatric Medical Association',
    ],
  },

  'at-home-a1c-test-kits': {
    question: 'Are at-home A1C test kits accurate?',
    meta: 'How at-home and mail-in A1C test kits compare with a lab A1C test, and when a home kit is useful.',
    answer:
      'An A1C test measures the share of hemoglobin with glucose attached, which reflects average blood sugar over roughly the past two to three months. At-home A1C kits, either instant or mailed to a lab, are useful for tracking between visits, but a diagnosis of diabetes or prediabetes should be made from a lab test.',
    takeaways: [
      'Mail-in kits are analyzed by a laboratory; instant kits give a result at home within minutes.',
      'Results can be affected by anemia, recent blood loss and some hemoglobin variants.',
      'A home result that suggests diabetes or prediabetes should be confirmed with your clinician.',
    ],
    picks: [
      { label: 'Best mail-in kit', forWho: 'People who want a lab-run result without a clinic visit' },
      { label: 'Best instant kit', forWho: 'People tracking A1C between appointments' },
    ],
    criteria: [
      { name: 'Lab certification', why: 'Whether the lab or device is certified to the standard used for A1C.' },
      { name: 'Sample collection', why: 'How easy the fingerstick and sample are to get right.' },
      { name: 'Turnaround', why: 'Time from sample to result.' },
      { name: 'Clinician follow-up', why: 'Whether abnormal results are reviewed by a clinician.' },
    ],
    whoFor: ['People with diabetes tracking control between visits.', 'People curious about their risk who will follow up on an abnormal result.'],
    notFor: [
      'People with anemia or a known hemoglobin variant, whose A1C may be misleading.',
      'Anyone using a home kit in place of diagnosis by a clinician.',
    ],
    doctor: 'Share any result in the prediabetes or diabetes range with a clinician, who will confirm it with a lab test.',
    cost: 'The finished review will compare the price per test of each kit, including any physician-review fee.',
    faqs: [
      {
        q: 'Can an at-home A1C test diagnose diabetes?',
        a: 'No. A home kit can flag a result worth acting on, but diabetes and prediabetes are diagnosed with lab tests ordered by a clinician.',
      },
      {
        q: 'How often should A1C be checked?',
        a: 'Many people with diabetes have A1C checked every three to six months, depending on how well controlled it is. Your clinician will set the schedule.',
      },
    ],
    sources: ['American Diabetes Association, Standards of Care in Diabetes', 'National Glycohemoglobin Standardization Program', 'U.S. Food and Drug Administration'],
  },

  /* — Foot neuropathy ──────────────────────────────────────────────── */
  'best-shoes-for-peripheral-neuropathy': {
    question: 'What are the best shoes for peripheral neuropathy?',
    meta: 'What to look for in shoes for numb or painful feet: depth, width, seams, support and removable insoles, and when therapeutic shoes are covered.',
    answer:
      'The best shoes for peripheral neuropathy have a deep, wide toe box, a smooth seam-free interior, a firm supportive sole and a removable insole that can be swapped for a custom one. Because numb feet cannot feel rubbing or pressure, fit and the inside of the shoe matter more than style or cushioning.',
    takeaways: [
      'Extra depth and width leave room for swelling, toe changes and custom inserts.',
      'Seams, stitching and stiff toe caps can cause sores that go unnoticed.',
      'Adjustable closures such as laces or straps keep the fit right as feet swell through the day.',
      'People with diabetes and certain foot conditions may qualify for therapeutic shoes through Medicare.',
    ],
    picks: [
      { label: 'Best overall', forWho: 'Everyday walking with neuropathy' },
      { label: 'Best for swelling', forWho: 'Feet that change size through the day' },
      { label: 'Best house shoe', forWho: 'Protecting feet indoors' },
      { label: 'Best for custom inserts', forWho: 'People prescribed orthotics' },
    ],
    criteria: [
      { name: 'Depth and toe box', why: 'Room for toes and inserts without pressure.' },
      { name: 'Interior', why: 'Smooth lining with no seams over the toes.' },
      { name: 'Closure', why: 'Adjustable laces or straps.' },
      { name: 'Sole and stability', why: 'Firm, non-slip sole that supports balance.' },
    ],
    whoFor: ['People with peripheral neuropathy from diabetes or other causes.', 'People with foot deformities, swelling or past ulcers.'],
    notFor: ['People with an open wound, who need a clinician to fit offloading footwear.'],
    doctor:
      'See a podiatrist or your clinician for any sore, blister or color change on the foot, and before buying shoes if you have had an ulcer.',
    cost: 'The finished review will list prices for each pick and explain how Medicare’s therapeutic shoe benefit works.',
    faqs: [
      {
        q: 'Does Medicare cover shoes for neuropathy?',
        a: 'Medicare Part B covers therapeutic shoes and inserts for some people with diabetes who also have certain foot conditions, when a doctor certifies the need and a qualified supplier fits them.',
      },
      {
        q: 'Should shoes for neuropathy be soft or firm?',
        a: 'A cushioned insole with a firm, stable sole usually works best. Very soft, unstable shoes can make balance harder when the feet are numb.',
      },
      {
        q: 'When is the best time to try on shoes?',
        a: 'Later in the day, when feet are at their largest, wearing the socks you usually wear.',
      },
    ],
    sources: ['American Podiatric Medical Association', 'Centers for Medicare & Medicaid Services, therapeutic shoe benefit', 'American Diabetes Association guidance on foot care'],
  },

  'red-light-therapy-devices-for-neuropathy': {
    question: 'Does red light therapy work for neuropathy?',
    meta: 'What red and near-infrared light therapy devices claim for nerve pain, what the evidence shows, and what to check before buying.',
    answer:
      'Red light therapy, also called photobiomodulation, shines low-level red or near-infrared light on the skin and is marketed to ease nerve pain and numbness. Studies in peripheral neuropathy are small and their results are mixed, so a home device is at best an add-on to proven treatment, not a replacement for it.',
    takeaways: [
      'Some devices are FDA cleared for temporary relief of minor pain, which is not the same as proof they treat neuropathy.',
      'Studies differ in wavelength, dose and session length, which makes them hard to compare.',
      'Light therapy does not address the cause of neuropathy, such as blood sugar or vitamin deficiency.',
    ],
    picks: [
      { label: 'Best foot device', forWho: 'Targeting the soles and tops of both feet' },
      { label: 'Best handheld', forWho: 'Small areas and travel' },
    ],
    criteria: [
      { name: 'Clearance', why: 'Whether the device is FDA cleared, and for what claim.' },
      { name: 'Wavelength and power', why: 'Whether the specifications match those used in studies.' },
      { name: 'Coverage', why: 'How much of the foot one session treats.' },
      { name: 'Refund policy', why: 'Results are uncertain, so the return window matters.' },
    ],
    whoFor: ['People already treated for neuropathy who want to try an add-on, with their clinician’s agreement.'],
    notFor: [
      'Anyone using it instead of treatment for the cause of neuropathy.',
      'People with light-sensitive conditions or taking light-sensitizing medication, unless a clinician agrees.',
    ],
    doctor: 'New or worsening numbness, weakness or pain in the feet needs a medical evaluation to find the cause.',
    cost: 'The finished review will list device prices and return windows for each pick.',
    faqs: [
      {
        q: 'Is red light therapy safe for numb feet?',
        a: 'LED devices used as directed are generally low risk, but follow the session limits and check the skin afterward, since numb skin cannot warn you of irritation.',
      },
      {
        q: 'How long does red light therapy take to work?',
        a: 'Studies use courses of several weeks. If there is no change after a full course, the device is unlikely to help.',
      },
    ],
    sources: ['Peer-reviewed trials of photobiomodulation in peripheral neuropathy', 'U.S. Food and Drug Administration device clearances', 'American Academy of Neurology'],
  },

  'topical-creams-for-nerve-pain': {
    question: 'Capsaicin vs lidocaine vs menthol: which cream is best for nerve pain?',
    meta: 'How capsaicin, lidocaine and menthol creams for nerve pain compare on how they work, evidence, side effects and who should avoid them.',
    answer:
      'Topical creams for nerve pain work on the skin over the painful area: capsaicin depletes pain signals over time, lidocaine numbs the nerves, and menthol creates a cooling sensation that masks pain. Lidocaine and capsaicin have the most evidence for neuropathic pain, and creams cause fewer whole-body side effects than pills.',
    takeaways: [
      'Capsaicin usually burns at first and needs regular use for several weeks before it helps.',
      'Lidocaine creams and patches numb a defined area and act within an hour or so.',
      'Menthol gives short-term relief and is the mildest option.',
      'Wash hands after applying, and keep all three away from eyes and broken skin.',
    ],
    picks: [
      { label: 'Best capsaicin', forWho: 'Ongoing burning pain, with patience for the first weeks' },
      { label: 'Best lidocaine', forWho: 'Pain in a small, defined area' },
      { label: 'Best menthol', forWho: 'Mild pain and quick relief' },
    ],
    criteria: [
      { name: 'Active ingredient and strength', why: 'Over-the-counter strengths differ from prescription versions.' },
      { name: 'Format', why: 'Cream, roll-on or patch, and how easy it is to apply to feet.' },
      { name: 'Evidence', why: 'What trials show for each ingredient in neuropathic pain.' },
      { name: 'Side effects', why: 'Burning, skin irritation and allergy.' },
    ],
    whoFor: ['People with localized nerve pain in the feet or hands.', 'People who want to avoid or reduce oral pain medication.'],
    notFor: ['Anyone with broken skin or a wound in the area.', 'People allergic to an ingredient or to chili peppers, in the case of capsaicin.'],
    doctor: 'Ask a clinician before combining creams with other pain treatments, and about prescription-strength options if over-the-counter creams do not help.',
    cost: 'The finished review will compare the price per application for each pick.',
    faqs: [
      {
        q: 'Why does capsaicin cream burn?',
        a: 'Capsaicin activates the same nerve receptors as chili peppers. With regular use the burning fades as those nerves become less responsive, which is how it reduces pain.',
      },
      {
        q: 'Can you use lidocaine cream every day?',
        a: 'Many people use it daily within the label’s limits on how much and how often. Do not cover large areas or use it under heat.',
      },
    ],
    sources: ['American Academy of Neurology guideline on painful diabetic neuropathy', 'Cochrane reviews of topical capsaicin and lidocaine', 'U.S. Food and Drug Administration drug labels'],
  },

  'best-foot-massagers-for-neuropathy': {
    question: 'Are foot massagers safe for neuropathy?',
    meta: 'Which foot massagers are safer for people with reduced sensation, which features to avoid, and what massage can and cannot do for neuropathy.',
    answer:
      'Foot massagers can ease aching and stiffness, but people with neuropathy cannot always feel when pressure or heat is too strong, so the safest models have gentle settings and no heat or a low, timed heat. Massage may help comfort and circulation in the moment; it does not reverse nerve damage.',
    takeaways: [
      'Heat is the main risk: numb skin can burn without warning.',
      'Adjustable intensity and auto shut-off matter more than the number of modes.',
      'Check feet after every session for redness or marks.',
    ],
    picks: [
      { label: 'Best overall', forWho: 'Gentle daily use without heat' },
      { label: 'Best budget', forWho: 'Simple manual or vibration massage' },
      { label: 'Best with heat', forWho: 'Low, timed heat with a clinician’s approval' },
    ],
    criteria: [
      { name: 'Intensity control', why: 'A genuinely gentle lowest setting.' },
      { name: 'Heat safety', why: 'Heat that can be turned off, with low temperature and a timer.' },
      { name: 'Auto shut-off', why: 'Protects against falling asleep mid-session.' },
      { name: 'Hygiene', why: 'Removable, washable liners.' },
    ],
    whoFor: ['People with neuropathy who want comfort for aching feet and have intact skin.'],
    notFor: ['Anyone with a foot ulcer, infection, blood clot or severe circulation problems.', 'Anyone who cannot check their own feet afterward without help.'],
    doctor: 'Ask your clinician or podiatrist before using a massager if you have diabetes, poor circulation or a history of foot ulcers.',
    cost: 'The finished review will list prices for each pick and note warranty terms.',
    faqs: [
      {
        q: 'Can a foot massager improve neuropathy?',
        a: 'Massage can make feet feel better for a while but does not repair nerves. Treating the cause of neuropathy is what changes its course.',
      },
      {
        q: 'Is heat bad for neuropathy?',
        a: 'Heat is not harmful in itself, but numb skin cannot sense when it is too hot. Use low heat for short periods, or none.',
      },
    ],
    sources: ['American Podiatric Medical Association', 'American Diabetes Association guidance on foot care', 'U.S. Consumer Product Safety Commission'],
  },

  /* — Back pain ────────────────────────────────────────────────────── */
  'best-tens-units-for-back-pain': {
    question: 'Do TENS units work for back pain?',
    meta: 'How home TENS units work for back pain, what the research shows, who should not use one, and how models compare.',
    answer:
      'A TENS (transcutaneous electrical nerve stimulation) unit sends mild electrical pulses through pads on the skin to interfere with pain signals. Some people with back pain find short-term relief, but research on TENS for chronic low back pain is mixed, so it works best as one part of a plan that includes staying active.',
    takeaways: [
      'Relief, when it comes, tends to last while the unit is on and for a short time after.',
      'TENS is low risk for most people but is not for those with pacemakers or implanted defibrillators unless their cardiologist agrees.',
      'Pad placement and intensity settings make a large difference to comfort.',
    ],
    picks: [
      { label: 'Best overall', forWho: 'Most people trying TENS for the first time' },
      { label: 'Best wireless', forWho: 'Use while moving around' },
      { label: 'Best budget', forWho: 'A simple, wired starter unit' },
    ],
    criteria: [
      { name: 'Clearance', why: 'FDA clearance for over-the-counter use.' },
      { name: 'Controls', why: 'Fine intensity steps and clear modes.' },
      { name: 'Pads', why: 'Fit for the back, and the cost of replacements.' },
      { name: 'Battery and wiring', why: 'Rechargeable, wired or wireless.' },
    ],
    whoFor: ['Adults with ongoing back pain who want a drug-free option to try alongside exercise.'],
    notFor: [
      'People with a pacemaker, implanted defibrillator or other implanted electrical device, unless their doctor approves.',
      'Pregnant people, on the abdomen or lower back, unless a clinician agrees.',
      'Placement over the front of the neck, the eyes, broken skin or areas without feeling.',
    ],
    doctor:
      'Get urgent care for back pain with numbness in the groin, new trouble controlling the bladder or bowel, leg weakness, fever, or pain after a serious fall or accident.',
    cost: 'The finished review will list each unit’s price and the yearly cost of replacement pads.',
    faqs: [
      {
        q: 'How long can you use a TENS unit at a time?',
        a: 'Follow the manufacturer’s limits, commonly sessions of up to about half an hour, with breaks, and check the skin under the pads.',
      },
      {
        q: 'Where should TENS pads go for lower back pain?',
        a: 'Usually on either side of the spine around the painful area, never directly on the spine. Each unit’s instructions show placements.',
      },
    ],
    sources: ['American College of Physicians guideline on low back pain', 'Cochrane reviews of TENS for low back pain', 'U.S. Food and Drug Administration device clearances'],
  },

  'best-mattresses-for-back-pain': {
    question: 'What is the best mattress for back pain?',
    meta: 'How to choose a mattress for back pain: firmness, support, sleeping position and trial periods, checked against the research.',
    answer:
      'The best mattress for back pain keeps the spine in a neutral line for your sleeping position and is comfortable enough that you sleep through the night. Research suggests a medium-firm mattress helps more people with back pain than a very firm one, but personal comfort and a long trial period matter more than any label.',
    takeaways: [
      'Very firm is not automatically better for the back.',
      'Side sleepers usually need more give at the shoulder and hip; back and stomach sleepers usually need more support.',
      'A long return window is the most useful feature, because comfort can only be judged over weeks.',
    ],
    picks: [
      { label: 'Best overall', forWho: 'Most sleepers with back pain' },
      { label: 'Best for side sleepers', forWho: 'Pressure relief at shoulders and hips' },
      { label: 'Best for heavier bodies', forWho: 'Firmer support that does not sag' },
      { label: 'Best budget', forWho: 'Medium-firm support at a lower price' },
    ],
    criteria: [
      { name: 'Firmness and support', why: 'Holds the spine level for your position.' },
      { name: 'Durability', why: 'Resistance to sagging over years.' },
      { name: 'Trial and warranty', why: 'Length and terms of the home trial.' },
      { name: 'Edge support and motion', why: 'Getting in and out of bed, and partner movement.' },
    ],
    whoFor: ['People with chronic or recurring back pain whose mattress is old or sagging.'],
    notFor: ['Anyone expecting a mattress alone to resolve back pain; activity and treatment matter more.'],
    doctor: 'See a clinician for back pain that lasts more than a few weeks, wakes you at night every night, or comes with weight loss, fever or leg symptoms.',
    cost: 'The finished review will compare queen-size prices, trial lengths and warranty terms for each pick.',
    faqs: [
      {
        q: 'Is a firm mattress better for back pain?',
        a: 'Not necessarily. Studies suggest medium-firm mattresses help more people with back pain than very firm ones.',
      },
      {
        q: 'How long does it take to adjust to a new mattress?',
        a: 'Often a few weeks. That is why the trial period matters.',
      },
    ],
    sources: ['Systematic reviews of mattress firmness and back pain', 'American College of Physicians guideline on low back pain'],
  },

  'lumbar-support-cushions': {
    question: 'Do lumbar support cushions help back pain?',
    meta: 'How office and car lumbar support cushions compare on shape, firmness and adjustability, and what they can do for back pain.',
    answer:
      'A lumbar support cushion fills the gap between the lower back and the chair to support the spine’s natural inward curve while sitting. Many people find one makes long sitting more comfortable, but changing position and getting up regularly matter at least as much as the cushion.',
    takeaways: [
      'The right height and thickness depend on your chair and your body.',
      'Memory foam molds to the back; firmer foams or inflatable cushions offer adjustable support.',
      'A cushion works best combined with breaks from sitting.',
    ],
    picks: [
      { label: 'Best for office chairs', forWho: 'Long days at a desk' },
      { label: 'Best for driving', forWho: 'Car seats and long trips' },
      { label: 'Best adjustable', forWho: 'Fine-tuning depth and height' },
    ],
    criteria: [
      { name: 'Shape and depth', why: 'Matches the curve of the lower back without pushing you forward.' },
      { name: 'Firmness', why: 'Holds its shape through a full day.' },
      { name: 'Fit and straps', why: 'Stays in place on your chair or car seat.' },
      { name: 'Cover', why: 'Breathable and washable.' },
    ],
    whoFor: ['People whose back aches during long periods of sitting.'],
    notFor: ['People with back pain plus leg weakness or numbness, who need a medical evaluation first.'],
    doctor: 'See a clinician if back pain persists for several weeks despite changes to how you sit.',
    cost: 'The finished review will list prices for each pick.',
    faqs: [
      {
        q: 'Where should a lumbar cushion sit?',
        a: 'In the small of the back, roughly at or slightly above belt level, so it supports the inward curve without tilting you forward.',
      },
      {
        q: 'Can a lumbar cushion make back pain worse?',
        a: 'One that is too thick or placed too high can push the spine out of a comfortable position. Adjust it or try a thinner one if pain increases.',
      },
    ],
    sources: ['American College of Physicians guideline on low back pain', 'Occupational ergonomics guidance'],
  },

  'do-posture-correctors-work': {
    question: 'Do posture correctors work?',
    meta: 'What posture braces and wearable posture trainers can and cannot do for back and neck pain, and who might benefit.',
    answer:
      'Posture correctors are braces or small wearable sensors that pull the shoulders back or buzz when you slouch. There is little high-quality evidence that they reduce back pain, though some people find them a useful reminder while building the strength and habits that matter more.',
    takeaways: [
      'Braces hold a position; they do not strengthen the muscles that maintain it.',
      'Wearable trainers that vibrate as a reminder are an alternative to bracing.',
      'Exercise and regular movement have stronger evidence for back pain than any posture device.',
    ],
    picks: [
      { label: 'Best brace', forWho: 'Short periods of reminder while sitting' },
      { label: 'Best wearable trainer', forWho: 'Feedback without a brace' },
    ],
    criteria: [
      { name: 'Comfort', why: 'No rubbing under the arms or pressure on the chest.' },
      { name: 'Adjustability', why: 'Fits your body and can be loosened.' },
      { name: 'Wear guidance', why: 'Clear limits on how long to wear it.' },
      { name: 'Feedback', why: 'For wearables, how reliably it detects slouching.' },
    ],
    whoFor: ['People who want a reminder to change position while they build better habits.'],
    notFor: ['Anyone with back pain from an injury or a diagnosed spine condition, without a clinician’s advice.'],
    doctor: 'See a clinician for pain that spreads down the arm or leg, numbness, weakness, or pain that persists for several weeks.',
    cost: 'The finished review will list prices for each pick.',
    faqs: [
      {
        q: 'How long should you wear a posture corrector each day?',
        a: 'Most manufacturers suggest starting with short periods. Wearing a brace for long stretches is not recommended without professional advice.',
      },
      {
        q: 'What works better than a posture corrector?',
        a: 'Regular movement, breaks from sitting, and exercises that strengthen the back and core have the most support for back pain.',
      },
    ],
    sources: ['American College of Physicians guideline on low back pain', 'Peer-reviewed studies of posture devices'],
  },

  /* — Heart health ─────────────────────────────────────────────────── */
  'best-home-blood-pressure-monitors': {
    question: 'What is the best home blood pressure monitor?',
    meta: 'How validated upper-arm and wrist blood pressure monitors compare on accuracy, cuff fit, memory and price, and how to measure correctly.',
    answer:
      'A home blood pressure monitor is an automatic cuff that measures blood pressure and pulse, giving readings that help diagnose and manage high blood pressure. The best monitor is one validated for accuracy, with an upper-arm cuff that fits your arm, since cuff size and validation matter more than extra features.',
    takeaways: [
      'Heart and medical societies recommend validated, upper-arm monitors for most adults.',
      'A cuff that is too small or too large gives wrong readings; measure your arm before buying.',
      'Sit quietly with your back supported and arm at heart level, and take more than one reading.',
      'Bring the monitor to an appointment to check it against the clinic’s measurement.',
    ],
    picks: [
      { label: 'Best overall', forWho: 'Most adults tracking blood pressure' },
      { label: 'Best for large arms', forWho: 'Arms that need a larger cuff' },
      { label: 'Best for sharing data', forWho: 'Sending readings to a clinician' },
      { label: 'Best budget', forWho: 'A validated monitor at a lower price' },
    ],
    criteria: [
      { name: 'Validation', why: 'Listed on an independent validated-device list.' },
      { name: 'Cuff size', why: 'Range of cuffs available and included.' },
      { name: 'Ease of use', why: 'One-button operation and a readable display.' },
      { name: 'Memory and apps', why: 'Stored readings, averages and export.' },
    ],
    whoFor: ['People with high blood pressure or borderline readings.', 'People whose clinician has asked for home readings.'],
    notFor: ['People with irregular heart rhythms, whose readings may be less reliable; ask your clinician which monitor suits you.'],
    doctor:
      'Call emergency services for a very high reading with chest pain, shortness of breath, weakness, vision changes or trouble speaking. Share consistently high readings with your clinician.',
    cost: 'The finished review will list prices for each pick and whether larger cuffs cost extra.',
    faqs: [
      {
        q: 'Are wrist blood pressure monitors accurate?',
        a: 'They can be, but they are more sensitive to arm position. Upper-arm monitors are recommended for most people; wrist monitors suit those who cannot use an arm cuff.',
      },
      {
        q: 'What time of day should you take your blood pressure?',
        a: 'Many clinicians suggest morning and evening at the same times each day, before caffeine or exercise, taking two readings a minute apart.',
      },
      {
        q: 'How do you know if a blood pressure monitor is validated?',
        a: 'Check an independent list of validated devices, such as the one maintained for the U.S. by the American Medical Association’s program, rather than relying on packaging claims.',
      },
    ],
    sources: ['American Heart Association guidance on home blood pressure monitoring', 'U.S. validated device listing (validatebp.org)', 'American College of Cardiology'],
  },

  'ecg-smartwatches-and-patches': {
    question: 'Can a smartwatch detect heart problems?',
    meta: 'How ECG smartwatches, rings and patches compare, what they can detect, what they miss, and how to handle alerts.',
    answer:
      'ECG smartwatches and patches record the heart’s electrical activity: watches take a short single-lead tracing when you touch the sensor, while patches record continuously for days. Their FDA-cleared features are mainly for spotting atrial fibrillation; they cannot detect a heart attack or rule out most other heart disease.',
    takeaways: [
      'A single-lead ECG is not the same as the 12-lead ECG done in a clinic.',
      'Watches can flag a possible irregular rhythm; a clinician has to confirm it.',
      'Patches catch rhythm problems that come and go, often ordered by a doctor.',
      'False alarms and missed events both happen; symptoms always outrank the device.',
    ],
    picks: [
      { label: 'Best smartwatch ECG', forWho: 'Everyday wear with on-demand ECG' },
      { label: 'Best ECG patch', forWho: 'Several days of continuous recording' },
      { label: 'Best standalone device', forWho: 'People who do not want a smartwatch' },
    ],
    criteria: [
      { name: 'Clearance', why: 'Which features are FDA cleared, and for what.' },
      { name: 'Recording', why: 'On-demand, background or continuous.' },
      { name: 'Reports', why: 'Sharing a tracing as a PDF with a clinician.' },
      { name: 'Compatibility', why: 'Phone and platform requirements.' },
    ],
    whoFor: ['People with palpitations or known atrial fibrillation who want to record episodes.', 'People whose clinician wants rhythm data between visits.'],
    notFor: ['Anyone using a watch to decide whether chest pain is a heart attack.'],
    doctor: 'Call emergency services for chest pain or pressure, fainting, or severe shortness of breath, whatever a device shows.',
    cost: 'The finished review will list device prices and any subscription needed for ECG features or reports.',
    faqs: [
      {
        q: 'Can an Apple Watch or other smartwatch detect a heart attack?',
        a: 'No. Smartwatch ECGs are designed mainly to detect atrial fibrillation. A heart attack needs emergency care and a 12-lead ECG.',
      },
      {
        q: 'What should you do after an irregular rhythm alert?',
        a: 'If you feel unwell, seek care. If you feel fine, record an ECG if the device allows, and share it with your clinician.',
      },
    ],
    sources: ['American Heart Association', 'Heart Rhythm Society', 'U.S. Food and Drug Administration device clearances'],
  },

  /* — Joint pain and arthritis ─────────────────────────────────────── */
  'best-knee-braces-for-arthritis': {
    question: 'What is the best knee brace for arthritis?',
    meta: 'How sleeves, hinged and unloader knee braces compare for knee osteoarthritis, and who each type suits.',
    answer:
      'Knee braces for arthritis range from compression sleeves that add warmth and a sense of support, to hinged braces for stability, to unloader braces that shift weight away from the worn side of the knee. Guidelines support bracing for some people with knee osteoarthritis, and the right type depends on where the arthritis is and what the knee needs.',
    takeaways: [
      'Sleeves are the simplest and most comfortable but offer the least mechanical support.',
      'Unloader braces are designed for arthritis affecting mainly one side of the knee.',
      'Fit decides whether a brace is worn; a brace left in a drawer does nothing.',
      'Bracing works alongside exercise and weight management, not instead of them.',
    ],
    picks: [
      { label: 'Best sleeve', forWho: 'Mild arthritis and everyday comfort' },
      { label: 'Best hinged brace', forWho: 'A knee that feels unstable' },
      { label: 'Best unloader', forWho: 'Arthritis on one side of the knee' },
    ],
    criteria: [
      { name: 'Type and support', why: 'Matches the problem: comfort, stability or offloading.' },
      { name: 'Fit and sizing', why: 'Clear sizing that stays in place when walking.' },
      { name: 'Comfort', why: 'Breathable materials and no pinching behind the knee.' },
      { name: 'Ease of putting on', why: 'Manageable with stiff hands.' },
    ],
    whoFor: ['People with knee osteoarthritis who want more comfort or confidence when walking.'],
    notFor: ['People with a hot, very swollen or suddenly painful knee, which needs evaluation first.'],
    doctor: 'See a clinician for a knee that locks, gives way, becomes hot and swollen, or after an injury. A physical therapist can help choose and fit a brace.',
    cost: 'The finished review will list prices for each pick and note which braces are usually fitted by a professional.',
    faqs: [
      {
        q: 'Should you wear a knee brace all day?',
        a: 'Most people wear one during activities that bring on pain, such as walking or standing for long periods, rather than all day.',
      },
      {
        q: 'Does a knee brace weaken the muscles?',
        a: 'Not if you keep exercising. Strengthening the thigh muscles remains one of the most effective treatments for knee arthritis.',
      },
    ],
    sources: ['American College of Rheumatology / Arthritis Foundation guideline for osteoarthritis', 'American Academy of Orthopaedic Surgeons'],
  },

  'glucosamine-and-chondroitin': {
    question: 'Do glucosamine and chondroitin work for joint pain?',
    meta: 'What large trials found about glucosamine and chondroitin for osteoarthritis, what guidelines say, and safety considerations.',
    answer:
      'Glucosamine and chondroitin are supplements made from compounds found in cartilage and sold to ease joint pain from osteoarthritis. Large trials, including the NIH-funded GAIT study, did not find a clear overall benefit over placebo, and the American College of Rheumatology recommends against glucosamine for knee and hip osteoarthritis.',
    takeaways: [
      'Results across studies are inconsistent, and the better-designed trials tend to show less benefit.',
      'Supplements are not reviewed by the FDA for effectiveness before sale, and products vary in content.',
      'Glucosamine is often made from shellfish shells, which matters for people with shellfish allergy.',
      'Talk to a clinician before taking them with a blood thinner.',
    ],
    picks: [
      { label: 'If you choose to try one', forWho: 'Products with independent quality testing' },
    ],
    criteria: [
      { name: 'Third-party testing', why: 'Independent verification that the label matches the contents.' },
      { name: 'Form and dose', why: 'Matches the forms used in trials.' },
      { name: 'Source', why: 'Shellfish-derived or not.' },
      { name: 'Price per month', why: 'A fair cost for an uncertain benefit.' },
    ],
    whoFor: ['People with osteoarthritis who want to try a supplement, understand the evidence is weak, and will stop if it does not help.'],
    notFor: ['People taking warfarin or other blood thinners, unless a clinician approves.', 'People with shellfish allergy, for shellfish-derived glucosamine.'],
    doctor: 'Discuss joint pain treatment with a clinician; exercise, weight management and some medications have stronger evidence.',
    cost: 'The finished review will compare monthly cost for tested products.',
    faqs: [
      {
        q: 'How long does glucosamine take to work?',
        a: 'Trials usually ran for several months. If there is no change after about three months, it is unlikely to help.',
      },
      {
        q: 'Is glucosamine safe?',
        a: 'It is generally well tolerated, but it can interact with blood thinners and may not suit people with shellfish allergy.',
      },
    ],
    sources: ['NIH Glucosamine/chondroitin Arthritis Intervention Trial (GAIT)', 'American College of Rheumatology / Arthritis Foundation guideline for osteoarthritis', 'NIH Office of Dietary Supplements'],
  },

  'best-heating-pads': {
    question: 'What is the best heating pad for joint and muscle pain?',
    meta: 'How electric, microwavable and wearable heating pads compare on safety, auto shut-off and comfort.',
    answer:
      'A heating pad applies warmth to relax muscles and ease stiffness, which many people with arthritis and back pain find soothing. The best heating pads have several heat levels, an automatic shut-off and a washable cover, because safety features matter more than size or extras.',
    takeaways: [
      'Never sleep on a heating pad or use it on the highest setting for long periods.',
      'People with reduced sensation, such as from diabetes, are at higher risk of burns.',
      'Moist heat may feel more penetrating; it is a matter of comfort.',
    ],
    picks: [
      { label: 'Best overall', forWho: 'Back, shoulders and knees at home' },
      { label: 'Best wearable', forWho: 'Heat while moving around' },
      { label: 'Best microwavable', forWho: 'No cords or electricity' },
    ],
    criteria: [
      { name: 'Auto shut-off', why: 'Turns off after a set time.' },
      { name: 'Heat settings', why: 'Several levels, including a genuinely low one.' },
      { name: 'Size and shape', why: 'Fits the area you want to treat.' },
      { name: 'Cover', why: 'Soft, washable and replaceable.' },
    ],
    whoFor: ['People with stiff joints or sore muscles.'],
    notFor: ['People with numb skin, open wounds or a fresh injury with swelling, where cold is usually used first.'],
    doctor: 'See a clinician for pain with fever, a hot swollen joint, or pain after an injury.',
    cost: 'The finished review will list prices for each pick.',
    faqs: [
      {
        q: 'Is heat or ice better for joint pain?',
        a: 'Heat generally suits stiffness and chronic aches; cold suits fresh injuries and swelling.',
      },
      {
        q: 'How long should you use a heating pad?',
        a: 'Short sessions, commonly up to about 20 minutes at a time, then check the skin.',
      },
    ],
    sources: ['Arthritis Foundation', 'U.S. Consumer Product Safety Commission'],
  },

  /* — Sleep ────────────────────────────────────────────────────────── */
  'best-sleep-trackers': {
    question: 'How accurate are sleep trackers?',
    meta: 'How sleep tracking rings, watches and bedside devices compare with lab sleep studies, and what they can and cannot tell you.',
    answer:
      'Sleep trackers estimate sleep from movement, heart rate and sometimes breathing, using a ring, watch or bedside sensor. They are reasonably good at estimating total sleep time and showing trends, less accurate at sleep stages, and they cannot diagnose sleep disorders on their own.',
    takeaways: [
      'A lab sleep study (polysomnography) is the reference standard that trackers are compared against.',
      'Trends over weeks are more useful than any single night’s score.',
      'Some devices have FDA-authorized features that can flag possible sleep apnea, which still needs a sleep study to confirm.',
      'For some people, close attention to sleep scores makes sleep worse.',
    ],
    picks: [
      { label: 'Best ring', forWho: 'Comfortable all-night wear' },
      { label: 'Best watch', forWho: 'People who already wear a smartwatch' },
      { label: 'Best bedside', forWho: 'Nothing worn on the body' },
    ],
    criteria: [
      { name: 'Validation', why: 'Published comparisons with lab sleep studies.' },
      { name: 'Comfort', why: 'Wearable through the night.' },
      { name: 'Subscription', why: 'Which features need an ongoing fee.' },
      { name: 'Health features', why: 'Any FDA-authorized features and what they claim.' },
    ],
    whoFor: ['People curious about their sleep patterns who will use trends, not single scores.'],
    notFor: ['Anyone using a tracker to rule out sleep apnea or another sleep disorder.'],
    doctor: 'See a clinician for loud snoring with pauses in breathing, gasping at night, severe daytime sleepiness, or insomnia that lasts for months.',
    cost: 'The finished review will list device prices and any subscription costs for each pick.',
    faqs: [
      {
        q: 'Can a sleep tracker detect sleep apnea?',
        a: 'Some devices can flag signs of possible sleep apnea, but diagnosis requires a sleep study ordered by a clinician.',
      },
      {
        q: 'Are sleep stages from a tracker accurate?',
        a: 'Less so than total sleep time. Treat stage breakdowns as rough estimates.',
      },
    ],
    sources: ['American Academy of Sleep Medicine', 'Peer-reviewed validation studies of consumer sleep trackers', 'U.S. Food and Drug Administration'],
  },

  'anti-snoring-devices': {
    question: 'Which anti-snoring devices work?',
    meta: 'How mouthguards, nasal dilators, strips and chin straps compare for snoring, and when snoring is a sign of sleep apnea.',
    answer:
      'Anti-snoring devices either hold the lower jaw forward (mandibular advancement mouthguards), open the nose (strips and dilators), or keep the mouth closed (chin straps). Mouthguards have the most evidence, but loud snoring can be a sign of obstructive sleep apnea, which should be ruled out before treating snoring alone.',
    takeaways: [
      'Mandibular advancement devices are also a recognized treatment for mild to moderate sleep apnea when fitted through a clinician.',
      'Nasal strips and dilators help mainly when the nose is the problem.',
      'Snoring with pauses in breathing, gasping or daytime sleepiness needs evaluation.',
    ],
    picks: [
      { label: 'Best mouthguard', forWho: 'Snoring from the throat' },
      { label: 'Best nasal option', forWho: 'Snoring from a blocked nose' },
      { label: 'Best for mouth breathers', forWho: 'Snoring with an open mouth' },
    ],
    criteria: [
      { name: 'Mechanism', why: 'Matches the cause of the snoring.' },
      { name: 'Fit and adjustability', why: 'Especially for mouthguards.' },
      { name: 'Comfort', why: 'Wearable all night.' },
      { name: 'Clearance', why: 'FDA clearance for snoring devices.' },
    ],
    whoFor: ['People who snore and have no signs of sleep apnea.'],
    notFor: ['People with loose teeth, gum disease or jaw joint problems, for mouthguards.', 'Anyone with signs of sleep apnea who has not been evaluated.'],
    doctor: 'See a clinician if a partner notices pauses in your breathing, you wake gasping, or you are very sleepy during the day.',
    cost: 'The finished review will list prices for each pick.',
    faqs: [
      {
        q: 'Is snoring a sign of sleep apnea?',
        a: 'It can be. Snoring alone is common and often harmless, but snoring with pauses in breathing or daytime sleepiness should be checked.',
      },
      {
        q: 'Do anti-snoring mouthguards damage teeth?',
        a: 'Long-term use can shift the bite in some people. A dentist can fit and monitor a device.',
      },
    ],
    sources: ['American Academy of Sleep Medicine', 'American Academy of Dental Sleep Medicine', 'U.S. Food and Drug Administration'],
  },

  'melatonin-supplements': {
    question: 'Does melatonin help you sleep?',
    meta: 'What melatonin supplements can and cannot do for sleep, dose and timing, label accuracy, and who should avoid them.',
    answer:
      'Melatonin is a hormone that signals night to the body, and in the U.S. it is sold as a dietary supplement. It helps most with timing problems such as jet lag and delayed sleep, and the American Academy of Sleep Medicine suggests against using it for chronic insomnia in adults.',
    takeaways: [
      'Timing matters more than dose; a small dose taken at the right time can shift the body clock.',
      'Independent tests have found that melatonin content in supplements often differs from the label.',
      'Melatonin can cause next-day drowsiness and interacts with some medications.',
      'Children should take it only with a pediatrician’s advice.',
    ],
    picks: [{ label: 'If you choose to use it', forWho: 'Products with independent quality testing' }],
    criteria: [
      { name: 'Third-party testing', why: 'Independent verification of the amount in each dose.' },
      { name: 'Dose', why: 'Low-dose options available.' },
      { name: 'Format', why: 'Tablets rather than gummies for adults wanting a precise dose.' },
      { name: 'Child safety', why: 'Packaging that is hard for children to open.' },
    ],
    whoFor: ['Adults with jet lag or a delayed sleep schedule, used for a limited time.'],
    notFor: [
      'Adults with long-term insomnia, for whom behavioral treatment is recommended first.',
      'People who are pregnant or breastfeeding, or taking blood thinners, sedatives or some other medications, without a clinician’s advice.',
    ],
    doctor: 'See a clinician for insomnia lasting more than a few months; cognitive behavioral therapy for insomnia is the recommended first treatment.',
    cost: 'The finished review will compare cost per dose for tested products.',
    faqs: [
      {
        q: 'How much melatonin should you take?',
        a: 'Lower doses are often enough. Ask a clinician or pharmacist about dose and timing for your situation.',
      },
      {
        q: 'Is it safe to take melatonin every night?',
        a: 'Short-term use is generally considered low risk for adults, but long-term effects are less studied. Nightly use for months is worth discussing with a clinician.',
      },
    ],
    sources: ['American Academy of Sleep Medicine clinical practice guideline for insomnia', 'NIH National Center for Complementary and Integrative Health', 'U.S. Food and Drug Administration'],
  },

  /* — Bone health ──────────────────────────────────────────────────── */
  'calcium-and-vitamin-d-supplements': {
    question: 'Should you take calcium and vitamin D for your bones?',
    meta: 'How much calcium and vitamin D you need, what trials found about fractures, food versus supplements, and how products compare.',
    answer:
      'Calcium and vitamin D are both needed for healthy bones, and most people can get enough calcium from food. Supplements help people who fall short or have been told to take them, but the U.S. Preventive Services Task Force recommends against low-dose supplements to prevent fractures in postmenopausal women who live in the community.',
    takeaways: [
      'Food first: dairy, fortified foods, leafy greens and canned fish with bones all provide calcium.',
      'Vitamin D comes from sunlight, a few foods and supplements; needs vary with age and health.',
      'Calcium supplements can cause constipation and, in some people, raise the risk of kidney stones.',
      'People with osteoporosis should follow their clinician’s plan, which may include supplements.',
    ],
    picks: [
      { label: 'Best calcium', forWho: 'People advised to supplement' },
      { label: 'Best vitamin D', forWho: 'People with low levels or little sun exposure' },
      { label: 'Best combined', forWho: 'Taking both in one product' },
    ],
    criteria: [
      { name: 'Third-party testing', why: 'Independent verification of contents.' },
      { name: 'Form', why: 'Calcium carbonate is taken with food; calcium citrate can be taken without.' },
      { name: 'Dose', why: 'Matches recommended amounts without overshooting.' },
      { name: 'Price per month', why: 'Comparable cost.' },
    ],
    whoFor: ['People who do not get enough calcium from food.', 'People with osteoporosis or low vitamin D whose clinician recommends supplements.'],
    notFor: ['People with a history of kidney stones or high calcium levels, without medical advice.'],
    doctor: 'Ask a clinician about a bone density test if you are a woman 65 or older, or younger with risk factors, and before taking high-dose vitamin D.',
    cost: 'The finished review will compare monthly cost for tested products.',
    faqs: [
      {
        q: 'Can you take calcium and vitamin D together?',
        a: 'Yes. Vitamin D helps the body absorb calcium, and many products combine them.',
      },
      {
        q: 'Do calcium supplements prevent fractures?',
        a: 'For postmenopausal women living in the community, the USPSTF found that low-dose supplements do not prevent fractures and recommends against them for that purpose. People with osteoporosis are a different case and should follow their clinician’s advice.',
      },
    ],
    sources: ['U.S. Preventive Services Task Force', 'NIH Office of Dietary Supplements fact sheets on calcium and vitamin D', 'Bone Health & Osteoporosis Foundation'],
  },

  'best-fall-detection-devices': {
    question: 'What is the best fall-detection device?',
    meta: 'How medical alert pendants and smartwatches with fall detection compare on detection, range, monitoring and fees.',
    answer:
      'A fall-detection device is a pendant, wristband or smartwatch that senses a fall and calls for help, either to a monitoring center or to chosen contacts. No device detects every fall, so the best ones also have an easy help button, work where the person actually spends time, and have clear monthly fees.',
    takeaways: [
      'Automatic detection misses some falls and occasionally triggers on non-falls; a manual button is essential.',
      'Home-only systems use a base station; mobile systems use cellular service and GPS.',
      'Monitoring fees, contract terms and equipment costs vary more than the hardware.',
    ],
    picks: [
      { label: 'Best at home', forWho: 'People who rarely leave home alone' },
      { label: 'Best on the go', forWho: 'Active people outside the home' },
      { label: 'Best smartwatch option', forWho: 'People comfortable with a smartwatch' },
    ],
    criteria: [
      { name: 'Detection and button', why: 'Automatic detection plus an easy manual alert.' },
      { name: 'Coverage', why: 'Range at home, or cellular coverage and GPS.' },
      { name: 'Monitoring', why: 'Who answers the call and how fast.' },
      { name: 'Fees and contract', why: 'Monthly cost, equipment and cancellation terms.' },
      { name: 'Battery and water resistance', why: 'Wearable in the shower, where many falls happen.' },
    ],
    whoFor: ['Older adults who live alone or are at risk of falling.', 'Caregivers who want to be notified quickly.'],
    notFor: ['Anyone expecting the device to prevent falls; balance, strength and home safety reduce risk.'],
    doctor: 'Ask a clinician about a falls assessment after any fall, or if you feel unsteady; medications, vision and balance can often be improved.',
    cost: 'The finished review will compare equipment cost, monthly fees and contract terms for each pick.',
    faqs: [
      {
        q: 'Do fall-detection devices work in the shower?',
        a: 'Many are water resistant and designed to be worn in the shower. Check each model, since the bathroom is a common place to fall.',
      },
      {
        q: 'Do you need a monthly subscription?',
        a: 'Monitored systems charge monthly. Some smartwatches can call contacts or emergency services without a monitoring plan.',
      },
    ],
    sources: ['Centers for Disease Control and Prevention, older adult fall prevention', 'U.S. Preventive Services Task Force recommendation on falls prevention'],
  },
};

/**
 * Answer-first intros for the condition pages at /reviews/<use case>/.
 * Same rules as above: general, conservative, no figures.
 */
export const useCaseIntros: Record<
  string,
  {
    question: string;
    answer: string;
    /** Page title, for a page whose content is not a set of product reviews. */
    docTitle?: string;
    /** Meta description; the first sentences of `answer` are used without one. */
    metaDescription?: string;
  }
> = {
  diabetes: {
    question: 'Which diabetes products are worth buying?',
    answer:
      'The most useful diabetes products help you see your blood sugar (continuous glucose monitors and fingerstick meters) and protect your feet (well-fitted socks and shoes). Which ones you need depends on whether you use insulin, how often your care team wants you to test, and whether you have nerve damage in your feet.',
  },
  'foot-neuropathy': {
    question: 'What helps with foot neuropathy at home?',
    answer:
      'For numb or painful feet, the products with the clearest role protect the feet (deep, seam-free shoes and diabetic socks) and ease pain on the skin (lidocaine or capsaicin creams). Devices such as red light therapy and massagers have weaker evidence and need extra care, because numb skin cannot warn you of heat or pressure.',
  },
  'back-pain': {
    question: 'What products actually help back pain?',
    answer:
      'Staying active has the strongest evidence for most back pain, and products work best alongside it. TENS units, a medium-firm mattress and lumbar support can make pain easier to manage for some people; posture correctors have the least evidence.',
  },
  'heart-health': {
    question: 'Which home heart monitors and heart scans are worth it?',
    answer:
      'A validated upper-arm blood pressure monitor is the home heart device with the clearest benefit, because it helps diagnose and manage high blood pressure. ECG watches and patches can catch irregular rhythms such as atrial fibrillation, and heart scans such as a coronary calcium CT suit specific people that guidelines describe.',
  },
  'joint-pain': {
    question: 'What helps joint pain and arthritis at home?',
    answer:
      'For osteoarthritis, exercise and weight management do the most, and products support them: a well-fitted knee brace for walking and heat for stiffness. Popular supplements such as glucosamine have not shown a clear benefit in the larger trials.',
  },
  sleep: {
    question: 'Which sleep products are worth buying?',
    answer:
      'Sleep products help most when matched to the problem: anti-snoring devices for simple snoring, melatonin for jet lag or a shifted body clock, and trackers for spotting patterns over weeks. Loud snoring with pauses in breathing, or insomnia that lasts for months, needs a clinician rather than a product.',
  },
  'bone-health': {
    question: 'How do you protect your bones as you age?',
    answer:
      'Bone health rests on enough calcium and vitamin D, mostly from food, regular weight-bearing exercise, and a bone density (DEXA) scan when guidelines recommend one. Fall-detection devices do not prevent fractures, but they get help quickly after a fall.',
  },
  'cancer-screening': {
    question: 'Which cancer screening tests are worth getting?',
    docTitle: 'Cancer screening tests: which are worth it? — HealthCheck.org',
    metaDescription:
      'Low-dose lung CT, whole-body MRI, skin checks and multi-cancer blood tests compared: which cancer screening tests guidelines back, and for whom.',
    answer:
      'Of the four cancer screening tests reviewed here, only low-dose lung CT has a US Preventive Services Task Force recommendation, and only for some smokers. It covers adults 50 to 80 with 20 or more pack-years who smoke or quit within the past 15 years. No major guideline body recommends whole-body MRI or a multi-cancer blood test for people without symptoms, and the Task Force found the evidence insufficient to judge routine skin checks. Each review says who should get the test and who should skip it.',
  },
};
