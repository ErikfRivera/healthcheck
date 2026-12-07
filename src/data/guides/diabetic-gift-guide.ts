/**
 * /reviews/diabetes/diabetic-gift-guide/v1/: "6 Best Gifts for People With Diabetes in 2026".
 *
 * An independent gift guide published by HealthCheck. All of the page's copy
 * is here; src/pages/reviews/diabetes/diabetic-gift-guide/v1.astro only lays it out.
 *
 * Before changing `updated`, recheck the third-party links, the claims made
 * for each product on its maker's page, and that the BOGO50 code still runs.
 */

export interface GiftPick {
  /** "Best for travel". */
  label: string;
  /** The maker, for Product structured data. */
  brand: string;
  /** Short name for the at-a-glance list. */
  shortName: string;
  name: string;
  image: string;
  alt: string;
  body: string[];
  cta: { label: string; href: string };
}

const img = (file: string) => `/diabetic-gift-guide/${file}`;
const circufiberShop = 'https://www.circufiber.com/discount/BOGO50?redirect=/collections/diabetic-socks';

export const diabeticGiftGuide = {
  /**
   * The page lives at /reviews/diabetes/diabetic-gift-guide/v1/. The old /diabetic-gift-guide/ and
   * /diabetic-gift-guide/v1/ URLs redirect here (vercel.json). Images stay under /diabetic-gift-guide/.
   */
  slug: 'reviews/diabetes/diabetic-gift-guide/v1',
  title: '6 Best Gifts for People With Diabetes in 2026',
  metaDescription:
    'Six useful gifts for someone with diabetes: diabetic socks, an insulin cooling wallet, a diabetes cookbook, a medical ID bracelet, a Fitbit and a supply backpack.',
  kicker: 'Gift guide',
  /** One sentence under the H1 that answers the title on its own. */
  dek: 'Our top pick is Circufiber Infrared Diabetic Socks. Five more gifts cover travel, home cooking, peace of mind, staying active and everyday carry.',
  updated: '2026-12-04',
  updatedLabel: 'Updated Dec 4, 2026',
  breadcrumbHome: 'Home',
  /** Link text in the site footer, so every page links here. */
  footerLink: 'Gifts for people with diabetes',
  /** Link text and table header for the Markdown twin (src/utils/guideMarkdown.ts). */
  htmlLinkLabel: 'Web version',
  tableColumns: ['#', 'Best for', 'Gift', 'Brand', 'Where to buy'],
  /** The share image (1200 × 630): the hero collage with the headline across it. */
  og: {
    image: img('og-best-gifts-for-people-with-diabetes.jpg'),
    alt: 'Best Gifts for People With Diabetes: diabetic socks, a diabetes cookbook, an insulin cooling wallet, a fitness tracker, a supply backpack and a medical ID bracelet on a red background',
  },
  hero: {
    image: img('hero-gifts-for-diabetics.jpg'),
    alt: 'The six gifts as outlined cut-outs on a festive red background: Circufiber crew socks in the center and low-cut socks below left, with The Complete Diabetes Cookbook, a FRIO cooling wallet, a Fitbit Charge 6, a Sugar Medical backpack and a Lauren’s Hope medical ID bracelet around them',
  },
  intro: [
    'If someone you love has diabetes, you’ve probably stood in a store aisle second-guessing everything. Chocolate feels thoughtless. A glucose meter feels like a reminder they never asked for. And anything labeled “sugar-free” can land like a comment on what they eat.',
    'The gifts that land best usually aren’t about diabetes at all. They take a little friction out of an ordinary day: supplies that travel without fuss, a cookbook that doesn’t read like a diet, socks that feel good after hours on their feet.',
  ],
  /** The three rules every pick had to meet, set out as their own section so "best" has its criteria beside it. */
  criteria: {
    heading: 'How we chose these gifts',
    lead: 'We kept this list short and held every pick to three rules.',
    rules: ['They’d use it every week.', 'It works for type 1 or type 2.', 'It doesn’t come with a lecture.'],
  },
  quicklookHeading: 'Our picks at a glance',

  /** The first pick, set apart on the page. */
  top: {
    label: 'Best overall',
    brand: 'Circufiber',
    badge: '★ Our top pick · Best overall',
    shortName: 'Circufiber Infrared Diabetic Socks',
    name: 'Circufiber Infrared Diabetic Socks',
    image: img('circufiber-crew-diabetic-socks.jpg'),
    alt: 'Circufiber crew diabetic socks in black with grey cushioned soles, shown with the six pairs in a 6-pack',
    /** Circufiber's own customer rating: shown on the page and in the Product markup. */
    rating: { value: 4.5, count: 1078, label: '4.5 out of 5 stars', text: '★ 4.5 · 1,078 reviews' },
    chips: ['Fabric clinically studied at Yale', 'APMA Seal of Acceptance', 'Made in the USA, knit in North Carolina'],
    body: [
      'Socks are usually the gift you apologize for. These are the exception. They’re made for people with diabetes, with a non-binding cuff, a cushioned sole and moisture-wicking yarn, and they’re knit in North Carolina.',
      'The Circulight® fabric was clinically studied at Yale School of Medicine in a randomized, double-blind, placebo-controlled trial. Wrong size or style? The 30-day money-back guarantee starts on delivery and includes a prepaid return label.',
    ],
    offer: {
      title: 'Buy one pack, get the 2nd pack 50% off',
      before: 'Use code ',
      code: 'BOGO50',
      after: ' at checkout · 50% off the lower-priced pack',
    },
    cta: { label: 'Get 2nd pack 50% off', href: circufiberShop },
    note: 'Use HSA/FSA funds through Truemed · Free standard shipping over $100',
  },

  picks: [
    {
      label: 'Best for travel',
      brand: 'FRIO',
      shortName: 'FRIO Insulin Cooling Wallet',
      name: 'FRIO Individual Insulin Cooling Wallet',
      image: img('frio-insulin-cooling-wallet.jpg'),
      alt: 'FRIO Individual Insulin Cooling Wallet in burgundy, shown open with an insulin pen inside',
      body: [
        'The travel gift for anyone who carries insulin. Soak the wallet in cold water for 5 to 15 minutes and FRIO rates it to stay cool for at least 45 hours. There’s no ice pack to refreeze and nothing to plug in. It holds one pen or two vials, slips into a carry-on, and re-soaks for the trip home.',
      ],
      cta: { label: 'Buy at Amazon', href: 'https://www.amazon.com/dp/B0002262BC' },
    },
    {
      label: 'Best for home cooks',
      brand: 'America’s Test Kitchen',
      shortName: 'The Complete Diabetes Cookbook',
      name: 'The Complete Diabetes Cookbook, by America’s Test Kitchen',
      image: img('atk-complete-diabetes-cookbook.jpg'),
      alt: 'Cover of The Complete Diabetes Cookbook by America’s Test Kitchen',
      body: [
        'A cookbook, not a diet book. It has more than 400 recipes from America’s Test Kitchen, from breakfasts and soups to vegetarian mains and a whole chapter of treats, all written with carbs, fat, sodium and calories in mind. A thoughtful gift for someone who already loves to cook and wants to keep eating the foods they love.',
      ],
      cta: { label: 'Buy at ATK Shop', href: 'https://shop.americastestkitchen.com/complete-diabetes-cookbook.html' },
    },
    {
      label: 'Best for peace of mind',
      brand: 'Lauren’s Hope',
      shortName: 'Lauren’s Hope Medical ID Bracelet',
      name: 'Lauren’s Hope Stainless Steel Figaro Medical ID Bracelet',
      image: img('laurens-hope-figaro-medical-id-bracelet.jpg'),
      alt: 'Lauren’s Hope stainless steel Figaro chain medical ID bracelet with a medical-symbol ID tag',
      body: [
        'A medical ID that looks like jewelry, not a hospital band. The Figaro chain is stainless steel, waterproof and hypoallergenic, comes in six finishes, and carries a custom-engraved tag that puts their key medical details where first responders can find them. Engraved pieces can’t be returned, so double-check the details before you order.',
      ],
      cta: { label: 'Buy at Lauren’s Hope', href: 'https://www.laurenshope.com/small-figaro-medical-alert-bracelet' },
    },
    {
      label: 'Best for staying active',
      brand: 'Fitbit',
      shortName: 'Fitbit Charge 6',
      name: 'Fitbit Charge 6',
      image: img('fitbit-charge-6.jpg'),
      alt: 'Fitbit Charge 6 fitness tracker in Porcelain with a silver aluminum case',
      body: [
        'A slim tracker for the person who wants to walk more in the new year. It counts steps, tracks heart rate, and gives a Sleep Score each morning. Built-in GPS shows pace and distance without a phone, and the battery lasts up to seven days. It works with iPhone and Android (a Google Account is required). It doesn’t measure blood sugar, and it isn’t meant to.',
      ],
      cta: { label: 'Buy at Google Store', href: 'https://store.google.com/us/product/fitbit_charge_6?hl=en-US' },
    },
    {
      label: 'Best for everyday carry',
      brand: 'Sugar Medical',
      shortName: 'Sugar Medical Diabetes Backpack',
      name: 'Sugar Medical Diabetes Nylon Backpack',
      image: img('sugar-medical-diabetes-backpack.jpg'),
      alt: 'Sugar Medical Diabetes Nylon Backpack in Stonehill grey, front view with straps',
      body: [
        'A good-looking everyday bag with a place for everything: loops and pockets for a meter, test strips and insulin pens, plus room for CGM supplies. It wears three ways, as a backpack, crossbody or shoulder bag, and has a removable insulated pouch for insulin. One tip: add a small ice pack to the gift, because one isn’t included.',
      ],
      cta: { label: 'Buy at Sugar Medical', href: 'https://sugarmedical.com/products/diabetes-nylon-backpack-stonehill' },
    },
  ] satisfies GiftPick[],

  faqHeading: 'Questions about gifts for people with diabetes',
  faq: [
    {
      q: 'What is a good small gift for someone with diabetes?',
      a: 'Something useful that doesn’t come with a lecture. Good small gifts include comfortable socks, an insulin cooling wallet for travel, or a cookbook from a trusted test kitchen if they love to cook. Skip candy “swaps” and anything that comments on what they eat. Aim for comfort and convenience instead.',
    },
    {
      q: 'Are diabetic socks a good gift?',
      a: 'Yes, if you choose a good pair. Socks made for people with diabetes usually have a non-binding cuff, extra cushioning and moisture-wicking yarn, which makes them an easy everyday upgrade. Buy a multi-pack from a brand with a return guarantee so size and style are easy to swap.',
    },
    {
      q: 'What do diabetics need the most?',
      a: 'Most people managing diabetes don’t need more advice. They need their routine to be easier: supplies that are organized and easy to carry, comfortable everyday basics, and support without comments about their plate. Their care team covers the medical side. A good gift covers the rest.',
    },
  ],

  bottomLine: {
    kicker: 'The bottom line',
    heading: 'If you give one gift, make it Circufiber',
    alt: 'Circufiber crew diabetic socks in black with grey cushioned soles',
    points: [
      { label: 'The science', text: 'Fabric clinically studied at Yale' },
      { label: 'Podiatry', text: 'APMA Seal of Acceptance' },
      { label: 'Comfort', text: 'Non-binding cuff, cushioned sole' },
      { label: 'Risk-free', text: '30-day money-back guarantee' },
    ],
    body: [
      'Every gift on this list is a good one. But if you only pick one, choose the thing they’ll reach for every morning. Circufiber socks look like a good everyday pair and are made for people with diabetes: a cuff that won’t dig in, cushioning where feet take the most wear, and yarn that keeps feet dry through a long day.',
      'The Circulight® fabric was tested at Yale School of Medicine in a randomized, double-blind, placebo-controlled trial, and the socks carry the APMA Seal of Acceptance. They’re knit in North Carolina, and if the size or style is off, the 30-day guarantee and prepaid return label make it easy to fix.',
    ],
    offer: {
      title: 'Buy one pack, get the 2nd pack 50% off',
      before: 'One for them, one for someone else on your list. Use code ',
      code: 'BOGO50',
      after: ' at checkout',
    },
    cta: { label: 'Shop Circufiber', href: circufiberShop },
  },

  disclaimer:
    'Not a substitute for medical care. Circufiber socks are a general wellness product and are not intended to diagnose, treat, cure or prevent any disease.',

  sticky: {
    brand: 'Circufiber',
    offer: ' · 2nd pack 50% off',
    sub: 'Use code BOGO50 at checkout',
    cta: { label: 'Shop now', href: circufiberShop },
  },
};
