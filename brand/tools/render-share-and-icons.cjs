/**
 * Renders the share image, the favicon PNG fallbacks and the Facebook cover.
 * Run from anywhere: node brand/tools/render-share-and-icons.cjs
 * Needs Playwright with Chromium, and network access for Google Fonts.
 */
const { chromium } = require('playwright');
const fs = require('fs');
const R = require('path').resolve(__dirname, '../..') + '/';
(async () => {
  const b = await chromium.launch();
  let p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto('file://'+R+'brand/tools/og.html', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: R+'public/og.png' });
  p = await b.newPage({ viewport: { width: 1640, height: 856 } });
  await p.goto('file://'+R+'brand/tools/facebook-cover-independent.html', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: R+'brand/social/facebook-cover-independent-1640x856.png' });
  const round = fs.readFileSync(R+'public/favicon.svg','utf8');
  const square = round.replace('rx="14"','rx="0"');
  for (const [n, f, svg] of [[180,'apple-touch-icon.png',square],[192,'icon-192.png',square],[512,'icon-512.png',square],[48,'favicon-48.png',round]]) {
    p = await b.newPage({ viewport: { width: n, height: n } });
    await p.setContent(`<body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${n}" height="${n}" style="display:block" `)}`);
    await p.screenshot({ path: R+'public/'+f, omitBackground: true });
  }
  await b.close();
})();
