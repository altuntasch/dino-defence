# Sunum materyalleri (Aralık 2026)

| Dosya | Ne |
|---|---|
| `dino-defence-tanitim.mp4` | 60 sn tanıtım videosu, 1920×1080, 30 fps, müzikli (oyunun kendi kodla üretilen müziği) |
| `dino-defence-one-pager.pdf` | Tek sayfa ürün özeti (A4): fırsat, ürün, teknik mimari, aşamalar, gelir, ölçütler, riskler |
| `video-kapak.jpg` | Videonun kapak karesi (paylaşım önizlemesi için) |

Video akışı: Başlık → Fikir (tür + rol değişimi + yerel/global) → Nasıl oynanır → İçerik (30 bölüm, 3 mod, 21 dino, 28 hayvan + 30 boss) →
Neden şablon (tek kod, 6 platform) → Teknik ve gelir → Yol haritası ve hedefler → Kapanış.

Yeniden üretmek (`tools/sunum/`): `capture.cjs` oyundan kare kare klip çeker (oyun döngüsü durdurulup 30 fps adımlanır, pürüzsüz),
`compose.html` sahneleri zamana göre çizer, `renderall.cjs` 1800 kareyi çeker, ffmpeg müzikle birleştirir. Müzik: `src/game/js/music.js`
çevrimdışı ses bağlamında (OfflineAudioContext) 7. bölüm temasıyla üretildi. One-pager: `onepager.html` → Chromium PDF.
