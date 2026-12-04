# HealthCheck logo and social assets

The logo is the brand system in miniature (BRAND.md): Archivo 800 in ink, and
the crimson square as its full stop. The square is the one mark the system
allows, so the logo introduces no new shape or color.

## Logo (`logo/`)

All SVGs are outlined paths, so they render the same without the font installed.

| File | Use |
| --- | --- |
| `healthcheck-logo.svg` | Primary. Ink wordmark, crimson mark, on light grounds. |
| `healthcheck-logo-on-crimson.svg` | Reversed, on its own crimson field. |
| `healthcheck-logo-black.svg` | One color, for print or single-ink use. |
| `healthcheck-logo-white.svg` | One color, on dark photos or ink grounds. |
| `healthcheck-stacked.svg` | Two-line lockup for square spaces. |
| `healthcheck-stacked-on-crimson.svg` | Avatar: social profiles, app icons. Built to survive a circle crop. |
| `healthcheck-mark.svg` | The square alone, for favicons and very small sizes. |

Rules:
- **Clear space** is one mark (the square's width) on every side. The primary
  SVG already includes it.
- **Minimum size**: 96px (or 20mm) wide for the wordmark. Below that, use the mark.
- Do not recolor the wordmark crimson, change the font, add ".org", round the
  square, or set the mark anywhere but the full-stop position.

## Facebook (`social/`)

| File | Size | Notes |
| --- | --- | --- |
| `facebook-profile-1080.png` | 1080 × 1080 | Facebook shows it as a circle; the lockup sits inside it. |
| `facebook-cover-1640x856.png` | 1640 × 856 | Facebook's recommended size. Desktop crops to the middle 1640 × 624 and mobile crops the sides; all text sits inside both. |
| `facebook-cover-reviews-1640x856.png` | 1640 × 856 | Reviews-hub cover: headline plus review thumbnails by condition. Same safe areas as above. |
| `facebook-page-preview.png` | — | How the two look together on a desktop page. Not for upload. |
| `facebook-page-preview-reviews.png` | — | The same, with the reviews cover. Not for upload. |

## Regenerating

`tools/generate_logo.py` rebuilds the SVGs from Archivo 800 (Google Fonts, SIL
Open Font License): `pip install fonttools uharfbuzz`, then
`python3 brand/tools/generate_logo.py Archivo-800.ttf brand/logo`.

The reviews cover is `tools/facebook-cover-reviews.html`, rendered at 1640 × 856. Put Archivo 400 and 800 TTFs (Google Fonts) in `tools/font/` first; they are not committed.
