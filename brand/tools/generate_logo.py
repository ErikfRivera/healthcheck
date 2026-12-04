"""Generate the HealthCheck logo SVGs as outlined paths (editorial system).

The wordmark is Source Serif 4 at weight 600 and its display optical size,
the same face and weight as every heading on the site, with a crimson full
stop. Run with a static instance of the font:

    pip install fonttools uharfbuzz
    python3 -c "from fontTools.ttLib import TTFont; \
      from fontTools.varLib.instancer import instantiateVariableFont as i; \
      i(TTFont('SourceSerif4[opsz,wght].ttf'), {'wght': 600, 'opsz': 60}).save('SS4-600-60.ttf'); \
      i(TTFont('SourceSerif4[opsz,wght].ttf'), {'wght': 800, 'opsz': 20}).save('SS4-800-20.ttf')"
    python3 brand/tools/generate_logo.py SS4-600-60.ttf SS4-800-20.ttf brand/logo public
"""
import sys
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

FONT, MARK_FONT, OUT, PUBLIC = sys.argv[1:5]
INK, GROUND, CRIMSON = '#1b1b1b', '#ffffff', '#c8102e'

tt = TTFont(FONT)
gs = tt.getGlyphSet()
upm = tt['head'].unitsPerEm
cap = tt['OS/2'].sCapHeight
names = tt.getGlyphOrder()
hbfont = hb.Font(hb.Face(hb.Blob.from_file_path(FONT)))

TRACK = -0.012  # display serif sits slightly tight


def shape(text):
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(hbfont, buf, {'kern': True, 'liga': True})
    x, out = 0, []
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        out.append((names[info.codepoint], x + pos.x_offset))
        x += pos.x_advance + TRACK * upm
    return out


def ink_box(glyphs):
    """Left and right edge of the drawn ink (not the advance widths)."""
    xs = []
    for name, x in glyphs:
        b = BoundsPen(gs)
        gs[name].draw(b)
        if b.bounds:
            xs += [x + b.bounds[0], x + b.bounds[2]]
    return min(xs), max(xs)


def paths(glyphs, ox, baseline, s=1.0):
    d = []
    for name, x in glyphs:
        pen = SVGPathPen(gs)
        gs[name].draw(TransformPen(pen, (s, 0, 0, -s, ox + x * s, baseline)))
        d.append(pen.getCommands())
    return ' '.join(d)


# The full stop: a round dot, the size of the serif's own period, set a
# hair closer than a typed period would sit.
DOT = round(0.165 * upm)
GAP = round(0.045 * upm)


def dot(cx, baseline, r, fill):
    return f'<circle cx="{cx:.1f}" cy="{baseline - r:.1f}" r="{r:.1f}" fill="{fill}"/>'


def wordmark(fg, mark, bg=None):
    g = shape('HealthCheck')
    l, r = ink_box(g)
    pad = DOT                      # clear space: one dot on every side
    W = (r - l) + GAP + DOT + 2 * pad
    H = cap + 2 * pad
    base = pad + cap
    d = paths(g, pad - l, base)
    cx = pad + (r - l) + GAP + DOT / 2
    bgr = f'<rect width="{W:.0f}" height="{H:.0f}" rx="{H * 0.18:.0f}" fill="{bg}"/>' if bg else ''
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:.0f} {H:.0f}" role="img" aria-label="HealthCheck">'
            f'<title>HealthCheck</title>{bgr}<path fill="{fg}" d="{d}"/>{dot(cx, base, DOT / 2, mark)}</svg>\n')


def stacked(fg, mark, bg, size=1000, inner=0.62):
    """Two-line lockup centred in a square, sized to survive a circle crop."""
    g1, g2 = shape('Health'), shape('Check')
    (a1, b1), (a2, b2) = ink_box(g1), ink_box(g2)
    w1, w2 = b1 - a1, (b2 - a2) + GAP + DOT
    block_w = max(w1, w2)
    lead = cap * 1.38
    s = inner * size / block_w
    oy = (size - (lead + cap) * s) / 2
    base1, base2 = oy + cap * s, oy + (cap + lead) * s
    x1 = (size - w1 * s) / 2
    x2 = (size - w2 * s) / 2
    d = paths(g1, x1 - a1 * s, base1, s) + ' ' + paths(g2, x2 - a2 * s, base2, s)
    cx = x2 + ((b2 - a2) + GAP + DOT / 2) * s
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" role="img" aria-label="HealthCheck">'
            f'<title>HealthCheck</title><rect width="{size}" height="{size}" fill="{bg}"/>'
            f'<path fill="{fg}" d="{d}"/>{dot(cx, base2, DOT * s / 2, mark)}</svg>\n')


def monogram(size=64):
    """Favicon: a serif H and its full stop, white on a crimson rounded tile.
    Drawn from the heavier, text-size cut (MARK_FONT) so the hairlines hold
    at 16px."""
    global gs, names, hbfont, cap
    saved = gs, names, hbfont, cap
    mt = TTFont(MARK_FONT)
    gs, names, cap = mt.getGlyphSet(), mt.getGlyphOrder(), mt['OS/2'].sCapHeight
    hbfont = hb.Font(hb.Face(hb.Blob.from_file_path(MARK_FONT)))
    g = shape('H')
    l, r = ink_box(g)
    w = (r - l) + GAP + DOT
    s = 0.74 * size / max(w, cap)
    ox = (size - w * s) / 2
    base = (size + cap * s) / 2
    d = paths(g, ox - l * s, base, s)
    cx = ox + ((r - l) + GAP + DOT / 2) * s
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}">'
           f'<rect width="{size}" height="{size}" rx="{size * 0.22:.0f}" fill="{CRIMSON}"/>'
           f'<path fill="{GROUND}" d="{d}"/>{dot(cx, base, DOT * s / 2, GROUND)}</svg>\n')
    gs, names, hbfont, cap = saved
    return svg


files = {
    'healthcheck-logo.svg': wordmark(INK, CRIMSON),
    'healthcheck-logo-on-crimson.svg': wordmark(GROUND, GROUND, CRIMSON),
    'healthcheck-logo-black.svg': wordmark(INK, INK),
    'healthcheck-logo-white.svg': wordmark('#ffffff', '#ffffff'),
    'healthcheck-stacked.svg': stacked(INK, CRIMSON, GROUND),
    'healthcheck-stacked-on-crimson.svg': stacked(GROUND, GROUND, CRIMSON),
    'healthcheck-mark.svg': monogram(),
}
for n, s in files.items():
    open(f'{OUT}/{n}', 'w').write(s)
open(f'{PUBLIC}/logo.svg', 'w').write(files['healthcheck-logo.svg'])
open(f'{PUBLIC}/favicon.svg', 'w').write(files['healthcheck-mark.svg'])
print('upm', upm, 'cap', cap, list(files))
