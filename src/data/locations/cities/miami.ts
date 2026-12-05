import type { CityMri } from '../types';

export const miami: CityMri = {
  slug: 'miami',
  city: 'Miami',
  county: 'Miami-Dade County',
  nearby: [],
  updated: '2026-12-05',
  metaDescription:
    'MRI in Miami, FL: cash prices from $346, stand-up and 3T wide-bore MRI on SW 37th Avenue, Jackson and Baptist hospital prices, and full-body MRI from $999.',
  population: '489,812 residents (2025 Census estimate) [src:census-2025]',

  answer:
    'An MRI in Miami costs $346 to $621 without contrast at the imaging centers that sell bundled cash prices on MDsave in the Miami region. [src:mdsave-miami-wo] Miami Open MRI on SW 48th lists $346 without contrast, and Life Radiology on NW 82nd Avenue lists $481 with and without contrast. [src:mdsave-miami-open-mri] [src:mdsave-miami-wwo] Hospital prices in Miami run far higher: New Choice Health lists a brain MRI at Jackson Health System at $2,100 to $4,500 and at Baptist Hospital of Miami at $1,650 to $3,600. [src:nch-miami-brain] For an open scanner, Stand-Up MRI of Miami on SW 37th Avenue runs an upright MRI and a 3T wide-bore MRI. [src:standup-miami]',
  takeaways: [
    'Bundled cash prices on MDsave in the Miami region run $346 to $621 for an MRI without contrast and $406 to $796 for an MRI with and without contrast. [src:mdsave-miami-wo] [src:mdsave-miami-wwo]',
    'Miami Open MRI, 7404 SW 48th, lists $346 without contrast, $396 with contrast and $456 with and without contrast on MDsave. [src:mdsave-miami-open-mri]',
    'New Choice Health lists a brain MRI at Jackson Health System in Miami at $2,100 to $4,500 and at Baptist Hospital of Miami at $1,650 to $3,600, against a South Florida median of $1,091. [src:nch-miami-brain]',
    'Stand-Up MRI of Miami, 1661 SW 37th Avenue, says it is equipped with two scanners: a FONAR STAND-UP MRI, which scans patients upright, and a 3T high-field wide-bore MRI. [src:standup-miami]',
    'The University of Miami’s neuroradiology division reports “20 MR machines, including eleven 3T and nine 1.5T units” across its campus; the division is based at Jackson Memorial Hospital and University of Miami Hospital and Clinics. [src:um-neuroradiology]',
    'Ezra, part of Function Health, lists full-body MRI at 3801 Biscayne Boulevard in Miami and at 6262 Sunset Dr in South Miami, with its Annual MRI at $999, or $899 with a Function membership. [src:ezra-florida-south] [src:ezra-pricing]',
  ],

  priceRange: '$346 to $621 without contrast; $406 to $796 with and without contrast [src:mdsave-miami-wo] [src:mdsave-miami-wwo]',
  priceSummary:
    'MRI prices in Miami depend mostly on where the scan is done. Freestanding centers that sell bundled cash prices on MDsave charge $346 to $621 for an MRI without contrast and $406 to $796 with and without contrast; MDsave says those prices are “bundled to include all related fees for your procedure”. [src:mdsave-miami-wo] [src:mdsave-miami-wwo] Hospital prices in Miami sit well above that: New Choice Health lists a brain MRI at $2,100 to $4,500 at Jackson Health System and $1,650 to $3,600 at Baptist Hospital of Miami. [src:nch-miami-brain] New Choice Health’s $1,091 brain MRI median is drawn from 144 providers and appears unchanged on its Fort Lauderdale and Boca Raton pages, so read it as a South Florida figure, not a Miami-only one. [src:nch-miami-brain] MDsave’s ranges likewise cover the Miami region, not the city alone, and its Miami-region average for an MRI without contrast is $465 against an estimated national average of $900. [src:mdsave-miami-wo] Below MDsave’s floor, the scheduling service Radiology Assist advertises MRI in Miami from $252, radiologist’s report included, with a brain MRI without contrast from $273.64. [src:radiology-assist-miami]',
  prices: [
    { what: 'MRI without contrast, one body part, centers in the Miami region', value: '$346 to $621 range; $465 average; estimated national average $900', sourceId: 'mdsave-miami-wo' },
    { what: 'MRI with and without contrast, one body part, centers in the Miami region', value: '$406 to $796 range', sourceId: 'mdsave-miami-wwo' },
    { what: 'MRI at Miami Open MRI, 7404 SW 48th', value: '$346 without contrast; $396 with contrast; $456 with and without contrast', sourceId: 'mdsave-miami-open-mri' },
    { what: 'MRI with and without contrast at Life Radiology, 3470 NW 82nd Avenue', value: '$481', sourceId: 'mdsave-miami-wwo' },
    { what: 'MRI with and without contrast at South Miami Open MRI, 88 Northeast 168th Street', value: '$496', sourceId: 'mdsave-miami-wwo' },
    { what: 'MRI scheduled through Radiology Assist in Miami, radiologist’s report included', value: 'From $252; brain without contrast from $273.64; knee without contrast from $279.75', sourceId: 'radiology-assist-miami' },
    { what: 'Brain MRI, South Florida median across 144 providers, hospitals included', value: '$1,091', sourceId: 'nch-miami-brain' },
  ],

  providersSummary:
    'Outpatient MRI in Miami is spread across hospital-run imaging centers and independent ones. Stand-Up MRI of Miami on SW 37th Avenue publishes its equipment, an upright MRI and a 3T wide-bore MRI, and three independent centers, Miami Open MRI, Life Radiology and South Miami Open MRI, publish self-pay prices on MDsave. [src:standup-miami] [src:mdsave-miami-open-mri] [src:mdsave-miami-wwo] Baptist Health runs an imaging center on Bird Road in Westchester. [src:baptist-westchester] In neighboring Miami Beach, outside the city limits, Akumin’s center on Arthur Godfrey Road lists 1.5T high-field MRI. [src:akumin-miami-beach] Despite their names, the MDsave listings for Miami Open MRI and South Miami Open MRI do not describe their scanners.',
  providers: [
    { name: 'Stand-Up MRI of Miami', type: 'Independent imaging center', location: '1661 SW 37th Avenue, Suite 100, Miami, FL 33145', features: 'FONAR STAND-UP (upright) MRI; 3T high-field wide-bore MRI', sourceId: 'standup-miami' },
    { name: 'Baptist Health Diagnostic Imaging, Westchester', type: 'Hospital outpatient', location: '8840 Bird Rd., Ste. 300, Miami, FL 33165', features: 'MRI; scanner type not stated', sourceId: 'baptist-westchester' },
    { name: 'Miami Open MRI', type: 'Independent imaging center', location: '7404 SW 48th, Miami, FL 33155', features: 'MRI; scanner type not stated', selfPayPrice: '$346 without contrast; $396 with contrast; $456 with and without (MDsave)', sourceId: 'mdsave-miami-open-mri' },
    { name: 'Life Radiology', type: 'Independent imaging center', location: '3470 NW 82nd Avenue, Suite 119, Miami, FL 33122', features: 'MRI; scanner type not stated', selfPayPrice: '$481 with and without contrast (MDsave)', sourceId: 'mdsave-miami-wwo' },
    { name: 'South Miami Open MRI', type: 'Independent imaging center', location: '88 Northeast 168th Street, Ste A, Miami, FL 33162', features: 'MRI; scanner type not stated', selfPayPrice: '$496 with and without contrast (MDsave)', sourceId: 'mdsave-miami-wwo' },
    { name: 'Dadeland MRI and CT', type: 'Independent imaging center', location: 'Miami', features: 'MRI; scanner type not stated', sourceId: 'nch-miami-brain' },
    { name: 'Akumin Miami Beach', type: 'Independent imaging center', location: '400 Arthur Godfrey Rd, Ste 104, Miami Beach, FL 33140', features: '1.5T high-field MRI', sourceId: 'akumin-miami-beach' },
  ],

  hospitals: [
    { name: 'Jackson Memorial Hospital (Jackson Health System), Miami', note: 'At 1611 N.W. 12th Avenue, Jackson Memorial Hospital says it “uses state-of-the-art MRI scanners”; New Choice Health lists Jackson Health System’s brain MRI at $2,100 to $4,500. [src:nch-miami-brain]', sourceId: 'jackson-radiology' },
    { name: 'Baptist Hospital of Miami (Baptist Health South Florida)', note: 'Performs brain MRI, with a listed price range of $1,650 to $3,600.', sourceId: 'nch-miami-brain' },
    { name: 'University of Miami Health System (UHealth), Miller School of Medicine Radiology', note: 'Its neuroradiology division reports “20 MR machines, including eleven 3T and nine 1.5T units” available across its campus, and lists Jackson Memorial Hospital, University of Miami Hospitals and Clinics with Sylvester Comprehensive Cancer Center, Applebaum Diagnostic Imaging Center and Bascom Palmer Eye Institute as its hospital affiliations.', sourceId: 'um-neuroradiology' },
  ],

  openMri:
    'Yes: Stand-Up MRI of Miami, 1661 SW 37th Avenue, Suite 100, says it is equipped with two scanners, a FONAR STAND-UP MRI, which it says can scan patients in any position, and a 3T high-field wide-bore MRI. [src:standup-miami] Two Miami centers with “Open MRI” in their names, Miami Open MRI on SW 48th and South Miami Open MRI on Northeast 168th Street, publish cash prices on MDsave, but those listings do not describe the scanners, so ask each center which machine it uses. [src:mdsave-miami-open-mri] [src:mdsave-miami-wwo]',
  fullBody:
    'Yes. Ezra, part of Function Health, lists a Miami full-body MRI site at 3801 Biscayne Boulevard, Suite 100, where its imaging partner is Unique Imaging, and another at 6262 Sunset Dr, Suite 102, in South Miami, a separate city that adjoins Miami. [src:ezra-florida-south] [src:ezra-miami] Ezra lists its Annual MRI, which covers the head, neck, abdomen and pelvis, at $999, or $899 with a Function membership, and its MRI with Spine at $1,699, or $1,499 for members. [src:ezra-pricing] Prenuvo lists its Miami clinic at 550 Biltmore Way, Suite 118, in Coral Gables, among its current locations, open Monday to Saturday; Instalab lists that clinic’s Whole Body Scan at $2,299. [src:prenuvo-locations] [src:instalab-coral-gables] Instalab also lists a full-body MRI at 3T Radiology and Research, 310 W 41st St in Miami Beach, for $2,599, and charges a $49 to $99 concierge fee per test unless you are an Instalab+ member. [src:instalab-3t-miami-beach]',

  quotes: [],
  faqs: [
    { q: 'How much does an MRI cost in Miami without insurance?', a: 'Bundled cash prices in the Miami region run $346 to $621 for an MRI without contrast and $406 to $796 with and without contrast. Miami Open MRI lists $346 without contrast. [src:mdsave-miami-wo] [src:mdsave-miami-wwo] [src:mdsave-miami-open-mri]' },
    { q: 'Is a hospital MRI in Miami more expensive?', a: 'Usually, by a wide margin. New Choice Health lists a brain MRI at Jackson Health System at $2,100 to $4,500 and at Baptist Hospital of Miami at $1,650 to $3,600, while freestanding centers sell an MRI without contrast for $346 to $621. [src:nch-miami-brain] [src:mdsave-miami-wo]' },
    { q: 'Where can I get a 3T MRI in Miami?', a: 'Stand-Up MRI of Miami, 1661 SW 37th Avenue, lists a 3T high-field wide-bore MRI. The University of Miami’s neuroradiology division, based at Jackson Memorial Hospital and University of Miami Hospital and Clinics, reports eleven 3T MRI units across its campus. [src:standup-miami] [src:um-neuroradiology]' },
    { q: 'Is there an open MRI in Miami?', a: 'Yes. Stand-Up MRI of Miami, 1661 SW 37th Avenue, runs a FONAR STAND-UP MRI, which scans patients upright, and a 3T wide-bore MRI. Miami Open MRI’s MDsave listing gives prices from $346 but does not describe its scanner, so ask the center directly. [src:standup-miami] [src:mdsave-miami-open-mri]' },
    { q: 'Can I get a full-body MRI in Miami?', a: 'Yes. Ezra lists sites at 3801 Biscayne Boulevard in Miami and 6262 Sunset Dr in South Miami, from $999, or $899 with a Function membership. Prenuvo’s Miami clinic is in Coral Gables, where Instalab lists its Whole Body Scan at $2,299, and Instalab lists 3T Radiology and Research in Miami Beach at $2,599. [src:ezra-florida-south] [src:ezra-pricing] [src:prenuvo-locations] [src:instalab-coral-gables] [src:instalab-3t-miami-beach]' },
  ],
  sources: [
    { id: 'census-2025', title: 'Vintage 2025 Population Estimates: Florida cities and towns totals (sub-est2025_12.csv)', publisher: 'U.S. Census Bureau', url: 'https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_12.csv', date: '2026-05-14' },
    { id: 'mdsave-miami-wo', title: 'MRI without Contrast in the Miami Region', publisher: 'MDsave', url: 'https://www.mdsave.com/procedures/mri-without-contrast/d781f5c9/florida/miami-fl', date: '2026' },
    { id: 'mdsave-miami-wwo', title: 'MRI with and without Contrast in the Miami Region', publisher: 'MDsave', url: 'https://www.mdsave.com/procedures/mri-with-and-without-contrast/d781f5cb/florida/miami-fl', date: '2026' },
    { id: 'mdsave-miami-open-mri', title: 'Miami Open MRI in Miami, FL: Pre-pay and Save', publisher: 'MDsave', url: 'https://www.mdsave.com/p/miami-open-mri-imaging-and-radiology', date: '2026' },
    { id: 'nch-miami-brain', title: 'Miami, FL Brain MRI Cost Comparison', publisher: 'New Choice Health', url: 'https://www.newchoicehealth.com/places/florida/miami/mri/brain-mri', date: '2026' },
    { id: 'baptist-westchester', title: 'Diagnostic Imaging: Westchester', publisher: 'Baptist Health South Florida', url: 'https://baptisthealth.net/locations/diagnostic-imaging/westchester-diagnostic-imaging', date: '2026' },
    { id: 'jackson-radiology', title: 'Radiology Services in Miami', publisher: 'Jackson Health System', url: 'https://jacksonhealth.org/services/radiology/', date: '2026' },
    { id: 'um-neuroradiology', title: 'Neuroradiology: Department of Radiology', publisher: 'University of Miami Miller School of Medicine', url: 'https://med.miami.edu/departments/radiology/divisions/neuroradiology', date: '2026' },
    { id: 'akumin-miami-beach', title: 'Miami Beach: Diagnostic Imaging Services', publisher: 'Akumin', url: 'https://akumin.com/locations/florida-south/miami-beach/', date: '2026' },
    { id: 'ezra-florida-south', title: 'MRI Scans in Florida (South)', publisher: 'Ezra (Function Health)', url: 'https://ezra.com/locations/florida-south', date: '2026' },
    { id: 'ezra-pricing', title: 'Pricing: MRI Screening Service by Function', publisher: 'Ezra (Function Health)', url: 'https://ezra.com/pricing', date: '2026' },
    { id: 'instalab-3t-miami-beach', title: 'Full-Body MRI in Miami Beach, FL: 3T Radiology and Research', publisher: 'Instalab', url: 'https://instalab.com/locations/fl/miami-beach/3t-radiology-and-research', date: '2026' },
    { id: 'prenuvo-locations', title: 'Our locations', publisher: 'Prenuvo', url: 'https://prenuvo.com/locations', date: '2026' },
    { id: 'instalab-coral-gables', title: 'Full-Body MRI in Coral Gables, FL', publisher: 'Instalab', url: 'https://instalab.com/locations/fl/coral-gables/full-body-mri', date: '2026' },
    { id: 'ezra-miami', title: 'Miami: Ezra Scan Locations', publisher: 'Ezra (Function Health)', url: 'https://ezra.com/center/miami', date: '2026' },
    { id: 'standup-miami', title: 'Imaging Center Miami: Stand-Up MRI of Miami', publisher: 'Stand-Up MRI of Florida', url: 'https://florida.standupmri.net/miami', date: '2026' },
    { id: 'radiology-assist-miami', title: 'MRI in Miami, FL', publisher: 'Radiology Assist', url: 'https://radiologyassist.com/facility-locations-rates/locations-by-city/mri/miami-fl-mri/', date: '2026' },
  ],
};
