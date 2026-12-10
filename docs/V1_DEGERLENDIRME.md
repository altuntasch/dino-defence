# Dino Defence v1: durum değerlendirmesi ve sonraki adımlar (Aralık 2026)

Bu belge 30. bölümle birlikte tamamlanan ilk sürümün (v1) fotoğrafıdır. İçinde neler var, botla yapılan oynanabilirlik testi ne gösterdi, nerede gelişebiliriz, kullanıcı yorumunu nasıl toplarız, v2 ve sonraki oyun fikirleri neler, hepsi burada.

## 1. Geldiğimiz nokta

| Alan | Durum |
|---|---|
| Bölümler | 30 bölüm, 3 perde (Şehirler ve doğa · Dünya turu · Vahşi doğa). Her bölüm ~2 dk, 5 dalga; final 6 dalga |
| Dinolar | 21 dino + kahraman Anne Dino. Her dinonun 3 seviyesi ve 4. seviyede iki uzmanlık seçeneği var |
| Hayvanlar | 28 hayvan türü, 30 boss (her bölüm sonunda bir boss; 3 tanesi iki aşamalı) |
| Bölüm mekanikleri | Hemen her bölümde ayrı bir dokunma nesnesi ya da hava olayı (köprü, çığ, mancınık, gayzer, meşale, çan, kaburga, lav vb.) |
| Modlar | Hikâye (⭐), Kahramanlık (🛡️, bölüm başına özel kural), Sonsuz (♾️, harita başına ilk 5 tablosu) |
| İlerleme | Dino Kampı (yıldızla kalıcı güçlendirme), 29 başarım, Gardırop (11 şapka, 3 gözlük, 18 renk; Anne Dino'ya ayrı şapka ve gözlük) |
| Yardım | İlk bölümde parmakla öğretici, yeni dino ve hayvan tanıtım kartları, Rehber (kim kime iyi, seviye seviye vuruş tabloları) |
| Dil | Türkçe ve İngilizce |
| Dağıtım | GitHub Pages (iPhone ana ekrana eklenebiliyor, çevrimdışı çalışıyor), YouTube Playables sürümü hazır (başvuru bekliyor) |
| Gelir modeli | Ücretsiz, reklamsız, satın alma yok |
| Teknik | Tek dosya (~8,5 MB), Phaser 3 + kendi iskelet animasyon sistemimiz; müzik ve sesler kodla üretiliyor (telif yok) |

**Oynama süresi (tahmini):** İlk kez baştan sona bitirmek ~30 × 2,2 dk ≈ **65–75 dk** saf oyun, kaybedilip tekrar oynanan bölümlerle 2–3 saat. Tüm yıldızlar, kalkanlar ve başarımlarla **6–10 saat**. Sonsuz modun sınırı yok.

## 2. Oynanabilirlik testi (denge botu, 30 bölüm)

Otomatik oyuncu her bölümü üç farklı oyun tarzıyla oynadı. Sayılar kurtarılan yumurta (20 üzerinden; 0 = kaybetti).

- **Yalnız raptor:** Sadece en ucuz dinoyu dizen, düşünmeden oynayan oyuncu. İlk bölümlerde kazanması, sonra kaybetmesi gerekir.
- **Akıllı:** Bölüme uygun dinoları seçer, meteoru, kükremeyi ve dokunma nesnelerini kullanır.
- **Yükseltmeli:** Akıllı oyuncu gibi oynar ama 5 dinodan sonra yenilerini almak yerine eldekileri yükseltir.

| Bölüm | Yalnız raptor | Akıllı | Yükseltmeli | Süre |
|---|---|---|---|---|
| 1 | 11 | 20 | 20 | 2.2 dk |
| 2 | 11 | 18 | 18 | 2.2 dk |
| 3 | 14 | 20 | 20 | 2.0 dk |
| 4 | 2 | 16 | 20 | 2.3 dk |
| 5 | 10 | 20 | 16 | 2.2 dk |
| 6 | 6 | 14 | 20 | 2.1 dk |
| 7 | 7 | 20 | 20 | 2.1 dk |
| 8 | 10 | 20 | 14 | 2.2 dk |
| 9 | 10 | 20 | 14 | 2.2 dk |
| 10 | 10 | 20 | 20 | 2.1 dk |
| 11 | 8 | 20 | 20 | 2.0 dk |
| 12 | 6 | 20 | 20 | 2.1 dk |
| 13 | 6 | 19 | 19 | 2.0 dk |
| 14 | 10 | 20 | 18 | 2.1 dk |
| 15 | 14 | 20 | 20 | 2.0 dk |
| 16 | 14 | 20 | 14 | 2.0 dk |
| 17 | 12 | 19 | 20 | 2.1 dk |
| 18 | 10 | 20 | 20 | 2.1 dk |
| 19 | 1 | 19 | 13 | 2.1 dk |
| 20 | ❌ 0 | 20 | 20 | 2.2 dk |
| 21 | ❌ 0 | 18 | 14 | 2.0 dk |
| 22 | ❌ 0 | 20 | 20 | 2.2 dk |
| 23 | ❌ 0 | 18 | 20 | 1.9 dk |
| 24 | ❌ 0 | 17 | 20 | 2.0 dk |
| 25 | ❌ 0 | 3 | 16 | 1.9 dk |
| 26 | ❌ 0 | 18 | 8 | 1.9 dk |
| 27 | ❌ 0 | 20 | 15 | 2.1 dk |
| 28 | ❌ 0 | 12 | 11 | 2.2 dk |
| 29 | ❌ 0 | 10 | 14 | 2.2 dk |
| 30 | ❌ 0 | 13 | 8 | 2.4 dk |

**Hedef:** Düşünmeden oynayan kaybetsin, düşünerek oynayan kazansın ("zor ama yenilebilir").

**Ne görüyoruz?**
- **Toplam süre:** Akıllı oyuncu 30 bölümü toplam **63 dakikada** kazandı (bölüm başına ortalama 2.1 dk). Hedeflenen "her bölüm ~2 dk" tutuyor.
- **1–19. bölümler kolay:** Yalnız raptor dizen oyuncu bile kazanıyor (genelde 6–14 yumurtayla). Akıllı oyuncu neredeyse hep 20/20 alıyor. Bu, "zorluğa gerek yok, kolay geçilsin" kararınla uyumlu; çocuklar için iyi bir giriş.
- **20. bölümden sonra basamak var:** Yalnız raptor her bölümde kaybediyor; akıllı oyuncu 10–20 arası yumurtayla kazanıyor. Yani 3. Perde gerçekten düşünmeyi istiyor.
- **Sivri noktalar:**
  - **25 Mercan Resifi:** Akıllı oyuncu 3 yumurtayla zor kazanıyor; yükseltme yapan rahat geçiyor.
  - **26 Ay Işığı Vadisi:** Yükseltmeli oyuncu 8 yumurtayla zorlanıyor.
  - **30 Final:** 13 ve 8 yumurta; final için uygun bir zorluk.
- **Öneri:**
  - 2. Perde'nin sonunu (15–19) biraz zorlaştırmak, 20'deki basamağı yumuşatır. Böylece oyuncu 3. Perde'ye "hazırlanmış" gelir.
  - 25. bölümü biraz kolaylaştırmak.
  - Bu ayarları insan testlerinden sonra yapmak daha doğru.

Bot insan değil: dinoları hep aynı sırada koyar, Anne Dino'yu yönetmez. Gerçek oyuncu biraz daha iyi ya da biraz daha kötü oynayabilir. Asıl ölçüm insan testlerinden gelecek (bölüm 5).

## 3. Benim değerlendirmem

### Güçlü yanlar
- **Çeşitlilik:** 30 bölümün neredeyse hepsinde yeni bir şey var (yeni dino, yeni hayvan ya da yeni harita nesnesi). Bu türde oyunların çoğu 10. bölümden sonra kendini tekrar eder; biz etmiyoruz.
- **Kısa bölümler:** 2 dakikalık bölümler telefona ve YouTube Playables'a çok uygun.
- **Temiz model:** Reklam yok, ödeme yok, internet gerekmiyor. Çocuklu aileler için güven veren bir nokta.
- **Karakter:** Dinoların ve hayvanların konuşma balonları, "GULP!", "PAT!" gibi yazılar oyuna kişilik veriyor.

### Gelişim alanları (önem sırasıyla)
1. **İlk 30 saniye.** İyi mobil oyunlarda oyuncu 5–10 saniye içinde oynamaya başlar. Bizde yükleme ekranı, ana menü ve bölüm listesi var. Öneri: ilk açılışta menüyü atlayıp doğrudan 1. bölüme girmek.
2. **Telefonda ekran kalabalığı.** Savaş anında çok sayıda yüzen yazı ("ZIRH KIRILDI", "PUSU!", hasar sayıları) ve bildirim üst üste biniyor. Küçük ekranda bunları azaltmak ya da birleştirmek oyunu daha okunur yapar.
3. **Geri dönme sebebi.** Oyunu bitiren oyuncuyu geri getirecek bir şey yok. Öneri: **Günün Meydan Okuması**: her gün herkese aynı harita ve aynı kural, sonunda bir rozet. Reklamsız modele uygun ve ucuz.
4. **Kayıt taşıma.** Safari'deki ilerleme ile ana ekrandaki uygulamanın ilerlemesi birbirinden ayrı. Öneri: 8 harfli bir "ilerleme kodu" ile kopyala/yapıştır.
5. **Hissiyat ("juice").** Telefonda titreşim (haptics) yok; zafer ekranı daha coşkulu olabilir; ses ve müzik ayrı ayrı ayarlanamıyor.
6. **Yeni oyuncu için çok fazla dino.** 21 dino zengin ama 7–8 yaşındaki bir çocuk için kafa karıştırıcı olabilir. Rehber var ama oyun içinde "bu bölüm için önerilen dinolar" kısayolu işe yarar.
7. **Teknik borç.** Oyunun tamamı ~3.800 satırlık tek bir dosyada. v2'ye ya da mağaza sürümüne geçmeden önce kodu parçalara ayırmak ve otomatik testleri genişletmek gerekiyor.
8. **Erişilebilirlik.** Renk körlüğü (kırmızı/yeşil can çubukları), yazı boyutu, sesi kapatınca görsel uyarılar.
9. **Gerçek yer adları.** Londra, İstanbul, Beylerbeyi, Venedik vb. Mağazaya çıkmadan önce son bir kontrol (planlandığı gibi en sonda).

## 4. İyi casual ve hyper-casual mobil oyunlarda neler var, bizde ne durumda?

| Özellik | Neden önemli | Bizde |
|---|---|---|
| Anında oynanış | İlk 10 sn'de oyuncu kaybedilir | 🟡 Menü ve bölüm listesi araya giriyor |
| Tek parmakla kontrol | Otobüste, tek elle oynanır | ✅ |
| Kısa tur (30 sn – 3 dk) | Bekleme anlarında oynanır | ✅ ~2 dk |
| Net ilerleme göstergesi | "Bir bölüm daha" hissi | ✅ Yıldızlar, kilitler, kamp |
| Koleksiyon | Uzun vadeli hedef | ✅ Dinolar, başarımlar, gardırop |
| Günlük sebep | Her gün geri gelme | ❌ Günlük meydan okuma yok |
| Paylaşılabilir an | Ağızdan ağıza yayılma | ❌ "Skorumu paylaş" / ekran görüntüsü kartı yok |
| Titreşim ve ses geri bildirimi | Dokunuşun "hissedilmesi" | 🟡 Ses var, titreşim yok |
| Küçük dosya | Hızlı indirme | ✅ 8,5 MB |
| Çevrimdışı oynanış | Her yerde | ✅ |
| Sezon / etkinlik | Uzun ömür | ❌ (Kış, Yılbaşı gibi temalar ileride) |

## 5. Kullanıcı yorumu nasıl toplanır?

**Adım 1: Yüz yüze küçük test (1 hafta, 5–8 kişi).** Farklı yaşlardan seç: 2–3 çocuk (7–12), 2–3 yetişkin oyuncu, 1–2 az oyun oynayan yetişkin.
- Telefonu ver ve ilk 5 dakika **hiçbir şey söyleme**, sadece izle. Nerede duraksadığını, neye yanlış dokunduğunu not et.
- Sonra 4 soru sor:
  1. Oyunda ne yapman gerektiğini ne zaman anladın?
  2. En çok hangi dinoyu sevdin, neden?
  3. Seni en çok ne sinirlendirdi?
  4. Yarın tekrar açar mısın?
- Ölçülecekler: ilk bölümü kaç denemede geçti, hangi bölümde bıraktı, kaç dakika oynadı.

**Adım 2: Oyun içinden yorum (zaten var + küçük ek).**
- "Görüş" düğmesi yorumları Google Sheets'e yazıyor; çalışıyor.
- Öneri: bölüm sonunda tek dokunuşluk anket ("Bu bölüm: 😴 kolay · 🙂 iyi · 😤 zor"). Bu bölüm bölüm gerçek zorluk haritası verir; botun ölçümünü insanla karşılaştırırız.

**Adım 3: YouTube Playables yayını.** Kabul edilirse YouTube'un oyun içi metrikleri (oynanma, oturum süresi, geri dönüş) en büyük veri kaynağı olur.

**Adım 4: 2 hafta sonra v1.1.** Toplanan yorumlardan en sık 5 sorunu düzelt.

## 6. Yol haritası

| Sürüm | İçerik | Süre (tahmini) |
|---|---|---|
| **v1.0** (şimdi) | Kullanıcı testleri, kritik düzeltmeler, YouTube Playables başvurusu | 1–2 hafta |
| **v1.1** | İlerleme kodu, bölüm sonu anketi, ilk açılışta doğrudan oyun, telefonda daha az yazı, titreşim, ses/müzik ayrı ayar | 1–2 hafta |
| **v1.2** | Günün Meydan Okuması, "skorumu paylaş" kartı, yer adları kontrolü | 1–2 hafta |
| **Mağazalar** | Android (Capacitor ile paket), ardından iPhone (Mac ve Apple geliştirici hesabı gerekir). Kumar benzeri içerik olmadığı için en düşük yaş sınıfına uygun | 2–4 hafta |
| **v2 (3D)** | Aşağıda | 2–4 ay |

### v2: 3D ve daha güzel görseller
- **Önerilen yol:** Blender'da modelleme ve animasyon → glTF olarak dışa aktarma → oyun motoru olarak **Godot 4** (ücretsiz, açık kaynak, Android/iPhone/web çıktısı verir). Alternatif: şimdiki web yapısında kalıp **Three.js** ile 3D'ye geçmek (YouTube Playables'a daha kolay uyar).
- **v1'den taşınabilecekler:** Bölüm tasarımları, dalga listeleri, dino ve hayvan değerleri, denge botu, metinler ve çeviriler. Yani oyunun "beyni" hazır, değişen "gövdesi" olur.
- **İlk adım:** Tüm oyunu çevirmeden önce bir **dikey dilim** yapmak: 1 bölüm, 3 dino, 3 hayvan, 1 boss. Görsel ve performans telefonda iyi görünürse devam.
- **Dikkat:** 3D, dosya boyutunu ve eski telefonlarda performansı zorlar. Hyper-casual'ın gücü hafiflik; 3D'yi "düşük poligonlu ve renkli" (low-poly) tutmak en güvenlisi.

## 7. Sonraki oyun fikirleri: dinozor + kart + slot

### Önce iki önemli not
- **İsimler serbest:** *Tyrannosaurus*, *Triceratops* gibi bilimsel tür adları kimsenin malı değil. Kaçınılması gerekenler belirli markalar: "Jurassic Park/World" adı, logosu, filmdeki karakterler. Ayrıca Yu-Gi-Oh'un **oyun kuralları** genelde telifle korunmaz, ama adı, kart tasarımı, görselleri ve kendine has terimleri korunur. Kendi kart tasarımımızla ve kendi adımızla "Yu-Gi-Oh tarzı" bir oyun yapmak mümkün.
- **Slot = kumar riski:** Gerçek para olmasa bile, bahis ve makara içeren oyunlar mağazalarda **"simüle kumar"** sayılabiliyor:
  - Apple'da bu tür içerik yaş sınıfını yükseltiyor.
  - Google Play'in politika özeti sosyal casino ve sanal slot makinesi içeren uygulamaları kısıtlıyor ve çocuklara yönelik uygulamalarda simüle kumarı yasaklıyor.

  Yani "dinozorlu slot", çocuk dostu Dino Defence'ın kitlesinden ayrılır. **Çözüm:** Slotun *heyecanını* alıp kumarını almamak. Bahis yok, satın alınan şans yok; makaralar bir oyun mekaniği olur.

### Fikirler

**A. Fosil Makarası (slot + roguelike, ÖNERİM).** Ekranda 5×4 bir makara var; içinde dino, yumurta, kemik, kehribar sembolleri.
- Her çevirişte yan yana gelen semboller birleşir ve karşıdaki boss hayvana saldırır (3 T-Rex = Dev Isırık; Raptor + yumurta = sürü saldırısı).
- Her turdan sonra makarana **yeni bir sembol eklersin**. Kart oyunlarındaki deste kurma gibi: çevirdikçe makaran güçlenir.
- 10–20 dakikalık "koşular". Para, bahis ya da çark satışı yok.
- *Luck Be a Landlord* bu türün başarılı bir örneği.
- Neden bu: slot sevgini doğrudan kullanır, yetişkinlere de hitap eder, Dino Defence'ın 21 dinosunun ve 28 hayvanının çizimlerini tekrar kullanır. Prototip 2–3 haftada çıkar.

**B. Dino Düello (Yu-Gi-Oh tarzı kart savaşı).**
- 20–30 kartlık deste, kehribar enerjisiyle dino çağırma.
- Dino aileleri (Etçiller, Zırhlılar, Gökyüzü, Devler) birbirine karşı taş-kâğıt-makas gibi çalışır.
- Önce bilgisayara karşı boss hayvanlarla bir hikâye, sonra arkadaşa karşı.
- Derinliği yüksek ama dengesi ve arayüzü zor; ikinci proje olarak daha uygun.

**C. Yumurta Birleştir (merge / idle, en hyper-casual).**
- İki yumurtayı birleştirip daha büyük dinolar çıkarırsın; dinolar sen yokken kehribar toplar.
- Çok basit, çok geniş kitle; ama türde rakip çok.

**D. Karma.** B'deki kart savaşının her turu, enerjiyi belirleyen kısa bir makara dönüşüyle başlar. A ile B'nin birleşimi; A tutarsa doğal bir devam.

**Önerilen sıra:**
1. Dino Defence v1'i yorumlarla cilala ve mağazalara çıkar.
2. Paralelde **A: Fosil Makarası** için 2–3 haftalık bir prototip yap ve 5–8 kişiye oynat.
3. Tutarsa A'yı büyüt; B'yi (kart düellosu) onun içine ya da yanına ekle.
4. Dino Defence v2 (3D), mağazalardan ilk veriler gelince.

## 8. Senin kararın gereken konular
1. Kullanıcı testlerini kimlerle yapacağız (yaş grubu)?
2. v1.1 listesindeki işlerden hangileri önce?
3. Sonraki oyun için A (Fosil Makarası) prototipine başlayalım mı?
4. v2 için Godot mu (mağaza odaklı), Three.js mi (web/YouTube odaklı)?

---
Kaynaklar (mağaza kuralları, Aralık 2026 itibarıyla; yayın öncesi tekrar kontrol edilmeli):
- [Apple: Updated age ratings in App Store Connect](https://developer.apple.com/news/?id=ks775ehf)
- [Apple: App Store Connect yaş sınıfı başvurusu](https://developer.apple.com/help/app-store-connect/reference/age-ratings)
- [Google Play: Gambling policy özeti](https://support.google.com/googleplay/android-developer/answer/9877032)
- [Google Play: Real-money gambling, games and contests](https://support.google.com/googleplay/android-developer/answer/13381106)
