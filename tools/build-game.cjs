// Oyunun tamamını (Level 1-6) tek bir HTML dosyası olarak derler -> dist/index.html
// Tüm görseller, rig verileri ve oyun verisi gömülür; yalnızca Phaser CDN'den yüklenir.
// Çalıştır: node tools/build-game.cjs  (önce export-rig.cjs, render-assets.cjs, render-backgrounds.cjs)
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const b64 = (f, mime = 'image/png') => `data:${mime};base64,` + fs.readFileSync(f).toString('base64');
const NEED = ['dino_raptor', 'dino_trex', 'dino_stego', 'dino_pachy', 'dino_trike', 'dino_brachio', 'dino_ptera', 'dino_mosa', 'dino_compy', 'dino_maia', 'prop_in',
  'enemy_tavuk', 'enemy_horoz', 'enemy_hindi', 'enemy_koyun', 'enemy_kuzu', 'enemy_dana', 'enemy_antilop', 'enemy_bizon', 'enemy_ordek', 'prop_yuva'];
const BGS = ['level1_bg', 'level2_bg', 'level3_bg', 'level3_tide', 'level4_bg', 'level5_bg', 'level6_bg', 'level6_lights', 'level7_bg', 'level8_bg', 'level9_bg', 'level10_bg'];
const chars = {}, thumbs = {}, bgs = {};
for (const n of NEED) {
  const d = path.join(ROOT, 'art', 'rig', n);
  chars[n] = { json: JSON.parse(fs.readFileSync(path.join(d, `${n}.json`), 'utf8')), atlas: fs.readFileSync(path.join(d, `${n}.atlas`), 'utf8'), png: b64(path.join(d, `${n}.png`)) };
  thumbs[n] = b64(path.join(ROOT, 'art', 'export', 'png', `${n}@1x.png`));
}
for (const n of BGS) bgs[n] = b64(path.join(ROOT, 'art', 'backgrounds', `${n}.webp`), 'image/webp');
const assets = {
  dinos: JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'dinos.json'), 'utf8')),
  enemies: JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'enemies.json'), 'utf8')),
  chars, thumbs, bgs,
};
const tpl = fs.readFileSync(path.join(ROOT, 'src', 'game', 'game.html'), 'utf8');
const html = tpl.replace('/*__DINORIG__*/', () => fs.readFileSync(path.join(ROOT, 'src', 'anim', 'dinorig.js'), 'utf8'))
  .replace('/*__ASSETS__*/', () => 'const ASSETS = ' + JSON.stringify(assets).replace(/</g, '\\u003c') + ';');
fs.mkdirSync(path.join(ROOT, 'dist'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'dist', 'index.html'), html);
for (const n of [192, 512]) fs.copyFileSync(path.join(ROOT, 'art', 'icon', `icon-${n}.png`), path.join(ROOT, 'dist', `icon-${n}.png`));
fs.writeFileSync(path.join(ROOT, 'dist', 'manifest.webmanifest'), JSON.stringify({
  name: 'Dino Defence', short_name: 'Dino Defence', lang: 'tr', start_url: './', scope: './', display: 'fullscreen', orientation: 'landscape',
  background_color: '#1c2a18', theme_color: '#1c2a18',
  icons: [192, 512].map((n) => ({ src: `icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png', purpose: 'any maskable' })),
}, null, 2));
fs.writeFileSync(path.join(ROOT, 'dist', 'sw.js'), `// Dino Defence service worker: önce ağ (her açılışta en yeni sürüm), ağ yoksa önbellek (çevrimdışı oyun)
const C = 'dino-defence-v1';
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png']).catch(() => {}))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !(u.origin === location.origin || u.hostname === 'cdn.jsdelivr.net' || u.hostname.endsWith('googleapis.com') || u.hostname.endsWith('gstatic.com'))) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => { if (r.ok || r.type === 'opaque') { const k = r.clone(); caches.open(C).then((c) => c.put(e.request, k)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then((m) => m || caches.match('./'))));
});
`);
console.log(`✓ dist/index.html (${(html.length / 1024 / 1024).toFixed(2)} MB)`);
