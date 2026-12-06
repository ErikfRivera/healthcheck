import type { PublishedArticle } from './types';

export const antiSnoringDevices: PublishedArticle = {
  slug: 'anti-snoring-devices',
  useCase: 'sleep',
  title: 'Anti-snoring devices compared',
  headings: { whoFor: 'Who should try an anti-snoring device?', notFor: 'Who should skip anti-snoring devices?', cost: 'How much do anti-snoring devices cost?' },
  question: 'Which anti-snoring devices actually work?',
  seoTitle: 'Anti-snoring devices compared: what the evidence shows',
  meta: "Mouthpieces, tongue devices, nasal strips, chin straps, mouth tape and smart pillows compared on evidence, safety and when snoring needs a sleep study.",
  dek: "Seven kinds of snoring gadget, ranked by nothing but the research behind them, plus the signs that snoring is really sleep apnea.",
  type: 'Sleep products',
  format: 'Compared',
  thumb: 'Snore',
  published: '2026-12-05',
  updated: '2026-12-05',

  answer:
    "Anti-snoring devices are products worn or used in bed (mouthpieces, tongue retainers, nasal dilators, chin straps, positional aids, mouth tape and smart pillows) that try to keep the airway open or stop the tissue vibration that makes the snoring sound. Of these, mandibular advancement mouthpieces have the strongest evidence and the only guideline backing for primary snoring, side-sleeping aids help people who snore mainly on their back, and nasal strips, chin straps and mouth tape have little or no evidence of reducing snoring. [src:aasm-oa-guideline-2015] [src:camacho-2016-nasal] [src:bhat-2014-chinstrap]",

  takeaways: [
    "The American Academy of Sleep Medicine and the American Academy of Dental Sleep Medicine recommend oral appliances, rather than no therapy, for adults who want treatment for primary snoring without sleep apnea. [src:aasm-oa-guideline-2015]",
    "In a randomized crossover trial, a dentist-made custom mouthpiece worked in 60% of patients against 31% for a boil-and-bite thermoplastic one, and 82% of patients preferred the custom device. [src:vanderveken-2008]",
    "Over-the-counter snoring mouthpieces can be FDA-cleared, but only as an aid for reducing snoring in adults; using one to treat obstructive sleep apnea is a prescription indication. [src:fda-k250122]",
    "A chin strap alone did not improve snoring or sleep apnea in a sleep-lab study, and a meta-analysis found no significant change in snoring index with nasal dilators in people with sleep apnea. [src:bhat-2014-chinstrap] [src:camacho-2016-nasal]",
    "Loud snoring with gasping, pauses in breathing or daytime sleepiness can be a sign of sleep apnea, which needs a sleep study rather than a gadget. [src:nhlbi-sleep-apnea-symptoms] [src:medlineplus-snoring]",
    "Long-term mouthpiece use moves teeth: after an average of 11 years, overbite fell by 2.3 mm and overjet by 1.9 mm, and the changes kept progressing. [src:pliska-2014]",
  ],

  atAGlance: [
    { label: 'Best-supported device', value: 'Mandibular advancement mouthpiece; guideline-recommended for primary snoring [src:aasm-oa-guideline-2015]' },
    { label: 'Custom vs boil-and-bite', value: 'Custom device succeeded in 60% vs 31% for thermoplastic in a crossover trial [src:vanderveken-2008]' },
    { label: 'FDA status', value: 'Intraoral snoring devices are Class II medical devices; OTC clearance covers snoring only [src:fda-872-5570] [src:fda-k250122]' },
    { label: 'Weak or no evidence', value: 'Chin straps, external nasal strips, mouth tape [src:bhat-2014-chinstrap] [src:camacho-2016-nasal] [src:rhee-2025-mouth-taping]' },
    { label: 'Helps some sleepers', value: 'Positional devices and head-turning pillows for back sleepers [src:srijithesh-2019-cochrane] [src:cazan-2017-pillow]' },
    { label: 'Main side effect of mouthpieces', value: 'Progressive bite and tooth position changes with years of use [src:pliska-2014]' },
    { label: 'See a clinician first if', value: 'Gasping, breathing pauses, daytime sleepiness or a STOP-Bang score of 3 or more [src:nhlbi-sleep-apnea-symptoms] [src:chung-2016-stop-bang]' },
  ],

  sections: [
    {
      id: 'how-anti-snoring-devices-compare',
      heading: 'How do the main types of anti-snoring device compare?',
      paragraphs: [
        "Anti-snoring devices fall into seven groups, and the evidence behind them ranges from a formal clinical guideline to almost nothing. Snoring is the sound of soft tissue at the top of the airway vibrating when airflow is partly blocked during sleep, so every device tries to do one of three things: hold the jaw or tongue forward, open the nose, or keep you off your back. [src:medlineplus-snoring]",
        "The table below summarizes what the research shows for each type. Most studies were done in people with obstructive sleep apnea rather than in simple snorers, so results measured as the apnea-hypopnea index (breathing pauses and shallow breaths per hour) are a guide to how much a device opens the airway, not a direct measure of how quiet your nights will be.",
      ],
      table: {
        caption: 'Anti-snoring devices compared by mechanism and evidence',
        columns: ['Device type', 'How it works', 'What the evidence shows', 'Main drawbacks'],
        rows: [
          [
            'Mandibular advancement device (MAD) mouthpiece',
            'Holds the lower jaw forward so the tongue and soft tissue sit away from the back of the throat',
            'Guideline-recommended for primary snoring; custom devices outperformed boil-and-bite in a randomized trial [src:aasm-oa-guideline-2015] [src:vanderveken-2008]',
            'Jaw and tooth discomfort; bite changes with long-term use [src:pliska-2014]',
          ],
          [
            'Tongue-retaining device',
            'A suction bulb holds the tongue forward',
            'In 16 sleep apnea studies (242 patients), the apnea-hypopnea index fell 53%, from 33.6 to 15.8 events per hour [src:chang-2017-trd]',
            'Needs a clear nose; few snoring-specific trials',
          ],
          [
            'Nasal dilators and strips',
            'External strips or internal cones widen the nostrils',
            'No significant change in apnea-hypopnea index, lowest oxygen or snoring index in 14 studies of people with sleep apnea [src:camacho-2016-nasal]',
            'Helps nasal breathing, not throat-level snoring',
          ],
          [
            'Chin strap',
            'Holds the mouth closed',
            'No improvement in snoring index or sleep apnea compared with no strap [src:bhat-2014-chinstrap]',
            'Ineffective alone; can be uncomfortable',
          ],
          [
            'Positional device',
            'Belts, backpacks, pillows or vibrating sensors keep you off your back',
            'Reduced the apnea-hypopnea index by 7.38 events per hour vs inactive control in a Cochrane review (low-certainty evidence) [src:srijithesh-2019-cochrane]',
            'Only helps people who snore mainly on their back',
          ],
          [
            'Mouth tape',
            'Tape over the lips forces nose breathing',
            'Only 2 of 10 studies (213 patients) showed improvement; reviewers flagged a potentially serious risk of harm [src:rhee-2025-mouth-taping]',
            'Dangerous with nasal blockage',
          ],
          [
            'Smart or head-positioning pillow',
            'Inflates or reshapes to turn the head to the side when snoring is detected',
            'Reduced snoring index in one small randomized crossover trial of 22 snorers [src:cazan-2017-pillow]',
            'Little independent evidence; costly',
          ],
        ],
      },
    },
    {
      id: 'do-mandibular-advancement-mouthpieces-work',
      heading: 'Do mandibular advancement mouthpieces stop snoring?',
      paragraphs: [
        "Yes, mandibular advancement mouthpieces are the anti-snoring device with the best evidence, and they are the only type that a clinical guideline recommends for snoring. The 2015 guideline from the American Academy of Sleep Medicine (AASM) and the American Academy of Dental Sleep Medicine (AADSM) gives a STANDARD-strength recommendation for oral appliances over no therapy in adults who ask for treatment of primary snoring. [src:aasm-oa-guideline-2015]",
        "Fit matters. When oral appliances are prescribed for sleep apnea, the same guideline suggests a qualified dentist use a custom, titratable appliance over non-custom devices. [src:aasm-oa-guideline-2015] The reason shows up in a randomized crossover trial of 35 people with mild sleep-disordered breathing: only the custom-made device lowered the apnea-hypopnea index, it reduced snoring more than the boil-and-bite thermoplastic device, and its success rate was 60% against 31%. [src:vanderveken-2008] One-third of participants could not keep using the thermoplastic device, mostly because it would not stay in overnight. [src:vanderveken-2008]",
        "That does not mean store-bought mouthpieces never help. They are cheaper, and an adjustable over-the-counter model is a reasonable first try for someone whose snoring has been checked and is not sleep apnea. But if a boil-and-bite device falls out, hurts or does not quiet the snoring, the trial evidence points to a dentist-made device rather than giving up on the approach. [src:vanderveken-2008]",
      ],
      bullets: [
        "Look for a device that adjusts the jaw forward in small steps rather than a fixed position.",
        "Expect jaw soreness and extra saliva for the first nights; persistent jaw-joint pain is a reason to stop and see a dentist.",
        "Skip mouthpieces if you have loose teeth, active gum disease, too few healthy teeth to anchor the device, or full dentures.",
      ],
    },
    {
      id: 'are-otc-snoring-mouthpieces-fda-cleared',
      heading: 'Are over-the-counter snoring mouthpieces FDA-cleared?',
      paragraphs: [
        "Many over-the-counter snoring mouthpieces are FDA-cleared, but clearance is for reducing snoring, not for treating sleep apnea. The FDA regulates intraoral devices for snoring and obstructive sleep apnea, including tongue-retaining and jaw-repositioning devices, as Class II medical devices with special controls. [src:fda-872-5570]",
        "A typical recent clearance shows how this works. The 510(k) summary for one adjustable two-tray mouthpiece, cleared in May 2025, lists an over-the-counter indication as an aid for reducing snoring in adults 18 and older, and a separate prescription indication for mild to moderate obstructive sleep apnea and snoring, with no technical difference between the two versions. [src:fda-k250122] In other words, the same piece of plastic can be sold off the shelf for snoring, but treating sleep apnea with it requires a prescriber.",
        "FDA clearance means the device was found substantially equivalent to devices already on the market. It is not a ranking and does not show that one brand works better than another, so a cleared label is a minimum standard rather than proof of effect. [src:fda-k250122]",
      ],
    },
    {
      id: 'do-nasal-strips-chin-straps-and-mouth-tape-work',
      heading: 'Do nasal strips, chin straps and mouth tape reduce snoring?',
      paragraphs: [
        "For most snorers, no: the research on nasal strips, chin straps and mouth tape is either negative or too thin to rely on. These are the cheapest and most heavily marketed options, which is why it is worth knowing what the studies found.",
        "Nasal dilators. A 2016 systematic review of 14 studies found no significant change in apnea-hypopnea index, lowest oxygen saturation or snoring index when people with sleep apnea used external strips or internal nasal dilators; internal dilators slightly lowered the apnea index, by 4.87 events per hour. [src:camacho-2016-nasal] Strips can make nose breathing easier, which may help a snorer whose problem really is a blocked nose, but they do nothing about vibration lower in the throat.",
        "Chin straps. In a sleep-lab study of 26 adults with sleep apnea, two hours with a chin strap alone produced no significant change in apnea-hypopnea index, oxygen levels or snoring index, and the authors concluded it was ineffective for snoring. [src:bhat-2014-chinstrap]",
        "Mouth tape. A 2025 systematic review of mouth taping found 10 studies with 213 patients; two showed improvement in sleep apnea markers, the others showed no difference, and the reviewers warned of a potentially serious risk of harm, including asphyxiation if the nose is blocked. [src:rhee-2025-mouth-taping] Anyone with a stuffy nose, nasal polyps, a deviated septum, or who has been drinking or taking sedatives should not tape their mouth.",
      ],
    },
    {
      id: 'do-positional-devices-and-smart-pillows-help',
      heading: 'Do positional devices and smart pillows help with snoring?',
      paragraphs: [
        "Positional devices help people who snore mostly on their back, and smart pillows have a small amount of supporting data. MedlinePlus lists not sleeping flat on your back among its basic steps for reducing snoring. [src:medlineplus-snoring]",
        "A Cochrane review of eight randomized trials found that positional therapy (vibrating alarms, special pillows or semi-rigid backpacks) lowered the apnea-hypopnea index by 7.38 events per hour compared with no treatment and improved daytime sleepiness scores, though the certainty of evidence was low to moderate and CPAP worked better. [src:srijithesh-2019-cochrane] The most common complaints were back and chest pain and disturbed sleep. [src:srijithesh-2019-cochrane]",
        "For pillows that move the head, the main evidence is a randomized crossover trial in 22 snorers without sleep apnea: an inflating pillow that turned the head sideways reduced the measured snoring index, and bed partners rated snoring lower. [src:cazan-2017-pillow] That is a single small study, so treat bold claims for app-connected pillows with caution.",
      ],
    },
    {
      id: 'is-snoring-sleep-apnea',
      heading: 'When is snoring a sign of sleep apnea that needs a sleep study?',
      paragraphs: [
        "Snoring needs a medical check, not a gadget, when it comes with breathing pauses, gasping or daytime sleepiness. Frequent loud snoring, breathing that starts and stops, and gasping for air are listed by the National Heart, Lung, and Blood Institute as signs of sleep apnea, often noticed by a bed partner first. [src:nhlbi-sleep-apnea-symptoms]",
        "Sleep apnea is common. The AASM estimated that obstructive sleep apnea affects at least 25 million U.S. adults and 26% of adults aged 30 to 70. [src:aasm-2014-prevalence] An anti-snoring device that quiets the noise can hide that problem, which is why the guideline that backs oral appliances for snoring describes them as a treatment for primary snoring, meaning snoring without sleep apnea. [src:aasm-oa-guideline-2015]",
        "Clinicians often screen with the STOP-Bang questionnaire: eight yes-or-no items covering snoring, tiredness, observed breathing pauses, high blood pressure, body mass index, age, neck circumference and male sex. A score of 3 or more picked up 93% of moderate-to-severe and 100% of severe sleep apnea in the studies its authors summarized, and the chance of moderate-to-severe apnea rose from 18% at a score of 0 to 2 to 60% at 7 to 8. [src:chung-2016-stop-bang] The tool is built to catch cases, so a high score means you should get tested, not that you definitely have apnea.",
      ],
      bullets: [
        "Someone has seen you stop breathing or gasp during sleep.",
        "You are sleepy or tired during the day despite enough time in bed. [src:medlineplus-snoring]",
        "You have high blood pressure, a large neck or a STOP-Bang score of 3 or more. [src:chung-2016-stop-bang]",
        "You wake with headaches or a dry mouth. [src:nhlbi-sleep-apnea-symptoms]",
      ],
    },
    {
      id: 'anti-snoring-mouthpiece-side-effects',
      heading: 'What are the side effects of anti-snoring mouthpieces?',
      paragraphs: [
        "The main long-term side effect of mandibular advancement mouthpieces is a slow change in how the teeth meet. The AASM and AADSM guideline notes that most oral appliance side effects are dental and suggests that a qualified dentist follow people using one for sleep apnea, to watch for dental side effects or bite changes. [src:aasm-oa-guideline-2015]",
        "A study of 77 people who wore a mandibular advancement splint for an average of 11.1 years measured those changes: overbite fell by 2.3 mm, overjet by 1.9 mm, and lower-arch crowding by 1.3 mm, with some people developing an anterior crossbite or posterior open bite. [src:pliska-2014] The changes did not level off; overjet and crowding kept shifting at a constant rate for as long as the device was used. [src:pliska-2014]",
        "Short-term problems are more common and usually milder: sore jaw muscles or teeth in the morning, drooling or dry mouth, and gum irritation from a poor fit. These tend to settle within weeks with a well-fitted, adjustable device, but jaw-joint clicking or pain that persists is a reason to stop and see a dentist.",
      ],
    },
  ],

  whoFor: [
    "Adults whose snoring bothers a bed partner and who have no signs of sleep apnea, or who have had sleep apnea ruled out. [src:aasm-oa-guideline-2015]",
    "People who snore mainly on their back, who may do well with a positional aid. [src:srijithesh-2019-cochrane]",
    "People with healthy teeth and gums who can tolerate a mouthpiece and are willing to see a dentist if an over-the-counter model does not fit. [src:vanderveken-2008]",
  ],
  notFor: [
    "Anyone with breathing pauses, gasping or daytime sleepiness until a clinician has checked for sleep apnea. [src:nhlbi-sleep-apnea-symptoms]",
    "People with loose teeth, active gum disease, full dentures or jaw-joint problems (mouthpieces).",
    "Anyone with a blocked nose, nasal polyps or who has been drinking or taking sedatives (mouth tape). [src:rhee-2025-mouth-taping]",
    "Children, whose snoring should be assessed by a pediatrician.",
  ],

  doctor:
    "See a doctor before buying anything if your snoring comes with gasping, pauses in breathing that someone has seen, morning headaches or daytime sleepiness, or if you have high blood pressure; these are signs of sleep apnea, which needs a sleep study. [src:nhlbi-sleep-apnea-symptoms] [src:medlineplus-snoring] If you already have sleep apnea and want a mouthpiece instead of CPAP, the AASM and AADSM recommend that it be prescribed by a sleep physician, made by a qualified dentist, and checked with a follow-up sleep test. [src:aasm-oa-guideline-2015] See a dentist if a mouthpiece causes lasting jaw pain or your bite feels different. [src:pliska-2014]",

  cost:
    "Nasal strips, chin straps and mouth tape are the cheapest options, and over-the-counter boil-and-bite or adjustable mouthpieces cost more but are still a one-time drugstore-level purchase. Smart pillows and vibrating positional sensors cost considerably more. A custom mandibular advancement device made by a dentist is the most expensive option and usually involves several visits; for diagnosed sleep apnea it may be partly covered by medical insurance once a sleep physician prescribes it, which is not usually the case for snoring alone. HealthCheck did not price individual products for this guide.",

  faqs: [
    {
      q: 'What is the most effective anti-snoring device?',
      a: "A mandibular advancement mouthpiece has the strongest evidence and is the only device type recommended by the AASM and AADSM for primary snoring. [src:aasm-oa-guideline-2015] Custom, dentist-made versions worked in more people than boil-and-bite ones in a randomized trial. [src:vanderveken-2008]",
    },
    {
      q: 'Do anti-snoring mouthpieces from the drugstore work?',
      a: "They can help some people, and many are FDA-cleared as an aid for reducing snoring. [src:fda-k250122] In a head-to-head trial, though, a thermoplastic boil-and-bite device succeeded in 31% of patients against 60% for a custom device, often because it did not stay in at night. [src:vanderveken-2008]",
    },
    {
      q: 'Do nasal strips stop snoring?',
      a: "Usually not. A systematic review found no significant change in snoring index or apnea measures when people with sleep apnea used nasal dilators. [src:camacho-2016-nasal] They may help if a blocked nose is the main cause of your snoring.",
    },
    {
      q: 'Is mouth taping safe for snoring?',
      a: "It is not proven to help and may be risky. A 2025 systematic review found benefit in only 2 of 10 studies and warned of potential harm, including asphyxiation if the nose is blocked. [src:rhee-2025-mouth-taping]",
    },
    {
      q: 'Do chin straps help with snoring?',
      a: "A chin strap alone did not reduce snoring or sleep apnea in a sleep-lab study of 26 adults. [src:bhat-2014-chinstrap] Chin straps are sometimes used with CPAP masks to stop air leaking from the mouth, which is a different job.",
    },
    {
      q: 'How do I know if my snoring is sleep apnea?',
      a: "Warning signs include breathing that stops and starts, gasping and daytime sleepiness. [src:nhlbi-sleep-apnea-symptoms] A STOP-Bang score of 3 or more flags higher risk, and only a sleep study can confirm the diagnosis. [src:chung-2016-stop-bang]",
    },
    {
      q: 'Can an anti-snoring mouthpiece move your teeth?',
      a: "Yes, over years of use. In people who wore one for about 11 years, overbite and overjet each shrank by about 2 mm and the changes kept progressing. [src:pliska-2014] Regular dental checkups help catch bite changes early. [src:aasm-oa-guideline-2015]",
    },
    {
      q: 'Do smart anti-snoring pillows work?',
      a: "The evidence is limited. One small randomized crossover trial found a pillow that turned the head sideways reduced snoring in 22 snorers without sleep apnea. [src:cazan-2017-pillow]",
    },
  ],

  quotes: [
    {
      text: 'We recommend that sleep physicians prescribe oral appliances, rather than no therapy, for adult patients who request treatment of primary snoring (without obstructive sleep apnea). (STANDARD)',
      attribution: 'American Academy of Sleep Medicine and American Academy of Dental Sleep Medicine, 2015 clinical practice guideline',
      sourceId: 'aasm-oa-guideline-2015',
    },
    {
      text: 'Snoring can also be a sign of a serious sleep disorder called sleep apnea.',
      attribution: 'MedlinePlus, U.S. National Library of Medicine',
      sourceId: 'medlineplus-snoring',
    },
  ],

  sources: [
    { id: 'aasm-oa-guideline-2015', title: 'Clinical Practice Guideline for the Treatment of Obstructive Sleep Apnea and Snoring with Oral Appliance Therapy: An Update for 2015 (Ramar K, Dort LC, Katz SG, et al.)', publisher: 'Journal of Clinical Sleep Medicine (AASM and AADSM)', url: 'https://doi.org/10.5664/jcsm.4858', date: '2015-07-15' },
    { id: 'fda-872-5570', title: '21 CFR 872.5570: Intraoral devices for snoring and intraoral devices for snoring and obstructive sleep apnea', publisher: 'U.S. Food and Drug Administration (Electronic Code of Federal Regulations)', url: 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-872/subpart-F/section-872.5570', date: 'accessed 2026-12' },
    { id: 'fda-k250122', title: '510(k) Summary K250122: SleepRight Snore Aid', publisher: 'U.S. Food and Drug Administration', url: 'https://www.accessdata.fda.gov/cdrh_docs/pdf25/K250122.pdf', date: '2025-05-19' },
    { id: 'vanderveken-2008', title: 'Comparison of a custom-made and a thermoplastic oral appliance for the treatment of mild sleep apnea (Vanderveken OM, et al.)', publisher: 'American Journal of Respiratory and Critical Care Medicine', url: 'https://doi.org/10.1164/rccm.200701-114OC', date: '2008' },
    { id: 'chang-2017-trd', title: 'Tongue retaining devices for obstructive sleep apnea: A systematic review and meta-analysis (Chang ET, et al.)', publisher: 'American Journal of Otolaryngology', url: 'https://doi.org/10.1016/j.amjoto.2017.01.006', date: '2017' },
    { id: 'camacho-2016-nasal', title: 'Nasal Dilators (Breathe Right Strips and NoZovent) for Snoring and OSA: A Systematic Review and Meta-Analysis (Camacho M, et al.)', publisher: 'Pulmonary Medicine', url: 'https://doi.org/10.1155/2016/4841310', date: '2016' },
    { id: 'bhat-2014-chinstrap', title: 'The efficacy of a chinstrap in treating sleep disordered breathing and snoring (Bhat S, et al.)', publisher: 'Journal of Clinical Sleep Medicine', url: 'https://doi.org/10.5664/jcsm.3962', date: '2014' },
    { id: 'srijithesh-2019-cochrane', title: 'Positional therapy for obstructive sleep apnoea (Srijithesh PR, et al.)', publisher: 'Cochrane Database of Systematic Reviews', url: 'https://doi.org/10.1002/14651858.CD010990.pub2', date: '2019' },
    { id: 'rhee-2025-mouth-taping', title: 'Breaking social media fads and uncovering the safety and efficacy of mouth taping in patients with mouth breathing, sleep disordered breathing, or obstructive sleep apnea: A systematic review (Rhee J, et al.)', publisher: 'PLOS One', url: 'https://doi.org/10.1371/journal.pone.0323643', date: '2025' },
    { id: 'cazan-2017-pillow', title: 'The effect on snoring of using a pillow to change the head position (Cazan D, et al.)', publisher: 'Sleep and Breathing', url: 'https://doi.org/10.1007/s11325-017-1461-1', date: '2017' },
    { id: 'pliska-2014', title: 'Obstructive sleep apnea and mandibular advancement splints: occlusal effects and progression of changes associated with a decade of treatment (Pliska BT, et al.)', publisher: 'Journal of Clinical Sleep Medicine', url: 'https://doi.org/10.5664/jcsm.4278', date: '2014' },
    { id: 'chung-2016-stop-bang', title: 'STOP-Bang Questionnaire: A Practical Approach to Screen for Obstructive Sleep Apnea (Chung F, Abdullah HR, Liao P)', publisher: 'Chest', url: 'https://doi.org/10.1378/chest.15-0903', date: '2016' },
    { id: 'aasm-2014-prevalence', title: 'Rising prevalence of sleep apnea in U.S. threatens public health', publisher: 'American Academy of Sleep Medicine', url: 'https://aasm.org/rising-prevalence-of-sleep-apnea-in-u-s-threatens-public-health/', date: '2014-09-29' },
    { id: 'medlineplus-snoring', title: 'Snoring', publisher: 'MedlinePlus, U.S. National Library of Medicine', url: 'https://medlineplus.gov/snoring.html', date: '2025-11-30' },
    { id: 'nhlbi-sleep-apnea-symptoms', title: 'Sleep Apnea: Symptoms', publisher: 'National Heart, Lung, and Blood Institute', url: 'https://www.nhlbi.nih.gov/health/sleep-apnea/symptoms', date: '2025-01-09' },
  ],
};
