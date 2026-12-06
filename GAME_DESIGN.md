# 🦖 Dino Defence — Oyun Tasarım Dokümanı (GDD v0.5)

> **Mobil öncelikli**, web teknolojisiyle yazılan, ücretli (premium), 10 levelden oluşan, her leveli ~2 dakika süren bir **tower defense** oyunu.
> Kuleler yerine **dinozorlar** yerleştirilir. Dinozorların yuvasına (yumurtalara) saldıran
> **çiftlik hayvanları** (tavuktan bizona) durdurulur.

---

## 0. İçindekiler
1. [Oyun Özeti ve Vizyon](#1-oyun-özeti-ve-vizyon)
   - [1.1 Alınan Kararlar](#11-alınan-kararlar)
   - [1.2 İş Modeli: Ücretli Oyun](#12-i̇ş-modeli-ücretli-oyun)
   - [1.3 Mobil Öncelikli Tasarım](#13-mobil-öncelikli-tasarım)
2. [Çekirdek Oyun Döngüsü](#2-çekirdek-oyun-döngüsü)
3. [Savunmacılar: 8 Dinozor](#3-savunmacılar-8-dinozor)
4. [Saldırganlar: Çiftlik İstilası](#4-saldırganlar-çiftlik-i̇stilası)
5. [Hasar, Hedefleme ve Denge Kuralları](#5-hasar-hedefleme-ve-denge-kuralları)
6. [Level Tasarımları](#6-level-tasarımları)
7. [Arayüz (UI/UX) ve Oyuncu Akışı](#7-arayüz-uiux-ve-oyuncu-akışı)
8. [Görsel Sanat Yönü (Art Direction)](#8-görsel-sanat-yönü-art-direction)
9. [Animasyon Planı](#9-animasyon-planı)
10. [Ses ve Müzik](#10-ses-ve-müzik)
11. [Teknoloji Mimarisi](#11-teknoloji-mimarisi)
12. [Görsel Üretim Otomasyonu (Asset Pipeline)](#12-görsel-üretim-otomasyonu-asset-pipeline)
13. [Yol Haritası ve Sprint Planı](#13-yol-haritası-ve-sprint-planı)
14. [Riskler ve Açık Sorular](#14-riskler-ve-açık-sorular)
15. [Bu Repodaki Dosyalar](#15-bu-repodaki-dosyalar)

---

## 1. Oyun Özeti ve Vizyon

| Başlık | Değer |
|---|---|
| Tür | 2D Tower Defense (slot tabanlı yerleştirme) |
| Platform | **Mobil öncelikli:** iOS + Android mağaza uygulaması (web derlemesi Capacitor ile paketlenir); tarayıcıda ücretsiz Level 1 demosu |
| İş modeli | **Ücretli oyun, 4,99 USD**, tek seferlik; tüm leveller ve modlar dahil. Uygulama içi satın alma, perk satışı ve reklam **yok** |
| Oturum | 10 level × ~2 dk (+ 10 sn hazırlık) → tam oyun ~25-30 dk |
| Hedef kitle | 8+ yaş, casual / mid-core TD oyuncuları |
| Ton | Komik, sevimli ama "oyunlaşmış" kaos: kızgın kaşlı tavuklar, toslayan pachy'ler |
| Kamera | Sabit, hafif eğik üstten (¾ top-down) görünüm, **yatay (landscape) 16:9**, telefon çentiği için güvenli alan payı |
| Benzersiz kanca | Her dinonun kendine has **fiziksel** saldırı mekaniği (kuyruk savurma, ezme, tosla, sudan atlama, dalış) + level başına çevresel olay (trafik ışığı, gelgit, volkan) |

**Hikâye (1 cümle):** Kuluçka mevsimi geldi; ama çiftlik hayvanları "dino yumurtası omleti" efsanesine
inanıp yuvaya akın ediyor. Ormandan şehre, oradan volkan adasına kadar yumurtaları koru!

**Tasarım ilkeleri**
1. **2 dakikada tam bir hikâye:** gerilim eğrisi = hazırlık → ısınma → baskı → final dalgası.
2. **Her dino bir problemi çözer:** her düşmanın bir "sayaç" dinosu vardır (taş-kâğıt-makas).
3. **Okunabilirlik önce gelir:** düşman tipi silüetten, dino menzili tek bakışta anlaşılır.
4. **Dokunmatik dostu:** tüm etkileşim tek parmak; slot tabanlı yerleştirme (serbest yerleştirme yok).

### 1.1 Alınan Kararlar
| Konu | Karar | Sonuç |
|---|---|---|
| Oyun adı | **Dino Defence** | Tüm doküman, galeri ve mağaza sayfası bu adla |
| İş modeli | **4,99 USD ücretli oyun**; tüm leveller ve modlar dahil, perk/IAP satışı yok | Bkz. §1.2 |
| Hedef deneyim | **Mobil öncelikli** | Bkz. §1.3; masaüstü tarayıcı ikincil |
| Animasyon aracı | **DinoRig** (kendi, ücretsiz runtime) + tarayıcıda çalışan **Rig Stüdyosu** editörü; Spine lisansı gerekmez | Bkz. §9.1, §12; repoda çalışır durumda |

### 1.2 İş Modeli: Ücretli Oyun
- **Tek seferlik satın alma** (premium). Oyunun tamamı satın alınınca açılır; **perk, para birimi, enerji ya da reklam satışı yok**.
  Fosil Puanı ve meta-yükseltmeler (§2.2) **yalnızca oynayarak** kazanılır, satılmaz.
- **Dağıtım:**
  1. **App Store + Google Play:** aynı web derlemesi **Capacitor** ile yerel uygulamaya paketlenir. Ücretli uygulama olarak listelenir; ödeme mağazada yapılır, oyun içinde ödeme kodu yok.
  2. **Web demosu (ücretsiz):** Level 1 tarayıcıda oynanır ve sonunda mağaza bağlantısı gösterilir (pazarlama hunisi). Kurulum gerektirmeyen PWA.
  3. (Opsiyonel) itch.io / Steam masaüstü sürümü, daha sonra.
- **Fiyat: 4,99 USD.** Bu fiyata **10 levelin tamamı ve tüm modlar** (Zor mod, meydan okumalar, Sonsuz Ada) çıkışta dahildir; ek ücretli içerik (DLC) yok.
- ⚠️ **İçerik/fiyat dengesi:** 10 level × 2 dk ≈ 22 dk temel içerik 4,99 USD için az kalır. Bu yüzden aşağıdakiler **çıkış sürümünde** yer alır (hiçbiri satılmaz):
  - **Zor mod (Kâbus):** düşman canı +%60, 1 yumurta kaybı = yıldız kaybı.
  - **Meydan okumalar:** level başına 3 kısıt, ör. "sadece etoburlar", "en fazla 5 dino", "yetenek kullanmadan".
  - **Sonsuz Ada modu:** Level 3 haritasında giderek zorlaşan sonsuz dalgalar ve yerel skor tablosu.
  - Çıkıştan sonra **ücretsiz** level güncellemeleri (çöl, buzul vb.).
- **Gizlilik:** reklam/IAP olmadığı için üçüncü parti SDK gerekmez → mağaza gizlilik beyanı sadeleşir, çocuk kitlesi için avantaj. Analitik varsa anonim ve isteğe bağlı.

### 1.3 Mobil Öncelikli Tasarım
| Alan | Kural |
|---|---|
| Yön | Yalnızca **yatay**; dikeyde "telefonu çevir" ekranı |
| Mantıksal çözünürlük | 1280×720, `Scale.FIT` + güvenli alan (çentik/home bar) payları; 19.5:9 ekranlarda harita kenarı süsleme bandıyla uzar, oynanış alanı değişmez |
| Dokunma hedefleri | En az **48×48 dp**; slotlar 64 dp; yerleştirme menüsü ekran altında büyük kart dizisi (parmak menzili) |
| Etkileşim | Dokun = seç/yerleştir · basılı tut = bilgi kartı · iki parmak = yakınlaştır (opsiyonel) · sürükle-bırak yok (yanlış dokunmayı önler) |
| HUD | Köşelerde, güvenli alan içinde; oyun alanının ortası her zaman açık; metin ≥ 14 pt |
| Hedef cihaz | iPhone 11 / 2020 orta segment Android ve üstü → **60 fps**; düşük güç modunda 30 fps seçeneği |
| Bütçe | İlk indirme < 40 MB, doku belleği < 150 MB, draw call < 60, eşzamanlı DinoRig iskeleti ≤ 60 |
| Kalabalık optimizasyonu | Dinolar ve bosslar canlı DinoRig iskeletidir. Kalabalık sürülerde (20+ tavuk/kuzu) animasyonlar **önceden sprite sheet'e pişirilir** (aynı runtime ile otomatik) |
| Yaşam döngüsü | Uygulama arka plana geçince otomatik duraklat (`visibilitychange` / Capacitor `App`); ses ilk dokunuşta açılır |
| Dokunsal geri bildirim | Capacitor Haptics: dino yerleştirme (hafif), Brachio ezmesi ve boss (güçlü); ayarlardan kapatılabilir |
| Kayıt | Capacitor Preferences (yerel) + web'de `localStorage`; iCloud/Google Play Games bulut kaydı sonraki sürümde |
| Oturum | 2 dakikalık level otobüs/kuyruk anına uygun; ortada çıkılırsa dalga başından devam |

---

## 2. Çekirdek Oyun Döngüsü

```
┌─ Hazırlık (10 sn) ─ başlangıç Kehribarı ile dino yerleştir
│
├─ Dalga başlar ─ düşmanlar yol boyunca yuvaya ilerler
│     ├─ Dinolar otomatik saldırır
│     ├─ Öldürülen düşman → Kehribar (💰) düşer (otomatik toplanır)
│     ├─ Oyuncu: yeni dino koy / yükselt / sat / yetenek kullan / çevre etkileşimi
│     └─ Sızan düşman → yuvadan yumurta çalar (❤ azalır)
│
└─ 120. sn: Final dalgası temizlenince → Yıldız puanı (1-3 ⭐) → sonraki level
```

### 2.1 Ekonomi
| Kaynak | Açıklama |
|---|---|
| **Kehribar (💰)** | Tek para birimi. Başlangıç: L1 250, L2 300, L3 350. Düşman ödülleri + dalga bitiş bonusu (+25). |
| **Erken çağırma bonusu** | Sonraki dalgayı erken çağırırsan kalan saniye × 2 💰. (2 dk'yı dolu tutar, usta oyuncuyu ödüllendirir.) |
| **Satış** | Harcananın %70'i iade. |
| **Yumurta (❤)** | 20 yumurta. Düşman tipi kadar yumurta kaybı (tavuk 1 … bizon 10). |

### 2.2 Yıldız Sistemi
- ⭐⭐⭐ = hiç yumurta kaybı yok · ⭐⭐ = ≥15 yumurta · ⭐ = ≥1 yumurta.
- Yıldızlar **Fosil Puanı**'na dönüşür → meta-ilerleme ekranında kalıcı küçük bonuslar
  (ör. "+%10 raptor menzili"). Leveller kısa olduğu için tekrar oynanabilirliği bu sağlar.
  **Fosil Puanı satın alınamaz**, yalnızca oynayarak kazanılır.

### 2.3 Oyuncu Aktif Yetenekleri (2 adet, cooldown'lu)
| Yetenek | Etki | Cooldown |
|---|---|---|
| **Meteor Yağmuru ☄️** | Seçilen alana 150 hasar | 35 sn |
| **Anne Dino Kükremesi 📣** | Tüm düşmanlar 2 sn korkar ve 30px geri kaçar | 50 sn |

### 2.4 2 Dakikalık Tempo Eğrisi (her level için şablon)
```
Yoğunluk
  ▲                                         ███ FİNAL + BOSS
  │                               ████      ███
  │                    ████       ████      ███
  │          ███       ████  ▲olay████      ███
  │   ██     ███       ████       ████      ███
  └───┴──────┴─────────┴──────────┴─────────┴──────► zaman
     10s    30s       50s   60s  70s       95s   120s
   W1 ısınma W2 yeni   W3 baskı  W4 karışık  W5 final
             düşman tanıtımı     (çevre olayı @60s)
```

---

## 3. Savunmacılar: 8 Dinozor

> Sayılar `data/dinos.json` içinde; oyun motoru doğrudan bu dosyayı okur (veri-tabanlı tasarım).

| Dino | Rol | 💰 | Hasar | Hız (sn) | Menzil | Hedef | Slot | Açılış |
|---|---|---|---|---|---|---|---|---|
| **Velociraptor** | Tırnak fırlatır – hızlı menzilli | 60 | 8 | 0.6 | 140 | kara/hava/deniz | kara | L1 |
| **T-Rex** | Isırır – ağır yakın dövüş | 120 | 55 | 1.6 | 70 | kara | kara | L1 |
| **Stegosaurus** | Dikenli kuyruk savurur – 360° alan | 90 | 18 | 1.2 | 75 | kara | kara | L1 |
| **Pachycephalosaurus** | Kafa atar/toslar – kontrol | 100 | 30 | 2.5 | 110 | kara | kara | L1 |
| **Triceratops** | Boynuz atar – delici hat | 140 | 40 | 2.0 | 120 | kara | kara | L2 |
| **Brachiosaurus** | Tepeden ezer – dev alan | 220 | 90 | 3.5 | 160 | kara | büyük 2×2 | L2 |
| **Pteranodon** | Yukarıdan dalış – hava | 130 | 22 | 1.4 | 220 | kara/deniz | çatı/uçurum | L2 |
| **Mosasaurus** | Sudan atlayıp ısırır | 160 | 120 | 3.0 | 150 | deniz/kıyı | su | L3 |

### 3.1 Mekanik Detayları

**🦖 T-Rex — "Isırık"**
- Hedefe doğru eğilip çene kapatır (anticipation 0.25 sn → snap). %25 kritik (×2).
- ≤40 canlı düşmanı (tavuk, kuzu) **tek lokmada yutar** (komik "yutkunma" animasyonu, 0.5 sn bekleme).
- Yükseltme: *Kemik Kıran* (kritik ×2.5) → *Kükreme* (8 sn'de bir 90px alanda 1 sn sersemletme).

**🦎 Velociraptor — "Tırnak Atar"**
- Kollarını savurarak hilal biçimli tırnak mermisi fırlatır (mermi, hafif kavisli yörünge).
- Hava ve deniz hedeflerini de vurabilen tek ucuz dino → L3'te ördeklere karşı ilk savunma.
- Yükseltme: *Çift Pençe* → *Kanatma* (DoT).

**🦕 Stegosaurus — "Dikenli Kuyruk Sallar"**
- Yerinde 360° kuyruk savurma; çember içindeki herkese hasar + 15px geri itme.
- **Yün Kırpma:** koyunun yün kalkanını tek vuruşta yok eder (görsel: yün parçaları saçılır).
- Yükseltme: *Geniş Savuruş* → *Diken Halısı* (yolda yavaşlatıcı diken bölgesi).

**🪖 Pachycephalosaurus — "Kafa Atar / Toslar"**
- Kısa koşu ile hedefe dalar, kubbe kafayla toslar → hedef **yol eğrisi üzerinde** 40px geri gider + 0.6 sn sersem.
- Sonra kendi slotuna geri yürür (bu sırada saldırmaz → zamanlama oyuncu için okunur).
- Yükseltme: *Demir Kafa* → *Domino* (3 düşmana zincir).

**🦏 Triceratops — "Boynuz Atar"**
- Kafa öne doğru hamle; 120px'lik **hat** içindeki tüm düşmanları deler.
- **Zırh Kırma:** 4 sn boyunca zırh −3 → Dana ve Bizon'un doğal sayacı.
- Yükseltme: *Kırık Kalkan* → *Hücum* (12 sn'de bir yolu boydan boya koşar).

**🦒 Brachiosaurus — "Tepeden Ezer"**
- Ön ayağını kaldırıp yere vurur: 80px alan, ekran sarsıntısı, toz bulutu, 2 sn %40 yavaşlatma.
- Sadece **büyük 2×2 slota** konur (her levelde 1 adet) → stratejik merkez seçimi.
- Yükseltme: *Ağır Adım* → *Deprem* (20 sn'de bir harita geneli 25 hasar).

**🪽 Pteranodon — "Yukarıdan Saldırır"**
- Slot etrafında daire çizerek uçar; hedefe dalış yapıp gagalar, tekrar yükselir.
- Hızlı düşmanlara (antilop, kuzu) öncelik verir. Çatı/uçurum slotu gerektirir.
- Yükseltme: *Kaldır-At* (küçük düşmanı kapıp yolun başına bırakır — en "eğlenceli" an) → *Sürü*.

**🌊 Mosasaurus — "Denizden Atlayıp Isırır"** (yalnızca Level 3)
- Su altında gölge olarak bekler; hedef menzile girince **sudan sıçrar**, havada ısırır, sıçratarak dalar.
- Deniz şeritlerine + 40px'lik kıyı bandına saldırır. ≤60 canlı deniz birimini yutar, salı 2 ısırıkta batırır.
- Yükseltme: *Derin Dalış* → *Girdap* (deniz şeridini yavaşlatır).

### 3.2 Hedefleme Modları (her dinoda seçilebilir)
`İlk` (yuvaya en yakın) · `Son` · `En Güçlü` · `En Hızlı` · `Yakın`.
Varsayılan: T-Rex=En Güçlü, Pteranodon=En Hızlı, diğerleri=İlk.

---

## 4. Saldırganlar: Çiftlik İstilası

> Kolaydan zora sıralı (kullanıcı listesi korunarak). Sayılar `data/enemies.json` içinde.

| # | Düşman | ❤ Can | 👟 Hız | 🛡 Zırh | 💰 | 🥚 | Özel yetenek | Sayaç dino |
|---|---|---|---|---|---|---|---|---|
| 1 | **Tavuk** | 30 | 70 | 0 | 4 | 1 | *Kanat Çırpma*: ilk vuruşta 40px ileri sıçrar; 10-20'lik sürü | Stego, Brachio |
| 2 | **Horoz** | 70 | 60 | 0 | 8 | 1 | *Ötüş*: 100px'teki tavuklara +%30 hız | T-Rex (öncelik) |
| 3 | **Hindi** | 160 | 45 | 1 | 12 | 2 | *Kabarma*: <%50 canda 3 sn %40 hasar azaltma | Pachy (sersemletme) |
| 4 | **Koyun** | 220 | 40 | 0 | 14 | 2 | *Yün Kalkanı*: ilk 120 hasarı emer | **Stegosaurus** |
| 5 | **Kuzu** | 90 | 85 | 0 | 6 | 1 | *Sevimlilik*: 60px'teki dinolar −%15 saldırı hızı | Pteranodon, Raptor |
| 6 | **Dana** | 480 | 35 | 3 | 25 | 3 | *Sağlam*: geri itme bağışıklığı | **Triceratops** |
| 7 | **Antilop** | 200 | 110 | 1 | 18 | 2 | *Sıçrama*: mermilerden %30 kaçınma, 60px atlama | Brachio (alan), Ptera |
| 8 | **Bizon** | 2200 | 30→90 | 6 | 120 | 10 | *İzdiham*: 8 sn'de bir 2 sn hız patlaması | Trike + T-Rex |
| D1 | **Korsan Ördek** 🌊 | 60 | 65 | 0 | 6 | 1 | Deniz şeridinde yüzer | **Mosasaurus**, Raptor |
| D2 | **Sal** 🌊 | 400 | 30 | 2 | 20 | 0 | Kıyıda 4 koyun/kuzu indirir; batarsa yolcular ıslak yüzer | **Mosasaurus** |
| A1 | **Tiftik Keçisi** ❄️ | 140 | 42 | 1 | 14 | 2 | *Tiftik*: 150 hasarı emen yün, 2 sn vurulmazsa saniyede 15 yeniden uzar; ayazdan etkilenmez | **Stegosaurus** |
| B1 | **Saltanat Kayığı** 🚣 | 520 | 26 | 1 | 35 | 0 | Deniz kapısına yanaşır, 4 yolcu (koyun, kuzu, hindi, kuzu) indirir; yolcular rıhtım boyunca bahçeye dolaşır | **Mosasaurus** |
| İ1 | **Vapur** ⛴️ | 650 | 24 | 2 | 40 | 0 | Üsküdar iskelesinde 4 yolcu (kuzu, tiftik, koyun, kuzu) indirir; batarsa yolcular yüzer | **Mosasaurus** |

**Bosslar / mini-bosslar**
| Level | Boss | Mekanik |
|---|---|---|
| L1 | **Dev Horoz** (900 ❤) | Ötüşüyle 3 sn'de bir 2 tavuk çağırır. |
| L2 | **Rodeo Dana** (1800 ❤, zırh 5) | Sırtında kovboy kuzu; %50 canda kuzu atlar ve ayrı koşar. |
| L3 | **Kaptan Bizon** (6000 ❤) | Feribotla gelir; feribot kıyıya yanaşana kadar dokunulmaz (yalnız Mosasaurus vurabilir), sonra 4 dana indirir ve kendisi iner. |
| L4 | **Dev Tiftik** (1500 ❤, zırh 3) | Kocaman tiftik: 400 hasarlık yün, saniyede 40 yeniden uzar; ayaza dayanıklı. Stego + Trike gerekir. |
| L6 | **Sultan Koçu** (1250 ❤, zırh 4) | Altın yapağılı koç: 240 yün, 8 sn'de bir "TOS!" diyerek koşar. Mabeyn kapısını kapatıp Stego + Trike ile karşıla. |
| L5 | **Boğaz Mandası** (1700 ❤, zırh 5) | Boğaz'ı yüzerek geçer, Üsküdar iskelesinden karaya çıkar. Suda Mosasaurus, karada Triceratops. |

**Okunabilirlik kuralları:** her düşman sola (yuvaya doğru) bakar; tier arttıkça silüet büyür ve renk
koyulaşır (beyaz tavuk → koyu kahve bizon). Zırhlı düşmanlarda can barının yanında 🛡 ikonu.

---

## 5. Hasar, Hedefleme ve Denge Kuralları

- **Hasar formülü:** `etkinHasar = max(1, hasar − zırh) × kritik × debuff` (zırh düz azaltma → çok vuruşlu raptor zırha karşı zayıf, kasıtlı).
- **Katmanlar:** `kara`, `hava` (henüz düşman yok; ileriye dönük), `deniz`, `kiyi` (deniz şeridine 40px komşu kara).
- **Can ölçekleme:** `can × (1 + 0.15 × (level−1))` + dalga içi `+%5/dalga`.
- **DPS bütçesi:** her levelin toplam düşman canı ≈ başlangıç 💰 + beklenen gelirle alınabilecek DPS × 120 sn × 0.8 (oyuncuya %20 hata payı).
- **Denge aracı:** `tools/` altına headless simülatör (aynı oyun mantığı, render yok) → her levelde
  "rastgele mantıklı oyuncu" botlarıyla 1000 oyun → kazanma oranı hedefi: L1 %95, L2 %75, L3 %55 (3⭐ ~%20).

---

## 6. Level Tasarımları

> Yerleşim şemaları: `art/levels/*.svg` (galeri sayfasında da görülebilir).
> Lejant: 🟡 kara slotu · 🔵 M su slotu · 🟣 P çatı/uçurum slotu · 🟠 B/★ büyük 2×2 slot.

### 6.1 Level 1 — Balta Girmemiş Orman 🌳 (öğretici)

**Atmosfer:** sabah sisi, dev eğreltiotları, güneş huzmeleri (god-rays), kuş sesleri, ortada akan
nehir. Paralaks katmanlar: uzak dağ → ağaç taçları → yol → ön planda yapraklar (hafif sallanır).

**Yerleşim:**
- 2 giriş: **A – Çiftlik Yolu** (üst) ve **B – Patika** (alt); haritanın 1/3'ünde birleşir.
- Nehri **Kütük Köprü**'den geçer (dar boğaz → Stego için ideal).
- 8 kara slotu + 1 gizli büyük slot (★).
- Yuva haritanın sağında, bir ağaç kovuğunun önünde.

**Özel mekanik — Devrik Ağaç:** 50 💰 karşılığı tıklanınca ağaç yuvarlanıp kaldırılır, yolun yanında **★ büyük slot** açılır
(L1'de Brachio yok → öğretici: büyük slotları L2'ye hazırlar; L1'de herhangi bir dino 2× menzil bonusu alır).
**Bonus:** Meyve ağaçları — dokunulunca 10 💰 (60 sn'de bir), dikkat dağıtıcı mikro-ödül.

**Açık dinolar:** Raptor, T-Rex, Stego, Pachy · **Düşmanlar:** Tavuk, Horoz, Hindi, Koyun

| Zaman | Dalga | İçerik | Öğretilen |
|---|---|---|---|
| 0-10s | Hazırlık | 250 💰, rehber balon "Boş yuvaya dokun" | yerleştirme |
| 10-30s | W1 | 12 tavuk (A) | otomatik saldırı, ödül |
| 30-50s | W2 | 8 tavuk + 3 horoz (A, B) | ikinci yol, öncelik |
| 50-70s | W3 | 10 tavuk + 4 hindi (B) | yükseltme |
| 70-95s | W4 | 10 tavuk + 2 horoz + 4 koyun (A+B) | Stego ile yün kırpma |
| 95-120s | W5 Final "Kümes İsyanı" | 16 tavuk + 3 hindi + 4 koyun + **Dev Horoz** | aktif yetenekler |

**Prototip denge ölçümü** (hızlandırılmış simülasyon, strateji başına 3 oyun): dino koymayan oyuncu 46. sn'de kaybeder. Yalnızca raptor koyan 6–7 yumurtayla, karışık dino koyup yükselten 11–14 yumurtayla kazanır. Meteor, kükreme ve devrik ağacı da kullanan oyuncu 12–20 yumurta kurtarır; üç yıldız ustalık ister. Level ~2 dk 9 sn sürer. (Ortak motora geçişte Dev Horoz geri itmeye bağışık oldu; ölçüm 12–14 yumurtaya indi.)

### 6.2 Level 2 — Londra 🇬🇧 (çoklu yol + çevre etkileşimi)

**Atmosfer:** gün batımından geceye geçen Londra. **Big Ben** ve Westminster Sarayı, Thames kıyısında **London Eye**, kırmızı çift katlı otobüsler, siyah taksiler, kırmızı telefon kulübeleri, zebra geçitleri, St James's Park; geniş ekranda sağ kenarda Thames ve **Tower Bridge**. Metro girişleri Londra metrosunun yuvarlak tabelasıyla (Tube) gösterilir. (İlk sürümdeki adı "Metropol"; yollar, slotlar, trafik ışıkları, metro ve dalgalar aynen korundu, yalnızca görünüm Londra oldu.)
**60. saniyede gece olur:** sokak lambaları yanar, dino göz parlamaları belirir (sadece görsel + müzik değişimi).
Yuva: Londra **Doğa Tarihi Müzesi**'nin (terakota cephe, ikiz kuleler) bahçesinde (dino iskeletleri arasında — görsel espri).

**Yerleşim:**
- **A – Çiftlik Kamyonu** (sol cadde; kamyonun arka kapağı açılır, hayvanlar döker) ve **B – Otoyol** (üst).
- Yollar kavşakta birleşir; ızgara şehir blokları arasında keskin 90° dönüşler (Trike hat saldırısı için uzun düzlükler).
- 8 kara slotu (kaldırım), 3 **çatı slotu (P)** sadece Pteranodon, 1 **Park (B)** büyük slotu → Brachio (parkta görüş açık: menzil ×1,2).
- Rota A batıdan girer, iki keskin dönüşle müze bahçesine iner; Rota B kuzeyden iner ve ikinci kavşakta A'ya katılır.

**Özel mekanikler:**
1. **Trafik Işığı 🚦:** tıkla → 3 sn kırmızı, o kavşaktaki düşmanlar durur. Cooldown 15 sn. (2 adet)
2. **Metro Tüneli 🚇:** bazı düşmanlar "M" girişinde kaybolur, 3 sn sonra 2. "M"den çıkar (kısayol!).
   Oyuncu tünel çıkışına savunma kurmayı öğrenir. Çıkışta 1 sn "sersem" (göz kamaşması).
3. **Kalabalık NPC'ler:** kaldırımda kaçışan insanlar (görsel canlılık, oyuna etkisiz).

**Açık dinolar:** +Triceratops, +Brachiosaurus, +Pteranodon · **Yeni düşmanlar:** Kuzu, Dana, Antilop

**Yeni düşman davranışları (oynanabilir sürümde):** Kuzu → 60 birim içindeki dinolar %15 yavaş saldırır (kalp efekti). Dana → geri itilemez, zırh 3. Antilop → 7 sn'de bir 40 birim sıçrar, tırnakların %30'undan kaçar. **Rodeo Dana** (boss: 1500 can, zırh 4, 8 yumurta) canı yarıya inince sırtındaki kovboy kuzu hızlanmış olarak atlar ("YİİHAA!").
**Yeni dino davranışları:** Triceratops → hedef doğrultusunda menzil boyunca delici hat; vurduklarının zırhını 4 sn −3 (Sv2: −5) kırar; Sv3 12 sn'de bir hücum. Brachiosaurus → hedefte 80 (Sv2: 110) yarıçaplı ezme, %40 yavaşlatma, ekran sarsıntısı; Sv3 20 sn'de bir tüm haritaya deprem. Pteranodon → çatıdan hedefe dalıp döner, varsayılan hedef "en hızlı"; Sv2 küçük hayvanları 150 birim geri taşır, Sv3 ikinci hedef.

| Zaman | Dalga | İçerik (oynanabilir sürüm, denge sonrası) |
|---|---|---|
| 0-12s | Hazırlık | 400 💰 (L2 düşman canı ×0,85) |
| 12-32s | W1 | 10 tavuk + 4 kuzu (A) |
| 32-52s | W2 | 3 hindi + 2 koyun (A) + 3 antilop (B) |
| 52-72s | W3 | 2 dana + 8 kuzu (A, kuzuların yarısı metroya girer) |
| 60s | 🌙 Gece olayı | ekran kararır, sokak lambaları ve vitrinler yanar |
| 72-95s | W4 | 3 antilop (B) + 2 dana (A, metro) + 4 koyun (A) |
| 95s+ | W5 Final "Rodeo!" | 8 kuzu + 4 antilop + 4 koyun + 2 dana + **Rodeo Dana** |

**Prototip denge ölçümü** (strateji başına 3 oyun): dino koymayan oyuncu 48. sn'de kaybeder. Yalnızca raptor koyan oyuncu çoğunlukla 3–5 yumurtayla zar zor kazanır ya da kaybeder (antiloplar ve danalar yeni dinoları gerektirir). Trike + Ptera + Stego + Brachio karması 5–15, trafik ışığı ve yetenekleri de kullanan oyuncu 13–18 yumurta kurtarır. Level ~2 dk 15 sn sürer.
İlk tasarımdaki dalgalar (W1 6 kuzu, W4 6 antilop + 4 dana + 8 koyun, 20 karışık final) her stratejide 80. saniyeden önce kaybettirdiği için hafifletildi. Antilop hızı 110→75, canı 200→130; kuzu hızı 85→70; dana canı 480→380 (`data/enemies.json`).

### 6.3 Level 3 — Volkan Adası 🌋 (deniz + kara, dinamik harita)

**Atmosfer:** turkuaz deniz, beyaz kum, palmiyeler, ortada tüten volkan; adanın tepesinde antik
taş **Tapınak Yuva**. Su shader'ı (dalga kaydırma), köpük, martılar.

**Yerleşim:**
- **3 deniz rotası:** Sal rotası (batı), Feribot iskelesi (güney), Ördek filosu (kuzeydoğu).
- Deniz birimleri kıyıya ulaşınca **karaya çıkar** ve kara yolundan devam eder (sal yolcuları iner).
- 4 **su slotu (M)** → Mosasaurus. 8 kara, 1 uçurum (P), 1 büyük (B).

**Özel mekanikler:**
1. **Gelgit (60. sn) 🌊:** su çekilir → batıda **kum yolu** belirir, yeni bir kara rotası açılır
   (kara düşmanları kısayoldan gelir). Uyarı: 5 sn önce ekran kenarında dalga ikonu.
   Aynı anda 1 su slotu karaya dönüşür (orada Mosasaurus varsa otomatik başka su slotuna yüzer).
2. **Volkan (90. sn) 🌋:** 3 lav bombası rastgele yol noktalarına düşer (gölgesi 2 sn önce görünür):
   düşmanlara 200 hasar, **dinolara zarar vermez** ama o slotu 5 sn "sıcak" yapar (yerleştirme yok).
   Oyuncu yeteneği ile birleşince büyük kombo anı.
3. **Islak Düşmanlar:** batan saldan düşen hayvanlar yüzerek kıyıya gider (−%30 hız), Mosasaurus için kolay av.

**Açık dinolar:** tüm 8 · **Düşmanlar:** tüm kara + Korsan Ördek + Sal + Kaptan Bizon

**Oynanabilir sürümde uygulananlar:**
- **Harita:** Tapınak yuva adanın kuzeybatısında; ana patika adayı volkanın çevresinde dolanarak yuvaya çıkar (~900 birim). Sal rotası batıdan, feribot güneyden (iskelenin ucuna yanaşır, yolcular iskeleden yürür), ördek filosu doğu kıyısı boyunca gelir; hepsi ana patikaya katılır.
- **Deniz katmanı:** Rotaların iniş noktasına kadarki kısmı denizdir. Sudaki hayvanlara yalnız Raptor, Pteranodon ve Mosasaurus yetişir. Yüzmeyen hayvanlar suda %30 yavaştır.
- **Mosasaurus:** yalnız 4 su yuvasına konur; denizdeki ve kıyıya yeni çıkmış (ilk 60 birim) hayvanlara sıçrayıp ısırır. ≤60 canlı deniz birimini tek ısırıkta yutar, sallara 1,7 kat hasar verir. Sv2 menzil 200, Sv3 girdap (sudakileri 3 sn %60 yavaşlatır). Fiyat 160→140.
- **Sal / Feribot:** sal kıyıya varınca 4 yolcu (kuzu, koyun) indirir; denizde batırılırsa yolcular suda yüzerek gelir (Mosasaurus'a kolay av). Feribot (900 can, zırh 3) Kaptan Bizon + 2 dana taşır.
- **Bizon:** 8 sn'de bir 2 sn izdiham (hız 90); sersemletme yarı sürer. **Kaptan Bizon** (boss): 1500 can, zırh 5, 6 yumurta.
- **Gelgit (60. sn):** 5 sn önce uyarı; batıda kum dili ve kum yolu belirir, 4. ve 5. dalganın bir kısmı bu yoldan gelir. Kum dilindeki su yuvası karaya döner; üzerindeki Mosasaurus boş bir su yuvasına yüzer, yoksa parası iade edilir.
- **Volkan (90. ve 110. sn):** 3 lav bombası; düşeceği yerde 2 sn önce gölge belirir. 40 birim içindeki hayvanlara 200 hasar; boş yuvaları 5 sn kızdırır (yerleştirme yok), dinolara zarar vermez.

| Zaman | Dalga | İçerik (oynanabilir sürüm, denge sonrası) |
|---|---|---|
| 0-12s | Hazırlık | 450 💰 (L3 düşman canı ×0,95) |
| 12-32s | W1 | 8 korsan ördek (doğu, deniz) + 8 tavuk (güney iskele) |
| 32-52s | W2 | 2 sal (batı, 8 yolcu) + 3 antilop (güney) |
| 52-72s | W3 | 6 ördek + 2 dana (batı) + 5 hindi (güney) · 60s **Gelgit** |
| 72-97s | W4 | 2 sal + 1 bizon + 6 kuzu (kum yolu) · 90s **Volkan** |
| 97s+ | W5 Final "Kaptan Bizon!" | Feribot (Kaptan Bizon + 2 dana) + 2 dana + 6 ördek + 4 kuzu · 110s ikinci volkan |

**Prototip denge ölçümü** (strateji başına 3 oyun): dino koymayan oyuncu 48. sn'de kaybeder. Yalnız kara dinoları koyan oyuncu 10–14, Mosasaurus'lu karma 7–11, Brachio + Mosasaurus + yetenek kullanan oyuncu 9–13 yumurtayla kazanır. Kaptan Bizon'u durdurmak (feribotu denizde batırmak ya da meteor + kükreme ile karşılamak) üç yıldızın anahtarıdır. Level ~2 dk 5 sn sürer.
İlk denemede yollar çok kısaydı (~330 birim; hayvanlar yuvaya 5 sn'de varıyordu); harita, patika volkanı dolaşacak şekilde yeniden çizildi. Bizon değerleri 2200 can / zırh 6 / 10 yumurta → 1100 / 4 / 4 (`data/enemies.json`).

---|---|---|
| 0-10s | Hazırlık | 350 💰 |
| 10-30s | W1 | 10 korsan ördek (deniz) + 8 tavuk (iskele) |
| 30-50s | W2 | 2 sal (8 yolcu) + 4 antilop |
| 50-70s | W3 | 6 ördek + 3 dana + 6 hindi · **60s Gelgit** |
| 70-95s | W4 | 3 sal + 2 bizon (kum yolundan) + 10 kuzu · **90s Volkan** |
| 95-120s | W5 Final "Kaptan Bizon" | Feribot + 4 dana + ördek filosu |

### 6.4 Level 4 — Ankara 🇹🇷 (başkent: Anıtkabir, Atakule, Kızılay, ayaz)

**Atmosfer:** gri-bej başkent sokakları, kışa dönen bir gün. Sol üstte **Anıtkabir** (sütunlu Aslanlı Yol ve
Tören Meydanı ile parkı), altta **Atakule**, ortada **Kızılay/Güvenpark**, sağda kuğulu **Kuğulu Park**.
Yuva Kuğulu Park'ın yanında.

**Saygı kuralı:** Anıtkabir yalnızca fon olarak çizilir: üzerinde yol, dino yuvası ya da patlama efekti yoktur;
hayvanlar onun önündeki caddeden geçer. (Aynı kural L5'teki camiler için de geçerlidir.)

**Yerleşim:** Rota A batıdan girer, Kızılay'da iki kez kıvrılıp yuvaya iner (~830 birim); Rota B kuzeydoğudan
iner ve Kızılay kavşağında A'ya katılır. 8 kara, 2 çatı, 1 büyük (Güvenpark, Brachio) yuva +
**Atakule seyir terası** (çatı yuvası, menzil ×1,4 — Pteranodon için).

**Mekanikler (L2 üzerine):**
1. **🚦 Kızılay trafik ışıkları** (2 adet) ve **🚇 Ankaray** metro kısayolu — L2'deki gibi.
2. **❄️ Ayaz (60. sn):** kar yağmaya başlar; tüm hayvanlar %20 yavaşlar — **tiftik keçileri hariç**.
3. **🐐 Tiftik keçisi:** koyunun yün kalkanı, ama 2 sn vurulmazsa yeniden uzar. Sürekli baskı + Stegosaurus kırpması ister.
4. **Boss "Dev Tiftik!"** — 400 yünlü, zırh 3, yünü hızla yenilenen dev keçi.

**Açık dinolar:** Mosasaurus hariç 7 dino (denizi yok).

| Zaman | Dalga | İçerik (oynanabilir sürüm, denge sonrası) |
|---|---|---|
| 0-12s | Hazırlık | 420 💰 (düşman canı ×0,9) |
| 12-32s | W1 | 8 tavuk (A) + 6 kuzu (B) |
| 32-52s | W2 | 3 tiftik (A) + 3 hindi + 3 antilop (B) |
| 52-72s | W3 | 2 dana (A, metro) + 8 kuzu (B) + 3 tiftik (A) · 60s **Ayaz** |
| 72-97s | W4 | 3 antilop (B) + 2 dana (A, metro) + 4 tiftik (A) + 1 bizon (B) |
| 97s+ | W5 Final "Dev Tiftik!" | 4 tiftik + 6 kuzu + 2 dana + 3 antilop + **Dev Tiftik** |

**Prototip denge ölçümü:** dino koymayan oyuncu 49. sn'de kaybeder; yalnız raptor koyan oyuncu kaybeder
(tiftik yünü ve danalar Stego/Trike ister); Trike + Ptera (Atakule) + Stego + Brachio karması 9–13,
trafik ışıklarını ve yetenekleri de kullanan oyuncu 20 yumurtayla kazanır. Level ~2 dk 15 sn.

### 6.5 Level 5 — İstanbul 🌉 (Boğaz, köprü, vapur)

**Atmosfer:** gün batımından geceye dönen İstanbul. Ortadan **Boğaz** akar; üstünde **15 Temmuz Şehitler Köprüsü**,
Avrupa yakasında büyük **cami** (kubbe + 4 minare), **Ortaköy Camii**, **Galata Kulesi**; denizde **Kız Kulesi**,
Karaköy ve Üsküdar iskeleleri, Çamlıca parkı, simitçi tezgâhları. **70. sn'de gece** (köprü ve minare ışıkları yanar).

**Yerleşim:** Rota A Anadolu yakasından girer, **köprüden** Boğaz'ı geçer, Avrupa yakasında kıvrılarak yuvaya iner
(~880 birim). Rota B batıdan gelip köprü çıkışında katılır. **Vapur rotası (V)** güneyden Boğaz'a girer,
Üsküdar iskelesine yanaşır; **ördek rotası (D)** kuzeyden Boğaz boyunca iner ve Karaköy'den karaya çıkar.
8 kara, 1 büyük, 3 **Boğaz su yuvası** (Mosasaurus) + **Galata Kulesi** (çatı yuvası, menzil ×1,4).

**Mekanikler (L2 + L3 üzerine):**
1. **🚧 Köprü bariyeri:** dokununca köprüdeki herkes 4 sn durur (geniş alan, bekleme 18 sn). Yanında bir trafik ışığı daha var.
2. **🥯 Simitçi:** iki tezgâha dokun → +10 💰, 60 sn sonra yeni simit (L1'in meyve ağacının şehir hali).
3. **⛴️ Vapur:** L3'teki sal/feribot mantığı; batırılırsa yolcular Boğaz'da yüzer.
4. **🌊 Deniz katmanı:** sudaki hayvanlara yalnız Raptor, Pteranodon ve Mosasaurus yetişir.
5. **Boss "Boğaz Mandası!"** — Boğaz'ı yüzerek geçen zırhlı manda.

**Açık dinolar:** tüm 8.

| Zaman | Dalga | İçerik (oynanabilir sürüm, denge sonrası) |
|---|---|---|
| 0-12s | Hazırlık | 500 💰 (düşman canı ×0,82) |
| 12-34s | W1 | 8 tavuk (A, köprüden) + 6 ördek (D, Boğaz) |
| 34-56s | W2 | 1 vapur (4 yolcu) + 2 antilop (A) + 3 hindi (B) |
| 56-76s | W3 | 5 kuzu (B) + 2 dana (A) + 5 ördek (D) + 2 tiftik (A) · 70s **Gece** |
| 76-100s | W4 | 2 vapur + 3 antilop + 2 dana (B) + 1 bizon (A) |
| 100s+ | W5 Final "Boğaz Mandası!" | **Boğaz Mandası** + 2 dana + 5 ördek + 3 tiftik + 4 kuzu |

**Prototip denge ölçümü:** dino koymayan oyuncu 49. sn'de kaybeder; yalnız raptor koyan oyuncu ~8, Mosasaurus'lu
karma 6, köprü bariyeri ve yetenekleri de kullanan oyuncu ~14 yumurtayla kazanır (son level, bilerek en zoru).
İlk sürüm (450 💰, can ×0,95, daha kalabalık W2-W3) her stratejide 80-100. sn'de kaybettirdiği için hafifletildi.

### 6.6 Level 6 — Beylerbeyi Sarayı 🏛️ (saray odaları, teras bahçeler, Boğaz)

**Gerçek yapıdan alınanlar** (araştırma: TDV İslâm Ansiklopedisi, Archnet, İstanbul Tarihi):
Sultan Abdülaziz için 1861-65'te Boğaz'ın Anadolu yakasında yaptırılan yazlık ve misafir sarayı. Güneyde devlet işlerinin
görüldüğü **Mabeyn**, kuzeyde aile bölümü **Harem**; ikisini ortadaki **Havuzlu Salon** birleştirir. Salonun ortasında
**deniz suyuyla beslenen oval havuz ve yunuslu fıskiye** vardır. Odalar koridorsuz, birbirine açılır; zeminlerde serinlik
için **Mısır hasırı**, tavanlarda **Bohemya kristali avizeler**, yerlerde **Hereke halıları**. Saray yamaçtan kıyıya inen
**kademeli teras bahçeler** içindedir: istinat duvarına gömülü **Mermer (Serdab) Köşk**, üst terasta büyük havuzun karşısında
**Sarı Köşk**, Osmanlı saraylarında ayakta kalan tek ahır yapısı **Has Ahır**. Kıyıda **iki deniz kapısı** ve çadır çatılı
**iki deniz köşkü** (Harem ve Selamlık) bulunur; 15 Temmuz Şehitler Köprüsü'nün Anadolu ayağı sarayın hemen yanından geçer.

**Harita:** deniz altta, rıhtım ve deniz köşkleri; ortada sarayın kesit planı (Harem — Havuzlu Salon — Mabeyn,
odalar ve kapılar Hereke halısı koşularıyla); üstte iki istinat duvarıyla ayrılmış teras bahçeler; solda Has Ahır,
sağda köprü. **Yuva Havuzlu Salon'da, havuzun önünde.**

**Rotalar:** A — Harem bahçe kapısından (üst teras → merdivenler → Harem kapısı → Harem odaları, ~950 birim);
B — Mabeyn tarafından (Mermer Köşk'ün yanından → Mabeyn kapısı → Mabeyn odaları, ~820 birim);
K — Saltanat kayıkları Harem deniz kapısına yanaşır, yolcular rıhtım boyunca yürüyüp bahçeden A'ya katılır;
D — korsan ördekler Mabeyn deniz kapısından çıkar, rıhtımdan dolaşıp B'ye katılır.

**Mekanikler (önceki levellerin üzerine):**
1. **🌊 Havuzlu Salon havuzu (yeni):** deniz suyuyla dolu havuz bir su yuvasıdır; buradaki Mosasaurus **karadaki hayvanlara da** sıçrar (menzil ×0,85). Yuvanın son savunması.
2. **🚪 Saray kapıları (L2 trafik ışığının saray hali):** Harem ve Mabeyn kapılarına dokun → 4 sn kapanır, önündekiler bekler (bekleme 16 sn).
3. **🐎 Has Ahır (yeni):** ahıra dokun → atlar bahçe yollarında dörtnala koşar: bahçedeki hayvanlara 20 hasar, 1,4 sn sersemletme, küçükleri 50 birim geri iter (boss 0,6 sn). İlk kullanım 15. sn, bekleme 30 sn.
4. **✨ Avizeler (70. sn, L2 gecesinin saray hali):** akşam olur, Bohemya kristali avizeler yanar: **saray içindeki yuvalardaki** dinolar (Harem, Mabeyn, havuz) %25 hızlı saldırır.
5. **Teras yuvaları:** Mermer Köşk (büyük yuva, menzil ×1,1), iki deniz köşkü çatısı (Pteranodon, menzil ×1,3), rıhtımda 3 kara, denizde 2 su yuvası.
6. **🟦 Mavi Salon (eklendi):** Havuzlu Salon'un hemen üstündeki kat; kesitte mavi-altın galeri ve iki yana bakan eyvanlar olarak çizilir. Eyvan bir çatı yuvasıdır: Pteranodon menzil ×1,4 ve saray içi sayıldığı için akşam avizelerinden de güç alır.
7. **🪜 Merdivenler (eklendi):** Harem Binek Salonu'nun iki ucunda bahçelere çıkan merdivenler (kapı önleri), teras istinat duvarlarındaki taş merdivenler ve rıhtımdan bahçeye çıkış basamakları. Basamaklarda hayvanlar %40 yavaşlar; yanındaki yuvalar daha verimlidir.
8. **🖼️ Tablolar (eklendi):** Harem ve Mabeyn'in duvarlarında altın çerçeveli Boğaz manzaraları. Dokununca 48 birim içindeki hayvanlar 3 sn hayran kalıp durur (bekleme 20 sn). Not: Beylerbeyi'ne özgü tablo listesi bulunamadı; Ayvazovski'nin Abdülaziz için çok sayıda Boğaz manzarası yaptığı biliniyor, tablolar genel "Boğaz manzarası" olarak çizildi.
9. **Boss "Sultan Koçu!"** — Mabeyn kapısından girer; kapıyı tam önünde kapatmak en etkili hamledir.

**Saygı kuralı:** saray bir müze; dinolar odaları korur, hiçbir şey yıkılmaz ya da yanmaz.

| Zaman | Dalga | İçerik (oynanabilir sürüm, denge sonrası) |
|---|---|---|
| 0-12s | Hazırlık | 480 💰 (düşman canı ×0,8) |
| 12-32s | W1 | 8 tavuk (A) + 6 kuzu (B) |
| 32-52s | W2 | 6 ördek (D) + 3 hindi (A) + 2 antilop (B) |
| 52-72s | W3 | 1 saltanat kayığı (4 yolcu) + 2 dana (B) + 3 tiftik (A) · 70s **Avizeler** |
| 72-97s | W4 | 2 kayık + 3 antilop (A) + 2 dana (B) + 1 bizon (A) |
| 97s+ | W5 Final "Sultan Koçu!" | 6 ördek + 2 dana + 3 tiftik + 5 kuzu + **Sultan Koçu** |

**Prototip denge ölçümü:** dino koymayan oyuncu 45. sn'de kaybeder; denize hiç dino koymayan (yalnız kara) oyuncu kaybeder;
yalnız raptor 10, Mosasaurus'lu karma 7–8, kapıları, tabloları ve atları kullanan oyuncu 14–16 yumurtayla kazanır.
İlk sürümde kayık yolcuları rıhtımdan yuvaya ~140 birimde vardığı için her strateji kaybediyordu; yolcular artık rıhtım
boyunca sarayın yanından dolaşıp bahçe kapısından girer. Sultan Koçu 1500 → 1250 can, 300 → 240 yün.

---

### 6.7 Level 7 — Güneş Koyu 🏖️ (kumsal, cankurtaran, büyük dalgalar)

**Atmosfer:** güneşli tatil koyu: üstte renkli plaj kulübeleri ve palmiyeli taş promenat, ortada kumsal (şemsiyeler, havlular, deniz kabukları), altta şamandıralı deniz ve yelkenliler. Yuva dev bir **kumdan kalenin** önünde.

**Yerleşim:** A (batı promenat) ve B (doğu promenat) kumsalda zikzak çizen ahşap iskele yollarıyla kaleye iner. S ve D deniz rotaları: ördekler ve **deniz bisikletleri** kıyıya yanaşır, kumsal boyunca yürür. 8 kara, 1 büyük (kalenin önü), 3 su (deniz) ve 2 çatı (**cankurtaran kuleleri**, menzil ×1,3) yuvası.

**Mekanikler:**
1. **Cankurtaran bayrağı 🚩** (2 adet): dokununca düdük çalar, kıyıya yanaşanlar 3 sn durur (bekleme 16 sn).
2. **Büyük dalga 🌊:** 40. sn'den itibaren her 28 sn'de bir dalga kumsala vurur: kumsaldaki (boss olmayan) hayvanlar 30 birim geri itilir ve 1 sn sersemler.
3. **Kum merdivenleri:** iskelenin kuma indiği yerlerde hayvanlar %40 yavaşlar.
4. **Dondurma arabası 🍦** (2 adet): dokununca +10 kehribar, 60 sn'de bir dolar.

**Yeni düşmanlar:** Deniz Bisikleti (sal türü, 2 yolcu: kuzu + koyun) · **Dev Lastik Ördek** (boss: 1300 can, yüzer, 5 sn'de bir 2 yavru ördek çağırır).

| Zaman | Dalga | İçerik |
|---|---|---|
| 0-12s | Hazırlık | 600 💰 (can ×0,58) |
| 12s | W1 | 6 tavuk (A) + 4 ördek (S) |
| 34s | W2 | 4 kuzu (B) + deniz bisikleti (D) + 2 hindi (A) |
| 54s | W3 | 5 ördek (D) + 2 dana (A) + 2 antilop (B) |
| 74s | W4 | 2 deniz bisikleti (S) + 3 koyun + 2 dana (B) + bizon (A) |
| 96s | W5 "Dev Lastik Ördek!" | 5 ördek + 4 kuzu + 2 dana + 2 antilop + **Dev Lastik Ördek** |

**Denge (bot):** dino koymayan 60. sn'de kaybeder; yalnız raptor 6, karışık 13, yetenekleri kullanan 11 yumurta. İlk sürümde yollar kısa olduğu için her strateji kaybediyordu; yollar kumsalda zikzak yapacak şekilde uzatıldı, salların yerine 2 yolculu deniz bisikleti kondu.

### 6.8 Level 8 — Karlı Zirve 🏔️ (dağ patikası, teleferik, çığ, tipi)

**Atmosfer:** altta çam ormanı ve çayır, ortada kayalık eğimler ve buzul gölü, üstte karlı yamaçlar; yuva zirvedeki **dağ kulübesinde** (bacası tüter, kırmızı bayrak). Kardan adam, karlı kayalıklar.

**Yerleşim:** A ve B patikaları iki yandan **serpantin** (zikzak) çizerek zirveye çıkar ve son düzlükte birleşir. 9 kara yuvası, 1 büyük (**Yayla**, ×1,1), 2 çatı (**Kayalık**, ×1,3). Su yok (Mosasaurus bu bölümde yok).

**Mekanikler:**
1. **Çığ 🏔️** (2 kar saçağı): dokununca çığ kopar; işaretli bölgedeki hayvanlara 70 hasar, 50 birim geri itme, 1,5 sn sersemletme.
2. **Teleferik 🚡:** A'daki bazı hayvanlar alt istasyonda kabine biner, 3 sn sonra üst istasyonda iner (metronun dağ hâli; kabin kablo boyunca gider).
3. **Buzlu yokuşlar:** dik patika parçalarında %40 yavaşlama.
4. **Tipi ❄️ (55. sn):** hayvanlar %20 yavaş (dağ keçisi, tiftik ve yak etkilenmez).

**Yeni düşmanlar:** **Dağ Keçisi** (170 can, 6 sn'de bir 50 birim sıçrar, kara dayanıklı) · **Dağ Yakı** (boss: 1500 can, zırh 4, 300 yün + hızlı yeniden uzama, izdiham "HÖRR!").

| Zaman | Dalga | İçerik |
|---|---|---|
| 0-12s | Hazırlık | 520 💰 (can ×0,72) |
| 12s | W1 | 6 kuzu (A) + 3 tiftik (B) |
| 32s | W2 | 3 dağ keçisi (A) + 4 koyun (B) + 3 hindi (A) |
| 52s | W3 | 2 dana (B) + 4 tiftik (A, yarısı teleferik) + 6 kuzu (B) |
| 72s | W4 | 3 dağ keçisi (B) + 2 dana (A, teleferik) + 3 koyun (A) + bizon (B) |
| 97s | W5 "Dağ Yakı!" | 4 tiftik + 6 kuzu + 2 dana + 3 dağ keçisi + **Dağ Yakı** |

**Denge (bot):** yalnız raptor 3-8, karışık 14, yetenekleri kullanan 16-20 yumurta.

### 6.9 Level 9 — Krallık Şatosu 🏰 (köy, hendek, asma köprü, mancınık)

**Atmosfer:** ortaçağ krallığı: kırmızı çatılı köy evleri, yel değirmeni, ekin tarlaları, sancaklı turnuva alanı; sağda hendekle çevrili, dört kuleli şato. Yuva şatonun avlusunda, ana kulenin önünde.

**Yerleşim:** A köyden geçip **asma köprüden** şatoya girer; B kuzeyden gelip A'ya katılır; C: ördekler hendek boyunca yüzüp köprünün dibinden karaya çıkar. 7 kara, 1 büyük (**Turnuva alanı**, ×1,15), 2 çatı (**Şato kuleleri**, ×1,3), 2 su (hendek) yuvası.

**Mekanikler:**
1. **Asma köprü 🌉:** dokununca köprü kalkar, hayvanlar 5 sn köprü başında bekler (bekleme 20 sn).
2. **Mancınık 🪨:** dokununca menzildeki (330) en kalabalık sürüye kaya atar: 42 yarıçapta 130 hasar (bekleme 16 sn).

**Yeni düşmanlar:** **Şövalye Dana** (360 can, zırh 4, itilemez) · **Kara Şövalye Boğa** (boss: 1600 can, zırh 6, ara ara "HÜCUM!").

| Zaman | Dalga | İçerik |
|---|---|---|
| 0-12s | Hazırlık | 560 💰 (can ×0,68) |
| 12s | W1 | 8 tavuk (A) + 5 kuzu (B) |
| 32s | W2 | 2 horoz (A) + 8 tavuk (B) + 5 ördek (C) |
| 52s | W3 | 2 şövalye dana (A) + 4 koyun (B) + 3 hindi (A) |
| 72s | W4 | 2 şövalye dana (B) + 5 ördek (C) + 3 antilop (A) + bizon (A) |
| 97s | W5 "Kara Şövalye!" | 8 tavuk + 5 kuzu + 2 şövalye dana + 4 ördek + **Kara Şövalye Boğa** |

**Denge (bot):** yalnız raptor 10, karışık 7, yetenekleri kullanan 13 yumurta.

### 6.10 Level 10 — Titan · Satürn 🪐 (uzay üssü, roketler, solucan deliği — final)

**Atmosfer:** Satürn'ün en büyük ayı **Titan**'da bir uzay üssü. Turuncu toz ve kraterler, gerçek Titan gibi **sıvı metan gölleri**, güneş panelleri, yaşam modülleri, antenler. Ufukta halkalarıyla büyük **Satürn** ve uzakta **Jüpiter**. Yuva cam **biyokubbenin** içinde. Tüm hayvanlar cam fanuslu uzay kaskı takar.

**Yerleşim:** A ve B metal koridorları kubbeye çıkar. R1 (üstten) ve R2 (alttan) **kargo roketleri** iniş pistlerine iner. 9 kara, 1 büyük (**Krater**), 2 su (**metan gölü**: Mosasaurus menzildeki her şeye yetişir), 2 çatı (yaşam modülü ve güneş paneli, ×1,2) yuvası.

**Mekanikler:**
1. **Düşük yerçekimi:** Pachy, Stego, Pteranodon, Kükreme, çığ benzeri tüm geri itmeler **×1,5**; sıçrayan hayvanlar da daha uzağa sıçrar.
2. **Solucan deliği 🌀:** A'daki bazı hayvanlar girdaba girip 2,5 sn sonra diğer girdaptan çıkar ("IŞINLANDI!").
3. **Yerçekimi jeneratörü** (2 adet): dokununca çevresindekilere 25 hasar, geri savurma ve 1,5 sn havada asılı kalma (bekleme 18 sn).
4. **Kargo roketi:** havadayken yalnız Raptor ve Pteranodon vurabilir; düşürülürse "DÜŞTÜ!", piste inerse 3 yolcu çıkar.

**Yeni düşmanlar:** Kargo Roketi (600 can, yolcu: kuzu, tavuk, kuzu) · **Ay İneği** (boss: 1600 can, zırh 4, 5 sn'de bir 70 birim "HOPLA!").

| Zaman | Dalga | İçerik |
|---|---|---|
| 0-12s | Hazırlık | 560 💰 (can ×0,62) |
| 12s | W1 | 8 tavuk (A) + 4 kuzu (B) |
| 32s | W2 | roket (R1) + 2 antilop (B) + 3 hindi (A) |
| 52s | W3 | 2 dana (A, solucan deliği) + 6 kuzu (B) + roket (R2) |
| 72s | W4 | 2 roket + 4 koyun + 2 dana + bizon |
| 97s | W5 "Ay İneği!" | 6 kuzu + 3 antilop + 2 dana + roket + **Ay İneği** |

**Denge (bot):** yalnız raptor 9, karışık 5, yetenekleri kullanan 10-13 yumurta (en zor bölüm).

---

## 7. Arayüz (UI/UX) ve Oyuncu Akışı

**Ekranlar:** Başlık → Level Haritası (3 düğüm, yıldızlar) → Oyun → Sonuç → (Fosil Müzesi: meta-yükseltmeler, dino ansiklopedisi).

**HUD (oyun içi):**
```
┌──────────────────────────────────────────────────────────────┐
│ 🥚 18/20   💰 245   Dalga 3/5  ⏱ 01:12   [⏩ 2x] [⏸]         │
│                                                              │
│                    (oyun alanı)                              │
│                                                              │
│ [☄️ Meteor 35s] [📣 Kükreme]          [Sonraki dalga ▶ +14💰] │
└──────────────────────────────────────────────────────────────┘
```
- **Slota dokun → alt kart dizisi** (mobilde radyal menü parmağın altında kalır): uygun dinolar (fiyat, yetersizse gri) + menzil önizleme dairesi; ikinci dokunuşla onay.
- **Dinoya dokun →** yükselt / sat / hedefleme modu.
- **Dalga önizleme:** sonraki dalganın düşman ikonları giriş okunun yanında.
- **Hız:** 1x / 2x. **Erişilebilirlik:** renk körü modu (menzil/hasar renkleri), titreşim/sarsıntı kapatma, metin boyutu.
- **Dil:** TR (varsayılan) + EN, `i18n/*.json`.

---

## 8. Görsel Sanat Yönü (Art Direction)

**Stil:** "Kalın konturlu, sıcak, cartoon-vektör" — mobil premium TD kalitesinde, sevimli ama enerjik.
Bu repodaki konsept görseller bu stil rehberine göre üretildi (`art/character_sheet.html`).

| Kural | Değer |
|---|---|
| Kontur | Tek renk `#2A1A12` (koyu kahve, siyah değil), 5px @256px |
| Işık | Sol üstten; her ana forma 1 yarı saydam parlama (`#fff` %28) + 1 gölge tonu |
| Palet — dinolar | Doğal ama doygun: yeşil `#6AA84F`, turuncu `#E07A2E`, teal `#5F9E8F`, mavi-gri `#8A9FC7` |
| Palet — düşmanlar | Çiftlik tonları: krem/beyaz → kahve → koyu kahve (tier ile koyulaşır) |
| Yön | Dinolar sağa (yola), düşmanlar sola (yuvaya) bakar |
| Göz | Büyük, beyaz parlak noktalı; kızgın kaş = "saldırgan"; dinolarda kararlı kaş |
| Silüet testi | Her karakter siyah silüetle 64px'te tanınabilmeli |
| Zemin gölgesi | Her birimde elips gölge (`#000` %20) → zemine oturma hissi |
| Ölçek | Tavuk 0.6×, koyun 0.9×, dana 1.1×, bizon 1.5× (oyun içi) · Brachio 1.6×, Raptor 0.8× |
| Level paletleri | Orman: yeşil/altın sis · Şehir: gri-mor + neon turuncu · Ada: turkuaz/kum/lav turuncu |

**Efekt (VFX) dili:** toz bulutları (krem), darbe yıldızları (sarı `#FFD34A`), su sıçraması (açık mavi), tüy/yün parçacıkları,
kritik vuruşta "CHOMP!" çizgi-roman yazıları, ekran sarsıntısı (Brachio/Bizon).

---

## 9. Animasyon Planı

### 9.1 Araç: DinoRig + Rig Stüdyosu (ücretsiz)
**Neden Spine değil?** Spine'da hem editör hem runtime lisans ister (runtime'ı kullanan herkesin Spine lisansı olmalı).
Ücretsiz alternatifleri değerlendirdik:

| Seçenek | Ücret | Artı | Eksi | Karar |
|---|---|---|---|---|
| DragonBones | Ücretsiz | Spine benzeri editör | Yıllardır güncellenmiyor, Phaser 3 eklentisi eski | ✗ |
| Rive | Ücretsiz plan sınırlı | Güzel editör, durum makineleri | Ayrı çizim katmanı; 150 birimlik TD sahnesine uygun değil | ✗ |
| Blender (3D→2D) | Ücretsiz | Güçlü | 2D cut-out için ağır, öğrenmesi zor | İleride |
| **DinoRig + Rig Stüdyosu** | **Ücretsiz, bize ait** | Pipeline'ımıza tam oturur, bağımlılıksız, mobilde hafif | Spine kadar gelişmiş değil (mesh/IK yok) | **✓ Seçildi** |

- **DinoRig runtime** (`src/anim/dinorig.js`, ~190 satır, bağımlılıksız):
  - Kemik hiyerarşisi, rotate/translate/scale anahtar kareleri (doğrusal + `stepped`), döngü, olaylar (`hit`, `complete`).
  - Canvas çizimi (`drawCanvas`) ve **Phaser 3 köprüsü** (`PhaserRig`: her parça bir Image, hepsi bir Container içinde).
  - Phaser 3 içinde test edildi: 6 karakter aynı anda oynadı ve `hit` olayları doğru tetiklendi.
- **Dosya biçimi:** Spine 4.x JSON'unun alt kümesi. İleride Spine alınırsa dosyalar *Import Data* ile doğrudan açılır (geçiş kapısı açık kalır).
- **Rig Stüdyosu** (`art/rig-studio.html`, tarayıcıda çalışır, kurulum yok):
  - 18 karakter gömülü; kemik seç, **Döndür / Taşı / Pivot** modlarıyla sürükle.
  - Zaman çizelgesinde anahtar kareler (renkli elmaslar), oynat/durdur, döngü, 0.25×–1× hız, **soğan kabuğu** (önceki/sonraki kare gölgesi).
  - Sayısal giriş, **`hit` olayı ekleme**, yeni animasyon, süreyi esnetme, geri al/yinele (100 adım), tarayıcıda otomatik kayıt.
  - Dışa aktarma: JSON kopyala / indir → `art/rig/<karakter>/<karakter>.json`.
  - Tablet ve telefonda da çalışır (dokunmatik sürükleme).
- **Otomasyon:** `tools/export-rig.cjs` SVG karakterlerinden hazır rig üretir: parça PNG'leri, kemik hiyerarşisi, dönme noktaları, atlas ve geçici animasyonlar (idle, hit, attack/walk + `hit` olayı). Animatör sıfırdan başlamaz; Rig Stüdyosu'nda cilalar.
- **Doğrulama:** `tools/preview-rig.cjs` her animasyonu DinoRig ile oynatır, kare şeridi üretir (`art/export/rig_preview_*.png`) ve her saldırıda `hit` olayının tam 1 kez tetiklendiğini test eder. Şu an 18 karakter / 53 animasyon geçiyor.
- **Bilinen sınırlar → yol haritası:** mesh deformasyonu ve IK yok. Kuyruk bükülmesi gerekirse kuyruk 2-3 kemiğe bölünür (zincir). Easing için ara anahtar kare kullanılır; ileride Rig Stüdyosu'na bezier eğri eklenebilir.

### 9.2 Animasyon listesi

**Yöntem: DinoRig ile cut-out (parçalı) iskelet animasyonu.** Her SVG karakter zaten adlandırılmış parçalara ayrılmış durumda:
`tail`, `leg_back`, `body`, `leg_front`, `arm`, `neck`, `head`, `jaw`, `fx`… (`art/export/rig_manifest.json`).
Bu parçalar otomatik olarak DinoRig kemiklerine ve slotlarına dönüştürülür.
Kare kare çizime göre **10× daha ucuz**, çözünürlükten bağımsız ve dosya boyutu çok küçük.

| Durum | Dinolar | Düşmanlar | Süre |
|---|---|---|---|
| `idle` | nefes (body scale 1→1.03), kuyruk sallanması, göz kırpma | yerinde tıpırdanma | 1.2-2 sn döngü |
| `walk/run` | (Pachy/Trike hücum) | bacak salınımı + gövde zıplaması (bob) | 0.4-0.6 sn döngü |
| `attack` | anticipation → hit → recovery (12 ilkesi) | — | 0.4-1.0 sn |
| `hit` | — | beyaz flaş (1 kare) + squash | 0.15 sn |
| `special` | kükreme, dalış, sudan sıçrama | ötüş, kabarma, izdiham | 0.6-1.2 sn |
| `die` | — | "poof" bulut + tüy/yün saçılması, ödül kehribarı sıçrar | 0.5 sn |
| `place` | gökten düşüş + toz + squash&stretch | — | 0.35 sn |

**Örnek saldırı zamanlamaları (60 fps):**
- **T-Rex ısırık:** 0-15 kare geri eğilme (head −12°, jaw açılır) → 16-20 kare öne fırlama (head +18°, jaw kapanır, kamera mikro-sarsıntı) → 21-40 geri dönüş.
- **Stego kuyruk:** tail parçası pivotu kalçada, 0→−35°→+300° tam tur, kuyrukta motion-trail efekti.
- **Brachio ezme:** leg_front 0→−40° (kaldır, 30 kare, yavaş) → +5° (6 kare, sert) → toz + shake.
- **Mosasaurus:** su yüzeyinde gölge → yay (Bezier) üzerinde sıçrama, havada jaw snap, dalış + sıçrama parçacıkları.
- **Pteranodon:** slot etrafında elips yörünge → hedefe ease-in dalış → gaga vuruşu → ease-out tırmanış.

---

### 9.x Seviye atlama (uygulandı)
Kingdom Rush'taki gibi her yükseltme dinonun görünüşünü değiştirir (istatistikler aynı; yalnız görsel):
- **Animasyon:** dino çömelir, beyaz/altın parlar, ışık konisi ve yıldız kıvılcımları içinde büyüyerek zıplar; kısa bir kükreme, "SEVİYE 2!" ve kazanılan yeteneğin adı yazar.
- **Büyüme:** Sv2 ×1,12, Sv3 ×1,24.
- **Zemin ve rütbe:** Sv2 gümüş halka, Sv3 nabız gibi atan altın halka; slotun önünde 2-3 altın yıldız.
- **Aksesuarlar** (rig kemiğine bağlı, animasyonla oynar):

| Dino | Sv2 | Sv3 |
|---|---|---|
| Raptor | altın pençe bileziği | kırmızı tüy tepeliği + savaş boyası |
| T-Rex | kemik kolye | altın taç |
| Stego | altın uçlu plakalar | çelik dikenli kuyruk topuzu + yerde diken halısı |
| Pachy | demir miğfer | kırmızı sorguç + altın kenar |
| Trike | çelik boynuz uçları | altın işlemeli kırmızı zırh örtüsü |
| Brachio | altın halhal | kırmızı-altın boyunluk |
| Ptera | pilot gözlüğü | eşlik eden 2. pteranodon (birlikte dalar) |
| Mosa | altın yüzgeç tepeliği | dönen girdap |

Mosasaurus yeniden çizildi: dikdörtgen deniz kutusu yerine köpüklü bir su halkasından kavis yaparak yükselir.

## 10. Ses ve Müzik
- **Müzik:** level başına 1 parça, dinamik katmanlı (Hazırlık: perküsyon yok → Dalga: tam ritim → Final: tempo +%10, koro "uga uga").
  Orman: marimba + tribal davul · Şehir: funky bas + synth · Ada: steel drum + surf gitar.
- **Gece:** yalnız Beylerbeyi Sarayı'nda (avizeler oyunu etkilediği için) ve çok hafif bir alacakaranlık olarak kaldı; Londra ve İstanbul'da gece yok.
- **SFX (uygulandı, sentez):** ses dosyası yok; tüm sesler Web Audio ile gerçek zamanlı üretilir ve kompresörlü ana kanaldan çıkar.
  - **Kükreme:** iki akortsuz testere + kare dalga → doyum (tanh) → üç gırtlak formantı (ağız açılıp kapanırken kayar) → alçak geçiren; üstüne 24-38 Hz gırtlak titreşimi (hırıltı), nefes gürültüsü ve göğüs titreşimi (sub). Anne Dino Kükremesi, T-Rex Sv3 ve boss dalgası kullanır.
  - **Yerleşme:** her dinoya kendi sesi: Raptor tiz çift çığlık, T-Rex derin kükreme, Brachio uzun boğuk çağrı, Stego/Pachy/Trike homurtu, Ptera çığlık; hepsine yere basış "güm"ü.
  - **Pençe** (iki hızlı savuruş + kazıma), **ısırık** (diş takırtısı + ezilme + gövde), darbe, patlama, su, çığ gürlemesi, zincir, düdük, solucan deliği "vuuum"u, savaş borusu (dalga başı). Kehribar sesi yumuşak bir zil.
  - Her ses perde olarak ±%8 rastgeleleşir; aynı sesin peş peşe çalınması türe göre 50-400 ms aralıkla sınırlanır.
- Ses havuzu + çakışma limiti (aynı sesten maks 4 eşzamanlı; tavuk sürüsünde kakofoniyi engeller).
- Kaynak: lisanslı SFX kütüphaneleri + sfxr/jsfxr ile prosedürel retro efektler; ilerde ses sanatçısı.

---

### 10.x Müzik ve replikler (uygulandı)
- **Müzik:** dosya yok; her bölümün kendi gamı (majör, minör, dorian, hicaz, lidyen) ve çalgısı (marimba, steel drum, arp, flüt, pizzicato, bando, synth) ile sentezlenen döngü. Dalga sırasında davul katmanı, boss gelince gerilim nabzı. Ses düğmesi, duraklatma ve bölüm sonu müziği susturur.
- **Replikler:** yerleştirme, seviye atlama, kahraman seçimi, yumurta kaybı ve boss girişinde kısa konuşma balonu; en az 9 sn arayla, aynısı art arda çıkmaz.

### 10.y Dil ve platformlar (uygulandı)
- Türkçe + İngilizce (`src/game/lang-en.js`); cihaz ya da YouTube dili Türkçe değilse İngilizce açılır, menüden değiştirilir.
- Dik ekran desteklenir: harita tam genişlikte ortada, arayüz üstte ve altta.
- YouTube Playables paketi `dist-playables/index.html`: SDK ile yaşam döngüsü, ses, kayıt ve skor (toplam yıldız).

## 11. Teknoloji Mimarisi

### 11.1 Yığın (Stack)
| Katman | Seçim | Neden |
|---|---|---|
| Dil | **TypeScript** | Tip güvenli veri modelleri (birim/dalga şemaları) |
| Oyun motoru | **Phaser 3** (WebGL, Canvas fallback) | 2D TD için olgun: sprite atlası, tween, parçacık, kamera, input, ses dahili |
| Alternatif | PixiJS v8 + kendi döngümüz | Daha fazla kontrol; ama daha çok altyapı işi → MVP için Phaser |
| Build | **Vite** | Hızlı HMR, statik çıktı |
| İskelet animasyon | **DinoRig** (kendi runtime'ımız, `PhaserRig` köprüsü) + Rig Stüdyosu | Ücretsiz, lisanssız; bkz. §9.1 |
| Mobil paketleme | **Capacitor** (iOS/Android) + Haptics, Preferences, App, StatusBar eklentileri | Tek kod tabanı: web demo + mağaza uygulaması |
| Harita | **Tiled** (.tmj JSON) | Yol eğrileri (polyline), slotlar (object layer), çevre nesneleri |
| UI | Phaser sahneleri + (menüler için) hafif DOM/CSS overlay | Metin keskinliği, erişilebilirlik |
| Ses | Phaser Sound (WebAudio) | Dahili; gerekirse Howler.js |
| Kayıt | `localStorage` (yıldızlar, fosil puanı, ayarlar) | Backend gerekmez |
| Test | **Vitest** (oyun mantığı) + **Playwright** (smoke + ekran görüntüsü regresyonu) | Bu ortamda Playwright hazır |
| Dağıtım | App Store + Google Play (ücretli uygulama); web demosu statik hosting + **PWA** | Bkz. §1.2 |
| Analitik (ops.) | Basit event log: level başlat/bitir, sızan düşman tipi | Denge ayarı için |

### 11.2 Mimari
```
src/
 ├─ main.ts                 # Phaser config, sahne kayıtları
 ├─ scenes/                 # Boot, Preload, Title, LevelSelect, Game, UI(HUD), Result
 ├─ core/                   # Motor bağımsız, saf TS (test edilebilir)
 │   ├─ sim/World.ts        # sabit adımlı (fixed timestep 60Hz) simülasyon
 │   ├─ sim/Pathing.ts      # yol eğrisi üzerinde mesafe-tabanlı ilerleme (t ∈ [0,1])
 │   ├─ sim/Targeting.ts    # spatial hash ile menzil sorgusu, hedefleme modları
 │   ├─ sim/Combat.ts       # hasar formülü, zırh, debuff/buff sistemi
 │   ├─ sim/Waves.ts        # zaman çizelgeli dalga oynatıcı
 │   └─ sim/Events.ts       # gelgit, volkan, trafik ışığı, metro
 ├─ entities/               # Dino, Enemy, Projectile — görsel (Phaser) ↔ sim (core) köprüsü
 ├─ anim/dinorig.js         # ✅ DinoRig runtime + PhaserRig köprüsü (repoda hazır)
 ├─ anim/Actor.ts           # durum makinesi (idle→attack→idle), hit olayı → hasar anı
 └─ data/                   # dinos.json, enemies.json, levels/*.json, waves/*.json
```
- **Simülasyon/görsel ayrımı:** `core/` Phaser'a bağımlı değil → headless denge simülatörü ve birim testleri aynı kodu kullanır.
- **Düşman ilerlemesi:** her düşman yol üzerindeki *mesafe* (`s`) ile tutulur; "İlk" hedefleme = en büyük `s`. Pachy geri itmesi = `s -= 40`. Ucuz ve deterministik.
- **Performans:** obje havuzlama (mermi, parçacık, düşman), tek atlas → az draw call, hedef: orta seviye telefonda 60 fps, ~150 eşzamanlı birim (kalabalık sürüler pişirilmiş sprite sheet ile, §1.3).
- **Hasar zamanlaması:** saldırı animasyonlarına `hit` olayı (event) konur; hasar, animasyondaki darbe karesinde uygulanır → görsel ve oyun mantığı senkron.
- **Deniz katmanı:** deniz rotaları ayrı path'ler; `katman` alanı hedef uygunluğunu belirler. Kıyıya varan birim `landingPathId`'ye aktarılır.
- **Ölçek:** 1280×720 mantıksal çözünürlük, `Scale.FIT`; @1x/@2x atlaslar cihaz DPR'ına göre yüklenir.
- **Geniş ekran (uygulandı):** oyun alanı 1280×720 sabit (zorluk, rota ve slotlar değişmez); her haritanın iki yanında 100 birimlik (200 px) dekor şeridi vardır (arka planlar 1680×720). Sahne genişliği ekran oranına göre 1280–1680 arası seçilir, kamera ortalanır → 16:9'dan 21:9'a kadar tüm telefonlar siyah bant olmadan dolar; 4:3 tabletlerde üst/alt ince bant kalır.
- **Giriş yolu (lead-in):** haritanın dışından başlayan rotalara 110 birimlik düz giriş eklenir; düşmanlar bu kısımda hedeflenemez ve 3× hızla yürür, böylece dalga zamanlaması eskisiyle aynı kalır. Geri itmeler giriş yoluna taşmaz.
- **Ses kilidi (mobil/PWA):** her dokunuşta WebAudio bağlamı `resume` edilir + sessiz buffer çalınır; iOS 17+'da `navigator.audioSession.type='playback'`; uygulama arka plandan dönünce ses yeniden açılır.
- **PWA:** `manifest.webmanifest` (fullscreen, yatay) + network-first service worker → ana ekran uygulaması açılışta güncellenir, çevrimdışı da çalışır.

---

## 12. Görsel Üretim Otomasyonu (Asset Pipeline)

### 12.1 Bugün çalışan otomatik pipeline (bu repoda)
```
tools/art_source.py ──► art/characters/*.svg, art/levels/*.svg   (vektör master, katmanlı)
                              │
tools/render-assets.cjs ──────┤ (headless Chromium / Playwright)
                              ├─► art/export/png/*@1x.png, *@2x.png      (oyun içi sprite'lar)
                              ├─► art/export/atlas_characters.png/.json  (Phaser JSON-hash atlası)
                              ├─► art/export/rig_manifest.json           (animasyon parça listesi)
                              ├─► art/character_sheet.html               (konsept galeri, veriden üretilir)
                              └─► art/export/contact_sheet.png           (review / görsel regresyon)
                              │
tools/export-rig.cjs ─────────┼─► art/rig/<karakter>/images/*.png        (parça başına PNG)
                              ├─► art/rig/<karakter>/<karakter>.json     (kemikler, slotlar, idle/hit/attack|walk, hit olayı)
                              └─► art/rig/<karakter>/.atlas + .png       (oyun atlası: animatörden önce oyunda oynar)
                              │
tools/build-rig-studio.cjs ───┼─► art/rig-studio.html                    (animasyon editörü, tüm karakterler gömülü)
tools/preview-rig.cjs ────────┴─► art/export/rig_preview_*.png           (DinoRig ile oynatma + hit olayı testi)
```
Çalıştırma: `python3 tools/art_source.py && node tools/render-assets.cjs && node tools/export-rig.cjs && node tools/build-rig-studio.cjs && node tools/preview-rig.cjs` — tek komutla tüm görseller yeniden üretilir.
Bir rengi/statı değiştirmek → yeniden çalıştır → atlas + galeri güncel.

### 12.2 Hedef üretim hattı (4 aşama)

**Aşama A — Konsept keşfi (AI destekli, insan seçimli)**
- Görsel üretim modelleri (ör. Flux / SDXL; yerel **ComfyUI** veya bulut API) ile her karakter için 20-40 varyasyon.
- **Prompt şablonu** veriden üretilir (`data/*.json` → `prompts/*.txt`):
  `"{tür}, {saldırı pozu}, cartoon game character, thick dark-brown outline, flat colors with soft highlight, side view facing {yön}, white background, mobile tower defense style"`
- **Stil kilidi:** onaylanan 15-20 görselle bir **LoRA** eğitilir → tüm sonraki üretimler aynı stilde.
  Alternatif: referans görsel ile *IP-Adapter / style reference*.
- ComfyUI workflow'u JSON olarak repoda; `tools/gen_concepts.py` ComfyUI API'sine batch kuyruk gönderir, sonuçları `art/concepts/{karakter}/` altına toplar.
- Otomatik **arka plan silme** (rembg / BiRefNet) + kontakt sayfası → sanat yönetmeni seçer.
- ⚠️ Lisans: kullanılan modelin ticari kullanım lisansı kontrol edilmeli; AI çıktısı **final değil, referans** olarak kullanılır.

**Aşama B — Temiz vektör/final çizim (insan + araç)**
- Seçilen konsept, Figma/Illustrator/Inkscape'te **katman adlandırma standardıyla** temizlenir:
  `tail, leg_back, body, leg_front, arm, neck, head, jaw, eye_l, eye_r, fx`.
- Pipeline bu isimleri okur; standart dışı isim → CI hatası (**linter**: `tools/lint_svg.py`).
- Otomatik kontroller: kontur rengi = `#2A1A12`, viewBox 256, palet dışı renk uyarısı, silüet 64px tanınırlık (otomatik küçük önizleme).

**Aşama C — Rig + animasyon (yarı otomatik)**
**Karar: DinoRig + Rig Stüdyosu.** Hat çalışır durumda (`tools/export-rig.cjs`):
1. Her `<g id>` katmanı ayrı PNG'ye kesilir (iç içe parçalar, ör. kafa içindeki çene, ayrı tutulur).
2. Kemik hiyerarşisi kurulur: `root → body → neck → head → jaw` gibi. Dönme noktası sezgiseldir: bacak kalçadan, kuyruk ve kafa gövdeye en yakın kenardan, çene menteşeden döner.
3. **Prosedürel şablonlar** her karaktere geçici animasyonlar yazar:
   - `idle`: nefes, kuyruk ve kanat salınımı
   - `hit`: squash
   - `walk` (düşmanlar): bacak salınımı ve gövde zıplaması
   - `attack` (dinolar): T-Rex ısırık, Stego kuyruk savurma, Brachio ezme, Mosa sıçrama, Ptera dalış… Hepsinde darbe anına `hit` olayı konur.
4. Atlas da üretildiği için oyun, animatör beklemeden **ilk günden canlı karakterlerle** geliştirilir.
5. Animatör **Rig Stüdyosu**'nda karakteri açar, dönme noktalarını (Pivot modu) düzeltir ve son animasyonları yapar. Kaydettiği JSON'u `art/rig/<karakter>/` altına koyar; oyun bir sonraki derlemede kullanır.
6. Kalabalık düşmanlar için animasyonlar sprite sheet'e pişirilir (mobil performans, §1.3).
7. CI'da `preview-rig.cjs` her değişiklikte animasyonları oynatır ve `hit` olaylarını test eder.
- **Alternatif (ileride):** 3D→2D. Blender low-poly model, headless render ile sprite sheet'e çevrilir.

**Aşama D — Paketleme + CI**
- GitHub Actions: SVG değiştiğinde → `art_source`/`render-assets` → atlas → **görsel regresyon** (contact sheet piksel farkı, Playwright `toHaveScreenshot`) → PR'a önizleme görseli yorum olarak eklenir.
- Atlas sıkıştırma: `oxipng` / WebP; mobil için @1x, masaüstü için @2x.
- Ses için benzer: `tools/sfx/*.json` (jsfxr parametreleri) → otomatik `.ogg/.mp3` üretimi.

### 12.3 Ne otomatik, ne insan?
| İş | Otomatik | İnsan |
|---|---|---|
| Konsept varyasyonları | ✅ batch üretim, arka plan silme, kontakt sayfası | seçim, yön verme |
| Final vektör | ⚠️ stil/isim linteri | çizim, temizlik |
| PNG export, atlas, çoklu çözünürlük | ✅ | — |
| Rig parçalama, kemik, pivot, atlas | ✅ `export-rig.cjs` | pivot ince ayarı (Rig Stüdyosu) |
| idle/walk/hit animasyonları (geçici) | ✅ prosedürel şablon + runtime doğrulama | Rig Stüdyosu'nda cilalama |
| Saldırı/özel animasyonlar | — | ✅ animatör |
| Galeri, review, regresyon | ✅ CI | onay |

---

## 13. Yol Haritası ve Sprint Planı

| Sprint (1 hf) | Hedef | Çıktı |
|---|---|---|
| **S0** ✅ | Tasarım + konsept | Bu GDD, 18 karakter + 3 harita konsepti, otomatik asset pipeline, DinoRig runtime + Rig Stüdyosu |
| **S1** 🟡 | Mobil prototip (**10 levelin tamamı oynanabilir:** `dist/index.html`, https://altuntasch.github.io/dino-defence/) | Vite+Phaser+TS iskeleti, `PhaserRig` ile canlı geçici karakterler, Capacitor ile gerçek telefonda çalışma, L1 yolu, 2 dino + 2 düşman, dokunmatik yerleştirme |
| **S2** | Çekirdek sistemler | Tüm L1 dinoları/düşmanları, yükseltme, dalga oynatıcı, HUD, yıldız, kayıt |
| **S3** | Animasyon & his | Rig Stüdyosu'nda L1 dinolarının son animasyonları, `hit` olaylarıyla hasar senkronu, VFX, haptik, ses v1 → **L1 dikey dilim (vertical slice)** |
| **S4** 🟡 | Level 2 (prototipte oynanabilir; final animasyon ve ses bekliyor) | Şehir haritası, çoklu yol, trafik ışığı, metro, Trike/Brachio/Ptera, gece geçişi |
| **S5** 🟡 | Level 3 (prototipte oynanabilir; final animasyon ve ses bekliyor) | Deniz katmanı, Mosasaurus, sal/ördek, gelgit, volkan, Kaptan Bizon |
| **S5b** 🟡 | Level 4 Ankara + Level 5 İstanbul (prototipte oynanabilir) | Ayaz/kar, tiftik keçisi, Atakule terası, köprü bariyeri, simitçi, vapur, Dev Tiftik, Boğaz Mandası |
| **S5c** 🟡 | Level 6 Beylerbeyi Sarayı (prototipte oynanabilir) | Saray kesit planı, Havuzlu Salon havuzu, saray kapıları, Has Ahır atları, avizeler, saltanat kayığı, Sultan Koçu |
| **S6** | Denge + içerik | Headless simülatör ile denge, Zor mod + meydan okumalar + Sonsuz Ada (çıkışta dahil), cihaz matrisi testleri, i18n |
| **S7** | Yayın | Performans, mağaza görselleri, fragman, App Store/Google Play gönderimi (4,99 USD), web demosu |

**MVP tanımı:** S3 sonu. L1, **telefonda** tam oynanabilir; görsel ve his final kalitesinde.

---

## 14. Riskler ve Açık Sorular
| Risk | Etki | Önlem |
|---|---|---|
| 2 dk çok kısa → strateji derinliği az | Orta | Erken çağırma bonusu, 3⭐ hedefi, meta-ilerleme, (ops.) "Uzun Mod" 5 dk |
| Mobilde okunabilirlik (küçük birimler) | Yüksek | Silüet testleri, ölçek tablosu, yakınlaştırma (pinch) |
| AI görsel lisans/tutarlılık | Orta | AI sadece konsept; final vektör insan kontrollü; LoRA stil kilidi |
| 4,99 USD için içerik süresi kısa | Yüksek | Zor mod, meydan okumalar, Sonsuz Ada çıkışta dahil; ücretsiz güncellemeler (§1.2) |
| Kendi animasyon aracımızın bakımı | Orta | Küçük kod tabanı (runtime ~200 satır); CI'da `preview-rig` testi; Spine-uyumlu JSON → gerekirse Spine'a geçiş |
| Mağaza onayı (web görünümü uygulama) | Orta | Yerel his: haptik, tam ekran, çevrimdışı çalışma, hızlı açılış; Apple'ın "sadece web sitesi" reddine karşı tam oyun |
| Kapsam kayması (yeni dino istekleri) | Orta | Veri-tabanlı sistem; yeni dino = JSON + SVG + 1 saldırı davranışı |

**Kararlaştırılanlar (v0.3):** ad = Dino Defence · 4,99 USD ücretli; tüm leveller ve modlar dahil, perk/IAP yok · mobil öncelikli · animasyon: DinoRig + Rig Stüdyosu (ücretsiz).

**Kalan açık soru:**
1. Ücretsiz web demosu Level 1'in tamamı mı olsun, yalnızca ilk 3 dalga mı?

---

## 15. Bu Repodaki Dosyalar
```
dino-defence/
├─ GAME_DESIGN.md                ← bu doküman (Dino Defence GDD)
├─ data/
│   ├─ dinos.json                ← 8 dino istatistikleri (oyun motoru okur)
│   └─ enemies.json              ← 10 düşman istatistikleri
├─ art/
│   ├─ characters/*.svg          ← vektör master (katmanlı, rig'e hazır)
│   ├─ levels/*.svg              ← level yerleşim şemaları
│   ├─ backgrounds/*.svg|webp    ← 10 level arka planı (+ saray avizeleri, gelgit katmanı)
│   ├─ character_sheet.html      ← konsept galeri (veriden otomatik)
│   ├─ rig/<karakter>/           ← otomatik rig (parçalar, iskelet JSON, atlas)
│   ├─ rig-studio.html           ← animasyon editörü (tarayıcıda açılır)
│   └─ export/                   ← otomatik üretilen PNG, atlas, rig manifestosu, contact sheet, rig önizlemeleri
└─ tools/
    ├─ art_source.py             ← SVG kaynak üretici
    ├─ render-assets.cjs         ← SVG→PNG→atlas→galeri pipeline (Playwright)
    ├─ export-rig.cjs            ← SVG→DinoRig (kemik, slot, geçici animasyonlar, hit olayı, atlas)
    ├─ build-rig-studio.cjs      ← Rig Stüdyosu'nu karakterler gömülü olarak derler
    ├─ render-backgrounds.cjs    ← level arka planlarını SVG'den 1280×720 WebP'ye çevirir
    ├─ build-game.cjs            ← oyunu tek HTML dosyası olarak derler (→ dist/index.html)
    ├─ rig-studio/studio.html    ← editör kaynağı
    └─ preview-rig.cjs           ← DinoRig ile oynatıp doğrular (kare şeridi + hit testi)
src/
├─ anim/dinorig.js               ← DinoRig runtime + PhaserRig köprüsü
└─ game/game.html                ← oyun kaynağı: ortak motor + LEVELS ayarları (Phaser 3.90 + DinoRig, dokunmatik HUD)
dist/
└─ index.html                    ← oynanabilir oyun: level seçimi, 10 level (tüm görseller gömülü, kurulumsuz)
```
