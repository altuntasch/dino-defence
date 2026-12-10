# Teknik borç planı: kodu bölmek ve testleri genişletmek

> **Durum (Aralık 2026): 1. ve 2. adım tamamlandı, 3. adımın ilk kısmı yapıldı.**
> - **Testler:** `tools/test.cjs` (48 sn; `BAL=1` ile denge parmak izi).
> - **Kod:** `src/game/` altında parçalar (bkz. `src/game/README.md`). Birleşik metin eski `game.html` ile harfi harfine aynı çıktı.
> - **Silinen ölü kod:** Claude geri bildirim yolu, "Yakında" mod notu.
> - **Kalan:** Sabitleri adlandırmak, bölüm verisini saf veriye yaklaştırmak (v2 ve 50 bölüm için).

## Sorun ne?
Oyunun tamamı tek bir dosyada:
- `src/game/game.html`: ~3.800 satır, içinde HTML, CSS, oyun verileri, oyun mantığı, ses, müzik ve arayüz.

Bugün çalışıyor ama:
- **Her değişiklikte** dev bir dosyada arama yapılıyor. Bir yerdeki değişiklik başka bir yeri bozabiliyor; örneğin yanlış yerde aynı isimli bir değişken.
- **Bölüm verileri** (30 bölümün haritaları ve dalgaları) kodun içinde. v2'ye (3D) ya da mağaza sürümüne taşımak zor.
- **Elle kontrol:** Test olarak yalnız denge botu ve birkaç tek seferlik betik var. "Hiçbir şey bozulmadı" demek için her seferinde elle bakılıyor.

## Hedef
**Oyuncu açısından hiçbir şey değişmeyecek.**
- Çıktı yine tek dosya (`dist/index.html`): GitHub Pages, iPhone ana ekranı ve YouTube Playables aynen çalışacak.
- Değişen sadece kaynak kodun düzeni.

## Adımlar

### 1. Önce güvenlik ağı: otomatik testler (`tools/test.cjs`)
Her adımdan önce ve sonra tek komutla çalışacak:
- Oyun hatasız açılıyor; menü, Kamp, Rehber ve Bilgi pencereleri açılıp kapanıyor.
- 30 bölümün her biri başlıyor ve 15 saniye hatasız oynuyor (dinolar yerleşiyor, dalga başlıyor).
- **Kayıt:** Bölüm kazan, sayfayı yenile, yıldız ve sonraki bölüm duruyor.
- Kahramanlık kuralı ve Sonsuz mod çalışıyor; yumurta alınabiliyor.
- **İngilizce taraması:** Ekranda Türkçe metin kalmıyor.
- **Dik ekran:** Arayüz taşmıyor.
- **YouTube Playables taklidi:** Dış istek yok, kayıt SDK'ya gidiyor.
- **Denge "parmak izi":** 5 bölümde botun sonucu bilinen aralıkta.

### 2. Mekanik bölme (davranış değişmeden)
`game.html`'deki bölüm başlıkları zaten var; her bölüm kendi dosyasına taşınır. Derleme aracı dosyaları sırayla birleştirir.

| Yeni dosya | İçerik |
|---|---|
| `src/game/index.html` | Sayfa iskeleti (menüler, düğmeler) |
| `src/game/style.css` | Tüm görünüm kuralları |
| `src/game/js/store.js` | Kayıt (localStorage, IndexedDB yedeği, YouTube kaydı) |
| `src/game/js/data-dinos.js` | Dino özellikleri, uzmanlıklar, etiketler, replikler |
| `src/game/js/data-enemies.js` | Hayvanlar, bosslar, tanıtımlar, "iyi gelir" tabloları |
| `src/game/levels/act1.js`, `act2.js`, `act3.js` | 30 bölümün haritaları ve dalgaları (10'ar bölüm) |
| `src/game/js/meta.js` | Modlar, Kahramanlık kuralları, Kamp, başarımlar, gardırop |
| `src/game/js/scene.js` | Phaser sahnesi, yükleme, çizim |
| `src/game/js/sim.js` | Simülasyon: hayvan hareketi, hasar, dalgalar |
| `src/game/js/dinos.js` | Dino saldırıları ve seviye atlama |
| `src/game/js/hero.js` | Anne Dino ve Kompi sürüsü |
| `src/game/js/props.js` | Haritaya dokunulan nesneler (köprü, çığ, lav, kaburga…) |
| `src/game/js/audio.js` | Ses efektleri ve müzik |
| `src/game/js/ui.js` | Üst çubuk, dino kartı, menüler, Rehber, Kamp ekranı |
| `src/game/js/feedback.js` | Görüş gönderme |
| `src/game/js/boot.js` | Ekran ölçekleme ve başlatma |

**Güvence:**
- İlk taşımada derleme aracının birleştirdiği metin bugünkü `game.html` ile **harfi harfine aynı** çıkacak. Böylece hiçbir davranışın değişmediği kanıtlanmış olur.
- Bu, bir modül sistemine geçmeden (aynı ortak alan) yapılır; en düşük riskli yol budur.

### 3. Küçük temizlikler (ayrı adımlar, her biri testten geçerek)
- Kullanılmayan eski kodları silmek: kapalı "Claude geri bildirim" yolu, eski "Yakında" mod notu, eski renk tülü kodları.
- Tekrar eden sayıları (ölçekler, süreler) adlandırılmış sabitlere toplamak.
- Bölüm verisini saf veri biçimine (JSON) yaklaştırmak. Böylece v2 ve "50 bölüm" fikri bu veriyi doğrudan kullanır.

### Yapmayacaklarımız
- TypeScript, React, webpack gibi büyük araç değişiklikleri: bu boyutta oyun için gereksiz risk.
- Oyun mantığını yeniden yazmak: sadece taşıma ve temizlik.

## Süre ve risk
- **Süre:** Testler 1 oturum, bölme 1 oturum, temizlik 1 oturum.
- **Risk:** Düşük. Her adım testten ve "harfi harfine aynı çıktı" kontrolünden geçer. Sorun çıkarsa o adım geri alınır.
- **Kazanç:**
  - Değişiklikler daha hızlı ve güvenli olur.
  - Yeni bölüm eklemek bir dosyaya yazmak kadar kolaylaşır.
  - Mağaza paketine (Capacitor) ve v2'ye hazır bir yapı olur.
