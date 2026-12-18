"""Dino Defence — vektör karakter kaynakları (SVG master).

Her karakter animasyon için adlandırılmış katmanlara (<g id="...">) ayrılır:
  tail, leg_back, body, leg_front, arm, neck, head, jaw, fx ...
Bu id'ler tools/render-assets.cjs tarafından okunur; ileride parça atlasına
(cut-out rig) dönüştürülür. Çalıştır:  python3 tools/art_source.py
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_CHAR = ROOT / "art" / "characters"
OUT_MAP = ROOT / "art" / "levels"
OL = "#2a1a12"  # tek çizgi rengi (style guide)
STROKE = f'stroke="{OL}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"'


def svg(inner, vb="0 0 256 256", shadow=(128, 232, 92), w=256, h=256):
    sh = ""
    if shadow:
        x, y, rx = shadow
        sh = f'<g id="shadow"><ellipse cx="{x}" cy="{y}" rx="{rx}" ry="11" fill="#000" opacity=".2"/></g>'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{w}" height="{h}">'
            f'{sh}<g {STROKE}>{inner}</g></svg>\n')


def eye(cx, cy, r=8, px=2, py=0, brow=None, iris="#1b1410"):
    s = (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#fff"/>'
         f'<circle cx="{cx+px}" cy="{cy+py}" r="{r*.58:.1f}" fill="{iris}" stroke="none"/>'
         f'<circle cx="{cx+px-r*.22:.1f}" cy="{cy+py-r*.28:.1f}" r="{r*.22:.1f}" fill="#fff" stroke="none"/>')
    if brow:
        s += f'<path d="{brow}" fill="none" stroke-width="6"/>'
    return s


def g(id_, body):
    return f'<g id="{id_}">{body}</g>'


def teeth(points, down=True, size=8):
    d = ""
    for x, y in points:
        d += f"M{x-4} {y} L{x} {y + (size if down else -size)} L{x+4} {y}Z "
    return f'<path d="{d}" fill="#fffaf0" stroke-width="2.5"/>'


def wool(circles, fill, ol=OL, w=10):
    """Bulut yün: önce kalın kontur, sonra dolgular -> temiz silüet."""
    a = "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{ol}" stroke="{ol}" stroke-width="{w}"/>' for x, y, r in circles)
    b = "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="none"/>' for x, y, r in circles)
    hl = "".join(f'<circle cx="{x-r*.3:.0f}" cy="{y-r*.35:.0f}" r="{r*.35:.0f}" fill="#fff" opacity=".55" stroke="none"/>' for x, y, r in circles[::2])
    return a + b + hl


HL = 'fill="#fff" opacity=".28" stroke="none"'      # parlama
SHD = 'fill="#000" opacity=".14" stroke="none"'     # gölge

# --------------------------------------------------------------------------- DINOS
DINOS = {}

DINOS["trex"] = svg(
    g("tail", '<path d="M78 150 C40 150 18 128 6 96 C28 118 54 124 86 118 Z" fill="#5b9a45"/>')
    + g("leg_back", '<path d="M92 170 L86 212 L66 218 Q60 226 72 228 L102 226 L106 176 Z" fill="#41702f"/>')
    + g("body", '<ellipse cx="118" cy="138" rx="56" ry="46" fill="#6aa84f"/>'
        '<ellipse cx="126" cy="164" rx="34" ry="16" fill="#e8d9a8" stroke="none"/>'
        f'<ellipse cx="100" cy="112" rx="24" ry="12" {HL}/>'
        '<path d="M92 104 L100 120 M110 96 L116 114 M128 96 L132 112" fill="none" stroke="#41702f" stroke-width="6"/>')
    + g("leg_front", '<ellipse cx="114" cy="168" rx="28" ry="32" fill="#5b9a45"/>'
        '<path d="M114 190 L122 218 L104 222 Q98 230 110 231 L150 230 Q154 222 140 219 L136 190 Z" fill="#5b9a45"/>'
        '<path d="M106 231 L102 238 M120 231 L118 238 M134 231 L134 238" fill="none" stroke-width="4"/>')
    + g("arm", '<path d="M158 132 Q184 134 192 150 L184 156 Q176 146 156 146 Z" fill="#5b9a45"/>'
        '<path d="M190 152 L198 154 M186 156 L190 163" fill="none" stroke-width="4"/>')
    + g("head", '<path d="M136 110 C134 64 168 46 204 50 C232 53 246 70 244 94 L244 100 L150 104 Z" fill="#6aa84f"/>'
        '<path d="M150 100 L244 98 L234 126 Q192 140 152 120 Z" fill="#8e2432"/>'
        '<path d="M168 112 Q196 124 226 114" fill="none" stroke="#c94a5a" stroke-width="7"/>'
        + teeth([(166, 100), (182, 100), (198, 99), (214, 99), (230, 98)])
        + g("jaw", '<path d="M150 118 Q192 140 234 124 L238 132 Q204 156 160 144 Q144 134 150 118 Z" fill="#5b9a45"/>'
            + teeth([(176, 128), (194, 131), (212, 129)], down=False))
        + f'<ellipse cx="188" cy="62" rx="26" ry="8" {HL}/>'
        + eye(198, 74, 9, 2, 1, "M182 60 L214 68")
        + '<path d="M232 70 L236 72" fill="none" stroke-width="4"/>'),
)

DINOS["raptor"] = svg(
    g("tail", '<path d="M80 126 C52 120 28 110 8 96 C26 122 50 140 82 146 Z" fill="#e07a2e"/>'
        '<path d="M26 108 L6 90 L18 112 L2 108 L24 122 Z" fill="#2f6f8f"/>'
        '<path d="M40 116 L48 132 M56 120 L62 136" fill="none" stroke="#8a3b12" stroke-width="5"/>')
    + g("leg_back", '<path d="M100 148 L92 184 L104 212 L86 220 L120 222 L114 208 L108 184 L118 154 Z" fill="#b85d1f"/>')
    + g("body", '<ellipse cx="118" cy="132" rx="46" ry="26" transform="rotate(-12 118 132)" fill="#e07a2e"/>'
        '<ellipse cx="122" cy="144" rx="30" ry="9" fill="#f6cf9c" stroke="none"/>'
        f'<ellipse cx="108" cy="118" rx="22" ry="7" {HL}/>'
        '<path d="M98 112 L104 126 M114 108 L118 122 M130 104 L132 118" fill="none" stroke="#8a3b12" stroke-width="6"/>')
    + g("neck", '<path d="M146 122 Q160 96 172 84 L190 96 Q174 112 162 138 Z" fill="#e07a2e"/>')
    + g("head", '<path d="M170 72 L156 60 L172 66 L166 52 L182 66 Z" fill="#2f6f8f"/>'
        '<path d="M166 84 Q176 62 206 64 Q234 68 244 84 Q240 98 206 100 L184 102 Q166 100 166 84 Z" fill="#e07a2e"/>'
        '<path d="M194 92 L242 88" fill="none" stroke-width="4"/>'
        + teeth([(204, 92), (218, 91), (232, 90)], size=6)
        + eye(194, 78, 7, 2, 0, "M182 68 L206 72"))
    + g("leg_front", '<ellipse cx="128" cy="152" rx="18" ry="22" fill="#e07a2e"/>'
        '<path d="M132 166 L124 194 L136 214 L120 222 L158 222 L150 212 L142 192 L146 168 Z" fill="#e07a2e"/>'
        '<path d="M130 214 Q114 206 122 190" fill="none" stroke-width="5"/>'
        '<path d="M122 190 L126 196" fill="none" stroke="#f2e6c8" stroke-width="3"/>')
    + g("arm", '<path d="M164 120 Q188 114 202 126 L194 134 Q180 128 162 132 Z" fill="#e07a2e"/>'
        '<path d="M166 130 L170 148 L176 132 L182 148 L188 132 Z" fill="#2f6f8f"/>')
    + g("fx", '<path d="M214 152 Q226 124 250 126 Q234 134 226 154 Z" fill="#f2e6c8"/>'
        '<path d="M196 146 L212 144 M198 158 L214 154 M204 168 L216 162" fill="none" stroke-width="3" opacity=".55"/>'),
)

DINOS["compy"] = svg(
    g("tail", '<path d="M84 136 C58 132 34 124 10 108 C28 134 54 152 86 154 Z" fill="#8cc04a"/>'
        '<path d="M34 122 L42 138 M52 128 L58 144" fill="none" stroke="#4f7a24" stroke-width="5"/>')
    + g("leg_back", '<path d="M102 156 L94 190 L104 214 L88 222 L120 222 L114 210 L110 190 L118 160 Z" fill="#6a9a34"/>')
    + g("body", '<ellipse cx="118" cy="140" rx="40" ry="26" transform="rotate(-10 118 140)" fill="#8cc04a"/>'
        '<ellipse cx="124" cy="152" rx="26" ry="9" fill="#f2e6a8" stroke="none"/>'
        f'<ellipse cx="108" cy="126" rx="18" ry="6" {HL}/>'
        '<path d="M100 120 L104 134 M114 116 L118 130 M128 114 L130 126" fill="none" stroke="#4f7a24" stroke-width="6"/>')
    + g("neck", '<path d="M142 132 Q154 108 164 98 L180 108 Q166 122 156 146 Z" fill="#8cc04a"/>')
    + g("head", '<path d="M156 98 Q162 70 192 70 Q222 72 234 90 Q232 106 200 108 L178 110 Q158 108 156 98 Z" fill="#8cc04a"/>'
        '<path d="M186 100 L232 96" fill="none" stroke-width="4"/>'
        + teeth([(196, 100), (210, 99), (224, 98)], size=6)
        + '<path d="M170 72 Q176 60 188 64" fill="none" stroke="#e0a040" stroke-width="6"/>'
        + eye(186, 84, 9, 2, 0, "M174 72 L200 78"))
    + g("leg_front", '<ellipse cx="128" cy="158" rx="16" ry="20" fill="#8cc04a"/>'
        '<path d="M132 172 L124 198 L136 214 L120 222 L156 222 L148 212 L142 196 L146 174 Z" fill="#8cc04a"/>')
    + g("arm", '<path d="M158 128 Q178 124 190 134 L184 140 Q172 136 156 140 Z" fill="#8cc04a"/>'
        '<path d="M178 138 L182 150 L186 140 L190 150 L192 138 Z" fill="#f2e6c8" stroke-width="3"/>'),
)

DINOS["maia"] = svg(  # Yuva Bekçisi: yumurtaları koruyan savaşçı Maiasaura (koyu turkuaz, sırt dikenleri, savaş boyası, diş kolye)
    g("tail", '<path d="M76 140 C48 134 22 126 4 110 C18 140 44 160 80 166 Z" fill="#2f6a72"/>'
        '<path d="M24 126 L32 142 M42 132 L48 148 M60 138 L64 154" fill="none" stroke="#173c44" stroke-width="6"/>'
        '<path d="M14 116 L20 108 L24 120 M34 124 L42 114 L44 128 M54 130 L62 120 L64 134" fill="#173c44" stroke-width="2.5"/>')
    + g("leg_back", '<path d="M84 162 L78 200 L70 222 L106 222 L104 202 L112 166 Z" fill="#265a62"/>'
        '<path d="M72 222 L68 228 M84 222 L82 229 M96 222 L96 229" fill="none" stroke-width="3.5"/>')
    + g("body", '<path d="M76 128 L84 112 L92 126 L100 108 L108 124 L118 106 L126 122 L136 110 L140 126" fill="#173c44" stroke-width="3"/>'
        '<ellipse cx="114" cy="150" rx="52" ry="36" transform="rotate(-8 114 150)" fill="#2f6a72"/>'
        '<ellipse cx="122" cy="171" rx="34" ry="10" fill="#e6d3a0" stroke="none"/>'
        f'<ellipse cx="104" cy="130" rx="24" ry="7" {HL}/>'
        '<path d="M84 128 L90 146 M102 122 L106 140 M120 120 L122 136" fill="none" stroke="#173c44" stroke-width="7"/>'
        '<path d="M150 150 L156 160" fill="none" stroke="#8ac0c4" stroke-width="3" opacity=".8"/>')
    + g("leg_front", '<ellipse cx="126" cy="172" rx="22" ry="23" fill="#2f6a72"/>'
        '<path d="M126 186 L120 206 L112 222 L148 222 L142 206 L146 188 Z" fill="#2f6a72"/>'
        '<path d="M114 222 L110 229 M126 222 L124 229 M138 222 L138 229" fill="none" stroke-width="3.5"/>')
    + g("neck", '<path d="M146 136 Q160 110 172 100 L190 112 Q174 128 162 156 Z" fill="#2f6a72"/>'
        '<path d="M140 134 Q158 126 172 108" fill="none" stroke="#6e4620" stroke-width="3.5"/>'
        '<path d="M146 131 l-2 10 l6 -8 z M154 126 l-1 11 l6 -9 z M162 119 l1 11 l5 -10 z M168 112 l2 10 l4 -10 z" fill="#f4ecd8" stroke-width="2"/>')
    + g("arm", '<path d="M150 156 Q170 156 178 170 L170 175 Q162 166 148 166 Z" fill="#2f6a72"/>'
        '<path d="M176 170 L182 174 M172 174 L176 180" fill="none" stroke-width="3"/>')
    + g("head", '<path d="M168 74 Q172 50 194 52 Q186 64 190 82 Z" fill="#e8d9b0"/>'
        '<path d="M176 70 Q180 60 188 58" fill="none" stroke="#b8a070" stroke-width="2.5"/>'
        '<path d="M166 96 Q170 70 198 70 Q222 72 232 88 L248 92 Q252 104 238 108 L200 112 Q170 112 166 96 Z" fill="#2f6a72"/>'
        '<path d="M222 98 L248 98" fill="none" stroke-width="3.5"/>'
        '<path d="M232 88 Q244 84 250 92" fill="none" stroke="#173c44" stroke-width="3"/>'
        '<path d="M182 96 L204 92 M184 104 L206 100" fill="none" stroke="#c8402a" stroke-width="4.5" stroke-linecap="round"/>'
        '<path d="M214 78 L222 86" fill="none" stroke="#8ac0c4" stroke-width="2.5"/>'
        f'<ellipse cx="190" cy="78" rx="10" ry="4" {HL}/>'
        + eye(198, 86, 8, 2, 1, "M184 74 Q198 74 212 82", iris="#c88a10")),
)

_plates = [(64, 124, 30, "#e06c3c"), (90, 108, 42, "#f0a04a"), (118, 102, 50, "#e06c3c"),
           (146, 106, 42, "#f0a04a"), (172, 118, 30, "#e06c3c")]
DINOS["stego"] = svg(
    g("plates", "".join(
        f'<path d="M{x-15} {y+12} Q{x-13} {y-h*.6:.0f} {x} {y-h} Q{x+13} {y-h*.6:.0f} {x+15} {y+12} Z" fill="{c}"/>'
        f'<path d="M{x-5} {y-h*.55:.0f} Q{x} {y-h*.8:.0f} {x+3} {y-h*.55:.0f}" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/>'
        for x, y, h, c in _plates))
    + g("tail", '<path d="M58 138 C36 134 22 124 12 110 C16 132 30 156 60 166 Z" fill="#5f9e8f"/>'
        '<path d="M16 116 L4 92 L26 112 Z M26 122 L24 96 L36 120 Z M14 126 L2 132 L20 134 Z" fill="#f2e6c8"/>'
        '<path d="M44 72 Q8 96 6 146" fill="none" stroke-width="3" stroke-dasharray="6 8" opacity=".5"/>')
    + g("leg_back", '<path d="M64 168 L62 212 L84 212 L86 172 Z M160 168 L160 212 L180 212 L182 168 Z" fill="#4c8072"/>')
    + g("body", '<ellipse cx="120" cy="148" rx="72" ry="42" fill="#5f9e8f"/>'
        '<ellipse cx="124" cy="176" rx="50" ry="9" fill="#a7d1c0" stroke="none"/>'
        f'<ellipse cx="104" cy="124" rx="34" ry="10" {HL}/>'
        '<circle cx="90" cy="148" r="7" fill="#4c8072" stroke="none"/><circle cx="118" cy="140" r="9" fill="#4c8072" stroke="none"/>'
        '<circle cx="148" cy="150" r="6" fill="#4c8072" stroke="none"/>')
    + g("leg_front", '<path d="M80 172 L78 222 L106 222 L104 176 Z M146 174 L144 222 L172 222 L170 174 Z" fill="#5f9e8f"/>'
        '<path d="M84 222 L84 228 M96 222 L96 228 M150 222 L150 228 M162 222 L162 228" fill="none" stroke-width="4"/>')
    + g("head", '<path d="M178 146 Q206 146 224 156 Q242 166 236 180 Q220 188 194 180 L176 172 Z" fill="#5f9e8f"/>'
        '<path d="M222 178 L236 175" fill="none" stroke-width="4"/>'
        + eye(214, 162, 6, 2, 0, "M204 152 L222 156")),
)

DINOS["brachio"] = svg(
    g("tail", '<path d="M62 168 C38 172 20 188 8 208 C30 198 48 194 72 192 Z" fill="#7a90bb"/>')
    + g("leg_back", '<path d="M76 186 L74 226 L96 226 L98 188 Z M150 182 L152 222 L172 222 L170 184 Z" fill="#6f84ad"/>')
    + g("body", '<ellipse cx="112" cy="170" rx="60" ry="36" fill="#8a9fc7"/>'
        '<ellipse cx="114" cy="196" rx="40" ry="8" fill="#d4ddef" stroke="none"/>'
        f'<ellipse cx="96" cy="150" rx="30" ry="9" {HL}/>'
        '<circle cx="80" cy="168" r="6" fill="#6f84ad" stroke="none"/><circle cx="104" cy="160" r="8" fill="#6f84ad" stroke="none"/>'
        '<circle cx="128" cy="172" r="5" fill="#6f84ad" stroke="none"/>')
    + g("neck", '<path d="M134 152 C148 110 164 72 178 46 L204 52 C188 82 176 122 172 166 Z" fill="#8a9fc7"/>'
        '<path d="M150 136 Q160 104 176 72" fill="none" stroke="#6f84ad" stroke-width="5"/>')
    + g("head", '<path d="M174 46 Q178 24 204 22 Q230 22 240 38 Q242 52 222 56 L200 58 Q178 58 174 46 Z" fill="#8a9fc7"/>'
        '<path d="M188 28 Q196 8 214 20" fill="#8a9fc7"/>'
        '<path d="M214 48 L238 46" fill="none" stroke-width="4"/>'
        + eye(204, 38, 6, 2, 0, "M194 28 L212 32"))
    + g("leg_front", '<path d="M88 190 L86 230 L114 230 L114 192 Z" fill="#8a9fc7"/>'
        '<path d="M146 184 Q170 170 186 182 L196 204 L172 212 L164 196 Q156 194 148 198 Z" fill="#8a9fc7"/>')
    + g("fx", '<circle cx="182" cy="232" r="9" fill="#d9c9a3" stroke-width="3"/><circle cx="200" cy="228" r="12" fill="#d9c9a3" stroke-width="3"/>'
        '<circle cx="220" cy="232" r="8" fill="#d9c9a3" stroke-width="3"/>'
        '<path d="M228 210 L242 200 M232 222 L248 220 M170 214 L160 204" fill="none" stroke-width="3"/>'),
    shadow=(120, 232, 100),
)

DINOS["pachy"] = svg(
    g("tail", '<path d="M80 130 C50 126 24 116 6 102 C26 126 52 146 84 150 Z" fill="#7b9b4a"/>'
        '<path d="M2 120 L40 122 M8 134 L44 136" fill="none" stroke-width="3" opacity=".45"/>')
    + g("leg_back", '<path d="M96 154 L88 194 L74 220 L100 222 L102 200 L110 158 Z" fill="#5e7a35"/>')
    + g("body", '<ellipse cx="116" cy="134" rx="46" ry="30" transform="rotate(-8 116 134)" fill="#7b9b4a"/>'
        '<ellipse cx="122" cy="152" rx="28" ry="9" fill="#e3d6a6" stroke="none"/>'
        f'<ellipse cx="104" cy="116" rx="22" ry="7" {HL}/>'
        '<path d="M96 108 L100 120 M112 104 L114 118" fill="none" stroke="#5e7a35" stroke-width="5"/>')
    + g("leg_front", '<ellipse cx="122" cy="158" rx="20" ry="24" fill="#7b9b4a"/>'
        '<path d="M126 174 L116 206 L104 222 L138 222 L132 208 L140 178 Z" fill="#7b9b4a"/>')
    + g("neck", '<path d="M150 118 Q170 114 182 126 L178 150 Q162 148 150 144 Z" fill="#7b9b4a"/>')
    + g("arm", '<path d="M150 140 Q166 144 168 156 L162 158 Q158 150 148 150 Z" fill="#7b9b4a"/>')
    + g("head", '<circle cx="170" cy="120" r="7" fill="#9b6a2e"/><circle cx="176" cy="138" r="6" fill="#9b6a2e"/>'
        '<path d="M176 132 Q192 156 216 150 Q232 144 230 128 L202 128 Z" fill="#7b9b4a"/>'
        '<circle cx="200" cy="112" r="32" fill="#c9893e"/>'
        f'<ellipse cx="192" cy="96" rx="16" ry="8" {HL}/>'
        '<path d="M184 128 Q200 120 222 124" fill="none" stroke="#9b6a2e" stroke-width="5"/>'
        '<path d="M214 146 L230 140" fill="none" stroke-width="4"/>'
        + eye(210, 136, 6, 2, 0, "M200 128 L220 130"))
    + g("fx", '<path d="M238 82 L242 96 L254 98 L244 106 L248 120 L236 112 L226 118 L228 104 L218 96 L232 94 Z" fill="#ffd34a"/>'),
)

DINOS["trike"] = svg(
    g("tail", '<path d="M50 148 C30 146 16 138 6 126 C14 148 30 164 52 166 Z" fill="#c26b4a"/>')
    + g("leg_back", '<path d="M56 172 L54 214 L76 214 L78 176 Z M140 176 L140 214 L160 214 L162 176 Z" fill="#9b4f33"/>')
    + g("body", '<ellipse cx="104" cy="150" rx="64" ry="42" fill="#c26b4a"/>'
        '<ellipse cx="108" cy="178" rx="44" ry="8" fill="#ecc7a8" stroke="none"/>'
        f'<ellipse cx="86" cy="126" rx="30" ry="9" {HL}/>')
    + g("frill", '<circle cx="178" cy="118" r="54" fill="#e0a050"/>'
        '<circle cx="152" cy="92" r="8" fill="#b0472f" stroke="none"/><circle cx="180" cy="80" r="9" fill="#b0472f" stroke="none"/>'
        '<circle cx="208" cy="90" r="8" fill="#b0472f" stroke="none"/><circle cx="140" cy="122" r="7" fill="#b0472f" stroke="none"/>'
        '<path d="M126 96 L114 88 L128 104 M150 70 L144 56 L160 68 M190 66 L194 52 L202 70 M222 80 L234 72 L228 88" fill="#f2e6c8" stroke-width="4"/>')
    + g("leg_front", '<path d="M70 176 L68 222 L96 222 L94 178 Z M122 178 L120 222 L148 222 L146 178 Z" fill="#c26b4a"/>')
    + g("head", '<path d="M178 114 L232 74 L196 128 Z" fill="#f2e6c8"/>'
        '<path d="M160 132 Q170 112 196 116 Q228 122 242 148 Q238 166 216 170 L186 172 Q162 166 160 132 Z" fill="#c26b4a"/>'
        '<path d="M194 118 L248 84 L206 132 Z" fill="#f2e6c8"/>'
        '<path d="M222 134 L232 112 L236 138 Z" fill="#f2e6c8"/>'
        '<path d="M234 146 L252 156 L234 166 Z" fill="#7a4a30"/>'
        + eye(206, 140, 6, 2, 0, "M196 132 L216 134")),
)

def _mosa():
    """Mosasaurus: dikdörtgen deniz kutusu yok; sudaki köpüklü bir halkadan kavis yaparak yükselir."""
    ridge = "".join(f'<path d="M{x-7} {y+4} L{x+dx} {y-12} L{x+7} {y-3} Z" fill="#2a5179" stroke-width="3"/>'
                    for x, y, dx in [(66, 160, -4), (80, 134, -2), (98, 112, 0), (120, 95, 2), (144, 83, 4)])
    spots = "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#2f5a86" stroke="none"/>'
                    for x, y, r in [(74, 176, 5), (88, 150, 6), (104, 128, 5), (126, 110, 6), (150, 96, 4), (70, 196, 4)])
    return svg(
        g("water_back", '<ellipse cx="124" cy="210" rx="102" ry="24" fill="#2f78a8"/>'
            '<ellipse cx="124" cy="206" rx="84" ry="15" fill="#21618c" stroke="none"/>')
        + g("tail", '<path d="M60 214 Q46 196 24 168 Q32 188 34 202 Q24 212 10 224 Q38 218 62 218 Z" fill="#335f8a"/>'
            '<path d="M30 180 Q38 196 44 206" fill="none" stroke="#5a8fc0" stroke-width="3"/>')
        + g("body", ridge
            + '<path d="M50 214 C56 140 110 86 172 74 L196 104 C146 114 110 150 106 214 Z" fill="#3e6f9e"/>'
            '<path d="M106 214 C110 150 146 114 196 104 L190 120 C150 130 124 162 122 214 Z" fill="#e3eef0" stroke-width="3.5"/>'
            '<path d="M118 186 L108 184 M126 158 L114 154 M140 136 L130 130 M160 122 L152 114" fill="none" stroke="#b8ccd4" stroke-width="3"/>'
            + spots +
            '<path d="M64 168 C78 126 114 96 160 84" fill="none" stroke="#fff" stroke-width="7" opacity=".25"/>')
        + g("arm", '<path d="M124 146 Q100 150 80 178 Q92 182 104 176 Q118 168 134 154 Z" fill="#335f8a"/>'
            '<path d="M98 166 L118 154" fill="none" stroke="#5a8fc0" stroke-width="2.5"/>')
        + g("head", '<path d="M190 94 L252 78 L248 104 Q222 112 186 100 Z" fill="#8e2432"/>'
            '<path d="M196 100 L246 90" fill="none" stroke="#c0485a" stroke-width="4"/>'
            '<path d="M158 76 Q184 50 224 56 Q250 62 254 76 L196 94 Q174 98 160 88 Z" fill="#3e6f9e"/>'
            '<path d="M170 62 Q196 50 226 56" fill="none" stroke="#fff" stroke-width="5" opacity=".28"/>'
            '<circle cx="242" cy="66" r="2.5" fill="#1b2a3a" stroke="none"/>'
            + teeth([(204, 88), (216, 85), (228, 82), (240, 79)], size=7)
            + g("jaw", '<path d="M186 100 Q222 112 250 102 L250 110 Q216 126 178 110 Z" fill="#3e6f9e"/>'
                '<path d="M190 112 Q216 120 244 110" fill="none" stroke="#e3eef0" stroke-width="4"/>'
                + teeth([(206, 108), (220, 108), (234, 105)], down=False, size=7))
            + eye(198, 70, 7, 2, 0, "M186 60 L210 64", iris="#c0392b"))
        + g("fx", '<path d="M22 210 A102 24 0 0 0 226 210 Q200 200 170 206 Q146 212 124 208 Q100 204 76 210 Q50 214 22 210 Z" fill="#3a8fc4"/>'
            '<path d="M22 210 A102 24 0 0 0 226 210" fill="none" stroke="#e8f7ff" stroke-width="5"/>'
            '<path d="M44 214 Q60 208 76 214 M150 214 Q168 207 186 214 M98 222 Q112 216 126 222" fill="none" stroke="#bfe3f5" stroke-width="3.5"/>'
            '<path d="M44 206 Q50 192 60 200 Q66 186 76 198 Q86 190 92 204" fill="#e8f7ff" stroke-width="3"/>'
            '<path d="M102 206 Q110 192 118 200 Q126 188 134 204" fill="#e8f7ff" stroke-width="3"/>'
            '<circle cx="40" cy="180" r="5" fill="#bfe3f5" stroke-width="2.5"/><circle cx="140" cy="186" r="4" fill="#bfe3f5" stroke-width="2.5"/>'
            '<circle cx="24" cy="160" r="4" fill="#bfe3f5" stroke-width="2.5"/><circle cx="150" cy="172" r="3" fill="#bfe3f5" stroke-width="2"/>'),
        shadow=None,
    )


DINOS["mosa"] = _mosa()

DINOS["ptera"] = svg(
    g("wing_back", '<path d="M118 110 L16 80 Q40 108 28 142 Q70 124 112 138 Z" fill="#9a4630"/>'
        '<path d="M110 116 L30 90 M108 126 L42 120" fill="none" stroke="#6e2e1e" stroke-width="3"/>')
    + g("wing_front", '<path d="M138 110 L240 80 Q216 108 228 142 Q186 124 144 138 Z" fill="#b0563a"/>'
        '<path d="M146 116 L226 90 M148 126 L214 120" fill="none" stroke="#6e2e1e" stroke-width="3"/>')
    + g("legs", '<path d="M118 150 L112 174 L104 178 M112 174 L116 182 M138 150 L144 174 L152 178 M144 174 L140 182" fill="none" stroke-width="5"/>')
    + g("body", '<ellipse cx="128" cy="126" rx="20" ry="30" fill="#d98a4a"/>'
        '<ellipse cx="130" cy="134" rx="10" ry="16" fill="#f2d3a6" stroke="none"/>'
        f'<ellipse cx="122" cy="110" rx="7" ry="10" {HL}/>')
    + g("neck", '<path d="M132 102 Q144 88 156 84 L160 94 Q148 98 140 110 Z" fill="#d98a4a"/>')
    + g("head", '<path d="M158 78 L112 50 L150 74 Z" fill="#b0563a"/>'
        '<path d="M160 80 L242 94 L162 98 Z" fill="#e8c070"/>'
        '<path d="M166 90 L236 94" fill="none" stroke-width="3"/>'
        '<circle cx="160" cy="86" r="13" fill="#d98a4a"/>'
        + eye(162, 84, 5, 2, 0, "M154 76 L170 80"))
    + g("fx", '<path d="M20 40 L60 52 M30 26 L66 40 M200 28 L230 22" fill="none" stroke-width="3" opacity=".45"/>'),
    shadow=(128, 236, 46),
)

# --------------------------------------------------------------------------- ENEMIES (sola bakar)
ENEMIES = {}

_chicken_legs = ('<path d="M118 188 L114 220 M142 188 L146 220" fill="none" stroke="{c}" stroke-width="7"/>'
                 '<path d="M100 222 L114 220 L120 228 M132 222 L146 220 L156 226" fill="none" stroke="{c}" stroke-width="5"/>')

ENEMIES["tavuk"] = svg(
    g("legs", _chicken_legs.format(c="#e0952e"))
    + g("tail", '<path d="M170 130 L204 98 L196 122 L218 110 L198 148 Z" fill="#fbf6ea"/>')
    + g("body", '<path d="M80 140 Q78 88 120 86 Q172 84 182 140 Q182 192 130 194 Q82 192 80 140 Z" fill="#fbf6ea"/>'
        f'<ellipse cx="146" cy="176" rx="30" ry="10" {SHD}/>'
        f'<ellipse cx="108" cy="104" rx="14" ry="8" {HL}/>')
    + g("arm", '<path d="M130 140 Q162 128 168 156 Q152 172 126 160 Z" fill="#e9e1cf"/>')
    + g("head", '<path d="M96 82 Q98 60 110 72 Q116 54 126 72 Q138 62 134 88 Z" fill="#e23b3b"/>'
        '<path d="M82 106 L60 116 L82 124 Z" fill="#f2b233"/>'
        '<path d="M86 124 Q78 142 92 138 Z" fill="#e23b3b"/>'
        + eye(102, 106, 8, -2, 0, "M90 94 L112 100")),
)

ENEMIES["horoz"] = svg(
    g("legs", _chicken_legs.format(c="#d9852a"))
    + g("tail", '<path d="M166 132 C186 54 246 62 240 112 C222 88 198 100 186 144 Z" fill="#1f3b34"/>'
        '<path d="M172 146 C208 92 252 118 234 166 C218 138 198 142 182 160 Z" fill="#2e6b4f"/>'
        '<path d="M200 82 Q222 76 232 96" fill="none" stroke="#5fb08a" stroke-width="4"/>')
    + g("body", '<path d="M80 140 Q78 88 120 86 Q172 84 182 140 Q182 192 130 194 Q82 192 80 140 Z" fill="#c8552b"/>'
        '<path d="M84 128 Q86 92 118 90 L128 130 L112 150 L100 138 Z" fill="#f0a03a" stroke-width="3"/>'
        f'<ellipse cx="146" cy="176" rx="30" ry="10" {SHD}/>')
    + g("arm", '<path d="M130 140 Q164 126 170 158 Q152 174 126 160 Z" fill="#8f3a1d"/>')
    + g("head", '<path d="M92 84 Q90 52 104 66 Q108 42 120 62 Q130 42 136 66 Q150 58 136 90 Z" fill="#e23b3b"/>'
        '<path d="M82 104 L56 96 L82 112 Z M82 114 L58 126 L84 120 Z" fill="#f2b233"/>'
        '<path d="M86 124 Q76 148 94 142 Z" fill="#e23b3b"/>'
        + eye(102, 102, 8, -2, 0, "M90 90 L112 96")
        + '<path d="M40 70 L40 50 L52 46 L52 66" fill="none" stroke-width="4"/><circle cx="36" cy="72" r="5" fill="#2a1a12"/><circle cx="48" cy="68" r="5" fill="#2a1a12"/>'),
)

_fan = "".join(
    f'<path d="M150 150 L{150+100*__import__("math").cos(a):.0f} {150-100*__import__("math").sin(a):.0f} '
    f'A100 100 0 0 1 {150+100*__import__("math").cos(a-0.39):.0f} {150-100*__import__("math").sin(a-0.39):.0f} Z" '
    f'fill="{"#8b5a2b" if i % 2 else "#a86f38"}"/>'
    for i, a in enumerate([3.0 - 0.39 * k for k in range(8)]))
ENEMIES["hindi"] = svg(
    g("tail", _fan
        + '<path d="M66 128 A88 88 0 0 1 236 128" fill="none" stroke="#f0d9a8" stroke-width="7"/>'
        + '<path d="M80 136 A72 72 0 0 1 222 136" fill="none" stroke="#3a2516" stroke-width="5"/>')
    + g("legs", _chicken_legs.format(c="#c9762e"))
    + g("body", '<ellipse cx="132" cy="160" rx="54" ry="40" fill="#6b4423"/>'
        '<path d="M100 150 Q120 170 104 186 M126 146 Q150 172 130 194 M152 150 Q170 170 160 192" fill="none" stroke="#4a2e17" stroke-width="4"/>'
        f'<ellipse cx="112" cy="138" rx="18" ry="8" {HL}/>')
    + g("neck", '<path d="M86 150 Q72 120 84 100 L100 104 Q96 126 106 146 Z" fill="#7fb3d5"/>')
    + g("head", '<circle cx="90" cy="96" r="18" fill="#7fb3d5"/>'
        '<path d="M74 92 L56 100 L74 106 Z" fill="#f2b233"/>'
        '<path d="M74 86 Q60 92 64 118 Q74 116 76 100 Z" fill="#e23b3b"/>'
        '<path d="M88 112 Q84 132 96 136 Q100 122 96 112 Z" fill="#e23b3b"/>'
        + eye(90, 92, 7, -2, 0, "M80 82 L98 86")),
)

ENEMIES["koyun"] = svg(
    g("legs", '<path d="M108 180 L106 222 M128 184 L128 226 M160 184 L160 226 M180 180 L182 222" fill="none" stroke="#3a2e2a" stroke-width="11"/>'
        '<path d="M108 180 L106 222 M128 184 L128 226 M160 184 L160 226 M180 180 L182 222" fill="none" stroke="#2a1a12" stroke-width="2"/>')
    + g("body", wool([(110, 140, 30), (140, 120, 32), (172, 130, 30), (190, 156, 26), (160, 172, 30),
                      (122, 172, 28), (96, 162, 22), (150, 146, 30)], "#f5f1e6"))
    + g("head", '<path d="M70 104 L52 100 L66 116 Z" fill="#3a2e2a"/>'
        '<ellipse cx="80" cy="130" rx="26" ry="32" transform="rotate(20 80 130)" fill="#3a2e2a"/>'
        + wool([(84, 98, 12), (98, 102, 11)], "#f5f1e6", w=8)
        + eye(70, 124, 8, -2, 0, "M58 112 L80 120")
        + '<path d="M62 152 Q70 158 78 152" fill="none" stroke="#f5f1e6" stroke-width="3"/>'),
)

ENEMIES["kuzu"] = svg(
    g("legs", '<path d="M114 182 L112 216 M132 184 L132 220 M156 184 L156 220 M172 182 L174 216" fill="none" stroke="#e8c8b0" stroke-width="10"/>'
        '<path d="M108 218 L118 218 M126 222 L138 222 M150 222 L162 222 M168 218 L180 218" fill="none" stroke="#3a2e2a" stroke-width="6"/>')
    + g("body", wool([(124, 150, 26), (150, 136, 26), (174, 152, 22), (156, 170, 24), (128, 172, 22), (106, 164, 18)], "#fff8ea"))
    + g("head", '<path d="M64 120 Q46 116 50 134 Q60 134 70 128 Z M106 112 Q124 102 122 122 Q112 124 104 120 Z" fill="#f5b8b0"/>'
        '<circle cx="86" cy="130" r="26" fill="#f3d9c4"/>'
        + wool([(80, 104, 11), (94, 102, 10)], "#fff8ea", w=8)
        + eye(76, 128, 9, -2, 1, "M66 116 L84 120")
        + eye(98, 130, 7, -2, 1)
        + '<ellipse cx="84" cy="146" rx="6" ry="4" fill="#e88a8a" stroke-width="3"/>'
        + '<circle cx="66" cy="142" r="5" fill="#f5a0a0" opacity=".7" stroke="none"/>'),
    shadow=(140, 226, 70),
)

ENEMIES["dana"] = svg(
    g("tail", '<path d="M196 136 Q214 150 210 176" fill="none" stroke-width="5"/><path d="M204 172 L216 186 L206 188 Z" fill="#8b5a3c"/>')
    + g("leg_back", '<path d="M96 168 L94 220 L112 220 L114 170 Z M176 164 L178 218 L196 218 L194 164 Z" fill="#e9dccb"/>')
    + g("body", '<ellipse cx="146" cy="140" rx="60" ry="40" fill="#fff8ef"/>'
        '<path d="M122 106 Q150 100 156 120 Q150 140 126 132 Q112 120 122 106 Z M170 146 Q192 140 198 156 Q190 172 170 168 Z" fill="#8b5a3c" stroke="none"/>'
        f'<ellipse cx="150" cy="172" rx="40" ry="8" {SHD}/>')
    + g("leg_front", '<path d="M112 172 L110 226 L130 226 L130 174 Z M160 172 L162 226 L182 226 L180 172 Z" fill="#fff8ef"/>'
        '<path d="M110 220 L130 220 L130 228 L110 228 Z M162 220 L182 220 L182 228 L162 228 Z" fill="#3a2e2a"/>')
    + g("head", '<path d="M44 96 Q26 90 30 108 Q40 108 50 104 Z M92 92 Q110 84 108 102 Q98 104 90 100 Z" fill="#8b5a3c"/>'
        '<path d="M56 86 L50 70 L62 82 Z M82 84 L88 68 L90 84 Z" fill="#efe2c4"/>'
        '<ellipse cx="70" cy="112" rx="30" ry="32" fill="#fff8ef"/>'
        '<path d="M70 82 Q90 86 94 108 Q80 104 70 82 Z" fill="#8b5a3c" stroke="none"/>'
        '<ellipse cx="62" cy="138" rx="24" ry="15" fill="#f2b8a8"/>'
        '<ellipse cx="54" cy="138" rx="3" ry="4" fill="#2a1a12" stroke="none"/><ellipse cx="70" cy="138" rx="3" ry="4" fill="#2a1a12" stroke="none"/>'
        + eye(58, 108, 7, -2, 0, "M48 98 L66 102") + eye(80, 110, 6, -2, 0)
        + '<path d="M84 140 Q96 150 104 144" fill="none" stroke="#8a6a2a" stroke-width="4"/>'
        + '<path d="M90 146 Q100 144 104 152 Q100 164 90 160 Z" fill="#f2c233"/>'),
)

ENEMIES["antilop"] = svg(
    g("leg_back", '<path d="M170 132 L206 154 L238 150 M178 140 L210 170 L240 176" fill="none" stroke="#c48b48" stroke-width="10"/>'
        '<path d="M232 146 L242 152 M234 172 L244 180" fill="none" stroke="#2a1a12" stroke-width="7"/>')
    + g("tail", '<path d="M182 108 Q200 98 204 108 Q196 116 186 118 Z" fill="#fff3e0"/>')
    + g("body", '<ellipse cx="140" cy="122" rx="56" ry="26" transform="rotate(-12 140 122)" fill="#d9a35e"/>'
        '<path d="M98 138 Q140 150 184 128 Q176 146 140 152 Q110 152 98 138 Z" fill="#fff3e0" stroke="none"/>'
        '<path d="M94 128 Q140 136 186 118" fill="none" stroke="#7a4a20" stroke-width="4"/>'
        f'<ellipse cx="136" cy="104" rx="26" ry="7" {HL}/>')
    + g("leg_front", '<path d="M102 136 L76 152 L62 136 M114 140 L88 166 L70 160" fill="none" stroke="#c48b48" stroke-width="10"/>'
        '<path d="M66 140 L58 132 M74 162 L64 158" fill="none" stroke="#2a1a12" stroke-width="7"/>')
    + g("neck", '<path d="M92 118 Q78 92 70 76 L88 70 Q96 92 112 108 Z" fill="#d9a35e"/>')
    + g("head", '<path d="M70 58 Q64 18 100 8 M84 56 Q86 22 118 18" fill="none" stroke="#3a2e2a" stroke-width="8"/>'
        '<path d="M66 44 L76 42 M68 32 L78 30 M86 44 L96 44 M90 32 L100 32" fill="none" stroke="#e8dcc0" stroke-width="3"/>'
        '<path d="M88 62 L104 54 L96 70 Z" fill="#d9a35e"/>'
        '<path d="M60 60 Q78 52 90 66 Q90 84 70 90 L46 92 Q34 86 40 76 Z" fill="#d9a35e"/>'
        '<path d="M46 82 Q58 84 64 76" fill="none" stroke="#fff3e0" stroke-width="5"/>'
        + eye(66, 70, 6, -2, 0, "M56 62 L74 64")),
    shadow=(140, 228, 80),
)

ENEMIES["bizon"] = svg(
    g("tail", '<path d="M232 140 Q248 150 244 170" fill="none" stroke-width="5"/>')
    + g("leg_back", '<path d="M182 176 L180 222 L204 222 L206 174 Z" fill="#3e2716"/>')
    + g("body", '<path d="M88 112 Q116 34 190 62 Q244 92 238 154 L234 182 Q196 200 120 196 Z" fill="#5a3a24"/>'
        f'<path d="M140 70 Q180 58 214 86" fill="none" stroke="#fff" stroke-width="9" opacity=".18"/>'
        '<path d="M150 100 Q170 110 160 130 M190 100 Q206 120 196 140 M210 130 Q220 150 212 170" fill="none" stroke="#3e2716" stroke-width="4"/>')
    + g("mane", '<path d="M136 52 L152 70 L148 46 L166 64 L170 98 L160 140 L168 176 L150 172 L148 198 L132 182 L122 200 L112 182 L96 196 L92 170 L72 176 L80 150 Q70 110 96 74 L104 56 L114 72 L120 46 Z" fill="#3e2716"/>')
    + g("leg_front", '<path d="M104 180 L102 226 L128 226 L128 182 Z M150 180 L150 226 L176 226 L174 180 Z" fill="#4a2e1a"/>')
    + g("head", '<path d="M58 112 Q30 104 32 76" fill="none" stroke="#2a1a12" stroke-width="13"/>'
        '<path d="M58 112 Q30 104 32 76" fill="none" stroke="#e8dcc0" stroke-width="6"/>'
        '<path d="M104 114 Q116 96 110 80" fill="none" stroke="#2a1a12" stroke-width="13"/>'
        '<path d="M104 114 Q116 96 110 80" fill="none" stroke="#e8dcc0" stroke-width="6"/>'
        '<ellipse cx="74" cy="138" rx="34" ry="36" fill="#3e2716"/>'
        '<path d="M58 168 L60 200 L72 178 L78 204 L88 172 Z" fill="#2e1d10"/>'
        '<ellipse cx="62" cy="160" rx="18" ry="12" fill="#5a3a24"/>'
        '<circle cx="54" cy="160" r="3" fill="#000" stroke="none"/><circle cx="68" cy="162" r="3" fill="#000" stroke="none"/>'
        + eye(60, 132, 7, -2, 0, "M48 118 L74 128", iris="#ff4a2e") + eye(86, 134, 6, -2, 0, "M78 124 L98 120", iris="#ff4a2e"))
    + g("fx", '<circle cx="30" cy="170" r="9" fill="#eee" stroke-width="3"/><circle cx="16" cy="160" r="7" fill="#eee" stroke-width="3"/>'
        '<circle cx="10" cy="176" r="5" fill="#eee" stroke-width="3"/>'),
    shadow=(140, 230, 104),
)

ENEMIES["ordek"] = svg(
    g("body", '<path d="M80 176 Q90 132 150 136 Q200 138 212 118 Q218 162 192 184 Q140 200 80 176 Z" fill="#c9c4b8"/>'
        '<path d="M80 176 Q76 140 108 136 L120 180 Z" fill="#8b4a2b"/>'
        '<path d="M150 146 Q178 140 196 150 Q176 166 150 160 Z" fill="#6c8fb8"/>'
        '<path d="M196 130 L218 112 L210 134 Z" fill="#2a1a12"/>')
    + g("head", '<path d="M94 130 Q90 112 96 110 L110 116 Q108 128 112 138 Z" fill="#fff"/>'
        '<circle cx="98" cy="102" r="24" fill="#2f7d4f"/>'
        f'<ellipse cx="92" cy="92" rx="10" ry="6" {HL}/>'
        '<path d="M76 104 L48 110 Q50 120 76 118 Z" fill="#f2b233"/>'
        '<path d="M76 88 Q98 72 120 88 L122 96 Q98 84 78 98 Z" fill="#d33b3b"/>'
        '<path d="M120 90 L136 84 L132 100 Z" fill="#d33b3b"/>'
        + eye(92, 100, 7, -2, 0, "M80 90 L100 94"))
    + g("fx", '<path d="M0 182 Q32 170 64 182 T128 182 T192 182 T256 182 L256 256 L0 256 Z" fill="#3a8fc4" opacity=".92"/>'
        '<path d="M0 200 Q32 190 64 200 T128 200 T192 200 T256 200 L256 256 L0 256 Z" fill="#2f78a8"/>'
        '<path d="M60 184 Q80 176 100 184 M180 190 Q200 182 220 190" fill="none" stroke="#bfe3f5" stroke-width="4"/>'),
    shadow=None,
)

# --------------------------------------------------------------------------- 2. PERDE: yeni dinolar ve hayvanlar
DINOS["spino"] = svg(
    g("tail", '<path d="M78 150 C44 150 20 136 4 112 C24 124 50 128 84 126 Z" fill="#3f7f7a"/>'
        '<path d="M60 136 L56 126 M44 132 L40 122 M28 126 L24 116" fill="none" stroke="#2c5a56" stroke-width="4"/>')
    + g("leg_back", '<path d="M94 172 L88 212 L70 218 Q64 226 76 228 L104 226 L108 176 Z" fill="#2f6a66"/>')
    + g("plates", '<path d="M66 132 Q78 50 118 32 Q160 40 172 126 Z" fill="#d0502a"/>'
        '<path d="M84 128 L98 56 M104 126 L116 40 M124 126 L134 46 M144 126 L152 70" fill="none" stroke="#8a2a1a" stroke-width="5"/>'
        '<path d="M80 110 Q118 92 160 108" fill="none" stroke="#f2a07a" stroke-width="5" opacity=".7"/>')
    + g("body", '<ellipse cx="120" cy="148" rx="62" ry="34" fill="#4f8f8a"/>'
        '<ellipse cx="128" cy="168" rx="38" ry="12" fill="#e8d9a8" stroke="none"/>'
        f'<ellipse cx="104" cy="130" rx="26" ry="9" {HL}/>')
    + g("leg_front", '<ellipse cx="116" cy="170" rx="24" ry="28" fill="#3f7f7a"/>'
        '<path d="M116 188 L122 218 L104 222 Q98 230 110 231 L148 230 Q152 222 138 219 L134 188 Z" fill="#3f7f7a"/>')
    + g("arm", '<path d="M164 146 Q184 150 190 166 L182 170 Q176 160 160 158 Z" fill="#3f7f7a"/>'
        '<path d="M186 168 Q198 168 194 182" fill="none" stroke="#f2e6c8" stroke-width="5"/>')
    + g("neck", '<path d="M160 140 Q174 114 186 102 L204 114 Q190 128 178 152 Z" fill="#4f8f8a"/>')
    + g("head", '<path d="M178 98 Q190 80 214 84 L250 96 Q252 104 240 106 L190 112 Q176 110 178 98 Z" fill="#4f8f8a"/>'
        '<path d="M188 84 Q198 74 210 80" fill="none" stroke="#d0502a" stroke-width="6"/>'
        + teeth([(206, 106), (220, 105), (234, 104)], size=6)
        + g("jaw", '<path d="M190 110 L246 106 Q244 118 226 120 L194 122 Q184 118 190 110 Z" fill="#3f7f7a"/>'
            + teeth([(214, 110), (230, 109)], down=False, size=6))
        + '<circle cx="244" cy="98" r="2" fill="#2a1a12" stroke="none"/>'
        + eye(198, 94, 7, 2, 0, "M188 84 L208 88")),
)

DINOS["dilo"] = svg(
    g("tail", '<path d="M80 136 C50 134 26 118 6 92 C30 114 52 120 84 120 Z" fill="#c9a03a"/>'
        '<path d="M58 124 L52 112 M40 118 L34 106" fill="none" stroke="#6e5a1a" stroke-width="4"/>')
    + g("leg_back", '<path d="M98 152 L90 190 L102 214 L84 222 L118 224 L112 210 L106 190 L114 158 Z" fill="#9a7a2a"/>')
    + g("body", '<ellipse cx="118" cy="138" rx="46" ry="26" transform="rotate(-10 118 138)" fill="#c9a03a"/>'
        '<ellipse cx="122" cy="150" rx="30" ry="9" fill="#f2e2b0" stroke="none"/>'
        '<path d="M96 120 L102 134 M112 116 L116 130 M128 112 L130 126" fill="none" stroke="#6e5a1a" stroke-width="6"/>'
        f'<ellipse cx="106" cy="124" rx="20" ry="6" {HL}/>')
    + g("leg_front", '<ellipse cx="126" cy="156" rx="16" ry="20" fill="#c9a03a"/>'
        '<path d="M130 170 L122 196 L134 216 L118 224 L154 224 L146 214 L140 194 L144 172 Z" fill="#c9a03a"/>')
    + g("arm", '<path d="M160 128 Q182 124 192 138 L184 144 Q172 136 158 140 Z" fill="#c9a03a"/>'
        '<path d="M184 144 L186 156 M190 140 L196 150" fill="none" stroke="#f2e6c8" stroke-width="4"/>')
    + g("neck", '<path d="M146 126 Q160 102 172 90 L188 100 Q174 114 162 140 Z" fill="#c9a03a"/>')
    + g("frill", '<path d="M170 106 Q150 70 176 58 Q196 66 194 96 Z" fill="#f2c040"/>'
        '<path d="M176 100 L164 72 M182 98 L178 64 M188 98 L190 70" fill="none" stroke="#d0342c" stroke-width="4"/>')
    + g("head", '<path d="M176 80 Q174 46 196 50 Q200 64 196 76 Z" fill="#d0342c"/>'
        '<path d="M188 78 Q190 52 212 56 Q212 70 206 80 Z" fill="#e8503a"/>'
        '<path d="M172 88 Q186 70 212 74 Q236 78 244 90 Q238 102 212 102 L186 104 Q170 100 172 88 Z" fill="#c9a03a"/>'
        '<path d="M198 96 L240 92" fill="none" stroke-width="4"/>'
        + teeth([(208, 96), (222, 95)], size=5)
        + eye(196, 84, 6, 2, 0, "M186 76 L206 80")),
)

ENEMIES["deve"] = svg(
    g("tail", '<path d="M214 122 Q228 132 224 150" fill="none" stroke-width="6"/>')
    + g("leg_back", '<path d="M180 160 L176 222 L192 222 L196 160 Z M200 158 L204 222 L218 222 L214 156 Z" fill="#a8763a"/>')
    + g("body", '<path d="M92 142 Q100 104 130 106 Q146 62 172 96 Q196 70 214 112 Q222 150 200 166 L110 170 Q88 164 92 142 Z" fill="#d6a25c"/>'
        '<path d="M120 128 L150 126 L150 160 L120 160 Z" fill="#c0392b" stroke-width="4"/><path d="M124 136 H146 M124 146 H146" stroke="#f2c040" stroke-width="3"/>'
        '<path d="M168 126 L196 124 L196 156 L168 156 Z" fill="#2f6f8f" stroke-width="4"/>'
        f'<ellipse cx="150" cy="92" rx="18" ry="7" {HL}/>')
    + g("leg_front", '<path d="M108 160 L104 224 L120 224 L124 160 Z M128 162 L132 224 L146 224 L144 160 Z" fill="#c08c48"/>')
    + g("neck", '<path d="M104 146 Q82 120 74 88 L92 82 Q98 112 118 134 Z" fill="#d6a25c"/>')
    + g("head", '<path d="M90 70 Q86 58 96 58 Q104 64 98 74 Z" fill="#c08c48"/>'
        '<path d="M58 84 Q64 66 88 68 Q100 72 98 88 Q94 98 74 100 L50 102 Q40 96 46 88 Z" fill="#d6a25c"/>'
        '<path d="M44 96 Q52 100 60 96" fill="none" stroke-width="4"/>'
        + eye(74, 82, 6, -2, 0, "M64 74 L84 76")),
    shadow=(150, 228, 86),
)

ENEMIES["tilki"] = svg(
    g("tail", '<path d="M176 140 Q230 112 248 150 Q236 178 200 168 Q186 162 176 152 Z" fill="#e8742a"/>'
        '<path d="M232 142 Q250 150 244 166 Q232 172 222 164 Q228 152 232 142 Z" fill="#fffaf0"/>')
    + g("leg_back", '<path d="M158 170 L156 214 L144 222 L170 222 L172 170 Z" fill="#2a1a12"/>')
    + g("body", '<ellipse cx="136" cy="156" rx="50" ry="26" fill="#e8742a"/>'
        '<path d="M96 162 Q128 184 168 168 Q150 182 124 182 Q104 178 96 162 Z" fill="#fffaf0" stroke="none"/>'
        f'<ellipse cx="128" cy="138" rx="24" ry="7" {HL}/>')
    + g("leg_front", '<path d="M104 172 L100 214 L88 222 L114 222 L118 172 Z" fill="#2a1a12"/>')
    + g("head", '<path d="M86 104 L80 74 L100 96 Z M106 100 L110 72 L120 100 Z" fill="#e8742a"/>'
        '<path d="M86 100 L84 82 L94 96 Z" fill="#2a1a12" stroke="none"/>'
        '<path d="M112 136 Q118 104 92 98 Q72 98 64 116 L34 130 Q34 140 46 140 L84 142 Q106 146 112 136 Z" fill="#e8742a"/>'
        '<path d="M42 136 Q60 140 74 132 Q86 140 104 136" fill="none" stroke="#fffaf0" stroke-width="7"/>'
        '<circle cx="34" cy="132" r="4" fill="#2a1a12" stroke="none"/>'
        + eye(80, 116, 6, -2, 0, "M70 108 L90 110")),
    shadow=(140, 228, 84),
)

ENEMIES["kartal"] = svg(
    g("wing_back", '<path d="M128 120 L30 54 Q46 94 24 116 Q74 116 118 144 Z" fill="#5a3a24"/>'
        '<path d="M40 70 L56 92 M34 98 L58 106" fill="none" stroke="#3e2716" stroke-width="4"/>')
    + g("tail", '<path d="M170 140 L214 150 L206 162 L216 172 L168 160 Z" fill="#fffaf0"/>')
    + g("body", '<ellipse cx="140" cy="142" rx="42" ry="22" fill="#6e4a2e"/>'
        f'<ellipse cx="134" cy="132" rx="20" ry="6" {HL}/>')
    + g("legs", '<path d="M124 160 L120 176 M136 160 L138 176" fill="none" stroke="#f2b233" stroke-width="6"/>'
        '<path d="M112 178 L120 176 L126 182 M132 178 L138 176 L144 182" fill="none" stroke="#2a1a12" stroke-width="4"/>')
    + g("wing_front", '<path d="M136 126 L216 50 Q206 92 236 112 Q186 116 150 148 Z" fill="#7a5232"/>'
        '<path d="M206 66 L188 92 M222 104 L196 110" fill="none" stroke="#3e2716" stroke-width="4"/>')
    + g("head", '<path d="M106 130 Q96 106 76 110 Q58 116 62 134 Q78 148 104 142 Z" fill="#fffaf0"/>'
        '<path d="M64 120 L44 126 Q46 138 62 134 Z" fill="#f2b233"/>'
        + eye(78, 122, 6, -2, 0, "M68 114 L88 116")),
    shadow=(140, 236, 50),
)

ENEMIES["guvercin"] = svg(
    g("wing_back", '<path d="M130 128 L60 80 Q64 112 52 134 Q90 128 120 148 Z" fill="#7d8898"/>')
    + g("tail", '<path d="M172 146 L210 152 L208 166 L170 160 Z" fill="#5a6474"/>'
        '<path d="M200 152 L200 166" fill="none" stroke="#2a1a12" stroke-width="4"/>')
    + g("body", '<ellipse cx="140" cy="148" rx="38" ry="24" fill="#a3adbb"/>'
        '<path d="M118 154 L160 150" fill="none" stroke="#5a6474" stroke-width="4"/>'
        f'<ellipse cx="136" cy="136" rx="18" ry="6" {HL}/>')
    + g("legs", '<path d="M130 170 L128 182 M146 170 L148 182" fill="none" stroke="#e0607a" stroke-width="5"/>')
    + g("wing_front", '<path d="M140 134 L200 84 Q198 116 214 134 Q176 134 150 154 Z" fill="#8c97a8"/>'
        '<path d="M196 100 L182 118 M204 124 L186 130" fill="none" stroke="#2a1a12" stroke-width="4"/>')
    + g("head", '<path d="M118 146 Q112 126 98 122 Q80 122 80 136 Q88 150 112 152 Z" fill="#6f8a7a"/>'
        '<path d="M104 140 Q112 148 118 146" fill="none" stroke="#9a6aa8" stroke-width="5"/>'
        '<path d="M82 132 L68 136 L82 140 Z" fill="#3a3a3a"/>'
        + eye(92, 130, 5, -2, 0)),
    shadow=(140, 236, 40),
)

# --------------------------------------------------------------------------- 2. PERDE paket 2
DINOS["para"] = svg(
    g("tail", '<path d="M84 140 C52 142 26 128 6 104 C28 120 54 124 86 122 Z" fill="#5f9a92"/>')
    + g("leg_back", '<path d="M96 162 L90 210 L74 218 Q68 226 80 228 L106 226 L110 166 Z" fill="#4a7f78"/>')
    + g("body", '<ellipse cx="120" cy="140" rx="52" ry="34" fill="#6fa8a0"/>'
        '<ellipse cx="126" cy="160" rx="32" ry="11" fill="#e8e2c8" stroke="none"/>'
        '<path d="M96 116 L104 132 M114 110 L120 128 M132 108 L136 124" fill="none" stroke="#e8742a" stroke-width="6"/>'
        f'<ellipse cx="104" cy="122" rx="22" ry="7" {HL}/>')
    + g("leg_front", '<ellipse cx="122" cy="164" rx="20" ry="24" fill="#5f9a92"/>'
        '<path d="M124 180 L120 214 L106 222 L142 222 L136 214 L138 182 Z" fill="#5f9a92"/>')
    + g("arm", '<path d="M160 136 Q178 140 182 156 L174 160 Q168 150 156 148 Z" fill="#5f9a92"/>')
    + g("neck", '<path d="M150 128 Q164 104 176 92 L194 104 Q180 118 166 142 Z" fill="#6fa8a0"/>')
    + g("head", '<path d="M178 84 Q150 52 104 38 L102 48 Q144 62 170 98 Z" fill="#e8742a"/>'
        '<path d="M150 64 L156 54 M130 54 L134 44" fill="none" stroke="#8a3b12" stroke-width="4"/>'
        '<path d="M170 90 Q182 74 204 78 L238 92 Q240 104 226 104 L190 108 Q172 104 170 90 Z" fill="#6fa8a0"/>'
        '<path d="M206 100 Q222 102 236 98" fill="none" stroke="#3a5f5a" stroke-width="4"/>'
        + eye(194, 88, 6, 2, 0, "M184 80 L204 82"))
    + g("fx", '<path d="M70 30 q8 -10 16 0 M58 52 q6 -8 12 0" fill="none" stroke="#e8742a" stroke-width="4" opacity=".7"/>'),
)

DINOS["ankylo"] = svg(
    g("tail", '<path d="M76 168 C56 168 42 162 32 154" fill="none" stroke="#2a1a12" stroke-width="16"/>'
        '<path d="M76 168 C56 168 42 162 32 154" fill="none" stroke="#a0845a" stroke-width="9"/>'
        '<ellipse cx="28" cy="150" rx="17" ry="13" fill="#7a6040"/><path d="M18 144 L24 150 M34 140 L36 148 M38 156 L30 154" fill="none" stroke="#e8dcc0" stroke-width="3"/>')
    + g("leg_back", '<path d="M86 178 L82 214 L102 214 L104 180 Z" fill="#7a6040"/>')
    + g("body", '<path d="M62 170 Q70 106 130 104 Q190 104 204 170 Z" fill="#a0845a"/>'
        + "".join(f'<ellipse cx="{x}" cy="{y}" rx="12" ry="8" fill="#7a6040"/>' for x, y in [(90, 140), (118, 124), (146, 124), (174, 140), (104, 156), (160, 156), (132, 150)])
        + "".join(f'<path d="M{x-6} {y} L{x} {y-16} L{x+6} {y} Z" fill="#efe4c8"/>' for x, y in [(80, 120), (106, 108), (134, 104), (162, 110), (188, 126)])
        + '<path d="M62 170 H204" fill="none" stroke-width="5"/>')
    + g("leg_front", '<path d="M160 176 L158 214 L180 214 L180 176 Z" fill="#7a6040"/>')
    + g("head", '<path d="M196 150 Q204 126 226 130 Q246 136 244 156 Q236 170 214 168 Z" fill="#a0845a"/>'
        '<path d="M206 132 L200 120 L214 128 M232 134 L240 122 L240 138" fill="#efe4c8" stroke-width="3"/>'
        '<path d="M232 160 L246 158" fill="none" stroke-width="4"/>'
        + eye(222, 146, 6, 2, 0, "M212 138 L230 140")),
    shadow=(128, 222, 100),
)

DINOS["theri"] = svg(
    g("tail", '<path d="M80 150 C56 154 34 146 18 128 C36 138 56 138 82 134 Z" fill="#c98a5a"/>'
        '<path d="M30 134 L18 120 M44 140 L34 126" fill="none" stroke="#8a5a2a" stroke-width="4"/>')
    + g("leg_back", '<path d="M96 176 L92 214 L76 220 L110 222 L112 180 Z" fill="#a8703e"/>')
    + g("body", '<ellipse cx="120" cy="148" rx="46" ry="40" fill="#c98a5a"/>'
        '<ellipse cx="126" cy="166" rx="30" ry="16" fill="#f2d8b0" stroke="none"/>'
        '<path d="M92 112 l6 -10 M106 108 l4 -12 M122 106 l2 -12 M138 108 l0 -12" fill="none" stroke="#8a5a2a" stroke-width="5"/>'
        f'<ellipse cx="104" cy="128" rx="18" ry="7" {HL}/>')
    + g("leg_front", '<path d="M128 182 L126 216 L112 222 L148 222 L142 214 L144 184 Z" fill="#a8703e"/>')
    + g("neck", '<path d="M142 122 Q152 86 160 62 L178 66 Q168 96 160 130 Z" fill="#c98a5a"/>')
    + g("head", '<path d="M156 58 Q164 40 186 44 L206 56 Q204 66 188 68 L168 70 Q154 68 156 58 Z" fill="#c98a5a"/>'
        '<path d="M160 44 l-4 -12 M168 42 l0 -12" fill="none" stroke="#8a5a2a" stroke-width="4"/>'
        + eye(176, 54, 5, 2, 0, "M168 46 L184 48"))
    + g("arm", '<path d="M150 136 Q170 140 176 152 L170 158 Q162 150 148 150 Z" fill="#c98a5a"/>'
        '<path d="M170 152 Q206 150 222 176 Q200 166 176 160 Z M172 158 Q204 166 212 196 Q194 178 172 166 Z M170 162 Q196 180 196 210 Q182 188 168 170 Z" fill="#f2e6c8"/>'),
)

DINOS["carno"] = svg(
    g("tail", '<path d="M80 142 C48 142 24 126 6 100 C28 118 54 124 84 124 Z" fill="#b8463a"/>')
    + g("leg_back", '<path d="M96 164 L88 208 L70 216 Q64 224 76 226 L106 224 L110 168 Z" fill="#8f3428"/>')
    + g("body", '<ellipse cx="120" cy="140" rx="54" ry="34" fill="#b8463a"/>'
        '<ellipse cx="126" cy="160" rx="34" ry="11" fill="#f0c8a0" stroke="none"/>'
        + "".join(f'<circle cx="{x}" cy="{y}" r="4" fill="#8f3428" stroke="none"/>' for x, y in [(96, 124), (112, 116), (128, 114), (144, 118), (104, 136), (124, 130), (142, 132)])
        + f'<ellipse cx="104" cy="120" rx="20" ry="6" {HL}/>')
    + g("leg_front", '<ellipse cx="118" cy="164" rx="22" ry="26" fill="#b8463a"/>'
        '<path d="M120 182 L124 214 L106 220 Q100 228 112 229 L146 228 Q150 220 138 217 L136 184 Z" fill="#b8463a"/>')
    + g("arm", '<path d="M162 140 Q172 144 174 152 L168 154 Q166 148 160 148 Z" fill="#b8463a"/>')
    + g("head", '<path d="M156 118 Q154 80 186 76 Q220 74 230 96 L228 112 L162 120 Z" fill="#b8463a"/>'
        '<path d="M176 80 Q164 56 182 52 Q186 66 188 78 Z M200 78 Q206 54 224 60 Q214 70 208 80 Z" fill="#f2e6c8"/>'
        '<path d="M162 114 L228 110 L222 128 Q192 138 166 128 Z" fill="#7a1e1a"/>'
        + teeth([(176, 114), (192, 113), (208, 112)], size=6)
        + g("jaw", '<path d="M164 126 Q194 140 224 128 L226 134 Q196 152 168 142 Z" fill="#b8463a"/>')
        + eye(194, 94, 7, 2, 0, "M182 84 L206 90")),
)

ENEMIES["marti"] = svg(
    g("wing_back", '<path d="M130 128 L50 70 Q58 104 40 128 Q86 124 120 148 Z" fill="#c8ccd4"/>'
        '<path d="M50 70 L64 92" fill="none" stroke="#2a1a12" stroke-width="6"/>')
    + g("tail", '<path d="M172 146 L208 150 L204 166 L170 160 Z" fill="#fffaf0"/>')
    + g("body", '<ellipse cx="140" cy="148" rx="38" ry="22" fill="#fffaf0"/>'
        f'<ellipse cx="136" cy="138" rx="18" ry="6" {HL}/>')
    + g("legs", '<path d="M130 168 L128 180 M146 168 L148 180" fill="none" stroke="#f2b233" stroke-width="5"/>')
    + g("wing_front", '<path d="M140 132 L210 70 Q204 106 222 128 Q180 132 150 154 Z" fill="#d8dce4"/>'
        '<path d="M210 70 L198 90" fill="none" stroke="#2a1a12" stroke-width="6"/>')
    + g("head", '<path d="M116 146 Q110 122 94 120 Q76 122 78 138 Q88 152 112 152 Z" fill="#fffaf0"/>'
        '<path d="M80 132 L58 138 L80 142 Z" fill="#f2b233"/><circle cx="66" cy="139" r="2.5" fill="#d0342c" stroke="none"/>'
        + eye(92, 130, 5, -2, 0, "M84 122 L100 124")),
    shadow=(140, 236, 40),
)

ENEMIES["kapibara"] = svg(
    g("leg_back", '<path d="M164 176 L162 214 L182 214 L180 176 Z" fill="#7a5232"/>')
    + g("body", '<path d="M78 160 Q80 108 140 106 Q198 106 204 156 Q204 186 160 188 L110 188 Q78 186 78 160 Z" fill="#a8764a"/>'
        f'<ellipse cx="140" cy="124" rx="34" ry="9" {HL}/>')
    + g("leg_front", '<path d="M96 178 L94 214 L114 214 L112 178 Z" fill="#7a5232"/>')
    + g("head", '<path d="M104 104 L100 94 L112 98 Z" fill="#7a5232"/>'
        '<path d="M110 150 Q112 108 84 104 Q56 104 48 124 Q46 146 64 154 Z" fill="#a8764a"/>'
        '<path d="M50 126 Q48 140 58 144" fill="none" stroke="#5a3a20" stroke-width="5"/>'
        '<circle cx="54" cy="124" r="3" fill="#2a1a12" stroke="none"/>'
        + eye(78, 118, 5, -2, 0)),
    shadow=(140, 222, 80),
)

ENEMIES["rengeyigi"] = svg(
    g("leg_back", '<path d="M168 150 L170 218 M186 150 L192 218" fill="none" stroke="#6e4a2e" stroke-width="10"/>')
    + g("tail", '<path d="M196 118 Q210 116 208 128 Q200 132 194 128 Z" fill="#fffaf0"/>')
    + g("body", '<ellipse cx="146" cy="130" rx="56" ry="30" fill="#8a5a3a"/>'
        '<path d="M100 140 Q146 160 190 140 Q174 158 146 160 Q114 158 100 140 Z" fill="#e8dcc0" stroke="none"/>'
        f'<ellipse cx="140" cy="112" rx="26" ry="7" {HL}/>')
    + g("leg_front", '<path d="M110 150 L106 218 M126 152 L124 218" fill="none" stroke="#6e4a2e" stroke-width="10"/>')
    + g("neck", '<path d="M104 126 Q90 100 82 84 L100 78 Q108 100 122 116 Z" fill="#8a5a3a"/>'
        '<path d="M98 112 Q90 118 96 128" fill="none" stroke="#e8dcc0" stroke-width="7"/>')
    + g("head", '<path d="M84 64 Q70 30 46 24 M84 64 Q66 46 52 50 M84 62 Q96 26 120 14 M86 60 Q104 40 118 44 M66 40 L58 30 M104 32 L112 22" fill="none" stroke="#e8d0a0" stroke-width="7"/>'
        '<path d="M84 64 Q70 30 46 24 M84 62 Q96 26 120 14" fill="none" stroke="#2a1a12" stroke-width="2" opacity=".5"/>'
        '<path d="M60 76 Q76 62 96 70 Q100 88 82 96 L56 98 Q42 92 46 82 Z" fill="#8a5a3a"/>'
        '<circle cx="48" cy="86" r="5" fill="#d0342c" stroke-width="2"/>'
        + eye(74, 78, 6, -2, 0, "M64 70 L84 72")),
    shadow=(146, 226, 84),
)


# --------------------------------------------------------------------------- 2. PERDE paket 3 (17–20)
DINOS["quetz"] = svg(
    g("wing_back", '<path d="M120 116 L6 68 Q30 104 12 148 Q64 126 114 142 Z" fill="#2f6f8a"/>'
        '<path d="M112 122 L22 82 M110 132 L30 128" fill="none" stroke="#1e4a5e" stroke-width="3"/>')
    + g("wing_front", '<path d="M136 116 L250 68 Q226 104 244 148 Q192 126 142 142 Z" fill="#3f8aa8"/>'
        '<path d="M144 122 L234 82 M146 132 L226 128" fill="none" stroke="#1e4a5e" stroke-width="3"/>')
    + g("legs", '<path d="M118 154 L112 178 L104 182 M112 178 L116 186 M138 154 L144 178 L152 182 M144 178 L140 186" fill="none" stroke-width="5"/>')
    + g("body", '<ellipse cx="128" cy="130" rx="21" ry="30" fill="#4aa0b8"/>'
        '<ellipse cx="130" cy="138" rx="10" ry="16" fill="#e8f2e0" stroke="none"/>'
        f'<ellipse cx="122" cy="114" rx="7" ry="10" {HL}/>')
    + g("neck", '<path d="M132 110 Q144 82 154 62 L166 68 Q156 88 144 116 Z" fill="#4aa0b8"/>')
    + g("head", '<path d="M160 54 L146 8 L180 48 Z" fill="#e0752e"/>'
        '<path d="M154 28 L170 44" fill="none" stroke="#a84a1a" stroke-width="3"/>'
        '<path d="M164 54 L250 74 L166 72 Z" fill="#f2d070"/>'
        '<path d="M170 64 L240 72" fill="none" stroke-width="3"/>'
        '<circle cx="162" cy="60" r="13" fill="#4aa0b8"/>'
        + eye(164, 58, 5, 2, 0, "M156 50 L172 54"))
    + g("fx", '<path d="M18 40 L56 52 M30 24 L64 38 M204 26 L234 20" fill="none" stroke-width="3" opacity=".45"/>'),
    shadow=(128, 238, 50),
)

ENEMIES["domuz"] = svg(
    g("leg_back", '<path d="M160 178 L158 214 L176 214 L176 178 Z M186 174 L186 214 L202 214 L200 174 Z" fill="#d98a96"/>'
        '<path d="M158 208 H176 V216 H158 Z M186 208 H202 V216 H186 Z" fill="#7a4a52"/>')
    + g("tail", '<path d="M204 138 q18 -8 14 8 q-4 12 -14 2 q-4 -8 8 -8" fill="none" stroke-width="5"/>')
    + g("body", '<ellipse cx="146" cy="150" rx="62" ry="40" fill="#f4a8b4"/>'
        '<path d="M110 176 Q146 188 186 176" fill="none" stroke="#d98a96" stroke-width="4"/>'
        f'<ellipse cx="146" cy="126" rx="30" ry="9" {HL}/>')
    + g("leg_front", '<path d="M96 176 L94 214 L112 214 L112 176 Z M118 180 L118 214 L134 214 L132 180 Z" fill="#d98a96"/>'
        '<path d="M94 208 H112 V216 H94 Z M118 208 H134 V216 H118 Z" fill="#7a4a52"/>')
    + g("head", '<path d="M98 108 L116 84 L120 114 Z" fill="#e08a98"/>'
        '<circle cx="88" cy="134" r="32" fill="#f4a8b4"/>'
        '<path d="M72 106 L64 80 L92 98 Z" fill="#e08a98"/>'
        '<ellipse cx="60" cy="146" rx="15" ry="12" fill="#f08a9c"/>'
        '<circle cx="55" cy="145" r="2.8" fill="#2a1a12" stroke="none"/><circle cx="65" cy="145" r="2.8" fill="#2a1a12" stroke="none"/>'
        '<path d="M70 162 Q80 168 92 162" fill="none" stroke-width="3"/>'
        + eye(86, 126, 6, -2, 1, "M76 118 L96 120")),
    shadow=(146, 224, 80),
)

ENEMIES["yarasa"] = svg(
    g("wing_back", '<path d="M126 128 L36 84 Q46 108 32 118 Q50 124 46 140 Q64 134 72 150 Q96 140 120 152 Z" fill="#4a3a6a"/>'
        '<path d="M120 134 L48 100 M116 142 L62 132" fill="none" stroke="#2e2244" stroke-width="3"/>')
    + g("legs", '<path d="M124 164 L122 176 M138 164 L140 176" fill="none" stroke-width="4"/>')
    + g("body", '<ellipse cx="132" cy="144" rx="22" ry="25" fill="#5a4a7a"/>'
        '<ellipse cx="134" cy="150" rx="11" ry="14" fill="#8a78a8" stroke="none"/>'
        f'<ellipse cx="126" cy="132" rx="7" ry="9" {HL}/>')
    + g("wing_front", '<path d="M138 128 L228 84 Q218 108 232 118 Q214 124 218 140 Q200 134 192 150 Q168 140 144 152 Z" fill="#6a5a8a"/>'
        '<path d="M144 134 L216 100 M148 142 L202 132" fill="none" stroke="#2e2244" stroke-width="3"/>')
    + g("head", '<path d="M106 110 L100 84 L118 102 Z M126 104 L134 80 L138 106 Z" fill="#5a4a7a"/>'
        '<path d="M108 104 L104 92 L114 100 Z M128 100 L132 90 L134 102 Z" fill="#c890b0" stroke="none"/>'
        '<circle cx="120" cy="120" r="18" fill="#5a4a7a"/>'
        '<path d="M110 132 l3 7 l3 -7 M120 133 l3 7 l3 -7" fill="#fffaf0" stroke-width="2"/>'
        + eye(112, 118, 5, -2, 0, None, "#d0342c") + eye(126, 117, 5, -2, 0, None, "#d0342c")),
    shadow=(132, 236, 34),
)

ENEMIES["kaplumbaga"] = svg(
    g("leg_back", '<path d="M166 184 L164 216 L186 216 L184 184 Z" fill="#7a9a5a"/>')
    + g("tail", '<path d="M204 184 L226 196 L204 200 Z" fill="#7a9a5a"/>')
    + g("body", '<path d="M70 196 Q74 112 140 106 Q206 112 212 196 Z" fill="#8a6a4a"/>'
        '<path d="M64 196 H218 Q216 210 200 210 H82 Q66 210 64 196 Z" fill="#c8a878"/>'
        '<path d="M104 196 L112 152 L140 138 L168 152 L176 196 M112 152 L80 166 M168 152 L202 166 M140 138 L140 110" fill="none" stroke="#5a4030" stroke-width="3"/>'
        '<path d="M110 130 L100 92 L120 74 L130 116 Z" fill="#8fe0f0"/><path d="M138 110 L132 62 L152 46 L158 106 Z" fill="#b07aff"/>'
        '<path d="M166 122 L168 82 L190 72 L184 126 Z" fill="#8fe0f0"/><path d="M190 152 L204 120 L218 130 L204 162 Z" fill="#b07aff"/>'
        '<path d="M86 160 L80 136 L94 128 L98 156 Z" fill="#b07aff"/>'
        '<path d="M110 90 L116 108 M140 60 L144 96 M174 84 L176 112" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>')
    + g("leg_front", '<path d="M92 190 L88 218 L112 218 L110 190 Z" fill="#7a9a5a"/>')
    + g("head", '<path d="M84 178 Q62 172 46 154 Q30 136 42 126 Q58 118 72 134 Q82 150 100 162 Z" fill="#8ab06a"/>'
        '<path d="M32 140 Q38 146 48 144" fill="none" stroke-width="3"/>'
        + eye(48, 132, 6, -2, 0, "M38 122 L58 126")),
    shadow=(140, 224, 92),
)

ENEMIES["okuz"] = svg(
    g("leg_back", '<path d="M166 168 L164 214 L182 214 L182 168 Z M190 166 L190 214 L206 214 L204 166 Z" fill="#6a4a34"/>'
        '<path d="M164 208 H182 V218 H164 Z M190 208 H206 V218 H190 Z" fill="#3a2a22"/>')
    + g("tail", '<path d="M210 128 Q226 150 220 176" fill="none" stroke-width="5"/><path d="M214 172 L228 188 L214 190 Z" fill="#3a2a22"/>')
    + g("body", '<path d="M80 150 Q84 104 146 100 Q206 100 214 140 Q214 178 180 180 L110 180 Q80 178 80 150 Z" fill="#8a6448"/>'
        '<path d="M110 106 Q150 92 192 106 L188 138 Q150 128 114 138 Z" fill="#9aa4b4"/>'
        '<path d="M124 112 L124 134 M150 106 L150 128 M176 110 L176 132" fill="none" stroke="#6a7484" stroke-width="3"/>'
        '<circle cx="118" cy="120" r="2.5" fill="#2a1a12" stroke="none"/><circle cx="184" cy="120" r="2.5" fill="#2a1a12" stroke="none"/>'
        f'<ellipse cx="150" cy="102" rx="26" ry="5" {HL}/>')
    + g("leg_front", '<path d="M96 170 L94 214 L112 214 L112 170 Z M120 172 L120 214 L136 214 L134 172 Z" fill="#6a4a34"/>'
        '<path d="M94 208 H112 V218 H94 Z M120 208 H136 V218 H120 Z" fill="#3a2a22"/>')
    + g("head", '<path d="M74 96 Q52 78 62 54 Q68 76 90 86 Z M106 94 Q128 78 120 54 Q110 76 92 84 Z" fill="#f2e6c8"/>'
        '<path d="M64 98 Q92 84 114 102 Q120 136 98 154 L72 156 Q50 148 48 126 Q48 106 64 98 Z" fill="#8a6448"/>'
        '<ellipse cx="64" cy="144" rx="19" ry="13" fill="#c89a7a"/>'
        '<circle cx="57" cy="144" r="2.8" fill="#2a1a12" stroke="none"/><circle cx="70" cy="144" r="2.8" fill="#2a1a12" stroke="none"/>'
        '<path d="M56 112 Q84 84 116 104 L114 120 Q86 104 58 126 Z" fill="#9aa4b4"/>'
        '<path d="M84 96 L88 128" fill="none" stroke="#6a7484" stroke-width="5"/>'
        '<circle cx="66" cy="114" r="2.5" fill="#2a1a12" stroke="none"/><circle cx="106" cy="108" r="2.5" fill="#2a1a12" stroke="none"/>'
        + eye(72, 128, 5, -2, 0, "M62 122 L82 120")),
    shadow=(146, 226, 84),
)

ENEMIES["ucankeci"] = svg(
    g("wing_back", '<path d="M150 116 L118 62 Q134 70 140 60 Q148 74 158 68 Q160 92 168 112 Z" fill="#e8f2ff"/>')
    + g("leg_back", '<path d="M168 156 L168 206 M186 154 L190 206" fill="none" stroke="#7a6a5a" stroke-width="9"/>')
    + g("tail", '<path d="M200 124 Q214 118 210 132 Q202 134 198 130 Z" fill="#fffaf0"/>')
    + g("body", '<ellipse cx="148" cy="136" rx="54" ry="28" fill="#fffaf0"/>'
        '<path d="M110 150 Q148 160 186 150" fill="none" stroke="#d8d0c0" stroke-width="4"/>'
        f'<ellipse cx="144" cy="120" rx="26" ry="7" {HL}/>')
    + g("leg_front", '<path d="M116 156 L112 206 M132 158 L130 206" fill="none" stroke="#7a6a5a" stroke-width="9"/>')
    + g("wing_front", '<path d="M140 120 L170 56 Q172 72 186 70 Q182 84 194 92 Q170 104 156 130 Z" fill="#fff"/>'
        '<path d="M164 78 L156 104 M178 86 L162 110" fill="none" stroke="#b8c8e0" stroke-width="3"/>')
    + g("head", '<path d="M92 86 Q80 60 96 46 Q94 66 104 80 Z M106 84 Q104 58 120 50 Q112 68 116 84 Z" fill="#c8b8a0"/>'
        '<path d="M88 96 Q108 86 120 106 Q118 130 98 136 L72 132 Q60 120 66 106 Q74 96 88 96 Z" fill="#fffaf0"/>'
        '<path d="M78 132 Q76 150 84 156 Q88 146 90 134 Z" fill="#e8e0d0"/>'
        '<circle cx="70" cy="116" r="2.6" fill="#2a1a12" stroke="none"/>'
        + eye(92, 110, 5, -2, 0)),
    shadow=(146, 238, 50),
)


# --------------------------------------------------------------------------- 3. PERDE paket 1 (21–23)
DINOS["allo"] = svg(
    g("tail", '<path d="M92 132 Q40 124 8 150 Q44 146 96 152 Z" fill="#b8583a"/>'
        '<path d="M70 134 L64 142 M50 138 L44 146 M30 144 L26 150" stroke="#7a2e1e" stroke-width="4"/>')
    + g("leg_back", '<path d="M104 150 L96 200 L84 214 L110 214 L118 196 L126 158 Z" fill="#9a4630"/>')
    + g("body", '<path d="M84 150 Q90 110 140 104 Q176 104 182 130 Q176 162 136 168 Q98 170 84 150 Z" fill="#c8643e"/>'
        '<path d="M100 156 Q136 164 168 146" fill="none" stroke="#f2d3a6" stroke-width="10"/>'
        '<path d="M108 116 L116 124 M124 110 L130 120 M140 108 L144 118 M156 110 L158 120" stroke="#7a2e1e" stroke-width="4"/>'
        f'<ellipse cx="128" cy="116" rx="20" ry="6" {HL}/>')
    + g("arm", '<path d="M166 146 L176 162 L186 160 M176 162 L178 170" fill="none" stroke-width="5"/>')
    + g("leg_front", '<path d="M136 156 L144 200 L132 214 L160 214 L162 196 L156 156 Z" fill="#b0563a"/>')
    + g("neck", '<path d="M164 112 Q176 96 186 86 L200 100 Q190 112 182 128 Z" fill="#c8643e"/>')
    + g("head", '<path d="M178 68 Q206 56 236 70 L240 84 Q214 86 196 90 Q180 92 174 84 Z" fill="#c8643e"/>'
        '<path d="M186 66 L192 54 L198 64 M200 62 L206 52 L210 64" fill="#e8843a" stroke-width="3"/>'
        '<circle cx="232" cy="74" r="2.5" fill="#2a1a12" stroke="none"/>'
        + eye(198, 74, 6, 2, 0, "M190 66 L206 70"))
    + g("jaw", '<path d="M182 88 Q210 92 236 86 L232 100 Q206 108 184 100 Z" fill="#9a4630"/>'
        + teeth([(196, 88), (208, 89), (220, 88), (230, 87)], size=7)),
    shadow=(130, 222, 90),
)

def _micro(x, y, s, c1, c2):
    return (f'<g transform="translate({x} {y}) scale({s})">'
        '<path d="M0 0 L-46 -26 Q-34 -6 -44 8 Q-20 4 -2 12 Z" fill="' + c2 + '"/>'
        '<path d="M-40 -20 L-28 -6 M-36 2 L-20 4" stroke="#2a1a12" stroke-width="2.5"/>'
        '<path d="M16 6 L60 -14 Q52 4 62 16 Q38 14 20 20 Z" fill="' + c1 + '"/>'
        '<path d="M54 -8 L44 6 M56 10 L40 12" stroke="#2a1a12" stroke-width="2.5"/>'
        '<path d="M-2 6 Q-26 20 -48 18 Q-30 30 0 20 Z" fill="' + c2 + '"/>'
        '<ellipse cx="6" cy="8" rx="16" ry="10" fill="' + c1 + '"/>'
        '<path d="M18 0 Q30 -10 40 -4 L42 4 Q32 8 20 10 Z" fill="' + c1 + '"/>'
        '<path d="M38 -2 L48 0 L38 4 Z" fill="#2a1a12"/>'
        f'<circle cx="32" cy="-2" r="4" fill="#fff"/><circle cx="33" cy="-2" r="2.2" fill="#1b1410" stroke="none"/>'
        '</g>')
DINOS["micro"] = svg(
    g("wing_back", _micro(70, 100, .9, "#2f7a9a", "#1e4e66"))
    + g("body", _micro(150, 130, 1.05, "#3a8ab0", "#245a78"))
    + g("wing_front", _micro(86, 170, .85, "#2f7a9a", "#1e4e66")),
    shadow=(128, 228, 60),
)

ENEMIES["kurt"] = svg(
    g("leg_back", '<path d="M164 160 L170 212 M182 156 L190 212" fill="none" stroke="#5a5a64" stroke-width="11"/>')
    + g("tail", '<path d="M196 130 Q226 120 230 150 Q218 140 200 146 Z" fill="#7a7a86"/><path d="M222 136 L230 150" stroke="#fffaf0" stroke-width="5"/>')
    + g("body", '<path d="M92 146 Q96 112 146 112 Q196 112 202 140 Q200 168 156 170 L112 170 Q90 166 92 146 Z" fill="#7a7a86"/>'
        '<path d="M100 156 Q146 172 190 156" fill="none" stroke="#c8c8d0" stroke-width="7"/>'
        f'<ellipse cx="146" cy="122" rx="28" ry="7" {HL}/>')
    + g("leg_front", '<path d="M110 158 L104 212 M126 160 L124 212" fill="none" stroke="#5a5a64" stroke-width="11"/>')
    + g("head", '<path d="M86 90 L84 64 L100 82 Z M108 86 L114 60 L122 84 Z" fill="#6a6a76"/>'
        '<path d="M120 128 Q120 92 94 88 Q74 90 62 106 L44 114 Q42 126 56 128 Q76 134 96 138 Z" fill="#7a7a86"/>'
        '<path d="M58 120 Q74 128 94 128" fill="none" stroke="#c8c8d0" stroke-width="6"/>'
        '<circle cx="46" cy="114" r="4.5" fill="#2a1a12" stroke="none"/>'
        '<path d="M54 126 L58 132 L62 126" fill="#fffaf0" stroke-width="2"/>'
        + eye(88, 104, 6, -2, 0, "M78 96 L98 100", "#d0a020")),
    shadow=(146, 222, 80),
)

ENEMIES["coban"] = svg(
    g("leg_back", '<path d="M164 160 L168 212 M180 158 L186 212" fill="none" stroke="#e8dcc8" stroke-width="12"/>')
    + g("tail", '<path d="M198 132 Q220 110 222 132 Q214 146 200 146 Z" fill="#f4efe4"/>')
    + g("body", '<path d="M94 148 Q98 110 148 110 Q198 110 204 140 Q202 170 158 172 L114 172 Q92 168 94 148 Z" fill="#f4efe4"/>'
        '<path d="M120 112 Q150 104 178 114 Q170 140 150 144 Q130 140 120 112 Z" fill="#c8843a" stroke="none"/>'
        '<path d="M100 132 Q96 144 106 152" fill="none" stroke="#d0312a" stroke-width="8"/>'
        '<circle cx="104" cy="156" r="6" fill="#f2c040" stroke-width="2.5"/>'
        f'<ellipse cx="150" cy="120" rx="24" ry="6" {HL}/>')
    + g("leg_front", '<path d="M112 160 L108 212 M128 162 L126 212" fill="none" stroke="#e8dcc8" stroke-width="12"/>')
    + g("head", '<path d="M84 92 Q74 104 80 124 L92 116 Z M116 88 Q128 100 122 120 L110 112 Z" fill="#c8843a"/>'
        '<path d="M118 128 Q120 92 98 88 Q76 88 66 104 L50 112 Q48 126 62 128 Q80 134 98 138 Z" fill="#f4efe4"/>'
        '<path d="M98 90 Q88 110 92 134" fill="none" stroke="#c8843a" stroke-width="10" opacity=".9"/>'
        '<circle cx="52" cy="112" r="5" fill="#2a1a12" stroke="none"/>'
        '<path d="M58 128 Q66 140 74 130" fill="#e86a7a" stroke-width="2.5"/>'
        + eye(84, 104, 6, -2, 0)),
    shadow=(148, 222, 80),
)


# --------------------------------------------------------------------------- 3. PERDE paket 2 (24–26)
DINOS["bary"] = svg(
    g("tail", '<path d="M90 140 Q40 136 10 160 Q46 156 94 158 Z" fill="#6a8a5a"/>')
    + g("leg_back", '<path d="M104 152 L98 200 L86 214 L112 214 L118 198 L124 158 Z" fill="#4e6e42"/>')
    + g("body", '<path d="M84 152 Q90 112 140 108 Q178 108 184 134 Q178 166 138 170 Q100 172 84 152 Z" fill="#6a8a5a"/>'
        '<path d="M100 158 Q138 168 170 150" fill="none" stroke="#e8e0b8" stroke-width="10"/>'
        '<path d="M110 116 Q140 104 170 114" fill="none" stroke="#3e5a34" stroke-width="5" stroke-dasharray="6 6"/>'
        f'<ellipse cx="130" cy="118" rx="22" ry="6" {HL}/>')
    + g("arm", '<path d="M164 146 Q182 152 188 166 M188 166 L198 162 M188 166 L194 176" fill="none" stroke-width="5"/>'
        '<path d="M186 160 Q196 150 204 156" fill="none" stroke="#f2e6c8" stroke-width="4"/>')
    + g("leg_front", '<path d="M136 158 L142 200 L130 214 L158 214 L160 198 L156 158 Z" fill="#5a7a4e"/>')
    + g("neck", '<path d="M164 116 Q178 98 188 90 L202 104 Q192 116 182 130 Z" fill="#6a8a5a"/>')
    + g("head", '<path d="M182 80 Q200 72 214 76 L248 86 L248 94 L212 96 Q190 98 180 92 Z" fill="#6a8a5a"/>'
        '<path d="M186 76 Q192 66 202 72" fill="none" stroke="#3e5a34" stroke-width="4"/>'
        + teeth([(220, 94), (230, 94), (240, 94)], size=6)
        + eye(196, 82, 6, 2, 0, "M188 74 L204 76")),
    shadow=(130, 222, 92),
)

DINOS["troo"] = svg(
    g("tail", '<path d="M100 132 Q50 118 22 128 Q54 140 104 146 Z" fill="#5a5a8a"/>'
        '<path d="M40 126 L36 120 M56 128 L52 122 M72 130 L68 124" stroke="#8a8ab8" stroke-width="3"/>')
    + g("leg_back", '<path d="M110 146 L104 196 L92 212 L116 212 L120 196 L126 150 Z" fill="#46467a"/>')
    + g("body", '<ellipse cx="126" cy="136" rx="34" ry="22" fill="#5a5a8a"/>'
        '<path d="M100 146 Q126 156 152 144" fill="none" stroke="#c8c8e8" stroke-width="7"/>'
        f'<ellipse cx="120" cy="124" rx="14" ry="5" {HL}/>')
    + g("arm", '<path d="M150 140 L160 156 L168 154 M160 156 L160 164" fill="none" stroke-width="4"/>')
    + g("leg_front", '<path d="M128 150 L134 196 L124 212 L148 212 L148 196 L144 150 Z" fill="#52528a"/>')
    + g("neck", '<path d="M146 124 Q156 104 162 92 L176 100 Q168 116 160 132 Z" fill="#5a5a8a"/>')
    + g("head", '<path d="M156 84 Q176 70 200 78 L214 88 Q200 98 176 98 Q160 98 156 90 Z" fill="#5a5a8a"/>'
        '<circle cx="178" cy="84" r="11" fill="#fff6a0" stroke-width="3"/><circle cx="180" cy="84" r="6" fill="#1b1410" stroke="none"/><circle cx="177" cy="81" r="2.5" fill="#fff" stroke="none"/>'
        '<path d="M166 72 L176 76" stroke-width="5"/><path d="M200 90 L208 92" stroke-width="3"/>'),
    shadow=(128, 220, 72),
)

ENEMIES["timsah"] = svg(
    g("tail", '<path d="M196 168 Q232 160 246 178 Q226 184 200 186 Z" fill="#5a8a4a"/>'
        '<path d="M206 166 L210 158 L216 168 M222 166 L226 158 L230 170" fill="#4a7a3a" stroke-width="2.5"/>')
    + g("leg_back", '<path d="M170 182 L176 210 L192 210 L186 182 Z" fill="#4a7a3a"/>')
    + g("body", '<path d="M70 176 Q72 150 130 148 Q196 148 202 174 Q198 194 140 196 L96 196 Q70 194 70 176 Z" fill="#5a8a4a"/>'
        '<path d="M90 156 L96 146 L102 156 M114 152 L120 142 L126 152 M138 150 L144 140 L150 150 M162 152 L168 142 L174 152" fill="#4a7a3a" stroke-width="2.5"/>'
        '<path d="M84 188 Q130 198 186 188" fill="none" stroke="#c8d8a0" stroke-width="6"/>')
    + g("leg_front", '<path d="M98 184 L94 210 L112 210 L112 184 Z" fill="#4a7a3a"/>')
    + g("head", '<path d="M78 166 Q54 158 30 162 L10 166 Q8 176 22 178 L72 184 Z" fill="#5a8a4a"/>'
        '<path d="M70 184 L22 180 Q10 182 12 188 L70 194 Z" fill="#4a7a3a"/>'
        + teeth([(24, 176), (36, 177), (48, 178), (60, 179)], size=6)
        + '<circle cx="66" cy="156" r="9" fill="#5a8a4a"/>'
        + eye(66, 154, 5, -1, 0, "M58 148 L74 150", "#d0a020")),
    shadow=(130, 212, 100),
)

ENEMIES["kopekbaligi"] = svg(
    g("tail", '<path d="M196 150 L236 120 L226 156 L238 190 Z" fill="#6a8aa8"/>')
    + g("body", '<path d="M50 156 Q90 120 150 124 Q196 128 206 154 Q190 178 140 182 Q86 182 50 156 Z" fill="#7a9ab8"/>'
        '<path d="M60 160 Q110 178 196 162 Q160 182 120 182 Q80 178 60 160 Z" fill="#f2f4f8" stroke="none"/>'
        '<path d="M128 124 L146 84 L160 128 Z" fill="#6a8aa8"/>'
        '<path d="M118 168 L110 192 L136 176 Z" fill="#6a8aa8"/>'
        '<path d="M150 144 L150 158 M158 142 L158 156 M166 142 L166 156" stroke="#4a6a88" stroke-width="2.5"/>')
    + g("head", '<path d="M52 158 Q60 166 84 168" fill="none" stroke-width="3"/>'
        + teeth([(62, 160), (70, 162), (78, 164)], size=5)
        + eye(84, 146, 6, -2, 0, "M74 138 L94 142")),
    shadow=(130, 214, 80),
)

DINOS["giga"] = svg(
    g("tail", '<path d="M74 146 C36 146 14 120 2 86 C26 110 52 118 84 114 Z" fill="#9a7a52"/>'
        '<path d="M28 104 L36 116 M46 112 L52 124 M62 116 L66 128" stroke="#6a4a2a" stroke-width="5"/>')
    + g("leg_back", '<path d="M90 172 L84 214 L62 220 Q56 228 70 230 L102 228 L108 178 Z" fill="#7a5a3a"/>')
    + g("body", '<ellipse cx="118" cy="136" rx="60" ry="46" fill="#a8845a"/>'
        '<ellipse cx="128" cy="164" rx="36" ry="15" fill="#ecdcb8" stroke="none"/>'
        f'<ellipse cx="100" cy="110" rx="26" ry="11" {HL}/>'
        '<path d="M80 108 L90 126 M98 98 L106 118 M118 94 L124 114 M138 96 L142 114 M156 102 L158 118" fill="none" stroke="#c0602a" stroke-width="7"/>'
        '<path d="M86 100 L92 88 L100 98 L108 86 L116 96 L124 84 L132 96 L140 86 L146 98" fill="#7a5a3a" stroke-width="3"/>')
    + g("leg_front", '<ellipse cx="116" cy="168" rx="30" ry="32" fill="#9a7a52"/>'
        '<path d="M116 190 L124 218 L104 222 Q98 230 110 232 L152 231 Q156 222 142 219 L138 190 Z" fill="#9a7a52"/>'
        '<path d="M106 232 L102 239 M120 232 L118 239 M136 232 L136 239" fill="none" stroke-width="4"/>')
    + g("arm", '<path d="M160 130 Q184 132 190 146 L182 152 Q174 144 158 144 Z" fill="#9a7a52"/>'
        '<path d="M188 148 L196 150 M184 152 L188 159" fill="none" stroke-width="4"/>')
    + g("head", '<path d="M136 108 C132 68 166 48 208 50 C238 52 250 70 250 92 L250 98 L150 102 Z" fill="#a8845a"/>'
        '<path d="M150 98 L250 96 L240 124 Q194 140 152 118 Z" fill="#8e2432"/>'
        '<path d="M168 110 Q198 124 232 112" fill="none" stroke="#c94a5a" stroke-width="7"/>'
        + teeth([(164, 98), (180, 98), (196, 97), (212, 97), (228, 96), (242, 96)])
        + g("jaw", '<path d="M150 116 Q196 140 240 122 L244 130 Q206 158 160 144 Q144 134 150 116 Z" fill="#9a7a52"/>'
            + teeth([(176, 127), (196, 131), (216, 128)], down=False))
        + '<path d="M176 60 L186 46 L194 58 M200 56 L212 44 L216 58" fill="#c0602a" stroke-width="3.5"/>'
        + '<path d="M168 76 L176 70 M188 84 L196 78 M222 64 L232 70" stroke="#c0602a" stroke-width="5"/>'
        + eye(198, 74, 9, 2, 1, "M178 60 L218 70")
        + '<path d="M238 70 L242 72" fill="none" stroke-width="4"/>'),
    shadow=(122, 232, 100),
)

ENEMIES["ayi"] = svg(
    g("leg_back", '<path d="M162 170 L160 214 L184 214 L184 170 Z M190 166 L192 214 L212 214 L210 166 Z" fill="#6a4228"/>'
        '<path d="M160 210 H184 V217 H160 Z M192 210 H212 V217 H192 Z" fill="#3a2414"/>')
    + g("tail", '<circle cx="216" cy="134" r="9" fill="#7a4e30"/>')
    + g("body", '<path d="M86 150 Q88 98 150 96 Q212 98 216 146 Q214 182 160 184 L112 184 Q86 180 86 150 Z" fill="#8a5a36"/>'
        '<path d="M104 174 Q150 188 198 172" fill="none" stroke="#a87048" stroke-width="7"/>'
        f'<ellipse cx="150" cy="110" rx="34" ry="9" {HL}/>'
        '<path d="M116 104 Q132 92 150 100" fill="none" stroke="#6a4228" stroke-width="5"/>')
    + g("leg_front", '<path d="M96 172 L92 214 L118 214 L118 172 Z M124 176 L124 214 L146 214 L144 176 Z" fill="#7a4e30"/>'
        '<path d="M92 210 H118 V217 H92 Z M124 210 H146 V217 H124 Z" fill="#3a2414"/>'
        '<path d="M96 216 l-3 5 M104 216 l0 5 M112 216 l3 5" stroke-width="3"/>')
    + g("head", '<circle cx="70" cy="90" r="13" fill="#7a4e30"/><circle cx="70" cy="90" r="6" fill="#c08a60" stroke="none"/>'
        '<circle cx="114" cy="88" r="13" fill="#7a4e30"/><circle cx="114" cy="88" r="6" fill="#c08a60" stroke="none"/>'
        '<path d="M120 120 Q122 84 92 82 Q60 82 56 114 Q54 140 80 146 Q110 148 120 120 Z" fill="#8a5a36"/>'
        '<ellipse cx="66" cy="128" rx="20" ry="14" fill="#d8aa7c"/>'
        '<ellipse cx="56" cy="122" rx="7" ry="5" fill="#2a1a12" stroke="none"/>'
        '<path d="M58 138 Q66 144 76 138" fill="none" stroke-width="3"/>'
        + eye(88, 106, 6, -2, 1, "M78 96 L98 100")),
    shadow=(150, 224, 86),
)

ENEMIES["boga"] = svg(
    g("leg_back", '<path d="M164 172 L162 214 L180 214 L180 172 Z M188 168 L190 214 L206 214 L204 168 Z" fill="#3a2a2a"/>'
        '<path d="M162 210 H180 V217 H162 Z M190 210 H206 V217 H190 Z" fill="#1b1410"/>')
    + g("tail", '<path d="M210 132 Q230 150 224 182" fill="none" stroke-width="5"/><path d="M218 176 L230 192 L222 194 Z" fill="#2a1a1a"/>')
    + g("body", '<path d="M88 146 Q86 100 150 98 Q210 100 214 142 Q212 178 162 180 L112 180 Q88 176 88 146 Z" fill="#4a3434"/>'
        '<path d="M100 110 Q130 92 160 100 Q130 130 100 128 Z" fill="#5a4040" stroke="none"/>'
        f'<ellipse cx="160" cy="112" rx="28" ry="8" {HL}/>')
    + g("leg_front", '<path d="M98 170 L94 214 L114 214 L114 170 Z M120 174 L120 214 L138 214 L136 174 Z" fill="#3a2a2a"/>'
        '<path d="M94 210 H114 V217 H94 Z M120 210 H138 V217 H120 Z" fill="#1b1410"/>')
    + g("head", '<path d="M66 92 Q40 86 30 64 Q50 78 72 80 Z M112 90 Q138 84 146 62 Q128 78 106 80 Z" fill="#f2e6c8" stroke-width="3.5"/>'
        '<path d="M110 92 Q112 120 102 140 Q90 156 74 152 Q58 146 58 124 Q60 96 84 88 Q100 86 110 92 Z" fill="#4a3434"/>'
        '<ellipse cx="80" cy="140" rx="20" ry="12" fill="#c89a8a"/>'
        '<circle cx="72" cy="140" r="3" fill="#2a1a12" stroke="none"/><circle cx="88" cy="140" r="3" fill="#2a1a12" stroke="none"/>'
        '<circle cx="80" cy="152" r="7" fill="none" stroke="#f2c040" stroke-width="4"/>'
        + eye(70, 110, 6, -1, 1, "M60 100 L80 106", "#d0312a") + eye(98, 110, 6, -1, 1, "M88 106 L108 100", "#d0312a")),
    shadow=(150, 224, 86),
)

PROPS = {}
PROPS["in"] = svg(
    g("den", '<path d="M24 214 Q30 140 84 112 Q128 92 172 112 Q226 138 232 214 Z" fill="#9a8a74"/>'
        '<path d="M60 150 Q90 118 128 110 M176 128 Q204 150 214 196" fill="none" stroke="#7a6a56" stroke-width="5"/>'
        f'<ellipse cx="100" cy="128" rx="30" ry="8" {HL}/>'
        '<path d="M84 214 Q84 160 128 150 Q172 160 172 214 Z" fill="#3a2a22"/>'
        '<path d="M98 214 Q100 174 128 168 Q156 174 158 214 Z" fill="#241812" stroke="none"/>'
        '<circle cx="114" cy="190" r="5" fill="#ffd34a" stroke="none"/><circle cx="130" cy="190" r="5" fill="#ffd34a" stroke="none"/>'
        '<circle cx="115" cy="191" r="2.2" fill="#1b1410" stroke="none"/><circle cx="131" cy="191" r="2.2" fill="#1b1410" stroke="none"/>'
        '<path d="M40 214 L56 200 L70 214 Z M188 214 L200 196 L214 214 Z" fill="#5a9a40"/>'
        '<path d="M30 214 Q34 196 46 190 M222 214 Q218 196 206 188" fill="none" stroke="#5a9a40" stroke-width="6"/>'
        '<path d="M58 222 L84 212" stroke="#f4efe0" stroke-width="7"/><circle cx="56" cy="222" r="5" fill="#f4efe0" stroke-width="3"/><circle cx="86" cy="211" r="5" fill="#f4efe0" stroke-width="3"/>'
        '<path d="M172 222 L196 226" stroke="#f4efe0" stroke-width="6"/>'
        '<path d="M150 96 V58" fill="none" stroke-width="4"/><path d="M150 58 L178 66 L150 76 Z" fill="#7cc05a"/>'
        '<path d="M160 64 L166 70 M158 70 L164 66" fill="none" stroke="#f4efe0" stroke-width="2"/>'),
    shadow=(128, 222, 108),
)

PROPS["yuva"] = svg(
    g("nest_back", '<ellipse cx="128" cy="160" rx="100" ry="34" fill="#7a4e24"/><ellipse cx="128" cy="156" rx="84" ry="24" fill="#5a3818" stroke="none"/>')
    + g("eggs", '<g transform="rotate(-14 84 128)"><path d="M84 101 C105.8 101 103 155 84 155 C65 155 62.2 101 84 101 Z" fill="#fff4dc" stroke-width="4"/><ellipse cx="75.7" cy="142.3" rx="3.9" ry="3.1" fill="#c8823a" stroke="none" opacity=".85"/><ellipse cx="78.4" cy="128.5" rx="3.1" ry="2.5" fill="#c8823a" stroke="none" opacity=".85"/><ellipse cx="87.5" cy="140.0" rx="2.2" ry="1.8" fill="#c8823a" stroke="none" opacity=".85"/><ellipse cx="73.2" cy="141.8" rx="3.1" ry="2.5" fill="#c8823a" stroke="none" opacity=".85"/><ellipse cx="90.0" cy="109.2" rx="3.1" ry="2.5" fill="#c8823a" stroke="none" opacity=".85"/><ellipse cx="89.1" cy="118.1" rx="4.4" ry="3.5" fill="#c8823a" stroke="none" opacity=".85"/><ellipse cx="93.2" cy="110.3" rx="2.1" ry="1.7" fill="#c8823a" stroke="none" opacity=".85"/><ellipse cx="77.3" cy="115.8" rx="4.2" ry="6.8" fill="#fff" opacity=".7" stroke="none"/></g><g transform="rotate(14 172 128)"><path d="M172 101 C193.8 101 191 155 172 155 C153 155 150.2 101 172 101 Z" fill="#f2f6e4" stroke-width="4"/><ellipse cx="182.4" cy="146.2" rx="2.1" ry="1.7" fill="#7a9a4a" stroke="none" opacity=".85"/><ellipse cx="162.5" cy="141.8" rx="3.8" ry="3.1" fill="#7a9a4a" stroke="none" opacity=".85"/><ellipse cx="175.9" cy="121.2" rx="3.5" ry="2.8" fill="#7a9a4a" stroke="none" opacity=".85"/><ellipse cx="174.4" cy="131.9" rx="2.4" ry="1.9" fill="#7a9a4a" stroke="none" opacity=".85"/><ellipse cx="170.4" cy="124.5" rx="3.8" ry="3.0" fill="#7a9a4a" stroke="none" opacity=".85"/><ellipse cx="183.3" cy="146.3" rx="3.4" ry="2.7" fill="#7a9a4a" stroke="none" opacity=".85"/><ellipse cx="170.7" cy="119.6" rx="2.1" ry="1.7" fill="#7a9a4a" stroke="none" opacity=".85"/><ellipse cx="165.3" cy="115.8" rx="4.2" ry="6.8" fill="#fff" opacity=".7" stroke="none"/></g><g transform="rotate(0 128 112)"><path d="M128 83 C151.0 83 148 141 128 141 C108 141 105.0 83 128 83 Z" fill="#fdeedc" stroke-width="4"/><ellipse cx="121.7" cy="114.6" rx="2.9" ry="2.3" fill="#d0603a" stroke="none" opacity=".85"/><ellipse cx="130.5" cy="118.0" rx="2.2" ry="1.7" fill="#d0603a" stroke="none" opacity=".85"/><ellipse cx="116.3" cy="126.9" rx="2.6" ry="2.1" fill="#d0603a" stroke="none" opacity=".85"/><ellipse cx="121.6" cy="133.6" rx="3.2" ry="2.5" fill="#d0603a" stroke="none" opacity=".85"/><ellipse cx="136.1" cy="111.7" rx="3.6" ry="2.9" fill="#d0603a" stroke="none" opacity=".85"/><ellipse cx="119.6" cy="118.4" rx="4.2" ry="3.3" fill="#d0603a" stroke="none" opacity=".85"/><ellipse cx="128.6" cy="122.9" rx="3.7" ry="2.9" fill="#d0603a" stroke="none" opacity=".85"/><ellipse cx="121.0" cy="99.0" rx="4.4" ry="7.2" fill="#fff" opacity=".7" stroke="none"/></g><path d="M108 146 Q104 112 128 108 Q156 110 150 140 Q140 150 128 148 Q114 150 108 146 Z" fill="#e8843a" stroke-width="4"/><path d="M122 110 q-4 -10 4 -14 M130 108 q0 -11 8 -13 M138 110 q4 -9 11 -8" fill="none" stroke="#c8602a" stroke-width="4"/><ellipse cx="120" cy="139" rx="5" ry="3" fill="#ff8aa8" opacity=".8" stroke="none"/><ellipse cx="146" cy="137" rx="5" ry="3" fill="#ff8aa8" opacity=".8" stroke="none"/><circle cx="124" cy="126" r="7" fill="#fff"/><circle cx="125" cy="127" r="4.1" fill="#1b1410" stroke="none"/><circle cx="123.5" cy="125.0" r="1.5" fill="#fff" stroke="none"/><circle cx="142" cy="125" r="6" fill="#fff"/><circle cx="143" cy="126" r="3.5" fill="#1b1410" stroke="none"/><circle cx="141.7" cy="124.3" r="1.3" fill="#fff" stroke="none"/><path d="M130 139 Q134 143 138 139" fill="none" stroke-width="3"/><path d="M98 170 C96 134 160 134 158 170 Z" fill="#fff4dc" stroke-width="4"/><path d="M100 152 L110 142 L118 154 L128 140 L138 154 L148 142 L156 152" fill="none" stroke-width="3.5"/><g transform="rotate(-28 70 162)"><path d="M70 138 C90.7 138 88 186 70 186 C52 186 49.3 138 70 138 Z" fill="#f8ead2" stroke-width="4"/><ellipse cx="64.3" cy="148.8" rx="3.0" ry="2.4" fill="#b0703a" stroke="none" opacity=".85"/><ellipse cx="62.5" cy="147.5" rx="3.0" ry="2.4" fill="#b0703a" stroke="none" opacity=".85"/><ellipse cx="79.0" cy="173.1" rx="3.9" ry="3.1" fill="#b0703a" stroke="none" opacity=".85"/><ellipse cx="64.0" cy="163.9" rx="2.7" ry="2.2" fill="#b0703a" stroke="none" opacity=".85"/><ellipse cx="62.9" cy="148.9" rx="2.5" ry="2.0" fill="#b0703a" stroke="none" opacity=".85"/><ellipse cx="79.2" cy="174.0" rx="4.0" ry="3.2" fill="#b0703a" stroke="none" opacity=".85"/><ellipse cx="76.5" cy="151.9" rx="2.8" ry="2.2" fill="#b0703a" stroke="none" opacity=".85"/><ellipse cx="63.7" cy="151.2" rx="4.0" ry="6.0" fill="#fff" opacity=".7" stroke="none"/></g><g transform="rotate(26 186 162)"><path d="M186 138 C206.7 138 204 186 186 186 C168 186 165.3 138 186 138 Z" fill="#fff4dc" stroke-width="4"/><ellipse cx="188.7" cy="171.0" rx="4.0" ry="3.2" fill="#c8823a" stroke="none" opacity=".85"/><ellipse cx="195.6" cy="170.9" rx="4.3" ry="3.4" fill="#c8823a" stroke="none" opacity=".85"/><ellipse cx="175.8" cy="161.4" rx="4.4" ry="3.5" fill="#c8823a" stroke="none" opacity=".85"/><ellipse cx="189.2" cy="176.6" rx="2.3" ry="1.8" fill="#c8823a" stroke="none" opacity=".85"/><ellipse cx="185.3" cy="153.8" rx="3.4" ry="2.7" fill="#c8823a" stroke="none" opacity=".85"/><ellipse cx="187.6" cy="145.7" rx="2.5" ry="2.0" fill="#c8823a" stroke="none" opacity=".85"/><ellipse cx="181.2" cy="177.1" rx="3.9" ry="3.1" fill="#c8823a" stroke="none" opacity=".85"/><ellipse cx="179.7" cy="151.2" rx="4.0" ry="6.0" fill="#fff" opacity=".7" stroke="none"/></g>')
    + g("nest_front", '<path d="M28 160 Q128 236 228 160 Q216 214 128 220 Q40 214 28 160 Z" fill="#a8743a"/><path d="M40 168 Q128 222 216 168 M54 186 Q128 226 202 186 M76 202 Q128 222 180 202" fill="none" stroke="#6e4620" stroke-width="4"/><path d="M36 162 L18 150 M220 162 L240 148 M48 178 L28 176 M210 180 L232 182 M90 210 L80 222 M168 210 L178 224" fill="none" stroke="#6e4620" stroke-width="4.5"/><path d="M44 176 q14 -6 28 0" fill="none" stroke="#e8c070" stroke-width="3"/><path d="M70 192 q16 -5 32 0" fill="none" stroke="#e8c070" stroke-width="3"/><path d="M110 202 q18 -4 36 0" fill="none" stroke="#e8c070" stroke-width="3"/><path d="M150 200 q16 -5 32 0" fill="none" stroke="#e8c070" stroke-width="3"/><path d="M186 190 q14 -6 28 0" fill="none" stroke="#e8c070" stroke-width="3"/><path d="M206 174 q10 -6 20 0" fill="none" stroke="#e8c070" stroke-width="3"/><path d="M58 184 q12 6 24 0" fill="none" stroke="#e8c070" stroke-width="3"/><path d="M170 196 q14 5 28 0" fill="none" stroke="#e8c070" stroke-width="3"/><path d="M30 166 Q16 160 12 170 Q22 178 34 172 Z M222 166 Q238 158 244 168 Q232 178 220 172 Z" fill="#6fae4a" stroke-width="3"/>'),
    shadow=(128, 226, 104),
)

# --------------------------------------------------------------------------- LEVEL MAPS (640x360 şematik)
def label(x, y, t, size=13, fill="#fff", anchor="middle"):
    return (f'<text x="{x}" y="{y}" font-family="Trebuchet MS, Verdana, sans-serif" font-size="{size}" font-weight="700" '
            f'text-anchor="{anchor}" fill="{fill}" stroke="{OL}" stroke-width="3" paint-order="stroke">{t}</text>')


def slot(x, y, n, kind="land"):
    col = {"land": "#f1e3b5", "water": "#7fd0f5", "roof": "#d7b5f5", "big": "#f6c27a"}[kind]
    r = 18 if kind == "big" else 13
    return (f'<circle cx="{x}" cy="{y}" r="{r}" fill="{col}" stroke-width="3" stroke-dasharray="5 3"/>'
            f'<text x="{x}" y="{y+4}" font-family="Verdana" font-size="11" font-weight="700" text-anchor="middle" fill="{OL}" stroke="none">{n}</text>')


def road(d, w=34, fill="#c9a66b"):
    return (f'<path d="{d}" fill="none" stroke="{OL}" stroke-width="{w+8}"/>'
            f'<path d="{d}" fill="none" stroke="{fill}" stroke-width="{w}"/>')


def mini_nest(x, y):
    return (f'<ellipse cx="{x}" cy="{y}" rx="30" ry="14" fill="#a8743a" stroke-width="4"/>'
            f'<ellipse cx="{x-8}" cy="{y-8}" rx="8" ry="11" fill="#f4efe0" stroke-width="3"/>'
            f'<ellipse cx="{x+9}" cy="{y-7}" rx="8" ry="11" fill="#f4efe0" stroke-width="3"/>')


def arrow(x, y, rot, col="#ff5a3c"):
    return f'<path d="M-14 -10 L10 0 L-14 10 Z" transform="translate({x} {y}) rotate({rot})" fill="{col}" stroke-width="3"/>'


def tree(x, y, r, c):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke-width="4"/><circle cx="{x-r*.3:.0f}" cy="{y-r*.3:.0f}" r="{r*.35:.0f}" fill="#fff" opacity=".15" stroke="none"/>'


import random
random.seed(7)
_trees = "".join(tree(random.randint(10, 630), random.randint(10, 350), random.randint(14, 30),
                      random.choice(["#2f5a2a", "#3d7a33", "#4f8f3a", "#2a4d26"])) for _ in range(70))
_p1 = "M-10 70 C80 70 120 150 200 150 S300 60 380 90 S440 250 520 240 S600 180 610 180"
_p2 = "M-10 300 C70 300 130 240 200 150"
MAPS = {}
MAPS["level1_orman"] = svg(
    '<rect width="640" height="360" fill="#3f6b35" stroke="none"/>' + _trees
    + '<path d="M300 -10 C280 80 340 140 300 200 S260 300 290 370" fill="none" stroke="#2a1a12" stroke-width="40"/>'
      '<path d="M300 -10 C280 80 340 140 300 200 S260 300 290 370" fill="none" stroke="#3f9ad1" stroke-width="32"/>'
      '<path d="M296 40 Q306 50 300 60 M310 160 Q318 170 310 180" fill="none" stroke="#bfe3f5" stroke-width="3"/>'
    + road(_p1) + road(_p2)
    + '<rect x="296" y="62" width="44" height="34" rx="4" fill="#8a5a2b" stroke-width="4" transform="rotate(10 318 79)"/>'
      '<path d="M306 66 L302 94 M318 66 L314 96 M330 68 L326 98" fill="none" stroke-width="3" transform="rotate(10 318 79)"/>'
    + '<rect x="420" y="120" width="70" height="16" rx="8" fill="#6e4620" stroke-width="4" transform="rotate(-25 455 128)"/>'
    + slot(150, 110, 1) + slot(160, 200, 2) + slot(250, 110, 3) + slot(250, 195, 4) + slot(360, 140, 5)
    + slot(470, 290, 6) + slot(560, 230, 7) + slot(440, 200, 8) + slot(455, 152, "★", "big")
    + mini_nest(605, 180) + arrow(14, 70, 0) + arrow(14, 300, 0)
    + label(80, 40, "SPAWN A: Çiftlik Yolu") + label(66, 336, "SPAWN B: Patika")
    + label(318, 120, "Kütük Köprü", 11) + label(470, 108, "Devrik Ağaç (tıkla: yeni slot)", 11)
    + label(560, 140, "YUVA") + label(320, 22, "LEVEL 1 · BALTA GİRMEMİŞ ORMAN", 16, "#ffe9a8"),
    vb="0 0 640 360", shadow=None, w=640, h=360,
)

_blocks = ""
for bx in range(0, 640, 120):
    for by in range(0, 360, 110):
        c = random.choice(["#c4b7a6", "#9fb1c4", "#d6a98a", "#b4c49f", "#c7a3c4"])
        _blocks += f'<rect x="{bx+14}" y="{by+14}" width="88" height="78" rx="6" fill="{c}" stroke-width="4"/>'
        _blocks += f'<rect x="{bx+24}" y="{by+24}" width="30" height="20" fill="#000" opacity=".12" stroke="none"/>'
_city_path = "M-10 102 L340 102 L340 212 L460 212 L460 322 L610 322"
MAPS["level2_sehir"] = svg(
    '<rect width="640" height="360" fill="#5b5f66" stroke="none"/>' + _blocks
    + '<rect x="134" y="234" width="208" height="110" rx="10" fill="#6fae58" stroke-width="4"/>'
    + tree(160, 260, 12, "#3d7a33") + tree(310, 320, 14, "#3d7a33") + tree(200, 320, 10, "#3d7a33")
    + road("M460 -10 L460 212", 30, "#e88a3a") + road(_city_path, 30, "#e88a3a")
    + '<path d="M-10 102 L340 102 L340 212 L460 212 L460 322 L610 322" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="10 10"/>'
    + '<path d="M100 102 C100 60 220 40 230 102" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="3 6" opacity=".8"/>'
    + '<rect x="88" y="78" width="24" height="18" fill="#2b5fd9" stroke-width="3"/><text x="100" y="92" font-size="13" font-family="Verdana" font-weight="700" fill="#fff" stroke="none" text-anchor="middle">M</text>'
    + '<rect x="218" y="78" width="24" height="18" fill="#2b5fd9" stroke-width="3"/><text x="230" y="92" font-size="13" font-family="Verdana" font-weight="700" fill="#fff" stroke="none" text-anchor="middle">M</text>'
    + ''.join(f'<rect x="{x-6}" y="{y-14}" width="12" height="28" rx="3" fill="#222" stroke-width="3"/><circle cx="{x}" cy="{y-6}" r="3" fill="#ff4a3a" stroke="none"/><circle cx="{x}" cy="{y+5}" r="3" fill="#4ade80" stroke="none"/>'
              for x, y in [(356, 92), (476, 202)])
    + slot(60, 140, 1) + slot(170, 140, 2) + slot(300, 70, 3) + slot(380, 160, 4) + slot(300, 170, 5)
    + slot(420, 260, 6) + slot(500, 270, 7) + slot(560, 290, 8)
    + slot(240, 30, "P", "roof") + slot(500, 150, "P", "roof") + slot(420, 40, "P", "roof")
    + slot(238, 290, "B", "big")
    + mini_nest(610, 300) + arrow(14, 102, 0) + arrow(460, 14, 90) + label(530, 24, "SPAWN B: Otoyol", 11)
    + label(80, 128, "Çiftlik Kamyonu", 11) + label(165, 52, "Metro tüneli", 11) + label(238, 252, "Park (Brakiyo)", 11)
    + label(416, 186, "Trafik ışığı", 11) + label(570, 270, "MÜZE YUVASI", 12)
    + label(320, 350, "LEVEL 2 · METROPOL", 16, "#ffe9a8"),
    vb="0 0 640 360", shadow=None, w=640, h=360,
)

MAPS["level3_ada"] = svg(
    '<rect width="640" height="360" fill="#2f86c0" stroke="none"/>'
    + ''.join(f'<path d="M{x} {y} q10 -6 20 0" fill="none" stroke="#9fd6f2" stroke-width="3" opacity=".7"/>' for x, y in
              [(40, 40), (90, 300), (560, 40), (600, 330), (30, 200), (520, 250), (200, 330)])
    + '<path d="M180 60 C260 10 470 20 540 80 C610 140 590 260 500 300 C400 340 260 330 200 280 C130 220 120 110 180 60 Z" fill="#e8d39a" stroke-width="5"/>'
    + '<path d="M210 90 C280 50 450 60 510 110 C560 160 540 240 480 270 C400 300 280 290 230 250 C180 200 170 130 210 90 Z" fill="#5aa35a" stroke-width="4"/>'
    + '<path d="M340 170 L380 70 L400 70 L440 170 Z" fill="#7a5a44" stroke-width="5"/>'
      '<path d="M380 70 L400 70 L408 96 Q392 88 372 96 Z" fill="#ff6a2a" stroke-width="3"/>'
      '<circle cx="380" cy="50" r="10" fill="#888" stroke-width="3" opacity=".8"/><circle cx="396" cy="36" r="13" fill="#999" stroke-width="3" opacity=".8"/>'
    + '<path d="M-10 200 Q80 200 150 215" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/>'
      '<path d="M300 370 Q300 340 310 315" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/>'
      '<path d="M650 60 Q600 80 560 110" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/>'
    + '<path d="M100 120 Q150 120 175 150" fill="none" stroke="#f3e2ad" stroke-width="16" stroke-dasharray="14 8" opacity=".85"/>'
    + road("M150 215 C220 220 240 170 300 190 S360 240 420 220 S480 180 470 150", 26)
    + road("M310 315 C320 270 380 260 420 220", 26)
    + road("M560 110 C520 130 500 140 470 150", 26)
    + '<rect x="120" y="200" width="36" height="22" rx="3" fill="#a8743a" stroke-width="3"/><path d="M138 200 L138 180 L152 192 Z" fill="#fff" stroke-width="3"/>'
    + slot(80, 170, "M", "water") + slot(240, 330, "M", "water") + slot(600, 160, "M", "water") + slot(110, 250, "M", "water")
    + slot(220, 190, 1) + slot(270, 230, 2) + slot(340, 210, 3) + slot(380, 250, 4) + slot(440, 190, 5)
    + slot(535, 160, 6) + slot(300, 150, 7) + slot(360, 300, 8) + slot(260, 120, "P", "roof") + slot(470, 250, "B", "big")
    + mini_nest(470, 140)
    + label(56, 228, "Sal rotası", 11) + label(326, 352, "Feribot", 11) + label(600, 92, "Ördek filosu", 11)
    + label(120, 110, "Gelgit kum yolu (60. sn)", 11) + label(390, 28, "Volkan (90. sn)", 11) + label(478, 112, "TAPINAK YUVA", 11)
    + label(320, 18, "LEVEL 3 · VOLKAN ADASI", 16, "#ffe9a8"),
    vb="0 0 640 360", shadow=None, w=640, h=360,
)


def main():
    OUT_CHAR.mkdir(parents=True, exist_ok=True)
    OUT_MAP.mkdir(parents=True, exist_ok=True)
    for group, items in (("dino", DINOS), ("enemy", ENEMIES), ("prop", PROPS)):
        for k, v in items.items():
            (OUT_CHAR / f"{group}_{k}.svg").write_text(v, encoding="utf-8")
    for k, v in MAPS.items():
        (OUT_MAP / f"{k}.svg").write_text(v, encoding="utf-8")
    print(f"{len(DINOS)} dino, {len(ENEMIES)} düşman, {len(PROPS)} prop, {len(MAPS)} harita yazıldı.")


if __name__ == "__main__":
    main()


# --------------------------------------------------------------------------- OYUN ARKA PLANI (etiketsiz)
P1_PTS = [(-10, 70), (40, 72), (80, 80), (120, 130), (160, 150), (200, 150), (260, 120), (300, 80), (340, 70), (380, 90),
          (410, 140), (440, 210), (480, 240), (520, 240), (560, 200), (610, 180)]
P2_PTS = [(-10, 300), (60, 290), (120, 250), (170, 190), (200, 150)]
L1_SLOTS = [(150, 110), (160, 200), (250, 110), (250, 195), (360, 140), (470, 290), (560, 230), (440, 200), (455, 152)]


def _near_poly(x, y, pts, d):
    for (ax, ay), (bx, by) in zip(pts, pts[1:]):
        vx, vy = bx - ax, by - ay
        t = max(0, min(1, ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy)))
        if (x - ax - t * vx) ** 2 + (y - ay - t * vy) ** 2 < d * d:
            return True
    return False


def level1_bg():
    rnd = random.Random(11)
    river = "M300 -10 C280 80 340 140 300 200 S260 300 290 370"
    out = ['<defs><radialGradient id="sun" cx="0.75" cy="0.1" r="0.9"><stop offset="0" stop-color="#fff6c8" stop-opacity=".35"/>'
           '<stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>'
           '<linearGradient id="gnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f7d3a"/><stop offset="1" stop-color="#3b6630"/></linearGradient></defs>',
           '<rect width="640" height="360" fill="url(#gnd)" stroke="none"/>']
    # çim lekeleri ve çiçekler
    for _ in range(140):
        x, y = rnd.randint(0, 640), rnd.randint(0, 360)
        out.append(f'<path d="M{x} {y} l2 -6 l2 6 l2 -5 l2 5" fill="none" stroke="#6b9a4a" stroke-width="1.5"/>')
    for _ in range(26):
        x, y = rnd.randint(0, 640), rnd.randint(0, 360)
        if _near_poly(x, y, P1_PTS, 26) or _near_poly(x, y, P2_PTS, 26):
            continue
        c = rnd.choice(["#ffd34a", "#f5f1e6", "#f08aa0"])
        out.append(f'<circle cx="{x}" cy="{y}" r="2.4" fill="{c}" stroke="none"/>')
    # nehir
    out.append(f'<path d="{river}" fill="none" stroke="#2a1a12" stroke-width="44"/><path d="{river}" fill="none" stroke="#7a6a3a" stroke-width="40"/>'
               f'<path d="{river}" fill="none" stroke="#3f9ad1" stroke-width="32"/>'
               '<path d="M296 30 Q306 40 300 50 M314 150 Q322 160 314 170 M292 250 Q300 262 290 272 M284 330 Q294 340 286 350" fill="none" stroke="#bfe3f5" stroke-width="3"/>')
    # yollar
    for w, c in ((42, "#2a1a12"), (36, "#b08a52"), (28, "#c9a66b")):
        for d in (_p1, _p2):
            out.append(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}"/>')
    for _ in range(60):  # yol taşları
        pts = rnd.choice([P1_PTS, P2_PTS]); i = rnd.randrange(len(pts) - 1); t = rnd.random()
        x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t + rnd.uniform(-8, 8); y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t + rnd.uniform(-8, 8)
        out.append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="2.5" ry="1.6" fill="#9b7a48" stroke="none"/>')
    # köprü
    out.append('<g transform="rotate(10 318 79)"><rect x="294" y="60" width="48" height="38" rx="4" fill="#8a5a2b" stroke-width="4"/>'
               '<path d="M306 62 L306 96 M318 62 L318 96 M330 62 L330 96" fill="none" stroke-width="3"/>'
               '<path d="M292 58 L344 58 M292 100 L344 100" fill="none" stroke="#6e4620" stroke-width="5"/></g>')
    # taşlar + eğreltiotu
    for _ in range(14):
        x, y = rnd.randint(10, 630), rnd.randint(10, 350)
        if _near_poly(x, y, P1_PTS, 30) or _near_poly(x, y, P2_PTS, 30) or any((x - a) ** 2 + (y - b) ** 2 < 900 for a, b in L1_SLOTS):
            continue
        out.append(f'<ellipse cx="{x}" cy="{y}" rx="9" ry="6" fill="#9aa0a6" stroke-width="3"/><ellipse cx="{x-2}" cy="{y-2}" rx="4" ry="2" fill="#fff" opacity=".35" stroke="none"/>')
    # ağaçlar: yol, nehir ve slotlardan uzak
    trees = []
    for _ in range(400):
        x, y, r = rnd.randint(-10, 650), rnd.randint(-10, 370), rnd.randint(13, 30)
        if _near_poly(x, y, P1_PTS, r + 22) or _near_poly(x, y, P2_PTS, r + 22) or abs(x - 300) < r + 20:
            continue
        if any((x - a) ** 2 + (y - b) ** 2 < (r + 20) ** 2 for a, b in L1_SLOTS + [(605, 180), (40, 190), (380, 300)]):
            continue
        if any((x - a) ** 2 + (y - b) ** 2 < (max(r, q) * 0.9) ** 2 for a, b, q in trees):
            continue
        trees.append((x, y, r))
    for x, y, r in sorted(trees, key=lambda t: t[1]):
        c = rnd.choice(["#2f5a2a", "#3d7a33", "#4f8f3a", "#2a4d26", "#5a9a40"])
        out.append(f'<ellipse cx="{x+4}" cy="{y+r*.7:.0f}" rx="{r}" ry="{r*.45:.0f}" fill="#000" opacity=".22" stroke="none"/>'
                   f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke-width="4"/>'
                   f'<circle cx="{x+r*.25:.0f}" cy="{y+r*.25:.0f}" r="{r*.62:.0f}" fill="#000" opacity=".10" stroke="none"/>'
                   f'<circle cx="{x-r*.3:.0f}" cy="{y-r*.3:.0f}" r="{r*.4:.0f}" fill="#fff" opacity=".16" stroke="none"/>')
    out.append('<rect width="640" height="360" fill="url(#sun)" stroke="none"/>')
    return svg("".join(out), vb="0 0 640 360", shadow=None, w=640, h=360)


if __name__ == "__main__":
    bg = ROOT / "art" / "backgrounds"
    bg.mkdir(parents=True, exist_ok=True)
    (bg / "level1_bg.svg").write_text(level1_bg(), encoding="utf-8")
    print("oyun arka planı yazıldı: art/backgrounds/level1_bg.svg")


# --------------------------------------------------------------------------- LEVEL 2 · METROPOL arka planı
L2_ROAD_A = "M-10 102 H340 V212 H460 V322 H650"
L2_ROAD_B = "M460 -10 V212"
L2_BUILDINGS = [  # x, y, w, h, renk
    (10, 8, 92, 54, "#c7a3c4"), (114, 8, 98, 54, "#9fb1c4"), (224, 8, 92, 54, "#d6a98a"),
    (10, 145, 96, 66, "#b4c49f"), (118, 145, 96, 66, "#c4b7a6"), (226, 145, 66, 66, "#9fb1c4"),
    (372, 8, 62, 122, "#d6a98a"), (490, 8, 142, 92, "#c7a3c4"), (490, 112, 142, 70, "#b4c49f"), (362, 252, 58, 100, "#c4b7a6"),
]
L2_LAMPS = [(30, 82), (150, 122), (250, 82), (322, 150), (358, 228), (420, 192), (440, 250), (480, 120), (480, 40), (500, 302), (570, 342), (300, 122), (70, 122)]


def _roof(x, y, w, h, c, rnd):
    s = [f'<rect x="{x+6}" y="{y+8}" width="{w}" height="{h}" rx="4" fill="#000" opacity=".25" stroke="none"/>',
         f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="4" fill="{c}" stroke-width="4"/>',
         f'<rect x="{x+5}" y="{y+5}" width="{w-10}" height="{h-10}" rx="2" fill="#fff" opacity=".12" stroke="none"/>']
    for _ in range(rnd.randint(2, 4)):  # klima kutuları, su tankları
        bx, by = x + rnd.randint(8, max(9, w - 22)), y + rnd.randint(8, max(9, h - 20))
        if rnd.random() < .5:
            s.append(f'<rect x="{bx}" y="{by}" width="14" height="10" rx="2" fill="#d9dde2" stroke-width="2.5"/><circle cx="{bx+7}" cy="{by+5}" r="3" fill="#8a9098" stroke="none"/>')
        else:
            s.append(f'<circle cx="{bx+7}" cy="{by+7}" r="7" fill="#a8743a" stroke-width="2.5"/><circle cx="{bx+7}" cy="{by+7}" r="3" fill="#6e4620" stroke="none"/>')
    if rnd.random() < .4:
        s.append(f'<rect x="{x+w-24}" y="{y+6}" width="16" height="16" rx="2" fill="#8fd0f0" stroke-width="2.5"/>')
    return "".join(s)


LDN_COLS = ("#b5654a", "#c98a6a", "#d8c8a8", "#a39486", "#a8b4be", "#c9b28a", "#9c5a44")


def _ldn_roof(x, y, w, h, c, rnd):
    """Londra sıra evleri: arduvaz çatı sırtı + baca grupları (bacada turuncu çömlekler)."""
    s = [f'<rect x="{x+6}" y="{y+8}" width="{w}" height="{h}" rx="3" fill="#000" opacity=".25" stroke="none"/>',
         f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="{c}" stroke-width="4"/>']
    if w >= h:  # sırt yatay
        s.append(f'<rect x="{x+4}" y="{y+4}" width="{w-8}" height="{h/2-4:.0f}" fill="#fff" opacity=".13" stroke="none"/>'
                 f'<path d="M{x+4} {y+h/2:.0f} H{x+w-4}" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="2"/>')
        spots = [(x + w * f, y + h / 2) for f in (.2, .5, .8)][: max(1, min(3, w // 34))]
    else:
        s.append(f'<rect x="{x+4}" y="{y+4}" width="{w/2-4:.0f}" height="{h-8}" fill="#fff" opacity=".13" stroke="none"/>'
                 f'<path d="M{x+w/2:.0f} {y+4} V{y+h-4}" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="2"/>')
        spots = [(x + w / 2, y + h * f) for f in (.2, .5, .8)][: max(1, min(3, h // 34))]
    for cx, cy in spots:
        s.append(f'<rect x="{cx-9:.0f}" y="{cy-5:.0f}" width="18" height="10" rx="1.5" fill="#8a4a36" stroke-width="2.5"/>'
                 + "".join(f'<circle cx="{cx-5+k*5:.0f}" cy="{cy:.0f}" r="2.2" fill="#e08a4a" stroke-width="1.5"/>' for k in range(3)))
    if rnd.random() < .3:
        s.append(f'<rect x="{x+w-22}" y="{y+6}" width="14" height="10" rx="2" fill="#8fd0f0" stroke-width="2.5"/>')
    return "".join(s)


def _ukflag(x, y, w=18, h=11):
    """Küçük Union Jack (sol üst köşe x,y) + direk."""
    return (f'<path d="M{x} {y+h+10} V{y}" fill="none" stroke="{OL}" stroke-width="2"/>'
            f'<g><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#1f3f8f" stroke-width="1.8"/>'
            f'<path d="M{x} {y} L{x+w} {y+h} M{x+w} {y} L{x} {y+h}" stroke="#fff" stroke-width="3"/>'
            f'<path d="M{x} {y} L{x+w} {y+h} M{x+w} {y} L{x} {y+h}" stroke="#cf2b2b" stroke-width="1.2"/>'
            f'<path d="M{x+w/2} {y} V{y+h} M{x} {y+h/2} H{x+w}" stroke="#fff" stroke-width="4"/>'
            f'<path d="M{x+w/2} {y} V{y+h} M{x} {y+h/2} H{x+w}" stroke="#cf2b2b" stroke-width="2"/></g>')


def _bigben(x, y):
    """Elizabeth Kulesi (Big Ben): (x,y) = dip ortası; toplam yükseklik ~64."""
    st = "#d9c48e"
    o = [f'<ellipse cx="{x+8}" cy="{y+3}" rx="22" ry="6" fill="#000" opacity=".25" stroke="none"/>',
         f'<rect x="{x-12}" y="{y-24}" width="24" height="24" fill="{st}" stroke-width="3.5"/>']
    o += [f'<path d="M{x-6+k*6} {y-20} V{y-4}" fill="none" stroke="#a8925e" stroke-width="1.6"/>' for k in range(3)]
    o.append(f'<rect x="{x-15}" y="{y-44}" width="30" height="22" rx="1" fill="{st}" stroke-width="3.5"/>'
             f'<circle cx="{x}" cy="{y-33}" r="9" fill="#fffaf0" stroke-width="2.5"/>'
             f'<circle cx="{x}" cy="{y-33}" r="6.5" fill="none" stroke="#c9a640" stroke-width="1.2"/>'
             f'<path d="M{x} {y-33} V{y-39} M{x} {y-33} L{x+4} {y-31}" fill="none" stroke="{OL}" stroke-width="1.8" stroke-linecap="round"/>'
             f'<rect x="{x-13}" y="{y-50}" width="26" height="7" fill="#e8d6a2" stroke-width="2.5"/>'
             f'<path d="M{x-13} {y-50} L{x} {y-63} L{x+13} {y-50} Z" fill="#4a5560" stroke-width="3"/>'
             f'<circle cx="{x}" cy="{y-63}" r="2" fill="#e0b23a" stroke-width="1.2"/>')
    return "".join(o)


def _parliament(x, y, w, h):
    """Westminster Sarayı çatısı: taş blok, gotik pencere şeritleri, kenar kuleleri (pinnacle)."""
    o = [f'<rect x="{x+6}" y="{y+8}" width="{w}" height="{h}" rx="3" fill="#000" opacity=".25" stroke="none"/>',
         f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="#d9c48e" stroke-width="4"/>',
         f'<rect x="{x+8}" y="{y+8}" width="{w-16}" height="{h-16}" rx="2" fill="#5e6a74" stroke-width="2.5"/>',
         f'<path d="M{x+w/2} {y+10} V{y+h-10}" fill="none" stroke="#7d8a95" stroke-width="2"/>']
    for k in range(int((h - 16) // 12)):
        yy = y + 14 + k * 12
        o.append(f'<path d="M{x+12} {yy} h{w/2-16:.0f} M{x+w/2+4:.0f} {yy} h{w/2-16:.0f}" fill="none" stroke="#48525b" stroke-width="1.4"/>')
    for k in range(int(h // 16) + 1):
        for xx in (x, x + w):
            o.append(f'<circle cx="{xx}" cy="{y+4+k*16}" r="3" fill="#e8d6a2" stroke-width="1.8"/>')
    return "".join(o)


def _london_eye(cx, cy, r, base_y):
    o = [f'<ellipse cx="{cx+10}" cy="{base_y+2}" rx="{r*.8:.0f}" ry="7" fill="#000" opacity=".22" stroke="none"/>',
         f'<path d="M{cx-22} {base_y} L{cx} {cy} L{cx+22} {base_y}" fill="none" stroke="{OL}" stroke-width="7" stroke-linejoin="round"/>',
         f'<path d="M{cx-22} {base_y} L{cx} {cy} L{cx+22} {base_y}" fill="none" stroke="#eef2f4" stroke-width="3.5" stroke-linejoin="round"/>',
         f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{OL}" stroke-width="7"/>',
         f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="#eef2f4" stroke-width="3.5"/>',
         f'<circle cx="{cx}" cy="{cy}" r="{r-5}" fill="none" stroke="#c9d4da" stroke-width="1.4"/>']
    import math
    for k in range(16):
        a = k * math.pi / 8
        o.append(f'<path d="M{cx} {cy} L{cx+(r-4)*math.cos(a):.1f} {cy+(r-4)*math.sin(a):.1f}" fill="none" stroke="#c9d4da" stroke-width="1"/>')
    for k in range(16):
        a = k * math.pi / 8 + .2
        o.append(f'<ellipse cx="{cx+(r+3)*math.cos(a):.1f}" cy="{cy+(r+3)*math.sin(a):.1f}" rx="3.6" ry="2.6" fill="#bfe6f5" stroke-width="1.6"/>')
    o.append(f'<circle cx="{cx}" cy="{cy}" r="4" fill="#eef2f4" stroke-width="2.5"/>')
    return "".join(o)


def _bus(x, y, rot=0):
    """Kırmızı çift katlı otobüs (üstten)."""
    return (f'<g transform="rotate({rot} {x} {y})"><rect x="{x-22+3}" y="{y-8+4}" width="44" height="16" rx="3" fill="#000" opacity=".25" stroke="none"/>'
            f'<rect x="{x-22}" y="{y-8}" width="44" height="16" rx="3" fill="#d32a2a" stroke-width="2.8"/>'
            f'<rect x="{x-18}" y="{y-4}" width="32" height="8" rx="2" fill="#b31f1f" stroke="none"/>'
            f'<rect x="{x+15}" y="{y-6}" width="5" height="12" rx="1.5" fill="#8fd0f0" stroke-width="1.5"/>'
            f'<rect x="{x-10}" y="{y-2.5}" width="8" height="5" rx="1" fill="#f0c75e" stroke="none" opacity=".8"/></g>')


def _cab(x, y, rot=0):
    return (f'<g transform="rotate({rot} {x} {y})"><rect x="{x-12}" y="{y-6}" width="24" height="12" rx="4" fill="#1f2226" stroke-width="2.5"/>'
            f'<rect x="{x-5}" y="{y-4}" width="10" height="8" rx="2" fill="#8fd0f0" stroke="none" opacity=".9"/>'
            f'<rect x="{x+6}" y="{y-2}" width="3" height="4" fill="#f0c040" stroke="none"/></g>')


def _booth(x, y):
    """Kırmızı telefon kulübesi (üstten, hafif perspektif)."""
    return (f'<rect x="{x-5+2}" y="{y-5+3}" width="11" height="11" fill="#000" opacity=".25" stroke="none"/>'
            f'<rect x="{x-6}" y="{y-6}" width="12" height="12" rx="2" fill="#d32a2a" stroke-width="2.5"/>'
            f'<rect x="{x-3}" y="{y-3}" width="6" height="6" rx="1" fill="#b31f1f" stroke="none"/>'
            f'<circle cx="{x}" cy="{y}" r="1.5" fill="#f0c75e" stroke="none"/>')


def level2_bg():
    """Level 2 · LONDRA: oynanış (yollar, slotlar, trafik, metro) Metropol ile aynı; görünüm Londra."""
    rnd = random.Random(21)
    o = ['<rect width="640" height="360" fill="#c2bcb0" stroke="none"/>']
    for _ in range(220):  # kaldırım taşları
        x, y = rnd.randint(0, 640), rnd.randint(0, 360)
        o.append(f'<rect x="{x}" y="{y}" width="8" height="5" fill="#aea79a" stroke="none" opacity=".6"/>')
    # Thames (sağ üst) + rıhtım (Embankment)
    o.append('<rect x="490" y="-6" width="160" height="60" fill="#5b8fa8" stroke="none"/>'
             '<path d="M490 54 H650" fill="none" stroke-width="4"/>'
             '<rect x="490" y="54" width="160" height="6" fill="#b8ad98" stroke="none"/>')
    for x, y in [(510, 14), (600, 10), (530, 34), (620, 30), (566, 22)]:
        o.append(f'<path d="M{x} {y} q6 -4 12 0 q6 4 12 0" fill="none" stroke="#a9d3e6" stroke-width="2" opacity=".7"/>')
    o.append('<rect x="490" y="60" width="142" height="40" fill="#d9d0bd" stroke="none"/>')
    for x in (500, 524, 610, 626):
        o.append(f'<circle cx="{x+2}" cy="{84}" r="9" fill="#000" opacity=".2" stroke="none"/><circle cx="{x}" cy="80" r="9" fill="#4f8f3a" stroke-width="3"/>')
    o.append(_london_eye(566, 46, 34, 94))
    # park (St James's Park)
    o.append('<rect x="14" y="228" width="290" height="120" rx="14" fill="#6fae58" stroke-width="4"/>'
             '<path d="M20 300 Q100 260 160 285 T300 270" fill="none" stroke="#e8d9b0" stroke-width="10"/>'
             '<ellipse cx="240" cy="315" rx="34" ry="16" fill="#4aa8d8" stroke-width="3"/><path d="M226 312 q6 -4 12 0" fill="none" stroke="#bfe3f5" stroke-width="2"/>')
    for x, y, cc in [(90, 312, "#e04a6a"), (110, 318, "#f0c040"), (130, 312, "#e04a6a"), (180, 254, "#f0c040"), (196, 258, "#e04a6a")]:
        o.append(f'<circle cx="{x}" cy="{y}" r="5" fill="{cc}" stroke-width="2"/>')
    for x, y, r in [(40, 250, 14), (70, 330, 16), (120, 248, 12), (280, 245, 13), (290, 335, 11), (200, 335, 12), (30, 300, 10)]:
        o.append(f'<circle cx="{x+3}" cy="{y+5}" r="{r}" fill="#000" opacity=".2" stroke="none"/><circle cx="{x}" cy="{y}" r="{r}" fill="#3d7a33" stroke-width="3"/><circle cx="{x-r*.3:.0f}" cy="{y-r*.3:.0f}" r="{r*.35:.0f}" fill="#fff" opacity=".18" stroke="none"/>')
    # sıra evler
    for b in L2_BUILDINGS:
        x, y, w, h, _ = b
        if (x, y) in ((372, 8), (490, 8)):
            continue
        o.append(_ldn_roof(x, y, w, h, rnd.choice(LDN_COLS), rnd))
    # Westminster + Big Ben
    o.append(_parliament(372, 8, 62, 122))
    o.append(_bigben(403, 66))
    o.append(_ukflag(378, 112))
    # Doğa Tarihi Müzesi (yuvanın evi): terakota + mavi-gri bantlar, ikiz kuleler
    o.append('<rect x="506" y="214" width="132" height="76" rx="4" fill="#000" opacity=".25" stroke="none"/>'
             '<rect x="500" y="206" width="132" height="76" rx="4" fill="#e3bf94" stroke-width="4"/>'
             + "".join(f'<path d="M503 {y} H629" fill="none" stroke="#8f9eab" stroke-width="3"/>' for y in (222, 238, 266))
             + "".join(f'<path d="M{512+i*15} 282 v-10 q5 -7 10 0 v10" fill="#6e5a48" stroke-width="2"/>' for i in range(8))
             + '<path d="M544 234 q8 -10 16 0 q8 10 16 0 M552 244 h32 M556 252 v10 M580 252 v10" fill="none" stroke="#a8956a" stroke-width="4"/>'
             '<rect x="590" y="226" width="30" height="20" rx="3" fill="#8fd0f0" stroke-width="2.5"/>')
    for tx, top in ((512, 176), (620, 176), (566, 186)):
        o.append(f'<rect x="{tx-9}" y="{top+10}" width="18" height="{206-top-8}" fill="#e3bf94" stroke-width="3"/>'
                 f'<path d="M{tx-9} {top+18} H{tx+9}" fill="none" stroke="#8f9eab" stroke-width="2.5"/>'
                 f'<path d="M{tx-10} {top+10} L{tx} {top-8} L{tx+10} {top+10} Z" fill="#5e6a74" stroke-width="3"/>')
    # yollar: kaldırım bandı -> kenar -> asfalt -> şerit
    for w, c in ((48, "#d7d0c2"), (36, "#2a1a12"), (32, "#4a4d52")):
        for d in (L2_ROAD_A, L2_ROAD_B):
            o.append(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round"/>')
    for d in (L2_ROAD_A, L2_ROAD_B):
        o.append(f'<path d="{d}" fill="none" stroke="#f5f1e6" stroke-width="2" stroke-dasharray="10 9" stroke-linejoin="round"/>')
    for (x, y, vert) in [(318, 102, True), (340, 128, False), (460, 190, False), (440, 212, True), (482, 212, True), (460, 300, False)]:  # zebra geçitleri
        for k in range(-12, 13, 6):
            o.append(f'<rect x="{x-1.5 if vert else x+k-1.5}" y="{y+k-1.5 if vert else y-1.5}" width="{3 if not vert else 10}" height="{10 if not vert else 3}" fill="#f5f1e6" stroke="none" transform="translate({-5 if vert else 0} {0 if vert else -5})"/>')
    # sokak lambaları
    for x, y in L2_LAMPS:
        o.append(f'<circle cx="{x}" cy="{y}" r="4" fill="#fff6c8" stroke-width="2.5"/>')
    # telefon kulübeleri + posta kutusu
    for x, y in [(228, 84), (130, 124), (350, 240), (452, 132)]:
        o.append(_booth(x, y))
    o.append('<circle cx="292" cy="84" r="5" fill="#d32a2a" stroke-width="2.5"/><path d="M289 84 h6" stroke="#2a1a12" stroke-width="1.5"/>')
    # otobüsler ve taksiler
    o.append(_bus(200, 124) + _bus(394, 230))
    for x, y, r in [(40, 82, 0), (480, 72, 90), (600, 342, 0)]:
        o.append(_cab(x, y, r))
    # çiftlik kamyonu (giriş A)
    o.append('<rect x="-30" y="84" width="58" height="34" rx="4" fill="#b8332a" stroke-width="4"/>'
             '<path d="M-26 88 L24 114 M24 88 L-26 114" fill="none" stroke="#f5f1e6" stroke-width="4"/>'
             '<rect x="28" y="92" width="10" height="18" rx="2" fill="#6e4620" stroke-width="3"/>')
    # otoyol tabelası (giriş B, İngiliz mavi)
    o.append('<rect x="480" y="2" width="40" height="18" rx="3" fill="#1f4aa8" stroke-width="3"/><path d="M488 11 h22 m-6 -5 l6 5 l-6 5" fill="none" stroke="#fff" stroke-width="2.5"/>')
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


def level2_lights():
    import math
    rnd = random.Random(5)
    o = ['<defs><radialGradient id="g"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient>'
         '<radialGradient id="w"><stop offset="0" stop-color="#fff3c0" stop-opacity=".9"/><stop offset="1" stop-color="#ffd070" stop-opacity="0"/></radialGradient>'
         '<radialGradient id="e"><stop offset="0" stop-color="#d8f0ff" stop-opacity=".95"/><stop offset="1" stop-color="#5aa0ff" stop-opacity="0"/></radialGradient></defs>']
    for x, y in L2_LAMPS:
        o.append(f'<circle cx="{x}" cy="{y}" r="30" fill="url(#g)" stroke="none"/>')
    for x, y, w, h, _ in L2_BUILDINGS:
        if (x, y) in ((372, 8), (490, 8)):
            continue
        for _ in range(rnd.randint(2, 4)):
            o.append(f'<circle cx="{x+rnd.randint(10, w-10)}" cy="{y+rnd.randint(10, h-10)}" r="{rnd.randint(8, 14)}" fill="url(#w)" stroke="none"/>')
    o.append('<circle cx="403" cy="33" r="22" fill="url(#w)" stroke="none"/>')  # Big Ben saati
    for k in range(0, 108, 18):
        o.append(f'<circle cx="{376 if k % 36 == 0 else 430}" cy="{18+k}" r="10" fill="url(#w)" stroke="none" opacity=".7"/>')
    for k in range(16):  # London Eye kabinleri
        a = k * math.pi / 8 + .2
        o.append(f'<circle cx="{566+37*math.cos(a):.1f}" cy="{46+37*math.sin(a):.1f}" r="9" fill="url(#e)" stroke="none"/>')
    o.append('<circle cx="566" cy="46" r="14" fill="url(#e)" stroke="none" opacity=".8"/>')
    o.append('<ellipse cx="566" cy="250" rx="80" ry="50" fill="url(#w)" stroke="none" opacity=".7"/>')
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">{"".join(o)}</svg>\n'


if __name__ == "__main__":
    bg = ROOT / "art" / "backgrounds"
    (bg / "level2_bg.svg").write_text(level2_bg(), encoding="utf-8")
    (bg / "level2_lights.svg").write_text(level2_lights(), encoding="utf-8")
    print("Level 2 arka planı + gece ışıkları yazıldı")


# --------------------------------------------------------------------------- LEVEL 3 · VOLKAN ADASI arka planı
# Rotalar oyunla aynı (src/game/levels/act1.js LEVELS[2].routes). Deniz kısmı: başlangıçtan iniş noktasına kadar.
def _cr(pts):
    """Catmull-Rom noktaları -> yumuşak kübik SVG yolu (oyun da aynı yolu kullanır)."""
    P = [pts[0]] + pts + [pts[-1]]
    d = f"M{pts[0][0]} {pts[0][1]}"
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f" C{c1[0]:.0f} {c1[1]:.0f} {c2[0]:.0f} {c2[1]:.0f} {p2[0]} {p2[1]}"
    return d


# Rotalar oyunla aynı (src/game/levels/act1.js LEVELS[2].routes). Deniz kısmı: başlangıçtan iniş noktasına kadar.
L3_W = _cr([(-10, 236), (40, 236), (80, 232), (118, 228), (165, 258), (240, 284), (330, 284), (420, 278), (495, 250), (530, 196),
            (518, 140), (470, 112), (428, 140), (392, 176), (330, 192), (262, 182), (222, 152), (205, 138)])
L3_S = _cr([(150, 372), (190, 360), (240, 354), (282, 352), (302, 350), (302, 326), (302, 302), (318, 288), (330, 284)])
L3_NE = _cr([(650, 286), (610, 276), (592, 232), (594, 190), (590, 140), (564, 108), (540, 120), (518, 140)])
L3_C = _cr([(-10, 118), (40, 122), (92, 128), (140, 142), (160, 190), (165, 258)])
L3_LAND = {"W": (118, 228), "S": (302, 350), "NE": (564, 108)}
L3_ISLAND = ("M120 150 C140 100 230 70 330 60 C420 52 520 62 556 96 C580 130 570 220 560 250 "
             "C540 296 480 314 420 314 C330 318 230 312 170 288 C120 265 100 200 120 150 Z")
L3_SANDBAR = "M-10 96 C40 100 100 106 136 126 C150 150 128 196 100 206 C68 214 38 198 26 172 C16 150 -10 146 -10 146 Z"
L3_SLOTS = [(195, 205), (230, 228), (370, 232), (440, 224), (478, 180), (488, 82), (128, 190), (552, 160),
            (334, 128), (300, 236), (80, 272), (70, 172), (400, 340), (626, 232)]
L3_NEST = (205, 138)


def _sample_path(d, n=12):
    """M/L/C komutlu basit yol -> nokta listesi."""
    import re
    tok = re.findall(r"[MLCZ]|-?\d+(?:\.\d+)?", d)
    pts, i, cur, cmd = [], 0, (0, 0), "M"
    while i < len(tok):
        if tok[i] in "MLCZ":
            cmd = tok[i]; i += 1
            if cmd == "Z":
                continue
        if cmd == "M":
            cur = (float(tok[i]), float(tok[i + 1])); pts.append(cur); i += 2; cmd = "L"
        elif cmd == "L":
            cur = (float(tok[i]), float(tok[i + 1])); pts.append(cur); i += 2
        elif cmd == "C":
            c1, c2, e = [(float(tok[i + k]), float(tok[i + k + 1])) for k in (0, 2, 4)]; i += 6
            for s in range(1, n + 1):
                t = s / n; u = 1 - t
                pts.append((u**3 * cur[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t**3 * e[0],
                            u**3 * cur[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t**3 * e[1]))
            cur = e
    return pts


def _split_at(pts, p):
    i = min(range(len(pts)), key=lambda k: (pts[k][0] - p[0]) ** 2 + (pts[k][1] - p[1]) ** 2)
    return pts[:i + 1], pts[i:]


def _pts_d(pts):
    return "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in pts)


def _palm(x, y, s, rnd):
    lean = rnd.uniform(-10, 10)
    o = [f'<ellipse cx="{x+6}" cy="{y+2}" rx="{14*s:.0f}" ry="{5*s:.0f}" fill="#000" opacity=".2" stroke="none"/>',
         f'<path d="M{x} {y} Q{x+lean*.5:.0f} {y-14*s:.0f} {x+lean:.0f} {y-28*s:.0f}" fill="none" stroke="{OL}" stroke-width="{7*s:.1f}"/>'
         f'<path d="M{x} {y} Q{x+lean*.5:.0f} {y-14*s:.0f} {x+lean:.0f} {y-28*s:.0f}" fill="none" stroke="#a8743a" stroke-width="{4*s:.1f}"/>']
    tx, ty = x + lean, y - 28 * s
    for a in range(0, 360, 72):
        a2 = a + rnd.uniform(-12, 12)
        import math
        ex, ey = tx + math.cos(math.radians(a2)) * 18 * s, ty + math.sin(math.radians(a2)) * 11 * s
        mx, my = tx + math.cos(math.radians(a2 - 25)) * 12 * s, ty + math.sin(math.radians(a2 - 25)) * 9 * s - 4 * s
        o.append(f'<path d="M{tx:.1f} {ty:.1f} Q{mx:.1f} {my:.1f} {ex:.1f} {ey:.1f} Q{(tx+ex)/2:.1f} {(ty+ey)/2+3*s:.1f} {tx:.1f} {ty:.1f} Z" fill="#4f9a3a" stroke-width="2.5"/>')
    o.append(f'<circle cx="{tx:.1f}" cy="{ty+2:.1f}" r="{3*s:.1f}" fill="#7a5a2a" stroke-width="2"/>')
    return "".join(o)


def level3_bg():
    rnd = random.Random(31)
    W, S, NE, C = (_sample_path(d) for d in (L3_W, L3_S, L3_NE, L3_C))
    wW, lW = _split_at(W, L3_LAND["W"]); wS, lS = _split_at(S, L3_LAND["S"]); wNE, lNE = _split_at(NE, L3_LAND["NE"])
    land_paths = [lW, lS, lNE]
    o = ['<defs><radialGradient id="sea" cx=".55" cy=".52" r=".7"><stop offset=".45" stop-color="#3fb0d8"/><stop offset="1" stop-color="#1f6fa8"/></radialGradient>'
         '<radialGradient id="sun3" cx="0.8" cy="0.05" r="0.9"><stop offset="0" stop-color="#fff6c8" stop-opacity=".3"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs>',
         '<rect width="640" height="360" fill="url(#sea)" stroke="none"/>']
    for _ in range(70):  # dalgacıklar
        x, y = rnd.randint(0, 640), rnd.randint(0, 360)
        o.append(f'<path d="M{x} {y} q6 -4 12 0 q6 4 12 0" fill="none" stroke="#bfe9f7" stroke-width="2" opacity=".55"/>')
    # sığlık halesi + kumsal + çim
    o.append(f'<path d="{L3_ISLAND}" fill="#7fd6ea" stroke="none" transform="translate(360 190) scale(1.1) translate(-360 -190)" opacity=".8"/>')
    o.append(f'<path d="{L3_ISLAND}" fill="#f0dc9e" stroke-width="5"/>')
    o.append(f'<path d="{L3_ISLAND}" fill="#62a84f" stroke-width="4" transform="translate(352 186) scale(.86) translate(-352 -186)"/>')
    for _ in range(90):  # çim tutamları
        x, y = rnd.randint(150, 540), rnd.randint(90, 290)
        o.append(f'<path d="M{x} {y} l2 -5 l2 5 l2 -4 l2 4" fill="none" stroke="#85c063" stroke-width="1.5"/>')
    # deniz şeritleri (köpük izi)
    for pts in (wW, wS, wNE):
        o.append(f'<path d="{_pts_d(pts)}" fill="none" stroke="#e6f7fc" stroke-width="3" stroke-dasharray="9 9" opacity=".8"/>')
    # volkan
    o.append('<ellipse cx="334" cy="142" rx="62" ry="14" fill="#000" opacity=".2" stroke="none"/>'
             '<path d="M270 140 C290 120 304 84 314 70 L354 70 C364 84 378 120 398 140 Z" fill="#7a5a44" stroke-width="5"/>'
             '<path d="M300 132 C310 110 318 90 322 76 M346 76 C352 96 360 116 370 134" fill="none" stroke="#5e4433" stroke-width="4"/>'
             '<path d="M314 70 L354 70 L348 80 Q334 74 320 80 Z" fill="#ff6a2a" stroke-width="3"/>'
             '<path d="M328 78 C326 92 332 100 328 112 M342 78 C346 90 340 98 344 108" fill="none" stroke="#ff8a3a" stroke-width="4"/>'
             '<path d="M328 78 C326 92 332 100 328 112 M342 78 C346 90 340 98 344 108" fill="none" stroke="#ffd34a" stroke-width="1.6"/>')
    # patikalar
    for w, c in ((30, OL), (26, "#b08a52"), (20, "#d8b878")):
        for pts in land_paths:
            o.append(f'<path d="{_pts_d(pts)}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"/>')
    # iskele (güney) ve sal rıhtımı (batı)
    o.append('<rect x="291" y="300" width="22" height="64" fill="#a8743a" stroke-width="4"/>'
             + "".join(f'<path d="M291 {y} H313" fill="none" stroke="#6e4620" stroke-width="2.5"/>' for y in range(310, 364, 9))
             + '<circle cx="288" cy="340" r="4" fill="#6e4620" stroke-width="2.5"/><circle cx="316" cy="340" r="4" fill="#6e4620" stroke-width="2.5"/>')
    o.append('<rect x="96" y="216" width="26" height="24" rx="3" fill="#a8743a" stroke-width="3.5"/><path d="M100 222 H118 M100 228 H118 M100 234 H118" fill="none" stroke="#6e4620" stroke-width="2"/>')
    # tapınak yuva platformu
    nx, ny = L3_NEST
    o.append(f'<ellipse cx="{nx+4}" cy="{ny+8}" rx="46" ry="22" fill="#000" opacity=".22" stroke="none"/>'
             f'<ellipse cx="{nx}" cy="{ny}" rx="44" ry="22" fill="#cfc2a4" stroke-width="4"/><ellipse cx="{nx}" cy="{ny-3}" rx="34" ry="15" fill="#e2d7bc" stroke-width="3"/>')
    for dx in (-46, 46):
        o.append(f'<rect x="{nx+dx-6}" y="{ny-40}" width="12" height="40" rx="2" fill="#e2d7bc" stroke-width="3.5"/><rect x="{nx+dx-9}" y="{ny-46}" width="18" height="8" rx="2" fill="#cfc2a4" stroke-width="3"/>')
    # palmiyeler, taşlar
    keep = [(x, y) for x, y in L3_SLOTS] + [L3_NEST, (334, 110), (150, 112)]
    palms = []
    for _ in range(500):
        x, y = rnd.randint(130, 560), rnd.randint(80, 300)
        if any(_near_poly(x, y, p, 26) or _near_poly(x, y - 24, p, 22) for p in land_paths + [C]) or any((x - a) ** 2 + (y - 14 - b) ** 2 < 40 ** 2 for a, b in keep):
            continue
        if 268 < x < 400 and 60 < y < 150:
            continue
        if any((x - a) ** 2 + (y - b) ** 2 < 26 ** 2 for a, b in palms):
            continue
        palms.append((x, y))
        if len(palms) > 26:
            break
    for x, y in sorted(palms, key=lambda p: p[1]):
        if rnd.random() < .7:
            o.append(_palm(x, y, rnd.uniform(.8, 1.1), rnd))
        else:
            o.append(f'<ellipse cx="{x}" cy="{y}" rx="9" ry="6" fill="#9aa0a6" stroke-width="3"/><ellipse cx="{x-2}" cy="{y-2}" rx="4" ry="2" fill="#fff" opacity=".35" stroke="none"/>')
    # kumsalda deniz kabukları + sandık
    for x, y in [(150, 120), (520, 290), (200, 300), (560, 210)]:
        o.append(f'<path d="M{x} {y} q4 -8 8 0 z" fill="#f6b4a0" stroke-width="2"/>')
    o.append('<rect x="408" y="288" width="22" height="14" rx="2" fill="#8a5a2b" stroke-width="3"/><path d="M408 294 H430" fill="none" stroke="#ffd34a" stroke-width="2.5"/>')
    o.append('<rect width="640" height="360" fill="url(#sun3)" stroke="none"/>')
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


def level3_tide():
    """Gelgitte (60. sn) beliren kum yolu katmanı: kum dili + patika."""
    C = _sample_path(L3_C)
    o = [f'<path d="{L3_SANDBAR}" fill="#7fd6ea" stroke="none" opacity=".8" transform="translate(60 150) scale(1.12) translate(-60 -150)"/>',
         f'<path d="{L3_SANDBAR}" fill="#ead39a" stroke="{OL}" stroke-width="4"/>']
    rnd = random.Random(3)
    for _ in range(18):
        x, y = rnd.randint(0, 120), rnd.randint(104, 200)
        o.append(f'<path d="M{x} {y} q4 -3 8 0" fill="none" stroke="#c9b27a" stroke-width="2"/>')
    for w, c in ((30, OL), (26, "#b08a52"), (20, "#d8b878")):
        o.append(f'<path d="{_pts_d(C)}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"/>')
    for x, y in [(30, 150), (110, 182)]:
        o.append(f'<path d="M{x} {y} q4 -8 8 0 z" fill="#f6b4a0" stroke="{OL}" stroke-width="2"/>')
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360" stroke-linejoin="round">{"".join(o)}</svg>\n'


if __name__ == "__main__":
    bg = ROOT / "art" / "backgrounds"
    (bg / "level3_bg.svg").write_text(level3_bg(), encoding="utf-8")
    (bg / "level3_tide.svg").write_text(level3_tide(), encoding="utf-8")
    print("Level 3 arka planı + gelgit katmanı yazıldı")


# --------------------------------------------------------------------------- ortak şehir yardımcıları (L4, L5)
def _asphalt(paths, side=48, edge=36, top=32, dash=True):
    o = []
    for w, c in ((side, "#d7d0c2"), (edge, OL), (top, "#4a4d52")):
        for d in paths:
            o.append(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round"/>')
    if dash:
        for d in paths:
            o.append(f'<path d="{d}" fill="none" stroke="#f2e6c8" stroke-width="2" stroke-dasharray="10 9" stroke-linejoin="round"/>')
    return "".join(o)


def _trees(spots, rnd, cols=("#3d7a33", "#4f8f3a", "#2f5a2a", "#5a9a40")):
    o = []
    for x, y, r in sorted(spots, key=lambda t: t[1]):
        o.append(f'<ellipse cx="{x+3}" cy="{y+r*.6:.0f}" rx="{r}" ry="{r*.45:.0f}" fill="#000" opacity=".2" stroke="none"/>'
                 f'<circle cx="{x}" cy="{y}" r="{r}" fill="{rnd.choice(cols)}" stroke-width="3"/>'
                 f'<circle cx="{x-r*.3:.0f}" cy="{y-r*.3:.0f}" r="{r*.38:.0f}" fill="#fff" opacity=".16" stroke="none"/>')
    return "".join(o)


def _flag(x, y, h=34):
    """Türk bayrağı (direk dibi x,y)."""
    fx, fy = x + 2, y - h
    return (f'<path d="M{x} {y} V{y-h-2}" fill="none" stroke="{OL}" stroke-width="3"/>'
            f'<rect x="{fx}" y="{fy}" width="24" height="16" fill="#e30a17" stroke-width="2"/>'
            f'<circle cx="{fx+9}" cy="{fy+8}" r="5" fill="#fff" stroke="none"/><circle cx="{fx+10.4}" cy="{fy+8}" r="4" fill="#e30a17" stroke="none"/>'
            f'<path d="M{fx+15.5} {fy+8} l3.2 -1.1 -2 2.7 0 -3.3 2 2.7 z" fill="#fff" stroke="none"/>')


# --------------------------------------------------------------------------- LEVEL 4 · ANKARA
L4_A = "M-10 262 H110 V200 H240 V250 H360 V170 H450 V262 H560"
L4_B = "M560 -10 V80 H360 V170"
L4_SLOTS = [(70, 232), (175, 232), (300, 218), (330, 140), (410, 140), (480, 120), (500, 226), (400, 300),
            (600, 120), (200, 300), (300, 286), (405, 215)]
L4_LAMPS = [(60, 280), (150, 182), (230, 270), (300, 268), (342, 150), (380, 190), (430, 150), (470, 240), (540, 280), (540, 100), (400, 62), (580, 40)]


def _anitkabir(x, y):
    """Anıtkabir: Aslanlı Yol + Tören Meydanı + sütunlu Şeref Holü (saygılı, sade fon görseli)."""
    o = [f'<rect x="{x-96}" y="{y-44}" width="196" height="104" rx="8" fill="#000" opacity=".18" stroke="none"/>',
         f'<rect x="{x-100}" y="{y-50}" width="196" height="104" rx="8" fill="#e8dcc0" stroke-width="4"/>',  # tören meydanı
         f'<rect x="{x-92}" y="{y-42}" width="180" height="88" rx="4" fill="#d9cba8" stroke="none" opacity=".7"/>']
    for i in range(9):  # meydan taş deseni
        o.append(f'<path d="M{x-92+i*20} {y-42} V{y+46}" fill="none" stroke="#cbbb94" stroke-width="1.5"/>')
    # aslanlı yol (sola uzanır)
    o.append(f'<rect x="{x-196}" y="{y+6}" width="98" height="20" fill="#e8dcc0" stroke-width="3.5"/>')
    for i in range(6):
        for dy in (2, 30):
            o.append(f'<rect x="{x-190+i*15}" y="{y+dy-4}" width="8" height="6" rx="2" fill="#bfae86" stroke-width="2"/>')
    # şeref holü: kaide, sütunlar, düz çatı
    hx, hy = x + 8, y - 46
    o.append(f'<rect x="{hx-70}" y="{hy+30}" width="140" height="14" fill="#cdbd98" stroke-width="3.5"/>'
             f'<rect x="{hx-62}" y="{hy-2}" width="124" height="32" fill="#efe6cf" stroke-width="3.5"/>')
    for i in range(9):
        o.append(f'<rect x="{hx-58+i*14}" y="{hy+2}" width="6" height="28" fill="#fffaf0" stroke-width="1.8"/>')
    o.append(f'<rect x="{hx-66}" y="{hy-12}" width="132" height="12" fill="#e2d4b0" stroke-width="3.5"/>'
             f'<rect x="{hx-56}" y="{hy-20}" width="112" height="8" fill="#d6c79f" stroke-width="3"/>')
    o.append(_flag(x - 86, y - 40, 40))
    return "".join(o)


def _atakule(x, y):
    """Atakule: ince, yukarı doğru incelen gövde + cam bantlı seyir başı; düz terasın üstü çatı yuvası (y-52). (x,y) = gövde dibi."""
    T = y - 52
    o = [f'<ellipse cx="{x+16}" cy="{y+6}" rx="42" ry="10" fill="#000" opacity=".2" stroke="none"/>',
         f'<ellipse cx="{x}" cy="{y}" rx="30" ry="10" fill="#e4ddcc" stroke-width="3.5"/>',
         f'<ellipse cx="{x}" cy="{y-1}" rx="19" ry="5.5" fill="#7aa85e" stroke-width="2.5"/>',
         f'<path d="M{x-10} {y} C{x-7} {y-14} {x-6} {T+44} {x-6} {T+30} L{x+6} {T+30} C{x+6} {T+44} {x+7} {y-14} {x+10} {y} Z" fill="#f6f3ec" stroke-width="3.5"/>',
         f'<path d="M{x-3} {y-5} V{T+30}" fill="none" stroke="#ffffff" stroke-width="3" opacity=".9"/>',
         f'<path d="M{x+3} {y-6} V{T+30}" fill="none" stroke="#8fc3e0" stroke-width="2.4"/>',
         # anten + küçük başlık terasın arkasında
         f'<path d="M{x} {T-8} V{T-30}" fill="none" stroke="{OL}" stroke-width="3"/>',
         f'<path d="M{x-4} {T-18} H{x+4} M{x-3} {T-24} H{x+3}" fill="none" stroke="{OL}" stroke-width="2.4"/>',
         f'<circle cx="{x}" cy="{T-31}" r="3" fill="#e04a3a" stroke-width="1.8"/>',
         f'<path d="M{x-8} {T-1} V{T-9} Q{x} {T-13} {x+8} {T-9} V{T-1} Z" fill="#f6f3ec" stroke-width="2.8"/>',
         # silindir baş: düz yanlar, yuvarlak alt
         f'<path d="M{x-31} {T+3} V{T+15} Q{x-31} {T+31} {x} {T+32} Q{x+31} {T+31} {x+31} {T+15} V{T+3} Z" fill="#d3dbe0" stroke-width="3.5"/>',
         f'<path d="M{x-31} {T+5} Q{x} {T+15} {x+31} {T+5} V{T+15} Q{x} {T+25} {x-31} {T+15} Z" fill="#4f9fd0" stroke-width="3"/>']
    for k in range(-26, 27, 9):
        cy = T + 10 + 5 * (1 - (k / 31) ** 2)
        o.append(f'<path d="M{x+k} {cy-3.5:.1f} V{cy+3:.1f}" fill="none" stroke="#dff1fb" stroke-width="2.2"/>')
    o.append(f'<ellipse cx="{x}" cy="{T+3}" rx="31" ry="9" fill="#f1f5f7" stroke-width="3.5"/>')
    return "".join(o)


def level4_bg():
    rnd = random.Random(41)
    o = ['<rect width="640" height="360" fill="#c9c0ae" stroke="none"/>']
    for _ in range(200):
        x, y = rnd.randint(0, 640), rnd.randint(0, 360)
        o.append(f'<rect x="{x}" y="{y}" width="8" height="5" fill="#b5ac98" stroke="none" opacity=".6"/>')
    # Anıtkabir parkı (Barış Parkı ağaçları) + Anıtkabir
    o.append('<rect x="6" y="58" width="244" height="124" rx="12" fill="#7aa85e" stroke-width="4"/>')
    o.append(_trees([(20, 74, 9), (238, 72, 10), (20, 168, 10), (238, 170, 9), (60, 172, 8), (120, 174, 8), (190, 174, 8)], rnd))
    o.append(_anitkabir(148, 118))
    # Güvenpark (döngünün içi) ve Kuğulu Park (yuva)
    o.append('<rect x="372" y="182" width="66" height="68" rx="10" fill="#7aa85e" stroke-width="4"/>')
    o.append(_trees([(384, 194, 8), (428, 240, 8), (430, 194, 7)], rnd))
    o.append('<rect x="510" y="150" width="128" height="96" rx="14" fill="#7aa85e" stroke-width="4"/>'
             '<ellipse cx="584" cy="196" rx="40" ry="22" fill="#4aa8d8" stroke-width="3.5"/><path d="M566 192 q6 -4 12 0 M590 204 q6 -4 12 0" fill="none" stroke="#bfe3f5" stroke-width="2"/>')
    for sx, sy in ((574, 194), (600, 188)):  # kuğular
        o.append(f'<path d="M{sx-8} {sy+4} Q{sx} {sy+10} {sx+8} {sy+3} Q{sx+2} {sy+2} {sx+1} {sy-8} Q{sx+1} {sy-12} {sx+5} {sy-11}" fill="#fff" stroke-width="2.2"/>'
                 f'<path d="M{sx+5} {sy-11} l3 1" fill="none" stroke="#f08a3a" stroke-width="2.2"/>')
    o.append(_trees([(522, 162, 9), (628, 164, 8), (524, 236, 8), (626, 234, 9)], rnd))
    # bina blokları (apartmanlar, bakanlıklar)
    for b in [(10, 190, 86, 58, "#d8c8b0"), (124, 210, 104, 30, "#c4b7a6"), (252, 190, 96, 48, "#d6b8a0"), (374, 92, 72, 66, "#e0d2b8"),
              (462, 92, 86, 64, "#c7b5c4"), (580, 60, 56, 76, "#b4c49f"), (374, 4, 92, 64, "#d0c4b0"), (10, 276, 96, 80, "#c4b7a6"),
              (152, 276, 76, 70, "#e0d2b8"), (372, 276, 66, 76, "#d6b8a0"), (462, 276, 40, 76, "#b4c49f")]:
        o.append(_roof(*b, rnd))
    o.append(_asphalt([L4_A, L4_B]))
    for (x, y, vert) in [(110, 222, False), (240, 222, False), (338, 170, True), (382, 170, True), (450, 200, False), (360, 120, False), (540, 80, True)]:
        for k in range(-12, 13, 6):
            o.append(f'<rect x="{x-5+k if not vert else x-5}" y="{y-1.5 if not vert else y+k-1.5}" width="{3 if not vert else 10}" height="{10 if not vert else 3}" fill="#f5f1e6" stroke="none" transform="translate(0 {-5 if not vert else 0})"/>')
    for x, y in L4_LAMPS:
        o.append(f'<circle cx="{x}" cy="{y}" r="4" fill="#fff6c8" stroke-width="2.5"/>')
    # Ankara otobüsü + taksiler
    o.append('<rect x="60" y="250" width="40" height="14" rx="4" fill="#5b8fd1" stroke-width="2.5"/><rect x="66" y="253" width="28" height="5" rx="1" fill="#cfe6f5" stroke="none"/>')
    for x, y, r in [(300, 240, 0), (470, 70, 0), (440, 200, 90)]:
        o.append(f'<g transform="rotate({r} {x} {y})"><rect x="{x-11}" y="{y-6}" width="22" height="12" rx="4" fill="#f0c040" stroke-width="2.5"/><rect x="{x-4}" y="{y-4}" width="9" height="8" rx="2" fill="#8fd0f0" stroke="none"/></g>')
    o.append(_atakule(300, 344))
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


# --------------------------------------------------------------------------- LEVEL 5 · İSTANBUL
L5_A = "M650 236 H420 V110 H210 V220 H130 V285 H190"
L5_B = "M-10 170 H120 V110 H210"
L5_V = "M318 372 V256 C318 244 330 238 374 238 L420 236"
L5_D = "M330 -10 V200 C330 220 310 236 290 240 L250 236 L212 224"
L5_SLOTS = [(165, 150), (170, 250), (80, 205), (255, 268), (450, 78), (470, 190), (560, 200), (580, 276),
            (250, 150), (470, 280), (354, 44), (362, 170), (360, 270)]
L5_STRAIT = ("M290 -10 C284 60 296 120 288 180 C282 240 296 300 288 370 L372 370 C380 300 366 240 374 180 C382 120 368 60 374 -10 Z")
L5_LAMPS = [(250, 96), (380, 96), (430, 136), (500, 96), (600, 136), (180, 96), (100, 156), (196, 180), (150, 236), (226, 250), (290, 96), (330, 96), (370, 96)]


def _mosque(x, y, s=1.0, minarets=4):
    """Klasik Osmanlı camisi silueti (fon görseli): kaide, yarım kubbeler, ana kubbe, minareler."""
    def S(v):
        return v * s
    o = [f'<ellipse cx="{x+S(6)}" cy="{y+S(4)}" rx="{S(64)}" ry="{S(10)}" fill="#000" opacity=".2" stroke="none"/>',
         f'<rect x="{x-S(48)}" y="{y-S(26)}" width="{S(96)}" height="{S(28)}" fill="#e9e1d0" stroke-width="3.5"/>']
    for i in range(6):
        o.append(f'<path d="M{x-S(42)+i*S(16)} {y-S(4)} V{y-S(14)} Q{x-S(36)+i*S(16)} {y-S(20)} {x-S(30)+i*S(16)} {y-S(14)} V{y-S(4)}" fill="#8a7a62" stroke-width="1.8"/>')
    for dx in (-30, 30):
        o.append(f'<path d="M{x+S(dx)-S(16)} {y-S(26)} Q{x+S(dx)} {y-S(46)} {x+S(dx)+S(16)} {y-S(26)} Z" fill="#a9b4bd" stroke-width="3"/>')
    o.append(f'<rect x="{x-S(26)}" y="{y-S(36)}" width="{S(52)}" height="{S(10)}" fill="#e9e1d0" stroke-width="3"/>'
             f'<path d="M{x-S(28)} {y-S(36)} Q{x} {y-S(78)} {x+S(28)} {y-S(36)} Z" fill="#b9c3cb" stroke-width="3.5"/>'
             f'<path d="M{x} {y-S(64)} V{y-S(76)}" fill="none" stroke="#c9a23a" stroke-width="2.5"/>')
    xs = [-58, 58, -44, 44][:minarets]
    for dx in xs:
        mx, top = x + S(dx), y - S(92 if abs(dx) > 50 else 84)
        o.append(f'<rect x="{mx-S(4)}" y="{top}" width="{S(8)}" height="{y-top}" fill="#f2ece0" stroke-width="2.5"/>'
                 f'<rect x="{mx-S(6)}" y="{top+S(26)}" width="{S(12)}" height="{S(4)}" fill="#e2d8c4" stroke-width="2"/>'
                 f'<path d="M{mx-S(5)} {top} L{mx} {top-S(16)} L{mx+S(5)} {top} Z" fill="#9aa6b0" stroke-width="2.2"/>')
    return "".join(o)


def _galata(x, y):
    """Galata Kulesi: (x,y) = dip; seyir balkonu y-46."""
    return (f'<ellipse cx="{x+8}" cy="{y+3}" rx="26" ry="7" fill="#000" opacity=".22" stroke="none"/>'
            f'<path d="M{x-15} {y} L{x-13} {y-40} L{x+13} {y-40} L{x+15} {y} Z" fill="#d9c6a6" stroke-width="3.5"/>'
            + "".join(f'<path d="M{x-14} {y-8-i*10} H{x+14}" fill="none" stroke="#b8a27e" stroke-width="1.6"/>' for i in range(4))
            + f'<rect x="{x-4}" y="{y-24}" width="8" height="10" rx="4" fill="#5a4a3a" stroke-width="1.8"/>'
            f'<rect x="{x-18}" y="{y-48}" width="36" height="8" rx="2" fill="#efe3cc" stroke-width="3"/>'
            f'<path d="M{x-16} {y-48} L{x} {y-80} L{x+16} {y-48} Z" fill="#6f8796" stroke-width="3.5"/>')


def _kizkulesi(x, y):
    return (f'<ellipse cx="{x}" cy="{y+6}" rx="22" ry="9" fill="#9aa0a6" stroke-width="3"/>'
            f'<rect x="{x-12}" y="{y-14}" width="24" height="18" fill="#f2ece0" stroke-width="3"/>'
            f'<rect x="{x-6}" y="{y-34}" width="12" height="22" fill="#f2ece0" stroke-width="3"/>'
            f'<path d="M{x-8} {y-34} L{x} {y-48} L{x+8} {y-34} Z" fill="#6f8796" stroke-width="2.5"/>')


def level5_bg():
    rnd = random.Random(51)
    o = ['<rect width="640" height="360" fill="#c7bfae" stroke="none"/>']
    for _ in range(160):
        x, y = rnd.randint(0, 640), rnd.randint(0, 360)
        o.append(f'<rect x="{x}" y="{y}" width="8" height="5" fill="#b3aa96" stroke="none" opacity=".6"/>')
    # Anadolu yakası tepesi (Çamlıca) yeşili
    o.append('<path d="M384 150 C430 142 470 150 512 148 L512 304 C470 310 420 308 384 304 Z" fill="#7aa85e" stroke-width="4"/>')
    # boğaz
    o.append(f'<path d="{L5_STRAIT}" fill="#2f86c0" stroke-width="5"/>')
    o.append(f'<path d="{L5_STRAIT}" fill="#3fb0d8" stroke="none" transform="translate(331 180) scale(.8 1) translate(-331 -180)" opacity=".6"/>')
    for _ in range(26):
        x, y = rnd.randint(296, 364), rnd.randint(0, 360)
        o.append(f'<path d="M{x} {y} q4 -3 8 0 q4 3 8 0" fill="none" stroke="#bfe9f7" stroke-width="2" opacity=".7"/>')
    # su yolları (köpük izi)
    o.append('<path d="M318 372 V256 C318 244 330 238 366 238" fill="none" stroke="#e6f7fc" stroke-width="3" stroke-dasharray="9 9" opacity=".8"/>'
             '<path d="M330 -10 V200 C330 220 310 236 296 240" fill="none" stroke="#e6f7fc" stroke-width="3" stroke-dasharray="9 9" opacity=".8"/>')
    # binalar: Avrupa yakası (taş/ahşap), Anadolu yakası (renkli ahşap evler)
    for b in [(10, 190, 96, 22, "#d6b8a0"), (140, 128, 54, 70, "#c4b7a6"), (226, 186, 46, 30, "#e0d2b8"),
              (140, 236, 60, 34, "#d8c8b0"), (220, 260, 60, 92, "#c7a3c4"), (10, 296, 110, 60, "#b4c49f"),
              (540, 128, 98, 84, "#e0c0a0"), (400, 4, 74, 86, "#c7b5c4"), (536, 4, 100, 86, "#d6a98a"), (536, 276, 100, 80, "#b4c49f")]:
        o.append(_roof(*b, rnd))
    o.append(_trees([(398, 166, 9), (500, 166, 8), (440, 172, 7), (398, 290, 9), (500, 292, 8), (436, 296, 7), (500, 212, 7)], rnd))
    # yollar + köprü
    o.append(_asphalt([L5_A, L5_B]))
    o.append('<rect x="214" y="226" width="80" height="18" fill="#a8743a" stroke-width="3.5"/>'  # Karaköy iskelesi
             + "".join(f'<path d="M{x} 228 V242" fill="none" stroke="#6e4620" stroke-width="2"/>' for x in range(224, 292, 10)))
    # 15 Temmuz Şehitler Köprüsü: kuleler + kablolar (yol tablası asfaltta)
    o.append('<path d="M262 104 Q330 150 398 104" fill="none" stroke="#e04a3a" stroke-width="3"/>'
             '<path d="M262 116 Q330 160 398 116" fill="none" stroke="#e04a3a" stroke-width="3"/>')
    for tx in (282, 378):
        o.append(f'<rect x="{tx-5}" y="76" width="10" height="56" rx="2" fill="#d9dde2" stroke-width="3"/><rect x="{tx-7}" y="84" width="14" height="5" fill="#bfc6cc" stroke-width="2"/>')
    for i in range(6):
        x = 292 + i * 15
        o.append(f'<path d="M{x} 96 V{104 + abs(x-330)*0.0}" fill="none" stroke="#e04a3a" stroke-width="1.5"/>')
    # simgeler
    o.append(_mosque(64, 150, 0.82, 4))          # tarihi yarımada camisi
    o.append(_mosque(262, 82, 0.42, 2))           # Ortaköy Camii (köprü dibinde)
    o.append(_galata(250, 200))
    o.append(_kizkulesi(352, 330))
    o.append(_flag(596, 196, 30))
    o.append('<rect x="372" y="228" width="40" height="18" fill="#a8743a" stroke-width="3.5"/>'  # Üsküdar iskelesi
             + "".join(f'<path d="M{x} 230 V244" fill="none" stroke="#6e4620" stroke-width="2"/>' for x in range(380, 412, 8)))
    for x, y in L5_LAMPS:
        o.append(f'<circle cx="{x}" cy="{y}" r="4" fill="#fff6c8" stroke-width="2.5"/>')
    # kırmızı tramvay (İstiklal) + vapur iskele tabelası
    o.append('<rect x="146" y="102" width="40" height="15" rx="4" fill="#c0392b" stroke-width="2.5"/><rect x="151" y="105" width="30" height="5" fill="#f5e6c8" stroke="none"/>')
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


def level5_lights():
    rnd = random.Random(8)
    o = ['<defs><radialGradient id="g"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient>'
         '<radialGradient id="b"><stop offset="0" stop-color="#d9b0ff" stop-opacity=".9"/><stop offset="1" stop-color="#7a5cff" stop-opacity="0"/></radialGradient></defs>']
    for x, y in L5_LAMPS:
        o.append(f'<circle cx="{x}" cy="{y}" r="26" fill="url(#g)" stroke="none"/>')
    for i in range(9):  # köprü ışıkları
        o.append(f'<circle cx="{268 + i*16}" cy="{108 + (abs(330-(268+i*16))*-0.0)}" r="14" fill="url(#b)" stroke="none"/>')
    for x, y in [(64, 110), (262, 62), (250, 160), (352, 300)]:  # cami, Ortaköy, Galata, Kız Kulesi aydınlatması
        o.append(f'<circle cx="{x}" cy="{y}" r="{rnd.randint(36, 46)}" fill="url(#g)" stroke="none" opacity=".75"/>')
    for _ in range(14):
        x, y = rnd.choice([(rnd.randint(400, 630), rnd.randint(10, 90)), (rnd.randint(540, 630), rnd.randint(176, 260)), (rnd.randint(140, 280), rnd.randint(130, 340))])
        o.append(f'<circle cx="{x}" cy="{y}" r="{rnd.randint(8, 13)}" fill="url(#g)" stroke="none" opacity=".8"/>')
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">{"".join(o)}</svg>\n'


if __name__ == "__main__":
    bg = ROOT / "art" / "backgrounds"
    (bg / "level4_bg.svg").write_text(level4_bg(), encoding="utf-8")
    (bg / "level5_bg.svg").write_text(level5_bg(), encoding="utf-8")
    (bg / "level5_lights.svg").write_text(level5_lights(), encoding="utf-8")
    print("Level 4 (Ankara) ve Level 5 (İstanbul) arka planları yazıldı")


# --------------------------------------------------------------------------- LEVEL 6 · BEYLERBEYİ SARAYI
# Deniz altta (Boğaz), rıhtım + iki deniz köşkü, ortada sarayın kesit planı
# (Harem · Havuzlu Salon · Mabeyn), üstte kademeli teras bahçeler (Mermer Köşk, Sarı Köşk), solda Has Ahır.
L6_A = "M-10 70 H200 V110 H60 V145 H240 V205 H150 V258 H295"
L6_B = "M440 -10 V70 H580 V145 H400 V205 H490 V258 H345"
L6_K = "M420 372 V344 H250 C218 344 200 328 200 306 V292 H106 V145"
L6_D = "M160 372 V316 H410 C428 316 440 310 440 300 V292 H534 V145"
L6_PAL = (120, 165, 520, 282)   # saray dış duvarı
L6_LAMPS = [(30, 50), (230, 52), (120, 128), (250, 128), (420, 128), (560, 52), (600, 128), (20, 150), (180, 300), (460, 300), (300, 112)]
L6_CHAND = [(174, 184), (216, 184), (424, 184), (466, 184), (126 + 12, 276), (502, 276)]


def _clip_path(d, x0, y0, x1, y1, inside=True):
    """Yolu saray içi/dışı parçalarına böl (ızgara yollar için örnekleyerek)."""
    import re
    tok = re.findall(r"[MLHVC]|-?\d+(?:\.\d+)?", d)
    abs_d, i, cx, cy, cmd = [], 0, 0.0, 0.0, "M"
    while i < len(tok):
        if tok[i] in "MLHVC":
            cmd = tok[i]; i += 1
        if cmd in "ML":
            cx, cy = float(tok[i]), float(tok[i + 1]); i += 2
            abs_d.append(f"{'M' if cmd == 'M' else 'L'}{cx} {cy}"); cmd = "L"
        elif cmd == "H":
            cx = float(tok[i]); i += 1; abs_d.append(f"L{cx} {cy}")
        elif cmd == "V":
            cy = float(tok[i]); i += 1; abs_d.append(f"L{cx} {cy}")
        elif cmd == "C":
            v = tok[i:i + 6]; i += 6; cx, cy = float(v[4]), float(v[5]); abs_d.append("C" + " ".join(v))
    raw = _sample_path(" ".join(abs_d), 12)
    pts = [raw[0]]
    for (ax, ay), (bx, by) in zip(raw, raw[1:]):
        n = max(1, int(((bx - ax) ** 2 + (by - ay) ** 2) ** 0.5 / 2))
        pts += [(ax + (bx - ax) * k / n, ay + (by - ay) * k / n) for k in range(1, n + 1)]
    segs, cur = [], []
    for x, y in pts:
        ins = x0 < x < x1 and y0 < y < y1
        if ins == inside:
            cur.append((x, y))
        elif cur:
            segs.append(cur); cur = []
    if cur:
        segs.append(cur)
    return ["M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in s) for s in segs if len(s) > 1]


def _tent_kiosk(x, y):
    """Deniz köşkü: sekizgen gövde, çadır biçimli çatı."""
    o = [f'<ellipse cx="{x+4}" cy="{y+16}" rx="34" ry="8" fill="#000" opacity=".2" stroke="none"/>',
         f'<rect x="{x-26}" y="{y-10}" width="52" height="26" rx="3" fill="#f3efe6" stroke-width="3.5"/>']
    for i in range(5):
        o.append(f'<path d="M{x-22+i*11} {y+14} V{y} Q{x-18+i*11} {y-6} {x-14+i*11} {y} V{y+14}" fill="#9fc7d8" stroke-width="1.6"/>')
    o.append(f'<path d="M{x-32} {y-8} L{x} {y-40} L{x+32} {y-8} Z" fill="#c9d3da" stroke-width="3.5"/>')
    for i in range(1, 6):
        o.append(f'<path d="M{x} {y-40} L{x-32+i*64/6:.1f} {y-8}" fill="none" stroke="#9aa6b0" stroke-width="1.6"/>')
    o.append(f'<path d="M{x-32} {y-8} Q{x-24} {y-2} {x-16} {y-8} Q{x-8} {y-2} {x} {y-8} Q{x+8} {y-2} {x+16} {y-8} Q{x+24} {y-2} {x+32} {y-8}" fill="none" stroke="{OL}" stroke-width="2.5"/>'
             f'<circle cx="{x}" cy="{y-42}" r="3" fill="#c9a23a" stroke-width="1.5"/>')
    return "".join(o)


def _horse_head(x, y, c):
    return (f'<path d="M{x} {y} q-2 -10 4 -14 l2 -5 2 5 q8 2 9 10 l-2 4 q-4 0 -6 -3 l-3 6 z" fill="{c}" stroke-width="2"/>'
            f'<circle cx="{x+7}" cy="{y-9}" r="1.2" fill="{OL}" stroke="none"/>')


def level6_bg():
    rnd = random.Random(61)
    x0, y0, x1, y1 = L6_PAL
    o = ['<rect width="640" height="360" fill="#8fbf66" stroke="none"/>']
    # teraslar: üst (koyu), orta, alt bahçe
    o.append('<rect x="0" y="0" width="640" height="96" fill="#7fb05a" stroke="none"/>'
             '<rect x="0" y="96" width="640" height="32" fill="#88b860" stroke="none"/>')
    for _ in range(140):
        x, y = rnd.randint(0, 640), rnd.randint(0, 280)
        o.append(f'<path d="M{x} {y} l2 -5 l2 5" fill="none" stroke="#6a9a48" stroke-width="1.5" opacity=".6"/>')
    # istinat duvarları (taş), merdivenler yol geçişlerinde
    for wy in (96, 128):
        o.append(f'<rect x="-5" y="{wy-4}" width="650" height="9" fill="#cfc5b0" stroke-width="3"/>')
        for xx in range(0, 640, 16):
            o.append(f'<path d="M{xx} {wy-4} V{wy+5}" fill="none" stroke="#a89c84" stroke-width="1.2"/>')
    # Sarı Köşk ve büyük havuz (üst teras)
    o.append('<rect x="282" y="52" width="116" height="26" rx="12" fill="#3fa9d6" stroke-width="4"/>'
             '<rect x="288" y="57" width="104" height="16" rx="8" fill="#6fc6e6" stroke="none"/>'
             '<path d="M300 66 q5 -3 10 0 q5 3 10 0 M350 64 q5 -3 10 0 q5 3 10 0" fill="none" stroke="#e6f7fc" stroke-width="2"/>')
    o.append('<rect x="306" y="10" width="68" height="34" rx="3" fill="#f2cf5b" stroke-width="3.5"/>'
             '<path d="M300 12 L340 -2 L380 12 Z" fill="#c98f3a" stroke-width="3"/>'
             + "".join(f'<rect x="{312+i*14}" y="20" width="8" height="14" rx="4" fill="#fff6d8" stroke-width="1.8"/>' for i in range(5))
             + '<rect x="334" y="30" width="12" height="14" rx="6" fill="#8a5a2b" stroke-width="2"/>')
    # Mermer (Serdab) Köşk: istinat duvarına gömülü, üç kemerli mermer yapı
    o.append('<rect x="352" y="82" width="56" height="28" rx="2" fill="#f7f4ee" stroke-width="3.5"/>'
             + "".join(f'<path d="M{358+i*17} 108 V96 Q{363+i*17} 89 {368+i*17} 96 V108" fill="#b9c3cb" stroke-width="2"/>' for i in range(3))
             + '<path d="M350 82 H410" fill="none" stroke="#a9b4bd" stroke-width="4"/>')
    # bahçe parterleri ve fıskiyeler (alt teras)
    for px, py in [(110, 150), (290, 150), (350, 150), (530, 156)]:
        o.append(f'<ellipse cx="{px}" cy="{py}" rx="18" ry="7" fill="#e88aa8" stroke-width="2.5"/>'
                 f'<ellipse cx="{px}" cy="{py}" rx="10" ry="3.5" fill="#f6d36a" stroke="none"/>')
    # Has Ahır (solda)
    o.append('<g transform="translate(-8 0)"><ellipse cx="58" cy="226" rx="44" ry="8" fill="#000" opacity=".2" stroke="none"/>'
             '<rect x="16" y="176" width="80" height="48" rx="3" fill="#e8d9bc" stroke-width="3.5"/>'
             '<path d="M10 178 L56 160 L102 178 Z" fill="#b9573f" stroke-width="3.5"/>'
             + "".join(f'<rect x="{22+i*18}" y="196" width="14" height="26" rx="6" fill="#6e4620" stroke-width="2"/>' for i in range(4))
             + _horse_head(24, 206, "#8a5a2b") + _horse_head(42, 206, "#fffaf0") + _horse_head(60, 206, "#3a2a20") + _horse_head(78, 206, "#c4884a") + '</g>')
    # ağaçlar: servi, manolya, çınar
    o.append(_trees([(20, 34, 12), (60, 30, 10), (250, 30, 12), (420, 30, 10), (500, 76, 11), (620, 70, 10), (24, 112, 9), (150, 118, 7),
                     (260, 112, 8), (470, 112, 8), (540, 118, 9), (640, 112, 9), (100, 300, 0)][:-1], rnd))
    for cx, cy in [(240, 82), (462, 40), (14, 140), (628, 150), (260, 150), (380, 150)]:
        o.append(f'<path d="M{cx} {cy+14} q-6 -10 0 -28 q6 18 0 28 z" fill="#2f5a2a" stroke-width="2.5"/>')
    # bahçe yolları (çakıl)
    for w, c in ((34, OL), (28, "#e6d6aa")):
        for d in (L6_A, L6_B):
            for seg in _clip_path(d, x0, y0, x1, y1, inside=False):
                o.append(f'<path d="{seg}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"/>')
    for x, y in [(200, 94), (200, 128), (60, 128), (580, 94), (580, 128)]:   # taş merdivenler
        o.append(f'<rect x="{x-15}" y="{y-10}" width="30" height="20" fill="#e2d8c4" stroke-width="2.5"/>'
                 + "".join(f'<path d="M{x-15} {y-7+i*4.5} H{x+15}" fill="none" stroke="#a89c84" stroke-width="1.6"/>' for i in range(4)))
    # rıhtım + deniz
    o.append('<rect x="-5" y="282" width="650" height="22" fill="#ddd5c4" stroke-width="3.5"/>'
             + "".join(f'<path d="M{xx} 284 V302" fill="none" stroke="#c2b8a2" stroke-width="1.2"/>' for xx in range(0, 640, 20)))
    o.append('<rect x="-5" y="302" width="650" height="64" fill="#2f86c0" stroke-width="4"/><rect x="-5" y="312" width="650" height="54" fill="#3fb0d8" stroke="none" opacity=".7"/>')
    for _ in range(26):
        x, y = rnd.randint(0, 630), rnd.randint(310, 356)
        o.append(f'<path d="M{x} {y} q4 -3 8 0 q4 3 8 0" fill="none" stroke="#bfe9f7" stroke-width="2" opacity=".7"/>')
    for d in (L6_K, L6_D):
        o.append(f'<path d="{d}" fill="none" stroke="#e6f7fc" stroke-width="3" stroke-dasharray="9 9" opacity=".8" clip-path="url(#sea)"/>')
    o.insert(0, '<defs><clipPath id="sea"><rect x="0" y="302" width="640" height="70"/></clipPath></defs>')
    for w, c in ((32, OL), (26, "#e6d6aa")):
        for d in ("M200 300 V292 H106 V140", "M440 300 V292 H534 V140"):
            o.append(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round"/>')
    # deniz kapıları (rıhtımdaki iki kapı)
    for gx in (200, 440):
        o.append(f'<rect x="{gx-26}" y="280" width="12" height="26" fill="#f3efe6" stroke-width="3"/><rect x="{gx+14}" y="280" width="12" height="26" fill="#f3efe6" stroke-width="3"/>'
                 f'<path d="M{gx-26} 280 Q{gx} 262 {gx+26} 280" fill="none" stroke="{OL}" stroke-width="4"/><path d="M{gx-24} 280 Q{gx} 265 {gx+24} 280" fill="none" stroke="#f3efe6" stroke-width="3"/>'
                 f'<circle cx="{gx}" cy="270" r="3" fill="#c9a23a" stroke-width="1.5"/>')
    # ---- SARAY: kesit planı
    o.append(f'<rect x="{x0+5}" y="{y0+6}" width="{x1-x0}" height="{y1-y0}" fill="#000" opacity=".22" stroke="none"/>')
    o.append(f'<rect x="{x0}" y="{y0}" width="{x1-x0}" height="{y1-y0}" fill="#f3efe6" stroke-width="7"/>')
    # oda zeminleri: Harem (gül), Havuzlu Salon (mermer), Mabeyn (mavi-gri)
    rooms = [(126, 171, 69, 61, "#ecd2c8"), (201, 171, 66, 61, "#efd9c4"), (126, 238, 69, 38, "#ecd2c8"), (201, 238, 66, 38, "#efd9c4"),
             (373, 171, 66, 61, "#d9dfe6"), (445, 171, 69, 61, "#d2dbe4"), (373, 238, 66, 38, "#d9dfe6"), (445, 238, 69, 38, "#d2dbe4")]
    for rx, ry, rw, rh, c in rooms:
        o.append(f'<rect x="{rx}" y="{ry}" width="{rw}" height="{rh}" fill="{c}" stroke="none"/>')
        # Mısır hasırı dokusu
        for k in range(ry + 6, ry + rh, 8):
            o.append(f'<path d="M{rx+3} {k} H{rx+rw-3}" fill="none" stroke="#fff" stroke-width="1" opacity=".35"/>')
    # Havuzlu Salon: dama mermer
    for i in range(0, 100, 10):
        for j in range(0, 112, 10):
            if (i // 10 + j // 10) % 2 == 0:
                o.append(f'<rect x="{273+i}" y="{168+j}" width="10" height="10" fill="#e4ddd0" stroke="none"/>')
    # duvarlar (kapı boşlukları rota geçişlerinde)
    def wall_v(x, ya, yb, gaps):
        cur = ya
        for g0 in sorted(gaps):
            if g0 - 15 > cur:
                o.append(f'<path d="M{x} {cur} V{g0-15}" fill="none" stroke="{OL}" stroke-width="6"/>')
            cur = g0 + 15
        if yb > cur:
            o.append(f'<path d="M{x} {cur} V{yb}" fill="none" stroke="{OL}" stroke-width="6"/>')

    def wall_h(y, xa, xb, gaps):
        cur = xa
        for g0 in sorted(gaps):
            if g0 - 15 > cur:
                o.append(f'<path d="M{cur} {y} H{g0-15}" fill="none" stroke="{OL}" stroke-width="6"/>')
            cur = g0 + 15
        if xb > cur:
            o.append(f'<path d="M{cur} {y} H{xb}" fill="none" stroke="{OL}" stroke-width="6"/>')
    wall_v(198, y0, y1, [205, 258]); wall_v(270, y0, y1, [258]); wall_v(370, y0, y1, [258]); wall_v(442, y0, y1, [205, 258])
    wall_h(235, x0, 198, [150]); wall_h(235, 198, 270, []); wall_h(235, 370, 442, []); wall_h(235, 442, x1, [490])
    # Hereke halısı koşuları (saray içi rota)
    for w, c in ((26, OL), (22, "#b8322a"), (14, "#d4a83a"), (10, "#9e2a22")):
        for d in (L6_A, L6_B):
            for seg in _clip_path(d, x0 - 2, y0 - 8, x1 + 2, y1 + 4, inside=True):
                o.append(f'<path d="{seg}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="miter"/>')
    # dış duvar (halıların üstünde, kapılarda boşluk)
    for xa, xb in ((x0, 225), (255, 385), (415, x1)):
        o.append(f'<path d="M{xa} {y0} H{xb}" fill="none" stroke="{OL}" stroke-width="7"/>')
    o.append(f'<path d="M{x0} {y1} H{x1}" fill="none" stroke="{OL}" stroke-width="7"/>')
    # Havuzlu Salon: deniz suyuyla beslenen oval havuz + yunuslu fıskiye
    o.append('<ellipse cx="320" cy="216" rx="40" ry="24" fill="#d9d2c2" stroke-width="4"/>'
             '<ellipse cx="320" cy="216" rx="33" ry="18" fill="#3fa9d6" stroke-width="3"/>'
             '<ellipse cx="316" cy="212" rx="22" ry="9" fill="#6fc6e6" stroke="none"/>'
             '<path d="M313 218 q-4 -12 6 -16 q8 -2 9 6 l4 -2 -2 6 q-6 2 -10 -2 q-2 6 -7 8 z" fill="#9aa6b0" stroke-width="2"/>'
             '<path d="M322 202 q-8 -10 -16 -2 M322 202 q8 -10 16 -2" fill="none" stroke="#e6f7fc" stroke-width="2"/>')
    # Mavi Salon: Havuzlu Salon'un üstündeki kat; kesitte mavi-altın galeri ve iki yöne bakan eyvanlar
    o.append('<rect x="276" y="168" width="88" height="22" rx="3" fill="#2f5fa8" stroke-width="3"/>'
             '<rect x="280" y="171" width="80" height="16" rx="2" fill="none" stroke="#d4a83a" stroke-width="1.6"/>'
             + "".join(f'<circle cx="{286+i*11}" cy="179" r="2" fill="#d4a83a" stroke="none"/>' for i in range(8))
             + '<path d="M272 196 V178 Q280 166 288 178 V196 Z M352 196 V178 Q360 166 368 178 V196 Z" fill="#3d6fba" stroke-width="2.5"/>')
    # Harem Binek Salonu merdivenleri: iki uçta bahçelere çıkan basamaklar (kapı önleri)
    for mx in (240, 400):
        o.append(f'<rect x="{mx-16}" y="140" width="32" height="24" fill="#e2d8c4" stroke-width="2.5"/>'
                 + "".join(f'<path d="M{mx-16} {143+k*5} H{mx+16}" fill="none" stroke="#a89c84" stroke-width="1.6"/>' for k in range(4)))
    # avizeler (Bohemya kristali) ve cephe pilastrları
    for cx, cy in L6_CHAND:
        o.append(f'<circle cx="{cx}" cy="{cy}" r="6" fill="#fff6d0" stroke-width="2"/><circle cx="{cx}" cy="{cy}" r="2.4" fill="#c9a23a" stroke="none"/>')
    for xx in list(range(130, 230, 18)) + list(range(410, 520, 18)):
        o.append(f'<rect x="{xx-2}" y="{y1-3}" width="5" height="7" fill="#e2d8c4" stroke-width="1.5"/>')
    # deniz köşkleri (Harem solda, Selamlık sağda)
    o.append(_tent_kiosk(56, 284) + _tent_kiosk(584, 284))
    # 15 Temmuz Şehitler Köprüsü'nün Anadolu ayağı (sarayın hemen yanından geçer)
    o.append('<rect x="606" y="-5" width="30" height="372" fill="#4a4d52" stroke-width="4"/>'
             '<path d="M621 -5 V367" fill="none" stroke="#f2e6c8" stroke-width="2" stroke-dasharray="10 9"/>'
             '<path d="M604 -5 V367 M638 -5 V367" fill="none" stroke="#e04a3a" stroke-width="2.5"/>'
             '<rect x="600" y="230" width="42" height="12" fill="#d9dde2" stroke-width="3"/>')
    o.append(_flag(300, 112, 26))
    for x, y in L6_LAMPS:
        o.append(f'<circle cx="{x}" cy="{y}" r="4" fill="#fff6c8" stroke-width="2.5"/>')
    return svg("".join(o), vb="0 0 640 360", shadow=None, w=640, h=360)


def level6_lights():
    o = ['<defs><radialGradient id="g"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient>'
         '<radialGradient id="c"><stop offset="0" stop-color="#fffbe6" stop-opacity="1"/><stop offset=".5" stop-color="#ffe7a0" stop-opacity=".6"/><stop offset="1" stop-color="#ffcf6a" stop-opacity="0"/></radialGradient>'
         '<radialGradient id="b"><stop offset="0" stop-color="#d9b0ff" stop-opacity=".9"/><stop offset="1" stop-color="#7a5cff" stop-opacity="0"/></radialGradient></defs>']
    for x, y in L6_LAMPS:
        o.append(f'<circle cx="{x}" cy="{y}" r="26" fill="url(#g)" stroke="none"/>')
    for x, y in L6_CHAND:   # avizeler
        o.append(f'<circle cx="{x}" cy="{y}" r="22" fill="url(#c)" stroke="none" opacity=".85"/>')
    for y in range(10, 360, 34):   # köprü ışıkları
        o.append(f'<circle cx="621" cy="{y}" r="14" fill="url(#b)" stroke="none"/>')
    for x, y in [(56, 262), (584, 262), (340, 24), (380, 96)]:
        o.append(f'<circle cx="{x}" cy="{y}" r="34" fill="url(#g)" stroke="none" opacity=".7"/>')
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">{"".join(o)}</svg>\n'


if __name__ == "__main__":
    bg = ROOT / "art" / "backgrounds"
    (bg / "level6_bg.svg").write_text(level6_bg(), encoding="utf-8")
    (bg / "level6_lights.svg").write_text(level6_lights(), encoding="utf-8")
    print("Level 6 (Beylerbeyi Sarayı) arka planı yazıldı")


# --------------------------------------------------------------------------- GENİŞ EKRAN: tüm haritalara yan kenar (x -100..0 ve 640..740)
# Oyun alanı 640x360 aynı kalır; uzun telefonlarda (19.5:9, 20:9, 21:9) görünen yan şeritlere manzara çizilir.
# Yanlardan giren yollar kenara kadar uzatılır (oyun, hayvanları bu uzantıda dokunulmaz ve hızlı yürütür).
MARG = 100


def _margin_xy(rnd, side, pad=8):
    return (rnd.uniform(-MARG + pad, -pad) if side < 0 else rnd.uniform(640 + pad, 640 + MARG - pad)), rnd.uniform(0, 360)


def _free(y, bands, r):
    return all(abs(y - by) > bw + r for by, bw in bands)


def _m_speckles(rnd, n, col, kind="rect"):
    o = []
    for side in (-1, 1):
        for _ in range(n):
            x, y = _margin_xy(rnd, side, 0)
            o.append(f'<rect x="{x:.0f}" y="{y:.0f}" width="8" height="5" fill="{col}" stroke="none" opacity=".6"/>' if kind == "rect"
                     else f'<path d="M{x:.0f} {y:.0f} l2 -6 l2 6 l2 -5 l2 5" fill="none" stroke="{col}" stroke-width="1.5"/>')
    return "".join(o)


def _m_trees(rnd, bands_l, bands_r, n=60, rr=(12, 26), ylim=(-10, 370)):
    trees = []
    for side, bands in ((-1, bands_l), (1, bands_r)):
        for _ in range(n * 4):
            r = rnd.randint(*rr)
            x = rnd.uniform(-MARG - 6, -4) if side < 0 else rnd.uniform(644, 640 + MARG + 6)
            y = rnd.uniform(*ylim)
            if not _free(y, bands, r + 6) or any((x - a) ** 2 + (y - b) ** 2 < (max(r, q) * .9) ** 2 for a, b, q in trees):
                continue
            trees.append((x, y, r))
    o = []
    for x, y, r in sorted(trees, key=lambda t: t[1]):
        c = rnd.choice(["#2f5a2a", "#3d7a33", "#4f8f3a", "#2a4d26", "#5a9a40"])
        o.append(f'<ellipse cx="{x+4:.0f}" cy="{y+r*.7:.0f}" rx="{r}" ry="{r*.45:.0f}" fill="#000" opacity=".22" stroke="none"/>'
                 f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="{c}" stroke-width="4"/>'
                 f'<circle cx="{x-r*.3:.0f}" cy="{y-r*.3:.0f}" r="{r*.4:.0f}" fill="#fff" opacity=".16" stroke="none"/>')
    return "".join(o)


def _m_blocks(rnd, bands_l, bands_r, cols=("#c7a3c4", "#9fb1c4", "#d6a98a", "#b4c49f", "#c4b7a6", "#e0c0a0"), roof=None, sides=(-1, 1)):
    """Kenar şeritlerine şehir blokları: yol bantlarının arasına yerleşir."""
    o = []
    roof = roof or _roof
    for side, bands in ((-1, bands_l), (1, bands_r)):
        if side not in sides:
            continue
        # boş y aralıklarını bul
        cuts = sorted((max(0, by - bw - 8), min(360, by + bw + 8)) for by, bw in bands)
        free, cur = [], -6
        for a, b in cuts:
            if a > cur:
                free.append((cur, a))
            cur = max(cur, b)
        free.append((cur, 366))
        for a, b in free:
            y = a + 6
            while b - y > 34:
                h = min(b - y - 6, rnd.randint(50, 110))
                x = -MARG + 6 if side < 0 else 646
                o.append(roof(x, int(y), MARG - 14, int(h), rnd.choice(cols), rnd))
                y += h + 14
    return "".join(o)


def _ext_roads(segs, layers, dash=None):
    o = []
    for w, c in layers:
        for d in segs:
            o.append(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="butt"/>')
    if dash:
        for d in segs:
            o.append(f'<path d="{d}" fill="none" stroke="{dash}" stroke-width="2" stroke-dasharray="10 9" stroke-linecap="butt"/>')
    return "".join(o)


ASPH = ((48, "#d7d0c2"), (36, OL), (32, "#4a4d52"))


def _l2_right_margin():
    """Londra sağ kenar: Thames üstte haritaya bağlanır ve sağa doğru aşağı akar; aradaki kıyı şeridi ağaçlı."""
    o = ['<path d="M640 -6 H750 V370 H676 V60 H640 Z" fill="#5b8fa8" stroke="none"/>',
         '<path d="M640 54 H664 Q676 54 676 66 V370" fill="none" stroke-width="4"/>',
         '<rect x="640" y="60" width="30" height="310" fill="#d9d0bd" stroke="none"/>']
    for x, y in [(700, 40), (720, 120), (690, 190), (716, 250), (700, 350), (660, 20)]:
        o.append(f'<path d="M{x} {y} q6 -4 12 0 q6 4 12 0" fill="none" stroke="#a9d3e6" stroke-width="2" opacity=".7"/>')
    for y in (90, 140, 190, 240):
        o.append(f'<circle cx="{657}" cy="{y+4}" r="9" fill="#000" opacity=".2" stroke="none"/><circle cx="655" cy="{y}" r="9" fill="#4f8f3a" stroke-width="3"/>')
    return "".join(o)


def _tower_bridge(x, y):
    """Tower Bridge: A rotasının sağ uzantısı nehri bu köprüyle geçer (üstten, iki kule + mavi gergi)."""
    o = []
    for tx in (x - 18, x + 26):
        o.append(f'<rect x="{tx-11+4}" y="{y-24+6}" width="22" height="48" rx="2" fill="#000" opacity=".25" stroke="none"/>'
                 f'<rect x="{tx-11}" y="{y-24}" width="22" height="48" rx="2" fill="#d9c9a6" stroke-width="3.5"/>'
                 + "".join(f'<path d="M{tx-11+a} {y-24+b} l4 -6 l4 6 z" fill="#5e6a74" stroke-width="1.5"/>' for a, b in ((0, 6), (14, 6), (0, 48), (14, 48)))
                 + f'<path d="M{tx-7} {y-18} L{tx} {y-28} L{tx+7} {y-18} Z" fill="#5e6a74" stroke-width="2.5"/>')
    o.append(f'<path d="M{x-7} {y-20} H{x+15} M{x-7} {y+20} H{x+15}" fill="none" stroke="#6fa3cf" stroke-width="4"/>')
    return "".join(o)


_NUM = r"-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?"


def _path_ends(d):
    """SVG yolunun ilk ve son noktası (mutlak ve göreli komutlar)."""
    import re
    toks = re.findall(r"[MmLlHhVvCcSsQqTtAaZz]|" + _NUM, d)
    x = y = sx = sy = 0.0; first = None; cmd = None; i = 0
    n = {"M": 2, "L": 2, "H": 1, "V": 1, "C": 6, "S": 4, "Q": 4, "T": 2, "A": 7, "Z": 0}
    while i < len(toks):
        t = toks[i]
        if t.isalpha():
            cmd = t; i += 1
            if cmd in "Zz": x, y = sx, sy; continue
        k = n[cmd.upper()]; a = [float(v) for v in toks[i:i + k]]; i += k
        rel = cmd.islower(); U = cmd.upper()
        if U == "H": x = a[0] + (x if rel else 0)
        elif U == "V": y = a[0] + (y if rel else 0)
        else:
            nx, ny = a[-2], a[-1]
            x, y = (x + nx, y + ny) if rel else (nx, ny)
        if U == "M":
            sx, sy = x, y; cmd = "l" if rel else "L"
        if first is None: first = (x, y)
    return first, (x, y)


def _extend_edge_roads(s):
    """Geniş ekran kenarındaki ayrı 'uzantı yol' parçalarını kaldırır; bunun yerine asıl yolu (aynı renk, kalınlık ve kesik çizgiyle)
    kenara kadar uzatır. Böylece harita ile kenar arasında kayıklık/ek yeri kalmaz ve yol hayvanların yatay giriş çizgisiyle hizalanır."""
    import re
    X0, X1 = -MARG - 10, 640 + MARG + 10
    ext = []  # (kenar, y, eleman metni)
    for m in re.finditer(r'<path d="(M' + _NUM + r' ' + _NUM + r' H' + _NUM + r')"[^>]*stroke-linecap="butt"[^>]*/>', s):
        (fx, fy), (lx, ly) = _path_ends(m.group(1))
        if abs(fx - X0) < 1 and lx > -40: ext.append(("L", fy, m.group(0)))
        elif abs(lx - X1) < 1 and fx < 680: ext.append(("R", fy, m.group(0)))
    if not ext: return s
    used = set()
    def fix(m):
        el, d = m.group(0), m.group(1)
        if 'fill="none"' not in el or ('stroke-linecap="butt"' in el and re.match(r'M' + _NUM + r' ' + _NUM + r' H' + _NUM + r'$', d)): return el
        w = re.search(r'stroke-width="(' + _NUM + r')"', el)
        if not w or float(w.group(1)) < 2: return el  # çim tutamı gibi ince süsler değil, yalnız yollar
        try: (fx, fy), (lx, ly) = _path_ends(d)
        except Exception: return el
        nd = d
        for side, at_start, x, y in (("L", True, fx, fy), ("R", True, fx, fy), ("L", False, lx, ly), ("R", False, lx, ly)):
            edge = x <= 2 if side == "L" else x >= 638
            hits = [e for sd, ey, e in ext if sd == side and abs(ey - y) <= 6]
            if not edge or not hits: continue
            X = X0 if side == "L" else X1
            if at_start: nd = f"M{X} {y:g} L{x:g} {y:g} " + re.sub(r"^M\s*" + _NUM + r"[ ,]+" + _NUM, "", nd).lstrip()
            else: nd = nd + f" L{X} {y:g}"
            used.update(hits)
        return el.replace(f'd="{d}"', f'd="{nd}"', 1) if nd != d else el
    s = re.sub(r'<path d="([^"]+)"[^>]*/>', fix, s)
    for e in used: s = s.replace(e, "", 1)
    return s


def widen(svg_text, over="", fixes=()):
    s = svg_text.replace('viewBox="0 0 640 360" width="640" height="360"', f'viewBox="{-MARG} 0 {640 + 2 * MARG} 360" width="{640 + 2 * MARG}" height="360"')
    s = s.replace('<rect width="640" height="360"', f'<rect x="{-MARG-10}" width="{640 + 2 * MARG + 20}" height="360"')
    for a, b in fixes:
        s = s.replace(a, b)
    if over:
        i = s.rfind("</g></svg>")
        i = i if i >= 0 else s.rfind("</svg>")
        s = s[:i] + over + s[i:]
    return _extend_edge_roads(s)


def wide_all():
    bg = ROOT / "art" / "backgrounds"
    R = random.Random
    import re
    # L1 orman
    r = R(101)
    l1 = (_m_speckles(r, 30, "#6b9a4a", "grass") + _m_trees(r, [(70, 22), (300, 22)], [], 60)
          + _ext_roads([f"M{-MARG-10} 70 H16", f"M{-MARG-10} 300 H16"], ((42, OL), (36, "#b08a52"), (28, "#c9a66b"))))
    # L2 metropol (kamyon yolu solda, A'nın sonu sağda)
    r = R(102)
    l2 = (_m_speckles(r, 40, "#aea79a") + _m_blocks(r, [(102, 24)], [], cols=LDN_COLS, roof=_ldn_roof, sides=(-1,))
          + _l2_right_margin()
          + _ext_roads([f"M{-MARG-10} 102 H-28", f"M626 322 H{640+MARG+10}"], ASPH, "#f5f1e6")
          + _tower_bridge(698, 322))
    # L3 deniz
    r = R(103)
    l3 = "".join(f'<path d="M{x:.0f} {y:.0f} q6 -4 12 0 q6 4 12 0" fill="none" stroke="#bfe9f7" stroke-width="2" opacity=".55"/>'
                 for x, y in (_margin_xy(r, s) for s in [-1, 1] * 14))
    l3 += "".join(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{r.randint(6, 12)}" ry="5" fill="#9aa0a6" stroke-width="2.5"/>'
                  for x, y in [(-60, 40), (-30, 330), (700, 60), (690, 340)])
    tide_over = (f'<rect x="{-MARG-10}" y="100" width="{MARG+16}" height="38" rx="14" fill="#ead39a" stroke="{OL}" stroke-width="4"/>'
                 + "".join(f'<path d="M{w} 118 H4" fill="none" stroke="{c}" stroke-width="{k}" stroke-linecap="round"/>'
                           for w, (k, c) in [(-MARG - 10, (30, OL)), (-MARG - 10, (26, "#b08a52")), (-MARG - 10, (20, "#d8b878"))]))
    # L4 Ankara
    r = R(104)
    l4 = (_m_speckles(r, 40, "#b5ac98") + _m_blocks(r, [(262, 24)], [])
          + _ext_roads([f"M{-MARG-10} 262 H16"], ASPH, "#f2e6c8"))
    # L5 İstanbul
    r = R(105)
    l5 = (_m_speckles(r, 40, "#b3aa96") + _m_blocks(r, [(170, 24)], [(236, 24)])
          + _ext_roads([f"M{-MARG-10} 170 H16", f"M626 236 H{640+MARG+10}"], ASPH, "#f2e6c8"))
    # L6 Beylerbeyi: teras bantları, istinat duvarları, rıhtım ve deniz kenarlara kadar; köprünün ötesi koru
    r = R(106)
    l6 = (_m_trees(r, [(70, 20), (96, 8), (128, 8), (330, 60)], [(96, 8), (128, 8), (330, 60)], 40, (9, 16), (-10, 270))
          + "".join(f'<path d="M{x} {y} q-6 -10 0 -28 q6 18 0 28 z" fill="#2f5a2a" stroke-width="2.5"/>' for x, y in [(-70, 160), (-30, 250), (690, 170), (720, 250)])
          + _ext_roads([f"M{-MARG-10} 70 H16"], ((34, OL), (28, "#e6d6aa"))))
    l6_fix = [(f'x="0" y="0" width="640" height="96"', f'x="{-MARG-10}" y="0" width="{640+2*MARG+20}" height="96"'),
              (f'x="0" y="96" width="640" height="32"', f'x="{-MARG-10}" y="96" width="{640+2*MARG+20}" height="32"')]
    s6 = re.sub(r'<rect x="-5" (y="[^"]+") width="650"', f'<rect x="{-MARG-10}" \\1 width="{640+2*MARG+20}"', level6_bg())
    s6 = s6.replace('<rect x="0" y="302" width="640" height="70"/>', f'<rect x="{-MARG-10}" y="302" width="{640+2*MARG+20}" height="70"/>')
    out = {
        "level1_bg": widen(level1_bg(), l1), "level2_bg": widen(level2_bg(), l2), "level2_lights": widen(level2_lights()),
        "level3_bg": widen(level3_bg(), l3), "level3_tide": widen(level3_tide(), tide_over),
        "level4_bg": widen(level4_bg(), l4), "level5_bg": widen(level5_bg(), l5), "level5_lights": widen(level5_lights()),
        "level6_bg": widen(s6, l6, l6_fix), "level6_lights": widen(level6_lights()),
    }
    for k, v in out.items():
        (bg / f"{k}.svg").write_text(v, encoding="utf-8")
    print("geniş ekran arka planları yazıldı (840x360 birim)")


if __name__ == "__main__":
    wide_all()
