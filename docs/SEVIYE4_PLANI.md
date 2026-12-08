# 4. Seviye: İki Dallı Uzmanlık

> **Durum:** İstanbul'da deneniyor (Raptor, Stego, Triceratops, Pteranodon, Mosasaurus). Uygulanan değerler aşağıdaki
> tablodan biraz farklı: fiyat kurulum ×2; Keskin Göz menzil +%25 ve her 4. tırnak 3×; Raptor Çetesi 3 hedef (hız bonusu yok);
> Fırtına Kanatları 6 sn; Gelgit Dalgası 10 sn. Panelde iki kart çıkar: ilk dokunuş açıklamayı gösterir, ikincisi satın alır.
> Görünüm: dal renginde halka (A turuncu, B mor), dal rozeti, 4 yıldız; Raptor Çetesi'nde yanında ikinci raptor.

3. seviyeye ulaşan dino, panelde iki uzmanlık kartından **birini** seçer. Seçim kalıcıdır (dino satılırsa sıfırlanır).
Her uzmanlık dinonun bilinen rolünü keskinleştirir: biri **tek hedef / boss** işine, diğeri **kalabalık / destek** işine yönelir.

**Ortak kurallar**
- Fiyat: dinonun kurulum fiyatının ~1,6 katı (ör. T-Rex 120 → 190 🟠). İki dal aynı fiyat.
- Görünüm: seviye atlama animasyonu + dala özgü renk ve aksesuar (A dalı altın, B dalı mor), dino biraz daha büyür.
- Uzmanlık bir **özel yetenek** (bekleme süreli, otomatik) ve bir **kalıcı güçlenme** verir.
- Denge: bölüm zorluğu korunur. Ölçümde akıllı oyuncu çok kolay kazanırsa fiyat yükseltilir ya da 4. seviye yalnız 3. bölümden sonra açılır.

| Dino | A dalı (tek hedef / boss) | B dalı (kalabalık / destek) |
|---|---|---|
| **Velociraptor** | **Keskin Göz:** menzil +%40; her 4. tırnak 3× hasar; önce roket, uçan ve hızlıları hedefler. | **Raptor Çetesi:** yanına 2. raptor gelir; tırnaklar ikinci bir hedefe seker. |
| **Kompsognatus Sürüsü** | **Zırhlı Sürü:** kompiler zırh 2 ve +%60 can kazanır; bosslar da durdurulur ve daha uzun tutulur. | **Zehirli Dişler:** ısırık 3 sn zehir (6/sn) ve %20 yavaşlatma; yeniden doğma 4 sn. |
| **T-Rex** | **Tiran:** 10 sn'de bir en güçlü hedefe dev ısırık (400 hasar); kritik şansı %35. | **Sürü Lideri:** 90 birim içindeki dinolar %20 hızlı saldırır; kükreme her 6 sn. |
| **Stegosaurus** | **Diken Kalesi:** diken halısı kalıcı olur ve 2 kat hasar verir; yünü kırptığı hedefe +%30 hasar. | **Kuyruk Fırtınası:** 8 sn'de bir 360° dönerek çift vuruş ve 50 birim geri itme. |
| **Pachycephalosaurus** | **Demir Boynuz:** sersemletme 1,5 sn; tosladığı hedefin zırhı kalıcı -2. | **Bovling:** fırlattığı hayvan yol boyunca kayar, çarptığı 6 hayvanı da devirir. |
| **Triceratops** | **Zırh Delen:** zırh kırma birikir (her vuruş -2, en fazla -6) ve kalıcıdır; bosslara +%50 hasar. | **Boğa Hücumu:** 8 sn'de bir yol boyunca koşar, önündekileri 60 birim geri iter ve 120 hasar verir. |
| **Brachiosaurus** | **Uzun Boyun:** menzil 260; kuyruk kamçısı uçanlara, gemilere ve roketlere de yetişir. | **Dev Gölge:** ezme alanı 140; sarsıntı 3 sn %60 yavaşlatır. |
| **Pteranodon** | **Dalış Avcısı:** en yüksek canlı hedefe 3× hasarlı dalış; düşen roket ve batan teknelerin yolcularına da vurur. | **Fırtına Kanatları:** kanat rüzgârı 6 sn'de bir alandaki hayvanları geri iter, tekneleri %50 yavaşlatır. |
| **Mosasaurus** | **Leviathan:** ≤150 canlı deniz birimini tek ısırıkta yutar; bosslara 300 hasarlı ısırık. | **Gelgit Dalgası:** 12 sn'de bir deniz şeridini süpüren dalga: tekneleri geri iter, kıyıdakileri ıslatıp yavaşlatır. |

**Anne Dino (kahraman):** uzmanlık seçmez; kendi 3 seviyesi kalır (istenirse ilerde ayrı bir "kahraman yeteneği" eklenebilir).

## Karar bekleyen sorular
1. Dallar yukarıdaki gibi mi kalsın, değiştirmek istediğin var mı?
2. 4. seviye ilk bölümden mi açık olsun, yoksa 3. bölümden (Volkan Adası) sonra mı?
3. Seçim kalıcı mı (öneri), yoksa ücretli olarak dal değiştirilebilsin mi?

## Uygulama adımları (onaydan sonra)
1. `data/dinos.json`: her dinoya `uzmanlik: [{ad, aciklama}, {ad, aciklama}]`.
2. Panel: 3. seviyede iki kart (resim, ad, tek cümle, fiyat); seçince seviye atlama animasyonu.
3. Oyun mantığı: her dal için yetenek ve güçlenme; aksesuarlar (GEAR) ve renkler.
4. İngilizce metinler (`lang-en.js`), GAME_DESIGN güncellemesi.
5. Denge ölçümü: tüm bölümler, eski stratejilerin sonucu değişmemeli; 4. seviyeli strateji zorlanarak kazanmalı.
