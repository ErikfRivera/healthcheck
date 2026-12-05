# HealthCheck.org — Brand & Design Guide

The system is **editorial**: white paper, a serif for headlines, Inter for
text, soft colour fields with rounded corners instead of ruled boxes, and a
clinic green for links and labels. The brand crimson survives as the logo's
full stop. It should feel like a good health magazine: calm, plain and
trustworthy, never like a wellness app or a sales page.

(This replaced the earlier modernist system of grey paper, Archivo 800,
square corners and 2px rules in December 2026.)

Every value below exists as a token in `src/styles/tokens.css`. **That file is
the source of truth; this document explains the rules for using it.** If you
find yourself typing a raw hex value or a one-off pixel size into a component,
that is the signal you have left the system.

---

## 1. Voice

The product sells calm, not fear. Proactive imaging is easy to market with
dread; we don't.

**Write like this**

- Short declaratives. "Find it early. Or rule it out."
- Name the reassurance directly: "Knowing is calmer than wondering."
- Concrete over abstract: "read by a board-certified radiologist within 72
  hours", not "clinician-backed insights".
- Say the price, the wait, and the catch in plain words.

**Avoid**

- Scare framing ("Don't wait until it's too late"), countdowns, urgency badges.
- Hedged medical over-claiming. We are an independent publisher, not a
  provider — the footer disclaimer is load-bearing and must stay on every
  page.
- Claims of testing, review or independence that the site cannot show. The
  trust pages (`src/data/trust.ts`) state rules and computed facts only.
- Wellness-adjacent vagueness: "optimize", "unlock", "journey", "biohacking".
- Exclamation marks.

**Audience.** Health-conscious 30–50s and longevity-minded readers who are
paying out of pocket and comparing prices. They respond to transparency, not
to enthusiasm.

---

## 2. Color

### Roles

| Token | Value | Use |
| --- | --- | --- |
| `--color-bg` | `#ffffff` | The page ground. |
| `--color-surface` | `#f7f5f2` | Linen. Full-width bands (conditions, how we review) and panels (key takeaways). |
| `--color-text` | `#1b1b1b` | Headings and body type. Also the primary button fill. |
| `--color-divider` | `#e4e1dc` | Hairlines between sections and table rows. |
| `--color-line` | `#cfcac4` | Edges that must be seen: form fields, table heads. |
| `--color-support` | `#0f6b5c` | Clinic green. Links, kickers, the "Medically reviewed" check, counts. |
| `--color-support-100` / `-200` | `#e3f1f0` / `#d6e6e1` | Green fields: guide panels, the current item in the sub-nav. |
| `--color-accent` | `#c8102e` | The brand crimson. The logo's full stop and the `.mark` dot only. |

**Crimson is no longer a working colour.** It does not fill buttons, colour
links or label sections. Keeping it to the logo is what lets the green read as
"medical, checked" rather than "alert".

### Condition tones

Each condition owns a pale tint and an ink (`src/data/reviews/icons.ts`):
the tint fills its review thumbnails and icon circles, the ink draws the line
icon. Eight tones, one per condition; a new condition gets a new tone that
passes the same contrast check. Tones identify, they never rank or warn.

### Ink at reduced weight

| Token | Value | On white | Use |
| --- | --- | --- | --- |
| `--ink-78` | `#3f3c39` | 10.96:1 | Supporting body copy. |
| `--ink-70` | `#4a4744` | 9.23:1 | Decks, card body, captions. |
| `--ink-64` | `#6b6763` | 5.61:1 | The quietest step: card labels, "in progress" lines (5.15:1 on linen). |

Do not add a quieter step.

### Accessibility

Measured:

| Pair | Ratio |
| --- | --- |
| `--color-text` on white | 17.22:1 |
| `--color-support` on white / linen / green-100 | 6.41 / 5.89 / 5.52:1 |
| crimson on white | 5.88:1 |
| each condition ink on its own tint | 6.22:1 or better |

Never encode meaning in colour alone: the review status pairs its colour with
a check or clock icon and words.

---

## 3. Typography

**Two families.** Source Serif 4 (600) for headlines, review titles and the
names in lists; Inter (400, 500, 600) for everything else: body, labels,
navigation, buttons, form controls.

```
--font-heading: 'Source Serif 4', Georgia, 'Times New Roman', serif;
--font-heading-weight: 600;
--font-body:    'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
```

### The scale as built

| Role | Font | Size | Line height |
| --- | --- | --- | --- |
| Homepage headline | Serif 600 | `clamp(38px, 5vw, 62px)` | 1.05, −0.02em |
| Article / condition H1 | Serif 600 | `clamp(34px, 4.4vw, 54px)` | 1.06, −0.02em |
| Section head | Serif 600 | `clamp(26px, 3vw, 34px)` | 1.15 |
| Lead card title | Serif 600 | 34px | 1.12 |
| Card title | Serif 600 | 21px | 1.22 |
| Answer / deck | Inter 400 | 19px | 1.6 |
| Body | Inter 400 | 16–17px | 1.6 |
| Card body | Inter 400 | 15px | 24px |
| Kicker | Inter 600, green | 14px | 18px |
| Label, status | Inter 400–500 | 13px | 18–20px |

**Sentence case everywhere.** No uppercase, tracked labels: they were the old
system's voice. Questions in headings keep their question mark.

### Measure

Body copy stays under about 70 characters: 72ch for articles, 34em for decks.

### Numerals

Counts, dates and prices get `.tnum` (tabular figures).

---

## 4. Space and structure

The spacing tokens (`--space-1` … `--space-8`, a 4px base) govern component
spacing. Sections are about 56–72px apart. Page frame: `--page-max: 1200px`,
`--page-gutter: clamp(20px, 5vw, 72px)`, applied by `.page`.

### Fields, not boxes

Group with space and soft colour fields, never with outlined boxes:

- **Bands** of linen run full width to set off a section (conditions, how we
  review).
- **Panels** are linen or green-100 with `--radius-lg` (20px): key takeaways,
  guides.
- **Thumbnails** are a condition tint with `--radius-md` (14px).
- **Hairlines** (`--rule: 1px`, `--color-divider`) separate sections and table
  rows. That is the only line.

There are no drop shadows. A hover darkens a field slightly or draws a 1px ring
in the item's ink.

### Radius

`--radius-sm` 8px (small controls), `--radius-md` 14px (thumbnails),
`--radius-lg` 20px (panels), `--radius-pill` for buttons, the search field,
condition links and sub-nav items.

### Icons

Line icons, 24×24, stroke only, round caps, drawn in a condition's ink
(`src/data/reviews/icons.ts`). They stand in for photography and illustrate the
kind of product; they never imply a specific brand or a result. No filled or
coloured icon sets, no emoji.

### The mark

The 10px crimson dot (`.mark`) is the logo's full stop. Keep it rare.

---

## 5. Components

### Buttons

`.btn` is Inter 600 at 15px, pill-shaped, `11px 20px` padding.

- **`.btn-primary`**: ink fill, white text; hover turns clinic green. One per
  view.
- **`.btn-secondary`**: `--color-line` edge.
- **`.btn-ghost`**: green text, green-100 on hover.

### Review cards

Tint thumbnail with a line icon, then `Format · Product type` in `--ink-64`,
a serif title, a two-line dek, and the review status: a green check and
"Medically reviewed · date", or "Medical review in progress" in `--ink-64`.
Cards never name the reviewer; the review page does.

### Form controls

Fields are 44px inside a pill with a 1px `--color-line` edge that turns green
on focus, and the button sits inside the same pill.

### Photography

None yet; line icons on condition tints stand in. When photos arrive: real
products on plain light grounds, natural colour, no stock-smiling patients or
stethoscope close-ups.

---

## 6. Prices, statistics, and claims

**Every number currently on the site is a placeholder.** They are marked
`PLACEHOLDER` in `src/data/site.ts`: the twelve scan prices, the twelve
national averages, all four statistics, and the testimonial.

Rules for when the real numbers arrive:

- Prices are shown as "From $X · duration". The "From" is not decorative — it
  must be a genuine floor across the network.
- The struck-through national average must be sourced and datable. A
  struck-through price you cannot defend is the fastest way to lose the trust
  the whole page is built on.
- "50% average savings" needs a stated basis (against what, measured how).
- The testimonial must be a real, consented member story before launch. Do not
  ship the placeholder.
- The footer disclaimer stays on every page. HealthCheck is a publisher; it
  does not diagnose, treat, or provide care.

---

## 7. Responsive behavior

Every grid is `repeat(auto-fit|auto-fill, minmax(<floor>, 1fr))`, so columns
resolve from available width and no breakpoint list is maintained. Floors:
300px for scan cards and FAQ, 320px for the why-proactive split, 260px for
guarantees, 240px for steps, 200px for stats.

The twelve scan cards are deliberately twelve: the count divides evenly by 1,
2, 3 and 4, so the ruled grid never ends in a partial row at any column count
the 1200px frame allows. **If you add or remove a scan, keep the total
divisible by 4** or the grid will show an orphaned grey cell.

There is one media query in the whole system — at 720px the nav's text links
fold away and the brand and CTA carry the bar. The section anchors remain
reachable from the page body.

---

## 8. Adding to the system

Before adding anything, check in this order:

1. **Can an existing token express it?** Almost always yes.
2. **Is it a box?** Use space, a band or a tinted field instead of a border.
3. **Does it add a colour?** Only a new condition tone, checked for contrast.
4. **Does it add an icon?** Draw it in the existing line style, in icons.ts.
5. **Does it add a font or weight?** It shouldn't: serif 600, Inter 400–600.

New copy goes in `src/data/`, never inline in a component.

---

## 9. Known follow-ups

- **The earlier Facebook cover** (`brand/social/facebook-cover-1640x856.png`)
  is still in the Archivo, grey-paper style. The reviews cover and profile
  image are current.
- **Self-host Source Serif 4 and Inter.** They load from Google Fonts, which
  costs a third-party connection on first paint.
- **Older components** (the scan grid, closing band and other pieces of the
  former marketplace homepage) still carry some square, ruled styling; they
  pick up the new fonts and colours from the tokens.
- **The closing band's button padding.** `.btn-ghost` sets `padding-inline:
  var(--space-1)` (4px), which was designed for a borderless text button. With
  the inverted border applied, the outline sits tight against the label. This
  is faithful to the source design; widening it to `var(--space-4)` is a
  one-line change if you want more room.
- **Replace the why-proactive placeholder** with a real photograph (see
  `why.photo` in `src/data/site.ts`).
