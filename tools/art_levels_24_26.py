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


def _coral(x, y, c):
    return (f'<path d="M{x} {y} L{x} {y-16} M{x} {y-10} L{x-8} {y-20} M{x} {y-12} L{x+9} {y-22} M{x-8} {y-20} L{x-10} {y-26} M{x+9} {y-22} L{x+12} {y-28}" '
            f'fill="none" stroke="{c}" stroke-width="5" stroke-linecap="round"/>')


def level25_bg():
    rnd = random.Random(2525)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#3aa0c8" stroke="none"/>']
    for _ in range(40):
        x, y = rnd.uniform(X0, 740), rnd.uniform(0, 360)
        o.append(f'<path d="M{x:.0f} {y:.0f} q10 -5 20 0 t20 0" fill="none" stroke="#8ad8f0" stroke-width="2.5" opacity=".7"/>')
    # sığ kum adacıkları (yolun geçtiği kara)
    sand = "#f2dca0"
    for d in [f"M{X0} 160 H200 V60 H400 V200 H520 V110 H{R} V280 H440 V290 H120 V250 H{X0} Z"]:
        o.append(f'<path d="{d}" fill="{sand}" stroke-width="5" stroke-linejoin="round"/>')
    for _ in range(60):
        x, y = rnd.uniform(0, 620), rnd.uniform(70, 280)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="1.5" fill="#d8c080" stroke="none"/>')
    o.append(road(L25_A, ((40, OL), (34, "#a87a48"), (28, "#c89a62"))))
    for d in ["M300 372 C300 330 330 300 360 250", "M650 330 C600 300 520 290 480 250"]:  # tekne rotası
        o.append(path(d, 2.5, "#e8f8ff", extra='stroke-dasharray="6 9" opacity=".7"'))
    o.append(_ext_roads([f"M{X0} 200 H14"], ((40, OL), (34, "#a87a48"), (28, "#c89a62"))))
    # iskele tahtaları
    for x in range(-10, 160, 12):
        o.append(f'<path d="M{x} 186 V214" stroke="#8a5a2b" stroke-width="2" opacity=".6"/>')
    for x, y in [(60, 330), (180, 320), (560, 330), (620, 60), (40, 40), (280, 30), (460, 40), (680, 300), (-60, 320)]:
        o.append(_coral(x, y, rnd.choice(["#ff7a8a", "#ffb04a", "#c87aff"])))
    for x, y in [(250, 140), (430, 230), (90, 230), (600, 200)]:  # palmiye benzeri küçük çalılar
        o.append(f'<circle cx="{x}" cy="{y}" r="9" fill="#5aa84a" stroke-width="2.5"/>')
    # büyük dalganın geldiği kıyı çizgisi
    o.append(f'<path d="M{X0} 296 Q120 286 240 296 T480 296 T{R} 296" fill="none" stroke="#fff" stroke-width="4" opacity=".75"/>')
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
