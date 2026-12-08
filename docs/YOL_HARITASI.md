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
