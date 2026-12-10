"""Dino Defence — 2. Perde arka planları: Level 11 Piramitler, Level 12 Venedik.

Oyun alanı 640x360 birim; geniş ekran için iki yanda 100 birimlik manzara.
Yollar src/game/levels/act*.js'deki LEVELS rotalarıyla birebir aynı çizilir. Çalıştır:
  python3 tools/art_levels_11_12.py && node tools/render-backgrounds.cjs
"""
import math
import random

from art_source import ROOT, OL, svg, widen, MARG, _palm, _ext_roads
from art_levels_7_10 import X0, FULLW, path, sh_ellipse

# ------------------------------------------------------------------ L11 · PİRAMİTLER (rotalar src/game/levels/act2.js ile aynı)
L11_A = "M650 300 H430 V210 H300 V250 H180 V200 H130"
L11_B = "M260 -10 V110 H360 V210"
NILE_X = 500


def _pyramid(x, y, hw, h):
    """(x,y) taban ortası; hw yarı genişlik; h yükseklik. Işıklı ve gölgeli iki yüz + basamak çizgileri."""
    o = [sh_ellipse(x + hw * .3, y + 3, hw * 1.1, 7, .2),
         f'<path d="M{x-hw} {y} L{x} {y-h} L{x+hw*.35:.1f} {y} Z" fill="#f0d08a" stroke-width="3.5"/>',
         f'<path d="M{x+hw*.35:.1f} {y} L{x} {y-h} L{x+hw} {y} Z" fill="#c99a52" stroke-width="3.5"/>']
    for k in range(1, 6):
        t = k / 6
        yy = y - h * t
        o.append(f'<path d="M{x-hw*(1-t):.1f} {yy:.1f} L{x+hw*.35*(1-t):.1f} {yy:.1f}" stroke="#d9b26c" stroke-width="1.5"/>'
                 f'<path d="M{x+hw*.35*(1-t):.1f} {yy:.1f} L{x+hw*(1-t):.1f} {yy:.1f}" stroke="#a87c3e" stroke-width="1.5"/>')
    o.append(f'<path d="M{x-hw*.12:.1f} {y-h*.88:.1f} L{x} {y-h} L{x+hw*.06:.1f} {y-h*.88:.1f} Z" fill="#ffe9a0" stroke-width="2"/>')
    return "".join(o)


def _sphinx(x, y):
    return (sh_ellipse(x + 6, y + 4, 34, 7) +
            f'<path d="M{x-30} {y} L{x-30} {y-10} Q{x-24} {y-18} {x+6} {y-16} L{x+18} {y-16} L{x+18} {y} Z" fill="#d9b26c" stroke-width="3"/>'
            f'<path d="M{x+8} {y-14} L{x+8} {y-34} Q{x+18} {y-40} {x+28} {y-34} L{x+28} {y-14} Z" fill="#e6c27e" stroke-width="3"/>'
            f'<path d="M{x+4} {y-30} L{x+8} {y-14} M{x+32} {y-30} L{x+28} {y-14}" stroke="#3a5f8a" stroke-width="4"/>'
            f'<circle cx="{x+15}" cy="{y-28}" r="1.8" fill="{OL}" stroke="none"/><circle cx="{x+22}" cy="{y-28}" r="1.8" fill="{OL}" stroke="none"/>'
            f'<path d="M{x+18} {y} H{x+36} V{y-6} H{x+18}" fill="#d9b26c" stroke-width="3"/>')


def _obelisk(x, y, h=40):
    return (sh_ellipse(x + 6, y + 2, 10, 3) + f'<path d="M{x-5} {y} L{x-3.5} {y-h} L{x} {y-h-6} L{x+3.5} {y-h} L{x+5} {y} Z" fill="#e2c27c" stroke-width="3"/>'
            f'<path d="M{x-1} {y-h+10} V{y-8}" stroke="#b08a48" stroke-width="1.5" stroke-dasharray="3 3"/>')


def _temple(x, y, w=70):
    o = [sh_ellipse(x + 6, y + 4, w * .6, 7), f'<rect x="{x-w/2}" y="{y-8}" width="{w}" height="10" fill="#d8bd82" stroke-width="3"/>']
    for k in range(6):
        cx = x - w / 2 + 6 + k * (w - 12) / 5
        o.append(f'<rect x="{cx-3.5:.1f}" y="{y-40}" width="7" height="32" fill="#efd8a0" stroke-width="2.5"/>')
    o.append(f'<path d="M{x-w/2-4} {y-40} H{x+w/2+4} L{x+w/2} {y-48} H{x-w/2} Z" fill="#c99a52" stroke-width="3"/>')
    return "".join(o)


def _felucca(x, y, s=1.0):
    return (f'<path d="M{x-14*s} {y} Q{x} {y+8*s} {x+14*s} {y} Z" fill="#8a5a2a" stroke-width="2.5"/>'
            f'<path d="M{x} {y} V{y-20*s}" stroke="{OL}" stroke-width="2"/><path d="M{x+1} {y-20*s} L{x+12*s} {y-3*s} L{x+1} {y-3*s} Z" fill="#fffaf0" stroke-width="2"/>')


def level11_bg():
    rnd = random.Random(1111)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#e9c98c" stroke="none"/>']
    for _ in range(360):  # kum tanecikleri
        x, y = rnd.uniform(X0, 750), rnd.uniform(0, 360)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([1, 1.5, 2])}" fill="#d6b06a" stroke="none" opacity=".55"/>')
    for _ in range(18):  # kum tepecikleri
        x, y = rnd.uniform(X0, 740), rnd.uniform(10, 350)
        w = rnd.uniform(30, 70)
        o.append(f'<path d="M{x-w:.0f} {y:.0f} Q{x:.0f} {y-w*.35:.0f} {x+w:.0f} {y:.0f}" fill="#f3d9a0" stroke="none" opacity=".8"/>'
                 f'<path d="M{x-w*.6:.0f} {y-w*.12:.0f} Q{x:.0f} {y-w*.3:.0f} {x+w*.6:.0f} {y-w*.12:.0f}" fill="none" stroke="#d4ac64" stroke-width="2" opacity=".6"/>')
    # Nil: yeşil kıyı şeridi + mavi nehir (feluka rotası nehrin ortasından iner)
    o.append(path(f"M{NILE_X} -20 V380", 104, "#7fae5a") + path(f"M{NILE_X} -20 V380", 88, "#5f9a48"))
    o.append(path(f"M{NILE_X} -20 V380", 74, OL) + path(f"M{NILE_X} -20 V380", 68, "#3a8fc4") + path(f"M{NILE_X} -20 V380", 30, "#4fa3d4", extra='opacity=".7"'))
    for _ in range(26):
        x, y = NILE_X + rnd.uniform(-26, 26), rnd.uniform(0, 360)
        o.append(f'<path d="M{x:.0f} {y:.0f} q5 -3 10 0 q5 3 10 0" fill="none" stroke="#bfe3f5" stroke-width="2" opacity=".75"/>')
    for y in range(-10, 380, 22):  # sazlar
        for side in (-1, 1):
            x = NILE_X + side * (44 + rnd.uniform(0, 6))
            o.append(f'<path d="M{x:.0f} {y+6:.0f} l{-3*side} -10 M{x:.0f} {y+6:.0f} l{1*side} -12 M{x:.0f} {y+6:.0f} l{5*side} -9" stroke="#3f7a2f" stroke-width="2.2"/>')
    for x, y in [(NILE_X - 30, 40), (NILE_X + 28, 150), (NILE_X - 24, 250)]:
        o.append(_felucca(x, y, .9))
    # vaha + tapınak (yuvanın evi)
    o.append(f'<ellipse cx="66" cy="250" rx="40" ry="18" fill="#3a8fc4" stroke-width="4"/><path d="M46 248 q6 -4 12 0 M70 256 q6 -4 12 0" fill="none" stroke="#bfe3f5" stroke-width="2"/>')
    o.append(_temple(96, 182, 80))
    # piramitler (büyük piramidin içinden gizli geçit: B rotası)
    o.append(_pyramid(130, 60, 44, 54) + _pyramid(-60, 120, 36, 46) + _pyramid(700, 90, 40, 50) + _pyramid(400, 52, 30, 38))
    o.append(_pyramid(312, 96, 46, 72))
    o.append(f'<path d="M262 74 l8 -6 l8 6 v10 h-16 Z" fill="#3a2a1a" stroke-width="2.5"/>'  # mezar girişi (batı)
             f'<path d="M352 140 l8 -6 l8 6 v10 h-16 Z" fill="#3a2a1a" stroke-width="2.5"/>')  # çıkış
    o.append(_sphinx(590, 150) + _obelisk(560, 230) + _obelisk(36, 120, 34) + _obelisk(214, 334, 30))
    # yollar: taş döşeli kervan yolu
    for d in (L11_A, L11_B):
        o.append(path(d, 42, OL) + path(d, 36, "#cfa765") + path(d, 30, "#e2c07f") + path(d, 2, "#b98d4c", extra='stroke-dasharray="6 10" opacity=".8"'))
    # Nil köprüsü (A, y=300)
    o.append(f'<rect x="{NILE_X-46}" y="283" width="92" height="34" fill="#c99a52" stroke-width="4"/>'
             + "".join(f'<path d="M{NILE_X-44+k*11} 285 V315" stroke="#a87c3e" stroke-width="2"/>' for k in range(9))
             + f'<path d="M{NILE_X-46} 283 H{NILE_X+46} M{NILE_X-46} 317 H{NILE_X+46}" stroke="{OL}" stroke-width="5"/>')
    o.append(_ext_roads([f"M626 300 H{640+MARG+10}"], ((42, OL), (36, "#cfa765"), (30, "#e2c07f"))))
    for x, y in [(30, 300), (24, 220), (160, 330), (420, 340), (600, 330), (560, 40), (210, 20), (-70, 250), (720, 210), (-40, 330), (730, 330), (-80, 30)]:
        o.append(_palm(x, y, 1.0, rnd))
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


# ------------------------------------------------------------------ L12 · VENEDİK
L12_A = "M-10 90 H140 V250 H250 V280 H300"
L12_B = "M650 70 H500 V240 H390 V280 H340"
CANAL = "M-120 176 C80 150 160 196 250 176 C330 158 380 196 460 176 C540 156 600 186 760 170"
SIDE = ["M590 -20 V172", "M60 196 V380"]


def _house(x, y, w, h, c, rnd):
    o = [sh_ellipse(x + w / 2 + 5, y + h + 2, w * .55, 5, .18), f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}" stroke-width="3"/>',
         f'<rect x="{x}" y="{y}" width="{w}" height="{h*.32:.1f}" fill="#b8503a" stroke-width="3"/>',
         f'<path d="M{x} {y+h*.16:.1f} H{x+w}" stroke="#d87a5a" stroke-width="1.5"/>']
    for k in range(max(1, int(w // 14))):
        wx = x + 6 + k * 14
        if wx + 6 > x + w: break
        o.append(f'<path d="M{wx} {y+h*.5:.1f} v{h*.3:.1f} h6 v-{h*.3:.1f} a3 3 0 0 0 -6 0 Z" fill="#3a4a5a" stroke-width="1.5"/>')
    if rnd.random() < .5:
        o.append(f'<rect x="{x+w*.7:.1f}" y="{y-6}" width="5" height="8" fill="#8a4a3a" stroke-width="1.5"/>')
    return "".join(o)


def _bridge(x, y, horiz=False):
    """Kemerli taş köprü (yol dikey geçer): kanalın üstünde açık renkli kemer + korkuluk."""
    return (sh_ellipse(x + 4, y + 26, 26, 5, .25) +
            f'<rect x="{x-22}" y="{y-30}" width="44" height="60" rx="6" fill="#efe6d4" stroke-width="4"/>'
            f'<path d="M{x-22} {y-30} V{y+30} M{x+22} {y-30} V{y+30}" stroke="#c9bba0" stroke-width="5"/>'
            + "".join(f'<path d="M{x-16+k*8} {y-26} V{y+26}" stroke="#ddd0b8" stroke-width="1.5"/>' for k in range(5)))


def _gondola(x, y, rot=0):
    return (f'<g transform="rotate({rot} {x} {y})"><path d="M{x-20} {y} Q{x} {y+7} {x+20} {y-2} L{x+24} {y-8} Q{x+2} {y-1} {x-20} {y} Z" fill="#1f1a18" stroke-width="2"/>'
            f'<rect x="{x-4}" y="{y-5}" width="8" height="4" fill="#c0392b" stroke="none"/><path d="M{x+10} {y-3} L{x+14} {y-16}" stroke="{OL}" stroke-width="2"/></g>')


def _campanile(x, y):
    return (sh_ellipse(x + 8, y + 4, 18, 5) + f'<rect x="{x-11}" y="{y-58}" width="22" height="58" fill="#c0603a" stroke-width="3.5"/>'
            + "".join(f'<path d="M{x-11} {y-50+k*10} H{x+11}" stroke="#a04a2a" stroke-width="1.5"/>' for k in range(5))
            + f'<rect x="{x-13}" y="{y-72}" width="26" height="14" fill="#efe6d4" stroke-width="3"/>'
            f'<path d="M{x-6} {y-60} v-9 a6 6 0 0 1 12 0 v9" fill="#3a4a5a" stroke-width="2"/>'
            f'<path d="M{x-13} {y-72} L{x} {y-92} L{x+13} {y-72} Z" fill="#5fa07a" stroke-width="3"/>')


def level12_bg():
    rnd = random.Random(1212)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#d9cbb0" stroke="none"/>']
    for _ in range(260):  # taş döşeme
        x, y = rnd.uniform(X0, 750), rnd.uniform(0, 360)
        o.append(f'<rect x="{x:.0f}" y="{y:.0f}" width="10" height="6" fill="#cbbc9e" stroke="none" opacity=".7"/>')
    # meydan (yuva): beyaz desenli büyük taş zemin
    o.append(f'<rect x="246" y="236" width="148" height="124" fill="#efe6d4" stroke-width="4"/>'
             + "".join(f'<path d="M{246+k*18.5:.1f} 236 V360" stroke="#d6c8ac" stroke-width="2"/>' for k in range(1, 8))
             + "".join(f'<path d="M246 {236+k*20} H394" stroke="#d6c8ac" stroke-width="2"/>' for k in range(1, 6)))
    # kanallar
    for d, w in [(CANAL, 58)] + [(d, 30) for d in SIDE]:
        o.append(path(d, w + 10, "#b9a888") + path(d, w + 4, OL) + path(d, w, "#3f8fa8") + path(d, w * .4, "#57a8c0", extra='opacity=".6"'))
    for _ in range(30):
        x = rnd.uniform(X0, 740)
        y = 176 + 20 * math.sin(x / 70) * .5 + rnd.uniform(-14, 14)
        o.append(f'<path d="M{x:.0f} {y:.0f} q5 -3 10 0 q5 3 10 0" fill="none" stroke="#bfe3f5" stroke-width="2" opacity=".7"/>')
    for x, y, r in [(90, 160, -8), (380, 182, 6), (660, 172, -4), (-60, 168, 4), (520, 166, 8)]:
        o.append(_gondola(x, y, r))
    # evler (yol ve kanaldan uzak)
    cols = ["#e8b86a", "#d98a6a", "#e9c9a8", "#c9a07a", "#f0d08a", "#d9a0a0"]
    for x, y, w, h in [(10, 0, 50, 56), (170, 4, 70, 58), (250, 0, 60, 50), (320, 0, 56, 56), (390, 4, 60, 52), (530, 100, 40, 40),
                       (160, 112, 64, 40), (300, 98, 70, 46), (410, 96, 60, 48), (0, 214, 40, 60), (150, 290, 70, 60),
                       (430, 290, 60, 60), (530, 270, 90, 80), (90, 300, 40, 52), (600, 0, 40, 40), (180, 212, 50, 26), (420, 210, 50, 22),
                       (-90, 10, 70, 60), (-90, 220, 70, 70), (660, 10, 70, 60), (660, 220, 70, 80)]:
        o.append(_house(x, y, w, h, rnd.choice(cols), rnd))
    # sokaklar (calle)
    for d in (L12_A, L12_B):
        o.append(path(d, 40, OL) + path(d, 34, "#efe6d4") + path(d, 28, "#e2d6bd") + path(d, 2, "#c9bba0", extra='stroke-dasharray="4 8"'))
    o.append(_ext_roads([f"M{X0} 90 H14", f"M626 70 H{640+MARG+10}"], ((40, OL), (34, "#efe6d4"), (28, "#e2d6bd"))))
    # kalkan köprüler (kanal geçişleri)
    o.append(_bridge(140, 170) + _bridge(500, 168))
    # çan kulesi (Ptera yuvası)
    o.append(_campanile(320, 226))
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


def write_all():
    bg = ROOT / "art" / "backgrounds"
    for k, f in [("level11_bg", level11_bg), ("level12_bg", level12_bg)]:
        (bg / f"{k}.svg").write_text(widen(f()), encoding="utf-8")
    print("Level 11-12 arka planları yazıldı")


if __name__ == "__main__":
    write_all()
