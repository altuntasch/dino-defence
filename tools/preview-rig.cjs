// DinoRig çıktısını kendi runtime'ımızla (src/anim/dinorig.js) oynatır:
//  - her animasyondan kare şeridi -> art/export/rig_preview[_filtre].png (review / görsel regresyon)
//  - doğrulama: her saldırıda "hit" olayı tam 1 kez tetiklenmeli
// Kullanım: node tools/preview-rig.cjs [filtre]
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const RIG = path.join(ROOT, 'art', 'rig');
const filter = process.argv[2] || '';
const FRAMES = 6, CELL = 150;

(async () => {
  const payload = fs.readdirSync(RIG).filter((d) => d.includes(filter)).sort().map((name) => {
    const d = path.join(RIG, name);
    return { name, json: JSON.parse(fs.readFileSync(path.join(d, `${name}.json`), 'utf8')),
      atlas: fs.readFileSync(path.join(d, `${name}.atlas`), 'utf8'),
      png: 'data:image/png;base64,' + fs.readFileSync(path.join(d, `${name}.png`)).toString('base64') };
  });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent('<html><body style="margin:0;background:#fbf4e4"><canvas id="c"></canvas></body></html>');
  await page.addScriptTag({ path: path.join(ROOT, 'src', 'anim', 'dinorig.js') });
  const res = await page.evaluate(async ({ payload, FRAMES, CELL }) => {
    const rows = payload.reduce((n, p) => n + Object.keys(p.json.animations).length, 0);
    const c = document.getElementById('c'); c.width = 130 + FRAMES * CELL; c.height = rows * CELL;
    const ctx = c.getContext('2d'); ctx.font = 'bold 13px Verdana';
    const errors = []; let row = 0, count = 0;
    for (const p of payload) {
      const img = new Image(); img.src = p.png; await img.decode();
      const atlas = DinoRig.parseAtlas(p.atlas), data = DinoRig.parse(p.json);
      for (const name of Object.keys(data.animations)) {
        const rig = new DinoRig.Rig(data).play(name, false);
        let hits = 0; rig.on('hit', () => hits++);
        const anim = data.animations[name];
        ctx.fillStyle = row % 2 ? '#f3ead2' : '#fbf4e4'; ctx.fillRect(0, row * CELL, c.width, CELL);
        ctx.fillStyle = '#2a1a12'; ctx.fillText(p.name.replace(/^\w+_/, ''), 8, row * CELL + 60); ctx.fillText(name, 8, row * CELL + 80);
        for (let f = 0; f < FRAMES; f++) {
          rig.seek((anim.duration * f) / FRAMES);
          DinoRig.drawCanvas(ctx, rig, atlas.regions, img, 130 + f * CELL + CELL / 2, row * CELL + CELL - 14, 0.5);
          ctx.fillStyle = '#9a8a70'; ctx.fillText(rig.time.toFixed(2) + 's', 130 + f * CELL + 6, row * CELL + 16);
        }
        // Olay testi: animasyonu 60 fps adımlarla baştan sona oynat
        rig.play(name, false); for (let t = 0; t < anim.duration + 0.05; t += 1 / 60) rig.update(1 / 60);
        const expected = anim.events.filter((e) => e.name === 'hit').length;
        if (hits !== expected) errors.push(`${p.name}:${name} hit=${hits} beklenen=${expected}`);
        if (rig.world.some((m) => m.some((v) => !Number.isFinite(v)))) errors.push(`${p.name}:${name} NaN matris`);
        row++; count++;
      }
    }
    return { count, errors };
  }, { payload, FRAMES, CELL });
  const file = path.join(ROOT, 'art', 'export', `rig_preview${filter ? '_' + filter.replace(/_$/, '') : ''}.png`);
  await (await page.$('canvas')).screenshot({ path: file });
  await browser.close();
  if (res.errors.length) { console.error('✗', res.errors.join('\n  ')); process.exit(1); }
  console.log(`✓ ${res.count} animasyon DinoRig ile oynatıldı, hit olayları doğru -> ${path.relative(ROOT, file)}`);
})();
