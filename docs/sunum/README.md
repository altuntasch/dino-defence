# Tanıtım materyalleri (Aralık 2026)

Dino Defence bir **eğlence projesi** olarak tanıtılır: herkesin oynayabileceği bir oyun, özellikleri ve katmanlarıyla.

| Dosya | Ne |
|---|---|
| `dino-defence-fragman.mp4` | 60 sn oyun fragmanı, 1920×1080, 30 fps, oyunun kendi müziğiyle |
| `dino-defence-oyun-tanitimi.pdf` | Tek sayfa oyun tanıtımı (A4): hikâye, nasıl oynanır, oyunun katmanları, dinozor ekibi, dünya turu, modlar, herkes için |
| `fragman-kapak.jpg` | Fragmanın kapak karesi |

Fragman akışı: başlık ekranı → "Çiftlik hayvanları yumurtalara göz dikti!" → nasıl oynanır → karadan / denizden / havadan →
haritayla oyna → hava olayları → 21 dinozor + Yuva Bekçisi ve 28 hayvan → boss → 30 bölümlük dünya turu → üç mod ve ilerleme → zafer → kapanış.

Yeniden üretmek (`tools/sunum/`): `capture2.cjs` oyundan kare kare klip çeker (oyun döngüsü, zamanlayıcılar ve CSS animasyonları sanal
zamanla 30 fps adımlanır), `compose2.html` sahneleri çizer, `renderall2.cjs` 1800 kareyi çeker, ffmpeg müzikle birleştirir.
Müzik `src/game/js/music.js` ile çevrimdışı üretilir. Tek sayfa: `onepager2.html` → Chromium PDF.
