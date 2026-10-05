"""Generate AC Experts Dubai logo concepts as pure-vector SVG (text outlined)."""
import math
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

NAVY = "#00045F"
ORANGE = "#E83A15"
WHITE = "#FFFFFF"

FONTS = {"black": TTFont("Lato-Black.ttf"), "bold": TTFont("Lato-Bold.ttf")}


def text_path(text, weight, size, x, y_baseline, tracking=0.0):
    """Return (svg path d, width) for text set in Lato, baseline at y."""
    font = FONTS[weight]
    upm = font["head"].unitsPerEm
    scale = size / upm
    glyphs = font.getGlyphSet()
    cmap = font.getBestCmap()
    hmtx = font["hmtx"]
    pen = SVGPathPen(glyphs)
    cursor = x
    for i, ch in enumerate(text):
        name = cmap[ord(ch)]
        tp = TransformPen(pen, (scale, 0, 0, -scale, cursor, y_baseline))
        glyphs[name].draw(tp)
        cursor += hmtx[name][0] * scale
        if i < len(text) - 1:
            cursor += tracking * size
    return pen.getCommands(), cursor - x


def snowflake(cx, cy, r, color, sw):
    parts = []
    for k in range(6):
        a = math.radians(90 + k * 60)
        ex, ey = cx + r * math.cos(a), cy - r * math.sin(a)
        parts.append(f'<line x1="{cx}" y1="{cy}" x2="{ex:.2f}" y2="{ey:.2f}"/>')
        # V branches 60% along each arm
        bx, by = cx + 0.58 * r * math.cos(a), cy - 0.58 * r * math.sin(a)
        for s in (-1, 1):
            b = a + s * math.radians(45)
            l = 0.3 * r
            parts.append(
                f'<line x1="{bx:.2f}" y1="{by:.2f}" x2="{bx + l * math.cos(b):.2f}" y2="{by - l * math.sin(b):.2f}"/>'
            )
    return (
        f'<g stroke="{color}" stroke-width="{sw}" stroke-linecap="round" fill="none">'
        + "".join(parts)
        + "</g>"
    )


# ---------- Icon concepts (100 x 100) ----------

def icon_snowflake(bg=NAVY):
    """1. Snowflake badge: white snowflake with an orange core on navy."""
    return (
        f'<rect width="100" height="100" rx="24" fill="{bg}"/>'
        + snowflake(50, 50, 33, WHITE, 6.5)
        + f'<circle cx="50" cy="50" r="7.5" fill="{ORANGE}"/>'
    )


def icon_cool_air(bg=NAVY):
    """2. Cool air: split AC unit with three airflow waves."""
    return (
        f'<rect width="100" height="100" rx="24" fill="{bg}"/>'
        # AC unit body
        f'<rect x="17" y="22" width="66" height="26" rx="8" fill="{WHITE}"/>'
        f'<rect x="25" y="39" width="50" height="4" rx="2" fill="{ORANGE}"/>'
        f'<circle cx="73" cy="30" r="2.6" fill="{ORANGE}"/>'
        # cool airflow fanning out of the unit (straight lines; wavy lines read as heat)
        f'<g fill="none" stroke-linecap="round" stroke-width="5.5">'
        f'<path d="M33 58 L25 82" stroke="{WHITE}"/>'
        f'<path d="M50 58 L50 86" stroke="{ORANGE}"/>'
        f'<path d="M67 58 L75 82" stroke="{WHITE}"/>'
        "</g>"
    )


def icon_ring(bg=NAVY):
    """3. Airflow ring: an orange 'C' of moving air around a snowflake."""
    r = 34
    a0, a1 = math.radians(40), math.radians(320)
    x0, y0 = 50 + r * math.cos(a0), 50 - r * math.sin(a0)
    x1, y1 = 50 + r * math.cos(a1), 50 - r * math.sin(a1)
    arc = f'M{x0:.2f} {y0:.2f} A{r} {r} 0 1 0 {x1:.2f} {y1:.2f}'
    return (
        f'<rect width="100" height="100" rx="24" fill="{bg}"/>'
        f'<path d="{arc}" fill="none" stroke="{ORANGE}" stroke-width="8" stroke-linecap="round"/>'
        # speed lines leaving the gap of the C
        f'<g stroke="{WHITE}" stroke-width="4.5" stroke-linecap="round">'
        f'<line x1="70" y1="44" x2="88" y2="44"/><line x1="74" y1="56" x2="88" y2="56"/></g>'
        + snowflake(46, 50, 18, WHITE, 5)
    )


ICONS = {"snowflake": icon_snowflake, "cool-air": icon_cool_air, "ring": icon_ring}


# ---------- Lockups ----------

def lockup(icon_fn, dark_bg=False):
    """Horizontal logo: icon + 'AC EXPERTS' / '— DUBAI —'. Returns (svg, w, h)."""
    title_color = WHITE if dark_bg else NAVY
    h = 100
    gap = 22
    tx = 100 + gap
    d1, w1 = text_path("AC EXPERTS", "black", 50, tx, 56, tracking=0.01)
    # 'DUBAI' centred under the title with rules either side
    sub_size = 21
    _, wsub = text_path("DUBAI", "bold", sub_size, 0, 0, tracking=0.42)
    sx = tx + (w1 - wsub) / 2
    d2, _ = text_path("DUBAI", "bold", sub_size, sx, 88, tracking=0.42)
    rule_y = 80.5
    rules = (
        f'<rect x="{tx:.2f}" y="{rule_y}" width="{sx - tx - 10:.2f}" height="3" rx="1.5" fill="{ORANGE}"/>'
        f'<rect x="{sx + wsub + 10:.2f}" y="{rule_y}" width="{tx + w1 - (sx + wsub + 10):.2f}" height="3" rx="1.5" fill="{ORANGE}"/>'
    )
    w = tx + w1 + 2
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h}" width="{w:.0f}" height="{h}" role="img" aria-label="AC Experts Dubai">'
        f"<title>AC Experts Dubai</title>"
        f"{icon_fn()}"
        f'<path d="{d1}" fill="{title_color}"/>'
        f'<path d="{d2}" fill="{ORANGE}"/>'
        f"{rules}</svg>"
    )
    return svg, w, h


def icon_svg(icon_fn):
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512" role="img" aria-label="AC Experts Dubai">'
        f"{icon_fn()}</svg>"
    )


if __name__ == "__main__":
    import json, pathlib

    out = pathlib.Path("out")
    out.mkdir(exist_ok=True)
    meta = {}
    for name, fn in ICONS.items():
        svg, w, h = lockup(fn)
        (out / f"{name}-logo.svg").write_text(svg)
        svg_dark, _, _ = lockup(fn, dark_bg=True)
        (out / f"{name}-logo-white.svg").write_text(svg_dark)
        (out / f"{name}-icon.svg").write_text(icon_svg(fn))
        meta[name] = {"w": round(w), "h": h}
    print(json.dumps(meta))
