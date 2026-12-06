import type { PublishedArticle } from './types';

export const tensUnitsForBackPain: PublishedArticle = {
  slug: 'tens-units-for-back-pain',
  useCase: 'back-pain',
  title: 'TENS units for back pain',
  headings: { whoFor: 'Who should try a TENS unit for back pain?', notFor: 'Who should skip a TENS unit?', cost: 'How much does a TENS unit cost?' },
  question: 'Do TENS units work for back pain?',
  seoTitle: 'Do TENS units work for back pain? Evidence and safety',
  meta: 'Do TENS units work for back pain? What Cochrane, the ACP and Medicare say, how to set frequency and intensity, who should not use one, and what it costs.',
  dek: 'A TENS unit can dull pain while it is switched on. Whether it helps chronic back pain beyond that is a much weaker case.',
  type: 'Pain relief and mobility',
  format: 'Review',
  thumb: 'TENS',
  published: '2026-12-05',
  updated: '2026-12-05',

  answer:
    'A TENS (transcutaneous electrical nerve stimulation) unit is a small battery-powered device that sends mild electrical pulses through pads on the skin to reduce the sensation of pain. For back pain it may give modest relief while it is running, but trials specific to chronic low back pain show small or inconsistent benefits, and neither the American College of Physicians nor Medicare treats it as a proven treatment for that condition. [src:verville2023] [src:acp2017] [src:cms-ncd]',

  takeaways: [
    'Across all types of pain, a meta-analysis of 381 trials found pain was lower during or immediately after TENS than with placebo, with moderate-certainty evidence and no serious adverse events. [src:johnson2022]',
    'For chronic low back pain specifically, a review done for the World Health Organization found only brief, marginal pain reductions that were not judged clinically important, based on very low certainty evidence. [src:verville2023]',
    'A Cochrane review of four placebo-controlled trials with 585 patients found conflicting evidence on pain and no improvement in back-specific function. [src:cochrane-tens-2008]',
    'Medicare covers TENS for chronic low back pain only inside an approved clinical study, and CMS says it has approved none. [src:cms-ced]',
    'Do not use TENS if you have a pacemaker or epilepsy or are pregnant unless your clinician says so, and never place pads on the front or sides of the neck or on broken skin. [src:nhs-tens] [src:cleveland-tens]',
    'Over-the-counter units cost roughly $37 to $52, and pads are an ongoing expense. [src:omron-price] [src:walmart-tens]',
  ],

  atAGlance: [
    { label: 'What it is', value: 'Handheld device delivering mild electrical pulses through skin pads to block pain signals [src:cleveland-tens]' },
    { label: 'FDA status', value: 'Class II medical device; a separate over-the-counter product code covers home units [src:fda-classification]' },
    { label: 'Evidence for chronic back pain', value: 'Weak: brief, marginal relief; very low certainty [src:verville2023]' },
    { label: 'Guideline stance', value: 'Not among ACP’s recommended chronic low back pain treatments; AAN says not recommended (Level A) [src:acp2017] [src:aan2010]' },
    { label: 'Typical settings', value: 'Low frequency under 10 Hz, high over 100 Hz, or mixed; strong but comfortable intensity [src:vance2022]' },
    { label: 'Cost', value: 'About $37 to $52 for OTC units (December 2026) [src:walmart-tens] [src:omron-price]' },
    { label: 'Medicare (chronic low back pain)', value: 'Only in approved studies; none approved [src:cms-ced]' },
  ],

  sections: [
    {
      id: 'how-does-a-tens-unit-work',
      heading: 'How does a TENS unit work for back pain?',
      paragraphs: [
        'A TENS unit sends pulsed electrical current through adhesive pads placed on the skin near the painful area. Cleveland Clinic describes two leading explanations: the current stimulates nerves that block pain signals from reaching the brain, and it raises levels of endorphins, the body’s own pain-relieving chemicals. [src:cleveland-tens] Research reviews describe TENS as activating inhibitory systems in the central nervous system, with different frequencies working through different receptor pathways. [src:vance2022]',
        'Because TENS works through the nervous system rather than by healing tissue, its effect is strongest while the device is on and shortly afterward. That is why trials that measure pain during or right after stimulation tend to look better than trials measuring function weeks later. [src:johnson2022]',
        'The FDA regulates TENS for pain relief as a Class II device, defined as a device that applies an electrical current to electrodes on a patient’s skin to treat pain. [src:cfr-882-5890] Home units sold without a prescription fall under a separate over-the-counter product code whose listed use is temporary relief of pain from sore and aching muscles. [src:fda-classification]',
      ],
    },
    {
      id: 'does-tens-work-for-chronic-low-back-pain',
      heading: 'What does the research say about TENS for chronic low back pain?',
      paragraphs: [
        'The answer depends on whether you look at pain in general or back pain specifically. The largest analysis, the meta-TENS study published in BMJ Open in 2022, pooled 381 randomized trials with 24,532 participants across many pain conditions. Pain was lower during or immediately after TENS than with placebo in 91 trials (standardized mean difference −0.96, moderate-certainty evidence), and TENS also beat standard care in 61 trials (−0.72, low-certainty evidence). Adverse events were poorly reported but generally mild. [src:johnson2022] Those results cover all pain types and short time frames, so they do not settle the question for long-standing back pain.',
        'Reviews limited to chronic low back pain are less positive. A Cochrane review of four high-quality placebo-controlled trials with 585 patients found conflicting evidence on pain intensity, consistent evidence from two trials with 410 patients that TENS did not improve back-specific function, and moderate evidence that it did not change work status or use of medical services. [src:cochrane-tens-2008] A newer systematic review commissioned to inform the World Health Organization’s guideline included 17 trials with 1,027 adults and found a marginal reduction in pain compared with sham at about two weeks (mean difference −0.90), which the authors did not judge clinically important. The certainty of evidence was very low for every outcome. [src:verville2023]',
        'Supporters of TENS argue that many older trials used too weak a dose. A 2022 evidence review by TENS researchers notes that stimulation intensity is critical to success and that guidelines are largely based on reviews that do not account for dosing. [src:vance2022] That is a fair point about trial quality, but it means the case for TENS in chronic back pain rests on what better trials might show rather than on what has been shown.',
      ],
      table: {
        caption: 'Key reviews of TENS for pain, including chronic low back pain',
        columns: ['Review', 'Scope', 'Main finding', 'Certainty'],
        rows: [
          ['Johnson et al., BMJ Open 2022 [src:johnson2022]', '381 trials, 24,532 adults, all pain types', 'Pain lower during or right after TENS vs placebo (SMD −0.96)', 'Moderate'],
          ['Verville et al. for WHO, 2023 [src:verville2023]', '17 trials, 1,027 adults, chronic primary low back pain', 'Brief, marginal pain reduction vs sham; not clinically important', 'Very low'],
          ['Khadilkar et al., Cochrane 2008 [src:cochrane-tens-2008]', '4 trials, 585 patients, chronic low back pain', 'Conflicting on pain; no gain in back-specific function', 'Not pooled (trials too different)'],
          ['American Academy of Neurology, 2010 [src:aan2010]', 'Evidence review of TENS in neurologic pain', 'TENS established as ineffective for chronic low back pain; not recommended (Level A)', '2 Class I studies'],
        ],
      },
    },
    {
      id: 'what-do-guidelines-say-about-tens',
      heading: 'What do the ACP and other guidelines say about TENS for back pain?',
      paragraphs: [
        'The American College of Physicians’ 2017 guideline on noninvasive treatment of low back pain does not list TENS among its recommended options. For chronic low back pain it recommends starting with exercise, multidisciplinary rehabilitation, acupuncture, mindfulness-based stress reduction, tai chi, yoga, motor control exercise, progressive relaxation, electromyography biofeedback, low-level laser therapy, operant therapy, cognitive behavioral therapy or spinal manipulation. For acute and subacute pain it recommends superficial heat, massage, acupuncture or spinal manipulation. [src:acp2017]',
        'The American Academy of Neurology went further in its 2010 assessment, concluding from two Class I studies that TENS is established as ineffective for chronic low back pain and should not be recommended (Level A), while it should be considered for painful diabetic neuropathy (Level B). [src:aan2010] Guideline opinion is not unanimous: the 2022 Vance review notes that some guidelines endorse TENS as an add-on to exercise and anti-inflammatory medicines for chronic low back pain, while others recommend against it for acute and subacute low back pain. [src:vance2022]',
        'The practical reading is that TENS is, at best, an add-on for short-term relief, not a substitute for the exercise-based care that every major guideline puts first.',
      ],
    },
    {
      id: 'tens-unit-settings-for-back-pain',
      heading: 'What TENS unit settings should you use for back pain?',
      paragraphs: [
        'TENS units let you adjust frequency, intensity and session length. Low-frequency TENS runs below 10 Hz, high-frequency TENS above 100 Hz, and many units offer a mixed mode that alternates the two. [src:vance2022] Neither frequency has been clearly shown to beat the other for back pain; a Cochrane review found people given acupuncture-like (low-frequency) TENS responded similarly to those given conventional TENS. [src:cochrane-tens-2008]',
        'Intensity matters more. The meta-TENS study included only trials using strong, non-painful stimulation, and researchers describe the target as strong but comfortable. [src:johnson2022] [src:vance2022] The NHS advises turning the dial slowly until you feel a tingling sensation that is not painful. [src:nhs-tens] Cleveland Clinic notes that some people use TENS several times a day for up to 60 minutes each time, after checking with a clinician. [src:cleveland-tens]',
        'Your body can get used to the same settings. Repeated daily use at the same dose produced tolerance within several days in animal and human studies, and that tolerance can be eased with mixed-frequency stimulation or by raising intensity by as little as 10%. [src:vance2022]',
      ],
      bullets: [
        'Place pads on clean skin around the painful area, with a gap between them. [src:nhs-tens]',
        'Start low and raise intensity until the sensation is strong but comfortable, never painful. [src:nhs-tens] [src:vance2022]',
        'Try mixed-frequency mode, or nudge intensity up, if relief fades over a few days. [src:vance2022]',
        'Do not use TENS while sleeping, in the bath or shower, or while driving or operating machinery. [src:nhs-tens]',
      ],
    },
    {
      id: 'who-should-not-use-a-tens-unit',
      heading: 'Who should not use a TENS unit, and is it safe?',
      paragraphs: [
        'TENS is low risk for most people, and the main side effect in back pain trials was minor skin irritation under the pads. [src:cochrane-tens-2008] Cleveland Clinic also lists allergic reactions to the adhesive and, rarely, electrode burns. [src:cleveland-tens] Some people simply dislike the prickling sensation.',
        'Some people should not use TENS at all, or only with a clinician’s approval. The NHS says not to use it if you have epilepsy or a pacemaker, or if you are pregnant unless your doctor or midwife tells you to. [src:nhs-tens] Cleveland Clinic adds implanted devices of any kind, cancer, deep vein thrombosis, bleeding disorders and heart disease. [src:cleveland-tens]',
      ],
      bullets: [
        'Never place pads on the front or sides of the neck, the head, eyes or mouth. [src:cleveland-tens] [src:nhs-tens]',
        'Do not use TENS on the chest and back at the same time. [src:nhs-tens]',
        'Avoid irritated, broken, infected or numb skin, and areas recently treated with radiation. [src:nhs-tens] [src:cleveland-tens]',
        'Do not place pads directly over a known cancer. [src:vance2022]',
        'If skin becomes itchy, red or irritated, switch the unit off and remove the pads. [src:nhs-tens]',
      ],
    },
    {
      id: 'tens-vs-ems',
      heading: 'What is the difference between a TENS unit and an EMS unit?',
      paragraphs: [
        'TENS targets nerves to reduce pain; EMS (electrical muscle stimulation) targets muscles to make them contract. The FDA classifies them separately. TENS for pain relief sits under the neurology device rules, while powered muscle stimulators for muscle conditioning are defined as devices that temporarily affect a muscle’s contractile properties, force output or fatigue resistance and are not intended for people with medical conditions. [src:fda-classification]',
        'Many inexpensive units sold online combine both modes in one box. That is fine, but only the TENS programs are relevant to pain relief, and EMS programs that cause strong muscle contractions are not a substitute for the active exercise guidelines recommend. [src:acp2017]',
      ],
    },
    {
      id: 'tens-unit-cost-and-medicare',
      heading: 'How much does a TENS unit cost, and does Medicare cover it for back pain?',
      paragraphs: [
        'Over-the-counter TENS units are inexpensive. In December 2026, Omron listed its Pocket Pain Pro TENS unit at an MSRP of $51.99, [src:omron-price] and compact store-brand units such as the Easy@Home rechargeable TENS unit sold at Walmart are often priced lower. [src:walmart-tens] Replacement electrode pads wear out with use and are an ongoing cost.',
        'Medicare is a different story for chronic low back pain. Under National Coverage Determination 160.27, issued in 2012, CMS covers TENS for chronic low back pain only when the patient is enrolled in an approved clinical study under coverage with evidence development, and outside that framework TENS is not considered reasonable and necessary for the condition. [src:cms-ncd] That study window ran to June 8, 2015, and CMS states that no clinical studies of TENS for chronic low back pain have been approved. [src:cms-ced] In practice, Medicare does not pay for a TENS unit for chronic low back pain. Coverage for other painful conditions is decided separately, so ask your plan before buying through a supplier.',
      ],
    },
  ],

  whoFor: [
    'Adults with ordinary back pain who want a drug-free option for short-term relief alongside exercise. [src:johnson2022]',
    'People who cannot take or want to limit anti-inflammatory or other pain medicines, after checking with a clinician. [src:acp2017]',
    'People willing to experiment with frequency and intensity and to stop if it does not help within a few weeks. [src:vance2022]',
  ],
  notFor: [
    'People with a pacemaker or other implanted electrical device, or epilepsy. [src:nhs-tens] [src:cleveland-tens]',
    'Pregnant people, unless a doctor or midwife recommends it. [src:nhs-tens]',
    'People with heart disease, deep vein thrombosis, a bleeding disorder or cancer in the treatment area, unless a clinician approves. [src:cleveland-tens]',
    'Anyone expecting TENS alone to restore function in chronic low back pain; trials have not shown that. [src:cochrane-tens-2008]',
  ],

  doctor:
    'See a clinician before using TENS if you have an implanted device, heart disease, epilepsy, cancer or a bleeding disorder, or if you are pregnant. [src:cleveland-tens] [src:nhs-tens] Seek care promptly, rather than reaching for a device, if back pain comes with fever, loss of bladder or bowel control, leg weakness or numbness, follows a serious fall, or does not improve after a few weeks; these can signal a problem that needs diagnosis. A physical therapist can show you pad placement and settings, and can build the exercise program that guidelines recommend as first-line care. [src:acp2017]',

  cost:
    'Over-the-counter TENS units are inexpensive. Omron listed its Pocket Pain Pro at $51.99 MSRP in December 2026, [src:omron-price] and compact store-brand units such as the Easy@Home rechargeable unit sold at Walmart are often priced below that. [src:walmart-tens] Budget for replacement electrode pads. Medicare covers TENS for chronic low back pain only in approved clinical studies, and CMS has approved none, so expect to pay out of pocket for that use. [src:cms-ced]',

  faqs: [
    {
      q: 'Do TENS units really work for back pain?',
      a: 'They can reduce pain while they are on, but for chronic low back pain the effect in trials has been small and short-lived. A review for the World Health Organization judged the pain reduction marginal and not clinically important. [src:verville2023]',
    },
    {
      q: 'Where do you put TENS pads for lower back pain?',
      a: 'Place the pads on clean skin around the painful area of the lower back, with a gap between them. [src:nhs-tens] Never put pads on the front or sides of the neck, on broken skin, or on the chest and back at the same time. [src:cleveland-tens] [src:nhs-tens]',
    },
    {
      q: 'How long should you use a TENS unit for back pain?',
      a: 'Some people use TENS several times a day for up to 60 minutes each time, after checking with a clinician. [src:cleveland-tens] If relief fades after several days, mixed-frequency mode or a small increase in intensity can help with tolerance. [src:vance2022]',
    },
    {
      q: 'What frequency should I set my TENS unit to?',
      a: 'Low frequency is under 10 Hz and high frequency over 100 Hz; a mixed setting combines both. [src:vance2022] Neither has been shown clearly better for back pain, and a strong but comfortable intensity matters more. [src:cochrane-tens-2008] [src:johnson2022]',
    },
    {
      q: 'Can you use a TENS unit too much?',
      a: 'Using the same settings every day can lead to tolerance within several days, so the relief fades. [src:vance2022] Overuse can also irritate the skin under the pads; stop if the skin becomes red or itchy. [src:nhs-tens]',
    },
    {
      q: 'Is TENS safe with a pacemaker or during pregnancy?',
      a: 'The NHS says not to use TENS if you have a pacemaker, or if you are pregnant unless your doctor or midwife tells you to. [src:nhs-tens]',
    },
    {
      q: 'Does Medicare cover a TENS unit for back pain?',
      a: 'For chronic low back pain, Medicare covers TENS only for people enrolled in an approved clinical study, and CMS says no such studies have been approved. [src:cms-ncd] [src:cms-ced]',
    },
    {
      q: 'Is a TENS unit the same as an EMS unit?',
      a: 'No. TENS stimulates nerves to reduce pain, while EMS makes muscles contract and is regulated by the FDA as a separate category. [src:fda-classification]',
    },
  ],

  quotes: [
    {
      text: 'Transcutaneous electric nerve stimulation (TENS) is not recommended for the treatment of chronic low back pain (Level A).',
      attribution: 'American Academy of Neurology, Therapeutics and Technology Assessment Subcommittee, 2010',
      sourceId: 'aan2010',
    },
    {
      text: 'Currently, no clinical studies involving TENS for the treatment of CLBP have been approved by CMS.',
      attribution: 'Centers for Medicare & Medicaid Services, TENS for chronic low back pain',
      sourceId: 'cms-ced',
    },
  ],

  sources: [
    { id: 'johnson2022', title: 'Efficacy and safety of transcutaneous electrical nerve stimulation (TENS) for acute and chronic pain in adults: a systematic review and meta-analysis of 381 studies (the meta-TENS study) (Johnson MI et al.)', publisher: 'BMJ Open', url: 'https://doi.org/10.1136/bmjopen-2021-051073', date: '2022' },
    { id: 'verville2023', title: 'Systematic Review to Inform a World Health Organization (WHO) Clinical Practice Guideline: Benefits and Harms of Transcutaneous Electrical Nerve Stimulation (TENS) for Chronic Primary Low Back Pain in Adults (Verville L et al.)', publisher: 'Journal of Occupational Rehabilitation', url: 'https://doi.org/10.1007/s10926-023-10121-7', date: '2023' },
    { id: 'cochrane-tens-2008', title: 'Transcutaneous electrical nerve stimulation (TENS) versus placebo for chronic low-back pain (Khadilkar A, Odebiyi DO, Brosseau L, Wells GA)', publisher: 'Cochrane Database of Systematic Reviews', url: 'https://doi.org/10.1002/14651858.CD003008.pub3', date: '2008' },
    { id: 'acp2017', title: 'Noninvasive Treatments for Acute, Subacute, and Chronic Low Back Pain: A Clinical Practice Guideline From the American College of Physicians (Qaseem A et al.)', publisher: 'Annals of Internal Medicine', url: 'https://doi.org/10.7326/M16-2367', date: '2017' },
    { id: 'aan2010', title: 'Assessment: efficacy of transcutaneous electric nerve stimulation in the treatment of pain in neurologic disorders (Dubinsky RM, Miyasaki J)', publisher: 'Neurology (American Academy of Neurology)', url: 'https://doi.org/10.1212/WNL.0b013e3181c918fc', date: '2010' },
    { id: 'vance2022', title: 'Using TENS for Pain Control: Update on the State of the Evidence (Vance CGT et al.)', publisher: 'Medicina', url: 'https://doi.org/10.3390/medicina58101332', date: '2022' },
    { id: 'cms-ncd', title: 'National Coverage Determination 160.27: Transcutaneous Electrical Nerve Stimulation (TENS) for Chronic Low Back Pain (CLBP)', publisher: 'Centers for Medicare & Medicaid Services', url: 'https://www.cms.gov/medicare-coverage-database/view/ncd.aspx?ncdid=354', date: '2012-06-08' },
    { id: 'cms-ced', title: 'TENS for chronic low back pain (coverage with evidence development)', publisher: 'Centers for Medicare & Medicaid Services', url: 'https://www.cms.gov/medicare/coverage/evidence/chronic-back-pain', date: '2024-09-10' },
    { id: 'cfr-882-5890', title: '21 CFR 882.5890 Transcutaneous electrical nerve stimulator for pain relief', publisher: 'U.S. Code of Federal Regulations (via Legal Information Institute)', url: 'https://www.law.cornell.edu/cfr/text/21/882.5890', date: 'accessed 2026-12' },
    { id: 'fda-classification', title: 'Device classification records for product codes GZJ, NUH (over-the-counter TENS) and NGX (muscle conditioning stimulator)', publisher: 'U.S. Food and Drug Administration (openFDA)', url: 'https://api.fda.gov/device/classification.json?search=product_code:NUH+OR+product_code:NGX+OR+product_code:GZJ', date: 'accessed 2026-12' },
    { id: 'nhs-tens', title: 'TENS (transcutaneous electrical nerve stimulation)', publisher: 'NHS', url: 'https://www.nhs.uk/conditions/transcutaneous-electrical-nerve-stimulation-tens/', date: '2025-02-14' },
    { id: 'cleveland-tens', title: 'Transcutaneous Electrical Nerve Stimulation (TENS)', publisher: 'Cleveland Clinic', url: 'https://my.clevelandclinic.org/health/treatments/15840-transcutaneous-electrical-nerve-stimulation-tens', date: '2023-09-25' },
    { id: 'omron-price', title: 'Pocket Pain Pro TENS Unit (PM400)', publisher: 'Omron Healthcare', url: 'https://www.omronhealthcare.com/products/pocket-pain-pro-tens-unit-pm400', date: 'accessed 2026-12' },
    { id: 'walmart-tens', title: 'Easy@Home Compact Rechargeable TENS Unit with Gel Electrode Pads', publisher: 'Walmart.com', url: 'https://www.walmart.com/ip/Easy-Home-Compact-Rechargeable-TENS-Unit-with-Gel-Electrode-Pads-1-Pack-for-Tens-Unit/503233532', date: 'accessed 2026-12' },
  ],
};
