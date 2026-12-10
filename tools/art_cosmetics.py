"""Dino Defence — Gardırop aksesuarları (şapka ve gözlükler), oyunun çizim tarzında.

Hepsi yandan görünüş, yüzü SAĞA bakan dinoya göre çizilir (dinolar SVG'de sağa bakar).
Tuval 128x128. Bağlantı noktası:
  şapka  -> (64, 100): şapkanın kafaya oturan alt orta noktası
  gözlük -> (64, 64): göz merkezi (göz yarıçapı 8 birim kabul edilir)
Oyun, kafa kemiğindeki "anchors" bilgisiyle bunları göz büyüklüğüne göre ölçekleyip yerleştirir.
Çalıştır: python3 tools/art_cosmetics.py  (art/cosmetics/*.svg yazar; render-cosmetics.cjs PNG'ye çevirir)
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OL = "#2a1a12"
ST = f'stroke="{OL}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"'
HL = 'fill="#fff" opacity=".35" stroke="none"'


def svg(inner):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128"><g {ST}>{inner}</g></svg>\n'


C = {}
# ---- şapkalar (alt orta = 64,100)
C["h_cap"] = svg(  # şapka: siper öne (sağa)
    '<path d="M36 100 Q34 66 64 62 Q92 62 94 96 Z" fill="#3a8ae0"/>'
    '<path d="M86 96 Q104 92 118 98 Q106 104 86 102 Z" fill="#2a6ab8"/>'
    '<path d="M64 62 V98 M46 70 Q52 86 50 99" fill="none" stroke="#2a6ab8" stroke-width="3"/>'
    '<circle cx="64" cy="61" r="4" fill="#2a6ab8"/>'
    f'<ellipse cx="52" cy="72" rx="9" ry="4" {HL}/>')
C["h_tophat"] = svg(
    '<path d="M24 100 Q64 92 104 100 Q64 106 24 100 Z" fill="#2e2a36"/>'
    '<path d="M42 99 L44 34 Q64 28 84 34 L86 99 Z" fill="#3a3644"/>'
    '<path d="M43 84 Q64 80 85 84 L85 94 Q64 90 43 94 Z" fill="#d0342c"/>'
    f'<rect x="50" y="40" width="7" height="38" rx="3" {HL}/>')
C["h_flower"] = svg(  # çiçek: kafaya takılmış iri papatya
    '<path d="M64 100 Q62 88 66 80" fill="none" stroke="#3a8a3a" stroke-width="5"/>'
    + "".join(f'<ellipse cx="{64 + dx}" cy="{68 + dy}" rx="11" ry="8" transform="rotate({r} {64 + dx} {68 + dy})" fill="#ff8ab8"/>'
              for dx, dy, r in [(0, -14, 90), (13, -5, 20), (9, 11, -50), (-9, 11, 50), (-13, -5, -20)])
    + '<circle cx="64" cy="68" r="9" fill="#ffd34a"/><path d="M50 98 Q58 90 64 96 Q70 90 78 98" fill="#5aae4a"/>')
C["h_helmet"] = svg(  # kurtarma kaskı
    '<path d="M30 100 Q28 58 64 54 Q100 58 98 100 Z" fill="#f4f2ec"/>'
    '<path d="M22 100 H106" stroke-width="7"/><path d="M22 100 H106" stroke="#e8e4da" stroke-width="3"/>'
    '<path d="M58 66 H70 V74 H78 V86 H70 V94 H58 V86 H50 V74 H58 Z" fill="#d0342c" stroke-width="3"/>'
    f'<ellipse cx="46" cy="68" rx="8" ry="5" {HL}/>')
C["h_pirate"] = svg(  # korsan şapkası (üç köşe)
    '<path d="M16 96 Q30 60 64 56 Q98 60 112 96 Q90 88 64 90 Q38 88 16 96 Z" fill="#2a2630"/>'
    '<path d="M22 92 Q64 80 106 92" fill="none" stroke="#f2c040" stroke-width="4"/>'
    '<circle cx="64" cy="72" r="8" fill="#fffaf0" stroke-width="3"/><circle cx="61" cy="71" r="1.8" fill="#2a1a12" stroke="none"/><circle cx="67" cy="71" r="1.8" fill="#2a1a12" stroke="none"/>'
    '<path d="M56 84 L72 78 M56 78 L72 84" stroke="#fffaf0" stroke-width="3"/>')
C["h_cowboy"] = svg(
    '<path d="M10 96 Q20 106 64 104 Q108 106 118 94 Q112 90 104 96 Q64 100 24 96 Q16 90 10 96 Z" fill="#a8743a"/>'
    '<path d="M36 98 Q34 60 50 54 Q64 64 78 54 Q94 60 92 98 Z" fill="#c08a4a"/>'
    '<path d="M37 88 Q64 82 91 88 L91 96 Q64 90 37 96 Z" fill="#6e4620"/>'
    f'<ellipse cx="50" cy="70" rx="6" ry="9" {HL}/>')
C["h_grad"] = svg(  # mezuniyet kepi
    '<path d="M40 100 L40 80 Q64 72 88 80 L88 100 Z" fill="#2e2a36"/>'
    '<path d="M14 72 L64 56 L114 72 L64 88 Z" fill="#3a3644"/>'
    '<path d="M64 72 Q90 76 98 86 V100" fill="none" stroke="#f2c040" stroke-width="3.5"/><circle cx="98" cy="102" r="5" fill="#f2c040" stroke-width="2.5"/>'
    '<circle cx="64" cy="72" r="3.5" fill="#f2c040" stroke-width="2"/>')
C["h_crown"] = svg(
    '<path d="M30 100 L26 60 L46 78 L64 52 L82 78 L102 60 L98 100 Z" fill="#ffc83a"/>'
    '<path d="M30 92 H98" stroke="#d89a1a" stroke-width="4"/>'
    '<circle cx="46" cy="90" r="5" fill="#d0342c" stroke-width="2.5"/><circle cx="64" cy="90" r="6" fill="#3a8ae0" stroke-width="2.5"/><circle cx="82" cy="90" r="5" fill="#3aae5a" stroke-width="2.5"/>'
    '<circle cx="26" cy="58" r="4" fill="#fff6c8" stroke-width="2.5"/><circle cx="64" cy="50" r="4" fill="#fff6c8" stroke-width="2.5"/><circle cx="102" cy="58" r="4" fill="#fff6c8" stroke-width="2.5"/>'
    f'<path d="M36 70 L40 88" stroke="#fff" stroke-width="4" opacity=".4"/>')
C["h_santa"] = svg(  # Noel şapkası: ucu geriye (sola) sarkar
    '<path d="M50 56 Q30 50 20 70" fill="none" stroke-width="20"/><path d="M50 56 Q30 50 20 70" fill="none" stroke="#d0342c" stroke-width="11"/>'
    '<path d="M34 96 Q40 50 72 46 Q92 46 96 96 Z" fill="#d0342c"/>'
    '<circle cx="18" cy="74" r="9" fill="#fffaf0"/>'
    '<path d="M26 96 Q64 84 104 96 Q106 106 98 108 Q64 98 30 108 Q22 104 26 96 Z" fill="#fffaf0"/>'
    f'<ellipse cx="60" cy="62" rx="7" ry="10" {HL}/>')
C["h_bow"] = svg(  # fiyonk
    '<path d="M64 88 L30 70 Q22 88 30 106 Z" fill="#ff7ab0"/>'
    '<path d="M64 88 L98 70 Q106 88 98 106 Z" fill="#ff7ab0"/>'
    '<path d="M36 78 Q32 88 36 98 M92 78 Q96 88 92 98" fill="none" stroke="#e0508a" stroke-width="3"/>'
    '<rect x="56" y="80" width="16" height="18" rx="5" fill="#e0508a"/>'
    f'<ellipse cx="38" cy="80" rx="4" ry="6" {HL}/>')
# ---- gözlükler (göz merkezi = 64,64; göz yarıçapı 8)
C["f_sun"] = svg(  # güneş gözlüğü: koyu cam + kulaklık geriye
    '<path d="M50 60 L16 56" fill="none" stroke-width="5"/>'
    '<path d="M46 54 H84 Q86 72 72 76 H58 Q46 74 46 54 Z" fill="#1e1a24"/>'
    '<path d="M54 58 L62 58 M52 64 L58 64" stroke="#8ac8ff" stroke-width="3" opacity=".8"/>')
C["f_reading"] = svg(  # yuvarlak gözlük
    '<path d="M50 62 L16 58" fill="none" stroke-width="4.5"/>'
    '<circle cx="66" cy="64" r="15" fill="#cfefff" fill-opacity=".35" stroke-width="5"/>'
    '<path d="M56 56 Q60 52 66 52" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/>')
C["f_mono"] = svg(  # tek gözlük + altın zincir
    '<circle cx="66" cy="64" r="14" fill="#cfefff" fill-opacity=".35" stroke="#c89a2a" stroke-width="5"/>'
    '<circle cx="66" cy="64" r="14" fill="none" stroke-width="1.5"/>'
    '<path d="M60 77 Q50 96 30 100" fill="none" stroke="#c89a2a" stroke-width="3" stroke-dasharray="2 4"/>'
    '<path d="M57 56 Q61 52 67 52" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/>')
C["h_glasses"] = C["f_sun"]  # diğer dinolardaki "Güneş gözlüğü" seçeneği aynı çizimi kullanır


def main():
    out = ROOT / "art" / "cosmetics"
    out.mkdir(parents=True, exist_ok=True)
    for k, v in C.items():
        (out / f"{k}.svg").write_text(v, encoding="utf-8")
    print(f"{len(C)} aksesuar yazıldı")


if __name__ == "__main__":
    main()
