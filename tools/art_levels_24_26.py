"""Dino Defence — 3. Perde paket 2 arka planları: 24 Timsah Bataklığı, 25 Mercan Resifi, 26 Ay Işığı Vadisi.

Yollar src/game/levels/act*.js'deki LEVELS rotalarıyla birebir aynı çizilir. Çalıştır: python3 tools/art_levels_24_26.py
"""
import random

from art_source import ROOT, OL, svg, widen, MARG, _ext_roads
from art_levels_7_10 import X0, FULLW, path, sh_ellipse, pine

R = 640 + MARG + 10


def road(d, layers):
    return "".join(path(d, w, c) for w, c in layers)


# ------------------------------------------------------------------ L24 · TIMSAH BATAKLIĞI
L24_A = "M-10 120 H150 V260 H330 V140 H470 V250 H560"
L24_RIVER = f"M{R} 40 C560 40 520 70 470 70 C420 70 400 92 400 118"


def _reed(x, y, s=1.0):
    return "".join(f'<path d="M{x+dx} {y} q{dx*0.3:.1f} -{22*s:.0f} {dx*0.6:.1f} -{30*s:.0f}" fill="none" stroke="#5a7a2a" stroke-width="3"/>'
                   f'<ellipse cx="{x+dx*1.6:.0f}" cy="{y-30*s:.0f}" rx="3" ry="8" fill="#7a4a24" stroke-width="2"/>' for dx in (-6, 0, 6))


def _lily(x, y, r=12):
    return (f'<path d="M{x} {y} L{x+r} {y-3} A{r} {r*0.6} 0 1 1 {x+r} {y+3} Z" fill="#6aa84a" stroke-width="2.5"/>'
            f'<circle cx="{x-r*0.3:.0f}" cy="{y-2}" r="3" fill="#f2a0c8" stroke="none"/>')


def level24_bg():
    rnd = random.Random(2424)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#6a8a4a" stroke="none"/>']
    for _ in range(30):  # bataklık gölcükleri
        x, y = rnd.uniform(X0, 740), rnd.uniform(20, 350)
        o.append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rnd.uniform(16, 40):.0f}" ry="{rnd.uniform(6, 14):.0f}" fill="#4a6a4a" stroke="none" opacity=".7"/>')
    for _ in range(200):
        x, y = rnd.uniform(X0, 750), rnd.uniform(0, 360)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([1.5, 2, 3])}" fill="{rnd.choice(["#7a9a5a", "#5a7a3e", "#8aa860"])}" stroke="none"/>')
    # nehir (timsahların geldiği su yolu)
    o.append(path(L24_RIVER, 62, OL) + path(L24_RIVER, 54, "#3e7a7a") + path(L24_RIVER, 30, "#4e8a88"))
    for x, y in [(600, 40), (520, 60), (440, 80)]:
        o.append(f'<path d="M{x-10} {y} q5 -4 10 0 t10 0" fill="none" stroke="#9ad0c8" stroke-width="2.5"/>')
    o.append(road(L24_A, ((40, OL), (34, "#7a6440"), (28, "#957a50"))) + path(L24_A, 2, "#5e4a2e", extra='stroke-dasharray="5 10"'))
    o.append(_ext_roads([f"M{X0} 120 H14"], ((40, OL), (34, "#7a6440"), (28, "#957a50"))))
    for x, y in [(60, 60), (230, 330), (470, 330), (620, 320), (40, 300), (560, 160), (250, 60), (-60, 200), (700, 220), (380, 330)]:
        o.append(_reed(x, y, rnd.uniform(0.8, 1.2)))
    for x, y in [(560, 40), (480, 58), (620, 64), (90, 200), (300, 300), (520, 300), (-40, 100)]:
        o.append(_lily(x, y))
    # çürük ağaç gövdeleri
    for x, y in [(100, 330), (600, 220), (-70, 320), (720, 120)]:
        o.append(f'<rect x="{x-6}" y="{y-40}" width="12" height="40" fill="#5a4030" stroke-width="3"/><path d="M{x} {y-34} L{x+16} {y-48} M{x} {y-24} L{x-14} {y-36}" stroke="#5a4030" stroke-width="5"/>')
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


# ------------------------------------------------------------------ L25 · MERCAN RESİFİ
L25_A = "M-10 200 H160 V100 H360 V240 H480 V150 H560"


def _coral(x, y, c, s=1.0):
    """Dallı mercan (su altında, yarı saydam)."""
    k = lambda v: f"{v*s:.1f}"
    return (f'<g opacity=".85"><path d="M{x} {y} q-{k(3)} -{k(12)} -{k(10)} -{k(20)} M{x} {y} q{k(2)} -{k(14)} {k(10)} -{k(24)} M{x} {y} q0 -{k(10)} {k(1)} -{k(16)} '
            f'M{x-7*s:.1f} {y-14*s:.1f} q-{k(6)} -{k(2)} -{k(9)} -{k(8)} M{x+7*s:.1f} {y-16*s:.1f} q{k(6)} -{k(1)} {k(9)} -{k(7)}" '
            f'fill="none" stroke="{OL}" stroke-width="{7*s:.1f}" stroke-linecap="round"/>'
            f'<path d="M{x} {y} q-{k(3)} -{k(12)} -{k(10)} -{k(20)} M{x} {y} q{k(2)} -{k(14)} {k(10)} -{k(24)} M{x} {y} q0 -{k(10)} {k(1)} -{k(16)} '
            f'M{x-7*s:.1f} {y-14*s:.1f} q-{k(6)} -{k(2)} -{k(9)} -{k(8)} M{x+7*s:.1f} {y-16*s:.1f} q{k(6)} -{k(1)} {k(9)} -{k(7)}" '
            f'fill="none" stroke="{c}" stroke-width="{4*s:.1f}" stroke-linecap="round"/></g>')


def _brain(x, y, r, c):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke-width="3" opacity=".9"/><path d="M{x-r*.6:.0f} {y} q{r*.3:.0f} -{r*.5:.0f} {r*.6:.0f} 0 t{r*.6:.0f} 0" fill="none" stroke="{OL}" stroke-width="2" opacity=".5"/>'


def _palm(x, y, s=1.0, rot=0):
    leaves = "".join(f'<path d="M{x} {y-28*s:.0f} q{dx*s:.0f} {dy*s:.0f} {dx*1.9*s:.0f} {(dy+16)*s:.0f}" fill="none" stroke="{OL}" stroke-width="{9*s:.1f}" stroke-linecap="round"/>'
                     f'<path d="M{x} {y-28*s:.0f} q{dx*s:.0f} {dy*s:.0f} {dx*1.9*s:.0f} {(dy+16)*s:.0f}" fill="none" stroke="#3aa04a" stroke-width="{5*s:.1f}" stroke-linecap="round"/>'
                     for dx, dy in ((-16, -14), (16, -14), (-20, 2), (20, 2), (0, -20)))
    return (f'<ellipse cx="{x+6}" cy="{y+2}" rx="{12*s:.0f}" ry="{4*s:.0f}" fill="#000" opacity=".15" stroke="none"/>'
            f'<path d="M{x} {y} q{4*s:.1f} -{14*s:.0f} 0 -{28*s:.0f}" fill="none" stroke="{OL}" stroke-width="{8*s:.1f}"/>'
            f'<path d="M{x} {y} q{4*s:.1f} -{14*s:.0f} 0 -{28*s:.0f}" fill="none" stroke="#a8743a" stroke-width="{4.5*s:.1f}"/>' + leaves
            + f'<circle cx="{x-3}" cy="{y-27*s:.0f}" r="{3*s:.1f}" fill="#7a4a24" stroke-width="1.5"/><circle cx="{x+3}" cy="{y-26*s:.0f}" r="{3*s:.1f}" fill="#7a4a24" stroke-width="1.5"/>')


def _star(x, y, c="#ff8a5a", r=7, rot=0):
    import math
    pts = " ".join(f"{x + (r if i % 2 == 0 else r*.45) * math.cos(math.radians(rot + i*36 - 90)):.1f},{y + (r if i % 2 == 0 else r*.45) * math.sin(math.radians(rot + i*36 - 90)):.1f}" for i in range(10))
    return f'<polygon points="{pts}" fill="{c}" stroke-width="2"/>'


def _fish(x, y, c, d=1):
    return (f'<g opacity=".55"><ellipse cx="{x}" cy="{y}" rx="7" ry="4" fill="{c}" stroke="none"/><path d="M{x-6*d} {y} l-{5*d} -4 v8 z" fill="{c}" stroke="none"/></g>')


def level25_bg():
    rnd = random.Random(2525)
    ISL = f"M{X0} 160 H200 V60 H400 V200 H520 V110 H{R} V280 H440 V290 H120 V250 H{X0} Z"  # oynanış alanı (kum adaları) değişmedi
    o = ['<defs><linearGradient id="sea25" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f9fd0"/><stop offset="1" stop-color="#1f7fb8"/></linearGradient></defs>',
         f'<rect x="{X0}" width="{FULLW}" height="360" fill="url(#sea25)" stroke="none"/>']
    for _ in range(26):  # derin su gölgeleri
        x, y = rnd.uniform(X0, 740), rnd.uniform(0, 360)
        o.append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rnd.uniform(30, 70):.0f}" ry="{rnd.uniform(10, 22):.0f}" fill="#1a6fa8" opacity=".35" stroke="none"/>')
    for _ in range(14):  # su altı mercan ve balıklar
        x, y = rnd.uniform(X0, 740), rnd.choice([rnd.uniform(4, 50), rnd.uniform(305, 356)])
        o.append(_coral(x, y + 14, rnd.choice(["#ff7a8a", "#ffb04a", "#c87aff", "#ff9ad0"]), rnd.uniform(0.8, 1.3)))
    for _ in range(10):
        o.append(_fish(rnd.uniform(X0, 740), rnd.choice([rnd.uniform(15, 45), rnd.uniform(315, 350)]), rnd.choice(["#ffd34a", "#ff8a5a", "#9af0ff"]), rnd.choice([1, -1])))
    # sığ lagün halesi + köpük + kum adaları (yuvarlak köşeli)
    o.append(f'<path d="{ISL}" fill="#6fd8e0" stroke="#6fd8e0" stroke-width="64" stroke-linejoin="round" opacity=".55"/>')
    o.append(f'<path d="{ISL}" fill="#8fe6e4" stroke="#8fe6e4" stroke-width="34" stroke-linejoin="round" opacity=".7"/>')
    o.append(f'<path d="{ISL}" fill="none" stroke="#fff" stroke-width="22" stroke-linejoin="round" stroke-dasharray="3 9" stroke-linecap="round" opacity=".8"/>')
    o.append(f'<path d="{ISL}" fill="#f2dca0" stroke="{OL}" stroke-width="14" stroke-linejoin="round"/>')
    o.append(f'<path d="{ISL}" fill="#f2dca0" stroke="#f2dca0" stroke-width="8" stroke-linejoin="round"/>')
    for _ in range(90):
        x, y = rnd.uniform(0, 620), rnd.uniform(70, 280)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([1.2, 1.6, 2])}" fill="#d8bf7e" stroke="none"/>')
    # iskele yolu: tahta kaplama
    o.append(path(L25_A, 40, OL) + path(L25_A, 34, "#8a5a2b") + path(L25_A, 28, "#c89a5e") + path(L25_A, 28, "#8a5a2b", extra='stroke-dasharray="2.5 9"'))
    o.append(path(L25_A, 2, "#e8c890", extra='stroke-dasharray="14 10" opacity=".6"'))
    o.append(_ext_roads([f"M{X0} 200 H14"], ((40, OL), (34, "#8a5a2b"), (28, "#c89a5e"))))
    for d in ["M300 372 C300 330 330 300 360 250", "M650 330 C600 300 520 290 480 250"]:  # tekne/köpekbalığı rotası
        o.append(path(d, 3, "#e8f8ff", extra='stroke-dasharray="7 9" opacity=".75"'))
    for x in (120, 470):  # iskele kazıkları
        o.append(f'<rect x="{x-3}" y="296" width="6" height="14" fill="#6e4620" stroke-width="2"/>')
    for x, y, sc in [(250, 274, 0.9), (232, 196, 0.85), (612, 252, 1.0), (548, 268, 0.8)]:  # yoldan ve yuvalardan uzak
        o.append(_palm(x, y, sc))
    for x, y, c in [(170, 260, "#ff8a5a"), (380, 270, "#ffb04a"), (540, 250, "#ff7a8a"), (230, 90, "#ffd34a")]:
        o.append(_star(x, y, c, 6, rnd.uniform(0, 72)))
    for x, y in [(140, 70), (580, 330), (-60, 120), (700, 60)]:  # kayalar
        o.append(f'<path d="M{x-14} {y+6} Q{x-12} {y-10} {x} {y-12} Q{x+14} {y-10} {x+15} {y+6} Z" fill="#8c8a94" stroke-width="3"/>')
    o.append(f'<path d="M{X0} 300 Q120 292 240 300 T480 300 T{R} 300" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>')  # büyük dalganın kıyı çizgisi
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


# ------------------------------------------------------------------ L26 · AY IŞIĞI VADİSİ
L26_A = "M650 300 H500 V160 H340 V290 H180 V120 H60"
L26_B = "M260 -10 V120 H180"


def level26_bg():
    rnd = random.Random(2626)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#2a3a52" stroke="none"/>']
    for _ in range(40):
        x, y = rnd.uniform(X0, 740), rnd.uniform(0, 360)
        o.append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rnd.uniform(18, 46):.0f}" ry="{rnd.uniform(6, 16):.0f}" fill="#32465e" stroke="none"/>')
    o.append('<circle cx="560" cy="60" r="70" fill="#e8f0ff" opacity=".08" stroke="none"/><path d="M560 34 A26 26 0 1 0 584 72 A20 20 0 1 1 560 34 Z" fill="#f2f4ff" stroke-width="3"/>')
    for d in (L26_A, L26_B):
        o.append(road(d, ((40, OL), (34, "#5a5a6e"), (28, "#6e6e84"))) + path(d, 2, "#4a4a5e", extra='stroke-dasharray="5 10"'))
    o.append(_ext_roads([f"M626 300 H{R}"], ((40, OL), (34, "#5a5a6e"), (28, "#6e6e84"))))
    o.append(_ext_roads(["M260 -10 V-60"], ((40, OL), (34, "#5a5a6e"), (28, "#6e6e84"))))
    for x, y in [(40, 300), (120, 40), (420, 60), (620, 200), (420, 330), (250, 330), (600, 340), (-60, 160), (720, 120), (-40, 40), (700, 300)]:
        o.append(pine(x, y, rnd.uniform(1.0, 1.4), c=rnd.choice(["#1e2e40", "#24364a"])))
    # ateş böceği kümeleri (dokunulan nesneler)
    for cx, cy in [(420, 220), (260, 200)]:
        o.append(f'<circle cx="{cx}" cy="{cy}" r="30" fill="#fff6a0" opacity=".14" stroke="none"/>')
        for _ in range(9):
            o.append(f'<circle cx="{cx+rnd.uniform(-18, 18):.0f}" cy="{cy+rnd.uniform(-14, 14):.0f}" r="2.6" fill="#fff6a0" stroke="none"/>')
    for _ in range(50):
        o.append(f'<circle cx="{rnd.uniform(X0, 740):.0f}" cy="{rnd.uniform(0, 360):.0f}" r="1.2" fill="#fff" stroke="none" opacity=".7"/>')
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


def write_all():
    bg = ROOT / "art" / "backgrounds"
    for k, f in [("level24_bg", level24_bg), ("level25_bg", level25_bg), ("level26_bg", level26_bg)]:
        (bg / f"{k}.svg").write_text(widen(f()), encoding="utf-8")
    print("Level 24-26 arka planları yazıldı")


if __name__ == "__main__":
    write_all()
