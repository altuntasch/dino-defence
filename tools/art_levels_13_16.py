"""Dino Defence — 2. Perde paket 2 arka planları: 13 Balon Vadisi, 14 Fener Limanı, 15 Yağmur Ormanı, 16 Kuzey Buzulu.

Yollar src/game/levels/act*.js'deki LEVELS rotalarıyla birebir aynı çizilir. Çalıştır:
  python3 tools/art_levels_13_16.py && node tools/render-backgrounds.cjs
"""
import math
import random

from art_source import ROOT, OL, svg, widen, MARG, _palm, _ext_roads
from art_levels_7_10 import X0, FULLW, path, sh_ellipse, pine

R = 640 + MARG + 10  # sağ kenar (geniş ekran dahil)


def road(d, layers):
    return "".join(path(d, w, c) for w, c in layers)


# ------------------------------------------------------------------ L13 · BALON VADİSİ
L13_A = "M-10 120 H120 V230 H260 V170 H380 V250 H520 V200 H560"
L13_B = "M300 -10 V100 H380 V170"


def _chimney(x, y, s=1.0, cap="#8a5a3a", body="#e8c8a0"):
    """Peri bacası: koni gövde + mantar şapka + pencere oyukları."""
    h, w = 54 * s, 18 * s
    o = [sh_ellipse(x + 6, y + 2, w * 1.3, 5 * s, .2),
         f'<path d="M{x-w:.1f} {y} Q{x-w*.5:.1f} {y-h*.6:.1f} {x-w*.35:.1f} {y-h:.1f} L{x+w*.35:.1f} {y-h:.1f} Q{x+w*.5:.1f} {y-h*.6:.1f} {x+w:.1f} {y} Z" fill="{body}" stroke-width="3"/>',
         f'<path d="M{x-w*.15:.1f} {y-h*.9:.1f} Q{x:.1f} {y-h*.5:.1f} {x+w*.2:.1f} {y-h*.1:.1f}" fill="none" stroke="#d4a878" stroke-width="2"/>',
         f'<ellipse cx="{x}" cy="{y-h:.1f}" rx="{w*.75:.1f}" ry="{8*s:.1f}" fill="{cap}" stroke-width="3"/>',
         f'<path d="M{x-4*s:.1f} {y-h*.45:.1f} v{-8*s:.1f} a{4*s:.1f} {4*s:.1f} 0 0 1 {8*s:.1f} 0 v{8*s:.1f} Z" fill="#5a3a24" stroke-width="2"/>']
    return "".join(o)


def _balloon(x, y, r, c1, c2):
    o = [f'<path d="M{x-r*.45:.1f} {y+r*.8:.1f} L{x-r*.25:.1f} {y+r*1.5:.1f} M{x+r*.45:.1f} {y+r*.8:.1f} L{x+r*.25:.1f} {y+r*1.5:.1f}" stroke="{OL}" stroke-width="1.5"/>',
         f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c1}" stroke-width="2.5"/>']
    for k in (-1, 1):
        o.append(f'<path d="M{x} {y-r} Q{x+k*r*.6:.1f} {y} {x} {y+r}" fill="none" stroke="{c2}" stroke-width="{r*.3:.1f}"/>')
    o.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke-width="2.5"/>'
             f'<rect x="{x-r*.3:.1f}" y="{y+r*1.5:.1f}" width="{r*.6:.1f}" height="{r*.4:.1f}" fill="#8a5a2a" stroke-width="2"/>')
    return "".join(o)


def level13_bg():
    rnd = random.Random(1313)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#f0cfa6" stroke="none"/>']
    for _ in range(300):
        x, y = rnd.uniform(X0, 750), rnd.uniform(0, 360)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([1, 1.5, 2])}" fill="#d9b088" stroke="none" opacity=".6"/>')
    for _ in range(14):  # yumuşak vadi tepeleri
        x, y = rnd.uniform(X0, 740), rnd.uniform(20, 350)
        w = rnd.uniform(40, 80)
        o.append(f'<path d="M{x-w:.0f} {y:.0f} Q{x:.0f} {y-w*.4:.0f} {x+w:.0f} {y:.0f}" fill="#f6dcba" stroke="none"/>')
    for x, y in [(160, 60), (40, 30), (220, 330), (600, 330), (420, 40), (460, 330)]:  # üzüm bağları
        for k in range(4):
            o.append(f'<path d="M{x-24} {y+k*7} H{x+24}" stroke="#7a9a4a" stroke-width="4" stroke-dasharray="4 4"/>')
    for d in (L13_A, L13_B):
        o.append(road(d, ((40, OL), (34, "#d9a878"), (28, "#e8bc8c"))) + path(d, 2, "#c08a5a", extra='stroke-dasharray="6 9"'))
    o.append(_ext_roads([f"M{X0} 120 H14"], ((40, OL), (34, "#d9a878"), (28, "#e8bc8c"))))
    chims = [(60, 300, 1.2), (100, 70, 1.0), (210, 110, .9), (240, 70, 1.4), (190, 170, 1.0), (450, 210, 1.1), (330, 300, .9), (470, 140, .8),
             (600, 70, 1.2), (620, 150, .9), (520, 320, 1.0), (-60, 200, 1.3), (-40, 80, 1.0), (700, 200, 1.2), (690, 60, 1.0), (-70, 320, 1.1), (720, 320, 1.0), (400, 320, .8)]
    for x, y, s in sorted(chims, key=lambda t: t[1]):
        o.append(_chimney(x, y + 20 * s, s))
    for x, y, r, c1, c2 in [(140, 26, 14, "#e04a3a", "#f2c040"), (390, 18, 11, "#4a90d9", "#fffaf0"), (560, 30, 16, "#f2c040", "#e0752e"),
                             (-30, 40, 12, "#9a6ad0", "#f0c8f0"), (700, 120, 13, "#3fa06a", "#f2e6a0"), (300, 330, 9, "#e0752e", "#fffaf0")]:
        o.append(_balloon(x, y, r, c1, c2))
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


# ------------------------------------------------------------------ L14 · FENER LİMANI
L14_A = "M-10 80 H200 V200 H360 V120 H480 V250 H560"
L14_B = "M260 372 V300 H360 V200"
SEA_Y = 318


def _tower(x, y, w, h, c, rnd):
    o = [sh_ellipse(x + w / 2 + 6, y + h + 3, w * .6, 5, .2), f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}" stroke-width="3.5"/>',
         f'<rect x="{x}" y="{y}" width="{w}" height="6" fill="#5a6474" stroke-width="2.5"/>']
    for r in range(int((h - 14) // 12)):
        for k in range(int((w - 6) // 10)):
            if rnd.random() < .82:
                o.append(f'<rect x="{x+5+k*10}" y="{y+12+r*12}" width="6" height="7" fill="{"#ffe8a0" if rnd.random() < .3 else "#8fb4d8"}" stroke="none"/>')
    return "".join(o)


def _statue(x, y):
    return (f'<ellipse cx="{x}" cy="{y+6}" rx="30" ry="12" fill="#8a8f7a" stroke-width="3"/>'
            f'<rect x="{x-12}" y="{y-22}" width="24" height="28" fill="#a8b0a0" stroke-width="3"/>'
            f'<path d="M{x-9} {y-22} L{x-7} {y-58} L{x+7} {y-58} L{x+9} {y-22} Z" fill="#6fb5a0" stroke-width="3"/>'
            f'<circle cx="{x}" cy="{y-64}" r="7" fill="#6fb5a0" stroke-width="3"/>'
            f'<path d="M{x-8} {y-70} L{x-10} {y-78} M{x} {y-71} L{x} {y-80} M{x+8} {y-70} L{x+10} {y-78}" stroke="#6fb5a0" stroke-width="3"/>'
            f'<path d="M{x+7} {y-52} L{x+14} {y-84}" stroke="#6fb5a0" stroke-width="5"/>'
            f'<path d="M{x+9} {y-88} q5 -10 10 0 q-5 4 -10 0" fill="#ffb43a" stroke-width="2"/>')


def _taxi(x, y, rot=0):
    return (f'<g transform="rotate({rot} {x} {y})"><rect x="{x-9}" y="{y-5}" width="18" height="10" rx="3" fill="#f2c040" stroke-width="2"/>'
            f'<rect x="{x-3}" y="{y-4}" width="6" height="8" fill="#5a6474" stroke="none"/><rect x="{x-2}" y="{y-8}" width="4" height="3" fill="#fffaf0" stroke-width="1"/></g>')


def level14_bg():
    rnd = random.Random(1414)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#b8bcc4" stroke="none"/>']
    for _ in range(200):
        x, y = rnd.uniform(X0, 750), rnd.uniform(0, SEA_Y)
        o.append(f'<rect x="{x:.0f}" y="{y:.0f}" width="12" height="7" fill="#a8acb4" stroke="none" opacity=".7"/>')
    # deniz (liman)
    o.append(f'<rect x="{X0}" y="{SEA_Y}" width="{FULLW}" height="{372-SEA_Y}" fill="#3a7fa8" stroke="none"/>'
             f'<path d="M{X0} {SEA_Y} H{R}" stroke="{OL}" stroke-width="4"/><path d="M{X0} {SEA_Y+3} H{R}" stroke="#7fb8d8" stroke-width="3"/>')
    for _ in range(26):
        x, y = rnd.uniform(X0, 740), rnd.uniform(SEA_Y + 10, 356)
        o.append(f'<path d="M{x:.0f} {y:.0f} q6 -4 12 0 q6 4 12 0" fill="none" stroke="#bfe3f5" stroke-width="2" opacity=".7"/>')
    # park
    o.append(f'<rect x="230" y="216" width="110" height="70" rx="8" fill="#7fae5a" stroke-width="3"/>')
    for x, y in [(250, 236), (280, 266), (320, 240), (300, 226)]:
        o.append(f'<circle cx="{x}" cy="{y}" r="10" fill="#4f8f3a" stroke-width="2.5"/>')
    # gökdelenler (yol dışı)
    for x, y, w, h in [(10, 110, 60, 80), (80, 100, 50, 90), (220, 20, 50, 80), (280, 10, 60, 90), (390, 0, 70, 100), (500, 20, 50, 80),
                       (570, 60, 60, 110), (390, 150, 60, 70), (10, 220, 70, 80), (120, 220, 60, 80), (400, 270, 50, 40), (590, 270, 40, 40),
                       (-90, 20, 70, 120), (-90, 170, 70, 120), (660, 10, 70, 120), (660, 160, 70, 140), (120, 10, 60, 50)]:
        o.append(_tower(x, y, w, h, rnd.choice(["#d8d0c4", "#c8b8a8", "#a8b4c4", "#d4c4b0", "#b0a8a0"]), rnd))
    ASPH = ((44, "#d7d0c2"), (34, OL), (30, "#4a4d52"))
    for d in (L14_A, L14_B):
        o.append(road(d, ASPH) + path(d, 2, "#f2c040", extra='stroke-dasharray="10 9"'))
    o.append(_ext_roads([f"M{X0} 80 H14"], ASPH, dash="#f2c040"))
    for x, y, r in [(90, 80, 0), (300, 200, 0), (480, 180, 90), (520, 250, 0), (200, 140, 90)]:
        o.append(_taxi(x, y, r))
    # meşaleli heykel adası + iskele
    o.append(f'<ellipse cx="70" cy="{SEA_Y+18}" rx="44" ry="16" fill="#9aa08a" stroke-width="3"/>' + _statue(70, SEA_Y + 14))
    o.append(f'<rect x="236" y="{SEA_Y-6}" width="48" height="20" fill="#8a6a4a" stroke-width="3"/>')
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


# ------------------------------------------------------------------ L15 · YAĞMUR ORMANI
L15_A = "M-10 300 H140 V200 H260 V280 H400 V180 H520 V100 H580"
L15_B = "M200 -10 V90 H320 V180 H400"
RIVER = "M760 320 C640 330 560 320 520 300 C490 280 470 240 470 200 L470 186"


def _leaf(x, y, s, rot, c):
    return (f'<g transform="rotate({rot} {x} {y})"><path d="M{x} {y} Q{x+14*s:.1f} {y-14*s:.1f} {x+30*s:.1f} {y} Q{x+14*s:.1f} {y+12*s:.1f} {x} {y} Z" fill="{c}" stroke-width="2.5"/>'
            f'<path d="M{x} {y} H{x+28*s:.1f}" stroke="#2f5a2a" stroke-width="1.5"/></g>')


def level15_bg():
    rnd = random.Random(1515)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#4f8a3a" stroke="none"/>']
    for _ in range(260):
        x, y = rnd.uniform(X0, 750), rnd.uniform(0, 360)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([2, 3, 4])}" fill="#5f9a48" stroke="none" opacity=".7"/>')
    o.append(path(RIVER, 64, "#3f6a2f") + path(RIVER, 54, OL) + path(RIVER, 48, "#5a9a8a") + path(RIVER, 20, "#7ab8a8", extra='opacity=".7"'))
    for d in (L15_A, L15_B):
        o.append(road(d, ((40, OL), (34, "#8a6a3a"), (28, "#a8844a"))) + path(d, 2, "#6e4a20", extra='stroke-dasharray="5 9"'))
    o.append(_ext_roads([f"M{X0} 300 H14"], ((40, OL), (34, "#8a6a3a"), (28, "#a8844a"))))
    spots = []
    for _ in range(900):
        x, y = rnd.uniform(X0, 750), rnd.uniform(-10, 370)
        r = rnd.uniform(14, 26)
        ok = all((x - a) ** 2 + (y - b) ** 2 > (r + q) ** 2 * .55 for a, b, q in spots)
        near_road = any(_near(x, y, d, r + 22) for d in ("A", "B")) or _near_river(x, y, r + 30)
        if ok and not near_road:
            spots.append((x, y, r))
    for x, y, r in sorted(spots, key=lambda t: t[1]):
        c = rnd.choice(["#2f6a2a", "#3d7a33", "#2a5a26", "#4f8f3a", "#356f2c"])
        o.append(sh_ellipse(x + 5, y + r * .6, r, r * .35, .25) + f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.0f}" fill="{c}" stroke-width="3"/>'
                 f'<circle cx="{x-r*.3:.0f}" cy="{y-r*.3:.0f}" r="{r*.35:.0f}" fill="#fff" opacity=".12" stroke="none"/>')
        if rnd.random() < .35:
            o.append(_leaf(x - 10, y + r * .5, .8, rnd.uniform(-40, 40), "#6fb04a"))
        if rnd.random() < .12:
            o.append(f'<circle cx="{x+r*.4:.0f}" cy="{y-r*.2:.0f}" r="3" fill="#e04a7a" stroke-width="1.5"/>')
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


def _segs(d):
    pts, x, y = [], 0, 0
    for tok in d.replace("M", " M ").replace("H", " H ").replace("V", " V ").split():
        pass
    import re
    cur = None
    for cmd, val in re.findall(r"([MHV])\s*(-?\d+(?:\s+-?\d+)?)", d):
        nums = [float(v) for v in val.split()]
        if cmd == "M": x, y = nums
        elif cmd == "H": x = nums[0]
        else: y = nums[0]
        pts.append((x, y))
    return pts


_P15 = {"A": _segs(L15_A), "B": _segs(L15_B)}


def _near(x, y, k, d):
    pts = _P15[k]
    for (ax, ay), (bx, by) in zip(pts, pts[1:]):
        if min(ax, bx) - d <= x <= max(ax, bx) + d and min(ay, by) - d <= y <= max(ay, by) + d:
            return True
    return False


def _near_river(x, y, d):
    for t in range(0, 41):
        u = t / 40
        # kaba örnekleme: iki kübik parça
        if u < .6:
            v = u / .6
            px = (1 - v) ** 3 * 760 + 3 * (1 - v) ** 2 * v * 640 + 3 * (1 - v) * v * v * 560 + v ** 3 * 520
            py = (1 - v) ** 3 * 320 + 3 * (1 - v) ** 2 * v * 330 + 3 * (1 - v) * v * v * 320 + v ** 3 * 300
        else:
            v = (u - .6) / .4
            px = (1 - v) ** 3 * 520 + 3 * (1 - v) ** 2 * v * 490 + 3 * (1 - v) * v * v * 470 + v ** 3 * 470
            py = (1 - v) ** 3 * 300 + 3 * (1 - v) ** 2 * v * 280 + 3 * (1 - v) * v * v * 240 + v ** 3 * 200
        if (x - px) ** 2 + (y - py) ** 2 < d * d:
            return True
    return False


# ------------------------------------------------------------------ L16 · KUZEY BUZULU
L16_A = "M650 300 H520 V200 H400 V300 H260 V200 H140 V120 H80"
L16_B = "M330 -10 V120 H260 V200"


def _geyser(x, y):
    return (f'<ellipse cx="{x}" cy="{y}" rx="16" ry="7" fill="#7fb8d8" stroke-width="3"/><ellipse cx="{x}" cy="{y}" rx="8" ry="3.5" fill="#3a6f9a" stroke="none"/>'
            f'<path d="M{x-14} {y-2} q3 -6 6 0 M{x+8} {y-3} q3 -6 6 0" fill="none" stroke="#e8f6ff" stroke-width="2"/>')


def level16_bg():
    rnd = random.Random(1616)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#eef4fa" stroke="none"/>']
    # kuzey ışıkları (üst şerit, gece göğü)
    o.append(f'<rect x="{X0}" y="0" width="{FULLW}" height="46" fill="#1f2a4a" stroke="none"/>')
    for k, c in enumerate(["#5fe0a0", "#7ad0f0", "#b07aff"]):
        d = f"M{X0} {18+k*7} " + " ".join(f"Q{x+40} {6+k*7+rnd.uniform(-8, 8):.0f} {x+80} {18+k*7}" for x in range(X0, 760, 80))
        o.append(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{7-k}" opacity=".75"/>')
    for _ in range(40):
        o.append(f'<circle cx="{rnd.uniform(X0, 750):.0f}" cy="{rnd.uniform(2, 40):.0f}" r="1.2" fill="#fff" stroke="none"/>')
    o.append(f'<path d="M{X0} 46 ' + " ".join(f"L{x} {46+rnd.uniform(-4, 10):.0f}" for x in range(X0, 760, 30)) + f' L760 46 L760 60 L{X0} 60 Z" fill="#dfe9f2" stroke="none"/>')
    for _ in range(160):
        x, y = rnd.uniform(X0, 750), rnd.uniform(50, 360)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([1.5, 2, 3])}" fill="#d4e2ee" stroke="none" opacity=".8"/>')
    # buz gölü
    o.append(f'<ellipse cx="460" cy="110" rx="70" ry="30" fill="#bfe0f2" stroke-width="4"/>'
             f'<path d="M420 104 l20 8 l14 -10 l22 12 M440 124 l12 -8" fill="none" stroke="#e8f6ff" stroke-width="2.5"/>')
    o.append(f'<ellipse cx="-50" cy="250" rx="40" ry="18" fill="#bfe0f2" stroke-width="3"/><ellipse cx="700" cy="120" rx="44" ry="18" fill="#bfe0f2" stroke-width="3"/>')
    for d in (L16_A, L16_B):
        o.append(road(d, ((40, OL), (34, "#c9d6e2"), (28, "#dfe8f0"))) + path(d, 2, "#a8bccc", extra='stroke-dasharray="4 10"'))
    o.append(_ext_roads([f"M626 300 H{R}"], ((40, OL), (34, "#c9d6e2"), (28, "#dfe8f0"))))
    o.append(_geyser(330, 300) + _geyser(140, 160))
    for x, y, s in [(40, 260, 1.1), (20, 60, .9), (190, 70, 1.0), (590, 70, 1.0), (620, 200, 1.1), (440, 340, .9), (560, 350, 1.0),
                    (180, 330, 1.0), (-60, 120, 1.0), (-40, 320, 1.2), (700, 260, 1.1), (720, 60, .9), (110, 260, .8), (600, 140, .8)]:
        o.append(pine(x, y, s, snow=True, c="#2f5a4a"))
    # buz kayalığı (Ptera yuvası)
    o.append(f'<path d="M580 160 L596 124 L612 138 L626 116 L640 160 Z" fill="#cfe4f2" stroke-width="3.5"/><path d="M596 124 L600 150 M626 116 L622 150" stroke="#9ab8cc" stroke-width="2"/>')
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


def write_all():
    bg = ROOT / "art" / "backgrounds"
    for k, f in [("level13_bg", level13_bg), ("level14_bg", level14_bg), ("level15_bg", level15_bg), ("level16_bg", level16_bg)]:
        (bg / f"{k}.svg").write_text(widen(f()), encoding="utf-8")
    print("Level 13-16 arka planları yazıldı")


if __name__ == "__main__":
    write_all()
