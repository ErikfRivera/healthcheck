/**
 * /reviews/foot-neuropathy/best-socks-for-neuropathy/: "The Best Socks for
 * Peripheral Neuropathy in 2026".
 *
 * Copy from the approved mockup (handoff, Dec 7 2026). Before changing
 * `updated`, recheck every price, the stock of each pick and the claims taken
 * from each maker's page.
 */
import type { Roundup } from './types';

const img = (file: string) => `/reviews/best-socks-for-neuropathy/${file}`;
const circufiber = 'https://www.circufiber.com/collections/neuropathy-socks';
const circufiberImage = {
  src: img('circufiber-all-day-crew-mineral-white.jpg'),
  alt: 'Circufiber All-Day Diabetic Crew Socks in Mineral White',
  width: 1000,
  height: 1000,
};

export const bestSocksForNeuropathy: Roundup = {
  slug: 'best-socks-for-neuropathy',
  useCase: 'foot-neuropathy',
  cardTitle: 'Best socks for peripheral neuropathy',
  dek: 'Five socks for numb or painful feet compared on seams, cuffs, padding, warmth and fabric.',
  thumb: 'Socks',
  type: 'Footwear and apparel',
  format: 'Best of',
  seoTitle: 'Best Socks for Neuropathy in 2026: 5 Picks Compared',
  meta: 'Looking for the best socks for neuropathy? We compared five pairs on seams, cuffs, padding and warmth for numb, tingling or sensitive feet. See our pick.',
  eyebrow: 'Peripheral neuropathy · Foot care · Reviews',
  h1: 'The Best Socks for Peripheral Neuropathy in 2026',
  lede: 'We compared five socks for neuropathy. One stood out above the rest.',
  published: '2026-12-07',
  updated: '2026-12-07',
  updatedLabel: 'Updated December 2026',
  checkedLabel: 'Fact-checked by the HealthCheck editorial team · Dec 2026',
  disclosure:
    'HealthCheck.org and Circufiber, our top pick, share a parent company. We may also earn a commission when you buy through links on this page; those links are marked “Paid link.”',
  medicalNote:
    'This page is general information, not medical advice. Ask your doctor or podiatrist which socks suit you, especially if you have a foot sore, poor circulation or numbness.',
  hero: {
    src: img('hero.jpg'),
    alt: 'A pair of soft light grey cushioned socks on a cream rug beside a sofa and a sage-green knit throw, in warm afternoon light',
    width: 806,
    height: 538,
  },
  intro: [
    "Numb toes. Pins and needles. Feet that burn at night, or feel cold no matter what. If you live with peripheral neuropathy, you know your feet don't always tell you what's going on. That's exactly why your socks matter.",
    "A good pair can't fix nerve damage, but it can help with pain. That means no rubbing seam you won't notice, no cuff that digs in, and soft padding where you need it. We compared five popular socks for neuropathy on those details. Here's what we found.",
  ],
  jumpLabel: 'Our five picks: jump to a review',
  guide: {
    eyebrow: 'Buying guide',
    heading: 'What makes for a good neuropathy sock?',
    lead: 'Neuropathy can dull feeling or make even light touch hurt [src:mayo][src:ninds]. So the best sock is the one you barely notice. Look for these six things.',
    image: {
      src: img('buying-guide-illustration.jpg'),
      alt: 'Illustration of a soft cream crew sock with a cutaway showing its cushioned sole, with callouts on the relaxed cuff, smooth toe and padding',
      width: 762,
      height: 571,
    },
    caption: 'What to look for: a flat toe, a soft non-binding cuff and a cushioned sole.',
    points: [
      { icon: 'seam', title: '1. A smooth, flat toe', body: 'Seams can rub all day, and with numb feet you may not feel it [src:ada-feet].' },
      { icon: 'cuff', title: "2. A cuff that doesn't dig in", body: "Pick a top that fits well and isn't too tight [src:ada-feet]." },
      { icon: 'layers', title: '3. Soft padding underfoot', body: 'Some cushion on the sole helps if walking feels sore [src:ada-feet].' },
      { icon: 'drop', title: '4. Fabric that stays dry', body: 'Wool or wicking synthetics help, since damp skin can break down [src:ada-feet].' },
      { icon: 'thermo', title: '5. Warmth without heat', body: "Socks are a safer way to warm cold feet than a heating pad, which can burn skin you can't feel [src:ucsd]." },
      { icon: 'sun', title: '6. A light color', body: 'White or light socks make bleeding or drainage easy to spot [src:ada-feet].' },
    ],
  },
  picksIntro: {
    eyebrow: 'Our picks',
    heading: 'What to look for in socks for neuropathy',
    lead: "Start with a smooth toe, a gentle cuff and soft padding. Then pick the fit, warmth and price that suit your feet. Here's how five popular pairs stack up, starting with our favorite.",
  },
  picks: [
    {
      rank: 1,
      badge: '★ Our top pick · Best overall',
      shortName: 'Circufiber',
      name: 'Circufiber All-Day Diabetic Socks',
      brand: 'Circufiber',
      image: circufiberImage,
      score: '9.6',
      grade: 'A+',
      gradeSpoken: 'A plus',
      summary: "Our favorite sock for neuropathy. It's soft, roomy and padded, and it's knit with a yarn that has clinical research behind it.",
      pros: [
        'Circulight® IR yarn shown in a Yale School of Medicine trial to increase circulation in the feet and lower legs [src:circufiber]',
        'Non-binding cuff stretches to fit swollen feet',
        'Wide sizes available',
        'Knit in North Carolina, USA',
        '30-day money-back guarantee',
      ],
      cons: ['Only available online'],
      cta: { label: 'Shop Circufiber', href: circufiber, paid: true },
      note: 'Circufiber socks are not intended to diagnose, treat, cure, or prevent any disease.',
    },
    {
      rank: 2,
      badge: '#2',
      shortName: 'Orthofeet',
      name: 'Orthofeet Padded Sole Diabetic Socks',
      brand: 'Orthofeet',
      image: { src: img('orthofeet-padded-sole.jpg'), alt: 'Orthofeet Unisex Padded Sole Diabetic Socks in white', width: 737, height: 737 },
      score: '8.5',
      grade: 'B',
      gradeSpoken: 'B',
      summary: 'A soft, loose-knit sock from a comfort-shoe brand. The inside is seam-free and the white footbed makes skin changes easier to check.',
      pros: ['Seam-free interior', 'Loose, non-constricting knit', 'Brushed soft fibers', '60-day wear test', 'Free returns'],
      cons: ['Thick fit needs roomy shoes', '"Pain relief" marketing claims with no published evidence', 'Pairs per pack unclear on the product page'],
      cta: { label: 'Check price at Orthofeet', href: 'https://www.orthofeet.com/products/padded-sole-diabetic-socks', paid: false },
    },
    {
      rank: 3,
      badge: '#3',
      shortName: 'Thorlo',
      name: 'Thorlo Moderate Cushion Crew Diabetic Socks',
      brand: 'Thorlo',
      image: { src: img('thorlo-moderate-cushion-crew.jpg'), alt: "Thorlo Men's Moderate Cushion Crew Diabetic Socks in white", width: 1000, height: 1000 },
      score: '8.2',
      grade: 'B',
      gradeSpoken: 'B',
      summary: "Thorlo's padding is the star here. Dense cushioning runs under the foot, and the top is non-restrictive. Made in the USA.",
      pros: ['Dense cushioning underfoot', 'Non-restrictive top', 'Made in the USA'],
      cons: ['Has a toe seam (cushioned, but still a seam)', 'Snug, form-fitting shape', 'No wool for warmth'],
      cta: { label: 'Check price at Thorlo', href: 'https://thorlo.com/products/hpxm00-mens-diabetic-moderate-cushion-crew-socks', paid: false },
    },
    {
      rank: 4,
      badge: '#4',
      shortName: "Dr. Segal's",
      name: "Dr. Segal's Premium Diabetic Socks",
      brand: "Dr. Segal's",
      image: { src: img('dr-segals-premium-diabetic.jpg'), alt: "Dr. Segal's Premium Diabetic Socks in white", width: 984, height: 984 },
      score: '7.8',
      grade: 'C+',
      gradeSpoken: 'C plus',
      summary: "A soft, simple crew with a flat seamless toe and a terry-cushioned footbed. The top is non-binding and won't leave marks.",
      pros: ['Flat seamless toe', 'Terry cushioned footbed', 'Non-binding top'],
      cons: ['Mostly cotton, which holds moisture', 'Only two sizes', 'Some reviewers found the fabric scratchy'],
      cta: { label: 'Check price at Sugar Medical', href: 'https://sugarmedical.com/products/dr-segals-premium-diabetic-socks-white', paid: false },
    },
    {
      rank: 5,
      badge: '#5',
      shortName: 'Wearever',
      name: "Wearever Women's Neuropathy Gel-Lined Padded Socks",
      brand: 'Wearever',
      image: { src: img('wearever-gel-lined-padded.jpg'), alt: "Wearever Women's Neuropathy Gel-Lined Padded Socks in white, shown on feet", width: 760, height: 760 },
      score: '7.6',
      grade: 'C',
      gradeSpoken: 'C',
      summary: 'A cozy mid-calf sock with a 1/8-inch gel layer across the whole footbed. A soft, warm option for lounging at home.',
      pros: ['Gel layer cushions the entire footbed', 'Lined for warmth', 'White color'],
      cons: ["Women's one size only (shoe sizes 5–10)", 'Fiber content not listed', 'Hand wash recommended', 'Neuropathy claims not backed by published research'],
      cta: { label: 'Check price at Walmart', href: 'https://www.walmart.com/ip/148504041', paid: false },
    },
  ],
  bottomLine: {
    badge: '★ Our top pick for 2026',
    heading: 'The bottom line: Circufiber is our top pick',
    scoreNote: 'Highest score on our list',
    body: "Every sock on this list is gentler than a random drugstore pair. Circufiber is the only one that pairs a soft, non-binding design with a yarn that's been studied in a clinical trial.",
    points: [
      'Circulight® IR yarn studied in a Yale School of Medicine trial [src:circufiber]',
      'Non-binding cuff for swollen feet',
      'Knit in North Carolina, USA',
      '30-day money-back guarantee',
    ],
    shippingNote: 'Free standard shipping on orders over $100',
  },
  faqHeading: 'Socks for neuropathy: your questions, answered',
  faqs: [
    {
      q: 'Can socks help with neuropathy?',
      a: "Socks can't treat or reverse neuropathy. What they can do is make daily life gentler on your feet. A smooth toe, a loose cuff and soft padding cut down on rubbing and pressure you might not feel. Numb areas can get hurt without you knowing [src:mayo], so daily foot checks still come first [src:ada-feet][src:ucsd].",
    },
    {
      q: 'Should I wear compression socks if I have neuropathy?',
      a: "Not without asking your doctor. Compression socks squeeze on purpose, usually tightest at the ankle. Socks for neuropathy do the opposite, with a cuff that doesn't bind. Compression isn't safe for everyone, especially people with poor circulation in their legs. Your doctor can tell you which kind suits you.",
    },
    {
      q: "What's the best sock material for neuropathy?",
      a: 'Look for wool or a wicking synthetic. Both pull sweat away from your skin, and the ADA notes that extra moisture can lead to skin breakdown [src:ada-feet]. Soft, brushed or bamboo-type yarns can feel kinder on sensitive skin. Mostly-cotton socks feel soft at first but stay damp longer.',
    },
    {
      q: 'How can I protect numb feet day to day?',
      a: 'Check your feet every day, including heels and between your toes. A mirror helps [src:ada-feet][src:ucsd]. Wear socks and shoes, even indoors [src:ada-feet][src:ucsd]. Feel inside your shoes before you put them on [src:ucsd], and test bath water with your elbow, since numb feet may not sense heat [src:ucsd].',
    },
    {
      q: 'Can I sleep in socks if my feet feel cold?',
      a: "For most people, yes. Pick a clean, loose, non-binding pair so nothing presses into your skin overnight. It's a safer choice than a heating pad, which can burn skin you can't feel [src:ucsd]. If your feet are often cold, pale or discolored, mention it to your doctor.",
    },
    {
      q: "What's the difference between diabetic socks and neuropathy socks?",
      a: 'There\'s a lot of overlap. Diabetes is the leading cause of peripheral neuropathy in the U.S. [src:ninds], so many "diabetic" socks are built with numb feet in mind. But neuropathy has other causes too, including some chemotherapy drugs and vitamin B12 deficiency [src:ninds][src:cleveland]. Whatever the cause, look for the same basics: a flat toe, a gentle cuff and padding. If you have diabetes, see our guide: [Best socks for diabetics](/reviews/diabetes/best-diabetic-socks/).',
    },
  ],
  sources: [
    {
      id: 'ada-feet',
      publisher: 'American Diabetes Association',
      title: '8 Tips to Protect Your Feet',
      url: 'https://diabetes.org/health-wellness/8-tips-protect-your-feet',
      date: '2026-12-07',
    },
    {
      id: 'mayo',
      publisher: 'Mayo Clinic',
      title: 'Peripheral neuropathy — Symptoms and causes',
      url: 'https://www.mayoclinic.org/diseases-conditions/peripheral-neuropathy/symptoms-causes/syc-20352061',
      date: '2026-12-07',
    },
    {
      id: 'ninds',
      publisher: 'National Institute of Neurological Disorders and Stroke (NINDS/NIH)',
      title: 'Peripheral Neuropathy',
      url: 'https://www.ninds.nih.gov/health-information/disorders/peripheral-neuropathy',
      date: '2026-12-07',
    },
    {
      id: 'cleveland',
      publisher: 'Cleveland Clinic',
      title: 'Peripheral Neuropathy',
      url: 'https://my.clevelandclinic.org/health/diseases/14737-peripheral-neuropathy',
      date: '2026-12-07',
    },
    {
      id: 'ucsd',
      publisher: 'UC San Diego Health, Health Library',
      title: 'Treating Peripheral Neuropathy: Foot Care',
      url: 'https://myhealth.ucsd.edu/3,83715',
      date: '2026-12-07',
    },
    {
      id: 'circufiber',
      publisher: 'Circufiber',
      title: 'Neuropathy socks collection',
      detail: '(Circulight® IR, Yale trial, FDA general wellness, pricing, guarantee)',
      url: circufiber,
      date: '2026-12-07',
    },
  ],
  productData:
    "Product data: Orthofeet (orthofeet.com/products/padded-sole-diabetic-socks), Thorlo (thorlo.com/products/hpxm00-mens-diabetic-moderate-cushion-crew-socks), Dr. Segal's via Sugar Medical (sugarmedical.com/products/dr-segals-premium-diabetic-socks-white) and the Walmart listing for Wearever (walmart.com/ip/148504041). All checked Dec 7, 2026.",
};
