// Dino Defence — otomatik asset pipeline
// SVG master  ->  PNG @1x/@2x  ->  sprite atlası (Phaser JSON-hash)  ->  rig manifestosu  ->  galeri + contact sheet
// Çalıştır:  node tools/render-assets.cjs
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const CHAR = path.join(ROOT, 'art', 'characters');
const MAPS = path.join(ROOT, 'art', 'levels');
const OUT = path.join(ROOT, 'art', 'export');
const dinos = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'dinos.json'), 'utf8'));
const enemies = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'enemies.json'), 'utf8'));

const read = (f) => fs.readFileSync(f, 'utf8');
const list = (dir) => fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();

async function renderSvg(page, svg, w, h, scale, file) {
  await page.setViewportSize({ width: w * scale, height: h * scale });
  const sized = svg.replace(/width="\d+" height="\d+"/, `width="${w * scale}" height="${h * scale}"`);
  await page.setContent(`<html><body style="margin:0;background:transparent">${sized}</body></html>`);
  await page.screenshot({ path: file, omitBackground: true });
}

function rigParts(svg) {
  // <g id="..."> katmanları = animasyon kemikleri (cut-out rig)
  return [...svg.matchAll(/<g id="([a-z_]+)"/g)].map((m) => m[1]).filter((id) => id !== 'shadow');
}

function galleryHtml(chars, maps) {
  const card = (file) => {
    const [group, key] = file.replace('.svg', '').split('_');
    const d = group === 'dino' ? dinos[key] : group === 'enemy' ? enemies[key] : null;
    const title = d ? d.ad : 'Dino Yuvası (Ana Üs)';
    let meta = 'Korunacak yumurtalar. 20 yumurta = 20 can.';
    if (group === 'dino') meta = `<b>${d.rol}</b><br>💰 ${d.maliyet} · ⚔ ${d.hasar} · ⏱ ${d.atisAraligi}s · 🎯 ${d.menzil}px · slot: ${d.slot}<br><i>${d.ozel}</i><br><span class="lv">Level ${d.level}'de açılır</span>`;
    if (group === 'enemy') meta = `<b>Kademe ${d.tier} · ${d.katman}</b><br>❤ ${d.can} · 👟 ${d.hiz} · 🛡 ${d.zirh} · 💰 ${d.odul} · 🥚 -${d.yumurtaKaybi}<br><i>${d.ozel}</i>`;
    return `<figure class="card ${group}">${read(path.join(CHAR, file))}<figcaption><h3>${title}</h3><p>${meta}</p></figcaption></figure>`;
  };
  const sec = (t, g) => `<h2>${t}</h2><div class="grid">${chars.filter((f) => f.startsWith(g)).map(card).join('')}</div>`;
  return `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Dino Defence — Konsept Sayfası</title>
<style>
:root{--ink:#2a1a12;--paper:#fbf4e4;--accent:#e06c3c}
*{box-sizing:border-box}body{margin:0;font-family:"Trebuchet MS",Verdana,sans-serif;background:var(--paper);color:var(--ink)}
header{padding:28px 32px 8px}header h1{margin:0;font-size:34px;letter-spacing:.5px}header p{margin:6px 0 0;max-width:900px;line-height:1.45}
main{padding:0 32px 40px}h2{margin:28px 0 12px;font-size:22px;border-bottom:3px solid var(--ink);padding-bottom:6px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px}
.card{margin:0;background:#fff;border:3px solid var(--ink);border-radius:14px;overflow:hidden;box-shadow:4px 4px 0 var(--ink)}
.card svg{display:block;width:100%;height:auto;background:radial-gradient(circle at 50% 40%,#fff 0,#f3ead2 100%)}
.card.enemy svg{background:radial-gradient(circle at 50% 40%,#fff 0,#e9eef3 100%)}
figcaption{padding:10px 12px 12px;border-top:3px solid var(--ink)}figcaption h3{margin:0 0 4px;font-size:17px}
figcaption p{margin:0;font-size:12.5px;line-height:1.45}.lv{display:inline-block;margin-top:4px;background:var(--accent);color:#fff;border-radius:6px;padding:1px 6px;font-size:11px}
.maps{display:grid;grid-template-columns:repeat(auto-fill,minmax(420px,1fr));gap:16px}.maps figure{margin:0;border:3px solid var(--ink);border-radius:14px;overflow:hidden;box-shadow:4px 4px 0 var(--ink)}
.maps svg{display:block;width:100%;height:auto}
.legend{font-size:13px;margin:8px 0 0}.legend span{display:inline-block;margin-right:14px}
</style></head><body>
<header><h1>🦖 Dino Defence</h1><p>Konsept sanat sayfası — 8 savunmacı dinozor, 10 saldırgan çiftlik birimi, ana üs ve 3 level yerleşim şeması. Mobil öncelikli, ücretli tower defense. Tüm görseller vektör master dosyalardan otomatik üretildi; her karakter Spine iskeletine otomatik dönüştürülür (kuyruk, çene, bacak… kemikleri).</p></header>
<main>${sec('Savunmacılar — Dinozorlar', 'dino')}${sec('Saldırganlar — Çiftlik İstilası (kolaydan zora)', 'enemy')}${sec('Ana Üs', 'prop')}
<h2>Level Yerleşim Şemaları</h2><p class="legend"><span>🟡 kara slotu</span><span>🔵 M = su slotu (Mosasaurus)</span><span>🟣 P = çatı/uçurum (Pteranodon)</span><span>🟠 B/★ = büyük 2x2 slot</span><span>➤ düşman girişi</span></p>
<div class="maps">${maps.map((f) => `<figure>${read(path.join(MAPS, f))}</figure>`).join('')}</div></main></body></html>`;
}

(async () => {
  fs.mkdirSync(path.join(OUT, 'png'), { recursive: true });
  const chars = list(CHAR);
  const maps = list(MAPS);
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // 1) Tek tek PNG (oyun içi 1x + retina 2x)
  for (const f of chars) {
    const base = f.replace('.svg', '');
    for (const s of [1, 2]) await renderSvg(page, read(path.join(CHAR, f)), 256, 256, s, path.join(OUT, 'png', `${base}@${s}x.png`));
  }
  for (const f of maps) await renderSvg(page, read(path.join(MAPS, f)), 640, 360, 2, path.join(OUT, 'png', f.replace('.svg', '@2x.png')));

  // 2) Sprite atlası (grid packing) + Phaser JSON-hash
  const cell = 128, cols = 6, rows = Math.ceil(chars.length / cols);
  const frames = {};
  const imgs = chars.map((f, i) => {
    const x = (i % cols) * cell, y = Math.floor(i / cols) * cell;
    frames[f.replace('.svg', '')] = { frame: { x, y, w: cell, h: cell }, rotated: false, trimmed: false,
      spriteSourceSize: { x: 0, y: 0, w: cell, h: cell }, sourceSize: { w: cell, h: cell } };
    const svg = read(path.join(CHAR, f)).replace(/width="\d+" height="\d+"/, `width="${cell}" height="${cell}"`);
    return `<div style="position:absolute;left:${x}px;top:${y}px">${svg}</div>`;
  });
  await page.setViewportSize({ width: cols * cell, height: rows * cell });
  await page.setContent(`<html><body style="margin:0;background:transparent">${imgs.join('')}</body></html>`);
  await page.screenshot({ path: path.join(OUT, 'atlas_characters.png'), omitBackground: true });
  fs.writeFileSync(path.join(OUT, 'atlas_characters.json'), JSON.stringify({ frames,
    meta: { app: 'dino-defence/render-assets', image: 'atlas_characters.png', format: 'RGBA8888', size: { w: cols * cell, h: rows * cell }, scale: '1' } }, null, 2));

  // 3) Rig manifestosu: her karakterin animasyon parçaları
  const rig = Object.fromEntries(chars.map((f) => [f.replace('.svg', ''), rigParts(read(path.join(CHAR, f)))]));
  fs.writeFileSync(path.join(OUT, 'rig_manifest.json'), JSON.stringify(rig, null, 2));

  // 4) Galeri + contact sheet (görsel regresyon / review için)
  const html = galleryHtml(chars, maps);
  fs.writeFileSync(path.join(ROOT, 'art', 'character_sheet.html'), html);
  await page.setViewportSize({ width: 1400, height: 900 });
  await page.setContent(html);
  await page.screenshot({ path: path.join(OUT, 'contact_sheet.png'), fullPage: true });

  await browser.close();
  console.log(`✓ ${chars.length} karakter x2 PNG, ${maps.length} harita, atlas ${cols * cell}x${rows * cell}, rig manifestosu, galeri`);
})();
