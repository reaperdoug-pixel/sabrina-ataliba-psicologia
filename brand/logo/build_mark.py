"""Gera a geometria final do símbolo 'S diálogo' como formas preenchidas (sem traços)."""
import math, sys, os
OUT = os.path.join(os.path.dirname(__file__), "kit", "svg")
SLATE, OCHRE, BONE, GOLD = "#243B47", "#9E6234", "#F6F6F2", "#D1B07E"

def pt(c, r, a):
    return (c[0] + r * math.cos(math.radians(a)), c[1] + r * math.sin(math.radians(a)))

def f(p): return f"{p[0]:.2f} {p[1]:.2f}"

def arc_band(c, r, w, a0, a1):
    """Faixa de arco com pontas redondas, de a0 até a1 em sentido anti-horário (ângulos decrescentes)."""
    ro, ri, h = r + w / 2, r - w / 2, w / 2
    large = 1 if abs(a0 - a1) > 180 else 0
    p_o0, p_o1 = pt(c, ro, a0), pt(c, ro, a1)
    p_i1, p_i0 = pt(c, ri, a1), pt(c, ri, a0)
    return (f"M{f(p_o0)}A{ro:.2f} {ro:.2f} 0 {large} 0 {f(p_o1)}"
            f"A{h:.2f} {h:.2f} 0 0 0 {f(p_i1)}"
            f"A{ri:.2f} {ri:.2f} 0 {large} 1 {f(p_i0)}"
            f"A{h:.2f} {h:.2f} 0 0 0 {f(p_o0)}Z")

def mark(r=56, sep=75, w=24, start=-50, cy=128):
    up = (128, cy - sep / 2)
    lo = (128, cy + sep / 2)
    a = arc_band(up, r, w, start, -270)          # arco de cima: abre à direita, desce pela esquerda
    b = arc_band(lo, r, w, start + 180, -90)     # arco de baixo: rotação de 180°
    return a, b

def svg(paths, colors, title, vb="0 0 256 256", extra=""):
    body = "".join(f'<path fill="{c}" d="{d}"/>' for d, c in zip(paths, colors))
    w, h = vb.split()[2:]
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{w}" height="{h}" role="img">'
            f'<title>{title}</title>{body}{extra}</svg>\n')

def write(name, s):
    open(os.path.join(OUT, name), "w").write(s); print("wrote", name)

T = "Sabrina Ataliba — símbolo"
# Desenho principal: overshoot leve (r 57) e traço 24 em 256
main = mark(r=57, sep=76, w=24)
write("sabrina-symbol-color.svg", svg(main, [SLATE, OCHRE], T))
write("sabrina-symbol-mono-slate.svg", svg(main, [SLATE, SLATE], T))
# Invertido: um pouco mais fino (irradiação) em fundo escuro
rev = mark(r=57, sep=76, w=22)
write("sabrina-symbol-reversed.svg", svg(rev, [BONE, GOLD], T))
# Corte para tamanho pequeno: traço mais grosso, arcos mais curtos, folga maior
small = mark(r=60, sep=72, w=32, start=-42)
write("sabrina-symbol-small-color.svg", svg(small, [SLATE, OCHRE], T))
write("sabrina-symbol-small-mono-slate.svg", svg(small, [SLATE, SLATE], T))
