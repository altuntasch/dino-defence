# 🦖 Dino Defence

Dinozorlarla oynanan, **mobil öncelikli** bir tower defense oyunu. Kuleler yerine dinozorlar yerleştirilir;
yuvadaki yumurtalara saldıran çiftlik hayvanları (tavuktan bizona) durdurulur.
16 bölüm (Orman · Londra · Volkan Adası · Ankara · İstanbul · Beylerbeyi Sarayı · Güneş Koyu · Karlı Zirve · Krallık Şatosu · Titan/Satürn · Piramitler · Venedik · Balon Vadisi · Fener Limanı · Yağmur Ormanı · Kuzey Buzulu), level başına ~2 dakika. Ücretli oyun (4,99 USD), uygulama içi satın alma yok.

- **Tasarım dokümanı:** [`GAME_DESIGN.md`](GAME_DESIGN.md)
- **Hemen oyna:** https://altuntasch.github.io/dino-defence/ (telefon yatay ya da dik; Türkçe/İngilizce)
- **Oynanabilir oyun (10 level):** [`dist/index.html`](dist/index.html) — tarayıcıda açılır, kurulum gerekmez
- **Animasyon editörü:** [`art/rig-studio.html`](art/rig-studio.html) — Rig Stüdyosu (DinoRig)
- **Konsept sayfası:** [`art/character_sheet.html`](art/character_sheet.html)

## Teknoloji
Phaser 3.90 · kendi 2D iskelet animasyon runtime'ımız **DinoRig** (`src/anim/dinorig.js`, Spine-uyumlu JSON) ·
vektör (SVG) karakter kaynakları · Playwright ile otomatik görsel üretim hattı. Mobil mağaza paketleme: Capacitor (planlı).

## Görselleri ve oyunu yeniden üretmek
```bash
python3 tools/art_source.py          # SVG karakterler, haritalar, arka plan
node tools/render-assets.cjs         # PNG @1x/@2x, sprite atlası, galeri
node tools/export-rig.cjs            # SVG -> DinoRig iskeletleri + geçici animasyonlar
node tools/preview-rig.cjs           # animasyonları oynatıp doğrular (hit olayı testi)
node tools/build-rig-studio.cjs      # Rig Stüdyosu
node tools/render-backgrounds.cjs    # level arka planları (WebP)
node tools/build-game.cjs            # dist/index.html + dist-playables/index.html
```
Derleme dış bağlantı bırakmaz: Phaser ve Baloo 2 yazı tipi (`vendor/`) dosyanın içine gömülür, oyun çevrimdışı çalışır.

## YouTube Playables
`dist-playables/index.html` YouTube Playables paketidir (tek dosya, ~4,6 MB). Farkı yalnızca başta YouTube SDK betiğinin
yüklenmesi; oyun SDK'yı görünce ilk kare/hazır bildirimini yapar, platformun duraklat/devam ve ses ayarına uyar, yıldızları
`saveData` ile kaydeder, toplam yıldızı skor olarak gönderir, dili YouTube'dan alır ve kendi tam ekran düğmelerini gizler.
SDK yoksa (GitHub Pages) her şey eskisi gibi `localStorage` ile çalışır. Yayın için YouTube Playables geliştirici portalına
başvuru/davet gerekir; paket portalın test aracında denenmelidir.

## Dil
Türkçe ana dildir. İngilizce metinler `src/game/lang-en.js` içinde (anahtar = Türkçe metin). Cihaz dili Türkçe değilse oyun
İngilizce açılır; menüdeki 🌐 düğmesi dili değiştirir. Yeni bir Türkçe metin eklenirse İngilizcesi de bu dosyaya eklenmeli.
Gereken: Python 3 + Pillow, Node 18+, `playwright` (Chromium).

## Klasörler
| Klasör | İçerik |
|---|---|
| `data/` | Dino ve düşman istatistikleri (oyun bu JSON'ları okur) |
| `art/characters`, `art/levels`, `art/backgrounds` | Vektör kaynaklar |
| `art/rig/` | Karakter iskeletleri, atlaslar, animasyonlar |
| `art/export/` | Otomatik üretilen PNG'ler, atlas, önizlemeler |
| `src/` | Oyun ve animasyon runtime kaynakları |
| `tools/` | Üretim ve doğrulama araçları |
| `dist/` | Derlenmiş, oynanabilir sürümler |
| `dist-playables/` | YouTube Playables paketi |
| `vendor/` | Gömülen Phaser ve yazı tipi (lisans notlarıyla) |
