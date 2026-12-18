# İş listesi (Aralık 2026)

Güncel durum: **v1 içerik olarak tamam.**
- 30 bölüm (3 perde).
- 21 dino ve kahraman Anne Dino.
- 28 hayvan türü ve 30 boss.
- Hikâye, Kahramanlık ve Sonsuz modları.
- Dino Kampı, 29 başarım ve Gardırop (gerçek renk değişimi, kafaya oturan şapka ve gözlükler).
- Rehber, TR/EN dil desteği, yatay ve dik ekran.
- GitHub Pages sürümü (iPhone ana ekran dahil) ve YouTube Playables paketi.

Ayrıntılı değerlendirme: [V1_DEGERLENDIRME.md](V1_DEGERLENDIRME.md)
Güncel denetim, platform ve gelir analizi: [V2_DENETIM.md](V2_DENETIM.md)
Platform paketleri ve reklam yerleri: [PLATFORMLAR.md](PLATFORMLAR.md)

## Aralık 2026 son tur (yapıldı)
- **Görsel cila:** Bulut gölgeleri, kuş sürüleri, gece ateş böcekleri, zaferde fırlayan yıldızlar ve konfeti.
- **İlerleme kodu:** Bilgi ekranından kopyala, başka tarayıcıda ya da telefonda uygula.
- **Bölüm sonu anketi:** Kolay / tam iyi / zor oyu geri bildirim tablosuna gider.
- **Yer adları:** Londra metro logosu ve marka adları kaldırıldı. Anıtkabir ve Beylerbeyi için karar bekleniyor (YER_ADLARI.md).
- **Android:** Capacitor projesi; GitHub her push'ta test APK'sı derliyor.
- **Playables paketi:** 30 bölümlük yeni ekran görüntüleri, 22 sn video, güncel form metni.
- **Testler:** `tools/test.cjs` 32 kontrol. 30 bölüm botla iki stratejiyle oynandı, 60/60 kazanıldı. 28. bölüm biraz yumuşatıldı.

## Kalan işler

| Sıra | İş | Kapsam | Kimde |
|---|---|---|---|
| 1 | **Elle test turu** | Telefonda oynama ve 5–8 kişilik arkadaş testi (aşağıdaki kontrol listesi) | Sen |
| 2 | **Testten çıkan düzeltmeler** | Hatalar, zorluk ayarı (özellikle 20'deki basamak, 25 ve 26), anlaşılmayan yerler | Claude |
| 3 | **YouTube Playables başvurusu** | Form metni ve görseller hazır (PLAYABLES_FORM.md); portal test aracında deneme, gönderim | Sen + Claude |
| 4 | **v1.1 iyileştirmeleri** | İlk açılışta doğrudan 1. bölüm · telefonda daha az yüzen yazı · titreşim · ses ve müzik ayrı ayar · ilerleme kodu (Safari ↔ ana ekran) · bölüm sonu tek dokunuşluk anket | Claude |
| 5 | **v1.2** | Günün Meydan Okuması · "skorumu paylaş" kartı · gerçek yer adları kontrolü | Claude |
| 6 | **Teknik bakım** | game.html'i dosyalara bölmek (çıktı yine tek dosya) · otomatik testler (düğmeler, kayıt, dil, dik ekran) | Claude |
| 7 | **Görsel cila** | Ortam animasyonları (kuş, dalga, araba, bayrak) · zafer ekranı coşkusu | Claude |
| 8 | **Mobil mağazalar** | Android (Capacitor) → iPhone (Mac ve Apple geliştirici hesabı gerekir) · mağaza sayfaları ve gizlilik metni | Sen + Claude |
| 9 | **v2 (3D)** | Önce 1 bölümlük deneme: Blender + Godot ya da Three.js | Sonra |
| 10 | **Sonraki oyun** | "Fosil Makarası" (slot + deste kurma, kumarsız) prototipi | Sonra |

## Test kontrol listesi (telefonda)

- [ ] **İlk açılış:** Yükleme ekranı → menü → 1. bölüm. Öğretici anlaşılıyor mu?
- [ ] **Kayıt:** Bir bölüm kazan, uygulamayı tamamen kapat ve aç. Yıldızlar duruyor mu, sonraki bölüm açık mı?
- [ ] **Anne Dino:**
  - Seçmek kolay mı? Yanlışlıkla seçiliyor mu?
  - Yola gidiyor mu?
  - 5 saldırısı görünüyor mu?
- [ ] **Gardırop:**
  - Renkler doğru mu (altın T-Rex, pembe Brachio)?
  - Şapka ve gözlük kafaya oturuyor mu? Anne Dino'nun ayrı şapka ve gözlüğü çalışıyor mu?
- [ ] **27–30. bölümler:**
  - Kaburga, köprü ve lav nesneleri çalışıyor mu?
  - Giganotosaurus güçlü hissettiriyor mu?
  - Final zor ama geçilebilir mi?
- [ ] **Modlar:**
  - Kahramanlık kuralı ekranda yazıyor mu?
  - Sonsuz modda yumurta alınabiliyor mu, skor tablosu görünüyor mu?
- [ ] **Diğer:**
  - Dik ekranda oyun okunuyor mu?
  - İngilizce düğmesi her yeri çeviriyor mu?
  - Görüş düğmesi E-Tabloya yazıyor mu?
- [ ] **Not al:** Nerede takıldın, neyi anlamadın, hangi bölüm çok kolay ya da çok zordu?

Her bölüm paketi aynı kalıpla yapılır: karakter çizimleri → iskelet/animasyon → harita → oyun mantığı → dalgalar → denge botu ölçümü
(dino koymayan kaybeder, yalnız raptor zor kazanır ya da kaybeder, akıllı oyuncu kazanır) → İngilizce metinler → yayın.

## Android uygulaması (APK)
- Android projesi `android/` klasöründe (Capacitor); oyunun kendisi yine `dist/index.html`.
- Her push'ta GitHub otomatik olarak bir APK derler:
  1. GitHub'da depo sayfasını aç → **Actions** → **Android APK** → en son çalışmayı aç.
  2. Alttaki **dino-defence-apk** ekini indir; içinde `app-debug.apk` var.
  3. Dosyayı Android telefona at ve kur ("bilinmeyen kaynaklardan yükleme" izni istenir).
- Bu bir **test (debug) APK'sıdır**. Google Play'e yüklemek için ayrıca imzalı sürüm (release) ve Play Console hesabı (tek seferlik 25 $) gerekir.
