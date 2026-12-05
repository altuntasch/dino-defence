// Level 1 oynanabilir sürümünü tek bir HTML dosyası olarak derler -> dist/level1.html
// Tüm görseller, rig verileri ve oyun verisi gömülür; yalnızca Phaser CDN'den yüklenir.
// Çalıştır: node tools/build-level1.cjs  (önce export-rig.cjs ve render-assets.cjs)
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const b64 = (f, mime = 'image/png') => `data:${mime};base64,` + fs.readFileSync(f).toString('base64');
const NEED = ['dino_raptor', 'dino_trex', 'dino_stego', 'dino_pachy', 'enemy_tavuk', 'enemy_horoz', 'enemy_hindi', 'enemy_koyun', 'prop_yuva'];
const chars = {}, thumbs = {};
for (const n of NEED) {
  const d = path.join(ROOT, 'art', 'rig', n);
  chars[n] = { json: JSON.parse(fs.readFileSync(path.join(d, `${n}.json`), 'utf8')), atlas: fs.readFileSync(path.join(d, `${n}.atlas`), 'utf8'), png: b64(path.join(d, `${n}.png`)) };
  thumbs[n] = b64(path.join(ROOT, 'art', 'export', 'png', `${n}@1x.png`));
}
const assets = {
  dinos: JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'dinos.json'), 'utf8')),
  enemies: JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'enemies.json'), 'utf8')),
  chars, thumbs, bg: b64(path.join(ROOT, 'art', 'backgrounds', 'level1_bg.webp'), 'image/webp'),
};
const tpl = fs.readFileSync(path.join(ROOT, 'src', 'game', 'level1.html'), 'utf8');
const html = tpl.replace('/*__DINORIG__*/', () => fs.readFileSync(path.join(ROOT, 'src', 'anim', 'dinorig.js'), 'utf8'))
  .replace('/*__ASSETS__*/', () => 'const ASSETS = ' + JSON.stringify(assets).replace(/</g, '\\u003c') + ';');
fs.mkdirSync(path.join(ROOT, 'dist'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'dist', 'level1.html'), html);
console.log(`✓ dist/level1.html (${(html.length / 1024 / 1024).toFixed(2)} MB)`);
