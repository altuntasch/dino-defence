# İş listesi (Aralık 2026)

Güncel durum: **v1.1 yayına hazır** (içerik v1'de tamamlandı; denetim sonrası sadeleştirme, küçük paket ve platform katmanı eklendi).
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

## Aralık 2026: denetim sonrası yapılanlar (v1.1)
- **Dik ekran:** düğmeler haritanın altında, boşlukta bulanık manzara, "yan çevir" notu; net 💡 kapalı simgesi.
- **Okunabilirlik:** can barları hayvanın kafasında; ünlem yerine küçük "ne geliyor" rozetleri (resim + sayı + tür rengi).
- **İlk dakikalar:** 1. bölümde 2 dino, T-Rex 3. bölümde; kısa dino kartı; Kamp/Gardırop 3. bölümden sonra; yeni yuva türü ve dokunma nesnesi ilk görüldüğünde etiketli.
- **Sade görünüm:** akan oklar yalnız ilk dalgada tam, sakin arka plan, para yetmezken soluk yuvalar, yeni Atakule. Anıtkabir ve Beylerbeyi olduğu gibi kalıyor (karar verildi).
- **Teknik:** açılışta inen veri 9,2 → 2,8 MB (görseller ayrı WebP); testler http üzerinden, 41 kontrol.
- **Platform katmanı:** YouTube, CrazyGames, Poki, GameDistribution, mobil bağdaştırıcıları; `dist-portals/` paketleri; reklam yerleri (bölüm arası, "+100 kehribar", "+5 yumurtayla devam"). Web sürümü reklamsız. Bkz. PLATFORMLAR.md.
- **Tanıtım:** 60 sn fragman ve tek sayfa oyun tanıtımı (`docs/sunum/`), eğlence projesi olarak.

## Kalan işler

| Sıra | İş | Kapsam | Kimde |
|---|---|---|---|
| 1 | **Elle test turu** | Telefonda oyna + 5–8 kişilik arkadaş/ekip testi (aşağıdaki liste); ucuz bir Android'de 30. bölüm performansı | Sen |
| 2 | **Testten çıkan düzeltmeler** | Hatalar, zorluk (25, 28), anlaşılmayan yerler | Claude |
| 3 | **Soft launch: CrazyGames** | Geliştirici hesabı aç → `dist-portals/crazygames` zip'ini yükle (Basic Launch); "Progress Save" = veri modülü | Sen (+ Claude: zip, sayfa metni, görseller) |
| 4 | **YouTube Playables** | İlgi formunu gönder (PLAYABLES_FORM.md); erişim gelirse portal test aracında dene | Sen + Claude |
| 5 | **itch.io sayfası** (isteğe bağlı) | Bedava vitrin ve geri bildirim | Sen + Claude |
| 6 | **Veriye göre karar** (4–6 hafta) | İyi: reklamları aç, günlük görev, GameDistribution; çok iyi: Poki başvurusu (özel anlaşma kararı) · zayıf: ilk 5 dakikayı iyileştir | Birlikte |
| 7 | **Google Play** | Play Console (25 $) + AdMob hesabı → imzalı paket, AdMob eklentisi, gizlilik sayfası, "Aileler" beyanı | Sen + Claude |
| 8 | **Sonra** | Günlük görev, skor paylaşım kartı, ses/müzik ayrı ayar, 4. perde (veri isterse) | Claude |
| 9 | **Sonraki oyun** | Park sonrası: "Fosil Makarası" ya da yeni fikir | Birlikte |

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
- [ ] **v1.1 yenilikleri:**
  - Girişlerdeki küçük rozetler (resim + sayı) ne geldiğini anlatıyor mu?
  - 1. bölüm (2 dino) ve 2–3. bölümdeki yeni etiketler yeterince açık mı?
  - Dik ekranda düğmeler haritanın altında, can barları hayvanların üstünde mi?
  - Ana ekrandaki sürüm ilk açılışta hızlı mı, uçak modunda açılıyor mu?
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
