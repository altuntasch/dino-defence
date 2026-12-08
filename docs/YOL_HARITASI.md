# Dino Defence — Geliştirme Planı (Kingdom Rush seviyesine yaklaşma + YouTube Playables)

Amaç: oyunun kısa, komik ve dokunmatik yapısını koruyarak eksik kalan oynanış derinliğini, "his" kalitesini ve
YouTube Playables uyumluluğunu eklemek. Mevcut 10 bölümün zorluğu değişmez; yeni birimler denge ölçümüyle eklenir.

## Faz A — Oynanış (uygulandı)
| # | İş | Ayrıntı |
|---|---|---|
| A1 | **Yolu kesen birim: Kompsognatus Sürüsü** | Kara slotuna kurulan bir "in". 3 küçük kompi (Sv3: 4) yoldaki toplanma noktasına koşar, gelen hayvanı durdurup dövüşür. Ölen kompi 8 sn sonra inden yeniden çıkar. Toplanma noktası paneldeki "📍 Toplanma" düğmesiyle yolda başka bir noktaya taşınır. Uçan, yüzen ve zıplayanlar durdurulamaz; bosslar durdurulur ama kompileri hızla yener. Dallanma yok, yalnız 3 seviye. |
| A2 | **Kahraman: Anne Dino** | Her bölümde yuvanın yanında başlar. Kahramana dokun → haritada bir yere dokun → oraya yürür. Yakındaki hayvanları ısırır, yolu keser. Yenilirse 15 sn sonra yuvada doğar. Bölüm içinde vuruş yaptıkça 3 seviyeye kadar güçlenir. |
| A3 | **Sade arayüz eklemeleri** | • Gelecek dalga önizlemesi (düşman simgeleri ve sayıları) · • Dalgayı erken çağırma bonusu (kalan saniye başına kehribar) · • Yeni düşman çıkınca küçük tanıtım kartı (resim + tek cümle) · • Dino panelinde menzil ve istatistikler zaten var, korunur. |

## Faz B — His (animasyon, müzik, replik) (uygulandı)
| # | İş | Ayrıntı |
|---|---|---|
| B1 | **Animasyon** | Düşmanlara: yürürken zıplama ve yan yatma, vurulunca geri tepme, ölümde dönerek uçma + tüy/yün parçacıkları. Dinolara: göz kırpma ve etrafa bakınma, saldırı izleri (pençe çizgisi, ısırık izi, toz), Brachio adımında yer çatlağı. |
| B2 | **Müzik** | Sentezlenmiş, döngülü, bölüm temasına göre (orman, şehir, ada, saray, kumsal, dağ, şato, uzay). Dalga sırasında davul katmanı, bossta gerilim katmanı. Ses düğmesi müziği de kapatır. |
| B3 | **Tek tük replik** | Yerleştirmede, seviye atlamada ve boss gelince kısa konuşma balonu ("Av vakti!", "Yumurtalarıma dokunma!") + kısa ses. Aynı replik art arda çıkmaz, sık çıkmaz. |

## Faz C — YouTube Playables uyumu (uygulandı)
| # | İş | Ayrıntı |
|---|---|---|
| C1 | Motoru dosyaya gömme | Phaser artık CDN'den değil, dist/index.html içinden yüklenir (dış istek yok, çevrimdışı da çalışır). |
| C2 | Playables SDK köprüsü | SDK varsa: ilk kare / oyun hazır bildirimi, duraklat/devam, ses aç/kapat, kayıt SDK üzerinden. SDK yoksa (GitHub Pages) oyun bugünkü gibi çalışır. |
| C3 | Dikey ekran | Telefon dik tutulunca harita ekrana sığdırılır, üst/alt boşluğa arayüz yerleşir; "telefonu çevir" zorunluluğu kalkar. |
| C4 | İngilizce | Arayüz, bölüm adları, ipuçları ve replikler için TR/EN dil seçimi (cihaz diline göre varsayılan). |

Yayın adımı: YouTube Playables geliştirici portalına başvuru (davetle), `dist-playables/index.html` paketinin portal test aracında denenmesi, mağaza görselleri ve açıklama.

## Sonra
- **4. seviye iki dallı yükseltme:** tüm dinolar için taslak plan [`SEVIYE4_PLANI.md`](SEVIYE4_PLANI.md); onay bekliyor.
- Yıldızlarla açılan kalıcı yükseltme ağacı, Kahramanlık/Demir modları, dünya haritası.

## Denge kuralı
Her fazdan sonra otomatik oyuncu ile tüm bölümler ölçülür: dino koymayan kaybeder, akıllı oyuncu kazanır.
Yeni birimler eski stratejilerin sonucunu değiştirmez.

## Deneme: İstanbul'da sade bölüm + değerli yükseltme
- 9 yuva (6 kara, Galata Kulesi, 1 su, alt park), 5 dino: Raptor, Stego, Triceratops, Pteranodon, Mosasaurus.
- Güçlü yükseltme (`upg: 'strong'`): Sv2 hasar ×1,5, %12 hızlı, menzil +%10; Sv3 hasar ×2,2, %22 hızlı, menzil +%20.
  Raptor yalnız menzil kazanır (Çift Pençe zaten hasarı ikiye katlar). Panel yükseltmenin kazancını sayıyla gösterir.
- Düşman canı 0,82 → 0,66 (yuva azaldığı için). Ölçüm (yumurta/20): dino koymayan kaybeder · yalnız raptor 14 ·
  geniş yerleşim 8–15 · **az dino + yükseltme 16** (eskiden bu strateji 0 ile kaybediyordu).
- Beğenilirse aynı yaklaşım diğer bölümlere uygulanacak.
- **4. seviye uzmanlık (İstanbul'da deneme):** 3. seviyedeki dino iki daldan birini seçer; fiyat = kurulum ×2.
  A (turuncu) tek hedef/boss, B (mor) kalabalık/kontrol. Ayrıntı: [`SEVIYE4_PLANI.md`](SEVIYE4_PLANI.md).
  Ölçüm: uzmanlıksız 16 · B dalları 16 · A dalları 20 (Keskin Göz zırhlı bizonu deliyor; A dalının amacı bu).
- Denge aracı artık repoda: `tools/balance.cjs`.

## Ekonomi ayarı (Aralık 2026)
- Hayvan ödülü ×1,3, dalga temizleme bonusu 25 → 40, meyve/simit/dondurma 10 → 15: pahalı dinolar ve yükseltmeler daha erken alınır.
- Zorluk korunsun diye düşman canı bölüm bazında artırıldı (`HPKL`): varsayılan ×1,15; Londra ×1,3, İstanbul ×1,13; Volkan Adası ve Titan ×1 (sal/roket canı zaten yüksek).
- Akıllı oyuncu (yumurta/20) eski → yeni: Londra 16 → 8–16 · Volkan 6–14 → 14 · Ankara 20 → 18–20 · İstanbul 14–16 → 14–18 · Beylerbeyi 16 → 16 ·
  Güneş Koyu 15 → 17 · Zirve 13 → 16 · Şato 20 → 20 · Titan 14 → 16–17. Dino koymayan her bölümde kaybeder; öğretici bölüm biraz kolaylaştı (yalnız raptor 8 → 12).

## İstanbul modeli tüm bölümlerde (Aralık 2026)
Her bölüm: 5–6 dino (düşman tanıtım kartlarının önerdiği dinolar o bölümde mutlaka var), 9–10 anlamlı yuva (`keep`),
güçlü yükseltme ve 4. seviye uzmanlık (9 dinonun hepsinde iki dal).

| Bölüm | Dinolar | Yuva |
|---|---|---|
| 1 Orman | Raptor, Kompi, T-Rex, Stego | 9 |
| 2 Londra | Raptor, T-Rex, Pachy, Stego, Trike, Brachio, Ptera | 9 |
| 3 Volkan Adası | Raptor, T-Rex, Kompi, Trike, Ptera, Mosa | 10 |
| 4 Ankara | Raptor, T-Rex, Stego, Trike, Ptera | 9 |
| 5 İstanbul | Raptor, T-Rex, Stego, Trike, Ptera, Mosa | 9 |
| 6 Beylerbeyi | Raptor, T-Rex, Stego, Pachy, Trike, Ptera, Mosa | 10 |
| 7 Güneş Koyu | Raptor, T-Rex, Stego, Trike, Brachio, Ptera, Mosa | 10 |
| 8 Karlı Zirve | Raptor, T-Rex, Kompi, Stego, Pachy, Trike, Brachio | 9 |
| 9 Krallık Şatosu | Raptor, Stego, T-Rex, Trike, Ptera, Mosa | 10 |
| 10 Titan | Raptor, T-Rex, Stego, Pachy, Trike, Ptera, Brachio | 10 |

Ölçüm (yumurta/20; dino yok · yalnız raptor · akıllı · az dino + yükseltme + uzmanlık):
L1 0·12·18·16 · L2 0·12·15·18 · L3 0·14·14·20 · L4 0·0·16·16 · L5 0·14·16·13 · L6 0·10·14·20 · L7 0·10·17·19 ·
L8 0·10·16–20·4 · L9 0·10·14·20 · L10 0·10·14·20. Düşman canı çarpanı: Zirve ×1,35, Şato ×1,22.

## Yol göstergesi ve dino mekanikleri (Aralık 2026)
- Dalga öncesi gelecek dalganın yollarında yuvaya akan oklar (kara sarı, deniz mavi); her grup gelmeden 3 sn önce girişte ⚠️/⛵ işareti.
- T-Rex hedefe atılıp ısırır; canı azalmış küçükleri yakalayıp sallar ve geri fırlatır. Stego kuyruğunu görünür yayla savurur, her 3. savuruşta 3 diken fırlatır.
  Brachio'nun ezmesi çatlak ve şok dalgası bırakır, dibine sokulana kuyruk kamçısı atar. Denge ölçümünde fark rastgelelik sınırında.
- 3D / daha zengin görsel için yol: [`GORSEL_YOL.md`](GORSEL_YOL.md).

- T-Rex oyunun simge dinosu olduğu için her bölümde var (sonradan eklendi).

## İlerleme ve anlaşılırlık (Aralık 2026)
- Bölümler sırayla açılır (önceki bölümü kazanmak gerekir; adrese `?tum=1` eklenince hepsi açık).
- Yeni dino kartı: bir dino ilk kez görüldüğünde bölüm başında tanıtılır. Tanıtım sırası: Orman (Raptor, T-Rex, Stego, Kompi) →
  Londra (Trike, Ptera, Brachio) → Volkan Adası (Mosasaurus) → Beylerbeyi (Pachy). Pachy Londra'dan çıkarıldı (akıllı oyuncu 15 → 18).
- Dino Kampı: toplam yıldızla kalıcı güçlendirmeler (Kehribar Kesesi 3⭐, Büyük Meteor 4⭐, Güçlü Ses Telleri 3⭐, Güçlü Anne 3⭐, Usta Eğitmen 5⭐); sıfırlanabilir.
- Düşmana dokun: can, zırh, yün, hız, kaçarsa götüreceği yumurta ve o bölümde ona iyi gelen dinolar.
- İlk bölümde parmakla öğretici (yuvaya dokun → Raptor'u seç → tekrar dokun → dalgayı başlat → dinoya dokun → yükselt); öğretici bitene kadar zaman durur, bir kez gösterilir.
- 2. Perde fikirleri: [`YENI_BOLUMLER.md`](YENI_BOLUMLER.md).

## Başlangıç menüsü ve modlar (Aralık 2026)
- Açılışta hareketli menü: kükreyen T-Rex, üstüne koşan hayvanları havaya savurur. Düğmeler: Hikâye, Kahramanlık, Sonsuz, Kamp, tam ekran, dil.
- **Kahramanlık:** Hikâye'de kazanılan bölümler; hayvanlar %20 güçlü, 2 ek dalga (7 dalga); zafer 🛡️ olarak kaydedilir.
- **Sonsuz:** Hikâye'de kazanılan haritalar; dalgalar bitmez (her dalga %10 daha güçlü, her 5. dalgada boss); en iyi dalga sayısı kaydedilir.
- Playables skoru = toplam yıldız + haritalardaki en iyi sonsuz dalga sayılarının toplamı.
- Yer adları ve telif: [`TELIF_NOTU.md`](TELIF_NOTU.md).

## 2. Perde ilk paket (Aralık 2026)
- Bölüm 11 Piramitler ve 12 Venedik; Spinosaurus ve Dilophosaurus; uçan hayvanlar, yumurta hırsızları, yeni bosslar (ayrıntı: [`YENI_BOLUMLER.md`](YENI_BOLUMLER.md)).
- Önemli düzeltme: tükürük, Stego dikenleri, T-Rex'in yakala-fırlat hamlesi, Kuyruk Fırtınası, çığ, büyük dalga ve **meteor** gerçek saatle
  çalışıyordu (duraklatma ve 2× hızla uyumsuz; denge botunda hiç uygulanmıyordu). Hepsi oyun zamanına geçti; bölümler yeniden ölçüldü:
  dino yok her yerde 0; yalnız raptor 2–13; akıllı oyuncu 9–20; yükseltmeli 6–20. Ankara, İstanbul, Şato ve Titan'da düşman canı ayarlandı.

## Cila (Aralık 2026)
- Yükseltme kutlaması (ışık sütunu, kıvılcım, beyaz parlama, yazılar, replik) yalnız ilk 3 yükseltmede ve 4. seviyede; sonrası kısa büyüme + küçük halka.
- Açılışta "En iyi deneyim için telefonu yatay tut" notu (dik ekranda sarı rozet).
- Yeni SVG logo (DINO / DEFENCE, pençe izleri, çatlak yumurta); Dino Kampı gece gökyüzü temalı: büyük yıldız sayacı, ilerleme çubuğu, simgeli kartlar, "Alındı" kurdelesi.
- Piramitler düzeltmesi: tilki artık görünmez gelmiyor (göründükten 2–6 sn sonra yumurta kapıyordu); yumurta kaybında yuvada "-3 🥚 Deve" gibi alanın adı
  yazar, ekran kenarı kırmızı parlar, hırsızın taşıdığı yumurta büyük ve kırmızı halkalı. Piramitler düşman canı ×1,25 (akıllı 14, yükseltmeli 14–15).
- Sıradaki işler: [`IS_LISTESI.md`](IS_LISTESI.md).
