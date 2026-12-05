import type { CityMri } from '../types';

export const orlando: CityMri = {
  slug: 'orlando',
  city: 'Orlando',
  county: 'Orange County',
  nearby: [],
  updated: '2026-12-05',
  metaDescription:
    'MRI in Orlando, FL: published cash prices from $396, 3T wide-bore and open MRI centers, evening and weekend hours, and SimonMed whole-body MRI from $999.',
  population: '334,854 residents (July 2024 Census estimate); 307,573 at the 2020 Census [src:census-qf-orlando]',

  answer:
    'An MRI in Orlando costs $396 to $646 without contrast at the imaging centers that sell bundled cash prices on MDsave, with a regional average of $500. [src:mdsave-orl-wo] Akumin on Forest City Road and Advanced Diagnostic Group on South Kirkman Road list the low end, $396; SimonMed’s Orlando centers list $478; and Stand Up MRI of Orlando lists $621. [src:mdsave-orl-wo] [src:mdsave-standup-orlando] SimonMed runs 3T wide-bore MRI at its Kaley II, Waterford Lakes and Lake Nona centers in Orlando, and Kaley II also lists open MRI. [src:simonmed-kaley] [src:simonmed-waterford] [src:simonmed-lake-nona]',
  takeaways: [
    'Bundled cash prices for an MRI without contrast in the Orlando region run $396 to $646 on MDsave, averaging $500; with contrast they run $496 to $653, averaging $611. [src:mdsave-orl-wo] [src:mdsave-orl-w]',
    'New Choice Health puts the median MRI at $1,041 across the 52 providers it counts for Orlando, about double the MDsave regional average of $500 for an MRI without contrast. [src:nch-orlando] [src:mdsave-orl-wo]',
    'Akumin, 7960 Forest City Road, lists 3T high-field MRI and an MRI without contrast at $396 on MDsave. [src:akumin-orlando] [src:mdsave-orl-wo]',
    'SimonMed lists 3T wide-bore MRI at Kaley II on South Orange Avenue, at Waterford Lakes in east Orlando and at Lake Nona, and 1.5T wide-bore MRI at Delaney Park; MDsave lists an MRI without contrast at $478 at each of the four. [src:simonmed-kaley] [src:simonmed-waterford] [src:simonmed-lake-nona] [src:simonmed-delaney-park] [src:mdsave-orl-wo]',
    'For an evening or weekend MRI in Orlando, RAYUS Radiology on Turkey Lake Road lists hours of 6:30 a.m. to 10 p.m. on weekdays and 7 a.m. to 7 p.m. on Saturday and Sunday, and SimonMed Kaley II lists 7 a.m. to 10 p.m. on weekdays. [src:rayus-turkey-lake] [src:simonmed-kaley]',
    'SimonMed’s whole-body MRI packages are listed at $999 to $2,499, and four of its Orlando centers list whole-body MRI: Kaley II, Waterford Lakes, Lake Nona and Sand Lake. [src:simonmed-wbmri] [src:simonmed-kaley] [src:simonmed-waterford] [src:simonmed-lake-nona] [src:simonmed-sand-lake]',
  ],

  priceRange: '$396 to $646 without contrast; $496 to $653 with contrast [src:mdsave-orl-wo] [src:mdsave-orl-w]',
  priceSummary:
    'MRI prices in Orlando depend on where the scan is done. Freestanding centers that sell bundled cash prices on MDsave charge $396 to $646 for an MRI without contrast and $546 to $796 for a scan with and without contrast. [src:mdsave-orl-wo] [src:mdsave-orl-wwo] Within the city, Akumin and Advanced Diagnostic Group’s Kirkman center list $396 without contrast, Pan Am of Orlando lists $471, SimonMed’s centers list $478, Precision Imaging Centers on Millenia Boulevard lists $521 and Stand Up MRI of Orlando lists $621. [src:mdsave-orl-wo] [src:mdsave-standup-orlando] New Choice Health’s Orlando figure, the median of 52 providers, is $1,041, roughly twice the MDsave prices; its provider list reaches hospitals as far out as Leesburg and St. Cloud, so read it as an area median. [src:nch-orlando] MDsave groups prices by region, so its Orlando list also includes centers outside the city limits, such as Winter Haven and Deltona; Akumin’s Forest City Road center appears there as “Akumin - Maitland”. [src:mdsave-orl-wo]',
  prices: [
    { what: 'MRI without contrast, one body part, Orlando region', value: '$500 average; $396 to $646 range', sourceId: 'mdsave-orl-wo' },
    { what: 'MRI with contrast, one body part, Orlando region', value: '$611 average; $496 to $653 range', sourceId: 'mdsave-orl-w' },
    { what: 'MRI with and without contrast, one body part, Orlando region', value: '$655 average; $546 to $796 range', sourceId: 'mdsave-orl-wwo' },
    { what: 'MRI without contrast at SimonMed’s Delaney Park, Kaley II, Waterford Lakes and Lake Nona centers, Orlando', value: '$478', sourceId: 'mdsave-orl-wo' },
    { what: 'MRI without contrast at Stand Up MRI of Orlando, South Orange Avenue, including the radiologist’s read', value: '$621', sourceId: 'mdsave-standup-orlando' },
    { what: 'MRI, median of the 52 Orlando-area providers New Choice Health counts', value: '$1,041', sourceId: 'nch-orlando' },
  ],

  providersSummary:
    'Orlando’s outpatient MRI centers include five SimonMed sites, three of them with 3T wide-bore scanners; Akumin’s 3T center on Forest City Road and its 1.5T Kirkman center, which MDsave lists as Advanced Diagnostic Group; RAYUS Radiology’s 3T center on Turkey Lake Road; Pan Am of Orlando; Precision Imaging Centers; and Stand Up MRI of Orlando. [src:simonmed-kaley] [src:simonmed-waterford] [src:simonmed-lake-nona] [src:akumin-orlando] [src:akumin-locations] [src:rayus-turkey-lake] [src:mdsave-orl-wo] All but RAYUS have a self-pay price for a standard MRI on MDsave; RAYUS publishes no price and asks patients to call the center for a personal estimate. [src:mdsave-orl-wo] [src:mdsave-standup-orlando] [src:rayus-turkey-lake]',
  providers: [
    { name: 'SimonMed Imaging, Delaney Park', type: 'Independent imaging center', location: '1315 S Orange Ave, Ste 1B, Orlando, FL 32806', features: '1.5T wide-bore and 3T MRI; breast MRI', selfPayPrice: '$478 without contrast (MDsave)', sourceId: 'simonmed-delaney-park' },
    { name: 'SimonMed Imaging, Kaley II', type: 'Independent imaging center', location: '2121 S Orange Ave, Orlando, FL 32806', features: '3T wide-bore MRI; open MRI; whole-body MRI; open 7 a.m. to 10 p.m. on weekdays', selfPayPrice: '$478 without contrast (MDsave)', sourceId: 'simonmed-kaley' },
    { name: 'SimonMed Imaging, Waterford Lakes', type: 'Independent imaging center', location: '775 N Alafaya Trail, Orlando, FL 32828', features: '3T wide-bore MRI; whole-body MRI; Saturday hours, 8 a.m. to 4 p.m.', selfPayPrice: '$478 without contrast (MDsave)', sourceId: 'simonmed-waterford' },
    { name: 'SimonMed Imaging, Lake Nona', type: 'Independent imaging center', location: '10105 Clear Vista St, Ste 100, Orlando, FL 32832', features: '3T wide-bore MRI; whole-body MRI', selfPayPrice: '$478 without contrast (MDsave)', sourceId: 'simonmed-lake-nona' },
    { name: 'SimonMed Imaging, Sand Lake', type: 'Independent imaging center', location: '6000 Turkey Lake Rd, Ste 107, Orlando, FL 32819', features: '3T MRI; breast MRI; whole-body MRI', selfPayPrice: '$478 without contrast (MDsave)', sourceId: 'simonmed-sand-lake' },
    { name: 'Akumin Orlando', type: 'Independent imaging center', location: '7960 Forest City Rd, Ste 102, Orlando, FL 32810', features: '3T high-field MRI', selfPayPrice: '$396 without contrast; $496 with contrast; $546 with and without contrast (MDsave)', sourceId: 'akumin-orlando' },
    { name: 'Akumin Kirkman (Advanced Diagnostic Group)', type: 'Independent imaging center', location: '882 S Kirkman Rd, Ste 103-104, Orlando, FL 32811', features: '1.5T high-field MRI', selfPayPrice: '$396 without contrast; $496 with contrast; $546 with and without contrast (MDsave)', sourceId: 'akumin-locations' },
    { name: 'RAYUS Radiology, Turkey Lake', type: 'Independent imaging center', location: '9350 Turkey Lake Rd, Ste 100, Orlando, FL 32819', features: '3T MRI; breast MRI; open 6:30 a.m. to 10 p.m. on weekdays and 7 a.m. to 7 p.m. on weekends', sourceId: 'rayus-turkey-lake' },
    { name: 'Pan Am of Orlando', type: 'Independent imaging center', location: '6421 Milner Blvd, Ste 1, Orlando, FL 32809', features: 'MRI; scanner type not stated', selfPayPrice: '$471 without contrast (MDsave)', sourceId: 'mdsave-orl-wo' },
    { name: 'Precision Imaging Centers, Millenia', type: 'Independent imaging center', location: '3900 Millenia Blvd, Ste 150, Orlando, FL 32839', features: 'MRI; scanner type not stated', selfPayPrice: '$521 without contrast (MDsave)', sourceId: 'mdsave-orl-wo' },
    { name: 'Stand Up MRI of Orlando', type: 'Independent imaging center', location: '2010 S Orange Ave, Orlando, FL 32806', features: 'MRI and MRA; scanner type not stated', selfPayPrice: '$621 without contrast; $646 with contrast; $796 with and without contrast (MDsave)', sourceId: 'mdsave-standup-orlando-all' },
  ],

  hospitals: [
    { name: 'Orlando Regional Medical Center (Orlando Health), Orlando', note: 'Orlando Health’s radiology page states that ORMC has a 1.5 Tesla Siemens Sonata open MRI scanner.', sourceId: 'ormc-radiology' },
  ],

  openMri:
    'For an open MRI in Orlando, SimonMed’s Kaley II center at 2121 South Orange Avenue lists open MRI, and Orlando Health’s radiology page says Orlando Regional Medical Center has a 1.5 Tesla open MRI scanner. [src:simonmed-kaley] [src:ormc-radiology] For a closed scanner with a larger opening, SimonMed lists 3T wide-bore MRI at Kaley II, Waterford Lakes and Lake Nona and 1.5T wide-bore MRI at Delaney Park. [src:simonmed-waterford] [src:simonmed-lake-nona] [src:simonmed-delaney-park] Stand Up MRI of Orlando, also on South Orange Avenue, publishes cash prices on MDsave, but its listing does not describe its scanner; ask the center whether the scan you need is done upright before you book. [src:mdsave-standup-orlando]',
  fullBody:
    'Full-body MRI in Orlando is offered by SimonMed, whose Kaley II (2121 South Orange Avenue), Waterford Lakes (775 North Alafaya Trail), Lake Nona (10105 Clear Vista Street) and Sand Lake (6000 Turkey Lake Road) centers list whole-body MRI. [src:simonmed-kaley] [src:simonmed-waterford] [src:simonmed-lake-nona] [src:simonmed-sand-lake] SimonMed’s whole-body MRI page lists a Core MRI at $999 (introductory offer $899), Core MRI Plus Head and Neck at $1,799 ($1,599) and Core MRI Plus Head, Neck and Spine at $2,499 ($2,199), read by a board-certified radiologist, and says no doctor’s order is needed to schedule one. [src:simonmed-wbmri] Instalab sells the head, neck and spine package for $2,298, including the physician order and results review, at the same four SimonMed centers. [src:instalab-orlando-fullbody]',

  quotes: [],
  faqs: [
    { q: 'How much does an MRI cost in Orlando without insurance?', a: 'Bundled cash prices in the Orlando region run $396 to $646 for an MRI without contrast, averaging $500, and $496 to $653 with contrast. Akumin and Advanced Diagnostic Group list $396 without contrast, and SimonMed’s Orlando centers list $478. [src:mdsave-orl-wo] [src:mdsave-orl-w]' },
    { q: 'Where can I get an open MRI in Orlando?', a: 'SimonMed’s Kaley II center, 2121 South Orange Avenue, lists open MRI, and Orlando Health says Orlando Regional Medical Center has a 1.5 Tesla open scanner. SimonMed’s Kaley II, Waterford Lakes, Lake Nona and Delaney Park centers also have wide-bore scanners. [src:simonmed-kaley] [src:ormc-radiology] [src:simonmed-lake-nona] [src:simonmed-delaney-park]' },
    { q: 'Where can I get a 3T MRI in Orlando?', a: 'SimonMed lists 3T MRI at Delaney Park, Kaley II, Waterford Lakes, Lake Nona and Sand Lake, Akumin at 7960 Forest City Road, and RAYUS Radiology at 9350 Turkey Lake Road. [src:simonmed-delaney-park] [src:simonmed-kaley] [src:simonmed-waterford] [src:simonmed-lake-nona] [src:simonmed-sand-lake] [src:akumin-orlando] [src:rayus-turkey-lake]' },
    { q: 'Where can I get an MRI in Orlando in the evening or at the weekend?', a: 'RAYUS Radiology, 9350 Turkey Lake Road, lists hours of 6:30 a.m. to 10 p.m. Monday to Friday and 7 a.m. to 7 p.m. on Saturday and Sunday. SimonMed Kaley II lists 7 a.m. to 10 p.m. on weekdays, and SimonMed Waterford Lakes lists Saturday hours of 8 a.m. to 4 p.m. Each center says its hours can change, so confirm when you book. [src:rayus-turkey-lake] [src:simonmed-kaley] [src:simonmed-waterford]' },
    { q: 'Is an MRI cheaper at an Orlando imaging center than the area median?', a: 'Usually. New Choice Health puts the median MRI at $1,041 across the 52 Orlando-area providers it counts, while centers on MDsave sell an MRI without contrast for $396 to $646. [src:nch-orlando] [src:mdsave-orl-wo]' },
    { q: 'How much is a full-body MRI in Orlando?', a: 'SimonMed lists whole-body MRI packages from $999 to $2,499, with introductory prices of $899 to $2,199, and says no doctor’s order is needed. Instalab sells the head, neck and spine package at SimonMed’s Orlando centers for $2,298. [src:simonmed-wbmri] [src:instalab-orlando-fullbody]' },
  ],
  sources: [
    { id: 'census-qf-orlando', title: 'QuickFacts: Orlando city, Florida', publisher: 'U.S. Census Bureau', url: 'https://www.census.gov/quickfacts/fact/table/orlandocityflorida/PST045225', date: '2026' },
    { id: 'mdsave-orl-wo', title: 'MRI without Contrast in the Orlando Region', publisher: 'MDsave', url: 'https://www.mdsave.com/procedures/mri-without-contrast/d781f5c9/florida/orlando-fl', date: '2026' },
    { id: 'mdsave-orl-w', title: 'MRI with Contrast in the Orlando Region', publisher: 'MDsave', url: 'https://www.mdsave.com/procedures/mri-with-contrast/d781f5c8/florida/orlando-fl', date: '2026' },
    { id: 'mdsave-orl-wwo', title: 'MRI with and without Contrast in the Orlando Region', publisher: 'MDsave', url: 'https://www.mdsave.com/procedures/mri-with-and-without-contrast/d781f5cb/florida/orlando-fl', date: '2026' },
    { id: 'mdsave-standup-orlando', title: 'MRI without Contrast: Stand Up MRI of Orlando', publisher: 'MDsave', url: 'https://www.mdsave.com/p/stand-up-mri-of-orlando-imaging-and-radiology/mri-without-contrast/d485f9ce64dd', date: '2026' },
    { id: 'mdsave-standup-orlando-all', title: 'Stand Up MRI of Orlando: procedures and prices', publisher: 'MDsave', url: 'https://www.mdsave.com/p/stand-up-mri-of-orlando-imaging-and-radiology', date: '2026' },
    { id: 'nch-orlando', title: 'Orlando, FL MRI Cost Comparison', publisher: 'New Choice Health', url: 'https://www.newchoicehealth.com/places/florida/orlando/mri', date: '2026' },
    { id: 'simonmed-delaney-park', title: 'SimonMed: Delaney Park', publisher: 'SimonMed Imaging', url: 'https://simonmed.com/locations/fl/delaney-park/', date: '2026' },
    { id: 'simonmed-kaley', title: 'SimonMed: Kaley II', publisher: 'SimonMed Imaging', url: 'https://simonmed.com/locations/fl/kaley-ii/', date: '2026' },
    { id: 'simonmed-waterford', title: 'SimonMed: Waterford Lakes', publisher: 'SimonMed Imaging', url: 'https://simonmed.com/locations/fl/waterford-lakes/', date: '2026' },
    { id: 'simonmed-lake-nona', title: 'SimonMed: Lake Nona', publisher: 'SimonMed Imaging', url: 'https://simonmed.com/locations/fl/lake-nona/', date: '2026' },
    { id: 'simonmed-sand-lake', title: 'SimonMed: Sand Lake', publisher: 'SimonMed Imaging', url: 'https://simonmed.com/locations/fl/sand-lake/', date: '2026' },
    { id: 'akumin-orlando', title: 'Akumin Orlando', publisher: 'Akumin', url: 'https://akumin.com/locations/florida-central/orlando/', date: '2026' },
    { id: 'akumin-locations', title: 'Akumin locations: Florida Central', publisher: 'Akumin', url: 'https://akumin.com/locations/florida-central/', date: '2026' },
    { id: 'rayus-turkey-lake', title: 'RAYUS Radiology: Orlando, FL, Turkey Lake', publisher: 'RAYUS Radiology', url: 'https://rayusradiology.com/locations/rayus-orlando-fl-turkey-lake/', date: '2026' },
    { id: 'ormc-radiology', title: 'ORMC Radiology and Diagnostic Imaging', publisher: 'Orlando Health', url: 'https://www.orlandohealth.com/facilities/orlando-regional-medical-center/patient-care/radiology-and-diagnostic-imaging', date: '2026' },
    { id: 'simonmed-wbmri', title: 'Whole-body MRI: SimonMed Longevity', publisher: 'SimonMed Imaging', url: 'https://simonmed.com/whole-body-mri/', date: '2026' },
    { id: 'instalab-orlando-fullbody', title: 'Full-body MRI in Orlando, FL', publisher: 'Instalab', url: 'https://instalab.com/locations/fl/orlando/full-body-mri', date: '2026' },
  ],
};
