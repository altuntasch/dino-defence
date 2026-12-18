// Oyunun tamamını tek bir HTML dosyası olarak derler -> dist/index.html (kaynak: src/game/parts.json'daki parçalar)
// Tüm görseller, rig verileri ve oyun verisi gömülür; yalnızca Phaser CDN'den yüklenir.
// Çalıştır: node tools/build-game.cjs  (önce export-rig.cjs, render-assets.cjs, render-backgrounds.cjs)
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const b64 = (f, mime = 'image/png') => `data:${mime};base64,` + fs.readFileSync(f).toString('base64');
// Görseller ayrı dosya olarak yazılır (a/ klasörü) ve yalnız gerektiğinde yüklenir: ilk açılış küçük kalır.
// PNG'ler WebP'ye çevrilir (sprite sayfaları kayıpsız, küçük resimler kalite 90). Dosya adı içerik özetini taşır: tarayıcı önbelleği güvenli.
const crypto = require('crypto'), { execFileSync } = require('child_process');
const CACHE = path.join(ROOT, 'build', 'webp'), FILES = [], JOBS = [];
const hash = (f) => crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 10);
function asset(src, name, mode) { // mode: 'copy' (zaten webp) | 'lossless' | kalite sayısı
  const h = hash(src), rel = `a/${name}.${h.slice(0, 8)}.webp`;
  const cached = mode === 'copy' ? src : path.join(CACHE, `${h}-${mode}.webp`);
  if (mode !== 'copy') JOBS.push([src, cached, mode]);
  FILES.push({ rel, abs: cached }); return rel;
}
const NEED = ['dino_raptor', 'dino_trex', 'dino_stego', 'dino_pachy', 'dino_trike', 'dino_brachio', 'dino_ptera', 'dino_mosa', 'dino_compy', 'dino_maia', 'dino_spino', 'dino_dilo', 'dino_para', 'dino_ankylo', 'dino_theri', 'dino_carno', 'dino_quetz', 'dino_allo', 'dino_micro', 'dino_bary', 'dino_troo', 'dino_giga', 'prop_in',
  'enemy_tavuk', 'enemy_horoz', 'enemy_hindi', 'enemy_koyun', 'enemy_kuzu', 'enemy_dana', 'enemy_antilop', 'enemy_bizon', 'enemy_ordek', 'enemy_deve', 'enemy_tilki', 'enemy_kartal', 'enemy_guvercin', 'enemy_marti', 'enemy_kapibara', 'enemy_rengeyigi', 'enemy_domuz', 'enemy_yarasa', 'enemy_kaplumbaga', 'enemy_okuz', 'enemy_ucankeci', 'enemy_kurt', 'enemy_coban', 'enemy_timsah', 'enemy_kopekbaligi', 'enemy_ayi', 'enemy_boga', 'prop_yuva'];
const BGS = ['level1_bg', 'level2_bg', 'level3_bg', 'level3_tide', 'level4_bg', 'level5_bg', 'level6_bg', 'level6_lights', 'level7_bg', 'level8_bg', 'level9_bg', 'level10_bg', 'level11_bg', 'level12_bg', 'level13_bg', 'level14_bg', 'level15_bg', 'level16_bg', 'level17_bg', 'level18_bg', 'level19_bg', 'level20_bg', 'level21_bg', 'level22_bg', 'level23_bg', 'level24_bg', 'level25_bg', 'level26_bg', 'level27_bg', 'level28_bg', 'level29_bg', 'level30_bg'];
const chars = {}, thumbs = {}, bgs = {};
for (const n of NEED) {
  const d = path.join(ROOT, 'art', 'rig', n);
  chars[n] = { json: JSON.parse(fs.readFileSync(path.join(d, `${n}.json`), 'utf8')), atlas: fs.readFileSync(path.join(d, `${n}.atlas`), 'utf8'), png: asset(path.join(d, `${n}.png`), 'rig/' + n, 'lossless') };
  thumbs[n] = asset(path.join(ROOT, 'art', 'export', 'png', `${n}@1x.png`), 'th/' + n, 90);
}
const cosm = {}; for (const f of fs.readdirSync(path.join(ROOT, 'art', 'cosmetics')).filter((f) => f.endsWith('.png'))) cosm[f.slice(0, -4)] = asset(path.join(ROOT, 'art', 'cosmetics', f), 'cosm/' + f.slice(0, -4), 'lossless');
for (const n of BGS) bgs[n] = asset(path.join(ROOT, 'art', 'backgrounds', `${n}.webp`), 'bg/' + n, 'copy');
if (JOBS.length) execFileSync('python3', [path.join(__dirname, 'webp.py')], { input: JSON.stringify(JOBS) });
const PHASER_REL = 'a/phaser-3.90.0.min.js'; FILES.push({ rel: PHASER_REL, abs: path.join(ROOT, 'vendor', 'phaser-3.90.0.min.js') });
function writeAssets(dir) { // a/ klasörünü baştan yaz (eski özetli dosyalar kalmasın)
  fs.rmSync(path.join(dir, 'a'), { recursive: true, force: true });
  for (const f of FILES) { const t = path.join(dir, f.rel); fs.mkdirSync(path.dirname(t), { recursive: true }); fs.copyFileSync(f.abs, t); }
}
const assets = {
  dinos: JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'dinos.json'), 'utf8')),
  enemies: JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'enemies.json'), 'utf8')),
  chars, thumbs, bgs, cosm,
};
// Kaynak parçalar (src/game/parts.json sırasıyla) birleştirilip tek sayfa olur: sayfa iskeleti, görünüm, oyun kodu, bölümler
const GAME = path.join(ROOT, 'src', 'game');
const tpl = JSON.parse(fs.readFileSync(path.join(GAME, 'parts.json'), 'utf8')).map((f) => fs.readFileSync(path.join(GAME, f), 'utf8')).join('');
// Dış istek yok: Phaser ve yazı tipi dosyanın içine gömülür (çevrimdışı çalışır, YouTube Playables kuralı)
const V = (f) => path.join(ROOT, 'vendor', f);
const font = (f, range) => `@font-face{font-family:'Baloo 2';font-style:normal;font-weight:600 800;font-display:swap;src:url(${b64(V(f), 'font/woff2')}) format('woff2');unicode-range:${range}}`;
const fonts = font('baloo2-latin-ext.woff2', 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF')
  + font('baloo2-latin.woff2', 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD');
const NOTICE = '<!--\nDino Defence. Görseller, müzik ve sesler bu projede üretilmiştir (müzik ve efektler kodla sentezlenir).\n\n'
  + 'Üçüncü taraf yazılım ve yazı tipi:\n\n* Phaser 3.90.0 (https://phaser.io)\n' + fs.readFileSync(path.join(ROOT, 'vendor', 'PHASER_LICENSE.md'), 'utf8').replace(/--/g, '- -')
  + '\n* Baloo 2 yazı tipi — Copyright 2019 The Baloo 2 Project Authors (https://github.com/EkType/Baloo2).\n  SIL Open Font License, Version 1.1 — https://openfontlicense.org\n-->\n';
const html = tpl.replace("'__BUILD__'", () => JSON.stringify(new Date().toISOString().slice(0, 16).replace('T', ' ')))
  .replace('<head>', () => '<head>\n' + NOTICE)
  .replace('/*__DINORIG__*/', () => fs.readFileSync(path.join(ROOT, 'src', 'anim', 'dinorig.js'), 'utf8'))
  .replace('/*__LANG__*/', () => fs.readFileSync(path.join(ROOT, 'src', 'game', 'lang-en.js'), 'utf8'))
  .replace('/*__ASSETS__*/', () => 'const ASSETS = ' + JSON.stringify(assets).replace(/</g, '\\u003c') + ';')
  .replace(/<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/phaser@[^"]+"><\/script>/, () => `<script src="${PHASER_REL}"></script>`)
  .replace(/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\s*<link href="https:\/\/fonts\.googleapis\.com[^>]+>/, () => `<style>${fonts}</style>`);
if (/cdn\.jsdelivr|fonts\.googleapis/.test(html)) throw new Error('dış bağlantı kaldı');
fs.mkdirSync(path.join(ROOT, 'dist'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'dist', 'index.html'), html);
writeAssets(path.join(ROOT, 'dist'));
for (const n of [192, 512]) fs.copyFileSync(path.join(ROOT, 'art', 'icon', `icon-${n}.png`), path.join(ROOT, 'dist', `icon-${n}.png`));
fs.writeFileSync(path.join(ROOT, 'dist', 'manifest.webmanifest'), JSON.stringify({
  name: 'Dino Defence', short_name: 'Dino Defence', lang: 'tr', start_url: './', scope: './', display: 'fullscreen', orientation: 'landscape',
  background_color: '#1c2a18', theme_color: '#1c2a18',
  icons: [192, 512].map((n) => ({ src: `icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png', purpose: 'any maskable' })),
}, null, 2));
fs.writeFileSync(path.join(ROOT, 'dist', 'sw.js'), `// Dino Defence service worker: önce ağ (her açılışta en yeni sürüm), ağ yoksa önbellek (çevrimdışı oyun)
const C = 'dino-defence-v2'; // görseller ayrı dosya: kurulumda hepsi önbelleğe alınır (çevrimdışı oyun)
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png']).then(() => c.addAll(${JSON.stringify(FILES.map((f) => f.rel))})).catch(() => {}))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !(u.origin === location.origin)) return;
  if (u.pathname.includes('/a/')) { // özetli görseller hiç değişmez: önce önbellek
    e.respondWith(caches.match(e.request).then((m) => m || fetch(e.request).then((r) => { if (r.ok) { const k = r.clone(); caches.open(C).then((c) => c.put(e.request, k)); } return r; }))); return; }
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => { if (r.ok || r.type === 'opaque') { const k = r.clone(); caches.open(C).then((c) => c.put(e.request, k)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then((m) => m || caches.match('./'))));
});
`);
// YouTube Playables paketi: SDK betiği ilk sırada; manifest/servis çalışanı yok
const pl = html.replace('const FB_ON = true;', 'const FB_ON = false;').replace("DD_ADS = false;", 'DD_ADS = true;') /* YouTube'un kendi reklamları */.replace('<head>', '<head>\n<script src="https://www.youtube.com/game_api/v1"></script>')
  .replace(/<link rel="manifest"[^>]*>\s*/, '').replace(/<link rel="apple-touch-icon"[^>]*>\s*/, '');
fs.mkdirSync(path.join(ROOT, 'dist-playables'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'dist-playables', 'index.html'), pl);
writeAssets(path.join(ROOT, 'dist-playables'));
// Portal paketleri (dist-portals/<ad>/): platform SDK'sı + reklam açık; geri bildirim formu, servis çalışanı ve manifest yok.
// GameDistribution oyun kimliği hesap açılınca GD_ID ortam değişkeniyle verilir.
const PORTALS = { crazygames: {}, poki: {}, gamedistribution: { pre: `const DD_GD_ID = ${JSON.stringify(process.env.GD_ID || '')};` } };
for (const [name, o] of Object.entries(PORTALS)) {
  const ph = html.replace('const FB_ON = true;', 'const FB_ON = false;').replace("const DD_PLATFORM = 'web', DD_ADS = false;", () => `${o.pre || ''}const DD_PLATFORM = '${name}', DD_ADS = true;`)
    .replace(/<link rel="manifest"[^>]*>\s*/, '').replace(/<link rel="apple-touch-icon"[^>]*>\s*/, '');
  if (!ph.includes(`DD_PLATFORM = '${name}'`)) throw new Error('platform ayarı yazılamadı: ' + name);
  const dir = path.join(ROOT, 'dist-portals', name); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'index.html'), ph); writeAssets(dir);
}
const asz = FILES.reduce((t, f) => t + fs.statSync(f.abs).size, 0);
console.log(`✓ dist/index.html (${(html.length / 1024 / 1024).toFixed(2)} MB) + a/ (${FILES.length} dosya, ${(asz / 1024 / 1024).toFixed(2)} MB) · dist-playables/ · dist-portals/{${Object.keys(PORTALS).join(',')}}`);
