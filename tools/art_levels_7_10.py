"""Dino Defence — Level 7-10 arka planları (Kumsal, Dağ, Şato, Satürn/Titan).

Oyun alanı 640x360 birim; geniş ekran için iki yanda 100 birimlik manzara (840x360).
Yollar src/game/levels/act*.js'deki LEVELS rotalarıyla birebir aynı çizilir. Çalıştır:
  python3 tools/art_levels_7_10.py && node tools/render-backgrounds.cjs
"""
import math
import random
import re

from art_source import ROOT, OL, svg, widen, MARG, _palm, _m_trees, _ext_roads

FULLW = 640 + 2 * MARG + 20  # kenar dahil tam genişlik
X0 = -MARG - 10


def band(y, h, fill, extra=""):
    return f'<rect x="{X0}" y="{y}" width="{FULLW}" height="{h}" fill="{fill}" stroke="none" {extra}/>'


def path(d, w, c, cap="butt", extra=""):
    return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="{cap}" {extra}/>'


def sh_ellipse(x, y, rx, ry, op=.22):
    return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="#000" opacity="{op}" stroke="none"/>'


def pine(x, y, s=1.0, snow=False, c="#2f6a3a"):
    o = [sh_ellipse(x + 5 * s, y + 2, 13 * s, 5 * s)]
    for k, (w, h) in enumerate([(26, 18), (21, 16), (15, 14)]):
        yy = y - 6 * s - k * 11 * s
        o.append(f'<path d="M{x-w/2*s:.1f} {yy:.1f} L{x:.1f} {yy-h*s:.1f} L{x+w/2*s:.1f} {yy:.1f} Z" fill="{c}" stroke-width="3"/>')
        if snow:
            o.append(f'<path d="M{x-w/5*s:.1f} {yy-h*s*.6:.1f} L{x:.1f} {yy-h*s:.1f} L{x+w/5*s:.1f} {yy-h*s*.6:.1f} Z" fill="#fff" stroke="none"/>')
    o.append(f'<rect x="{x-2.5*s:.1f}" y="{y-6*s:.1f}" width="{5*s:.1f}" height="{6*s:.1f}" fill="#7a4a2a" stroke-width="2"/>')
    return "".join(o)


def boardwalk(d, w=30):
    """Ahşap iskele yolu: kontur + tahta + derz çizgileri."""
    return (path(d, w + 8, OL) + path(d, w, "#c99a5e")
            + path(d, w - 4, "#b5874e", extra='stroke-dasharray="2 9"')
            + path(d, 3, "#e2bd84", extra='opacity=".6"'))


# --------------------------------------------------------------------------- L7 · KUMSAL (Güneş Koyu)
L7_A = "M-10 70 H200 V140 H60 V210 H250 V180 H320"
L7_B = "M650 60 H440 V140 H580 V210 H390 V180 H320"
L7_S_LAND = "M40 274 V266 H250 V210"
L7_D_LAND = "M600 274 V266 H390 V210"
SHORE = 272


def _hut(x, y, c1, c2, w=34, h=26):
    o = [sh_ellipse(x + 4, y + h + 2, w * .6, 5), f'<rect x="{x-w/2}" y="{y}" width="{w}" height="{h}" rx="2" fill="{c1}" stroke-width="3.5"/>']
    for k in range(1, 4):
        o.append(f'<rect x="{x-w/2+k*w/4-3:.1f}" y="{y+2}" width="6" height="{h-4}" fill="{c2}" stroke="none"/>')
    o.append(f'<path d="M{x-w/2-3} {y+2} L{x} {y-12} L{x+w/2+3} {y+2} Z" fill="#f5efe0" stroke-width="3.5"/>')
    o.append(f'<rect x="{x-5}" y="{y+h-14}" width="10" height="14" fill="#6e4620" stroke-width="2"/>')
    return "".join(o)


def _umbrella(x, y, c1, c2, r=17):
    o = [sh_ellipse(x + 7, y + 6, r * 1.05, r * .5, .18)]
    for k in range(8):
        a0, a1 = k * math.pi / 4, (k + 1) * math.pi / 4
        o.append(f'<path d="M{x} {y} L{x+r*math.cos(a0):.1f} {y+r*math.sin(a0)*.9:.1f} A{r} {r*.9:.1f} 0 0 1 {x+r*math.cos(a1):.1f} {y+r*math.sin(a1)*.9:.1f} Z" fill="{c1 if k % 2 else c2}" stroke-width="2"/>')
    o.append(f'<circle cx="{x}" cy="{y}" r="2.5" fill="{OL}" stroke="none"/>')
    return "".join(o)


def _towel(x, y, c, rot=0):
    return (f'<g transform="rotate({rot} {x} {y})"><rect x="{x-8}" y="{y-14}" width="16" height="28" rx="2" fill="{c}" stroke-width="2.5"/>'
            f'<path d="M{x-8} {y-6} H{x+8} M{x-8} {y+6} H{x+8}" stroke="#fff" stroke-width="2"/></g>')


def _lifeguard(x, y):
    """Cankurtaran kulesi (üstten-perspektif): ayaklar, platform, kırmızı-beyaz çatı."""
    return (sh_ellipse(x + 8, y + 30, 22, 7) +
            f'<path d="M{x-12} {y+30} L{x-8} {y} M{x+12} {y+30} L{x+8} {y} M{x-11} {y+16} H{x+11}" stroke="{OL}" stroke-width="4"/>'
            f'<path d="M{x-12} {y+30} L{x-8} {y} M{x+12} {y+30} L{x+8} {y} M{x-11} {y+16} H{x+11}" stroke="#e8e2d2" stroke-width="2"/>'
            f'<rect x="{x-16}" y="{y-10}" width="32" height="14" rx="2" fill="#f5efe0" stroke-width="3.5"/>'
            f'<path d="M{x-19} {y-10} L{x} {y-24} L{x+19} {y-10} Z" fill="#e04a3a" stroke-width="3.5"/>'
            f'<path d="M{x-6} {y-14} L{x} {y-24} L{x+6} {y-14} Z" fill="#fff" stroke="none"/>'
            f'<path d="M{x+16} {y-24} V{y-40}" stroke="{OL}" stroke-width="2.5"/><path d="M{x+16} {y-40} h12 l-4 4 l4 4 h-12 z" fill="#f0c040" stroke-width="2"/>')


def _sandcastle(x, y):
    o = [sh_ellipse(x + 6, y + 4, 44, 10)]
    o.append(f'<rect x="{x-34}" y="{y-20}" width="68" height="24" rx="3" fill="#e9c47c" stroke-width="3.5"/>')
    for tx in (x - 30, x + 30):
        o.append(f'<rect x="{tx-8}" y="{y-36}" width="16" height="40" rx="2" fill="#e9c47c" stroke-width="3.5"/>'
                 + "".join(f'<rect x="{tx-8+k*6}" y="{y-41}" width="4" height="6" fill="#e9c47c" stroke-width="2"/>' for k in range(3)))
    o.append(f'<rect x="{x-11}" y="{y-46}" width="22" height="30" rx="2" fill="#f0cf8c" stroke-width="3.5"/>'
             f'<path d="M{x-13} {y-46} L{x} {y-62} L{x+13} {y-46} Z" fill="#e0a85a" stroke-width="3"/>'
             f'<path d="M{x} {y-62} V{y-74}" stroke="{OL}" stroke-width="2"/><path d="M{x} {y-74} l12 3 l-12 3 z" fill="#e04a3a" stroke-width="1.6"/>'
             f'<path d="M{x-6} {y+4} V{y-8} Q{x} {y-15} {x+6} {y-8} V{y+4} Z" fill="#a8743a" stroke-width="2.5"/>')
    for k in range(-2, 3):
        o.append(f'<circle cx="{x+k*12}" cy="{y-8}" r="1.6" fill="#c9a05a" stroke="none"/>')
    return "".join(o)


def _shell(x, y, c="#f6d3c8"):
    return f'<path d="M{x-5} {y+3} Q{x} {y-7} {x+5} {y+3} Z" fill="{c}" stroke-width="1.8"/><path d="M{x} {y+3} V{y-3}" stroke="{OL}" stroke-width="1"/>'


def level7_bg():
    rnd = random.Random(77)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#f3dca2" stroke="none"/>']
    # kum dokusu
    for _ in range(420):
        x, y = rnd.uniform(X0, 750), rnd.uniform(110, SHORE)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([1, 1.5, 2])}" fill="#dcc07e" stroke="none" opacity=".6"/>')
    # sahil şeridi (promenat): üstte taş kaplama, dalgalı kum sınırı
    edge = "".join(f" Q{x+20} {118 + (8 if (x // 40) % 2 else -2)} {x+40} 112" for x in range(X0, 760, 40))
    o.append(f'<path d="M{X0} 0 H760 V112 L760 112 H{X0} Z" fill="#e6dccb" stroke="none"/>')
    o.append(f'<path d="M{X0} 112{edge} V0 H{X0} Z" fill="#e6dccb" stroke="none"/>')
    o.append(f'<path d="M{X0} 112{edge}" fill="none" stroke-width="3" stroke="#c9b27e"/>')
    for _ in range(160):
        x, y = rnd.uniform(X0, 750), rnd.uniform(0, 105)
        o.append(f'<rect x="{x:.0f}" y="{y:.0f}" width="9" height="5" fill="#d3c7b0" stroke="none" opacity=".7"/>')
    # deniz
    o.append(f'<rect x="{X0}" y="{SHORE}" width="{FULLW}" height="{372-SHORE}" fill="#3aa3cf" stroke="none"/>')
    o.append(f'<rect x="{X0}" y="{SHORE+40}" width="{FULLW}" height="60" fill="#2f8fc0" stroke="none"/>')
    o.append(f'<rect x="{X0}" y="{SHORE}" width="{FULLW}" height="12" fill="#7fd3ec" stroke="none" opacity=".8"/>')
    foam = "".join(f" q7 -5 14 0 q7 5 14 0" for _ in range(0, FULLW, 28))
    o.append(f'<path d="M{X0} {SHORE} {foam}" fill="none" stroke="#fffaf0" stroke-width="4"/>')
    o.append(f'<path d="M{X0} {SHORE-4} {foam}" fill="none" stroke="#e8f6fb" stroke-width="2" opacity=".7"/>')
    for _ in range(36):
        x, y = rnd.uniform(X0, 740), rnd.uniform(SHORE + 18, 356)
        o.append(f'<path d="M{x:.0f} {y:.0f} q6 -4 12 0 q6 4 12 0" fill="none" stroke="#bfe9f7" stroke-width="2" opacity=".7"/>')
    # şamandıra hattı + yelkenli
    for k in range(14):
        x = 20 + k * 46
        o.append(f'<circle cx="{x}" cy="338" r="4" fill="{"#e04a3a" if k % 2 else "#f5efe0"}" stroke-width="2"/>')
    o.append(f'<path d="M{X0} 338 H750" stroke="#f5efe0" stroke-width="1.2" stroke-dasharray="3 5" opacity=".8"/>')
    for sx, sy in [(-50, 320), (700, 300)]:
        o.append(f'<path d="M{sx-20} {sy} H{sx+22} L{sx+14} {sy+9} H{sx-14} Z" fill="#fffaf0" stroke-width="3"/>'
                 f'<path d="M{sx} {sy} V{sy-34} L{sx+18} {sy-4} Z" fill="#f6d36a" stroke-width="3"/>')
    # sahil kulübeleri (üst kenar)
    cols = [("#e04a3a", "#fffaf0"), ("#4a90d9", "#fffaf0"), ("#5fae6a", "#fffaf0"), ("#f0c040", "#fffaf0"), ("#e07aa8", "#fffaf0")]
    for k, x in enumerate([-70, -30, 30, 70, 230, 270, 380, 420, 560, 600, 680, 720]):
        o.append(_hut(x, 6, *cols[k % len(cols)]))
    # dondurma tezgâhları yeri boş (oyun çizer) — çevresine masa-şemsiye

    # şemsiyeler, havlular, deniz kabukları
    for x, y, c in [(-40, 220, "#5fae6a"), (690, 215, "#e07aa8"), (-60, 160, "#4a90d9"), (700, 150, "#e04a3a"), (24, 112, "#f0c040"), (616, 112, "#5fae6a")]:
        o.append(_umbrella(x, y, c, "#fffaf0"))
    for x, y, c, r in [(-24, 236, "#4a90d9", 10), (676, 240, "#e07aa8", -12)]:
        o.append(_towel(x, y, c, r))
    for _ in range(22):
        o.append(_shell(rnd.uniform(X0 + 10, 740), rnd.uniform(SHORE - 22, SHORE - 6), rnd.choice(["#f6d3c8", "#fff3e0", "#f2c9a0"])))
    # yollar: promenatta taş, kumda ahşap iskele
    for d in (L7_A, L7_B):
        o.append(path(d, 38, OL) + path(d, 30, "#cfc0a0") + path(d, 30, "#bfae8a", extra='stroke-dasharray="1 10"'))
    for d in ("M200 112 V140 H60 V210 H250 V180 H320", "M440 112 V140 H580 V210 H390 V180 H320", L7_S_LAND, L7_D_LAND):
        o.append(boardwalk(d))
    # palmiyeler (promenat)
    for x, y in [(110, 52), (250, 52), (330, 98), (400, 46), (530, 40), (620, 98), (-60, 98), (-90, 52), (700, 52), (730, 98)]:
        o.append(_palm(x, y, 1.0, rnd))
    # kumdan kale (yuvanın arkası) + cankurtaran kuleleri
    o.append(_sandcastle(320, 150))
    o.append(_lifeguard(130, 186) + _lifeguard(510, 186))
    # kale önü bayrak süsü
    o.append(f'<path d="M262 120 Q320 132 378 120" fill="none" stroke="{OL}" stroke-width="1.5"/>' +
             "".join(f'<path d="M{270+k*14} {123+ (3 if 2 < k < 6 else 1)} l5 9 l5 -9 z" fill="{["#e04a3a", "#f0c040", "#4a90d9", "#5fae6a"][k % 4]}" stroke-width="1.2"/>' for k in range(8)))
    # kenar yol uzantıları
    o.append(_ext_roads([f"M{X0} 70 H16", f"M626 60 H{750}"], ((38, OL), (30, "#cfc0a0"))))
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


# --------------------------------------------------------------------------- L8 · KARLI DAĞ (Zirve Kulübesi)
L8_A = "M-10 310 H230 V250 H90 V180 H250 V115 H320 V74"
L8_B = "M650 310 H410 V250 H550 V180 H390 V115 H320"


def _rock(x, y, w, h, c="#8c8a94", snow=True):
    pts = f"M{x-w/2} {y} L{x-w/3} {y-h*.7} L{x-w/8} {y-h} L{x+w/5} {y-h*.8} L{x+w/2} {y-h*.2} L{x+w/2} {y} Z"
    o = sh_ellipse(x + 5, y + 2, w * .55, 5) + f'<path d="{pts}" fill="{c}" stroke-width="3.5"/>'
    o += f'<path d="M{x-w/8} {y-h} L{x+w/5} {y-h*.8} L{x+w/10} {y-h*.5} L{x-w/6} {y-h*.62} Z" fill="#fff" opacity=".22" stroke="none"/>'
    if snow:
        o += f'<path d="M{x-w/3+2} {y-h*.68} L{x-w/8} {y-h} L{x+w/5} {y-h*.8} L{x+w/4} {y-h*.6} Q{x} {y-h*.72} {x-w/4} {y-h*.55} Z" fill="#fbfdff" stroke-width="2"/>'
    return o


def _mtn_hut(x, y):
    """Zirve kulübesi (yuvanın evi): ahşap dağ evi, karlı çatı, baca dumanı."""
    return (sh_ellipse(x + 8, y + 4, 52, 10) +
            f'<rect x="{x-40}" y="{y-34}" width="80" height="38" rx="2" fill="#a8743a" stroke-width="4"/>'
            + "".join(f'<path d="M{x-40} {y-26+k*8} H{x+40}" stroke="#8a5a2b" stroke-width="2"/>' for k in range(4))
            + f'<path d="M{x-50} {y-30} L{x} {y-66} L{x+50} {y-30} Z" fill="#fbfdff" stroke-width="4"/>'
            f'<path d="M{x-50} {y-30} L{x+50} {y-30}" stroke="#cfe0ee" stroke-width="3"/>'
            f'<rect x="{x+18}" y="{y-66}" width="10" height="18" fill="#7a7a84" stroke-width="2.5"/>'
            f'<circle cx="{x+26}" cy="{y-74}" r="5" fill="#e8eef4" stroke="none" opacity=".8"/><circle cx="{x+32}" cy="{y-84}" r="7" fill="#e8eef4" stroke="none" opacity=".6"/>'
            f'<rect x="{x-30}" y="{y-24}" width="14" height="12" fill="#ffe08a" stroke-width="2.5"/><rect x="{x+16}" y="{y-24}" width="14" height="12" fill="#ffe08a" stroke-width="2.5"/>'
            f'<rect x="{x-7}" y="{y-20}" width="14" height="24" fill="#6e4620" stroke-width="2.5"/>')


def _cable_station(x, y):
    return (sh_ellipse(x + 6, y + 4, 26, 6) +
            f'<rect x="{x-20}" y="{y-22}" width="40" height="26" rx="3" fill="#d9dde2" stroke-width="3.5"/>'
            f'<path d="M{x-24} {y-22} H{x+24} L{x+18} {y-32} H{x-18} Z" fill="#c0392b" stroke-width="3"/>'
            f'<rect x="{x-10}" y="{y-14}" width="20" height="18" fill="#5e6a74" stroke-width="2"/>')


def level8_bg():
    rnd = random.Random(88)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#e9f0f6" stroke="none"/>']
    # yamaç kuşakları: altta orman çimeni, ortada kayalık-karlı, üstte kar
    o.append(f'<path d="M{X0} 360 V262 Q120 248 240 262 T480 258 T760 262 V360 Z" fill="#9cc48a" stroke="none"/>')
    o.append(f'<path d="M{X0} 262 Q120 248 240 262 T480 258 T760 262" fill="none" stroke="#7fae6e" stroke-width="3"/>')
    o.append(f'<path d="M{X0} 262 V205 Q140 196 260 206 T520 200 T760 206 V262 Q480 258 240 262 T{X0} 262 Z" fill="#c9ccd2" stroke="none" opacity=".75"/>')
    for _ in range(260):  # kar parıltısı ve taşlar
        x, y = rnd.uniform(X0, 750), rnd.uniform(0, 250)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([1, 1.5])}" fill="#ffffff" stroke="none" opacity=".9"/>')
    for _ in range(70):
        x, y = rnd.uniform(X0, 750), rnd.uniform(200, 262)
        o.append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rnd.randint(3, 6)}" ry="2.5" fill="#9a98a2" stroke="none" opacity=".5"/>')
    for _ in range(90):
        x, y = rnd.uniform(X0, 750), rnd.uniform(270, 358)
        o.append(f'<path d="M{x:.0f} {y:.0f} l2 -6 l2 6 l2 -5 l2 5" fill="none" stroke="#6b9a4a" stroke-width="1.5"/>')
    for k in range(9):  # yamaç eş yükselti çizgileri (kar gölgesi)
        y = 30 + k * 24
        o.append(f'<path d="M{X0} {y} Q{60+k*9} {y-10} 200 {y+4} T460 {y} T760 {y+6}" fill="none" stroke="#d3e0ec" stroke-width="5" opacity=".7"/>')
    # kardan adam + kayak işaretleri
    o.append(sh_ellipse(484, 236, 14, 4) + '<circle cx="480" cy="226" r="11" fill="#fbfdff" stroke-width="3"/><circle cx="480" cy="208" r="8" fill="#fbfdff" stroke-width="3"/>'
             '<path d="M480 208 l8 2 l-8 2 z" fill="#f08a2a" stroke-width="1.2"/><rect x="473" y="196" width="14" height="5" fill="#3a3a44" stroke-width="2"/><rect x="476" y="187" width="8" height="10" fill="#3a3a44" stroke-width="2"/>')
    # buzul gölü (dekor) ve dere
    o.append(f'<ellipse cx="320" cy="214" rx="46" ry="16" fill="#bfe3f2" stroke-width="3.5"/><path d="M296 212 q8 -4 16 0 M326 218 q8 -4 16 0" fill="none" stroke="#fff" stroke-width="2"/>')
    # kayalar ve zirveler (yolların dışında)
    for x, y, w, h in [(40, 140, 60, 54), (600, 140, 60, 54), (36, 60, 44, 40), (604, 62, 44, 40), (150, 40, 40, 30), (500, 36, 40, 30),
                       (-60, 120, 70, 70), (700, 110, 70, 70), (-40, 230, 50, 40), (690, 230, 50, 40), (440, 88, 30, 22), (190, 86, 30, 22)]:
        o.append(_rock(x, y, w, h))
    # çam ormanı (alt kuşak + kenarlar)
    for x, y in [(30, 352), (60, 290), (150, 290), (176, 352), (270, 300), (300, 352), (350, 300), (370, 352), (470, 290), (500, 352), (590, 290), (612, 352),
                 (-80, 300), (-50, 340), (-20, 280), (680, 290), (710, 340), (740, 300), (120, 224), (520, 226)]:
        o.append(pine(x, y, rnd.uniform(.9, 1.2), snow=y < 300))
    # yollar: karlı patika (sıkışmış kar + iz)
    for d in (L8_A, L8_B):
        o.append(path(d, 38, OL) + path(d, 30, "#d8c7a6") + path(d, 22, "#e6d9bd") + path(d, 3, "#bba57e", extra='stroke-dasharray="4 8" opacity=".7"'))
    # teleferik: A üzerinde 160,310 -> 250,145 (kablo + istasyonlar)
    o.append(f'<path d="M160 296 L250 132" stroke="{OL}" stroke-width="3"/><path d="M166 296 L256 132" stroke="{OL}" stroke-width="3"/>')
    o.append(f'<g><rect x="196" y="218" width="18" height="14" rx="3" fill="#c0392b" stroke-width="2.5"/><path d="M205 218 V206" stroke="{OL}" stroke-width="2"/></g>')
    o.append(_cable_station(150, 296) + _cable_station(262, 134))
    # zirve kulübesi ve bayrak
    o.append(f'<g transform="translate(320 52) scale(.78) translate(-320 -52)">{_mtn_hut(320, 52)}</g>')
    o.append(f'<path d="M370 44 V14" stroke="{OL}" stroke-width="2.5"/><path d="M370 14 h16 l-4 5 l4 5 h-16 z" fill="#e04a3a" stroke-width="2"/>')
    # kenar yol uzantıları
    o.append(_ext_roads([f"M{X0} 310 H16", f"M626 310 H750"], ((38, OL), (30, "#d8c7a6"), (22, "#e6d9bd"))))
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


# --------------------------------------------------------------------------- L9 · KRALLIK ŞATOSU
L9_A = "M-10 90 H160 V230 H320 V195 H522"
L9_B = "M240 -10 V140 H320 V195"
CASTLE = (450, 100, 160, 190)  # x, y, w, h (avlu duvarları)


def _cottage(x, y, roof="#b5654a", wall="#f1e3c4", w=40, h=30):
    return (sh_ellipse(x + 6, y + h + 2, w * .6, 6) +
            f'<rect x="{x-w/2}" y="{y}" width="{w}" height="{h}" fill="{wall}" stroke-width="3.5"/>'
            + "".join(f'<path d="M{x-w/2} {y+k*8} H{x+w/2}" stroke="#c9a87a" stroke-width="1.5" opacity=".7"/>' for k in range(1, 4))
            + f'<path d="M{x-w/2-5} {y+2} L{x} {y-18} L{x+w/2+5} {y+2} Z" fill="{roof}" stroke-width="3.5"/>'
            f'<rect x="{x-5}" y="{y+h-14}" width="10" height="14" fill="#6e4620" stroke-width="2"/><rect x="{x+8}" y="{y+8}" width="8" height="8" fill="#8fd0f0" stroke-width="2"/>')


def _tower(x, y, r=17, roof="#3f5a9a", flag="#e04a3a"):
    return (sh_ellipse(x + 6, y + 6, r + 4, 7) +
            f'<rect x="{x-r}" y="{y-26}" width="{2*r}" height="30" fill="#bdb6a8" stroke-width="4"/>'
            + "".join(f'<path d="M{x-r} {y-18+k*9} H{x+r}" stroke="#a39c8e" stroke-width="1.5"/>' for k in range(3))
            + f'<ellipse cx="{x}" cy="{y-26}" rx="{r+3}" ry="7" fill="#cfc8ba" stroke-width="3.5"/>'
            f'<path d="M{x-r-3} {y-26} L{x} {y-62} L{x+r+3} {y-26} Z" fill="{roof}" stroke-width="3.5"/>'
            f'<path d="M{x} {y-62} V{y-76}" stroke="{OL}" stroke-width="2"/><path d="M{x} {y-76} h14 l-4 4 l4 4 h-14 z" fill="{flag}" stroke-width="1.8"/>')


def _windmill(x, y):
    o = [sh_ellipse(x + 6, y + 4, 18, 6), f'<path d="M{x-12} {y+4} L{x-8} {y-34} H{x+8} L{x+12} {y+4} Z" fill="#f1e3c4" stroke-width="3.5"/>',
         f'<path d="M{x-10} {y-34} L{x} {y-46} L{x+10} {y-34} Z" fill="#b5654a" stroke-width="3"/>']
    for a in (20, 110, 200, 290):
        r = math.radians(a)
        ex, ey = x + 30 * math.cos(r), y - 32 + 30 * math.sin(r)
        px, py = -math.sin(r) * 5, math.cos(r) * 5
        o.append(f'<path d="M{x} {y-32} L{ex:.1f} {ey:.1f} L{ex+px:.1f} {ey+py:.1f} L{x+px*.3:.1f} {y-32+py*.3:.1f} Z" fill="#f5efe0" stroke-width="2.5"/>')
    o.append(f'<circle cx="{x}" cy="{y-32}" r="3" fill="{OL}" stroke="none"/>')
    return "".join(o)


def level9_bg():
    rnd = random.Random(99)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#8fc46a" stroke="none"/>']
    for _ in range(150):
        x, y = rnd.uniform(X0, 750), rnd.uniform(0, 360)
        o.append(f'<path d="M{x:.0f} {y:.0f} l2 -6 l2 6 l2 -5 l2 5" fill="none" stroke="#6ea24e" stroke-width="1.5"/>')
    for _ in range(40):
        x, y = rnd.uniform(X0, 750), rnd.uniform(0, 360)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="2.2" fill="{rnd.choice(["#f6e36a", "#fffaf0", "#e07aa8"])}" stroke="none"/>')
    # tarlalar (sol alt) ve turnuva alanı
    for x, y, w, h, c in [(100, 250, 60, 92, "#d9c26a"), (-90, 250, 90, 92, "#c9b25a"), (-90, 130, 80, 100, "#a8c46a")]:
        o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="4" fill="{c}" stroke-width="3"/>'
                 + "".join(f'<path d="M{x+4} {y+8+k*10} H{x+w-4}" stroke="#b39c48" stroke-width="2" opacity=".7"/>' for k in range(int(h // 10) - 1)))
    o.append(f'<rect x="180" y="262" width="210" height="84" rx="8" fill="#a9d07a" stroke-width="3.5"/>'
             f'<path d="M196 304 H374" stroke="#f5efe0" stroke-width="5"/><path d="M196 304 H374" stroke="#c0392b" stroke-width="5" stroke-dasharray="12 12"/>')
    for k in range(7):  # turnuva sancakları
        x = 192 + k * 30
        o.append(f'<path d="M{x} 262 V246" stroke="{OL}" stroke-width="2"/><path d="M{x} 246 l12 4 l-12 4 z" fill="{["#e04a3a", "#3f5a9a", "#f0c040"][k % 3]}" stroke-width="1.5"/>')
    # hendek (şato çevresi) — su
    cx, cy, cw, chh = CASTLE
    o.append(f'<rect x="{cx-28}" y="{cy-26}" width="{cw+56}" height="{chh+52}" rx="26" fill="#4aa8d8" stroke-width="4"/>')
    o.append(f'<rect x="{cx-10}" y="{cy-8}" width="{cw+20}" height="{chh+16}" rx="10" fill="#8fc46a" stroke-width="3"/>')
    for x, y in [(436, 130), (436, 260), (520, 82), (580, 306), (626, 200)]:
        o.append(f'<path d="M{x-6} {y} q3 -3 6 0 q3 3 6 0" fill="none" stroke="#bfe9f7" stroke-width="2"/>')
    # alt hendek kanalı (ördekler buradan gelir): 600,372 -> 600,320 -> 420,320 -> 420,210
    o.append(path("M600 306 H760", 30, OL) + path("M600 306 H760", 24, "#4aa8d8"))
    # şato duvarları, avlu
    o.append(f'<rect x="{cx}" y="{cy}" width="{cw}" height="{chh}" rx="4" fill="#d9cfb8" stroke-width="4"/>')
    o.append(f'<rect x="{cx+14}" y="{cy+14}" width="{cw-28}" height="{chh-28}" rx="3" fill="#cdbf9c" stroke-width="3"/>')
    for k in range(int(cw // 12)):
        o.append(f'<rect x="{cx+2+k*12}" y="{cy-5}" width="7" height="7" fill="#d9cfb8" stroke-width="2"/><rect x="{cx+2+k*12}" y="{cy+chh-2}" width="7" height="7" fill="#d9cfb8" stroke-width="2"/>')
    for k in range(int(chh // 12)):
        o.append(f'<rect x="{cx+cw-2}" y="{cy+2+k*12}" width="7" height="7" fill="#d9cfb8" stroke-width="2"/>')
    # avlu taşları, kuyu
    for _ in range(60):
        x, y = rnd.uniform(cx + 20, cx + cw - 20), rnd.uniform(cy + 20, cy + chh - 20)
        o.append(f'<rect x="{x:.0f}" y="{y:.0f}" width="8" height="5" fill="#bcae8a" stroke="none" opacity=".7"/>')
    o.append(f'<circle cx="575" cy="245" r="10" fill="#8a8a94" stroke-width="3"/><circle cx="575" cy="245" r="5" fill="#3a6a8a" stroke="none"/>')
    # ana kule (donjon) — avlunun kuzey-doğusu, yuvanın arkasında
    o.append(f'<rect x="548" y="118" width="48" height="56" rx="3" fill="#cfc8ba" stroke-width="4"/>'
             f'<path d="M544 120 L572 92 L600 120 Z" fill="#3f5a9a" stroke-width="4"/>'
             f'<path d="M556 150 v-10 q8 -8 16 0 v10 z M576 150 v-10 q8 -8 16 0 v10 z" fill="#5e6a74" stroke-width="2"/>'
             f'<path d="M572 92 V72" stroke="{OL}" stroke-width="2.5"/><path d="M572 72 h18 l-5 5 l5 5 h-18 z" fill="#f0c040" stroke-width="2"/>')
    # yollar: toprak yol, köy içinde arnavut kaldırımı
    for d in (L9_A, L9_B):
        o.append(path(d, 38, OL) + path(d, 30, "#c9a66b") + path(d, 30, "#b8955c", extra='stroke-dasharray="2 12"'))
    # asma köprü (oyun kalkık/inik çizer; burada sabit zemin ve zincir yuvaları)
    o.append(f'<rect x="420" y="181" width="32" height="28" fill="#8a5a2b" stroke-width="3"/>'
             + "".join(f'<path d="M{424+k*7} 182 V208" stroke="#6e4620" stroke-width="2"/>' for k in range(4)))
    o.append(f'<rect x="446" y="176" width="10" height="38" fill="#bdb6a8" stroke-width="3"/>')
    # köy evleri ve değirmen
    for x, y, rf in [(60, 24, "#b5654a"), (110, 30, "#8a5a44"), (330, 26, "#b5654a"), (390, 64, "#8a5a44"), (60, 150, "#8a5a44"),
                     (300, 82, "#b5654a"), (-60, 30, "#b5654a"), (690, 30, "#8a5a44"), (680, 330, "#b5654a")]:
        o.append(_cottage(x, y, rf))
    o.append(_windmill(64, 232))
    for x, y in [(26, 210), (410, 30), (150, 330), (700, 120), (720, 220), (-30, 340), (640 + 70, 280), (390, 110)]:
        o.append(f'{sh_ellipse(x+4, y+6, 14, 5)}<circle cx="{x}" cy="{y}" r="14" fill="#3d7a33" stroke-width="3.5"/><circle cx="{x-4}" cy="{y-4}" r="5" fill="#fff" opacity=".18" stroke="none"/>')
    # köşe kuleleri (2'si oyun slotu: 455,105 ve 455,285 — oyun çatı yuvası olarak üstüne çizer)
    o.append(_tower(cx, cy + 8) + _tower(cx + cw, cy + 8, flag="#f0c040") + _tower(cx, cy + chh + 4, flag="#f0c040") + _tower(cx + cw, cy + chh + 4))
    o.append(_ext_roads([f"M{X0} 90 H16"], ((38, OL), (30, "#c9a66b"))))
    o.append(path("M240 -12 V2", 38, OL, extra="") + path("M240 -12 V2", 30, "#c9a66b"))
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


# --------------------------------------------------------------------------- L10 · TİTAN (Satürn'ün ayı)
L10_A = "M-10 180 H120 V90 H260 V180 H320"
L10_B = "M650 180 H520 V270 H380 V180 H320"


def _saturn(x, y, r):
    """Satürn: halkanın arka yarısı → gezegen → ön yarısı."""
    R, rr, rot = r * 2.1, r * .55, f'transform="rotate(-14 {x} {y})"'
    ring = lambda sweep_from, sweep_to, op: (f'<path d="M{sweep_from:.1f} {y} A{R:.1f} {rr:.1f} 0 0 1 {sweep_to:.1f} {y}" fill="none" stroke="{OL}" stroke-width="{r*.3:.1f}" {rot}/>'
                                            f'<path d="M{sweep_from:.1f} {y} A{R:.1f} {rr:.1f} 0 0 1 {sweep_to:.1f} {y}" fill="none" stroke="#e8d3a2" stroke-width="{r*.2:.1f}" {rot} opacity="{op}"/>'
                                            f'<path d="M{sweep_from:.1f} {y} A{R*.86:.1f} {rr*.86:.1f} 0 0 1 {sweep_to - (R*.14 if sweep_to > x else -R*.14):.1f} {y}" fill="none" stroke="#c9a86a" stroke-width="{r*.06:.1f}" {rot} opacity=".8"/>')
    o = [ring(x - R, x + R, 1)]
    o.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#e8c983" stroke-width="4"/>')
    for k, c in enumerate(["#d9b26a", "#f2dca2", "#c99a52", "#efd59a"]):
        yy = y - r * .6 + k * r * .35
        hw = math.sqrt(max(0, r * r - (yy - y) ** 2)) - 2
        o.append(f'<path d="M{x-hw:.1f} {yy:.1f} Q{x} {yy+5:.1f} {x+hw:.1f} {yy:.1f}" fill="none" stroke="{c}" stroke-width="{r*.16:.1f}"/>')
    o.append(f'<circle cx="{x-r*.35:.1f}" cy="{y-r*.35:.1f}" r="{r*.3:.1f}" fill="#fff" opacity=".22" stroke="none"/>')
    o.append(ring(x + R, x - R, 1))
    return "".join(o)


def _jupiter(x, y, r):
    o = [f'<circle cx="{x}" cy="{y}" r="{r}" fill="#e0b48a" stroke-width="3.5"/>']
    for k, c in enumerate(["#c98a5a", "#f2d6b4", "#b5744a", "#efd0aa", "#c98a5a"]):
        yy = y - r * .7 + k * r * .35
        hw = math.sqrt(max(0, r * r - (yy - y) ** 2))
        o.append(f'<path d="M{x-hw:.1f} {yy:.1f} H{x+hw:.1f}" stroke="{c}" stroke-width="{r*.14:.1f}"/>')
    o.append(f'<ellipse cx="{x+r*.3:.1f}" cy="{y+r*.3:.1f}" rx="{r*.22:.1f}" ry="{r*.12:.1f}" fill="#c0503a" stroke-width="1.5"/>')
    return "".join(o)


def _dome(x, y, r):
    """Biyokubbe (yuvanın evi): cam kubbe, içinde yeşillik."""
    return (sh_ellipse(x + 6, y + 6, r + 6, 9) +
            f'<ellipse cx="{x}" cy="{y}" rx="{r+6}" ry="{r*.35+4:.0f}" fill="#9aa4b4" stroke-width="4"/>'
            f'<path d="M{x-r} {y} A{r} {r} 0 0 1 {x+r} {y} Z" fill="#7fd0a8" stroke-width="4"/>'
            f'<circle cx="{x-r*.4:.0f}" cy="{y-r*.3:.0f}" r="{r*.25:.0f}" fill="#4f9a3a" stroke-width="2"/><circle cx="{x+r*.35:.0f}" cy="{y-r*.25:.0f}" r="{r*.2:.0f}" fill="#5fae6a" stroke-width="2"/>'
            f'<path d="M{x-r} {y} A{r} {r} 0 0 1 {x+r} {y}" fill="#bfe9ff" opacity=".35" stroke-width="4"/>'
            + "".join(f'<path d="M{x+r*math.cos(math.radians(a)):.1f} {y-r*math.sin(math.radians(a)):.1f} Q{x} {y-r*1.05:.1f} {x-r*math.cos(math.radians(a)):.1f} {y-r*math.sin(math.radians(a)):.1f}" fill="none" stroke="#e8f6ff" stroke-width="1.5" opacity=".8"/>' for a in (20, 50))
            + f'<path d="M{x} {y-r} V{y}" stroke="#e8f6ff" stroke-width="1.5" opacity=".8"/>'
            f'<path d="M{x-r*.55:.0f} {y-r*.7:.0f} Q{x-r*.2:.0f} {y-r*.95:.0f} {x+r*.1:.0f} {y-r*.92:.0f}" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>')


def _pad(x, y, r=22):
    return (f'<ellipse cx="{x}" cy="{y}" rx="{r+5}" ry="{r*.5+3:.0f}" fill="#5e6a7a" stroke-width="3.5"/>'
            f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r*.5:.0f}" fill="#7d8a9c" stroke-width="2"/>'
            f'<path d="M{x-7} {y-5} V{y+5} M{x+7} {y-5} V{y+5} M{x-7} {y} H{x+7}" stroke="#f0c040" stroke-width="3"/>'
            + "".join(f'<circle cx="{x+(r+2)*math.cos(a):.1f}" cy="{y+(r*.5+1.5)*math.sin(a):.1f}" r="2" fill="#ffd34a" stroke="none"/>' for a in [k * math.pi / 4 for k in range(8)]))


def _antenna(x, y):
    return (sh_ellipse(x + 4, y + 3, 12, 4) + f'<path d="M{x} {y} V{y-26}" stroke="{OL}" stroke-width="3"/>'
            f'<path d="M{x-14} {y-34} Q{x} {y-20} {x+14} {y-34}" fill="#d9dde2" stroke-width="3"/><circle cx="{x}" cy="{y-30}" r="2.5" fill="#ff6a5a" stroke="none"/>')


def level10_bg():
    rnd = random.Random(1010)
    o = [f'<rect x="{X0}" width="{FULLW}" height="360" fill="#c9a26a" stroke="none"/>']
    # Titan yüzeyi: turuncu-bej toz, kraterler
    for _ in range(300):
        x, y = rnd.uniform(X0, 750), rnd.uniform(0, 360)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([1, 1.5, 2])}" fill="#b38a54" stroke="none" opacity=".6"/>')
    for x, y, r in [(40, 300, 22), (580, 112, 14), (470, 140, 14), (180, 330, 16), (-50, 260, 24), (700, 300, 20), (300, 320, 12), (620, 340, 14), (-70, 60, 18), (720, 150, 16)]:
        o.append(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r*.6:.0f}" fill="#a77d48" stroke-width="3"/>'
                 f'<ellipse cx="{x+2}" cy="{y+2}" rx="{r*.7:.0f}" ry="{r*.4:.0f}" fill="#966c3a" stroke="none"/>'
                 f'<path d="M{x-r} {y-1} A{r} {r*.6:.0f} 0 0 1 {x+r} {y-1}" fill="none" stroke="#e0bd86" stroke-width="2.5"/>')
    # metan gölleri (Titan'ın gerçek sıvı metan/etan gölleri) — su yuvaları burada
    o.append(f'<path d="M150 230 Q160 205 205 208 Q250 212 252 236 Q250 262 205 262 Q160 262 150 230 Z" fill="#3a5f7a" stroke-width="4"/>'
             f'<path d="M170 226 q8 -4 16 0 M206 244 q8 -4 16 0" fill="none" stroke="#8fb4cc" stroke-width="2"/>')
    o.append(f'<path d="M430 92 Q440 66 490 68 Q540 72 540 100 Q536 124 488 124 Q440 122 430 92 Z" fill="#3a5f7a" stroke-width="4"/>'
             f'<path d="M452 92 q8 -4 16 0 M490 106 q8 -4 16 0" fill="none" stroke="#8fb4cc" stroke-width="2"/>')
    # ufuk: sağ üstte büyük Satürn (Titan'dan bakınca gökyüzünü kaplar), solda uzak Jüpiter
    sky = f"M{X0} 0 H760 V30 Q640 34 560 30 Q480 26 440 40 Q400 50 330 36 Q260 24 200 40 Q160 60 130 96 Q90 110 40 104 Q0 100 {X0} 96 Z"
    o.append(f'<path d="{sky}" fill="#3b3a7a" stroke="none"/>')
    for _ in range(110):
        x, y = rnd.uniform(X0, 750), rnd.uniform(2, 60)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([1, 1, 1.5, 2])}" fill="#fffaf0" stroke="none" opacity=".9"/>')
    o.append(f'<path d="{sky}" fill="#5a4a9a" stroke="none" opacity=".25"/>')
    o.append(_saturn(62, 60, 26))
    o.append(_jupiter(420, 22, 12))
    o.append(f'<path d="M{X0} 96 Q0 100 40 104 Q90 110 130 96 Q160 60 200 40 Q260 24 330 36 Q400 50 440 40 Q480 26 560 30 Q640 34 760 30" fill="none" stroke="#e8b870" stroke-width="6" opacity=".8"/>')
    # istasyon koridorları (yollar): metal zemin + parlak kenar şeritleri
    for d in (L10_A, L10_B):
        o.append(path(d, 40, OL) + path(d, 32, "#aab4c2") + path(d, 26, "#c8d0dc") + path(d, 2, "#5fd0ff", extra='stroke-dasharray="8 10" opacity=".9"'))
    # roket iniş pistleri (rota R1: 200,-10 -> 200,90 ; R2: 450,372 -> 450,270)
    o.append(_pad(200, 90) + _pad(450, 270))
    # solucan deliği giriş/çıkış platformları (oyun girdabı çizer)
    o.append(f'<ellipse cx="120" cy="132" rx="22" ry="10" fill="#4a3a7a" stroke-width="3"/><ellipse cx="262" cy="148" rx="22" ry="10" fill="#4a3a7a" stroke-width="3"/>')
    # biyokubbe (yuvanın evi)
    o.append(_dome(320, 172, 34))
    # güneş panelleri, antenler, modüller
    for x, y in [(40, 230), (600, 330), (330, 300), (-60, 150), (700, 220), (-40, 330)]:
        o.append(f'{sh_ellipse(x+6, y+12, 22, 5)}<path d="M{x} {y} V{y+10}" stroke="{OL}" stroke-width="2.5"/>'
                 f'<rect x="{x-22}" y="{y-10}" width="44" height="18" rx="2" fill="#2f4f8a" stroke-width="3"/>'
                 + "".join(f'<path d="M{x-22+k*11} {y-10} V{y+8}" stroke="#7fa6e0" stroke-width="1.2"/>' for k in range(1, 4))
                 + f'<path d="M{x-22} {y-1} H{x+22}" stroke="#7fa6e0" stroke-width="1.2"/>')
    for x, y in [(90, 330), (520, 330), (530, 160), (390, 84)]:
        o.append(_antenna(x, y))
    for x, y, w, h in [(296, 62, 56, 28), (620, 250, 40, 24), (-70, 210, 48, 26), (690, 130, 50, 26)]:  # yaşam modülleri
        o.append(sh_ellipse(x + w / 2 + 6, y + h + 3, w * .55, 6) +
                 f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{h/2}" fill="#e8ecf2" stroke-width="3.5"/>'
                 + "".join(f'<circle cx="{x+10+k*14}" cy="{y+h/2}" r="3.5" fill="#5fd0ff" stroke-width="1.5"/>' for k in range(int((w - 10) // 14)))
                 + f'<rect x="{x+w/2-4}" y="{y-6}" width="8" height="6" fill="#c0392b" stroke-width="2"/>')
    o.append(_ext_roads([f"M{X0} 180 H16", f"M626 180 H750"], ((40, OL), (32, "#aab4c2"), (26, "#c8d0dc"))))
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


def write_all():
    bg = ROOT / "art" / "backgrounds"
    for k, f in [("level7_bg", level7_bg), ("level8_bg", level8_bg), ("level9_bg", level9_bg), ("level10_bg", level10_bg)]:
        (bg / f"{k}.svg").write_text(widen(f()), encoding="utf-8")
    print("Level 7-10 arka planları yazıldı")


if __name__ == "__main__":
    write_all()
