import type { PublishedArticle } from './types';

export const redLightTherapyForNeuropathy: PublishedArticle = {
  slug: 'red-light-therapy-for-neuropathy',
  useCase: 'foot-neuropathy',
  title: 'Red light therapy for neuropathy',
  headings: { whoFor: 'Who might try red light therapy for neuropathy?', notFor: 'Who should skip red light therapy for neuropathy?', cost: 'How much do red light therapy devices cost?' },
  question: 'Does red light therapy work for neuropathy?',
  seoTitle: 'Red light therapy for neuropathy: does it work?',
  meta: 'Does red light or infrared therapy help neuropathy? What sham-controlled trials found, why Medicare won’t cover it, what FDA clearance means, and burn risks.',
  dek: 'The best-designed trial of the best-known device found no benefit, and Medicare does not cover it for neuropathy.',
  type: 'Devices and wearables',
  format: 'Review',
  thumb: 'Light',
  published: '2026-12-05',
  updated: '2026-12-05',

  answer:
    'Red light therapy, also called photobiomodulation or low-level light therapy, shines red or near-infrared light on the skin, and a related clinic version for neuropathy is monochromatic infrared energy, sold as Anodyne. For diabetic neuropathy the answer is mostly no: a double-blind trial found a home infrared device no better than a sham after 90 days, and Medicare has ruled infrared therapy not reasonable and necessary for neuropathy. [src:lavery2008] [src:cms-ncd]',

  takeaways: [
    'In the strongest trial, people with diabetic neuropathy used a real or sham Anodyne device at home for 40 minutes a day for 90 days, and sensation, nerve conduction and quality of life did not differ between groups. [src:lavery2008]',
    'A 2017 meta-analysis of six randomized trials found monochromatic infrared energy did not improve foot sensation overall and did not relieve neuropathic pain, though the evidence was rated low quality. [src:robinson2017]',
    'Results in chemotherapy-induced neuropathy are more encouraging but early: one 70-person sham-controlled trial reported large symptom drops, while a 44-person trial saw the sham group improve almost as much. [src:argenta2017] [src:teng2022]',
    'Since October 24, 2006, Medicare has not covered infrared or near-infrared light therapy for diabetic or non-diabetic peripheral neuropathy, including the pain it causes. [src:cms-ncd]',
    'FDA clearance of a light device usually means it was found substantially equivalent to an older device for temporary relief of minor muscle and joint pain, not that it was shown to treat neuropathy. [src:fda-510k] [src:fda-k142340]',
    'The American Academy of Neurology recommends four classes of medicines for painful diabetic neuropathy, and anyone with numb feet should avoid heat sources that can burn skin they cannot feel. [src:aan2022] [src:medlineplus-foot]',
  ],

  atAGlance: [
    { label: 'What it is', value: 'Red or near-infrared light from LEDs, lasers or diode pads applied to the skin [src:cms-ncd]' },
    { label: 'Best trial in diabetic neuropathy', value: 'No better than sham after 90 days of daily home use (60 people completed) [src:lavery2008]' },
    { label: 'Chemotherapy neuropathy', value: 'Small sham-controlled trials, mixed results; not in the ASCO treatment guideline [src:argenta2017] [src:teng2022] [src:asco2020]' },
    { label: 'Medicare coverage', value: 'Nationally non-covered for neuropathy since 2006 (NCD 270.6) [src:cms-ncd]' },
    { label: 'Typical FDA wording', value: 'Temporary relief of minor muscle and joint pain and stiffness; temporary increase in local circulation [src:fda-k142340]' },
    { label: 'Main risks', value: 'Eye injury without protection; burns on numb skin from warming devices [src:cleveland-rlt] [src:medlineplus-foot]' },
    { label: 'Proven alternatives', value: 'TCAs, SNRIs, gabapentinoids and sodium channel blockers (AAN, Level B) [src:aan2022]' },
  ],

  sections: [
    {
      id: 'what-is-red-light-therapy-for-neuropathy',
      heading: 'What is red light therapy for neuropathy, and how is it supposed to work?',
      paragraphs: [
        'Red light therapy for neuropathy means shining red or near-infrared light onto the feet, legs or hands in the hope of easing pain, tingling or numbness. The same idea goes by several names: photobiomodulation, low-level laser therapy, LED therapy and, for one well-known clinic system, monochromatic infrared energy (MIRE). The proposed mechanisms are better circulation and changes in cell energy use beneath the skin, but these explanations come mostly from laboratory work rather than proof in people with neuropathy.',
        'Medicare’s coverage manual describes the clinic devices as an array of infrared diodes fixed to a flexible pad that stays in contact with the skin, and notes they can also warm the area as a secondary effect. It lists diabetic neuropathy, other peripheral neuropathy, skin ulcers and wounds among the conditions the devices have been proposed for. [src:cms-ncd]',
        'Home products sold for neuropathy take several shapes: flat panels, wraps, foot pads, slipper-style devices and handheld wands. Clinic treatments, often offered by podiatry or chiropractic practices, are usually sold as a series of sessions. Neuropathy itself is common: up to half of people with diabetes have peripheral neuropathy, which typically affects the feet and legs and can cause burning, tingling, numbness or pain. [src:niddk-pn]',
      ],
    },
    {
      id: 'does-red-light-therapy-work-for-diabetic-neuropathy',
      heading: 'Does red light therapy work for diabetic neuropathy? What the trials show',
      paragraphs: [
        'Red light and infrared therapy have not been shown to work for diabetic neuropathy in well-controlled trials. The most important study, published in Diabetes Care in 2008, randomly assigned 69 people with diabetes and measurable loss of vibration sense to a real or a sham Anodyne device. Neither participants nor assessors knew which they had. Each person used the device at home for 40 minutes a day for 90 days, and 60 people finished the study. [src:lavery2008]',
        'The researchers measured nerve conduction, vibration threshold, monofilament touch sensation, a standard neuropathy screening score and a neuropathy-specific quality-of-life questionnaire. None of these differed between the real and the sham groups, and the authors concluded that MIRE was no more effective than sham therapy for sensory neuropathy in diabetes. [src:lavery2008]',
        'Earlier, smaller studies had reported better sensation after infrared treatment, but many lacked a sham device, so neither patients nor staff were blinded. When a 2017 systematic review pooled six randomized trials covering 304 patients and 594 feet, infrared therapy did not significantly improve plantar touch sensitivity overall. A short-term improvement appeared in studies with follow-up of two weeks or less, which the authors judged probably not sustained, and neuropathic pain scores were slightly worse in the infrared groups. They rated the evidence low quality. [src:robinson2017]',
      ],
      table: {
        caption: 'Key randomized trials of light therapy for neuropathy',
        columns: ['Study', 'Who and what', 'Result'],
        rows: [
          ['Lavery 2008, Diabetes Care [src:lavery2008]', '69 adults with diabetic neuropathy; home Anodyne MIRE vs sham, 40 minutes daily for 90 days', 'No difference in sensation, nerve conduction or quality of life'],
          ['Robinson 2017 meta-analysis [src:robinson2017]', '6 trials, 304 patients with diabetic neuropathy; MIRE', 'No overall gain in foot sensation; no pain relief; low-quality evidence'],
          ['Argenta 2017, Gynecologic Oncology [src:argenta2017]', '70 patients with chemotherapy-induced neuropathy; photobiomodulation vs sham, 30 minutes 3 times a week for 6 weeks', 'Neuropathy score fell 52.6% at 8 weeks with light; no change with sham'],
          ['Teng 2022, Supportive Care in Cancer [src:teng2022]', '44 cancer survivors with neuropathy; laser vs sham, 12 sessions', 'Response 48% with laser vs 53% with sham at 6 weeks; 45% vs 33% at 12 weeks'],
        ],
      },
    },
    {
      id: 'red-light-therapy-chemotherapy-neuropathy',
      heading: 'Does red light therapy help chemotherapy-induced neuropathy?',
      paragraphs: [
        'Red light therapy for chemotherapy-induced peripheral neuropathy has some encouraging small trials, but the evidence is too thin to call it an established treatment. In a 2017 randomized, double-blinded, sham-controlled trial of 70 patients, photobiomodulation sessions of 30 minutes three times a week for six weeks lowered a standard neuropathy score by 32.4% at 4 weeks, 52.6% at 8 weeks and 38.8% at 16 weeks, while sham-treated patients saw no meaningful change. [src:argenta2017]',
        'A 2022 phase II trial in 44 cancer survivors gives a more cautious picture. Participants were randomized two to one to laser or sham treatment twice a week for 12 sessions. At six weeks, 48% of the laser group and 53% of the sham group met the response definition; at 12 weeks the figures were 45% and 33%. The trial was not designed to compare the groups directly, and the authors called for a larger study. [src:teng2022]',
        'The American Society of Clinical Oncology’s 2020 guideline update reviewed treatments for established chemotherapy-induced neuropathy and found that duloxetine is the only agent with appropriate evidence to support its use, adding that its benefit is limited. Light therapy is not among its recommended treatments. [src:asco2020]',
      ],
    },
    {
      id: 'medicare-and-fda-on-red-light-therapy',
      heading: 'Is red light therapy FDA-approved for neuropathy, and does Medicare cover it?',
      paragraphs: [
        'Red light devices are generally cleared, not approved, by the FDA, and clearance is not evidence that they treat neuropathy. A 510(k) clearance is an FDA order finding a device substantially equivalent to a device already legally on the market. [src:fda-510k] The FDA classes an infrared lamp as a device that emits energy at roughly 700 to 50,000 nanometers to provide topical heating, and many infrared heating lamps are exempt from premarket notification altogether. [src:ecfr-890-5500]',
        'The wording on a cleared device tells you what was actually claimed. A typical 510(k) summary for an infrared therapy system states it is intended to heat tissue for temporary relief of minor muscle and joint pain and stiffness, minor arthritis pain or muscle spasm, a temporary increase in local blood circulation and temporary muscle relaxation. Neuropathy is not mentioned. [src:fda-k142340] When a seller says a device is FDA-cleared and also says it repairs nerves, the second claim did not come from the FDA.',
        'Medicare reached a direct verdict. In a national coverage determination effective October 24, 2006, the Centers for Medicare & Medicaid Services found sufficient evidence that infrared therapy devices and accessories are not reasonable and necessary, and made infrared and near-infrared light or heat, including monochromatic infrared energy, non-covered for diabetic and non-diabetic peripheral sensory neuropathy, its pain, and skin wounds and ulcers. [src:cms-ncd] Check your own plan’s policy before paying for a clinic package, because coverage outside Medicare varies.',
      ],
    },
    {
      id: 'is-red-light-therapy-safe-for-numb-feet',
      heading: 'Is red light therapy safe for people with neuropathy?',
      paragraphs: [
        'Red light therapy is low risk for most people when used briefly and as directed, but neuropathy adds two specific hazards: eyes and numb skin. Cleveland Clinic notes that misuse can damage the skin or unprotected eyes, advises shielding the eyes, and says the long-term safety of red light devices is not yet known. [src:cleveland-rlt]',
        'Many infrared pads and lamps warm the skin, and the FDA’s infrared lamp category exists specifically to provide topical heating. [src:ecfr-890-5500] That matters because neuropathy can blunt the ability to feel heat and pain. [src:niddk-pn] MedlinePlus foot-care advice for people with diabetes says not to use a heating pad or hot water bottle on the feet, and notes that redness, warmth or tenderness are often absent because of nerve damage. [src:medlineplus-foot]',
      ],
      bullets: [
        'Check your feet before and after each session for redness, blisters or broken skin, and stop if any appear. [src:medlineplus-foot]',
        'Do not use a warming device on open wounds or ulcers; see a clinician about any foot sore instead of treating it yourself. [src:medlineplus-foot]',
        'Wear eye protection and keep the light away from your eyes. [src:cleveland-rlt]',
        'Do not stop or delay prescribed neuropathy medicine or diabetes care to try a light device.',
      ],
    },
    {
      id: 'what-to-check-before-buying-red-light-therapy',
      heading: 'What should you check before buying a red light therapy device for neuropathy?',
      paragraphs: [
        'If you still want to try red light therapy, treat it as an unproven comfort measure and spend accordingly. HealthCheck did not test any device; the checklist below is drawn from the regulatory and trial evidence.',
      ],
      bullets: [
        'Read the cleared indication. Look the device up in the FDA 510(k) database and compare the cleared wording with the marketing; expect "temporary relief of minor muscle and joint pain," not neuropathy. [src:fda-510k] [src:fda-k142340]',
        'Be wary of nerve-regeneration claims. No sham-controlled trial cited here showed nerve repair in diabetic neuropathy, and the largest showed no change in nerve conduction. [src:lavery2008]',
        'Check for heat output and an automatic shut-off, since warming is the main burn risk on numb skin. [src:ecfr-890-5500] [src:medlineplus-foot]',
        'Ask clinics for the evidence behind a session package and whether insurance will pay; Medicare will not cover infrared therapy for neuropathy. [src:cms-ncd]',
        'Prefer a generous return window, and judge results honestly against how your symptoms changed before you started.',
      ],
    },
    {
      id: 'proven-treatments-instead-of-red-light-therapy',
      heading: 'What works better than red light therapy for neuropathy pain?',
      paragraphs: [
        'Medicines from four drug classes have the best evidence for painful diabetic neuropathy. The American Academy of Neurology’s guideline update recommends that clinicians offer tricyclic antidepressants, serotonin-norepinephrine reuptake inhibitors, gabapentinoids and/or sodium channel blockers to reduce pain (Level B), and switch to a different effective class if the first does not help or causes side effects. [src:aan2022] Examples include amitriptyline, duloxetine, venlafaxine, gabapentin and pregabalin. [src:aan2022]',
        'The guideline says opioids should not be used for painful diabetic neuropathy (Level B), that the goal of treatment is to reduce rather than eliminate pain, and that a trial of about 12 weeks is typical before judging a medicine ineffective. [src:aan2022] For people who prefer non-drug options, it says clinicians may offer topical capsaicin, cognitive behavioral therapy, exercise, tai chi or mindfulness (Level C). Light therapy falls outside its scope, which covered oral and topical medicines. [src:aan2022]',
        'Pain medicines ease symptoms but do not reverse nerve damage, and the National Institute of Diabetes and Digestive and Kidney Diseases advises moving to another option if a medicine does not help. [src:niddk-pn] For diabetic neuropathy, managing blood glucose and daily foot checks remain the foundation of care. [src:medlineplus-foot]',
      ],
    },
  ],

  whoFor: [
    'People who have already tried guideline-recommended medicines and want to add a low-risk comfort measure, understanding that benefit is unproven. [src:aan2022]',
    'People with chemotherapy-induced neuropathy who can join a clinical trial or discuss photobiomodulation with their oncology team. [src:argenta2017] [src:teng2022]',
    'Buyers who can still feel heat normally in the area being treated and will follow the device’s directions and eye-protection advice. [src:cleveland-rlt]',
  ],

  notFor: [
    'Anyone with numb feet who would use a warming pad or lamp unsupervised, because loss of sensation raises burn risk. [src:medlineplus-foot]',
    'People with open foot wounds or ulcers, which need clinical care rather than a home device. [src:medlineplus-foot]',
    'Anyone expecting nerve repair or reversal of numbness; the best trial found no change in sensation or nerve conduction. [src:lavery2008]',
    'Medicare patients expecting coverage for clinic infrared sessions for neuropathy. [src:cms-ncd]',
  ],

  doctor:
    'See a clinician if you have new numbness, tingling or burning in your feet or hands, symptoms that spread or worsen quickly, weakness, or balance problems. With diabetes, get prompt care for any foot sore, blister, crack, swelling or color change, because untreated foot ulcers are a leading cause of amputation. [src:medlineplus-foot] If neuropathy pain affects sleep or mood, ask about the medicine classes the American Academy of Neurology recommends and about screening for mood and sleep problems. [src:aan2022] People treated with chemotherapy should report neuropathy to their oncology team, which may adjust treatment. [src:asco2020]',

  cost:
    'Home red light devices sold for neuropathy range from low-cost handheld wands to large panels costing far more, and clinic infrared sessions are usually sold as multi-visit packages. Medicare does not pay for infrared therapy for neuropathy, so these costs usually fall on the patient. [src:cms-ncd] HealthCheck did not price individual products for this article.',

  faqs: [
    {
      q: 'Does red light therapy repair nerves in neuropathy?',
      a: 'No human trial has shown that red or infrared light repairs damaged nerves in diabetic neuropathy. In the largest sham-controlled trial, 90 days of daily home infrared treatment did not change nerve conduction, vibration sense or touch sensation. [src:lavery2008]',
    },
    {
      q: 'Is Anodyne therapy covered by Medicare?',
      a: 'No. Medicare’s national coverage determination 270.6 has made infrared and near-infrared light therapy, including monochromatic infrared energy, non-covered for diabetic and non-diabetic peripheral neuropathy since October 24, 2006. [src:cms-ncd]',
    },
    {
      q: 'Does FDA-cleared mean red light therapy works for neuropathy?',
      a: 'No. A 510(k) clearance means the FDA found the device substantially equivalent to one already on the market. [src:fda-510k] Typical cleared wording covers temporary relief of minor muscle and joint pain and a temporary increase in circulation, not neuropathy. [src:fda-k142340]',
    },
    {
      q: 'How long does red light therapy take to work for neuropathy?',
      a: 'Trials have used daily 40-minute home sessions for 90 days, or clinic sessions two or three times a week for about six weeks. [src:lavery2008] [src:argenta2017] The longest well-blinded trial in diabetic neuropathy found no benefit at 90 days, so a longer course is not known to help. [src:lavery2008]',
    },
    {
      q: 'Can red light therapy burn your feet?',
      a: 'Devices that warm the skin can cause burns, and people with neuropathy may not feel heat normally. MedlinePlus advises people with diabetes not to use heating pads or hot water bottles on their feet. [src:medlineplus-foot]',
    },
    {
      q: 'Does red light therapy help chemo neuropathy?',
      a: 'Small trials are mixed: one 70-person sham-controlled trial reported large drops in neuropathy scores, while a 44-person trial found similar response rates with real and sham treatment at six weeks. [src:argenta2017] [src:teng2022] The ASCO guideline names duloxetine as the only treatment with appropriate evidence. [src:asco2020]',
    },
    {
      q: 'What is the most effective treatment for diabetic neuropathy pain?',
      a: 'The American Academy of Neurology recommends tricyclic antidepressants, SNRIs such as duloxetine, gabapentinoids such as pregabalin, and sodium channel blockers, with comparable effect sizes across classes. It recommends against opioids. [src:aan2022]',
    },
  ],

  quotes: [
    {
      text: 'Effective for services performed on and after October 24, 2006, the Centers for Medicare & Medicaid Services has determined that there is sufficient evidence to conclude the use of infrared therapy devices and any related accessories is not reasonable and necessary under section 1862(a)(1)(A) of the Social Security Act (the Act).',
      attribution: 'Centers for Medicare & Medicaid Services, National Coverage Determination 270.6, Infrared Therapy Devices',
      sourceId: 'cms-ncd',
    },
    {
      text: 'In patients with painful diabetic neuropathy, clinicians should offer TCAs, SNRIs, gabapentinoids, and/or sodium channel blockers to reduce pain (Level B).',
      attribution: 'American Academy of Neurology, painful diabetic polyneuropathy guideline update',
      sourceId: 'aan2022',
    },
    {
      text: 'Do not use a heating pad or hot water bottle on your feet.',
      attribution: 'MedlinePlus, Diabetes - taking care of your feet',
      sourceId: 'medlineplus-foot',
    },
  ],

  sources: [
    { id: 'lavery2008', title: 'Does anodyne light therapy improve peripheral neuropathy in diabetes? A double-blind, sham-controlled, randomized trial to evaluate monochromatic infrared photoenergy', publisher: 'Lavery LA, Murdoch DP, Williams J, Lavery DC. Diabetes Care', url: 'https://doi.org/10.2337/dc07-1794', date: '2008' },
    { id: 'robinson2017', title: 'Effects of monochromatic infrared phototherapy in patients with diabetic peripheral neuropathy: a systematic review and meta-analysis of randomized controlled trials', publisher: 'Robinson CC et al. Brazilian Journal of Physical Therapy', url: 'https://doi.org/10.1016/j.bjpt.2017.05.008', date: '2017' },
    { id: 'argenta2017', title: 'The effect of photobiomodulation on chemotherapy-induced peripheral neuropathy: a randomized, sham-controlled clinical trial', publisher: 'Argenta PA et al. Gynecologic Oncology', url: 'https://doi.org/10.1016/j.ygyno.2016.11.013', date: '2017' },
    { id: 'teng2022', title: 'Evaluating laser photobiomodulation for chemotherapy-induced peripheral neuropathy: a randomised phase II trial', publisher: 'Teng C, Egger S, Blinman PL, Vardy JL. Supportive Care in Cancer', url: 'https://doi.org/10.1007/s00520-022-07463-y', date: '2022' },
    { id: 'asco2020', title: 'Prevention and Management of Chemotherapy-Induced Peripheral Neuropathy in Survivors of Adult Cancers: ASCO Guideline Update', publisher: 'Loprinzi CL et al. Journal of Clinical Oncology', url: 'https://doi.org/10.1200/JCO.20.01399', date: '2020' },
    { id: 'cms-ncd', title: 'National Coverage Determination 270.6, Infrared Therapy Devices (Transmittal 62)', publisher: 'Centers for Medicare & Medicaid Services', url: 'https://www.cms.gov/regulations-and-guidance/guidance/transmittals/downloads/r62ncd.pdf', date: '2006-12-15' },
    { id: 'fda-510k', title: 'Premarket Notification 510(k)', publisher: 'U.S. Food and Drug Administration', url: 'https://www.fda.gov/medical-devices/premarket-submissions-selecting-and-preparing-correct-submission/premarket-notification-510k', date: '2026-11-19' },
    { id: 'ecfr-890-5500', title: '21 CFR 890.5500, Infrared lamp', publisher: 'Electronic Code of Federal Regulations', url: 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-890/subpart-F/section-890.5500', date: 'accessed 2026-12' },
    { id: 'fda-k142340', title: '510(k) Summary K142340, HW-1000 Infrared Therapy System', publisher: 'U.S. Food and Drug Administration', url: 'https://www.accessdata.fda.gov/cdrh_docs/pdf14/K142340.pdf', date: '2014-12-02' },
    { id: 'aan2022', title: 'Oral and topical treatment of painful diabetic polyneuropathy: practice guideline update', publisher: 'Price R et al. American Academy of Neurology', url: 'https://www.aan.com/Guidelines/home/GetGuidelineContent/1038', date: '2022' },
    { id: 'cleveland-rlt', title: 'Red Light Therapy', publisher: 'Cleveland Clinic', url: 'https://my.clevelandclinic.org/health/articles/22114-red-light-therapy', date: '2021-12-01' },
    { id: 'medlineplus-foot', title: 'Diabetes - taking care of your feet', publisher: 'MedlinePlus, U.S. National Library of Medicine', url: 'https://medlineplus.gov/ency/patientinstructions/000081.htm', date: '2026-05-18' },
    { id: 'niddk-pn', title: 'Peripheral Neuropathy', publisher: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIH)', url: 'https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/nerve-damage-diabetic-neuropathies/peripheral-neuropathy', date: '2018' },
  ],
};
