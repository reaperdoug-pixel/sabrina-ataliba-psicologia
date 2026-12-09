"""Gera todas as artes da marca a partir do símbolo e das fontes em contornos.

Uso: python3 brand/print/build.py
Saída em brand/print/out/<peça>/ (SVG + PNG + PDF RGB + PDF CMYK quando for impresso).
"""
import os
import shutil

from lib import (BONE, GOLD, INK, MUTED, NIGHT, OCHRE, SLATE, export, svg_doc, symbol, symbol_width,
                 text, text_width)

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "out")
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))

NAME = "Sabrina Ataliba"
TAG = "PSICÓLOGA CLÍNICA & NEUROPSICÓLOGA"
CRP = "CRP 05/77086"
WHATS = "(21) 97744-1165"
INSTA = "@psi_sabrinaataliba"
SITE = "sabrinaatalibapsicologa.com.br"

NAME_TRACK = -0.02
TAG_TRACK = 0.12


# ---------------------------------------------------------------- assinaturas da logo
def lockup_h(x, y, h, top=SLATE, bottom=OCHRE, name=INK, tag=MUTED, with_tag=True):
    """Assinatura horizontal. h = altura do símbolo. Retorna (svg, largura)."""
    tx = x + symbol_width(h) + 0.2 * h
    size = 0.48 * h
    body = symbol(x, y, h, top, bottom)
    if with_tag:
        body += text(NAME, tx, y + 0.575 * h, "serif", size, name, tracking=NAME_TRACK)
        body += text(TAG, tx + 0.02 * h, y + 0.85 * h, "sans", 0.118 * h, tag, tracking=TAG_TRACK)
    else:
        body += text(NAME, tx, y + 0.69 * h, "serif", size, name, tracking=NAME_TRACK)
    w = tx - x + text_width(NAME, "serif", size, NAME_TRACK)
    return body, w


def lockup_v(cx, y, h, top=SLATE, bottom=OCHRE, name=INK, tag=MUTED, with_tag=True):
    """Assinatura empilhada, centrada em cx. h = altura do símbolo. Retorna (svg, altura total)."""
    body = symbol(cx - symbol_width(h) / 2, y, h, top, bottom)
    size = 0.4 * h
    base = y + h + 0.5 * h
    body += text(NAME, cx, base, "serif", size, name, "middle", NAME_TRACK)
    total = base - y + 0.1 * h
    if with_tag:
        body += text(TAG, cx, base + 0.26 * h, "sans", 0.085 * h, tag, "middle", TAG_TRACK)
        total = base + 0.3 * h - y
    return body, total


def rect(w, h, fill, x=0, y=0, rx=0):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}"/>'


def save(folder, name, w, h, body, unit="mm", png=1600, pdf=True, title=None):
    d = os.path.join(OUT, folder)
    os.makedirs(d, exist_ok=True)
    p = os.path.join(d, name + ".svg")
    with open(p, "w", encoding="utf-8") as fh:
        fh.write(svg_doc(w, h, body, unit, title or f"{NAME} — {name}"))
    export(p, png_width=png, pdf=pdf, cmyk=pdf)
    return p


# ---------------------------------------------------------------- 0. logo com nome em contornos
def logo_masters():
    kit = os.path.join(ROOT, "brand", "logo", "kit", "svg")
    sets = {
        "color": dict(top=SLATE, bottom=OCHRE, name=INK, tag=MUTED),
        "reversed": dict(top=BONE, bottom=GOLD, name=BONE, tag=GOLD),
        "mono-slate": dict(top=SLATE, bottom=SLATE, name=SLATE, tag=SLATE),
        "black": dict(top="#000", bottom="#000", name="#000", tag="#000"),
        "white": dict(top="#FFF", bottom="#FFF", name="#FFF", tag="#FFF"),
    }
    for key, c in sets.items():
        b, w = lockup_h(8, 8, 200, **c)
        W = round(w + 16)
        with open(os.path.join(kit, f"sabrina-{key}-horizontal.svg"), "w", encoding="utf-8") as fh:
            fh.write(svg_doc(W, 216, b, "", f"{NAME} — logo horizontal"))
        b, h = lockup_v(320, 8, 170, **c)
        with open(os.path.join(kit, f"sabrina-{key}-stacked.svg"), "w", encoding="utf-8") as fh:
            fh.write(svg_doc(640, round(h + 16), b, "", f"{NAME} — logo empilhada"))
    print("logo: assinaturas em contornos atualizadas em brand/logo/kit/svg/")


# ---------------------------------------------------------------- 1. cartão de visita 90 x 50 mm
def business_card():
    B = 3  # sangria
    W, H = 90 + 2 * B, 50 + 2 * B
    # Frente: ardósia, símbolo invertido centrado
    sh = 20
    front = rect(W, H, SLATE) + symbol(W / 2 - symbol_width(sh) / 2, H / 2 - sh / 2 - 1, sh, BONE, GOLD)
    save("cartao-de-visita", "cartao-frente", W, H, front, png=1200)

    # Verso: giz, assinatura no alto, contatos embaixo
    m = B + 6
    body = rect(W, H, BONE)
    lk, _ = lockup_h(m, m, 11, with_tag=False)
    body += lk
    # linha de apoio separada, em tamanho legível na impressão (~6 pt)
    body += text(TAG, m, m + 15.5, "sans", 2.1, MUTED, tracking=TAG_TRACK)
    body += f'<rect x="{m}" y="{H - B - 22.5}" width="8" height="0.35" fill="{OCHRE}"/>'
    rows = [("WhatsApp", WHATS), ("Instagram", INSTA), ("Site", SITE)]
    y0 = H - B - 16.5
    for i, (label, value) in enumerate(rows):
        y = y0 + i * 4.6
        body += text(label.upper(), m, y, "sans-semibold", 1.9, OCHRE, tracking=0.12)
        body += text(value, m + 17, y, "sans", 2.6, INK)
    body += text(CRP, W - m, y0 + 2 * 4.6, "sans", 2.1, MUTED, "end", 0.08)
    body += text("Online · Brasil e exterior", W - m, y0 + 4.6, "sans", 2.1, MUTED, "end", 0.02)
    body += text("Avaliação presencial · RJ", W - m, y0, "sans", 2.1, MUTED, "end", 0.02)
    save("cartao-de-visita", "cartao-verso", W, H, body, png=1200)


# ---------------------------------------------------------------- 2. blusa
def shirt():
    light = dict(top=SLATE, bottom=OCHRE, name=SLATE)
    dark = dict(top=BONE, bottom=GOLD, name=BONE)
    # Bordado no peito: símbolo 20 mm + nome (sem linha de apoio, pequena demais para linha)
    for key, c in (("tecido-claro", light), ("tecido-escuro", dark)):
        b, w = lockup_h(0, 0, 20, with_tag=False, **c)
        save("blusa", f"bordado-peito-{key}", round(w, 1), 20, b, png=1400)
        b = symbol(0, 0, 30, c["top"], c["bottom"])
        save("blusa", f"bordado-simbolo-manga-{key}", round(symbol_width(30), 1), 30, b, png=600)

    # Estampa peito (10 cm) e costas (28 cm), com linha de apoio
    lt = dict(top=SLATE, bottom=OCHRE, name=INK, tag=MUTED)
    dk = dict(top=BONE, bottom=GOLD, name=BONE, tag=GOLD)
    for key, c in (("tecido-claro", lt), ("tecido-escuro", dk)):
        h = 100 / 4.06  # largura final ~100 mm
        b, w = lockup_h(0, 0, h, **c)
        save("blusa", f"estampa-peito-{key}", round(w, 1), round(h, 1), b, png=2000)
        # costas: ~26 cm de largura útil numa área de 28 cm
        b, th = lockup_v(140, 0, 100, **c)
        save("blusa", f"estampa-costas-{key}", 280, round(th, 1), b, png=2400)


# ---------------------------------------------------------------- 3. papel timbrado A4
def letterhead():
    W, H, m = 210, 297, 20
    body = rect(W, H, "#FFFFFF")
    lk, _ = lockup_h(m, 15, 12, with_tag=False)
    body += lk
    body += text(TAG, m, 32.2, "sans", 2.1, MUTED, tracking=TAG_TRACK)
    body += text(CRP, W - m, 27.5, "sans", 2.6, MUTED, "end", 0.08)
    body += text("Psicoterapia online · Avaliação neuropsicológica", W - m, 32.2, "sans", 2.6, MUTED, "end")
    body += f'<rect x="{m}" y="37.5" width="{W - 2 * m}" height="0.3" fill="#D9D9D0"/>'
    body += f'<rect x="{m}" y="37.35" width="14" height="0.6" fill="{OCHRE}"/>'
    # rodapé
    body += f'<rect x="{m}" y="{H - 20}" width="{W - 2 * m}" height="0.3" fill="#D9D9D0"/>'
    foot = f"WhatsApp {WHATS}   ·   {INSTA}   ·   {SITE}"
    body += text(foot, W / 2, H - 13.5, "sans", 2.5, MUTED, "middle", 0.02)
    body += symbol(W - m - symbol_width(5), H - 17.5, 5)
    save("papel-timbrado", "papel-timbrado-a4", W, H, body, png=2480)


# ---------------------------------------------------------------- 4. Instagram
def instagram():
    # Foto de perfil: o Instagram corta em círculo; símbolo no centro com folga
    body = rect(1080, 1080, BONE) + symbol(540 - symbol_width(560) / 2, 260, 560)
    save("instagram", "perfil-1080", 1080, 1080, body, unit="", png=1080, pdf=False)
    body = rect(1080, 1080, SLATE) + symbol(540 - symbol_width(560) / 2, 260, 560, BONE, GOLD)
    save("instagram", "perfil-1080-escuro", 1080, 1080, body, unit="", png=1080, pdf=False)

    # Modelo de post 1080 x 1350 (título em Newsreader, assinatura no rodapé)
    W, H, m = 1080, 1350, 96
    body = rect(W, H, BONE)
    body += text("ESCUTA HUMANISTA", m, 200, "sans-semibold", 26, OCHRE, tracking=0.16)
    for i, line in enumerate(["Título do post", "em até três linhas,", "sem pressa."]):
        body += text(line, m, 330 + i * 104, "serif-regular", 92, INK, tracking=-0.02)
    body += f'<rect x="{m}" y="{H - 200}" width="{W - 2 * m}" height="2" fill="#D9D9D0"/>'
    lk, _ = lockup_h(m, H - 150, 64, with_tag=False)
    body += lk
    body += text(INSTA, W - m, H - 98, "sans", 26, MUTED, "end")
    save("instagram", "modelo-post-1080x1350", W, H, body, unit="", png=1080, pdf=False)

    # Capas de destaques (o Instagram mostra o círculo central)
    for label in ["Terapia", "Avaliação", "Palestras", "Dúvidas", "Sobre"]:
        body = rect(1080, 1920, SLATE)
        body += symbol(540 - symbol_width(300) / 2, 700, 300, BONE, GOLD)
        slug = label.lower().replace("ú", "u").replace("ç", "c").replace("ã", "a")
        save("instagram", f"destaque-{slug}", 1080, 1920, body, unit="", png=1080, pdf=False)
        _ = label  # o nome do destaque é digitado no próprio Instagram


# ---------------------------------------------------------------- 5. adesivo e crachá
def sticker_badge():
    # Adesivo redondo 50 mm + 2 mm de sangria
    D, B = 50, 2
    S = D + 2 * B
    for key, bg, c in (("ardosia", SLATE, (BONE, GOLD)), ("giz", BONE, (SLATE, OCHRE))):
        body = f'<circle cx="{S / 2}" cy="{S / 2}" r="{S / 2}" fill="{bg}"/>'
        h = 24
        body += symbol(S / 2 - symbol_width(h) / 2, S / 2 - h / 2, h, *c)
        save("adesivo", f"adesivo-redondo-50mm-{key}", S, S, body, png=1200)

    # Crachá 54 x 86 mm (padrão cartão PVC) + 2 mm de sangria
    B = 2
    W, H = 54 + 2 * B, 86 + 2 * B
    body = rect(W, H, BONE) + rect(W, 34 + B, SLATE)
    body += symbol(W / 2 - symbol_width(18) / 2, B + 8, 18, BONE, GOLD)
    body += text(NAME, W / 2, B + 50, "serif", 6.4, INK, "middle", NAME_TRACK)
    body += text("PSICÓLOGA CLÍNICA", W / 2, B + 57, "sans", 2.3, MUTED, "middle", TAG_TRACK)
    body += text("& NEUROPSICÓLOGA", W / 2, B + 60.6, "sans", 2.3, MUTED, "middle", TAG_TRACK)
    body += f'<rect x="{W / 2 - 4}" y="{B + 66}" width="8" height="0.35" fill="{OCHRE}"/>'
    body += text(CRP, W / 2, B + 73, "sans-semibold", 2.6, SLATE, "middle", 0.08)
    body += text(INSTA, W / 2, B + 78.5, "sans", 2.3, MUTED, "middle")
    save("cracha", "cracha-54x86mm", W, H, body, png=1000)


# ---------------------------------------------------------------- 6. assinatura de e-mail
def email_signature():
    # Imagem do símbolo (servida pelo site, para o Gmail conseguir carregar)
    img_dir = os.path.join(ROOT, "img")
    body = symbol(0, 0, 220)
    tmp = os.path.join(OUT, "assinatura-email")
    os.makedirs(tmp, exist_ok=True)
    p = os.path.join(tmp, "assinatura-simbolo.svg")
    with open(p, "w", encoding="utf-8") as fh:
        fh.write(svg_doc(round(symbol_width(220), 1), 220, body, "", NAME))
    export(p, png_width=96, pdf=False)
    shutil.copy(os.path.join(tmp, "assinatura-simbolo.png"), os.path.join(img_dir, "assinatura-email.png"))

    src = "https://www.sabrinaatalibapsicologa.com.br/img/assinatura-email.png"
    html = f'''<!-- Assinatura de e-mail. Abra este arquivo no navegador, selecione tudo (Ctrl+A), copie
     e cole em Gmail > Configurações > Ver todas as configurações > Assinatura. -->
<table cellpadding="0" cellspacing="0" border="0" style="font-family:Georgia,'Times New Roman',serif;color:{INK};">
  <tr>
    <td style="padding-right:14px;vertical-align:top;">
      <img src="{src}" width="32" height="49" alt="Sabrina Ataliba" style="display:block;border:0;">
    </td>
    <td style="border-left:1px solid #D9D9D0;padding-left:14px;vertical-align:top;">
      <div style="font-size:18px;font-weight:600;line-height:1.2;color:{INK};">{NAME}</div>
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:1.5px;color:{MUTED};padding-top:3px;">{TAG}</div>
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.7;color:{MUTED};padding-top:8px;">
        <span style="color:{OCHRE};">{CRP}</span><br>
        WhatsApp <a href="https://wa.me/5521977441165" style="color:{SLATE};text-decoration:none;">{WHATS}</a><br>
        <a href="https://www.instagram.com/psi_sabrinaataliba/" style="color:{SLATE};text-decoration:none;">{INSTA}</a>
        &nbsp;·&nbsp;
        <a href="https://www.{SITE}" style="color:{SLATE};text-decoration:none;">{SITE}</a>
      </div>
    </td>
  </tr>
</table>
'''
    with open(os.path.join(tmp, "assinatura-email.html"), "w", encoding="utf-8") as fh:
        fh.write(html)


if __name__ == "__main__":
    logo_masters()
    business_card()
    shirt()
    letterhead()
    instagram()
    sticker_badge()
    email_signature()
    print("pronto:", OUT)
