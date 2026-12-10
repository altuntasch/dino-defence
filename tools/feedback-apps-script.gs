// Dino Defence geri bildirim alıcısı — Google E-Tablo > Uzantılar > Apps Script'e yapıştırın, "Web uygulaması" olarak dağıtın.
// Oyun her bildirimi buraya POST eder; satır "Geri bildirim" sayfasına eklenir, ekran görüntüsü Drive'da
// "Dino Defence geri bildirim" klasörüne kaydedilir (dosyalar yalnız sizde, herkese açılmaz).
const SHEET = 'Geri bildirim';
const COLS = ['Zaman', 'Tür', 'İsim', 'Yazı', 'Bölüm', 'Dalga', 'Süre (sn)', 'Yumurta', 'Kehribar', 'Dinolar', 'Mod', 'Dil', 'Ekran', 'Sürüm', 'Cihaz', 'Ekran görüntüsü'];
const CAT = { hata: '🐞 Hata', denge: '⚖️ Zor/Kolay', fikir: '💡 Fikir', sevdim: '❤️ Beğendim', anket: '📊 Bölüm anketi' };

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET);
    if (!sh) { sh = ss.insertSheet(SHEET); sh.appendRow(COLS); sh.setFrozenRows(1); sh.getRange(1, 1, 1, COLS.length).setFontWeight('bold'); }
    let link = '';
    if (typeof d.img === 'string' && d.img.indexOf('data:image/jpeg;base64,') === 0 && d.img.length < 400000) {
      const blob = Utilities.newBlob(Utilities.base64Decode(d.img.split(',')[1]), 'image/jpeg', 'geri-bildirim-' + Date.now() + '.jpg');
      link = folder_().createFile(blob).getUrl();
    }
    const safe = (v, n) => { const s = String(v == null ? '' : v).slice(0, n || 200); return /^[=+\-@]/.test(s) ? "'" + s : s; }; // formül gibi başlayan yazıları düz metin yap
    sh.appendRow([new Date(), CAT[d.cat] || safe(d.cat, 20), safe(d.name, 40), safe(d.text, 600), d.level ? d.level + ' ' + safe(d.levelName, 40) : 'Menü',
      d.wave, d.time, d.eggs, d.amber, safe(d.dinos, 200), safe(d.mode, 20), safe(d.lang, 5), safe(d.screen, 20), safe(d.build, 30), safe(d.ua, 160), link]);
  } finally { lock.releaseLock(); }
  return ContentService.createTextOutput('ok');
}

function doGet() { return ContentService.createTextOutput('Dino Defence geri bildirim alıcısı çalışıyor.'); }

function folder_() {
  const it = DriveApp.getFoldersByName('Dino Defence geri bildirim');
  return it.hasNext() ? it.next() : DriveApp.createFolder('Dino Defence geri bildirim');
}
