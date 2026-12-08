# HealthCheck logo and social assets

The logo is the editorial system in miniature (BRAND.md): Source Serif 4 at
600, the face and weight of every heading on the site, in ink, with a round
crimson full stop. Crimson appears nowhere else on the site, so the dot is the
brand's one signature.

## Logo (`logo/`)

All SVGs are outlined paths, so they render the same without the font installed.

| File | Use |
| --- | --- |
| `healthcheck-logo.svg` | Primary. Ink wordmark, crimson full stop, on light grounds. Also served as `public/logo.svg`. |
| `healthcheck-logo-on-crimson.svg` | Reversed, on its own rounded crimson field. |
| `healthcheck-logo-black.svg` | One color, for print or single-ink use. |
| `healthcheck-logo-white.svg` | One color, on dark photos or ink grounds. |
| `healthcheck-stacked.svg` | Two-line lockup for square spaces. |
| `healthcheck-stacked-on-crimson.svg` | Avatar: social profiles. Built to survive a circle crop. |
| `logo-sheet.png` | Overview of the set. Not for use. |
| `healthcheck-mark.svg` | Favicon: a heavy serif "H." in white on a rounded crimson tile. Also served as `public/favicon.svg`. |

Rules:
- **Clear space** is one full stop's width on every side. The primary SVG
  already includes it.
- **Minimum size**: 120px (or 25mm) wide for the wordmark; it sits 32px tall in
  the site nav. Below that, use the favicon.
- Do not recolor the wordmark crimson, change the font or weight, add ".org",
  square off the dot, or set the dot anywhere but the full-stop position.

## Facebook (`social/`)

| File | Size | Notes |
| --- | --- | --- |
| `facebook-profile-1080.png` | 1080 × 1080 | The crimson stacked lockup. Facebook shows it as a circle; the lockup sits inside it. |
| `facebook-cover-1640x856.png` | 1640 × 856 | Earlier cover, in the old Archivo design; superseded. Facebook's recommended size. Desktop crops to the middle 1640 × 624 and mobile crops the sides; all text sits inside both. |
| `facebook-cover-independent-1640x856.png` | 1640 × 856 | **Current cover.** The wordmark, the headline "Independent research for every health purchase" and six conditions in their tints and line icons, on linen. Same safe areas as above. |
| `facebook-cover-reviews-1640x856.png` | 1640 × 856 | Earlier editorial cover with the former headline; superseded. |
| `facebook-page-preview.png` | — | How the two look together on a desktop page. Not for upload. |
| `facebook-page-preview-reviews.png` | — | The same, with the reviews cover. Not for upload. |

## LinkedIn (`social/`)

| File | Size | Notes |
| --- | --- | --- |
| `linkedin-cover-2256x382.png` | 2256 × 382 | **Upload this.** The company page cover at 2x LinkedIn's 1128 × 191, so it stays sharp on high-density screens. Headline "Independent research for every health purchase" and six condition tiles on linen. |
| `linkedin-cover-1128x191.png` | 1128 × 191 | The same at 1x, if an upload ever needs the exact size. |
| `linkedin-page-preview.png` | — | Approximate desktop page header, with the logo overlapping the cover. Not for upload. |

Logo: `facebook-profile-1080.png` (the crimson stacked lockup) works as the page logo; LinkedIn shows it square.

Tagline (120 characters max): "Independent guides to health products, scans and tests. Every claim sourced. No paid rankings, ever."

On desktop LinkedIn lays the page logo over the cover's bottom-left corner, and on phones it crops the sides, so the left 230px stay empty and the content sits between x 250 and 1080 (at 1x). Source: `tools/linkedin-cover.html`, laid out at 1128 × 191 CSS px and rendered at 2x with Playwright, like the Facebook cover.

## Regenerating

`tools/generate_logo.py` rebuilds every SVG, and `public/logo.svg` and
`public/favicon.svg`, from Source Serif 4 (Google Fonts, SIL Open Font
License). It needs two static instances of the variable font, 600 at the
display optical size for the wordmark and 800 at text size for the favicon;
the commands are in the script's header.

`node brand/tools/render-share-and-icons.cjs` renders the current cover (`tools/facebook-cover-independent.html`), the default share image `public/og.png` (`tools/og.html`, 1200 × 630) and the favicon PNG fallbacks in `public/` (`favicon-48.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, all drawn from `public/favicon.svg`). The two HTML files load Source Serif 4 and Inter from Google Fonts; their icon paths and tones are copied from `src/data/reviews/icons.ts`, and their headline from `hubPage.headline`. Update them together.

The gift guide has its own share image and is not affected.
