# Dino Defence — Denetim (Aralık 2026)

Durum: 10 bölüm, 9 dino + Kompi sürüsü + kahraman Anne Dino, 19 düşman türü, TR/EN, yatay/dik ekran,
çevrimdışı tek dosya (4,8 MB), YouTube Playables paketi hazır. İstanbul'da "sade bölüm + değerli yükseltme + 4. seviye" denemesi.

## Güçlü yanlar
| Alan | Neden güçlü |
|---|---|
| **Kimlik ve mizah** | Dinolar çiftlik hayvanlarına karşı; Ankara, İstanbul, Beylerbeyi gibi tanıdık yerler. Türü bilen oyuncuya bile taze gelir; benzerini piyasada bulmak zor. |
| **Bölüm çeşitliliği** | Her bölümün kendine özgü bir mekaniği var: trafik ışığı, metro, gelgit/volkan, ayaz, köprü bariyeri, saray kapıları/tablolar/atlar, cankurtaran bayrağı/dalga, çığ/teleferik, asma köprü/mancınık, düşük yerçekimi/roket/solucan deliği. Bu yoğunluk türün büyük oyunlarında bile azdır. |
| **Karşı birim sistemi** | Her tehdidin bir ilacı var (yün → Stego, zırh → Trike, deniz → Mosa, hızlı → Ptera) ve düşman tanıtım kartı bunu öğretiyor. Ölçümde karışık oynayan, yalnız Raptor koyandan bölüm başına 5–10 yumurta fazla kurtarıyor. |
| **Mobil uygunluk** | 2–2,5 dakikalık bölümler, dokunmatik, yatay ve dik ekran, çevrimdışı. Otobüste tek el oynanacak boyda. |
| **Teknik temel** | Tek dosya, dış istek yok, kendi iskelet animasyonu, ses dosyası olmadan sentez müzik/efekt, otomatik görsel üretim hattı, Playables SDK köprüsü, TR/EN. Taşıması ve yayınlaması kolay. |
| **Ölçülebilir denge** | Otomatik oyuncu (`tools/balance.cjs`) her değişiklikten sonra tüm bölümleri oynuyor; "dino koymayan kaybeder" kuralı korunuyor. |
| **His** | Seviye atlama animasyonu, görünür aksesuarlar, vuruş/ölüm efektleri, bölüm müziği, replikler. |

## Zayıf yanlar
### Oynanış
1. **Bölümler arası ilerleme yok.** Yıldızlar hiçbir şey açmıyor, tüm bölümler baştan açık, kalıcı yükseltme yok. Oyuncunun "bir bölüm daha" demesi için sebep az.
2. **Tekrar oynama sebebi az.** 3 yıldızdan sonra bölümün sunacağı bir şey kalmıyor: zor mod, sınırlı dino modu ya da sonsuz mod yok.
3. **Karar yoğunluğu (İstanbul dışında).** 12–15 yuva ve 8–9 dino kısa bölümde rastgele dolduruluyor; yükseltme zayıf olduğu için hep yeni dino almak kârlı. İstanbul denemesi bunu düzeltti, diğer bölümler eski hâlinde.
4. **Bazı dinolar az kullanılıyor.** Ölçüm planlarında T-Rex ve Pachy neredeyse hiç seçilmiyor; Brachio yalnız büyük yuvada. Raptor en verimli genel dino.
5. **Zorluk eğrisi düzensiz.** Akıllı oyuncu Ankara ve Krallık Şatosu'nda 20/20, Karlı Zirve ve Titan'da 13–14 alıyor. Sıra zorluk sırasına tam uymuyor. Denge bot ile yapıldı; gerçek oyuncu verisi yok.

### Anlaşılırlık
6. Öğretici yalnız yazılı bildirimlerden oluşuyor; ilk bölümde "dokun → seç → tekrar dokun" adımları gösterilmiyor.
7. Düşmana dokunup can/zırh/yün görmek mümkün değil; zırh ve yün sayıları görünmez.
8. Dik ekranda bildirimler haritanın bir kısmını kapatıyor; küçük telefonlarda yazılar küçük.

### Görsel ve ses
9. Görseller sade vektör; haritalar durağan (az ortam animasyonu: kuş, dalga, araba yok sayılır).
10. Sentez ses tutarlı ama "retro/ince"; gerçek ses ve seslendirme yok.

### Teknik ve ürün
11. Oyunun tamamı tek bir `game.html` (~2.150 satır, uzun tek satırlık fonksiyonlar). Büyüdükçe değiştirmek zorlaşacak.
12. Otomatik test yalnız denge botu; hata yakalayan küçük testler (ör. düğme tıklama, kayıt) yok. Son düğme hatası da bu yüzden geç fark edildi.
13. Analitik yok: oyuncuların nerede kaybettiğini, hangi dinoyu seçtiğini bilmiyoruz.
14. Playables için portal daveti henüz yok; mağaza görseli ve açıklama hazır değil.

## Öneriler (etki / emek sırasıyla)
| # | İş | Neden | Emek |
|---|---|---|---|
| 1 | **İstanbul modelini 9 bölüme yay**: 4–6 dino, 8–10 anlamlı yuva, güçlü yükseltme, 4. seviye | Karar yoğunluğu ve yükseltme değeri tüm oyunda düzelir; T-Rex/Pachy'ye bölüm rolü verilir | Orta (bölüm başına yuva seçimi + ölçüm) |
| 2 | **İlerleme: dinoları bölüm bölüm aç** (her bölüm 1 yeni dino tanıtır) + yıldızla açılan sonraki bölüm | Doğal öğretici; oyuncuya hedef verir | Az |
| 3 | **Kahramanlık modu** (3 yıldızdan sonra: daha güçlü dalgalar, 2 ek dalga) ve **Demir modu** (yalnız 3 dino) | Tekrar oynanış; 4. seviyenin asıl yeri uzun mod | Orta |
| 4 | **Sonsuz mod + skor** | YouTube Playables'ta skor tablosu ve tekrar oynama için en uygun mod | Orta |
| 5 | **Düşmana dokun → bilgi kartı** (can, zırh, yün, ne işe yarar) ve ilk bölümde el ile gösterilen öğretici | Yeni oyuncu kaybını azaltır | Az |
| 6 | **Zorluk eğrisini düzelt** (Ankara/Şato biraz zor, Zirve/Titan biraz kolay) | Akış hissi | Az |
| 7 | **Küçük otomatik testler** (düğmeler, kayıt, dil, dik ekran) + her yüklemede denge özeti | Hataları oyuncudan önce yakalar | Az |
| 8 | **Ortam animasyonları** (kuşlar, dalga köpüğü, araba, bayrak) ve telefonda titreşim | Canlılık | Orta |
| 9 | **Kodun bölünmesi** (veri / bölümler / dinolar / arayüz ayrı dosyalar; derleme yine tek dosya üretir) | Büyüyen projede hız | Orta |
| 10 | **Playables başvurusu**: mağaza görseli, kısa video, açıklama (TR/EN) | Yayına çıkış | Az (portal davetine bağlı) |

Önerilen sıra: **1 → 2 → 5 → 3/4 → 6 → 7**, ardından görsel cila ve Playables başvurusu.
