# Geri bildirim: Google E-Tablo kurulumu (bir kez, ~5 dk)

Oyundaki 💬 düğmesiyle gönderilen her bildirim sizin Google E-Tablonuza bir satır olarak düşer.
Oynayanların hesap açması gerekmez. Ekran görüntüleri Google Drive'ınızda "Dino Defence geri bildirim" klasörüne kaydedilir.

1. https://sheets.new adresinden yeni bir E-Tablo açın, adını "Dino Defence geri bildirim" yapın.
2. Menüden **Uzantılar → Apps Script**.
3. Açılan sayfadaki kodun hepsini silin, `tools/feedback-apps-script.gs` dosyasının içeriğini yapıştırın, 💾 Kaydet.
4. Sağ üstte **Dağıt → Yeni dağıtım** → tür olarak ⚙️ **Web uygulaması**:
   - Yürüten: **Ben**
   - Erişimi olan: **Herkes**
   → **Dağıt**. Google izin ister: hesabınızı seçin → "Gelişmiş" → "... (güvenli değil) sayfasına git" → **İzin ver**
   (kendi yazdığınız script olduğu için Google bu uyarıyı gösterir).
5. Çıkan **Web uygulaması URL'sini** (https://script.google.com/macros/s/…/exec) kopyalayıp Claude'a verin.
   Oyundaki `FB_URL` satırına yazılır, oyun yeniden derlenip GitHub'a gönderilir.

Okumak: E-Tablodaki "Geri bildirim" sayfası (telefonda Google E-Tablolar uygulaması). Claude'a "geri bildirimleri oku" demeniz de yeter.

Not: Adres herkese açık olduğu için biri bilerek gereksiz satır gönderebilir; aile/arkadaş testi için sorun değil.
Script'i değiştirirseniz **Dağıt → Dağıtımları yönet → düzenle → Yeni sürüm** ile güncelleyin (adres aynı kalır).
