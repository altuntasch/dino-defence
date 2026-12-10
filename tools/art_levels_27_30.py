"""Dino Defence — 3. Perde paket 3 arka planları: 27 Dev Kemikler Vadisi, 28 Kayıp Vadi, 29 Volkan Zirvesi, 30 Büyük Final.

Yollar src/game/levels/act*.js'deki LEVELS rotalarıyla birebir aynı çizilir. Çalıştır: python3 tools/art_levels_27_30.py
"""
import random

from art_source import ROOT, OL, svg, widen, MARG, _ext_roads
from art_levels_7_10 import X0, FULLW, path, pine

R = 640 + MARG + 10


def road(d, layers):
    return "".join(path(d, w, c) for w, c in layers)


def bone(x, y, L=30, rot=0, c="#f4ecd8"):
    return (f'<g transform="rotate({rot} {x} {y})"><rect x="{x-L/2}" y="{y-3.5}" width="{L}" height="7" rx="3" fill="{c}" stroke-width="2.5"/>'
            f'<circle cx="{x-L/2}" cy="{y-4}" r="4.5" fill="{c}" stroke-width="2.5"/><circle cx="{x-L/2}" cy="{y+4}" r="4.5" fill="{c}" stroke-width="2.5"/>'
            f'<circle cx="{x+L/2}" cy="{y-4}" r="4.5" fill="{c}" stroke-width="2.5"/><circle cx="{x+L/2}" cy="{y+4}" r="4.5" fill="{c}" stroke-width="2.5"/></g>')


def ribcage(x, y, s=1.0):
    o = [f'<path d="M{x-46*s} {y} Q{x} {y-14*s} {x+46*s} {y}" fill="none" stroke="{OL}" stroke-width="{11*s:.0f}"/>'
         f'<path d="M{x-46*s} {y} Q{x} {y-14*s} {x+46*s} {y}" fill="none" stroke="#f4ecd8" stroke-width="{6*s:.0f}"/>']
    for k in range(-3, 4):
        bx = x + k * 13 * s
        o.append(f'<path d="M{bx} {y-6*s} q{-10*s:.0f} {-30*s:.0f} {6*s:.0f} {-52*s:.0f}" fill="none" stroke="{OL}" stroke-width="{10*s:.0f}" stroke-linecap="round"/>'
                 f'<path d="M{bx} {y-6*s} q{-10*s:.0f} {-30*s:.0f} {6*s:.0f} {-52*s:.0f}" fill="none" stroke="#f4ecd8" stroke-width="{5*s:.0f}" stroke-linecap="round"/>')
    return "".join(o)


def skull(x, y):
    return (f'<path d="M{x-34} {y+10} Q{x-36} {y-26} {x} {y-30} Q{x+40} {y-30} {x+44} {y-4} L{x+52} {y+8} Q{x+30} {y+20} {x} {y+18} Z" fill="#f4ecd8" stroke-width="4"/>'
            f'<circle cx="{x-6}" cy="{y-10}" r="9" fill="#3a2a22" stroke="none"/><path d="M{x+18} {y+6} l4 8 l4 -8 l4 8 l4 -8" fill="none" stroke-width="3"/>')


# ------------------------------------------------------------------ L27 · DEV KEMİKLER VADİSİ
L27_A = "M-10 100 H180 V270 H360 V120 H500 V260 H560"
L27_B = "M430 -10 V120 H500"


def level27_bg():
    rnd = random.Random(2727)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#d8a868" stroke="none"/>']
    for _ in range(26):  # kanyon tabakaları
        x, y = rnd.uniform(X0, 740), rnd.uniform(0, 360)
        o.append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rnd.uniform(30, 70):.0f}" ry="{rnd.uniform(8, 18):.0f}" fill="{rnd.choice(["#c8945a", "#e0b678", "#c08550"])}" stroke="none" opacity=".8"/>')
    for _ in range(160):
        o.append(f'<circle cx="{rnd.uniform(X0, 750):.0f}" cy="{rnd.uniform(0, 360):.0f}" r="{rnd.choice([1.5, 2, 2.5])}" fill="#b07a44" stroke="none"/>')
    lay = ((40, OL), (34, "#a87848"), (28, "#c49460"))
    for d in (L27_A, L27_B):
        o.append(road(d, lay) + path(d, 2, "#8a5e34", extra='stroke-dasharray="5 10"'))
    o.append(_ext_roads([f"M{X0} 100 H14"], lay) + _ext_roads(["M430 -10 V-60"], lay))
    # dokunulan dev kaburgalar (yolun üstüne devrilir)
    o.append(ribcage(270, 236, 0.9) + ribcage(500, 160, 0.9))
    o.append(skull(560, 104))
    for x, y, r in [(60, 40, 20), (220, 40, -30), (100, 320, 10), (420, 320, 40), (620, 330, -20), (40, 200, 60), (-60, 260, 0), (700, 160, 30), (330, 30, 70), (600, 30, 0)]:
        o.append(bone(x, y, rnd.uniform(24, 36), r))
    for x, y in [(-50, 60), (690, 60), (-60, 330), (700, 330), (160, 340)]:  # kaya kuleleri
        o.append(f'<path d="M{x-24} {y+20} L{x-16} {y-30} L{x+14} {y-36} L{x+24} {y+20} Z" fill="#b07040" stroke-width="3.5"/><path d="M{x-12} {y-20} H{x+12}" stroke="#8a5430" stroke-width="3"/>')
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


# ------------------------------------------------------------------ L28 · KAYIP VADİ
L28_A = "M-10 250 H140 V110 H300 V230 H460 V110 H560"
L28_B = "M220 372 V230 H300"
L28_RIVER = f"M380 -60 V40 C380 100 380 150 380 200 V372"


def jtree(x, y, s=1.0, c="#2f7a3a"):
    return (f'<circle cx="{x}" cy="{y}" r="{18*s:.0f}" fill="{c}" stroke-width="3"/>'
            f'<circle cx="{x-12*s:.0f}" cy="{y+6*s:.0f}" r="{12*s:.0f}" fill="{c}" stroke-width="3"/><circle cx="{x+12*s:.0f}" cy="{y+5*s:.0f}" r="{12*s:.0f}" fill="{c}" stroke-width="3"/>'
            f'<circle cx="{x-5*s:.0f}" cy="{y-6*s:.0f}" r="{5*s:.0f}" fill="#5aa84a" stroke="none"/>')


def level28_bg():
    rnd = random.Random(2828)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#4a8a3a" stroke="none"/>']
    for _ in range(220):
        o.append(f'<circle cx="{rnd.uniform(X0, 750):.0f}" cy="{rnd.uniform(0, 360):.0f}" r="{rnd.choice([2, 3, 4])}" fill="{rnd.choice(["#3e7a30", "#5a9a44", "#6aaa50"])}" stroke="none"/>')
    # şelale ve nehir
    o.append(f'<rect x="330" y="-60" width="100" height="70" fill="#7a7a7a" stroke-width="4"/>')
    o.append(path(L28_RIVER, 70, OL) + path(L28_RIVER, 62, "#3e8ab8") + path(L28_RIVER, 34, "#5aa8d0"))
    for y in range(-50, 40, 12):
        o.append(f'<path d="M352 {y} V{y+8} M372 {y+4} V{y+12} M392 {y} V{y+8} M410 {y+4} V{y+12}" stroke="#e8f8ff" stroke-width="3"/>')
    o.append('<ellipse cx="380" cy="48" rx="44" ry="12" fill="#e8f8ff" opacity=".8" stroke="none"/>')
    lay = ((40, OL), (34, "#8a6a40"), (28, "#a8844e"))
    for d in (L28_A, L28_B):
        o.append(road(d, lay) + path(d, 2, "#6a4e2a", extra='stroke-dasharray="5 10"'))
    o.append(_ext_roads([f"M{X0} 250 H14"], lay) + _ext_roads(["M220 372 V430"], lay))
    # asma köprü (dokunulan nesne)
    o.append('<rect x="352" y="214" width="56" height="32" fill="#a8743a" stroke-width="3.5"/>')
    for x in range(356, 408, 8):
        o.append(f'<path d="M{x} 216 V244" stroke="#6e4620" stroke-width="2"/>')
    o.append('<path d="M350 212 Q380 222 410 212 M350 248 Q380 258 410 248" fill="none" stroke="#5a3818" stroke-width="3"/>')
    for x, y in [(60, 40), (40, 170), (110, 330), (300, 330), (470, 330), (620, 300), (240, 30), (520, 230), (620, 40), (-60, 100), (-40, 320), (720, 200), (700, 330), (200, 120), (560, 320)]:
        o.append(jtree(x, y, rnd.uniform(0.9, 1.4), rnd.choice(["#2f7a3a", "#2a6a30", "#357f3e"])))
    for x, y in [(80, 300), (460, 40), (280, 160)]:  # dev eğrelti
        o.append("".join(f'<path d="M{x} {y} q{dx} -18 {dx*1.8:.0f} -6" fill="none" stroke="#6ab84a" stroke-width="4"/>' for dx in (-14, -7, 7, 14)))
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


# ------------------------------------------------------------------ L29 · VOLKAN ZİRVESİ
L29_A = "M650 80 H500 V250 H340 V110 H180 V270 H60"
L29_B = "M260 372 V270 H180"


def level29_bg():
    rnd = random.Random(2929)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#4a3a3a" stroke="none"/>']
    for _ in range(40):
        x, y = rnd.uniform(X0, 740), rnd.uniform(0, 360)
        o.append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rnd.uniform(20, 50):.0f}" ry="{rnd.uniform(8, 18):.0f}" fill="{rnd.choice(["#3a2e2e", "#564444", "#5a4038"])}" stroke="none"/>')
    # lav nehirleri (yolların arasından)
    for d in ["M-120 20 C40 40 120 10 220 40", "M560 360 C580 320 600 300 740 290", "M-120 180 C-40 200 0 220 40 200", "M420 -20 C440 30 400 60 420 90"]:
        o.append(path(d, 30, OL) + path(d, 24, "#ff6a1a") + path(d, 10, "#ffd34a"))
    lay = ((40, OL), (34, "#5e5050"), (28, "#766462"))
    for d in (L29_A, L29_B):
        o.append(road(d, lay) + path(d, 2, "#4a3c3c", extra='stroke-dasharray="5 10"'))
    o.append(_ext_roads([f"M626 80 H{R}"], lay) + _ext_roads(["M260 372 V430"], lay))
    for x, y in [(420, 250), (180, 200)]:  # lav fışkırma çatlakları
        o.append(f'<ellipse cx="{x}" cy="{y}" rx="20" ry="9" fill="#ff6a1a" stroke-width="3"/><ellipse cx="{x}" cy="{y}" rx="10" ry="4" fill="#ffd34a" stroke="none"/>')
    for x, y in [(560, 140), (540, 240), (300, 220)]:  # lav kenarı yuvaları
        o.append(f'<ellipse cx="{x}" cy="{y}" rx="26" ry="9" fill="#ff8a3a" opacity=".45" stroke="none"/>')
    for x, y in [(620, 200), (700, 120), (-60, 120), (-40, 330), (100, 40), (360, 330)]:  # bazalt sütunlar
        o.append(f'<path d="M{x-16} {y+24} V{y-26} L{x-6} {y-34} L{x+6} {y-30} L{x+16} {y-36} V{y+24} Z" fill="#2e2a30" stroke-width="3.5"/>'
                 f'<path d="M{x-6} {y-34} V{y+24} M{x+6} {y-30} V{y+24}" stroke="#4a4450" stroke-width="2.5"/>')
    o.append('<path d="M640 -10 L700 -60 L760 -10 Z" fill="#3a2e2e" stroke-width="4"/>')
    for _ in range(50):
        o.append(f'<circle cx="{rnd.uniform(X0, 740):.0f}" cy="{rnd.uniform(0, 360):.0f}" r="1.6" fill="#ffb040" stroke="none" opacity=".7"/>')
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


# ------------------------------------------------------------------ L30 · BÜYÜK FİNAL: YUVA ADASI
L30_A = "M-10 90 H120 V270 H250 V180 H290"
L30_B = "M650 90 H520 V270 H390 V180 H350"


def palm(x, y, s=1.0):
    return (f'<path d="M{x} {y} q{4*s:.0f} -{20*s:.0f} 0 -{40*s:.0f}" fill="none" stroke="#8a5a2b" stroke-width="{6*s:.0f}"/>'
            + "".join(f'<path d="M{x} {y-40*s:.0f} q{dx*s:.0f} -{10*s:.0f} {dx*1.8*s:.0f} {6*s:.0f}" fill="none" stroke="#3a8a3a" stroke-width="{6*s:.0f}" stroke-linecap="round"/>' for dx in (-14, -8, 8, 14)))


def level30_bg():
    rnd = random.Random(3030)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#3aa0c8" stroke="none"/>']
    for _ in range(50):
        x, y = rnd.uniform(X0, 740), rnd.uniform(0, 360)
        o.append(f'<path d="M{x:.0f} {y:.0f} q10 -5 20 0 t20 0" fill="none" stroke="#8ad8f0" stroke-width="2.5" opacity=".7"/>')
    # ada: kum kenarı ve çimen
    o.append(f'<path d="M{X0} 30 H{R} V300 Q560 312 470 300 Q400 290 320 300 Q240 290 170 300 Q80 312 {X0} 300 Z" fill="#f2dca0" stroke-width="5"/>')
    o.append(f'<path d="M{X0} 44 H{R} V284 Q560 294 470 284 Q400 276 320 286 Q240 276 170 284 Q80 294 {X0} 284 Z" fill="#6aac4a" stroke="none"/>')
    for _ in range(160):
        o.append(f'<circle cx="{rnd.uniform(X0, 740):.0f}" cy="{rnd.uniform(50, 280):.0f}" r="{rnd.choice([2, 3])}" fill="{rnd.choice(["#5a9a40", "#7abc58"])}" stroke="none"/>')
    lay = ((40, OL), (34, "#a87a48"), (28, "#c89a62"))
    for d in (L30_A, L30_B):
        o.append(road(d, lay) + path(d, 2, "#8a5e34", extra='stroke-dasharray="5 10"'))
    o.append(_ext_roads([f"M{X0} 90 H14"], lay) + _ext_roads([f"M626 90 H{R}"], lay))
    for d in ["M120 372 C140 340 170 310 185 290", "M520 372 C500 340 470 310 455 290"]:  # tekne rotaları
        o.append(path(d, 2.5, "#e8f8ff", extra='stroke-dasharray="6 9" opacity=".75"'))
    # yuva tepesi ve kaya
    o.append('<ellipse cx="320" cy="186" rx="60" ry="26" fill="#8ac864" stroke-width="4"/>')
    o.append('<path d="M296 110 Q300 76 320 72 Q342 74 346 110 Z" fill="#9a8a7a" stroke-width="4"/><path d="M308 96 Q320 88 332 96" fill="none" stroke="#7a6a5a" stroke-width="3"/>')
    for x, y in [(40, 160), (200, 60), (440, 60), (600, 180), (360, 270), (160, 250), (-60, 200), (700, 200), (600, 50), (40, 50)]:
        o.append(palm(x, y, rnd.uniform(0.9, 1.2)))
    for x, y in [(80, 200), (560, 290), (250, 290)]:
        o.append(f'<circle cx="{x}" cy="{y}" r="8" fill="#f2a0c8" stroke-width="2.5"/><circle cx="{x}" cy="{y}" r="3" fill="#ffd34a" stroke="none"/>')
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


def write_all():
    bg = ROOT / "art" / "backgrounds"
    for k, f in [("level27_bg", level27_bg), ("level28_bg", level28_bg), ("level29_bg", level29_bg), ("level30_bg", level30_bg)]:
        (bg / f"{k}.svg").write_text(widen(f()), encoding="utf-8")
    print("Level 27-30 arka planları yazıldı")


if __name__ == "__main__":
    write_all()
