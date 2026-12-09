"""Ferramentas para as artes impressas: texto em contornos (sem depender de fonte instalada),
símbolo da marca e exportação SVG -> PNG / PDF RGB / PDF CMYK.

As fontes (Newsreader e Instrument Sans, licença SIL OFL) são lidas de FONT_DIR.
"""
import os
import subprocess
from functools import lru_cache

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

HERE = os.path.dirname(os.path.abspath(__file__))
FONT_DIR = os.environ.get("BRAND_FONT_DIR", os.path.join(HERE, "fonts"))

# Paleta (ver brand/logo/GUIA-DE-USO.md)
SLATE = "#243B47"
OCHRE = "#9E6234"
BONE = "#F6F6F2"
GOLD = "#D1B07E"
INK = "#161D21"
MUTED = "#525D63"
NIGHT = "#0B1114"

# Símbolo "S diálogo" (formas preenchidas, sistema de coordenadas 256; recorte justo 56 18 144 220)
ARC_TOP = "M172.35 37.14A69 69 0 1 0 128 159A12 12 0 0 0 128 135A45 45 0 1 1 156.93 55.53A12 12 0 0 0 172.35 37.14Z"
ARC_BOTTOM = "M83.65 218.86A69 69 0 1 0 128 97A12 12 0 0 0 128 121A45 45 0 1 1 99.07 200.47A12 12 0 0 0 83.65 218.86Z"
# Versão para tamanho pequeno (traço mais grosso), mesmo recorte aproximado
SYM_BOX = (56, 18, 144, 220)  # x, y, w, h


def symbol(x, y, height, top=SLATE, bottom=OCHRE):
    """Símbolo com o topo-esquerdo do recorte justo em (x, y) e a altura pedida."""
    s = height / SYM_BOX[3]
    tx, ty = x - SYM_BOX[0] * s, y - SYM_BOX[1] * s
    return (f'<g transform="translate({tx:.3f} {ty:.3f}) scale({s:.5f})">'
            f'<path fill="{top}" d="{ARC_TOP}"/><path fill="{bottom}" d="{ARC_BOTTOM}"/></g>')


def symbol_width(height):
    return height * SYM_BOX[2] / SYM_BOX[3]


FONTS = {
    # nome: (arquivo, eixos)
    "serif": ("Newsreader.ttf", {"wght": 600, "opsz": 24}),
    "serif-regular": ("Newsreader.ttf", {"wght": 400, "opsz": 24}),
    "sans": ("InstrumentSans.ttf", {"wght": 500, "wdth": 100}),
    "sans-regular": ("InstrumentSans.ttf", {"wght": 400, "wdth": 100}),
    "sans-semibold": ("InstrumentSans.ttf", {"wght": 600, "wdth": 100}),
}


@lru_cache(maxsize=None)
def _font(name):
    fname, axes = FONTS[name]
    f = TTFont(os.path.join(FONT_DIR, fname))
    if "fvar" in f:
        avail = {a.axisTag for a in f["fvar"].axes}
        f = instancer.instantiateVariableFont(f, {k: v for k, v in axes.items() if k in avail})
    return f, _kerning(f)


def _kerning(f):
    """Lê o kerning de pares (GPOS PairPos formatos 1 e 2) para uso simples."""
    pairs, classes = {}, []
    if "GPOS" not in f:
        return pairs, classes
    gpos = f["GPOS"].table
    for lookup in gpos.LookupList.Lookup:
        for st in lookup.SubTable:
            if lookup.LookupType == 9:
                if st.ExtensionLookupType != 2:
                    continue
                st = st.ExtSubTable
            elif lookup.LookupType != 2:
                continue
            cov = st.Coverage.glyphs
            if st.Format == 1:
                for i, first in enumerate(cov):
                    for pvr in st.PairSet[i].PairValueRecord:
                        v = getattr(pvr.Value1, "XAdvance", 0) if pvr.Value1 else 0
                        if v:
                            pairs.setdefault((first, pvr.SecondGlyph), v)
            elif st.Format == 2:
                classes.append((set(cov), st.ClassDef1.classDefs, st.ClassDef2.classDefs, st.Class1Record))
    return pairs, classes


def _kern(kern, a, b):
    pairs, classes = kern
    if (a, b) in pairs:
        return pairs[(a, b)]
    for cov, cd1, cd2, rec in classes:
        if a in cov:
            c1, c2 = cd1.get(a, 0), cd2.get(b, 0)
            v = rec[c1].Class2Record[c2].Value1
            x = getattr(v, "XAdvance", 0) if v else 0
            if x:
                return x
            return 0  # primeiro subtable com cobertura decide
    return 0


def text_width(text, font="sans", size=10, tracking=0.0):
    f, kern = _font(font)
    upm = f["head"].unitsPerEm
    cmap, hmtx = f.getBestCmap(), f["hmtx"]
    names = [cmap.get(ord(ch), ".notdef") for ch in text]
    w = 0
    for i, g in enumerate(names):
        w += hmtx[g][0]
        if i + 1 < len(names):
            w += _kern(kern, g, names[i + 1]) + tracking * upm
    return w * size / upm


def text(txt, x, y, font="sans", size=10, fill=INK, anchor="start", tracking=0.0):
    """Texto convertido em contorno. y é a linha de base. tracking em em (0.08 = 8%)."""
    f, kern = _font(font)
    upm = f["head"].unitsPerEm
    cmap, hmtx, gs = f.getBestCmap(), f["hmtx"], f.getGlyphSet()
    names = [cmap.get(ord(ch), ".notdef") for ch in txt]
    width = text_width(txt, font, size, tracking)
    if anchor == "middle":
        x -= width / 2
    elif anchor == "end":
        x -= width
    s = size / upm
    pen = SVGPathPen(gs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
    cx = 0
    for i, g in enumerate(names):
        tp = TransformPen(pen, (s, 0, 0, -s, x + cx * s, y))
        gs[g].draw(tp)
        cx += hmtx[g][0]
        if i + 1 < len(names):
            cx += _kern(kern, g, names[i + 1]) + tracking * upm
    d = pen.getCommands()
    return f'<path fill="{fill}" d="{d}"/>' if d else ""


def svg_doc(w, h, body, unit="", title="Sabrina Ataliba"):
    """Documento SVG. Com unit='mm' as medidas físicas ficam corretas para gráfica."""
    size = f'width="{w}{unit}" height="{h}{unit}"'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" {size}>'
            f'<title>{title}</title>{body}</svg>\n')


def export(svg_path, png_width=None, pdf=True, cmyk=True):
    """Gera PNG (pré-visualização/digital), PDF RGB e PDF CMYK ao lado do SVG."""
    base = os.path.splitext(svg_path)[0]
    out = []
    if png_width:
        subprocess.run(["rsvg-convert", "-w", str(png_width), "-o", base + ".png", svg_path], check=True)
        out.append(base + ".png")
    if pdf:
        subprocess.run(["rsvg-convert", "-f", "pdf", "-o", base + "-rgb.pdf", svg_path], check=True)
        out.append(base + "-rgb.pdf")
        if cmyk:
            subprocess.run(["gs", "-q", "-dNOPAUSE", "-dBATCH", "-dSAFER", "-sDEVICE=pdfwrite",
                            "-sColorConversionStrategy=CMYK", "-sProcessColorModel=DeviceCMYK",
                            "-dCompatibilityLevel=1.6",
                            f"-sOutputFile={base}-cmyk.pdf", base + "-rgb.pdf"], check=True)
            out.append(base + "-cmyk.pdf")
    return out
