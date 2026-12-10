# Oyun kaynak kodu

Oyun tek bir HTML dosyası olarak yayınlanır, ama kaynak parçalara bölünmüştür.
`tools/build-game.cjs`, `parts.json` içindeki sırayla parçaları birleştirir. Ardından görselleri, Phaser'ı, yazı tipini ve İngilizce sözlüğü gömer. Çıktılar:
- `dist/index.html`: GitHub Pages ve iPhone ana ekranı.
- `dist-playables/index.html`: YouTube Playables.

| Klasör | İçerik |
|---|---|
| `page/` | Sayfa iskeleti (`head.html`, `body.html`, `end.html`) ve görünüm (`style.css`) |
| `js/` | Oyun kodu; her dosyanın ilk satırı ne içerdiğini söyler |
| `levels/` | 30 bölümün haritaları ve dalgaları (`act1.js` 1–10, `act2.js` 11–20, `act3.js` 21–30) |
| `lang-en.js` | İngilizce metinler (anahtar: Türkçe metnin kendisi) |

Önemli kurallar:
- **Sıra önemli.** Parçalar modül değildir. Hepsi tek bir `<script>` içinde, aynı kod bloğunda (`js/data.js`'de açılır, `js/boot.js`'de kapanır) arka arkaya çalışır.
- **Yeni dosya eklemek:** Dosyayı `parts.json`'a doğru yere yaz.
- **Her değişiklikten sonra:** `node tools/build-game.cjs && node tools/test.cjs` çalıştır. Denge de ölçülecekse: `BAL=1 node tools/test.cjs`.
