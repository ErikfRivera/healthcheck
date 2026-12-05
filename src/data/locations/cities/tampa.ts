import type { CityMri } from '../types';

export const tampa: CityMri = {
  slug: 'tampa',
  city: 'Tampa',
  county: 'Hillsborough County',
  nearby: [],
  updated: '2026-12-05',
  metaDescription:
    'MRI in Tampa, FL: published cash prices from $396, 3T, wide-bore and weight-bearing open MRI centers with their addresses, and whole-body MRI from $999.',
  population: '413,554 residents (July 2025 Census estimate); 384,959 at the 2020 Census [src:census-qf-tampa]',

  answer:
    'An MRI in Tampa costs $396 to $596 without contrast at the imaging centers that sell bundled cash prices on MDsave, with a regional average of $512. [src:mdsave-tpa-wo] Akumin’s Tampa Imaging Center on North Armenia Avenue lists the low end, $396, and runs a 3T high-field scanner; SimonMed’s Tampa centers list $478. [src:mdsave-tpa-wo] [src:akumin-tampa] Tampa General’s outpatient network, TGH Imaging, lists weight-bearing open MRI at its Bruce B. Downs center and wide-bore MRI at the USF Health Morsani Center, and BayCare says imaging at St. Joseph’s Hospital is billed as a hospital department. [src:tgh-bbd] [src:tgh-morsani] [src:baycare-sjh-imaging]',
  takeaways: [
    'Bundled cash prices for an MRI without contrast in the Tampa region run $396 to $596 on MDsave, averaging $512; with contrast they run $446 to $653, averaging $577. [src:mdsave-tpa-wo] [src:mdsave-tpa-w]',
    'New Choice Health puts the median MRI at $853 across 70 providers. It shows the same figure on its Tampa and St. Petersburg pages, so read it as a Tampa Bay area median. [src:nch-tampa] [src:nch-stpete]',
    'Akumin Tampa Imaging Center, 5107 North Armenia Avenue, lists 3T high-field MRI and an MRI without contrast at $396 on MDsave. [src:akumin-tampa] [src:mdsave-tpa-wo]',
    'TGH Imaging’s Bruce B. Downs center, 3069 Grand Pavilion Drive, lists weight-bearing open MRI and cardiac MRI, and is open until 9 p.m. Monday to Thursday and on Saturday until 1:30 p.m. [src:tgh-bbd]',
    'TGH Imaging at the USF Health Morsani Center, 13330 USF Laurel Drive, lists wide-bore MRI. [src:tgh-morsani]',
    'SimonMed’s Tampa center on Bruce B. Downs Boulevard lists 3T MRI, open MRI and whole-body MRI; SimonMed’s whole-body packages are listed at $999 to $2,499. [src:simonmed-tampa] [src:simonmed-wbmri]',
  ],

  priceRange: '$396 to $596 without contrast; $446 to $653 with contrast [src:mdsave-tpa-wo] [src:mdsave-tpa-w]',
  priceSummary:
    'MRI prices in Tampa depend on the setting. Freestanding centers that sell bundled cash prices on MDsave charge $396 to $596 for an MRI without contrast and $521 to $721 for a scan with and without contrast. [src:mdsave-tpa-wo] [src:mdsave-tpa-wwo] Within the city, Akumin on North Armenia Avenue lists $396 without contrast; SimonMed’s Tampa, MacDill and Carrollwood centers list $478; Tampa Bay Imaging and Akumin’s Kennedy center, which MDsave lists as Rose Radiology, list $496; and Park Place MRI and Clearview Diagnostic Imaging list $521. [src:mdsave-tpa-wo] New Choice Health’s median, taken across 70 providers, is $853; its St. Petersburg page shows the same figure and count, so it describes the Tampa Bay area rather than the city alone. [src:nch-tampa] [src:nch-stpete] BayCare notes that its imaging at St. Joseph’s Hospital is billed as a hospital department, where higher copays and deductibles may apply. [src:baycare-sjh-imaging] MDsave groups prices by region, so its Tampa list also includes centers outside the city limits, from Clearwater to Sarasota. [src:mdsave-tpa-wo]',
  prices: [
    { what: 'MRI without contrast, one body part, Tampa region', value: '$512 average; $396 to $596 range', sourceId: 'mdsave-tpa-wo' },
    { what: 'MRI with contrast, one body part, Tampa region', value: '$577 average; $446 to $653 range', sourceId: 'mdsave-tpa-w' },
    { what: 'MRI with and without contrast, one body part, Tampa region', value: '$642 average; $521 to $721 range', sourceId: 'mdsave-tpa-wwo' },
    { what: 'MRI without contrast at Akumin Tampa Imaging Center, North Armenia Avenue', value: '$396', sourceId: 'mdsave-tpa-wo' },
    { what: 'MRI without contrast at SimonMed’s Tampa, MacDill and Carrollwood centers', value: '$478', sourceId: 'mdsave-tpa-wo' },
    { what: 'MRI, median of 70 Tampa Bay area providers', value: '$853', sourceId: 'nch-tampa' },
  ],

  providersSummary:
    'Tampa’s outpatient MRI centers include three SimonMed sites, two of them with 3T scanners; Akumin’s 3T center on North Armenia Avenue; BayCare’s outpatient imaging center at St. Joseph’s Medical Arts Building; and Tampa General’s TGH Imaging network, which in 2022 had 21 locations across Hillsborough, Pasco, Pinellas and Palm Beach counties. [src:simonmed-tampa] [src:simonmed-macdill] [src:simonmed-carrollwood] [src:akumin-tampa] [src:baycare-sjh-mab] [src:tgh-pr-2022] SimonMed, Akumin and several smaller independent centers have a self-pay MRI price on MDsave; TGH Imaging publishes none on its own pages, though its Habana Avenue center sells a breast MRI through Instalab. [src:mdsave-tpa-wo] [src:instalab-tgh-habana] Four TGH Imaging centers in Tampa list Saturday hours, and three stay open until 8 p.m. or later Monday to Thursday. [src:tgh-bbd] [src:tgh-habana] [src:tgh-carrollwood] [src:tgh-south-tampa]',
  providers: [
    { name: 'SimonMed Imaging, Tampa', type: 'Independent imaging center', location: '14302 Bruce B Downs Blvd, Tampa, FL 33613', features: '3T MRI; open MRI; whole-body MRI', selfPayPrice: '$478 without contrast (MDsave)', sourceId: 'simonmed-tampa' },
    { name: 'SimonMed Imaging, MacDill', type: 'Independent imaging center', location: '110 S MacDill Ave, Ste 203, Tampa, FL 33609', features: '3T MRI', selfPayPrice: '$478 without contrast (MDsave)', sourceId: 'simonmed-macdill' },
    { name: 'SimonMed Imaging, Carrollwood', type: 'Independent imaging center', location: '10010 N Dale Mabry Hwy, Ste 150, Tampa, FL 33618', features: '1.5T MRI', selfPayPrice: '$478 without contrast (MDsave)', sourceId: 'simonmed-carrollwood' },
    { name: 'Akumin Tampa Imaging Center', type: 'Independent imaging center', location: '5107 N Armenia Ave, Bldg B, Tampa, FL 33603', features: '3T high-field MRI; breast MRI', selfPayPrice: '$396 without contrast; $496 with contrast; $546 with and without contrast (MDsave)', sourceId: 'akumin-tampa' },
    { name: 'Akumin Kennedy (Rose Radiology)', type: 'Independent imaging center', location: '2605 W Kennedy Blvd, Tampa, FL 33609', features: 'Upright open MRI', selfPayPrice: '$496 without contrast (MDsave)', sourceId: 'akumin-locations' },
    { name: 'TGH Imaging, Bruce B. Downs', type: 'Hospital outpatient', location: '3069 Grand Pavilion Dr, Tampa, FL 33613', features: 'Weight-bearing open MRI; cardiac, breast and prostate MRI; open to 9 p.m. Monday to Thursday; Saturday 7 a.m. to 1:30 p.m.', sourceId: 'tgh-bbd' },
    { name: 'TGH Imaging, USF Health Morsani Center', type: 'Hospital outpatient', location: '13330 USF Laurel Dr, Tampa, FL 33612', features: 'Wide-bore MRI; cardiac and prostate MRI; open 7 a.m. to 7 p.m. on weekdays', sourceId: 'tgh-morsani' },
    { name: 'TGH Imaging, Habana', type: 'Hospital outpatient', location: '4719 N Habana Ave, Tampa, FL 33614', features: 'MRI and MRA; breast and prostate MRI; scanner type not stated; open to 9 p.m. Monday to Thursday; Saturday 7:30 a.m. to 1 p.m.', selfPayPrice: '$699 breast MRI without and with contrast, plus a $49 to $99 Instalab fee for non-members (Instalab)', sourceId: 'tgh-habana' },
    { name: 'TGH Imaging, Carrollwood', type: 'Hospital outpatient', location: '14499 N Dale Mabry Hwy, Ste 150, Tampa, FL 33618', features: 'MRI and MRA; prostate MRI; scanner type not stated; open to 8 p.m. Monday to Thursday; Saturday 8 a.m. to 4 p.m.', sourceId: 'tgh-carrollwood' },
    { name: 'TGH Imaging, South Tampa', type: 'Hospital outpatient', location: '2106 S Lois Ave, Tampa, FL 33629', features: 'MRI and MRA; breast MRI; scanner type not stated; Saturday 7:30 a.m. to noon', sourceId: 'tgh-south-tampa' },
    { name: 'BayCare Outpatient Imaging, St. Joseph’s Medical Arts Building', type: 'Hospital outpatient', location: '3003 W Dr. Martin Luther King Jr. Blvd, Tampa, FL 33607', features: 'MRI, CT, PET/CT; ACR accredited in all modalities; scanner type not stated', sourceId: 'baycare-sjh-mab' },
    { name: 'Tampa Bay Imaging, Tampa', type: 'Independent imaging center', location: '2700 W Dr. Martin Luther King Jr. Blvd, Ste 130, Tampa, FL 33607', features: 'MRI; scanner type not stated', selfPayPrice: '$496 without contrast (MDsave)', sourceId: 'mdsave-tpa-wo' },
    { name: 'Park Place MRI', type: 'Independent imaging center', location: '6800 N Dale Mabry Hwy, Ste 144, Tampa, FL 33614', features: 'MRI; scanner type not stated', selfPayPrice: '$521 without contrast (MDsave)', sourceId: 'mdsave-tpa-wo' },
    { name: 'Clearview Diagnostic Imaging', type: 'Independent imaging center', location: '3707 W Hamilton Ave, Ste B, Tampa, FL 33614', features: 'MRI; scanner type not stated', selfPayPrice: '$521 without contrast (MDsave)', sourceId: 'mdsave-tpa-wo' },
  ],

  hospitals: [
    { name: 'Tampa General Hospital, Tampa', note: 'Formed TGH Imaging powered by Tower in 2022 after acquiring Tower Radiology, listing high-field wide-bore, weight-bearing open, extremity open and cardiac MRI.', sourceId: 'tgh-pr-2022' },
    { name: 'St. Joseph’s Hospital (BayCare), Tampa', note: 'Lists MRI at its imaging services, 3001 W Dr. Martin Luther King Jr. Blvd, which BayCare says is billed as a hospital department with possibly higher copays and deductibles.', sourceId: 'baycare-sjh-imaging' },
  ],

  openMri:
    'For an open MRI in Tampa, SimonMed’s Tampa center at 14302 Bruce B. Downs Boulevard lists open MRI, TGH Imaging’s Bruce B. Downs center at 3069 Grand Pavilion Drive lists weight-bearing open MRI, and Akumin’s Kennedy center at 2605 West Kennedy Boulevard lists upright open MRI. [src:simonmed-tampa] [src:tgh-bbd] [src:akumin-locations] MDsave lists an MRI without contrast at the Kennedy address for $496. [src:mdsave-tpa-wo] TGH Imaging’s location finder also has a filter for extremity open MRI. [src:tghimaging-home] For a closed scanner with a larger opening, TGH Imaging lists wide-bore MRI at the USF Health Morsani Center, 13330 USF Laurel Drive; SimonMed’s Tampa pages list 3T MRI without describing it as wide-bore. [src:tgh-morsani] [src:simonmed-macdill]',
  fullBody:
    'Full-body MRI in Tampa is offered at SimonMed’s Tampa center, 14302 Bruce B. Downs Boulevard, which lists whole-body MRI. [src:simonmed-tampa] SimonMed’s whole-body MRI page lists a Core MRI at $999 (introductory offer $899), Core MRI Plus Head and Neck at $1,799 ($1,599) and Core MRI Plus Head, Neck and Spine at $2,499 ($2,199), read by a board-certified radiologist, and says no doctor’s order is needed to schedule one. [src:simonmed-wbmri] Instalab sells the head, neck and spine package at the same Tampa center for $2,298, including the physician order and results review. [src:instalab-tampa-fullbody]',

  quotes: [
    {
      text: 'Tampa General patients can get the care and diagnostics they need closer to home.',
      speaker: 'Sherri Lewman',
      role: 'senior vice president of enterprise imaging, Tampa General Hospital, on the creation of TGH Imaging',
      sourceId: 'tgh-pr-2022',
    },
  ],
  faqs: [
    { q: 'How much does an MRI cost in Tampa without insurance?', a: 'Bundled cash prices in the Tampa region run $396 to $596 for an MRI without contrast, averaging $512, and $446 to $653 with contrast. Akumin Tampa Imaging Center lists $396 without contrast, and SimonMed’s Tampa centers list $478. [src:mdsave-tpa-wo] [src:mdsave-tpa-w]' },
    { q: 'Where can I get an open MRI in Tampa?', a: 'SimonMed’s Tampa center, 14302 Bruce B. Downs Boulevard, lists open MRI; TGH Imaging’s Bruce B. Downs center, 3069 Grand Pavilion Drive, lists weight-bearing open MRI; and Akumin’s Kennedy center, 2605 West Kennedy Boulevard, lists upright open MRI. TGH Imaging lists wide-bore MRI at the USF Health Morsani Center. [src:simonmed-tampa] [src:tgh-bbd] [src:akumin-locations] [src:tgh-morsani]' },
    { q: 'Is a hospital MRI in Tampa more expensive?', a: 'A hospital MRI in Tampa can cost more. BayCare says imaging at St. Joseph’s Hospital is billed as a hospital department, where higher copays and deductibles may apply, while freestanding centers on MDsave sell an MRI without contrast for $396 to $596. [src:baycare-sjh-imaging] [src:mdsave-tpa-wo]' },
    { q: 'Where can I get a 3T MRI in Tampa?', a: 'SimonMed lists 3T MRI at 14302 Bruce B. Downs Boulevard and 110 South MacDill Avenue, and Akumin at 5107 North Armenia Avenue. [src:simonmed-tampa] [src:simonmed-macdill] [src:akumin-tampa]' },
    { q: 'Where can I get an MRI in Tampa in the evening or on a Saturday?', a: 'TGH Imaging’s Bruce B. Downs and Habana centers list hours until 9 p.m. Monday to Thursday, and its Carrollwood center until 8 p.m. All three, and TGH Imaging South Tampa, list Saturday hours; Carrollwood’s run from 8 a.m. to 4 p.m. Akumin on North Armenia Avenue offers evenings and Saturdays by appointment. [src:tgh-bbd] [src:tgh-habana] [src:tgh-carrollwood] [src:tgh-south-tampa] [src:akumin-tampa]' },
    { q: 'How much is a full-body MRI in Tampa?', a: 'SimonMed lists whole-body MRI packages from $999 to $2,499, with introductory prices of $899 to $2,199, and says no doctor’s order is needed. Instalab sells the head, neck and spine package at SimonMed’s Tampa center for $2,298. [src:simonmed-wbmri] [src:instalab-tampa-fullbody]' },
  ],
  sources: [
    { id: 'census-qf-tampa', title: 'QuickFacts: Tampa city, Florida', publisher: 'U.S. Census Bureau', url: 'https://www.census.gov/quickfacts/fact/table/tampacityflorida/PST045225', date: '2026' },
    { id: 'mdsave-tpa-wo', title: 'MRI without Contrast in the Tampa Region', publisher: 'MDsave', url: 'https://www.mdsave.com/procedures/mri-without-contrast/d781f5c9/florida/tampa-fl', date: '2026' },
    { id: 'mdsave-tpa-w', title: 'MRI with Contrast in the Tampa Region', publisher: 'MDsave', url: 'https://www.mdsave.com/procedures/mri-with-contrast/d781f5c8/florida/tampa-fl', date: '2026' },
    { id: 'mdsave-tpa-wwo', title: 'MRI with and without Contrast in the Tampa Region', publisher: 'MDsave', url: 'https://www.mdsave.com/procedures/mri-with-and-without-contrast/d781f5cb/florida/tampa-fl', date: '2026' },
    { id: 'nch-tampa', title: 'Tampa, FL MRI Cost Comparison', publisher: 'New Choice Health', url: 'https://www.newchoicehealth.com/places/florida/tampa/mri', date: '2026' },
    { id: 'simonmed-tampa', title: 'SimonMed: Tampa', publisher: 'SimonMed Imaging', url: 'https://simonmed.com/locations/fl/tampa/', date: '2026' },
    { id: 'simonmed-macdill', title: 'SimonMed: MacDill', publisher: 'SimonMed Imaging', url: 'https://simonmed.com/locations/fl/macdill/', date: '2026' },
    { id: 'simonmed-carrollwood', title: 'SimonMed: Carrollwood', publisher: 'SimonMed Imaging', url: 'https://simonmed.com/locations/fl/carrollwood/', date: '2026' },
    { id: 'akumin-tampa', title: 'Diagnostic Imaging in Tampa, FL', publisher: 'Akumin', url: 'https://akumin.com/locations/florida-west/tampa/', date: '2026' },
    { id: 'akumin-locations', title: 'Akumin locations: Florida West', publisher: 'Akumin', url: 'https://akumin.com/locations/florida-west/', date: '2026' },
    { id: 'nch-stpete', title: 'St. Petersburg, FL MRI Cost Comparison', publisher: 'New Choice Health', url: 'https://www.newchoicehealth.com/places/florida/st-petersburg/mri', date: '2026' },
    { id: 'baycare-sjh-mab', title: 'BayCare Outpatient Imaging (St. Joseph’s Medical Arts Building)', publisher: 'BayCare Health System', url: 'https://baycare.org/locations/b/baycare-outpatient-imaging-st-josephs-medical-arts-building', date: '2026' },
    { id: 'instalab-tgh-habana', title: 'TGH Imaging: Habana Ave', publisher: 'Instalab', url: 'https://instalab.com/locations/fl/tampa/tgh-imaging-habana-ave', date: '2026' },
    { id: 'tghimaging-home', title: 'TGH Imaging powered by Tower: Locations', publisher: 'TGH Imaging', url: 'https://www.tghimaging.com/locations/', date: '2026' },
    { id: 'tgh-bbd', title: 'TGH Imaging: Bruce B. Downs', publisher: 'TGH Imaging', url: 'https://www.tghimaging.com/locations/bruce-b-downs/', date: '2026' },
    { id: 'tgh-morsani', title: 'TGH Imaging: USF Health Morsani Center', publisher: 'TGH Imaging', url: 'https://www.tghimaging.com/locations/usf-morsani/', date: '2026' },
    { id: 'tgh-habana', title: 'TGH Imaging: Habana', publisher: 'TGH Imaging', url: 'https://www.tghimaging.com/locations/habana/', date: '2026' },
    { id: 'tgh-carrollwood', title: 'TGH Imaging: Carrollwood', publisher: 'TGH Imaging', url: 'https://www.tghimaging.com/locations/carrollwood/', date: '2026' },
    { id: 'tgh-south-tampa', title: 'TGH Imaging: South Tampa', publisher: 'TGH Imaging', url: 'https://www.tghimaging.com/locations/south-tampa/', date: '2026' },
    { id: 'tgh-pr-2022', title: 'Tampa General Hospital and Tower Radiology Create TGH Imaging powered by Tower', publisher: 'Tampa General Hospital', url: 'https://tgh.org/news/tgh-press-releases/2022/tampa-general-hospital-and-tower-radiology-create-tgh-imaging-powered-by-tower', date: '2022-07-11' },
    { id: 'baycare-sjh-imaging', title: 'Imaging Services at St. Joseph’s Hospital', publisher: 'BayCare Health System', url: 'https://baycare.org/locations/i/imaging-services-at-st-josephs-hospital', date: '2026' },
    { id: 'simonmed-wbmri', title: 'Whole-body MRI: SimonMed Longevity', publisher: 'SimonMed Imaging', url: 'https://simonmed.com/whole-body-mri/', date: '2026' },
    { id: 'instalab-tampa-fullbody', title: 'Full-body MRI in Tampa, FL', publisher: 'Instalab', url: 'https://instalab.com/locations/fl/tampa/full-body-mri', date: '2026' },
  ],
};
