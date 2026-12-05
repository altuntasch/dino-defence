// Rig Stüdyosu'nu tüm karakterler gömülü tek bir HTML dosyası olarak üretir -> art/rig-studio.html
// Çalıştır: node tools/build-rig-studio.cjs   (önce export-rig.cjs)
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const RIG = path.join(ROOT, 'art', 'rig');
const b64 = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const chars = {};
for (const n of fs.readdirSync(RIG).sort()) {
  const d = path.join(RIG, n);
  chars[n] = { json: JSON.parse(fs.readFileSync(path.join(d, `${n}.json`), 'utf8')), atlas: fs.readFileSync(path.join(d, `${n}.atlas`), 'utf8'),
    png: b64(path.join(d, `${n}.png`)), thumb: b64(path.join(ROOT, 'art', 'export', 'png', `${n}@1x.png`)) };
}
const tpl = fs.readFileSync(path.join(__dirname, 'rig-studio', 'studio.html'), 'utf8');
const html = tpl.replace('/*__DINORIG__*/', () => fs.readFileSync(path.join(ROOT, 'src', 'anim', 'dinorig.js'), 'utf8'))
  .replace('/*__DATA__*/', () => 'const CHARS = ' + JSON.stringify(chars).replace(/</g, '\\u003c') + ';');
fs.writeFileSync(path.join(ROOT, 'art', 'rig-studio.html'), html);
console.log(`✓ art/rig-studio.html (${Object.keys(chars).length} karakter, ${(html.length / 1024 / 1024).toFixed(2)} MB)`);
