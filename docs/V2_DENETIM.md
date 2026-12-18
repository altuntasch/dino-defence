# Dino Defence: baştan sona denetim, büyüme ve gelir analizi (Aralık 2026)

Bu belge oyunu dışarıdan, bir ürün yöneticisi gözüyle değerlendirir: oyun ne durumda, yeni oyuncuyu ne zorluyor, teknik altyapı nerede tıkanır,
YouTube Playables ve diğer platformlara uygun mu, para kazanır mı, büyütmeye değer mi, nerede "tamam" deyip park ederiz.
Önceki fotoğraf için bkz. `V1_DEGERLENDIRME.md`. Kaynaklar en sonda.

---

## 0. Kısa özet (1 dakikada)

- **Oyun iyi durumda.** 30 bölüm × 3 mod (Hikâye, Kahramanlık, Sonsuz), 21 dino, 28 hayvan + 30 boss, TR/EN, telefonda dik ve yatay oynanıyor.
  İlk bitiriş ~1–1,5 saat, her şeyi toplamak 6–10 saat. Bu, web ve mobil "casual tower defense" için **fazlasıyla yeterli içerik**.
- **Asıl sorun içerik değil, ilk 5 dakika.** Ekranda aynı anda çok fazla simge ve kavram var. Yeni oyuncu neyin nereden geldiğini, neye dokunabileceğini hemen çözemiyor.
  Bu turda en büyük karışıklık kaynağı (girişlerdeki ⚠️ işaretleri) düzeltildi. Kalan önerileri aşağıda.
- **50–60 bölüme çıkmayı şimdilik önermiyorum.** Önce gerçek oyuncu verisi lazım. Portallarda oyuncuların çoğu ilk 5–10 bölümü geçmez.
  Yeni bölüm yerine "geri gelme sebebi" (günlük görev) ve ilk dakikaların sadeliği daha çok kazandırır.
- **Para:** Bu oyun satılan (ücretli) bir oyun değil. Gerçekçi yol **web portallarında ödüllü reklam**.
  İyi bir senaryoda ayda birkaç yüz dolar, ortalama senaryoda cep harçlığı. Bu pazar "hit" mantığıyla çalışır: portal öne çıkarırsa iş değişir.
- **Platform sırası önerim:** (1) CrazyGames "Basic Launch" ile ücretsiz gerçek oyuncu verisi, (2) aynı anda YouTube Playables ilgi formu,
  (3) veriye göre Poki'ye başvuru ya da CrazyGames + GameDistribution ile geniş yayın. Poki çoğunlukla web'de özel (exclusive) anlaşma istediği için en sona.
- **Nerede tamam?** Bu turdaki düzeltmeler + "platform katmanı" + "ilk paketi küçültme" bittiğinde oyun **yayına hazır v1.1** olur.
  O noktada yayınlayıp **park etmeyi** ve yeni oyuna geçmeyi öneriyorum. 4–6 hafta sonra gelen veriye bakıp devam kararı veririz.

---

## 1. Bu turda yapılanlar

| Değişiklik | Neden |
|---|---|
| Girişlerdeki ⚠️ / 🕊️ / ⛵ işaretleri yerine **"buradan ne geliyor" rozeti**: hayvanın resmi + sayısı (ör. 🐔×4 🐑×1), kara turuncu, su mavi, hava açık mavi çerçeve, yola doğru küçük ok | ⚠️ ne geleceğini söylemiyordu ve haritadaki ✋ dokunma nesneleriyle karışıyordu |
| Rozetler üst çubuğun ve düğmelerin altına girmiyor, yakın girişlerde üst üste binmiyor; aynı yerden çıkan rotalar tek rozette | Kalabalık haritalarda (Venedik, Mercan Resifi) üst üste binme vardı |
| Hayvan çıkmadan 3 sn önce rozet hafifçe nabız atıyor | "Şimdi geliyor" hissi |
| 2. bölümden itibaren bir kerelik açıklama: "Kenardaki kartlar hayvanların nereden geleceğini gösterir…" | Yeni oyuncuya renk/rozet dilini öğretmek |
| Telefon zaten yataykenki gereksiz "telefonu yatay tut" notu gizlendi | Başlık ekranında yanlış yönlendirme |
| (Önceki adımlar) dik ekranda düğmeler haritanın altında, bulanık manzara, can barları hayvanın kafasında, net 💡 kapalı simgesi | Telefon geri bildirimleri |
| Otomatik testlere eklendi: giriş rozetleri (6 bölüm), dik ekran yerleşimi (2 telefon boyu) | Bozulursa haber versin |

---

## 2. Oyun ve arayüz denetimi (yeni oyuncu gözüyle)

### 2.1 Güçlü yanlar
- **Çekirdek döngü sağlam:** 2 dakikalık bölüm, 5 dalga, net hedef (yumurtaları koru). Kısa oturumlu platformlara (Playables, portallar) çok uygun.
- **Çeşitlilik gerçekten iyi:** Neredeyse her bölümde kendine has bir dokunma nesnesi ya da hava olayı var. Rakip TD oyunlarının çoğunda bu yok.
- **Görsel kimlik tutarlı:** Kalın çizgi, sıcak renkler, sevimli hayvanlar. Çocuk + aile kitlesine hitap ediyor.
- **Dengeli zorluk:** Bot testleri her bölümün "akıllı" oyunla kazanılabildiğini gösteriyor; düşünmeden oynayan ise ikinci perdede takılıyor. İstediğimiz "zor ama yenilebilir" bu.
- **Teknik olgunluk:** 38 otomatik test, denge botu, TR/EN, çevrimdışı çalışma, ilerleme kodu, Android paketi. Tek kişilik bir proje için çok iyi.

### 2.2 Yeni oyuncuyu zorlayan noktalar (önem sırasıyla)

| # | Sorun | Etki | Öneri | İş |
|---|---|---|---|---|
| 1 | ~~Girişlerdeki ⚠️ ne geleceğini söylemiyor~~ | Yüksek | ✅ Bu turda rozetle çözüldü | — |
| 2 | **Haritada aynı anda 6–8 farklı simge türü**: ＋ boş yuva, 〰 su yuvası, 🟣 çatı yuvası, ✋/🔥 dokunma nesneleri, giriş rozetleri, akan oklar, "Yumurtaları koru!" | Yüksek | İlk 3 bölümde yalnız ＋ ve rozet görünsün; su/çatı yuvası ve dokunma nesneleri **ilk çıktıkları bölümde tek tek tanıtılsın** (kısa vurgu + bir cümle). Sonraki bölümlerde normal | Orta |
| 3 | **İlk bölümde 3 dino birden tanıtılıyor**, kartlar yazı dolu | Orta | 1. bölümde yalnız Velociraptor; T-Rex 2.'de, Stego 3.'te açılsın. Kart metni 1 satıra insin ("Uzaktan hızlı vurur") | Küçük |
| 4 | **Neye dokunulabileceği belli değil** (✋ trafik ışıkları, köprüler, meşaleler) | Orta | Dokunulabilir her şeyde aynı dil: beyaz halka + parmak simgesi; dokunulamaz süslerde asla halka yok. Bekleme süresi dolunca tek seferlik "parla" animasyonu | Küçük |
| 5 | 21 dino + 4. seviye uzmanlık + Kamp + Gardırop + 29 başarım + 3 mod: **meta katman çok kalabalık** | Orta | Kahramanlık ve Sonsuz yeni oyuncuda zaten gizli (yalnız "▶ Oyna"). Aynısını Kamp (3. bölümden sonra) ve Gardırop (5. bölümden sonra) için yap | Küçük |
| 6 | Başlık ekranında 7 düğme (Oyna, Kamp, Rehber, Görüş, Bilgi, Dil, Büyüt) | Düşük | İlk açılışta yalnız "Oyna" büyük; diğerleri tek "⚙️ Diğer" altında | Küçük |
| 7 | Zorluk duvarı: 25 (Mercan Resifi) ve 28. bölümler akıllı oyunda bile zor (bot: 3 ve 12 yumurta, son ayarlardan önce) | Orta | Gerçek oyuncu verisiyle bakılmalı. Bölüm sonu anketi (kolay/iyi/zor) zaten var; portal verisi gelince ayar | Küçük |
| 8 | Bitiş sonrası "neden geri geleyim?" yok | Yüksek (gelir için) | Günlük görev (bkz. §5) | Orta |

### 2.3 Telefon özelinde
- **Dik ekran:** Bu turda büyük ölçüde düzeldi. Harita doğası gereği küçük; "yan çevir" notu var. Playables dik ekranı da kabul ettiği için yeterli.
- **Yatay ekran:** En iyi deneyim. Kontroller başparmak bölgesinde.
- **Performans:** Bu ortamda ekran kartı olmadığı için gerçek FPS ölçülemedi. Bellek kullanımı düşük (~40–50 MB).
  **Öneri:** Yayından önce ucuz bir Android telefonda (2–3 yıllık, giriş seviyesi) 30. bölüm oynansın. Kalabalık dalgada takılma varsa parçacık efektleri azaltılır.

---

## 3. Teknik altyapı denetimi

| Alan | Durum | Risk | Öneri |
|---|---|---|---|
| **Paket boyutu** | Tek dosya 9,2 MB (7,3 MB'ı görseller, base64 olarak gömülü) | Poki ilk indirme hedefi < 8 MB; Playables "dosya başına < 512 KiB önerilir, ilk paket ideal 5 MB"; CrazyGames mobil ana sayfa için ≤ 20 MB | **İlk paketi bölmek:** çekirdek (oyun + arayüz + 1. perde, ~3 MB) önce, 2. ve 3. perde arka planda/bölüm açılınca yüklensin. Base64 yerine ayrı PNG/WebP dosyalar (~%25–35 küçülme) |
| **Açılış süresi** | Masaüstünde ~3,5 sn, 4 kat yavaş işlemcide ~7 sn | Portallar açılışı ölçer; yavaş açılış = oyuncu kaybı | Yukarıdaki bölme ile 1–2 sn hedef |
| **Platform bağımlılığı** | YouTube SDK çağrıları 3 dosyaya dağılmış (`state.js`, `audio.js`, `boot.js`) | Her yeni portal (CrazyGames, Poki, GameDistribution) kendi SDK'sını ister | **Tek bir "platform katmanı"** (`platform.js`): kayıt, ses, duraklatma, reklam, oyun başladı/bitti sinyalleri. Her portal için ayrı küçük adaptör, tek komutla ayrı paket |
| **Reklam altyapısı** | Yok | Gelir için şart | Platform katmanına `showRewarded()` / `showInterstitial()`; reklamsız sürümde hiçbir şey yapmaz |
| **Analitik** | Yok (yalnız geri bildirim formu ve anket) | Neyin işe yaradığını bilemeyiz | Portalların kendi panelleri yeterli (oynanma, süre, geri dönüş). Kendi sunucumuza veri göndermeyelim: Playables dış isteği zaten yasaklıyor |
| **Kayıt** | localStorage + IndexedDB yedek + ilerleme kodu; Playables'ta bulut kayıt | İyi | Portal sürümünde portalın kayıt sistemine bağlanmalı (CrazyGames data modülü vb.) |
| **Kod** | ~3.700 satır JS, 20 parçaya bölünmüş; ortak ad alanı (`{` blok) | Orta | Büyütülecekse modül sistemine (ES modules + küçük bir paketleyici) geçmek. Şimdilik gerek yok |
| **Testler** | 38 tarayıcı testi (~2,5 dk) + denge botu | İyi | Platform katmanı için sahte SDK testleri eklenecek |
| **Android** | Capacitor ile APK, GitHub Actions'ta derleniyor | İyi | Play Store için imzalı AAB, gizlilik politikası sayfası, çocuk kitlesi beyanı gerekir |
| **Telif** | Müzik ve sesler kodla üretiliyor, görseller bize ait | İyi | Gerçek yer adları ve yapılar (Anıtkabir, Beylerbeyi) için `YER_ADLARI.md` kararı bekliyor |

---

## 4. Platform analizi

### 4.1 YouTube Playables: uygun mu?

**Teknik olarak evet.** SDK entegrasyonu, kayıt, ses, duraklatma, dil, dik/yatay ekran, boyut sınırı (ilk paket < 30 MiB zorunlu, < 15 MiB önerilen) karşılanıyor
(ayrıntılı tablo `PLAYABLES_BASVURU.md`'de). İyileştirilebilecek tek "önerilen" madde dosya boyutu (tek 9 MB dosya; önerilen dosya başına < 512 KiB).

**Dikkat edilecekler:**
- **Erişim davetle.** Resmî yol ilgi formu; yanıt haftalar–aylar sürebilir, her oyun kabul edilmez.
- **Para kazanma belirsiz.** Google'ın sayfaları çelişkili: sertifikasyon sayfası "Playables içinde para kazanma desteklenmiyor" derken SDK'da geçiş ve ödüllü reklam çağrıları,
  portalda da varsayılan açık reklam ayarları anlatılıyor. Gelir paylaşımı yüzdesi kamuya açık değil. **Playables'ı gelir kaynağı değil, görünürlük kanalı olarak düşünelim.**
- **Kopya içerik kuralı (Ağustos 2026):** Playables'ta birbirinin aynısı oyunlar yasak. Bizim oyun özgün; sorun yok. Bu kural başka portallarda yayını engellemiyor gibi görünüyor ama başvuruda sorulmalı.
- **Reklam kuralları (açılırsa):** Ödüllü reklam isteğe bağlı olmalı, oyunu kilitlememeli; geçiş reklamları yalnız doğal geçişlerde (bölüm sonu).
- **İçerik:** Dinozor + çiftlik hayvanı = çocuklara hitap ediyor. "Hayvan yemek" esprileri (CHOMP!, GULP!) sevimli ama şiddet değerlendirmesinde sorulabilir.

### 4.2 YouTube olmazsa: diğer platformlar

| Platform | Nasıl girilir | Gelir | Boyut / teknik | Bizim için |
|---|---|---|---|---|
| **CrazyGames** | Herkes yükleyebilir → "Basic Launch" (birkaç hafta test, reklam yok) → başarılıysa "Full Launch" (SDK zorunlu, reklam açılır) | Reklam geliri paylaşımı; yüzde kamuya açık değil (üçüncü taraflar %50 civarı diyor) | Toplam ≤ 250 MB, ilk indirme ≤ 50 MB, mobil ana sayfa için ≤ 20 MB | **İlk durak.** Ücretsiz gerçek oyuncu verisi verir |
| **Poki** | Başvuru + elle inceleme + oyuncu testi; çok seçici | Poki üzerinden gelen oyuncuda 50/50, kendi getirdiğinde %100; genelde **web'de özel anlaşma** (varsayılan ~5 yıl) | İlk indirme < 8 MB hedef, 16:9, Poki SDK | En büyük trafik ama özel anlaşma diğer portalları kapatabilir. Veri gelince karar |
| **GameDistribution** | Yükle → binlerce siteye dağıtılır | Yayınlanan geliştirici payı düşük (~%33), €100 ödeme eşiği; her yerde aynı sürüm şartı | Kendi SDK'sı | Geniş ama düşük gelirli "kuyruk" trafiği. CrazyGames'ten sonra |
| **itch.io** | Hemen yüklenir | Reklam yok; "ne istersen öde" / bağış | Sınır rahat | Görünürlük, geri bildirim, portfolyo. Bedava; hemen konabilir |
| **Google Play (Android)** | $25 tek seferlik hesap, inceleme | AdMob ödüllü reklam | APK zaten var | Mağazada keşfedilmek çok zor; reklam bütçesi olmadan az indirme. Çocuk kitlesi için "Aileler" politikası ve sertifikalı reklam ağı şart |
| **App Store (iPhone)** | $99/yıl, Mac + Xcode gerekir | Aynı | Capacitor ile mümkün | Maliyet/getiri şu an düşük |
| **Miniclip** | Bildiğim kadarıyla artık dışarıdan HTML5 oyun kabul eden açık bir portal değil, kendi mobil oyunlarına odaklı | — | — | Hedef değil |
| **Lisans satışı (sponsorluk)** | Portallara/sitelere oyunu lisanslamak | Satıcı kaynaklarına göre özel olmayan lisans birkaç yüz dolar, özel lisans birkaç bin dolar | — | Tek seferlik para; iyi oyuncu verisiyle pazarlık gücü artar |

### 4.3 Önerilen yayın sırası
1. **Hafta 0:** v1.1'i bitir (platform katmanı + ilk paketi bölme + §2.2'deki küçük sadeleştirmeler). itch.io'ya koy (bedava, hemen).
2. **Hafta 0:** YouTube Playables ilgi formunu gönder (bekleme süresi uzun, paralel yürüsün).
3. **Hafta 1:** CrazyGames'e yükle → Basic Launch. 2–3 hafta veri: kaç kişi 1. bölümü bitiriyor, ortalama süre, geri dönüş.
4. **Hafta 4–6:** Veriye göre karar:
   - İyi (Full Launch'a seçilirse): ödüllü reklam aç, GameDistribution'a da koy, lisans tekliflerine açık ol.
   - Çok iyi (portallar öne çıkarıyor): Poki'ye başvur, özel anlaşmayı o zaman değerlendir.
   - Zayıf: ilk 5 dakikayı iyileştir, bir kez daha dene; olmuyorsa park et.

---

## 5. Gelir modeli: nasıl para kazanır?

### 5.1 Gerçekçi beklenti
Web'de ödüllü reklamın 1000 gösterim başına geliri (eCPM) bölgeye göre çok değişiyor: bir reklam ağının 2026 ortası verisinde dünya ortalaması ~3,6 $,
ABD/İngiltere gibi ülkelerde ~6–7 $. Portal payından sonra kabaca:

| Senaryo | Günlük aktif oyuncu | Oyuncu başı günlük reklam | Aylık brüt | Portal payı sonrası (~%50) |
|---|---|---|---|---|
| Sessiz | 200 | 1 | ~20 $ | ~10 $ |
| Orta | 2.000 | 2 | ~430 $ | ~215 $ |
| Öne çıkarılırsa | 20.000 | 2 | ~4.300 $ | ~2.150 $ |

*(eCPM 3,6 $ ile; yalnız ödüllü reklam; geçiş reklamı eklenirse artar.)* Web oyunları "hit" mantığıyla çalışır: portalın ana sayfasına çıkmak her şeyi değiştirir, çıkmazsa gelir çok düşük kalır.

**Satılır mı?** Ücretli (premium) olarak: hayır, bu tür ve ölçekte web/mobilde kimse para vermez. Lisans olarak: evet, ama oyuncu verisi olmadan düşük fiyata.
Asıl değer: **yeniden kullanılabilir motor** (DinoRig animasyon, bölüm araçları, denge botu, test düzeni). Bir sonraki oyunu çok daha hızlı yapmamızı sağlar.

### 5.2 Oyunu bozmadan reklam nereye konur? (Hepsi isteğe bağlı)
1. **Kaybedince "+5 yumurta ile devam et"** (ödüllü). En yüksek dönüşüm; zorluk duvarını da yumuşatır.
2. **Bölüm sonu "kehribarı/yıldız ödülünü 2 katına çıkar"** (ödüllü). Kamp ilerlemesini hızlandırır.
3. **Günlük görev ödülü ×2** (ödüllü).
4. **Bölümler arasında geçiş reklamı** (en az 3 bölümde bir, asla oyun sırasında).
5. Gardırop için "izle-aç" kozmetik (ödüllü).

Reklamsız GitHub Pages sürümü kendi oyuncularımız için reklamsız kalabilir (platform katmanı sayesinde aynı kod).

### 5.3 Çocuk kitlesi uyarısı
Oyun çocuklara çekici görünüyor. Bu, mağazalarda ve bazı portallarda **çocuklara uygun reklam ağı** ve **kişisel veri toplamama** şartı demek.
Oyun bugün veri toplamıyor; bu iyi. Reklam eklerken portalın çocuk ayarı açılmalı (gelir biraz düşer).

---

## 6. Büyütmeli miyiz? (50–60 bölüm, daha çok dino?)

**Kısa cevap: şimdilik hayır; önce veri.**

- **İçerik zaten bol.** 30 bölüm × 3 mod = 90 "bölüm-mod", artı Sonsuz. Portal oyuncularının büyük kısmı ilk oturumda 5–10 bölüm oynar.
  10 saatlik deneyim hedefi bugünkü içerikle karşılanıyor.
- **Her yeni bölümün maliyeti yüksek:** çizim + yol + denge botu + test. 20 bölüm, bugünkü kaliteyle ciddi bir iş.
- **Dino ve hayvan sayısı artmamalı.** 21 dino casual bir oyun için zaten çok; sorun seçim çokluğu. Yenilik gerekirse yeni dino değil, **mevcutların yeni uzmanlıkları** daha ucuz ve daha anlaşılır.

**Bunun yerine, veri iyi gelirse sırayla:**
1. **Günlük görev** (en çok getirisi olan): her gün sabit tohumla rastgele bir bölüm + bir kural ("yalnız uçanlar", "2× hız", "3 dino sınırı"). Ödül: yıldız/kozmetik. Geri gelme sebebi yaratır.
2. **Haftalık etkinlik bölümü:** mevcut haritalardan biri yeni hava olayı/boss ile. Ucuz içerik, taze his.
3. **4. Perde (10 bölüm)**, ancak veride oyuncuların ≥ %20'si 30. bölüme ulaşırsa.
4. **Bölüm düzenleyici** (çok sonra): oyuncu yolu çizer, paylaşır. Uzun ömür, ama büyük iş.

---

## 7. "Nerede tamam?" (benim görüşüm)

Oyun **çekirdek olarak tamam**: türünde eksiksiz, cilalı, iki dilli, telefonda keyifli. Bu bir Steam oyunu değil ve olması da gerekmiyor;
**web ve mobil için kısa oturumlu, aileye uygun bir tower defense** olarak hedefine ulaştı. Sınıfı "hyper-casual" değil, **casual**: hyper-casual tek dokunuşluk oyunlardır, bizimki daha derin.
Bu iyi bir şey: daha uzun oturum, daha sadık oyuncu.

**Yayına hazır v1.1 için iş listesi** (1–3 Aralık 2026'da yapıldı; ayrıntı `PLATFORMLAR.md`; açılışta inen veri 9,2 MB → 2,8 MB):

| # | İş | Süre tahmini |
|---|---|---|
| 1 | ✅ İlk açılışı sadeleştirme: ilk 3 bölümde az simge, dinoları tek tek tanıtma, menüleri ilerledikçe açma (§2.2 #2, #3, #5, #6) | 1 oturum |
| 2 | ✅ Platform katmanı (`platform.js`) + CrazyGames adaptörü + ödüllü reklam yerleri (kapalı başlar) | 1 oturum |
| 3 | ✅ İlk paketi bölme (çekirdek + perde paketleri), WebP görseller; hedef ilk indirme < 5 MB | 1 oturum |
| 4 | Ucuz Android telefonda gerçek performans testi (senin elinde) | 15 dk |
| 5 | Anıtkabir / Beylerbeyi kararı (`YER_ADLARI.md`) | Senin kararın |
| 6 | itch.io sayfası + CrazyGames yüklemesi + Playables ilgi formu | 1 oturum (hafta sonu) |

**Sonra park.** 4–6 hafta veri toplanırken yeni oyuna geçelim. Veri iyi gelirse §5.2 reklam yerleri ve §6'daki günlük görev; zayıf gelirse bu oyunu portfolyo olarak bırakırız.
Motor ve araçlar bir sonraki oyunda tekrar kullanılabilir (ör. `V1_DEGERLENDIRME.md`'deki kart oyunu fikri).

---

## 8. Karar bekleyen sorular (senin için)

1. v1.1 listesindeki 1–3. işleri yapayım mı, yoksa bir kısmını atlayıp doğrudan yayına mı geçelim?
2. Reklam: CrazyGames Full Launch'a seçilirse ödüllü reklamı açalım mı? GitHub Pages sürümü reklamsız kalsın mı?
3. Poki: özel anlaşma teklif gelirse kabul eder misin? (Playables ve diğer portallarla çakışabilir.)
4. Anıtkabir / Beylerbeyi: isim ve çizim değişsin mi?
5. Park sonrası sıradaki oyun: kart oyunu mu, başka bir fikir mi?

---

## Kaynaklar
- YouTube Playables sertifikasyon ve kurallar: [Certification](https://developers.google.com/youtube/gaming/playables/certification/requirements),
  [Stability and performance](https://developers.google.com/youtube/gaming/playables/certification/requirements_stability),
  [Integration](https://developers.google.com/youtube/gaming/playables/certification/requirements_integration),
  [Monetization requirements](https://developers.google.com/youtube/gaming/playables/certification/requirements_monetization),
  [Monetization (SDK)](https://developers.google.com/youtube/gaming/playables/reference/monetization),
  [Trust and Safety](https://developers.google.com/youtube/gaming/playables/certification/requirements_trustsafety),
  [Revision history](https://developers.google.com/youtube/gaming/playables/certification/revisionhistory),
  [FAQ](https://developers.google.com/youtube/gaming/playables/support/faq)
  *(Bu ortamdan Google'ın sayfaları doğrudan açılamadı; bilgiler arama özetlerinden. Başvurudan önce sayfalar tarayıcıda kontrol edilmeli.)*
- CrazyGames: [Technical requirements](https://docs.crazygames.com/requirements/technical/), [Introduction / launch stages](https://docs.crazygames.com/requirements/intro/)
- Poki: [SDK requirements](https://sdk.poki.com/requirements), [Get your game on Poki (2026 rehberi)](https://app.cinevva.com/guides/publish-game-poki)
- Portal karşılaştırmaları: [Poki vs CrazyGames vs GameDistribution](https://playgama.com/blog/business-faqs/poki-vs-crazygames-vs-gamedistribution-revenue-share/),
  [Web game portals compared](https://portalready.world/portals/), [HTML5 monetization 2026](https://www.bountyboard.gg/blog/how-to-monetize-an-html5-game)
- Reklam gelirleri: [AppLixir](https://www.applixir.com/blog/the-block-blast-playbook-what-127m-in-ad-revenue-actually-bought/),
  [Playgama: 10 ways to monetize HTML5 games](https://playgama.com/blog/2026/04/15/10-ways-to-monetize-html5-games-that-actually-work-in-2026/),
  [Rewarded video on web (2026)](https://www.globalgamesforum.com/news/the-2026-guide-to-rewarded-video-on-web),
  [Mobidictum: web game monetization](https://mobidictum.com/web-game-monetization/)
- Gelir ve eCPM rakamları çoğunlukla reklam ağlarının ve üçüncü taraf rehberlerin verileri; kesin değil, yön göstermek içindir.
