import type { CityMri } from '../types';

export const westPalmBeach: CityMri = {
  slug: 'west-palm-beach',
  city: 'West Palm Beach',
  county: 'Palm Beach County',
  nearby: [],
  updated: '2026-12-05',
  metaDescription:
    'MRI in West Palm Beach, FL: cash prices from $346, upright and 1.2T open MRI, an 80 cm wide-bore scanner at RAYUS, and full-body MRI from $999.',
  population: '127,189 residents (2025 Census estimate) [src:census-2025]',

  answer:
    'An MRI in West Palm Beach costs $346 to $622 without contrast at the imaging centers that publish bundled cash prices on MDsave near the city, with a regional average of $470. [src:mdsave-wpb-wo] Next Generation MRI on Palm Beach Lakes Boulevard lists $391 without contrast, and The Imaging Centers on Metrocentre Boulevard lists $496. [src:mdsave-nextgen] [src:mdsave-imaging-centers] RAYUS Radiology’s West Palm Beach center runs a wide-bore MRI with an 80 cm opening, the largest cylindrical opening when it was added in 2022, and Advanced Diagnostic Group lists Upright Open MRI on Metrocentre Boulevard. [src:rayus-freemax-2022] [src:adg-wpb]',
  takeaways: [
    'Bundled cash prices for an MRI without contrast near West Palm Beach run $346 to $622 on MDsave, averaging $470 against an estimated national average of $900; with and without contrast they run $406 to $976. [src:mdsave-wpb-wo] [src:mdsave-wpb-wwo]',
    'New Choice Health’s West Palm Beach page puts the median MRI at $1,024 across 150 providers, hospitals included; the list takes in providers across South Florida. [src:nch-wpb-mri]',
    'Advanced Diagnostic Group lists Upright Open MRI at 2450 Metrocentre Boulevard and a 1.2T high-field open MRI at 7701 Southern Boulevard. [src:adg-wpb] [src:adg-southern]',
    'RAYUS Radiology, 1572 Palm Beach Lakes Boulevard, runs a Siemens MAGNETOM Free.Max: a 0.55T wide-bore MRI with an 80 cm opening. [src:rayus-freemax-2022]',
    'Instalab lists a breast MRI without and with contrast at RAYUS West Palm Beach at $699, including the physician order and reviewed results. [src:instalab-rayus-wpb]',
    'Ezra, part of Function Health, lists a West Palm Beach full-body MRI site at 1572 Palm Beach Lakes Boulevard, with RAYUS Radiology as its imaging partner, and prices its Annual MRI at $999, or $899 with a Function membership. [src:ezra-florida-south] [src:ezra-wpb] [src:ezra-pricing]',
  ],

  priceRange: '$346 to $622 without contrast; $406 to $976 with and without contrast [src:mdsave-wpb-wo] [src:mdsave-wpb-wwo]',
  priceSummary:
    'MRI prices in West Palm Beach are lowest at freestanding centers that sell bundled cash prices on MDsave: $346 to $622 for an MRI without contrast, averaging $470. [src:mdsave-wpb-wo] Within the city, Next Generation MRI lists $391, The Imaging Centers $496 and The Open MRI Guys of Palm Beach $546 for the same scan. [src:mdsave-nextgen] [src:mdsave-imaging-centers] [src:mdsave-open-mri-guys] The $346 floor is listed by Primary & Urgent Care Centers - Royal Palm Beach, which MDsave lists at 11476 Okeechobee Boulevard. [src:mdsave-wpb-wo] New Choice Health’s West Palm Beach page gives a median of $1,024 across 150 providers, hospitals included; its Miami page shows the same figure and the same provider count, so read it as a South Florida figure, not a West Palm Beach one. [src:nch-wpb-mri] MDsave’s ranges likewise cover centers near West Palm Beach, so some sit outside the city.',
  prices: [
    { what: 'MRI without contrast, one body part, centers near West Palm Beach', value: '$470 average; $346 to $622 range; estimated national average $900', sourceId: 'mdsave-wpb-wo' },
    { what: 'MRI with and without contrast, one body part, centers near West Palm Beach', value: '$406 to $976 range', sourceId: 'mdsave-wpb-wwo' },
    { what: 'MRI without contrast at Primary & Urgent Care Centers - Royal Palm Beach, 11476 Okeechobee Blvd', value: '$346', sourceId: 'mdsave-wpb-wo' },
    { what: 'MRI without contrast at Next Generation MRI, Palm Beach Lakes Blvd', value: '$391', sourceId: 'mdsave-nextgen' },
    { what: 'MRI without contrast at The Imaging Centers, Metrocentre Blvd', value: '$496', sourceId: 'mdsave-imaging-centers' },
    { what: 'MRI without contrast at The Open MRI Guys of Palm Beach, Forest Hill Blvd', value: '$546', sourceId: 'mdsave-open-mri-guys' },
    { what: 'MRI, South Florida median across 150 providers, hospitals included', value: '$1,024', sourceId: 'nch-wpb-mri' },
    { what: 'Breast MRI without and with contrast at RAYUS Radiology West Palm Beach, booked through Instalab, including physician order and reviewed results', value: '$699', sourceId: 'instalab-rayus-wpb' },
  ],

  providersSummary:
    'West Palm Beach has seven independent MRI centers with published details. Four list cash prices on MDsave: Next Generation MRI, The Imaging Centers, The Open MRI Guys of Palm Beach and Total MD. [src:mdsave-nextgen] [src:mdsave-imaging-centers] [src:mdsave-open-mri-guys] [src:mdsave-wpb-wwo] Three publish their scanners: RAYUS Radiology, a 0.55T wide-bore MRI, and Advanced Diagnostic Group’s two centers, 1.5T and Upright Open MRI on Metrocentre Boulevard and a 1.2T open MRI on Southern Boulevard. [src:rayus-freemax-2022] [src:adg-wpb] [src:adg-southern] The Imaging Centers’ MDsave listing gives the same Metrocentre Boulevard address as Advanced Diagnostic Group’s center.',
  providers: [
    { name: 'Next Generation MRI', type: 'Independent imaging center', location: '1700 Palm Beach Lakes Blvd, Ste 150, West Palm Beach, FL 33401', features: 'MRI; scanner type not stated', selfPayPrice: '$391 without contrast; $421 with contrast; $496 with and without contrast (MDsave)', sourceId: 'mdsave-nextgen' },
    { name: 'The Imaging Centers', type: 'Independent imaging center', location: '2450 Metrocentre Blvd, West Palm Beach, FL 33407', features: 'MRI; scanner type not stated', selfPayPrice: '$496 without contrast; $541 with contrast; $621 with and without contrast (MDsave)', sourceId: 'mdsave-imaging-centers' },
    { name: 'The Open MRI Guys of Palm Beach', type: 'Independent imaging center', location: '1441 Forest Hill Blvd, Ste 200, West Palm Beach, FL 33406', features: 'MRI; scanner type not stated', selfPayPrice: '$546 without contrast; $546 with contrast; $671 with and without contrast (MDsave)', sourceId: 'mdsave-open-mri-guys' },
    { name: 'RAYUS Radiology – West Palm Beach', type: 'Independent imaging center', location: '1572 Palm Beach Lakes Blvd, West Palm Beach, FL 33401', features: 'Siemens MAGNETOM Free.Max wide-bore MRI, 0.55T, 80 cm opening', selfPayPrice: '$699 breast MRI without and with contrast (Instalab)', sourceId: 'rayus-freemax-2022' },
    { name: 'Advanced Diagnostic Group – West Palm Beach', type: 'Independent imaging center', location: '2450 Metrocentre Blvd, West Palm Beach, FL 33407', features: '1.5T high-field MRI; Upright Open MRI', sourceId: 'adg-wpb' },
    { name: 'Advanced Diagnostic Group – Southern', type: 'Independent imaging center', location: '7701 Southern Blvd, Ste 210, West Palm Beach, FL 33411', features: '1.2T high-field open MRI', sourceId: 'adg-southern' },
    { name: 'Total MD – West Palm Beach', type: 'Independent imaging center', location: '4623 Forest Hill Blvd, Ste 110, West Palm Beach, FL 33415', features: 'MRI; scanner type not stated', selfPayPrice: '$496 with and without contrast (MDsave)', sourceId: 'mdsave-wpb-wwo' },
  ],

  hospitals: [
    { name: 'HCA Florida JFK North Hospital, West Palm Beach', note: 'At 2201 45th Street, JFK North lists MRI among its imaging services, used to view injuries and detect disease.', sourceId: 'hca-jfk-north-imaging' },
    { name: 'St. Mary’s Medical Center', note: 'In July 2023 it became the first hospital in Florida to adopt the Swoop portable MRI, a 64-millitesla unit for bedside brain imaging of ICU patients.', sourceId: 'sfhn-st-marys' },
  ],

  openMri:
    'West Palm Beach has upright, open and wide-bore MRI with published details. Advanced Diagnostic Group lists Upright Open MRI at 2450 Metrocentre Boulevard, which it calls an alternative for patients who are claustrophobic or cannot lie flat, and a 1.2T high-field open MRI at 7701 Southern Boulevard, Suite 210. [src:adg-wpb] [src:adg-southern] RAYUS Radiology on Palm Beach Lakes Boulevard runs a Siemens MAGNETOM Free.Max, a 0.55T wide-bore scanner whose 80 cm opening was the largest cylindrical MRI opening when RAYUS added it in 2022. [src:rayus-freemax-2022] The Open MRI Guys of Palm Beach, at 1441 Forest Hill Boulevard, takes its name from open MRI, though its MDsave listing does not describe the scanner. [src:mdsave-open-mri-guys]',
  fullBody:
    'Yes. Ezra, part of Function Health, lists a West Palm Beach site at 1572 Palm Beach Lakes Boulevard, where its imaging partner is RAYUS Radiology. [src:ezra-florida-south] [src:ezra-wpb] Ezra lists its Annual MRI, which covers the head, neck, abdomen and pelvis, at $999, or $899 with a Function membership, and its MRI with Spine at $1,699, or $1,499 for members. [src:ezra-pricing] The nearest Prenuvo clinic is in Boca Raton, at 201 Plaza Real, Suite 1202; Instalab lists a full-body MRI in Boca Raton from $2,299. [src:prenuvo-locations] [src:instalab-fl-full-body]',

  quotes: [
    {
      text: 'Radiologists want freedom of choice when selecting the best MRI approach for their patients.',
      speaker: 'Jonathan Wiener, MD',
      role: 'director of MRI for RAYUS Radiology in Southeast Florida, on the West Palm Beach wide-bore scanner, 2022',
      sourceId: 'rayus-freemax-2022',
    },
  ],
  faqs: [
    { q: 'How much does an MRI cost in West Palm Beach without insurance?', a: 'Bundled cash prices near West Palm Beach run $346 to $622 for an MRI without contrast, averaging $470, and $406 to $976 with and without contrast. Next Generation MRI lists $391 without contrast. [src:mdsave-wpb-wo] [src:mdsave-wpb-wwo] [src:mdsave-nextgen]' },
    { q: 'Where can I get an open or wide-bore MRI in West Palm Beach?', a: 'Advanced Diagnostic Group lists Upright Open MRI at 2450 Metrocentre Boulevard and a 1.2T open MRI at 7701 Southern Boulevard. RAYUS Radiology, 1572 Palm Beach Lakes Boulevard, runs a wide-bore MRI with an 80 cm opening, and The Open MRI Guys of Palm Beach is at 1441 Forest Hill Boulevard. [src:adg-wpb] [src:adg-southern] [src:rayus-freemax-2022] [src:mdsave-open-mri-guys]' },
    { q: 'How much is a breast MRI in West Palm Beach?', a: 'Instalab lists a breast MRI without and with contrast at RAYUS Radiology West Palm Beach at $699, including the physician order, scheduling and reviewed results. Instalab also charges a concierge fee of $49 to $99 per test unless you are an Instalab+ member. [src:instalab-rayus-wpb]' },
    { q: 'Is an MRI cheaper at an independent center in West Palm Beach?', a: 'Often. Freestanding centers near West Palm Beach average $470 on MDsave for an MRI without contrast, while New Choice Health’s median across 150 South Florida providers, hospitals included, is $1,024. [src:nch-wpb-mri] [src:mdsave-wpb-wo]' },
    { q: 'Can I get a full-body MRI in West Palm Beach?', a: 'Yes. Ezra lists a site at 1572 Palm Beach Lakes Boulevard, with RAYUS Radiology as its imaging partner, and prices its Annual MRI at $999, or $899 with a Function membership. The nearest Prenuvo clinic is in Boca Raton. [src:ezra-florida-south] [src:ezra-wpb] [src:ezra-pricing] [src:prenuvo-locations]' },
  ],
  sources: [
    { id: 'census-2025', title: 'Vintage 2025 Population Estimates: Florida cities and towns totals (sub-est2025_12.csv)', publisher: 'U.S. Census Bureau', url: 'https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_12.csv', date: '2026-05-14' },
    { id: 'mdsave-wpb-wo', title: 'MRI without Contrast near West Palm Beach, FL', publisher: 'MDsave', url: 'https://www.mdsave.com/procedures/mri-without-contrast/d781f5c9/florida/miami-fl/33415', date: '2026' },
    { id: 'mdsave-wpb-wwo', title: 'MRI with and without Contrast near West Palm Beach, FL', publisher: 'MDsave', url: 'https://www.mdsave.com/procedures/mri-with-and-without-contrast/d781f5cb/florida/miami-fl/33415', date: '2026' },
    { id: 'nch-wpb-mri', title: 'West Palm Beach, FL MRI Cost Comparison', publisher: 'New Choice Health', url: 'https://www.newchoicehealth.com/places/florida/west-palm-beach/mri', date: '2026' },
    { id: 'mdsave-nextgen', title: 'Next Generation MRI', publisher: 'MDsave', url: 'https://www.mdsave.com/p/next-generation-mri-imaging-and-radiology', date: '2026' },
    { id: 'mdsave-imaging-centers', title: 'The Imaging Centers', publisher: 'MDsave', url: 'https://www.mdsave.com/p/the-imaging-centers-imaging-and-radiology', date: '2026' },
    { id: 'mdsave-open-mri-guys', title: 'The Open MRI Guys Of Palm Beach', publisher: 'MDsave', url: 'https://www.mdsave.com/p/the-open-mri-guys-of-palm-beach-imaging-and-radiology', date: '2026' },
    { id: 'rayus-freemax-2022', title: 'RAYUS Radiology Adds New Cutting Edge, Wide-bore MRI Scanner to its Imaging Service Line', publisher: 'RAYUS Radiology', url: 'https://rayusradiology.com/location-news/florida-southeast/sefl2', date: '2022-04-12' },
    { id: 'instalab-rayus-wpb', title: 'RAYUS Radiology – West Palm Beach', publisher: 'Instalab', url: 'https://instalab.com/locations/fl/west-palm-beach/rayus-radiology-west-palm-beach', date: '2026' },
    { id: 'hca-jfk-north-imaging', title: 'Our diagnostic imaging services: HCA Florida JFK North Hospital', publisher: 'HCA Florida Healthcare', url: 'https://www.hcafloridahealthcare.com/locations/jfk-north-hospital/specialties/imaging-services', date: '2026' },
    { id: 'sfhn-st-marys', title: 'St. Mary’s Medical Center First Hospital in Florida to Adopt Portable MRI Technology', publisher: 'South Florida Hospital News', url: 'https://southfloridahospitalnews.com/st-marys-medical-center-first-hospital-in-florida-to-adopt-portable-mri-technology/', date: '2023-07-27' },
    { id: 'adg-wpb', title: 'West Palm Beach: Upright Open MRI, High-field MRI and X-ray imaging', publisher: 'Advanced Diagnostic Group (Akumin)', url: 'https://advanceddiagnosticgroup.com/locations/florida-south/west-palm-beach/', date: '2026' },
    { id: 'adg-southern', title: 'Southern: West Palm Beach Open MRI and X-ray imaging', publisher: 'Advanced Diagnostic Group (Akumin)', url: 'https://advanceddiagnosticgroup.com/locations/florida-south/southern/', date: '2026' },
    { id: 'ezra-florida-south', title: 'MRI Scans in Florida (South)', publisher: 'Ezra (Function Health)', url: 'https://ezra.com/locations/florida-south', date: '2026' },
    { id: 'ezra-wpb', title: 'West Palm Beach: Ezra Scan Locations', publisher: 'Ezra (Function Health)', url: 'https://ezra.com/center/west-palm-beach', date: '2026' },
    { id: 'ezra-pricing', title: 'Pricing: MRI Screening Service by Function', publisher: 'Ezra (Function Health)', url: 'https://ezra.com/pricing', date: '2026' },
    { id: 'prenuvo-locations', title: 'Prenuvo Locations', publisher: 'Prenuvo', url: 'https://prenuvo.com/locations', date: '2026' },
    { id: 'instalab-fl-full-body', title: 'Full-body MRI in Florida', publisher: 'Instalab', url: 'https://instalab.com/locations/fl/full-body-mri', date: '2026' },
  ],
};
