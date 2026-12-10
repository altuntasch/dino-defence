"""Dino Defence — 2. Perde paket 3 arka planları: 17 Mantar Ormanı, 18 Yüzen Adalar, 19 Kristal Mağaralar, 20 Ateş Dağı Demirhanesi.

Yollar src/game/levels/act*.js'deki LEVELS rotalarıyla birebir aynı çizilir. Çalıştır:
  python3 tools/art_levels_17_20.py  (sonra arka planı webp'ye çevir)
"""
import random

from art_source import ROOT, OL, svg, widen, MARG, _ext_roads
from art_levels_7_10 import X0, FULLW, path, sh_ellipse

R = 640 + MARG + 10


def road(d, layers):
    return "".join(path(d, w, c) for w, c in layers)


# ------------------------------------------------------------------ L17 · MANTAR ORMANI
L17_A = "M-10 80 H140 V260 H320 V120 H470 V250 H560"
L17_B = "M380 372 V250 H470"


def _shroom(x, y, s=1.0, cap="#d8423a", dots="#fffaf0", stem="#f2e6c8"):
    w, h = 26 * s, 30 * s
    o = [sh_ellipse(x + 6 * s, y + 2, w * .9, 6 * s, .25),
         f'<path d="M{x-7*s:.1f} {y} Q{x-9*s:.1f} {y-h*.6:.1f} {x-6*s:.1f} {y-h:.1f} L{x+6*s:.1f} {y-h:.1f} Q{x+9*s:.1f} {y-h*.6:.1f} {x+7*s:.1f} {y} Z" fill="{stem}" stroke-width="3"/>',
         f'<path d="M{x-w:.1f} {y-h+2*s:.1f} Q{x-w:.1f} {y-h-w*.9:.1f} {x:.1f} {y-h-w*.9:.1f} Q{x+w:.1f} {y-h-w*.9:.1f} {x+w:.1f} {y-h+2*s:.1f} Z" fill="{cap}" stroke-width="3.5"/>']
    for dx, dy, r in [(-12, -12, 4), (4, -20, 5), (14, -8, 3.5), (-2, -6, 3)]:
        o.append(f'<circle cx="{x+dx*s:.1f}" cy="{y-h+dy*s:.1f}" r="{r*s:.1f}" fill="{dots}" stroke="none"/>')
    return "".join(o)


def _glow(x, y, c="#9af0ff"):
    return (f'<circle cx="{x}" cy="{y}" r="9" fill="{c}" opacity=".25" stroke="none"/>'
            f'<path d="M{x-2} {y+4} V{y} M{x+3} {y+5} V{y+1}" stroke="#e8f6ff" stroke-width="2.5"/>'
            f'<ellipse cx="{x-2}" cy="{y-1}" rx="4" ry="3" fill="{c}" stroke-width="1.5"/><ellipse cx="{x+3}" cy="{y}" rx="3.5" ry="2.5" fill="{c}" stroke-width="1.5"/>')


def _bounce(x, y):  # zıplatan dev mantar (dokunulan nesne): yol kenarında, mor
    return _shroom(x, y, 1.15, cap="#9a5ad0", dots="#f0c8ff")


def level17_bg():
    rnd = random.Random(1717)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#3f6a3a" stroke="none"/>']
    for _ in range(260):
        x, y = rnd.uniform(X0, 750), rnd.uniform(0, 360)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([1.5, 2, 3])}" fill="{rnd.choice(["#4f7a46", "#355e32", "#5a8a4a"])}" stroke="none" opacity=".8"/>')
    for _ in range(18):  # yosun lekeleri
        x, y = rnd.uniform(X0, 740), rnd.uniform(10, 350)
        o.append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rnd.uniform(20, 46):.0f}" ry="{rnd.uniform(8, 16):.0f}" fill="#4d7f42" stroke="none" opacity=".7"/>')
    for d in (L17_A, L17_B):
        o.append(road(d, ((40, OL), (34, "#8a6a48"), (28, "#a8845a"))) + path(d, 2, "#6e5236", extra='stroke-dasharray="5 10"'))
    o.append(_ext_roads([f"M{X0} 80 H14"], ((40, OL), (34, "#8a6a48"), (28, "#a8845a"))))
    o.append(_ext_roads(["M380 372 V420"], ((40, OL), (34, "#8a6a48"), (28, "#a8845a"))))
    big = [(40, 330, 1.6), (90, 30, 1.2), (250, 40, 1.1), (560, 60, 1.4), (620, 340, 1.3), (-50, 200, 1.5), (700, 160, 1.4), (-60, 60, 1.1),
           (720, 320, 1.2), (180, 350, .9), (420, 360, 1.0), (330, 30, .9)]
    for x, y, s in sorted(big, key=lambda t: t[1]):
        o.append(_shroom(x, y, s, cap=rnd.choice(["#d8423a", "#e0752e", "#c03a5a"])))
    for x, y in [(200, 150), (270, 190), (420, 90), (540, 120), (100, 230), (300, 330), (510, 300), (60, 120), (600, 200), (360, 180)]:
        o.append(_glow(x, y, rnd.choice(["#9af0ff", "#c8a0ff", "#b0ffb0"])))
    o.append(_bounce(200, 248) + _bounce(486, 190))
    # dev mantar (Pteranodon yuvası)
    o.append(_shroom(80, 318, 1.9, cap="#e0a030", dots="#fff4c8"))
    # uyku sporu mantarları (mor duman)
    for x, y in [(310, 200), (520, 210)]:
        o.append(f'<circle cx="{x}" cy="{y}" r="34" fill="#c8a0ff" opacity=".18" stroke="none"/>' + _shroom(x, y + 14, .8, cap="#7a4ab0", dots="#e0c8ff"))
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


# ------------------------------------------------------------------ L18 · YÜZEN ADALAR
L18_A = "M-10 180 H120 V100 H280 V240 H420 V120 H560"


def _island(x, y, rx, ry, rnd):
    o = [f'<path d="M{x-rx} {y} Q{x-rx*.6:.0f} {y+ry*2.2:.0f} {x} {y+ry*3:.0f} Q{x+rx*.6:.0f} {y+ry*2.2:.0f} {x+rx} {y} Z" fill="#8a7a6a" stroke-width="4"/>',
         f'<path d="M{x-rx*.5:.0f} {y+ry*.8:.0f} L{x-rx*.3:.0f} {y+ry*1.8:.0f} M{x+rx*.3:.0f} {y+ry:.0f} L{x+rx*.2:.0f} {y+ry*2:.0f}" stroke="#6a5a4a" stroke-width="3"/>',
         f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="#7ac060" stroke-width="4"/>',
         f'<ellipse cx="{x-rx*.3:.0f}" cy="{y-ry*.35:.0f}" rx="{rx*.45:.0f}" ry="{ry*.3:.0f}" fill="#9ad878" stroke="none"/>']
    for _ in range(int(rx / 12)):
        tx, ty = x + rnd.uniform(-rx * .7, rx * .7), y + rnd.uniform(-ry * .5, ry * .4)
        o.append(f'<path d="M{tx:.0f} {ty:.0f} l3 -6 l3 6" fill="none" stroke="#4a8a3a" stroke-width="2"/>')
    return "".join(o)


def _cloud(x, y, s=1.0, op=1):
    return "".join(f'<circle cx="{x+dx*s:.0f}" cy="{y+dy*s:.0f}" r="{r*s:.0f}" fill="#fff" stroke="none" opacity="{op}"/>'
                   for dx, dy, r in [(-22, 2, 14), (-6, -8, 18), (14, -4, 16), (28, 4, 12), (0, 6, 14)])


def _cloud_pad(x, y):  # yuva bulutu (konturlu)
    c = [(-22, 2, 14), (-6, -8, 18), (14, -4, 16), (28, 4, 12), (0, 6, 14)]
    return ("".join(f'<circle cx="{x+dx}" cy="{y+dy}" r="{r}" fill="{OL}" stroke="{OL}" stroke-width="7"/>' for dx, dy, r in c)
            + "".join(f'<circle cx="{x+dx}" cy="{y+dy}" r="{r}" fill="#f4f8ff" stroke="none"/>' for dx, dy, r in c))


def level18_bg():
    rnd = random.Random(1818)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#9fd4f2" stroke="none"/>',
         f'<rect x="{X0}" y="220" width="{FULLW}" height="140" fill="#b8e0f6" stroke="none"/>']
    for _ in range(16):
        o.append(_cloud(rnd.uniform(X0, 740), rnd.uniform(10, 350), rnd.uniform(.7, 1.6), .55))
    # adalar: yolun geçtiği kara parçaları
    for x, y, rx, ry in [(40, 180, 90, 34), (200, 100, 100, 34), (220, 250, 80, 30), (350, 240, 90, 34), (490, 120, 100, 36), (600, 140, 70, 30),
                         (60, 300, 50, 18), (520, 300, 60, 20), (400, 40, 46, 16)]:
        o.append(_island(x, y, rx, ry, rnd))
    # yollar: adalarda toprak, aralarda zincirli tahta köprü
    o.append(road(L18_A, ((36, OL), (30, "#a8845a"), (24, "#c8a070"))))
    o.append(_ext_roads([f"M{X0} 180 H14"], ((36, OL), (30, "#a8845a"), (24, "#c8a070"))))
    for x1, y1, x2, y2 in [(120, 150, 120, 120), (280, 140, 280, 215), (420, 230, 420, 160), (340, 240, 400, 240)]:
        if x1 == x2:
            for yy in range(min(y1, y2), max(y1, y2), 8):
                o.append(f'<rect x="{x1-15}" y="{yy}" width="30" height="6" fill="#b07a48" stroke-width="2"/>')
            o.append(f'<path d="M{x1-17} {y1} V{y2} M{x1+17} {y1} V{y2}" stroke="#5a5a64" stroke-width="3" stroke-dasharray="4 3"/>')
        else:
            for xx in range(min(x1, x2), max(x1, x2), 8):
                o.append(f'<rect x="{xx}" y="{y1-15}" width="6" height="30" fill="#b07a48" stroke-width="2"/>')
            o.append(f'<path d="M{x1} {y1-17} H{x2} M{x1} {y1+17} H{x2}" stroke="#5a5a64" stroke-width="3" stroke-dasharray="4 3"/>')
    for x, y in [(130, 250), (280, 320), (430, 300), (400, 40)]:
        o.append(_cloud_pad(x, y + 8))
    # rüzgâr çizgileri
    for _ in range(10):
        x, y = rnd.uniform(X0, 720), rnd.uniform(20, 340)
        o.append(f'<path d="M{x:.0f} {y:.0f} q20 -8 40 0 t40 0" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"/>')
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


# ------------------------------------------------------------------ L19 · KRİSTAL MAĞARALAR
L19_A = "M650 70 H500 V200 H340 V90 H180 V220 H80"
L19_W = "M650 318 C520 318 360 322 240 318 C200 316 180 300 180 222"


def _crystal(x, y, s=1.0, c="#8fe0f0"):
    return (f'<path d="M{x-8*s:.1f} {y} L{x-10*s:.1f} {y-22*s:.1f} L{x-2*s:.1f} {y-34*s:.1f} L{x+5*s:.1f} {y-20*s:.1f} L{x+4*s:.1f} {y} Z" fill="{c}" stroke-width="3"/>'
            f'<path d="M{x+2*s:.1f} {y} L{x+8*s:.1f} {y-16*s:.1f} L{x+15*s:.1f} {y-12*s:.1f} L{x+12*s:.1f} {y} Z" fill="{c}" stroke-width="3"/>'
            f'<path d="M{x-5*s:.1f} {y-6*s:.1f} L{x-6*s:.1f} {y-22*s:.1f}" stroke="#fff" stroke-width="2.5" opacity=".8"/>')


def level19_bg():
    rnd = random.Random(1919)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#3a3448" stroke="none"/>']
    for _ in range(30):
        x, y = rnd.uniform(X0, 740), rnd.uniform(0, 360)
        o.append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rnd.uniform(18, 50):.0f}" ry="{rnd.uniform(8, 20):.0f}" fill="#443c54" stroke="none"/>')
    for _ in range(200):
        x, y = rnd.uniform(X0, 750), rnd.uniform(0, 360)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([1, 1.5, 2])}" fill="#5a5070" stroke="none"/>')
    # yeraltı nehri
    o.append(f'<path d="M{X0} 300 C200 290 400 300 {R} 296 V350 C400 350 200 345 {X0} 350 Z" fill="#2e6a8a" stroke-width="4"/>')
    for x in range(X0 + 20, 760, 60):
        o.append(f'<path d="M{x} 322 q10 -5 20 0" fill="none" stroke="#8fd8f0" stroke-width="2.5"/>')
    o.append(road(L19_A, ((40, OL), (34, "#6a6078"), (28, "#847a92"))) + path(L19_A, 2, "#a89ab8", extra='stroke-dasharray="5 10"'))
    o.append(_ext_roads([f"M626 70 H{R}"], ((40, OL), (34, "#6a6078"), (28, "#847a92"))))
    o.append(path("M240 318 C200 316 180 300 180 222", 32, OL) + path("M240 318 C200 316 180 300 180 222", 26, "#847a92"))  # nehir iskelesi -> yol
    o.append(f'<rect x="168" y="282" width="26" height="22" fill="#8a6a48" stroke-width="3"/>')
    for x, y, s, c in [(40, 120, 1.4, "#8fe0f0"), (60, 300, 1.0, "#b07aff"), (260, 260, 1.2, "#8fe0f0"), (300, 40, 1.0, "#b07aff"), (420, 210, 1.1, "#8fe0f0"),
                       (600, 180, 1.3, "#b07aff"), (580, 260, 1.0, "#8fe0f0"), (-40, 230, 1.3, "#b07aff"), (700, 140, 1.2, "#8fe0f0"), (460, 30, .9, "#8fe0f0"),
                       (110, 40, 1.0, "#b07aff"), (720, 260, 1.0, "#b07aff"), (-60, 60, 1.1, "#8fe0f0")]:
        o.append(_crystal(x, y, s, c))
    # dokunulan ışık kristalleri (parlak hale)
    for x, y in [(390, 150), (120, 112)]:
        o.append(f'<circle cx="{x}" cy="{y-14}" r="26" fill="#fff6a8" opacity=".25" stroke="none"/>' + _crystal(x, y, 1.3, "#fff6a8"))
    # kristal sütun (Ptera/Quetzal yuvası)
    o.append(f'<path d="M548 262 L552 214 L566 200 L576 216 L574 262 Z" fill="#b07aff" stroke-width="3.5"/><path d="M558 252 L560 216" stroke="#fff" stroke-width="3" opacity=".7"/>')
    # sarkıtlar
    for x in range(X0 + 10, 760, 46):
        h = rnd.uniform(10, 26)
        o.append(f'<path d="M{x-8} 0 L{x:.0f} {h:.0f} L{x+8} 0 Z" fill="#5a5070" stroke-width="3"/>')
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


# ------------------------------------------------------------------ L20 · ATEŞ DAĞI DEMİRHANESİ
L20_A = "M-10 300 H130 V180 H260 V300 H400 V170 H520 V110 H600"
L20_B = "M300 -10 V130 H520"


def _forge(x, y, w=60, h=40):
    return (sh_ellipse(x + w / 2 + 6, y + h + 3, w * .6, 6, .3)
            + f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#6a5a52" stroke-width="3.5"/>'
            + f'<path d="M{x-4} {y} L{x+w/2} {y-18} L{x+w+4} {y} Z" fill="#4a3a34" stroke-width="3.5"/>'
            + f'<rect x="{x+w*.35}" y="{y+h*.45}" width="{w*.3}" height="{h*.55}" fill="#ff9a3a" stroke-width="3"/>'
            + f'<rect x="{x+w*.7}" y="{y-26}" width="10" height="20" fill="#4a3a34" stroke-width="3"/>')


def level20_bg():
    rnd = random.Random(2020)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#4a3a36" stroke="none"/>']
    for _ in range(26):
        x, y = rnd.uniform(X0, 740), rnd.uniform(0, 360)
        o.append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rnd.uniform(20, 50):.0f}" ry="{rnd.uniform(8, 18):.0f}" fill="#56443e" stroke="none"/>')
    # lav kanalları
    for d in ["M-90 230 C0 220 60 250 90 236 S160 140 200 120", "M560 330 C520 300 470 300 440 250 S480 210 470 185", "M650 200 C620 190 600 220 580 250"]:
        o.append(path(d, 18, OL) + path(d, 12, "#ff6a1a") + path(d, 5, "#ffd34a"))
    o.append(road(L20_A, ((40, OL), (34, "#5a5050"), (28, "#706460"))))
    o.append(road(L20_B, ((40, OL), (34, "#5a5050"), (28, "#706460"))))
    o.append(_ext_roads([f"M{X0} 300 H14"], ((40, OL), (34, "#5a5050"), (28, "#706460"))))
    # raylar (maden arabası yolları): A'nın alt kolu ve B'nin üst kolu
    for d in ["M260 300 H400", "M300 130 H520"]:
        o.append(path(d, 18, "#3a2e2a") + path(d, 3, "#c0c8d0", extra='transform="translate(0 -6)"') + path(d, 3, "#c0c8d0", extra='transform="translate(0 6)"'))
    for x in range(266, 400, 14):
        o.append(f'<rect x="{x}" y="290" width="5" height="20" fill="#7a5a3a" stroke="none"/>')
    for x in range(306, 520, 14):
        o.append(f'<rect x="{x}" y="120" width="5" height="20" fill="#7a5a3a" stroke="none"/>')
    for x, y in [(330, 300), (410, 130)]:  # maden arabaları
        o.append(f'<path d="M{x-20} {y-18} H{x+20} L{x+16} {y+4} H{x-16} Z" fill="#7a7a84" stroke-width="3.5"/>'
                 f'<circle cx="{x-10}" cy="{y+6}" r="5" fill="#3a3a40" stroke-width="2.5"/><circle cx="{x+10}" cy="{y+6}" r="5" fill="#3a3a40" stroke-width="2.5"/>'
                 f'<circle cx="{x-6}" cy="{y-20}" r="6" fill="#e8a040" stroke-width="2"/><circle cx="{x+6}" cy="{y-22}" r="5" fill="#a0a0b0" stroke-width="2"/>')
    for x, y in [(20, 40), (180, 320), (600, 300), (-60, 140), (690, 60), (440, 330)]:
        o.append(_forge(x, y))
    # demirhane bacası (uçan yuvası)
    o.append(f'<rect x="108" y="60" width="26" height="50" fill="#6a5a52" stroke-width="3.5"/><rect x="104" y="54" width="34" height="10" fill="#4a3a34" stroke-width="3"/>'
             f'<circle cx="114" cy="42" r="9" fill="#8a8a90" opacity=".7" stroke="none"/><circle cx="126" cy="30" r="7" fill="#8a8a90" opacity=".5" stroke="none"/>')
    for _ in range(40):  # kıvılcımlar
        o.append(f'<circle cx="{rnd.uniform(X0, 740):.0f}" cy="{rnd.uniform(0, 360):.0f}" r="1.6" fill="#ffb040" stroke="none" opacity=".8"/>')
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


def write_all():
    bg = ROOT / "art" / "backgrounds"
    for k, f in [("level17_bg", level17_bg), ("level18_bg", level18_bg), ("level19_bg", level19_bg), ("level20_bg", level20_bg)]:
        (bg / f"{k}.svg").write_text(widen(f()), encoding="utf-8")
    print("Level 17-20 arka planları yazıldı")


if __name__ == "__main__":
    write_all()
