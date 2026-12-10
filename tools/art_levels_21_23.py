"""Dino Defence — 3. Perde paket 1 arka planları: 21 Kurt Ormanı, 22 Çoban Yaylası, 23 Kartal Kayalıkları.

Yollar src/game/levels/act*.js'deki LEVELS rotalarıyla birebir aynı çizilir. Çalıştır: python3 tools/art_levels_21_23.py
"""
import random

from art_source import ROOT, OL, svg, widen, MARG, _ext_roads
from art_levels_7_10 import X0, FULLW, path, sh_ellipse, pine

R = 640 + MARG + 10


def road(d, layers):
    return "".join(path(d, w, c) for w, c in layers)


# ------------------------------------------------------------------ L21 · KURT ORMANI (dolunay gecesi)
L21_A = "M-10 90 H160 V250 H330 V110 H480 V230 H560"
L21_B = "M250 372 V250"


def _torch(x, y):
    return (f'<rect x="{x-4}" y="{y-30}" width="8" height="34" fill="#6e4620" stroke-width="3"/>'
            f'<circle cx="{x}" cy="{y-40}" r="26" fill="#ffd36a" opacity=".22" stroke="none"/>'
            f'<path d="M{x-9} {y-30} Q{x-10} {y-46} {x} {y-56} Q{x+10} {y-46} {x+9} {y-30} Z" fill="#ff8a2a" stroke-width="3"/>'
            f'<path d="M{x-4} {y-32} Q{x-4} {y-42} {x} {y-48} Q{x+4} {y-42} {x+4} {y-32} Z" fill="#ffe08a" stroke="none"/>')


def level21_bg():
    rnd = random.Random(2121)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#2e4a3a" stroke="none"/>']
    for _ in range(240):
        x, y = rnd.uniform(X0, 750), rnd.uniform(0, 360)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([1.5, 2, 3])}" fill="{rnd.choice(["#355a44", "#28402f", "#3d6248"])}" stroke="none"/>')
    # dolunay ve ışık
    o.append('<circle cx="600" cy="40" r="60" fill="#fff6c8" opacity=".12" stroke="none"/><circle cx="600" cy="40" r="26" fill="#fff6d8" stroke-width="3"/>'
             '<circle cx="592" cy="34" r="5" fill="#e8dcb0" stroke="none"/><circle cx="608" cy="48" r="4" fill="#e8dcb0" stroke="none"/>')
    for d in (L21_A, L21_B):
        o.append(road(d, ((40, OL), (34, "#6e5a42"), (28, "#8a7254"))) + path(d, 2, "#5a4a36", extra='stroke-dasharray="5 10"'))
    o.append(_ext_roads([f"M{X0} 90 H14"], ((40, OL), (34, "#6e5a42"), (28, "#8a7254"))))
    o.append(_ext_roads(["M250 372 V420"], ((40, OL), (34, "#6e5a42"), (28, "#8a7254"))))
    trees = [(30, 40), (90, 330), (20, 190), (230, 60), (400, 40), (540, 110), (620, 300), (390, 330), (200, 330), (440, 190), (110, 170),
             (-60, 120), (-40, 300), (700, 200), (720, 60), (680, 330), (300, 190), (560, 330), (-70, 30)]
    for x, y in sorted(trees, key=lambda t: t[1]):
        o.append(pine(x, y + 20, rnd.uniform(1.0, 1.4), c=rnd.choice(["#1f3d2c", "#24452f", "#2a4a34"])))
    o.append(_torch(240, 190) + _torch(420, 180))
    for _ in range(14):  # ateş böcekleri
        o.append(f'<circle cx="{rnd.uniform(X0, 740):.0f}" cy="{rnd.uniform(20, 340):.0f}" r="2.2" fill="#fff3a0" stroke="none" opacity=".85"/>')
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


# ------------------------------------------------------------------ L22 · ÇOBAN YAYLASI
L22_A = "M650 80 H480 V230 H320 V100 H160 V260 H70"
L22_B = "M400 372 V230"


def _bell(x, y):
    return (f'<path d="M{x-18} {y-46} H{x+18}" stroke="#6e4620" stroke-width="6"/><path d="M{x-14} {y-46} V{y+4} M{x+14} {y-46} V{y+4}" stroke="#6e4620" stroke-width="5"/>'
            f'<path d="M{x-11} {y-14} Q{x-11} {y-40} {x} {y-40} Q{x+11} {y-40} {x+11} {y-14} L{x+14} {y-10} H{x-14} Z" fill="#f2c040" stroke-width="3"/>'
            f'<circle cx="{x}" cy="{y-6}" r="3.5" fill="#b07a10" stroke-width="2"/>')


def _sheep(x, y):
    return (f'<ellipse cx="{x}" cy="{y}" rx="9" ry="6" fill="#fffaf0" stroke-width="2"/><circle cx="{x-9}" cy="{y-2}" r="3.5" fill="#2a1a12" stroke="none"/>')


def level22_bg():
    rnd = random.Random(2222)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#8cc35a" stroke="none"/>']
    # uzak dağlar (üst şerit)
    o.append(f'<path d="M{X0} 40 L-20 8 L60 30 L150 0 L240 34 L330 6 L430 30 L520 4 L620 28 L{R} 10 L{R} 0 L{X0} 0 Z" fill="#9ab8d0" stroke-width="3"/>'
             '<path d="M140 2 L150 0 L162 6 Z M320 8 L330 6 L342 12 Z M510 6 L520 4 L532 10 Z" fill="#fff" stroke="none"/>')
    for _ in range(220):
        x, y = rnd.uniform(X0, 750), rnd.uniform(40, 360)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([1.5, 2])}" fill="{rnd.choice(["#7aae4a", "#9ad068", "#f2e06a", "#ffffff"])}" stroke="none" opacity=".8"/>')
    for d in (L22_A, L22_B):
        o.append(road(d, ((40, OL), (34, "#c8a46a"), (28, "#dcbc84"))) + path(d, 2, "#a88450", extra='stroke-dasharray="5 10"'))
    o.append(_ext_roads([f"M626 80 H{R}"], ((40, OL), (34, "#c8a46a"), (28, "#dcbc84"))))
    o.append(_ext_roads(["M400 372 V420"], ((40, OL), (34, "#c8a46a"), (28, "#dcbc84"))))
    # çoban kulübesi, çit
    o.append(f'<rect x="20" y="300" width="60" height="40" fill="#b07a48" stroke-width="3.5"/><path d="M14 302 L50 276 L86 302 Z" fill="#8a3a2a" stroke-width="3.5"/>'
             f'<rect x="42" y="316" width="14" height="24" fill="#5a3a20" stroke-width="2.5"/>')
    for x0, y0, x1 in [(500, 300, 620), (200, 40, 300), (-60, 160, 40)]:
        o.append(f'<path d="M{x0} {y0} H{x1} M{x0} {y0+10} H{x1}" stroke="#8a5a2b" stroke-width="4"/>'
                 + "".join(f'<path d="M{x} {y0-6} V{y0+16}" stroke="#6e4620" stroke-width="5"/>' for x in range(x0, x1 + 1, 30)))
    for x, y in [(560, 330), (580, 320), (600, 334), (250, 60), (270, 66), (-30, 180), (0, 176)]:
        o.append(_sheep(x, y))
    for x, y in [(110, 150), (600, 180), (230, 330), (420, 50), (700, 280), (-50, 300)]:
        o.append(pine(x, y, 1.0, c="#3f7a3a"))
    o.append(_bell(400, 175) + _bell(240, 200))
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


# ------------------------------------------------------------------ L23 · KARTAL KAYALIKLARI
L23_A = "M-10 290 H140 V160 H300 V280 H460 V140 H560"


def _crag(x, y, w, h, c="#9a8a78"):
    return (f'<path d="M{x} {y} L{x+w*.15:.0f} {y-h} L{x+w*.45:.0f} {y-h*1.15:.0f} L{x+w*.8:.0f} {y-h*.9:.0f} L{x+w} {y} Z" fill="{c}" stroke-width="4"/>'
            f'<path d="M{x+w*.3:.0f} {y-h*.8:.0f} L{x+w*.38:.0f} {y-h*.3:.0f} M{x+w*.62:.0f} {y-h:.0f} L{x+w*.66:.0f} {y-h*.5:.0f}" stroke="#6e6052" stroke-width="3"/>')


def _nest(x, y):
    return (f'<ellipse cx="{x}" cy="{y}" rx="22" ry="8" fill="#8a5a2b" stroke-width="3"/>'
            f'<path d="M{x-20} {y-2} L{x-28} {y-8} M{x+20} {y-2} L{x+28} {y-8}" stroke="#6e4620" stroke-width="3"/>')


def level23_bg():
    rnd = random.Random(2323)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#c8b89a" stroke="none"/>']
    for _ in range(220):
        x, y = rnd.uniform(X0, 750), rnd.uniform(0, 360)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([1.5, 2, 3])}" fill="{rnd.choice(["#b8a688", "#d4c4a6", "#a8987a"])}" stroke="none"/>')
    # derin vadi (sağ alt) ve bulutlar
    o.append(f'<path d="M500 372 Q520 300 600 290 Q660 300 {R} 280 V372 Z" fill="#8ab8d8" stroke-width="4"/>')
    for cx, cy in [(560, 330), (640, 320)]:
        o.append("".join(f'<circle cx="{cx+dx}" cy="{cy+dy}" r="{r}" fill="#fff" stroke="none" opacity=".85"/>' for dx, dy, r in [(-14, 0, 10), (0, -6, 13), (14, 0, 10)]))
    o.append(road(L23_A, ((40, OL), (34, "#9a8a72"), (28, "#b4a284"))) + path(L23_A, 2, "#7e6e58", extra='stroke-dasharray="5 10"'))
    o.append(_ext_roads([f"M{X0} 290 H14"], ((40, OL), (34, "#9a8a72"), (28, "#b4a284"))))
    for x, y, w, h in [(10, 140, 90, 70), (200, 120, 70, 60), (360, 230, 70, 70), (380, 110, 60, 80), (500, 90, 70, 70), (180, 350, 90, 50),
                       (-80, 220, 90, 70), (680, 160, 90, 90), (40, 360, 80, 40), (600, 250, 50, 40)]:
        o.append(sh_ellipse(x + w / 2 + 6, y + 3, w * .55, 6, .25) + _crag(x, y, w, h))
    for x, y in [(235, 66), (410, 36), (40, 74), (540, 24)]:  # kartal yuvaları (çatı yuvaları)
        o.append(_nest(x, y))
    for _ in range(8):
        x, y = rnd.uniform(X0, 720), rnd.uniform(20, 340)
        o.append(f'<path d="M{x:.0f} {y:.0f} q20 -8 40 0 t40 0" fill="none" stroke="#fff" stroke-width="2.5" opacity=".6"/>')
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


def write_all():
    bg = ROOT / "art" / "backgrounds"
    for k, f in [("level21_bg", level21_bg), ("level22_bg", level22_bg), ("level23_bg", level23_bg)]:
        (bg / f"{k}.svg").write_text(widen(f()), encoding="utf-8")
    print("Level 21-23 arka planları yazıldı")


if __name__ == "__main__":
    write_all()
