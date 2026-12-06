/**
 * Renders the Instagram profile photo from the logo mark.
 * Run from anywhere: node brand/tools/instagram-profile.cjs
 * Instagram shows it as a circle; the mark is scaled to sit inside that crop.
 */
const { chromium } = require('playwright');
const fs = require('fs');
const R = require('path').resolve(__dirname, '../..') + '/';
const mark = fs.readFileSync(R + 'brand/logo/healthcheck-mark.svg', 'utf8');
const inner = mark.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')
  .replace(/<rect[^>]*\/>/, '');
// Full-bleed crimson square; glyph scaled to 80% about the centre so the
// circular crop leaves even margin around it.
const svg = n => `<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}" viewBox="0 0 64 64" style="display:block">` +
  `<rect width="64" height="64" fill="#c8102e"/>` +
  `<g transform="translate(32 32) scale(0.8) translate(-32 -32.39)">${inner}</g></svg>`;
(async () => {
  const b = await chromium.launch();
  fs.mkdirSync(R + 'brand/social', { recursive: true });
  for (const n of [1080, 320]) {
    const p = await b.newPage({ viewport: { width: n, height: n } });
    await p.setContent(`<body style="margin:0">${svg(n)}`);
    await p.screenshot({ path: R + `brand/social/instagram-profile-${n}x${n}.png` });
  }
  await b.close();
})();
