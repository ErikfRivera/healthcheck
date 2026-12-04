"""Generate HealthCheck logo SVGs as outlined paths (Archivo 800)."""
import sys, uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

FONT = sys.argv[1]; OUT = sys.argv[2]
INK, GROUND, CRIMSON = '#201e1d', '#f3f2f2', '#c8102e'
tt = TTFont(FONT); gs = tt.getGlyphSet(); upm = tt['head'].unitsPerEm
cap = tt['OS/2'].sCapHeight
blob = hb.Blob.from_file_path(FONT); face = hb.Face(blob); hbfont = hb.Font(face)

def shape(text, tracking=-0.02):
    buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties()
    hb.shape(hbfont, buf, {"kern": True, "liga": True})
    names = tt.getGlyphOrder(); x = 0; out = []
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        out.append((names[info.codepoint], x + pos.x_offset))
        x += pos.x_advance + tracking * upm
    return out, x - tracking * upm

def paths(glyphs, ox, baseline, scale=1.0):
    d = []
    for name, x in glyphs:
        pen = SVGPathPen(gs)
        gs[name].draw(TransformPen(pen, (scale, 0, 0, -scale, ox + x * scale, baseline)))
        d.append(pen.getCommands())
    return ' '.join(d)

def left_bearing(glyphs):
    name = glyphs[0][0]; return tt['hmtx'][name][1]

SQ = round(0.2 * upm)       # the mark, sized as a heavy full stop
GAP = round(0.06 * upm)

def wordmark(fg, mark, bg=None, pad=None):
    g, w = shape('HealthCheck')
    lsb = left_bearing(g)
    pad = SQ if pad is None else pad           # clear space = one mark
    width = (w - lsb) + GAP + SQ
    W, H = width + 2 * pad, cap + 2 * pad
    base = pad + cap
    d = paths(g, pad - lsb, base)
    sqx = pad + (w - lsb) + GAP
    rect = f'<rect x="{sqx:.0f}" y="{base - SQ:.0f}" width="{SQ}" height="{SQ}" fill="{mark}"/>'
    bgr = f'<rect width="{W:.0f}" height="{H:.0f}" fill="{bg}"/>' if bg else ''
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:.0f} {H:.0f}" role="img" aria-label="HealthCheck">'
            f'<title>HealthCheck</title>{bgr}<path fill="{fg}" d="{d}"/>{rect}</svg>\n')

def stacked(fg, mark, bg, size=1000, inner=0.60):
    """Two-line lockup centred in a square, sized to sit inside a circle crop."""
    g1, w1 = shape('Health'); g2, w2 = shape('Check')
    l1, l2 = left_bearing(g1), left_bearing(g2)
    line2 = (w2 - l2) + GAP + SQ
    block_w = max(w1 - l1, line2)
    lead = cap * 1.32
    block_h = lead + cap
    s = inner * size / block_w
    ox = (size - block_w * s) / 2
    oy = (size - block_h * s) / 2
    b1 = oy + cap * s; b2 = b1 + lead * s
    d = paths(g1, ox - l1 * s, b1, s) + ' ' + paths(g2, ox - l2 * s, b2, s)
    sqx = ox + ((w2 - l2) + GAP) * s
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" role="img" aria-label="HealthCheck">'
            f'<title>HealthCheck</title><rect width="{size}" height="{size}" fill="{bg}"/>'
            f'<path fill="{fg}" d="{d}"/>'
            f'<rect x="{sqx:.1f}" y="{b2 - SQ * s:.1f}" width="{SQ * s:.1f}" height="{SQ * s:.1f}" fill="{mark}"/></svg>\n')

def favicon(size=64):
    """The mark alone on crimson: a ground-coloured square, for tiny sizes."""
    m = size * 0.34; o = (size - m) / 2
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}">'
            f'<rect width="{size}" height="{size}" fill="{CRIMSON}"/>'
            f'<rect x="{o:.1f}" y="{o:.1f}" width="{m:.1f}" height="{m:.1f}" fill="{GROUND}"/></svg>\n')

files = {
    'healthcheck-logo.svg': wordmark(INK, CRIMSON),
    'healthcheck-logo-on-crimson.svg': wordmark(GROUND, GROUND, CRIMSON),
    'healthcheck-logo-black.svg': wordmark(INK, INK),
    'healthcheck-logo-white.svg': wordmark('#ffffff', '#ffffff'),
    'healthcheck-stacked.svg': stacked(INK, CRIMSON, GROUND),
    'healthcheck-stacked-on-crimson.svg': stacked(GROUND, GROUND, CRIMSON),
    'healthcheck-mark.svg': favicon(),
}
for n, s in files.items():
    open(f'{OUT}/{n}', 'w').write(s)
print('upm', upm, 'cap', cap, list(files))
