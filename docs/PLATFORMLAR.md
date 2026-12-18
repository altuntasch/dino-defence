# Platformlar, paketler ve reklam yerleri (Aralık 2026)

Oyun tek kaynak koddan **platform başına ayrı paket** olarak derlenir. Oyun kodu yalnız `PLAT` (bkz. `src/game/js/platform.js`) ile konuşur;
her portalın SDK'sı orada küçük bir "bağdaştırıcı" olarak durur. Yeni bir portal eklemek = bağdaştırıcı + derleme satırı.

`node tools/build-game.cjs` hepsini üretir:

| Paket | Klasör | Kimin için | Reklam | Notlar |
|---|---|---|---|---|
| Web | `dist/` | GitHub Pages, iPhone ana ekran, Android APK (Capacitor) | Kapalı | Çevrimdışı çalışır (servis çalışanı), geri bildirim formu açık |
| YouTube Playables | `dist-playables/` | YouTube | Açık (yalnız YouTube'un kendi reklamları) | SDK ilk sırada, bulut kayıt, dış istek yok |
| CrazyGames | `dist-portals/crazygames/` | crazygames.com | Açık | SDK v3: yükleniyor/oynanıyor sinyalleri, `midgame` ve `rewarded` reklam, zaferde `happytime` |
| Poki | `dist-portals/poki/` | poki.com | Açık | Poki SDK v2: `gameLoadingFinished`, `gameplayStart/Stop`, `commercialBreak`, `rewardedBreak` |
| GameDistribution | `dist-portals/gamedistribution/` | gamedistribution.com (binlerce siteye dağıtım) | Açık | Oyun kimliği hesap açılınca: `GD_ID=... node tools/build-game.cjs` |
| Mobil mağaza | `dist/` + Capacitor | Google Play (sonra App Store) | Hazır ama kapalı | AdMob eklentisi ve reklam birimi kimlikleri gelince açılır (`DD_ADMOB`) |

Portala yüklemek için ilgili klasörün **içindekiler** (index.html + a/) zip yapılıp yüklenir.

**Ortak kurallar (hepsinde uygulandı):**
- Reklam sırasında oyun durur, ses kısılır; reklam bitince devam eder.
- Reklam SDK'sı yüklenemezse (reklam engelleyici, ağ yok) oyun reklamsız sorunsuz sürer.
- Portal paketlerinde: geri bildirim formu kapalı (dış istek yok), servis çalışanı yok, tam ekran düğmesi portalın kendisinde.
- Kayıt: tarayıcı kaydı (localStorage + yedek). Playables'ta YouTube bulut kaydı.

---

## Reklam yerleri (ne zaman, neden)

| Yer | Tür | Kural | Neden |
|---|---|---|---|
| **Bölüm geçişi** ("Tekrar oyna", "Sonraki level", haritadan bölüm seçme) | Geçiş reklamı (interstitial / midgame / commercial break) | En erken **3. bölüm bittikten sonra**; en az **2 bölümde bir** ve **3 dakikada bir**; oyun sırasında **asla** | Portalların asıl gelir kaynağı. Yeni oyuncu ilk 3 bölümde reklam görmez (ilk izlenim bozulmasın) |
| **Dalga başlamadan "📺 +100 🟠"** | Ödüllü | İsteğe bağlı, bölüm başına bir kez, yalnız ilk dalgadan önce | Daha güçlü başlangıç; oyunu kilitlemez |
| **Kaybedince "📺 Devam et +5 🥚"** | Ödüllü | İsteğe bağlı, bölüm başına bir kez | En çok tıklanan ödüllü reklam türü; zor bölümlerdeki duvarı yumuşatır |

Ödül vermeyen ödüllü reklam yok; ödüllü reklam hiçbir şeyi kilitlemez (Playables, CrazyGames ve Poki kuralları).
İleride düşünülebilecekler: günlük görev ödülü ×2, Gardırop'ta "izle-aç" kozmetik.

---

## Platform platform gereksinimler

### YouTube Playables
- Erişim **davetle** (ilgi formu). Ayrıntılı kural tablosu: `PLAYABLES_BASVURU.md`.
- İlk paket < 30 MiB zorunlu (< 15 MiB önerilir) → bizde açılışta ~2,8 MB. Dosya başına < 512 KiB önerilir → en büyük dosya 0,7 MB (HTML), diğerleri < 110 KB.
- Reklam (resmî belgeyle doğrulandı): YouTube'un **kendi** reklamları var: açılış reklamı (otomatik), geçiş reklamı (`ytgame.ads.requestInterstitialAd()`,
  bölüm arası gibi doğal duraklarda) ve ödüllü reklam (`ytgame.ads.requestRewardedAd(id)`, okunabilir ödül kimliğiyle: `revive-5-eggs`, `start-100-amber`).
  "Oyun içi reklam yasak" kuralı **dış reklam servislerini** kapsıyor; bunları kullanmıyoruz. Gelir YouTube'dan, oranı açıklanmıyor.
  Para kazanma incelemesini geçemezse reklamlar kapanır, oyun çalışmaya devam eder.
- Kopya içerik yasağı (Ağustos 2026): bizim oyun özgün.

### CrazyGames
- Herkes yükleyebilir. **Basic Launch**: birkaç hafta test, SDK isteğe bağlı, reklam kapalı. Başarılıysa **Full Launch**: SDK zorunlu, reklam açılır.
- Boyut: toplam ≤ 250 MB, ilk indirme ≤ 50 MB, mobil ana sayfa için ≤ 20 MB → bizde 2,8 MB.
- Reklam yalnız SDK üzerinden. Geçiş reklamı doğal duraklarda.
- SDK çağrıları CrazyGames'in resmî belgesiyle doğrulandı (Aralık 2026): `init`, `game.loadingStart/Stop`, `game.gameplayStart/Stop`, `ad.requestAd('midgame'|'rewarded', {adStarted, adFinished, adError})`.
- Belgedeki ek şartlar uygulandı: sitenin **"sesi kapat"** ayarı (`game.settings.muteAudio` + değişiklik dinleyicisi) oyunun kendi ses düğmesinden önce gelir;
  ilerleme **veri modülünde** de tutulur (`data.setItem('dd-save', …)`, giriş yapan oyuncuda cihazlar arası); `happytime` yalnız büyük anlarda (ilk 3 yıldız, perde finali).
- Yüklerken: gönderim formunda **Progress Save** seçeneği "veri modülü" olarak işaretlenmeli (yoksa modül kapalı kalır, oyun yine tarayıcı kaydıyla çalışır).
- Yapılacak (hesap açılınca): geliştirici hesabı, oyun sayfası (ad, açıklama, görseller: `store/` klasöründe hazır), zip yükleme, CrazyGames önizleme aracında deneme.

### Poki
- **Poki nedir?** Dünyanın en büyük tarayıcı oyun sitelerinden biri (aylık on milyonlarca oyuncu, çoğu çocuk ve genç; mobil ve bilgisayar).
  Oyunlar ücretsiz, gelir reklamdan. Poki oyunları **elle seçer**: önce küçük bir oyuncu testi yapar, iyi giderse yayınlar ve öne çıkarır.
  Gelir: Poki'den gelen oyuncuda 50/50, kendi getirdiğin oyuncuda %100. Genelde **web'de yalnız Poki'de yayın** (özel anlaşma) ister;
  bu durumda CrazyGames ve GameDistribution'dan çekilmek gerekebilir (YouTube ve mobil mağaza genelde ayrı tutulur, sözleşmede sorulmalı).
- İlk indirme < 8 MB hedef → bizde 2,8 MB. 16:9 tuval → yatay düzenimiz tam uyuyor.
- SDK bağdaştırıcısı Poki'nin resmî npm paketinden (`@poki/phaser-3`) doğrulandı.

### GameDistribution
- Hesap aç → oyunu yükle → binlerce ortak siteye dağıtılır. Geliştirici payı düşük (~%33), €100 ödeme eşiği.
- Şart: her yerde **aynı sürüm**. Oyun kimliği (gameId) hesaptan alınıp derlemeye verilir.

### Mobil (Google Play, sonra App Store)
- Paket: Capacitor ile `dist/` (GitHub Actions APK üretiyor).
- Reklam için: AdMob hesabı + `@capacitor-community/admob` eklentisi + reklam birimi kimlikleri (`DD_ADMOB`). Bağdaştırıcı hazır;
  çocuklara yönelik ayarlar (`tagForChildDirectedTreatment`, içerik sınırı "General") açık başlar.
- Google Play "Aileler" politikası: çocuk kitlesi beyan edilirse yalnız sertifikalı reklam ağları, kişisel veri yok. Gizlilik politikası sayfası şart.
- Mağaza: $25 tek sefer (Play), $99/yıl + Mac (App Store).

---

## Senden gerekenler (sırayla)
1. CrazyGames geliştirici hesabı → `dist-portals/crazygames` zip'i yükle (Basic Launch).
2. YouTube Playables ilgi formu (`PLAYABLES_FORM.md` metinleri hazır).
3. (Veri iyi gelirse) Poki başvurusu / GameDistribution hesabı + gameId.
4. (Mobil) Google Play geliştirici hesabı, AdMob hesabı.

## Doğrulanacaklar
- Poki gereksinim sayfası (developers.poki.com) bu ortamdan açılamadı; SDK çağrıları Poki'nin resmî npm paketinden doğrulandı, başvuruda şartlar sayfası okunmalı.
- GameDistribution `showAd('rewarded')` imzası.
- YouTube Playables reklam çağrı adları (reklam açılırsa).
