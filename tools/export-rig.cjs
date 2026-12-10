// Dino Defence — SVG karakter -> DinoRig iskeleti (otomatik rig + prosedürel animasyon)
//
// Her <g id="..."> katmanı bir kemik + slot olur. Çıktı (karakter başına):
//   art/rig/<ad>/images/<parça>.png   -> parça görselleri
//   art/rig/<ad>/<ad>.json            -> iskelet + animasyonlar (idle, hit, attack | walk) + "hit" olayları
//   art/rig/<ad>/<ad>.atlas/.png      -> oyun atlası (src/anim/dinorig.js okur)
// Biçim Spine 4.x JSON alt kümesidir: ücretsiz DinoRig runtime'ı ile oynar, istenirse Spine Editor'e de alınabilir.
// Çalıştır:  node tools/export-rig.cjs [filtre]
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const CHAR = path.join(ROOT, 'art', 'characters');
const OUT = path.join(ROOT, 'art', 'rig');
const S = 2;                 // görüntü çözünürlüğü çarpanı (2x keskinlik, iskelette 0.5 ölçek)
const GROUND = { x: 128, y: 232 }; // SVG'de ayak hizası -> Spine kök (0,0)
const PAD = 5;               // kontur kalınlığı payı

// ---- Prosedürel animasyon şablonları -------------------------------------------------
const k = (t, v) => (t === 0 ? { value: v } : { time: t, value: v });
const rot = (keys) => ({ rotate: keys.map(([t, v]) => k(t, v)) });
const tr = (keys) => ({ translate: keys.map(([t, x, y]) => ({ ...(t ? { time: t } : {}), x, y })) });
const sc = (keys) => ({ scale: keys.map(([t, x, y]) => ({ ...(t ? { time: t } : {}), x, y })) });
const merge = (...objs) => Object.assign({}, ...objs);

function idle(parts) {
  const b = {};
  if (parts.includes('body')) b.body = tr([[0, 0, 0], [0.6, 0, 3], [1.2, 0, 0]]);
  for (const p of ['tail', 'plates']) if (parts.includes(p)) b[p] = rot([[0, 0], [0.6, 5], [1.2, 0]]);
  if (parts.includes('head')) b.head = rot([[0, 0], [0.6, -3], [1.2, 0]]);
  if (parts.includes('wing_front')) b.wing_front = rot([[0, 0], [0.3, 14], [0.6, 0]]);
  if (parts.includes('wing_back')) b.wing_back = rot([[0, 0], [0.3, -14], [0.6, 0]]);
  return { bones: b };
}

// Her dino kendi saldırı karakteristiğine göre (GDD §9). Anticipation -> darbe -> toparlanma.
const HIT_AT = { giga: 0.36, trex: 0.33, raptor: 0.25, stego: 0.45, brachio: 0.6, pachy: 0.3, trike: 0.35, mosa: 0.5, ptera: 0.45, quetz: 0.45, allo: 0.3, micro: 0.4, bary: 0.35, troo: 0.25, compy: 0.2, maia: 0.3, spino: 0.35, dilo: 0.3, para: 0.35, ankylo: 0.4, theri: 0.3, carno: 0.3 };
const ATTACK = {
  giga:    { head: rot([[0, 0], [0.28, 14], [0.36, -20], [0.66, 0]]), jaw: rot([[0, 0], [0.28, -16], [0.36, 4], [0.66, 0]]) },
  trex:    { head: rot([[0, 0], [0.25, 12], [0.33, -18], [0.6, 0]]), jaw: rot([[0, 0], [0.25, -14], [0.33, 4], [0.6, 0]]) },
  raptor:  { arm: rot([[0, 0], [0.15, 40], [0.25, -50], [0.5, 0]]), body: rot([[0, 0], [0.15, 6], [0.25, -6], [0.5, 0]]) },
  stego:   { tail: rot([[0, 0], [0.2, -25], [0.45, 60], [0.8, 0]]), body: tr([[0, 0, 0], [0.45, -4, 0], [0.8, 0, 0]]) },
  brachio: { leg_front: rot([[0, 0], [0.5, 30], [0.6, -6], [1.0, 0]]), neck: rot([[0, 0], [0.5, 6], [0.6, -4], [1.0, 0]]) },
  pachy:   { body: tr([[0, 0, 0], [0.2, -10, 0], [0.3, 22, -4], [0.7, 0, 0]]), head: rot([[0, 0], [0.2, 10], [0.3, -14], [0.7, 0]]) },
  trike:   { head: rot([[0, 0], [0.25, -10], [0.35, 12], [0.7, 0]]), body: tr([[0, 0, 0], [0.25, -8, 0], [0.35, 14, 0], [0.7, 0, 0]]) },
  mosa:    { body: tr([[0, 0, 0], [0.3, -6, -14], [0.5, 8, 16], [0.9, 0, 0]]), head: rot([[0, 0], [0.3, 10], [0.5, -12], [0.9, 0]]), jaw: rot([[0, 0], [0.35, -22], [0.5, 8], [0.9, 0]]) },
  compy:   { head: rot([[0, 0], [0.12, 14], [0.2, -20], [0.4, 0]]), body: tr([[0, 0, 0], [0.12, -6, 0], [0.2, 8, -2], [0.4, 0, 0]]), arm: rot([[0, 0], [0.12, 30], [0.2, -40], [0.4, 0]]) },
  maia:    { head: rot([[0, 0], [0.2, 12], [0.3, -22], [0.6, 0]]), neck: rot([[0, 0], [0.2, 6], [0.3, -10], [0.6, 0]]), body: tr([[0, 0, 0], [0.2, -6, 0], [0.3, 10, 0], [0.6, 0, 0]]) },
  spino:   { head: rot([[0, 0], [0.25, 10], [0.35, -14], [0.65, 0]]), jaw: rot([[0, 0], [0.25, -20], [0.35, 6], [0.65, 0]]), neck: rot([[0, 0], [0.25, 6], [0.35, -8], [0.65, 0]]), plates: rot([[0, 0], [0.35, -4], [0.65, 0]]) },
  dilo:    { frill: sc([[0, 1, 1], [0.15, 1.45, 1.45], [0.4, 1.45, 1.45], [0.6, 1, 1]]), head: rot([[0, 0], [0.2, 8], [0.3, -12], [0.6, 0]]), neck: rot([[0, 0], [0.2, 4], [0.3, -6], [0.6, 0]]) },
  para:    { head: rot([[0, 0], [0.2, -14], [0.35, -18], [0.7, 0]]), neck: rot([[0, 0], [0.2, -6], [0.7, 0]]), fx: sc([[0, 1, 1], [0.35, 1.6, 1.6], [0.7, 1, 1]]) },
  ankylo:  { tail: rot([[0, 0], [0.2, -30], [0.4, 40], [0.8, 0]]), body: tr([[0, 0, 0], [0.4, 3, 0], [0.8, 0, 0]]) },
  theri:   { arm: rot([[0, 0], [0.15, -40], [0.3, 50], [0.6, 0]]), body: tr([[0, 0, 0], [0.15, -4, 0], [0.3, 6, 0], [0.6, 0, 0]]) },
  carno:   { head: rot([[0, 0], [0.18, 12], [0.3, -16], [0.6, 0]]), body: tr([[0, 0, 0], [0.18, -10, 0], [0.3, 16, 0], [0.6, 0, 0]]), jaw: rot([[0, 0], [0.2, -16], [0.3, 4], [0.6, 0]]) },
  ptera:   { body: tr([[0, 0, 0], [0.3, 30, -50], [0.45, 30, -50], [0.8, 0, 0]]), head: rot([[0, 0], [0.3, -30], [0.8, 0]]) },
  bary:    { arm: rot([[0, 0], [0.2, 30], [0.35, -40], [0.6, 0]]), head: rot([[0, 0], [0.2, 8], [0.35, -10], [0.6, 0]]), body: tr([[0, 0, 0], [0.2, -6, 0], [0.35, 10, 0], [0.6, 0, 0]]) },
  troo:    { head: rot([[0, 0], [0.12, 10], [0.25, -14], [0.45, 0]]), arm: rot([[0, 0], [0.12, 30], [0.25, -40], [0.45, 0]]), body: tr([[0, 0, 0], [0.12, -4, 0], [0.25, 8, 0], [0.45, 0, 0]]) },
  allo:    { head: rot([[0, 0], [0.18, 10], [0.3, -16], [0.5, 0]]), jaw: rot([[0, 0], [0.18, -16], [0.3, 4], [0.5, 0]]), body: tr([[0, 0, 0], [0.18, -6, 0], [0.3, 10, 0], [0.5, 0, 0]]) },
  micro:   { body: tr([[0, 0, 0], [0.25, 24, -30], [0.4, 24, -30], [0.7, 0, 0]]), wing_back: tr([[0, 0, 0], [0.3, 30, -20], [0.45, 30, -20], [0.7, 0, 0]]), wing_front: tr([[0, 0, 0], [0.2, 20, -40], [0.4, 20, -40], [0.7, 0, 0]]) },
  quetz:   { body: tr([[0, 0, 0], [0.3, 34, -56], [0.45, 34, -56], [0.8, 0, 0]]), head: rot([[0, 0], [0.3, -30], [0.8, 0]]) },
};

// Ek saldırılar (Anne Dino): ad -> [kemik animasyonları, vuruş anı]
const EXTRA = {
  maia: {
    claw: [{ arm: rot([[0, 0], [0.14, 55], [0.24, -70], [0.5, 0]]), body: rot([[0, 0], [0.14, 5], [0.24, -6], [0.5, 0]]), neck: rot([[0, 0], [0.14, 6], [0.24, -4], [0.5, 0]]) }, 0.24],
    tail: [{ tail: rot([[0, 0], [0.2, -35], [0.34, 50], [0.7, 0]]), body: rot([[0, 0], [0.2, 6], [0.34, -8], [0.7, 0]]), leg_back: rot([[0, 0], [0.2, 10], [0.34, -8], [0.7, 0]]) }, 0.34],
    stomp: [{ body: tr([[0, 0, 0], [0.25, -4, 16], [0.4, 4, -6], [0.75, 0, 0]]), leg_front: rot([[0, 0], [0.25, -30], [0.4, 6], [0.75, 0]]), neck: rot([[0, 0], [0.25, 10], [0.4, -8], [0.75, 0]]), head: rot([[0, 0], [0.25, 8], [0.4, -10], [0.75, 0]]) }, 0.4],
    butt: [{ body: tr([[0, 0, 0], [0.2, -10, 0], [0.32, 16, -2], [0.62, 0, 0]]), neck: rot([[0, 0], [0.2, 14], [0.32, -20], [0.62, 0]]), head: rot([[0, 0], [0.2, 10], [0.32, -28], [0.62, 0]]) }, 0.32],
  },
};

function walk(parts) {
  const b = {};
  if (parts.includes('body')) b.body = tr([[0, 0, 0], [0.15, 0, 4], [0.3, 0, 0], [0.45, 0, 4], [0.6, 0, 0]]);
  for (const [p, s] of [['leg_back', 1], ['leg_front', -1], ['legs', 1]])
    if (parts.includes(p)) b[p] = rot([[0, 0], [0.15, 14 * s], [0.45, -14 * s], [0.6, 0]]);
  if (parts.includes('head')) b.head = rot([[0, 0], [0.3, 4], [0.6, 0]]);
  if (parts.includes('wing_front')) b.wing_front = rot([[0, 0], [0.15, 22], [0.3, -10], [0.45, 22], [0.6, 0]]); // uçanlar kanat çırpar
  if (parts.includes('wing_back')) b.wing_back = rot([[0, 0], [0.15, -22], [0.3, 10], [0.45, -22], [0.6, 0]]);
  return { bones: b };
}

const hit = (parts) => ({ bones: parts.includes('body') ? { body: sc([[0, 1, 1], [0.06, 1.12, 0.88], [0.15, 1, 1]]) } : {} });

// ---- Pivot sezgisi: parça gövdeye nereden bağlanır? ----------------------------------
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function pivotFor(id, bb, parentCenter) {
  if (/^leg|^legs$/.test(id)) return { x: bb.x + bb.width / 2, y: bb.y + PAD + 4 };          // kalça: üst orta
  if (/^wing/.test(id)) return { x: clamp(parentCenter.x, bb.x, bb.x + bb.width), y: bb.y + bb.height / 2 };
  if (id === 'jaw') return { x: bb.x + 10, y: bb.y + 6 };                                       // çene menteşesi
  return { x: clamp(parentCenter.x, bb.x, bb.x + bb.width), y: clamp(parentCenter.y, bb.y, bb.y + bb.height) };
}
const PARENT = { jaw: 'head', head: 'neck' };  // neck yoksa body
const ROOT_PARTS = new Set(['shadow', 'fx', 'water_back', 'water']);

async function exportChar(page, file) {
  const name = file.replace('.svg', '');
  const dir = path.join(OUT, name);
  fs.mkdirSync(path.join(dir, 'images'), { recursive: true });
  const svg = fs.readFileSync(path.join(CHAR, file), 'utf8').replace(/width="\d+" height="\d+"/, `width="${256 * S}" height="${256 * S}"`);
  await page.setViewportSize({ width: 256 * S, height: 256 * S });
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);

  // Parçalar (belge sırası = çizim sırası) + sınır kutuları
  const parts = await page.evaluate((PAD) => [...document.querySelectorAll('g[id]')].map((g) => {
    const b = g.getBBox();
    const x = Math.max(0, Math.floor(b.x - PAD)), y = Math.max(0, Math.floor(b.y - PAD));
    return { id: g.id, parentPart: g.parentElement.closest('g[id]')?.id || null,
      bb: { x, y, width: Math.min(256, Math.ceil(b.x + b.width + PAD)) - x, height: Math.min(256, Math.ceil(b.y + b.height + PAD)) - y } };
  }), PAD);

  // Her parçayı tek başına çiz (iç içe parçaları gizle) ve kırp
  for (const p of parts) {
    await page.evaluate((id) => {
      document.querySelector('svg').style.visibility = 'hidden';
      document.querySelectorAll('g[id]').forEach((g) => (g.style.visibility = ''));
      const t = document.getElementById(id);
      t.style.visibility = 'visible';
      t.querySelectorAll('g[id]').forEach((g) => (g.style.visibility = 'hidden'));
    }, p.id);
    await page.screenshot({ path: path.join(dir, 'images', `${p.id}.png`), omitBackground: true,
      clip: { x: p.bb.x * S, y: p.bb.y * S, width: p.bb.width * S, height: p.bb.height * S } });
  }

  // Kemikler
  const byId = Object.fromEntries(parts.map((p) => [p.id, p]));
  const center = (p) => ({ x: p.bb.x + p.bb.width / 2, y: p.bb.y + p.bb.height / 2 });
  const has = (id) => !!byId[id];
  const parentOf = (p) => {
    if (ROOT_PARTS.has(p.id) || p.id === 'body') return 'root';
    if (p.parentPart && has(p.parentPart)) return p.parentPart;
    if (PARENT[p.id] && has(PARENT[p.id])) return PARENT[p.id];
    return has('body') ? 'body' : 'root';
  };
  const world = { root: { x: GROUND.x, y: GROUND.y } };
  const bones = [{ name: 'root' }];
  // Ebeveyn önce gelmeli: body -> neck -> head -> jaw ... sırası
  const order = [...parts].sort((a, b) => depth(a) - depth(b));
  function depth(p) { let d = 0, q = p; while (parentOf(q) !== 'root') { q = byId[parentOf(q)]; d++; } return d + (p.id === 'body' ? 0 : 1); }
  for (const p of order) {
    const par = parentOf(p);
    const pc = par === 'root' ? (has('body') ? center(byId.body) : GROUND) : center(byId[par]);
    const piv = p.id === 'body' ? center(p) : ROOT_PARTS.has(p.id) ? center(p) : pivotFor(p.id, p.bb, pc);
    world[p.id] = piv;
    const pw = world[par];
    bones.push({ name: p.id, parent: par, x: +(piv.x - pw.x).toFixed(2), y: +(pw.y - piv.y).toFixed(2) });
  }

  // Kozmetik bağlantı noktaları (kafa kemiğine göre, y aşağı): şapka tepesi, göz merkezi ve yarıçapı, kafa genişliği
  let anchors = null;
  const hb = has('head') ? 'head' : null;
  if (hb) {
    const A = await page.evaluate(() => {
      const H = document.getElementById('head'); if (!H) return null;
      const own = (el) => el.closest('g[id]') === H;
      const eyes = [...H.querySelectorAll('circle')].filter((c) => own(c) && /^#fff(6a0)?$/i.test(c.getAttribute('fill') || '') && +c.getAttribute('r') >= 4)
        .sort((a, b) => b.getAttribute('r') - a.getAttribute('r'));
      if (!eyes.length) return null;
      const e = eyes[0], ex = +e.getAttribute('cx'), ey = +e.getAttribute('cy'), er = +e.getAttribute('r');
      const geo = [...H.querySelectorAll('path,ellipse,circle,rect')].filter((q) => own(q) && (q.getAttribute('fill') || '') !== 'none');
      const bb = H.getBBox(), inside = (x, y) => geo.some((q) => { try { return q.isPointInFill(new DOMPoint(x, y)); } catch (err) { return false; } });
      let top = ey - er;
      for (let y = Math.floor(bb.y); y < ey; y += 0.5) if (inside(ex - er * 0.2, y)) { top = y; break; }
      return { ex, ey, er, hx: ex - er * 0.2, hy: top, w: bb.width };
    });
    if (A) { const w = world[hb]; anchors = { bone: hb, hat: [+(A.hx - w.x).toFixed(1), +(A.hy - w.y).toFixed(1)], eye: [+(A.ex - w.x).toFixed(1), +(A.ey - w.y).toFixed(1), A.er], w: +A.w.toFixed(1) }; }
  }
  const slots = parts.map((p) => ({ name: p.id, bone: p.id, attachment: p.id }));
  const attachments = {};
  for (const p of parts) {
    const c = center(p), w = world[p.id];
    attachments[p.id] = { [p.id]: { x: +(c.x - w.x).toFixed(2), y: +(w.y - c.y).toFixed(2), scaleX: 1 / S, scaleY: 1 / S,
      width: p.bb.width * S, height: p.bb.height * S } };
  }

  const ids = parts.map((p) => p.id);
  const [group, key] = name.split('_');
  const animations = { idle: idle(ids), hit: hit(ids) };
  if (group === 'dino' && ATTACK[key]) animations.attack = { bones: Object.fromEntries(Object.entries(ATTACK[key]).filter(([b]) => has(b))),
    events: [{ time: HIT_AT[key], name: 'hit' }] };
  if (group === 'enemy' || key === 'compy' || key === 'maia') animations.walk = walk(ids);
  if (group === 'dino' && EXTRA[key]) for (const [an, [bonesA, at]] of Object.entries(EXTRA[key]))
    animations[an] = { bones: Object.fromEntries(Object.entries(bonesA).filter(([b]) => has(b))), events: [{ time: at, name: 'hit' }] };

  const skel = { skeleton: { spine: '4.2.00', x: -128, y: -24, width: 256, height: 256, images: './images/' },
    bones, slots, skins: [{ name: 'default', attachments }], events: { hit: {} }, animations, ...(anchors ? { anchors } : {}) };
  fs.writeFileSync(path.join(dir, `${name}.json`), JSON.stringify(skel, null, 1));

  // Runtime atlası: raf (shelf) paketleme
  const imgs = parts.map((p) => ({ id: p.id, w: p.bb.width * S, h: p.bb.height * S }));
  const W = 1024; let x = 0, y = 0, rowH = 0;
  for (const im of [...imgs].sort((a, b) => b.h - a.h)) {
    if (x + im.w > W) { x = 0; y += rowH + 2; rowH = 0; }
    im.x = x; im.y = y; x += im.w + 2; rowH = Math.max(rowH, im.h);
  }
  const H = y + rowH;
  const html = imgs.map((im) => `<img style="position:absolute;left:${im.x}px;top:${im.y}px" src="data:image/png;base64,${
    fs.readFileSync(path.join(dir, 'images', `${im.id}.png`)).toString('base64')}">`).join('');
  await page.setViewportSize({ width: W, height: H });
  await page.setContent(`<html><body style="margin:0;background:transparent">${html}</body></html>`);
  await page.screenshot({ path: path.join(dir, `${name}.png`), omitBackground: true });
  const atlas = `${name}.png\nsize:${W},${H}\nfilter:Linear,Linear\n` +
    imgs.map((im) => `${im.id}\nbounds:${im.x},${im.y},${im.w},${im.h}\n`).join('');
  fs.writeFileSync(path.join(dir, `${name}.atlas`), atlas);
  return { name, bones: bones.length - 1, anims: Object.keys(animations) };
}

(async () => {
  const only = process.argv[2];
  const files = fs.readdirSync(CHAR).filter((f) => f.endsWith('.svg') && (!only || f.includes(only))).sort();
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const f of files) {
    const r = await exportChar(page, f);
    console.log(`✓ ${r.name.padEnd(14)} ${String(r.bones).padStart(2)} kemik  [${r.anims.join(', ')}]`);
  }
  await browser.close();
})();
