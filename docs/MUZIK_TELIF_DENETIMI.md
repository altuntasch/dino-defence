# Müzik, ses ve lisans denetimi (Aralık 2026)

> Hukuki görüş değildir; mağaza yayını öncesi bir avukata danışılması önerilir.

## Müzik nasıl üretiliyor
- Oyunda **hiç ses ya da müzik dosyası yok**. Müzik, tarayıcının ses motoruyla (Web Audio) kod içinde anlık sentezlenir (`game.html` → `THEMES`, `musicTick`).
- Her bölümün teması: tempo, ana nota, gam (majör, minör, dorian, lidyen, hicaz), 4 akorluk dizi, çalgı tınısı (marimba, flüt, arp, pirinç, sentez…) ve davul kalıbı.
- Ezgi: her bölümün sabit "tohum" sayısından **sözde rastgele** üretilen 16 adımlık kısa bir motif; gam derecelerinden seçilir. Var olan bir şarkıdan nota alınmadı, örnek (sample) kullanılmadı.
- Dalgada davul, boss gelince alçak bas nabzı eklenir.

## Telif değerlendirmesi
| Öğe | Durum |
|---|---|
| Gamlar (majör, minör, hicaz makamı dizisi vb.) | Kimsenin tekelinde değil |
| Akor dizileri (I–V–vi–IV gibi) | Telif konusu olmaz; binlerce şarkıda ortak |
| Davul kalıpları (rock, marş, davul-zurna ritmi) | Genel ritimler; telif konusu olmaz |
| Ezgiler | Rastgele üretilmiş kısa motifler; bilinen bir eseri bilerek taklit etmiyor. Risk çok düşük |
| Ses efektleri (kükreme, ısırık, su, meteor…) | Hepsi kodla sentezleniyor; dışarıdan ses kaydı yok |
| Sonuç | **Müzik ve seslerde telif riski görünmüyor.** Oyun sahibi müziğin de sahibi sayılır |

## Üçüncü taraf lisanslar
| Öğe | Lisans | Gereken | Durum |
|---|---|---|---|
| Phaser 3.90.0 (oyun motoru) | MIT | Telif ve izin metni dağıtımda bulunmalı | ✓ Aralık 2026'dan beri `dist/index.html` başındaki yorumda tam MIT metni |
| Baloo 2 yazı tipi | SIL OFL 1.1 | Telif notu ve lisans bilgisi; yazı tipi tek başına satılamaz | ✓ aynı yorumda; oyuna gömülü kullanım serbest |
| YouTube Playables SDK | YouTube koşulları | Yalnız Playables sürümünde yüklenir | ✓ |

## Denetimde bulunup düzeltilenler
1. **Bölüm 11–20'nin kendi müziği yoktu**: hepsi 1. bölümün temasını çalıyordu. Her birine ayrı tema eklendi
   (çöl: hicaz + davul, kanallar: arp, buzul: yavaş metal tını, mantar ormanı: lidyen marimba, ateş dağı finali: hicaz + marş davulu…).
2. **Lisans notları dağıtımda yoktu**: Phaser MIT metni ve Baloo 2 OFL notu derlemede dosyanın başına eklendi.

## Öneri
- Mağaza sayfasına "Müzik ve sesler oyuna özgü olarak üretilmiştir" notu eklenebilir.
- İstenirse ana menüye küçük bir "Hakkında / Lisanslar" penceresi konabilir.
