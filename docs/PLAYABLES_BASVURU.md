# YouTube Playables başvuru notu (Aralık 2026)

Kaynaklar: developers.google.com/youtube/gaming/playables (resmî), sertifikasyon sayfaları (requirements_design, _integration,
_stability, _privacydata, _trustsafety, _monetization). Bazı ayrıntılar üçüncü taraf rehberlerden; başvuru öncesi resmî sayfalarla doğrulanmalı.

## Nasıl girilir
- Geliştirici erişimi **erken erişim / davetle**. Resmî yol: Playables sayfasındaki **ilgi formu (interest form)** doldurulur.
- Yanıt haftalar–aylar sürebilir; her oyun kabul edilmez. Kabulden sonra **Playables Developer Portal** açılır; YouTube Studio'da
  kanal yöneticisi yetkisi gerekir. Oyun portala yüklenir, test aracıyla denenir, sertifikasyona gönderilir (aynı anda bir sürüm).
- Alternatif: portala zaten erişimi olan yayıncı ortaklar (ör. Playgama gibi dağıtıcılar) üzerinden yayın — gelir paylaşımı onlarla yapılır.
- Gelir: reklam tabanlı, pilot aşamada; yüzdeler kamuya açık değil.

## Kurallar ve bizim durumumuz
Sahte SDK ile denendi (Aralık 2026): sıra loadData → firstFrameReady → gameReady; onPause oyunu durdurur; kayıtta dil yok; dışarıya tek istek SDK'nın kendisi.
| Kural | Durum |
|---|---|
| SDK oyun kodundan önce yüklenir | ✓ `dist-playables` başında `<script src="https://www.youtube.com/game_api/v1">` |
| `firstFrameReady()` → sonra `gameReady()` (oynanabilir olunca) | ✓ ilk karede firstFrameReady, kayıt yüklenince gameReady |
| Ses: yalnız `isAudioEnabled` / `onAudioEnabledChange`; YouTube sessizse ses çıkmaz | ✓ |
| Duraklatma: `onPause` / `onResume`; **Page Visibility API kullanılmaz** | ✓ (Aralık 2026'da Playables sürümünde visibilitychange kapatıldı) |
| Kayıt `saveData` / `loadData`, < 3 MiB | ✓ küçük anahtar-değer kaydı |
| Dış istek yok (Google/YouTube API'leri hariç) | ✓ Phaser ve yazı tipi gömülü; geri bildirim düğmesi bu sürümde kapalı |
| Dışarıya tıklanabilir link, paylaşım, çıkış düğmesi yok | ✓ tam ekran düğmesi gizli; link yok |
| İlk paket < 30 MiB (tercihen < 15 MiB), toplam < 250 MiB | ✓ 8,7 MB tek dosya |
| Her en-boy oranında oynanır, otomatik yeniden boyutlanır | ✓ yatay + dik düzen |
| Skor (`sendScore`) | ✓ yıldız + sonsuz dalga toplamı |
| Dil `getLanguage()` ile; buluta kaydedilmez | ✓ Playables'ta dil düğmesi gizli, dil her açılışta YouTube'dan |
| Hata bildirimi `health.logError()` (önerilen) | ✓ yakalanmamış hata ve reddedilen sözlerde |
| Test aracı (test suite) | ⏳ Portal erişimi gelince `dist-playables/index.html` ile denenecek |
| Reklam (`ads`) | ✓ YouTube'un kendi reklamları: bölüm arası `requestInterstitialAd` (3. bölümden sonra, 2 bölüm/3 dk'da bir), ödüllü `requestRewardedAd` (`start-100-amber`, `revive-5-eggs`); dış reklam servisi yok. Bkz. PLATFORMLAR.md |
| İçerik güvenliği (şiddet, gerçek marka/yer adları) | Kontrol edilecek: gerçek yer adları ve tabelalar (Atakule, Galata vb.) — bkz. TELIF_NOTU.md |
| Kahramanlık / Sonsuz "Yakında" | Kapalı düğmeler sorun değil; skor tablosu için Sonsuz açılırsa daha iyi |

## Başvuru için hazırlanacaklar
1. YouTube kanalı (oyunun yayınlanacağı) ve Google hesabı.
2. İlgi formu: oyun adı, tür, kısa açıklama (TR/EN), oynanabilir link (GitHub Pages), ekran görüntüleri / kısa video.
3. Mağaza görselleri: simge, yatay ve dik ekran görüntüleri, 15–30 sn oynanış videosu.
4. Gizlilik: oyun kişisel veri toplamıyor (Playables sürümünde geri bildirim de kapalı) — kısa bir gizlilik notu hazır olsun.
