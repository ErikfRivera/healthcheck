/**
 * Renders the roundups' share images (og:image), 1200 x 630 JPEG.
 * Run from anywhere: node brand/tools/render-roundup-og.cjs
 * Needs Playwright with Chromium, and network access for Google Fonts.
 */
const { chromium } = require('playwright');
const R = require('path').resolve(__dirname, '../..') + '/';
const jobs = [
  ['og-best-diabetic-socks.html', 'public/reviews/best-diabetic-socks/og.jpg'],
  ['og-best-socks-for-neuropathy.html', 'public/reviews/best-socks-for-neuropathy/og.jpg'],
];
(async () => {
  const b = await chromium.launch();
  for (const [src, out] of jobs) {
    const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
    await p.goto('file://' + R + 'brand/tools/' + src, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: R + out, type: 'jpeg', quality: 88 });
  }
  await b.close();
})();
