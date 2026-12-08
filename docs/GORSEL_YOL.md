# Görsel yol haritası: daha zengin 2D ya da 3D

Bugün: Phaser 3 (2D), kendi iskelet animasyonumuz DinoRig (Spine benzeri, SVG parçalardan), tek dosya 4,8 MB.
Kingdom Rush da **2D**'dir: elle boyanmış karakterler + kare kare (frame) animasyon, sabit kamera, hafif perspektifli haritalar.
Yani "Kingdom Rush gibi görünmek" için 3D motora geçmek gerekmez; asıl fark sanat kalitesi ve animasyon miktarıdır.

## Seçenekler
| Yol | Ne demek | Artı | Eksi | Emek |
|---|---|---|---|---|
| **A. 2D'yi zenginleştir** (önerilen ilk adım) | Aynı motor; daha detaylı çizimler, daha çok animasyon karesi, ortam animasyonları, ışık/gölge | Kod aynen kalır, dosya küçük kalır, Playables'a uygun | Çizim emeği (insan sanatçı ya da üretim araçları) | Orta |
| **B. 3D modelden 2D sprite** ("pre-render") | Dinolar Blender'da 3D modellenir ve animasyonlanır, sabit açıdan kare kare görüntüye çevrilir; oyun yine 2D | 3D gibi derinlik ve yumuşak animasyon, oyun kodu değişmez, mobilde hızlı | Her animasyon için sprite atlası: dosya büyür (dino başına 1–3 MB); 8 yön gerekirse daha da büyür | Orta-yüksek |
| **C. Gerçek zamanlı 3D** | Three.js / Babylon.js (web) ya da Godot / Unity | Kamera dönebilir, ışık, 3D efekt | Oyun motoru katmanı yeniden yazılır; dosya ve yükleme süresi artar (Playables sınırı 15–30 MB); düşük telefonlarda yavaşlayabilir | Yüksek |

## Önerilen sıra
1. **Şimdi (oynanış öncelikli):** 2D'de kal. Oyun mantığı (`step`, dalgalar, denge) görselden ayrı; bu ayrımı korumak sonraki her yolu kolaylaştırır.
2. **Yakın:** sanat yönü belgesi (renk paleti, çizgi kalınlığı, ışık yönü), sonra bir dino + bir düşman üzerinde **örnek kalite denemesi**:
   - A yolu: elle çizilmiş daha detaylı parçalarla DinoRig (aynı araç zinciri).
   - B yolu: Blender'da low-poly model → 30 kare yürüme/saldırı → sprite atlası; Phaser'da yan yana karşılaştır.
3. **Orta:** seçilen yolla 9 dino + 19 düşman; haritalara ortam animasyonları (su, ağaç, kuş, araba), parçacık efektleri.
4. **Uzak (gerekirse):** gerçek 3D. Önce oyun mantığını motordan bağımsız bir modüle ayır (`sim.js`: dalgalar, hasar, hedefleme); görüntü katmanı Three.js ya da Godot olur. Mevcut denge botu aynı simülasyonu test etmeye devam eder.

## Dikkat
- **Telif:** Kingdom Rush'ın karakterleri, görselleri ve sesleri kopyalanamaz; yalnız "kalite seviyesi ve tür dili" hedeflenebilir.
- **Playables:** ilk yükleme küçük olmalı; B ve C yollarında sprite/model dosyaları bölüm bölüm sonradan yüklenmeli.
