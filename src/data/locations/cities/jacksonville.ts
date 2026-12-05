import type { CityMri } from '../types';

export const jacksonville: CityMri = {
  slug: 'jacksonville',
  city: 'Jacksonville',
  county: 'Duval County',
  nearby: [],
  updated: '2026-12-05',
  metaDescription:
    'MRI in Jacksonville, FL: published cash prices from $396, open MRI at Baptist and UF Health North, 3T and wide-bore centers, and whole-body MRI from $999.',
  population: '949,611 residents (2020 Census) [src:census-jax]',

  answer:
    'An MRI in Jacksonville costs $396 to $621 without contrast at the imaging centers that publish bundled cash prices on MDsave, with a regional average of $485, and $496 to $821 with and without contrast. [src:mdsave-jax-wo] [src:mdsave-jax-wwo] Akumin’s Northside, Riverside and Arlington centers and Global Diagnostic Imaging Centers on Beach Boulevard list $396 without contrast, and SimonMed on Kennerly Road, which runs a 3T wide-bore scanner, lists $478. [src:mdsave-jax-wo] [src:simonmed-jax] Baptist Health runs 3T MRI at Baptist Jacksonville and Baptist South, and a high-field open MRI on Prudential Drive. [src:baptist-mri-locations]',
  takeaways: [
    'Bundled cash prices for an MRI without contrast in the Jacksonville region run $396 to $621 on MDsave, averaging $485; with and without contrast they run $496 to $821, averaging $618. [src:mdsave-jax-wo] [src:mdsave-jax-wwo]',
    'New Choice Health puts the median MRI at $978 across the 35 providers it counts for Jacksonville. [src:nch-jax-mri]',
    'Jacksonville has two open MRI scanners listed by hospital systems: Baptist’s Hitachi Oasis XP at 1660 Prudential Drive and a Hitachi Oasis 1.2T Open at UF Health North. [src:baptist-premier-open] [src:ufhealth-equipment]',
    'Baptist Health lists 11 MRI locations in the Jacksonville region, with 3T scanners at Baptist Jacksonville, Baptist South and Baptist MD Anderson Cancer Center, and wide-bore scanners at six sites. [src:baptist-mri-locations]',
    'Akumin Riverside, 4171 Roosevelt Boulevard, lists MRI hours of 6:30 a.m. to 10 p.m. on weekdays and 8 a.m. to 8 p.m. on Saturday, and an MRI without contrast there is $396 on MDsave. [src:akumin-riverside] [src:mdsave-jax-wo]',
    'For a full-body MRI in Jacksonville, SimonMed on Kennerly Road lists whole-body MRI, with packages at $999 to $2,499, and Prenuvo lists a mobile clinic at The Avenues, 10300 Southside Boulevard. [src:simonmed-jax] [src:simonmed-wbmri] [src:prenuvo-locations]',
  ],

  priceRange: '$396 to $621 without contrast; $496 to $821 with and without contrast [src:mdsave-jax-wo] [src:mdsave-jax-wwo]',
  priceSummary:
    'MRI prices in Jacksonville depend mostly on where the scan is done. Freestanding centers that sell bundled cash prices on MDsave charge $396 to $621 for an MRI without contrast, and their bundles include the facility fee and the radiologist’s interpretation. [src:mdsave-jax-wo] [src:mdsave-adg-jax-wwo] Within the city, three Akumin centers and Global Diagnostic Imaging Centers list $396 without contrast, Insite Radiology $446, SimonMed $478, Advanced Diagnostic Group and Precision Imaging Centers $521, Baymeadows MRI $546, Jacksonville Diagnostic Imaging $571 and Monument 9A Imaging $621. [src:mdsave-jax-wo] New Choice Health’s Jacksonville median, across 35 providers, sits higher at $978. [src:nch-jax-mri] At the top of the market, Instalab lists a self-pay breast MRI at Mayo Clinic Florida at $6,195, a price that includes Instalab’s $99 fee. [src:instalab-mayo-florida] MDsave groups prices by region, so its Jacksonville list also includes centers as far away as Gainesville and Lake City. [src:mdsave-jax-wo]',
  prices: [
    { what: 'MRI without contrast, one body part, Jacksonville region', value: '$485 average; $396 to $621 range', sourceId: 'mdsave-jax-wo' },
    { what: 'MRI with contrast, one body part, Jacksonville region', value: '$558 average; $446 to $653 range', sourceId: 'mdsave-jax-w' },
    { what: 'MRI with and without contrast, one body part, Jacksonville region', value: '$618 average; $496 to $821 range', sourceId: 'mdsave-jax-wwo' },
    { what: 'MRI with and without contrast at Advanced Diagnostic Group, University Blvd W, including facility fee and radiologist’s read', value: '$646; estimated national average $1,334', sourceId: 'mdsave-adg-jax-wwo' },
    { what: 'MRI, median of the 35 providers New Choice Health counts for Jacksonville', value: '$978', sourceId: 'nch-jax-mri' },
    { what: 'Breast MRI without and with contrast at Mayo Clinic Florida, booked through Instalab', value: '$6,195, including Instalab’s $99 fee', sourceId: 'instalab-mayo-florida' },
  ],

  providersSummary:
    'Jacksonville’s MRI providers split between hospital-run sites, which publish their scanners but not prices, and independent centers that sell cash prices on MDsave. [src:baptist-mri-locations] [src:ufhealth-equipment] [src:mdsave-jax-wo] Among the independents, SimonMed lists a 3T wide-bore scanner and Akumin lists 1.5T MRI at its Northside, Riverside and Arlington centers; Advanced Diagnostic Group, Global Diagnostic Imaging Centers and the other centers priced on MDsave do not state their equipment there. [src:simonmed-jax] [src:akumin-northside] [src:akumin-riverside] [src:akumin-locations] [src:mdsave-adg-jax] Baptist Health says flexible evening and weekend hours are often available at its MRI sites. [src:baptist-mri-locations]',
  providers: [
    { name: 'MRI – Baptist Jacksonville', type: 'Hospital outpatient', location: '800 Prudential Dr, Jacksonville, FL 32207', features: '3T and 1.5T high-field MRI; wide-bore design; breast MRI', sourceId: 'baptist-mri-locations' },
    { name: 'MRI – Premier Open (Baptist)', type: 'Hospital outpatient', location: '1660 Prudential Dr, Ste 102, Jacksonville, FL 32207', features: 'High-field open MRI (Hitachi Oasis XP); accommodates patients up to 650 pounds; open from 6:30 a.m. Monday to Saturday', sourceId: 'baptist-premier-open' },
    { name: 'MRI – Baptist MD Anderson Cancer Center', type: 'Hospital outpatient', location: '1301 Palm Ave, Jacksonville, FL 32207', features: '3T high-field MRI; wide-bore design; accommodates patients up to 550 pounds', sourceId: 'baptist-mri-locations' },
    { name: 'MRI – Baptist South', type: 'Hospital outpatient', location: '14550 Old St Augustine Rd, Jacksonville, FL 32258', features: '3T and 1.5T MRI', sourceId: 'baptist-mri-locations' },
    { name: 'MRI – Baptist Blanding', type: 'Hospital outpatient', location: '5276 Blanding Blvd, Ste 9, Jacksonville, FL 32210', features: '1.5T wide-bore MRI (GE Optima MR450w); extended hours and Saturday appointments', sourceId: 'baptist-mri-locations' },
    { name: 'SimonMed Imaging – Jacksonville', type: 'Independent imaging center', location: '6138 Kennerly Rd, Ste 100, Jacksonville, FL 32216', features: '3T wide-bore MRI; breast MRI; whole-body MRI', selfPayPrice: '$478 without contrast (MDsave)', sourceId: 'simonmed-jax' },
    { name: 'Akumin Northside', type: 'Independent imaging center', location: '1215-4 Dunn Ave, Jacksonville, FL 32218', features: '1.5T high-field MRI; open 7 a.m. to 7 p.m. on weekdays', selfPayPrice: '$396 without contrast; $496 with contrast; $546 with and without contrast (MDsave)', sourceId: 'akumin-northside' },
    { name: 'Akumin Riverside', type: 'Independent imaging center', location: '4171 Roosevelt Blvd, Jacksonville, FL 32210', features: '1.5T high-field MRI; open 6:30 a.m. to 10 p.m. on weekdays; Saturday 8 a.m. to 8 p.m., MRI only', selfPayPrice: '$396 without contrast; $496 with contrast; $546 with and without contrast (MDsave)', sourceId: 'akumin-riverside' },
    { name: 'Akumin Arlington', type: 'Independent imaging center', location: '6500 Fort Caroline Rd, Ste B, Jacksonville, FL 32277', features: '1.5T high-field MRI', selfPayPrice: '$396 without contrast; $496 with contrast; $546 with and without contrast (MDsave)', sourceId: 'akumin-locations' },
    { name: 'Global Diagnostic Imaging Centers', type: 'Independent imaging center', location: '6349 Beach Blvd, Ste 2, Jacksonville, FL 32216', features: 'MRI; scanner type not stated', selfPayPrice: '$396 without contrast; $446 with contrast; $496 with and without contrast (MDsave)', sourceId: 'mdsave-jax-wwo' },
    { name: 'Insite Radiology, Southside', type: 'Independent imaging center', location: '10618 Deerwood Park Blvd, Ste 4, Jacksonville, FL 32256', features: 'MRI; scanner type not stated', selfPayPrice: '$446 without contrast; $496 with contrast (MDsave)', sourceId: 'mdsave-jax-w' },
    { name: 'Advanced Diagnostic Group – Jacksonville', type: 'Independent imaging center', location: '4933 University Blvd W, Ste 1, Jacksonville, FL 32216', features: 'MRI and MRA; breast MRI; scanner type not stated', selfPayPrice: '$521 without contrast; $596 with contrast; $646 with and without contrast (MDsave)', sourceId: 'mdsave-adg-jax' },
    { name: 'Precision Imaging Centers', type: 'Independent imaging center', location: '10696 Old St Augustine Rd, Jacksonville, FL 32257; also 7860 Gate Pkwy, Ste 123, Jacksonville, FL 32256', features: 'MRI; scanner type not stated', selfPayPrice: '$521 without contrast (MDsave)', sourceId: 'mdsave-jax-wo' },
    { name: 'Baymeadows MRI', type: 'Independent imaging center', location: '7999 Philips Hwy, Ste 311, Jacksonville, FL 32256', features: 'MRI; scanner type not stated', selfPayPrice: '$546 without contrast (MDsave)', sourceId: 'mdsave-jax-wo' },
  ],

  hospitals: [
    { name: 'Baptist Medical Center Jacksonville (Baptist Health)', note: 'Baptist Health lists 11 MRI locations in the Jacksonville region, including 3T scanners at Baptist Jacksonville, Baptist South and Baptist MD Anderson Cancer Center, and an open MRI at 1660 Prudential Drive.', sourceId: 'baptist-mri-locations' },
    { name: 'UF Health Jacksonville', note: 'UF Health’s equipment list shows a Siemens Trio 3T and a Siemens Avanto 1.5T on its downtown campus, a Siemens Espree 1.5T wide-bore scanner at its Emerson imaging center, and a Hitachi Oasis 1.2T Open and a 3T scanner at UF Health North.', sourceId: 'ufhealth-equipment' },
    { name: 'Ascension St. Vincent’s, Jacksonville', note: 'Ascension lists MRI at its medical imaging departments at 1 Shircliff Way in Riverside and 4201 Belfort Road on the Southside, and at Optimal Imaging centers in Riverside, Southside, Westside, Town Center and Mandarin; the listing gives no scanner details.', sourceId: 'ascension-jax-mri' },
    { name: 'Mayo Clinic Florida, Jacksonville', note: 'At 4500 San Pablo Road South; Instalab lists a self-pay breast MRI without and with contrast here at $6,195, including Instalab’s $99 fee.', sourceId: 'instalab-mayo-florida' },
    { name: 'HCA Florida Memorial Hospital, Jacksonville', note: 'Lists MRI among its imaging services, at 3625 University Blvd S.', sourceId: 'hca-memorial-imaging' },
  ],

  openMri:
    'For an open MRI in Jacksonville, Baptist Health’s Premier Open site at 1660 Prudential Drive, Suite 102, runs a Hitachi Oasis XP, a high-field open scanner that Baptist says accommodates patients up to 650 pounds and has three times more space than traditional MRIs. [src:baptist-premier-open] UF Health’s equipment list shows a second open scanner, a Hitachi Oasis 1.2T Open, at UF Health North. [src:ufhealth-equipment] For a closed scanner with a larger opening, Baptist lists a wide-bore design at Baptist Jacksonville, Baptist MD Anderson Cancer Center, Baptist South Medical Office Building 3, Baptist Blanding and the Wolfson Family Outpatient Center; UF Health lists a 1.5T wide-bore scanner at its Emerson imaging center; and SimonMed on Kennerly Road lists 3T wide-bore MRI, with an MRI without contrast at $478 on MDsave. [src:baptist-mri-locations] [src:ufhealth-equipment] [src:simonmed-jax] [src:mdsave-jax-wo]',
  fullBody:
    'Full-body MRI in Jacksonville is offered at SimonMed’s center at 6138 Kennerly Road, which lists whole-body MRI. [src:simonmed-jax] SimonMed’s whole-body MRI page lists a Core MRI at $999 (introductory offer $899), Core MRI Plus Head and Neck at $1,799 ($1,599) and Core MRI Plus Head, Neck and Spine at $2,499 ($2,199), read by a board-certified radiologist, and says no doctor’s order is needed to schedule one. [src:simonmed-wbmri] Prenuvo lists a mobile clinic at The Avenues, 10300 Southside Boulevard, with hours of 7:45 a.m. to 3:45 p.m. Monday to Friday. [src:prenuvo-locations] Prenuvo’s US pricing page lists its whole-body scan at $1,999, beside a struck-through $2,499; it is a national price rather than one set for Jacksonville. [src:prenuvo-pricing]',

  quotes: [],
  faqs: [
    { q: 'How much does an MRI cost in Jacksonville without insurance?', a: 'Bundled cash prices in the Jacksonville region run $396 to $621 for an MRI without contrast, averaging $485, and $496 to $821 with and without contrast. Akumin’s Northside, Riverside and Arlington centers list $396 without contrast. [src:mdsave-jax-wo] [src:mdsave-jax-wwo]' },
    { q: 'Where can I get an open MRI in Jacksonville?', a: 'Baptist Health’s Premier Open site, 1660 Prudential Drive, Suite 102, runs a Hitachi Oasis XP high-field open MRI, and UF Health lists a Hitachi Oasis 1.2T Open scanner at UF Health North. [src:baptist-premier-open] [src:ufhealth-equipment]' },
    { q: 'Where can I get a 3T MRI in Jacksonville?', a: 'Baptist Health lists 3T MRI at Baptist Jacksonville, 800 Prudential Drive, at Baptist South, 14550 Old St Augustine Road, and at Baptist MD Anderson Cancer Center. UF Health lists 3T scanners downtown and at UF Health North, and SimonMed lists 3T wide-bore MRI at 6138 Kennerly Road. [src:baptist-mri-locations] [src:ufhealth-equipment] [src:simonmed-jax]' },
    { q: 'Where can I get an MRI in Jacksonville in the evening or on a Saturday?', a: 'Akumin Riverside, 4171 Roosevelt Boulevard, lists hours of 6:30 a.m. to 10 p.m. Monday to Friday and 8 a.m. to 8 p.m. on Saturday for MRI. Baptist’s Premier Open site lists hours until 8 p.m. on Wednesday and Saturday and 7 p.m. on other weekdays. [src:akumin-riverside] [src:baptist-premier-open]' },
    { q: 'Is an MRI in Jacksonville cheaper at an independent center?', a: 'Usually. Independent centers on MDsave sell an MRI without contrast for $396 to $621, while New Choice Health’s median across 35 Jacksonville providers is $978. [src:mdsave-jax-wo] [src:nch-jax-mri]' },
    { q: 'Can I get a full-body MRI in Jacksonville?', a: 'Yes. SimonMed, 6138 Kennerly Road, lists whole-body MRI, with packages from $999 to $2,499, and Prenuvo lists a mobile clinic at The Avenues, 10300 Southside Boulevard, with its whole-body scan at $1,999. [src:simonmed-jax] [src:simonmed-wbmri] [src:prenuvo-locations] [src:prenuvo-pricing]' },
  ],
  sources: [
    { id: 'census-jax', title: 'QuickFacts: Jacksonville city, Florida (Census, April 1, 2020)', publisher: 'U.S. Census Bureau', url: 'https://www.census.gov/quickfacts/jacksonvillecityflorida', date: '2020' },
    { id: 'mdsave-jax-wo', title: 'MRI without Contrast in the Jacksonville Region', publisher: 'MDsave', url: 'https://www.mdsave.com/procedures/mri-without-contrast/d781f5c9/florida/jacksonville-fl', date: '2026' },
    { id: 'mdsave-jax-w', title: 'MRI with Contrast in the Jacksonville Region', publisher: 'MDsave', url: 'https://www.mdsave.com/procedures/mri-with-contrast/d781f5c8/florida/jacksonville-fl', date: '2026' },
    { id: 'mdsave-jax-wwo', title: 'MRI with and without Contrast in the Jacksonville Region', publisher: 'MDsave', url: 'https://www.mdsave.com/procedures/mri-with-and-without-contrast/d781f5cb/florida/jacksonville-fl', date: '2026' },
    { id: 'mdsave-adg-jax', title: 'Advanced Diagnostic Group – Jacksonville', publisher: 'MDsave', url: 'https://www.mdsave.com/p/advanced-diagnostic-group-jacksonville-imaging-and-radiology', date: '2026' },
    { id: 'mdsave-adg-jax-wwo', title: 'MRI with and without Contrast: Advanced Diagnostic Group – Jacksonville', publisher: 'MDsave', url: 'https://www.mdsave.com/p/advanced-diagnostic-group-jacksonville-imaging-and-radiology/mri-with-and-without-contrast/d583ffc564df', date: '2026' },
    { id: 'nch-jax-mri', title: 'Jacksonville, FL MRI Cost Comparison', publisher: 'New Choice Health', url: 'https://www.newchoicehealth.com/places/florida/jacksonville/mri', date: '2026' },
    { id: 'baptist-mri-locations', title: 'MRI Locations', publisher: 'Baptist Health', url: 'https://www.baptistjax.com/locations/mri', date: '2026' },
    { id: 'baptist-premier-open', title: 'MRI – Premier Open (at Baptist Medical Center Jacksonville)', publisher: 'Baptist Health', url: 'https://www.baptistjax.com/locations/mri/premier-open-mri', date: '2026' },
    { id: 'ufhealth-equipment', title: 'Imaging facilities and equipment', publisher: 'UF Health Jacksonville', url: 'https://ufhealthjax.org/specialties/radiology/imaging-facilities-equipment', date: '2026' },
    { id: 'ascension-jax-mri', title: 'MRI locations in Jacksonville, Florida', publisher: 'Ascension', url: 'https://healthcare.ascension.org/find-care/location/mri/jacksonville--florida', date: '2026' },
    { id: 'simonmed-jax', title: 'SimonMed: Jacksonville', publisher: 'SimonMed Imaging', url: 'https://simonmed.com/locations/fl/jacksonville/', date: '2026' },
    { id: 'simonmed-wbmri', title: 'Whole-body MRI: SimonMed Longevity', publisher: 'SimonMed Imaging', url: 'https://simonmed.com/whole-body-mri/', date: '2026' },
    { id: 'akumin-northside', title: 'Akumin Northside', publisher: 'Akumin', url: 'https://akumin.com/locations/florida-north/northside/', date: '2026' },
    { id: 'akumin-riverside', title: 'Riverside Imaging Center Jacksonville', publisher: 'Akumin', url: 'https://akumin.com/riverside', date: '2026' },
    { id: 'akumin-locations', title: 'Akumin locations: Florida North', publisher: 'Akumin', url: 'https://akumin.com/locations/florida-north/', date: '2026' },
    { id: 'prenuvo-locations', title: 'Prenuvo locations', publisher: 'Prenuvo', url: 'https://prenuvo.com/locations', date: '2026' },
    { id: 'prenuvo-pricing', title: 'Proactive health memberships and MRI scans', publisher: 'Prenuvo', url: 'https://prenuvo.com/pricing', date: '2026' },
    { id: 'instalab-mayo-florida', title: 'Mayo Clinic Florida', publisher: 'Instalab', url: 'https://instalab.com/locations/fl/jacksonville/mayo-clinic-florida', date: '2026' },
    { id: 'hca-memorial-imaging', title: 'Imaging services: HCA Florida Memorial Hospital', publisher: 'HCA Florida Healthcare', url: 'https://www.hcafloridahealthcare.com/locations/memorial-hospital/specialties/imaging-services', date: '2026' },
  ],
};
