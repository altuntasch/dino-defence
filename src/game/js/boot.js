// js/boot.js: Ölçekleme (yatay/dik ekran, tam ekran) ve oyunun başlatılması. Oyun kodu bloğu burada kapanır.
// ===================================================================== ölçekleme + başlat
let lastVP = '';
function viewport() { // iOS ana ekran uygulamasında döndürme sonrası innerWidth geç güncellenir: en güvenilir ölçüyü al
  const de = document.documentElement, vv = window.visualViewport;
  let w = de.clientWidth || innerWidth, h = de.clientHeight || innerHeight;
  if (vv && vv.width > 0) { w = Math.min(w, Math.round(vv.width * vv.scale)); h = Math.min(h, Math.round(vv.height * vv.scale)); }
  const land = matchMedia('(orientation: landscape)').matches;
  if (land && h > w) [w, h] = [h, w]; // yön bilgisi ölçüden önce güncellenirse
  return [w, h];
}
function fit() {
  const cs = getComputedStyle(document.body), [vw, vh] = viewport();
  lastVP = vw + 'x' + vh;
  const pw = vw - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), ph = vh - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
  const portrait = ph > pw * 1.15; // dik ekran: harita tam genişlikte ortada, arayüz üstte ve altta
  document.body.classList.toggle('portrait', portrait);
  SW = portrait ? W : Math.round(Math.max(W, Math.min(WMAX, H * pw / ph)) / 2) * 2; // uzun ekranda sahne yanlara genişler
  let k = Math.min(pw / SW, ph / H); const st = $('stage'), gm = $('game');
  if (portrait) {
    const mk = pw / SW, mh = H * mk; k = Math.min(pw / 860, ph / 1100);
    /* dik ekran: üstte durum çubuğu, altında ipucu alanı, sonra harita; yetenek düğmeleri haritanın hemen altında, kalan boşlukta bulanık manzara */
    const rs = document.documentElement.style; rs.setProperty('--k', k);
    const g = Math.round(pw * 0.03), hudB = Math.round(k * 16) + ($('top').offsetHeight || Math.round(k * 150)), ctlH = $('abil').offsetHeight || Math.round(k * 70), wpH = Math.round(k * 44);
    const zone = Math.max(g, Math.min(Math.round(ph * 0.15), (ph - hudB - mh - ctlH - wpH - g * 3) * 0.45)), my = Math.round(hudB + zone), ctlB = Math.round(my + mh + g + ctlH);
    rs.setProperty('--hudB', hudB + 'px'); rs.setProperty('--mapB', Math.round(my + mh) + 'px'); rs.setProperty('--ctlB', ctlB + 'px');
    document.body.classList.toggle('roomy', ph - ctlB - wpH > Math.max(70, ph * 0.12)); document.body.classList.toggle('sheetlow', ph - ctlB - wpH > k * 330);
    MAPK = mk; MAPY = my;
    st.style.width = pw + 'px'; st.style.height = ph + 'px'; gm.style.top = my + 'px'; gm.style.height = mh + 'px'; gm.style.bottom = 'auto';
  } else {
    MAPK = k; MAPY = 0; st.style.width = SW * k + 'px'; st.style.height = H * k + 'px'; gm.style.top = gm.style.height = gm.style.bottom = '';
  }
  if (typeof game !== 'undefined' && game.scale && (game.scale.gameSize.width !== SW)) { game.scale.resize(SW, H); if (scene && scene.cameras) { scene.cameras.resize(SW, H); scene.cameras.main.setScroll(-OFFX(), 0); } } document.documentElement.style.setProperty('--k', k); document.body.classList.toggle('small', k < 0.6);
  if ($('hint').style.display === 'block') showHint();
  if (typeof game !== 'undefined') game.scale.refresh();
}
addEventListener('resize', fit); fit();
if (window.visualViewport) visualViewport.addEventListener('resize', fit);
addEventListener('orientationchange', () => [60, 250, 600, 1200].forEach((t) => setTimeout(fit, t)));
addEventListener('pageshow', () => setTimeout(fit, 100));
setInterval(() => { const [w, h] = viewport(); if (w + 'x' + h !== lastVP) fit(); else healCanvas(); }, 700); // olay kaçarsa yakala
function healCanvas() { // tuval sahneden darsa (ör. ana ekran uygulamasında ölçüler açılıştan sonra değişirse) yeniden boyutlandır
  if (typeof game === 'undefined' || !game.canvas) return; const c = game.canvas.getBoundingClientRect(), s = $('game').getBoundingClientRect();
  if (Math.abs(c.width - s.width) > 3 || Math.abs(c.height - s.height) > 3) { game.scale.setGameSize(SW, H); game.scale.displaySize.setAspectRatio(SW / H); if (scene && scene.cameras) { scene.cameras.resize(SW, H); scene.cameras.main.setScroll(-OFFX(), 0); } game.scale.refresh(); }
}
// çevrimdışı oyun + otomatik güncelleme (yalnız https'te)
if (!YT && DD_PLATFORM === 'web' && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
// ---- tam ekran: düğme + telefonu yan çevirip ilk dokunuşta otomatik
const FS = {
  el: document.documentElement,
  can() { return !YT && DD_PLATFORM === 'web' && !!(this.el.requestFullscreen || this.el.webkitRequestFullscreen); }, // portallar kendi tam ekran düğmesini sunar
  on() { return !!(document.fullscreenElement || document.webkitFullscreenElement) || matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone; },
  async enter() {
    try { await (this.el.requestFullscreen ? this.el.requestFullscreen({ navigationUI: 'hide' }) : this.el.webkitRequestFullscreen()); } catch (e) { return; }
    if (landscape()) try { await screen.orientation.lock('landscape'); } catch (e) {}
  },
  exit() { (document.exitFullscreen || document.webkitExitFullscreen).call(document); },
  toggle() {
    if (!this.can()) return toast(/iP(hone|od)/.test(navigator.userAgent) ? 'iPhone\'da tam ekran: Paylaş ⬆️ → Ana Ekrana Ekle, sonra simgeden aç.' : 'Bu tarayıcı tam ekranı desteklemiyor.', 5000);
    if (document.fullscreenElement || document.webkitFullscreenElement) this.exit(); else this.enter();
  },
  ui() {
    if (YT) { $('b-fs').style.display = $('b-fs2').style.display = 'none'; $('fsnote').textContent = ''; return; } // Playables kendi tam ekranını yönetir
    const on = this.on(); $('b-fs').style.display = on && !(document.fullscreenElement || document.webkitFullscreenElement) ? 'none' : '';
    $('b-fs2').style.display = on ? 'none' : '';
    $('fsnote').textContent = tt(on ? 'Prototip: tüm leveller açık.' : this.can() ? 'Telefonu yan çevirip ekrana dokununca tam ekrana geçer.' : 'iPhone: Paylaş ⬆️ → Ana Ekrana Ekle ile tam ekran oynanır.');
  },
};
$('b-fs').onclick = $('b-fs2').onclick = (ev) => { ev.stopPropagation(); FS.toggle(); };
let fsAsked = false;
const landscape = () => matchMedia('(orientation: landscape)').matches;
addEventListener('pointerup', () => { if (!fsAsked && FS.can() && !FS.on() && matchMedia('(pointer: coarse)').matches && landscape()) { fsAsked = true; FS.enter(); } }, true);
addEventListener('orientationchange', () => { fsAsked = false; });
for (const ev of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(ev, () => { FS.ui(); setTimeout(fit, 120); });
if (YT) $('b-lang').style.display = 'none'; // Playables'ta dil YouTube ayarından gelir
$('b-lang').onclick = () => { store.set('dd-lang', LANG === 'en' ? 'tr' : 'en'); setTimeout(() => location.reload(), 400); };
const langPick = () => YT ? YT.system.getLanguage().catch(() => 'tr') : store.get('dd-lang') || navigator.language || 'tr'; // Playables: dil her açılışta YouTube'dan alınır, buluta kaydedilmez (kural)
if (!YT) setLang(/^tr/i.test(langPick()) ? 'tr' : 'en');
if ($('boottx')) $('boottx').textContent = LANG === 'en' ? 'Loading…' : 'Yükleniyor…';
FS.ui();
if (document.fonts) document.fonts.load('800 30px "Baloo 2"').catch(() => {}); // haritadaki yazılar ilk karede de doğru yazı tipiyle çizilsin
store.ready = store.ready.then(async () => { if (YT) setLang(/^tr/i.test(await langPick()) ? 'tr' : 'en'); FS.ui(); }); // bölüm listesi açılınca çizilir; Playables kaydı ve dili gelince yenile
G = freshState();
var game = new Phaser.Game({ type: Phaser.AUTO, parent: 'game', width: SW, height: H, backgroundColor: '#3b6630', scene: [Play], loader: { imageLoadType: 'HTMLImageElement' }, // görseller ayrı dosya: <img> ile (file:// ve her sunucuda çalışır)
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH }, render: { antialias: true }, banner: false });
game.events.once('ready', () => { fit(); healCanvas(); }); // açılışta döndürme ölçüsü kaçtıysa
window.__dd = { get G() { return G; }, PLAT, quiet: () => quiet(), LEVELS, ENEM, sample, tap: (x, y) => onTap({ worldX: x * U, worldY: y * U }), maxLv: () => hrule().maxLv || 3, buyEgg: () => buyEgg(), setMode: (m) => { MODE = m; }, get LV() { return LV; }, get R() { return ROUTES; }, get S() { return scene; }, startLevel, finish, place: (i, t) => place(G.slots[i], t), spec: (i, k) => { const d = G.slots[i].dino; if (!d || !canSpec(d) || G.amber < specCost(d.type)) return false; G.amber -= specCost(d.type); d.spent += specCost(d.type); d.spec = k; if (d.type === 'ptera' && k === 'a') d.mode = 'guclu'; levelUp(d); return true; }, upgrade: (i) => { const d = G.slots[i].dino; if (!d || d.level >= (hrule().maxLv || 3)) return true; const c = upCost(d.type, d.level); if (G.amber < c) return false; G.amber -= c; d.spent += c; levelUp(d); return true; }, clearLog, step, roar, castMeteor, trafficTap, stableTap, game, sheet: (i) => { G.sel = G.slots[i]; G.pick = null; openSheet(); } };
}
