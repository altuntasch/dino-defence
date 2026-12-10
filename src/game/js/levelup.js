// js/levelup.js: Dino seviye atlama: büyüme ve seviye süsleri.
// ===================================================================== seviye atlama: büyüme, aksesuarlar, animasyon
// Aksesuarlar karakterin SVG koordinatlarında (256x256, ayak 128,232) çizilir ve rig kemiğine bağlanır (animasyonla birlikte oynar).
const GOLD = 0xf0c040, STEEL = 0xc9d2dc, OLC = 0x2a1a12;
const gpoly = (g, pts, fill, lw = 3) => { g.fillStyle(fill, 1).lineStyle(lw, OLC, 1).beginPath().moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.closePath().fillPath().strokePath(); };
const gcirc = (g, x, y, r, fill, lw = 3) => { g.fillStyle(fill, 1).fillCircle(x, y, r); if (lw) g.lineStyle(lw, OLC, 1).strokeCircle(x, y, r); };
const GEAR = {
  raptor: {
    2: [['arm', (g) => { gpoly(g, [168, 121, 186, 118, 188, 131, 170, 134], GOLD); gpoly(g, [172, 120, 175, 110, 179, 119], STEEL, 2); gpoly(g, [179, 119, 183, 109, 186, 118], STEEL, 2); }]],
    3: [['head', (g) => { gpoly(g, [180, 74, 158, 36, 190, 66], 0xd0342c); gpoly(g, [188, 70, 186, 28, 200, 64], 0xe8503a); gpoly(g, [197, 68, 212, 34, 208, 70], 0xd0342c);
      g.lineStyle(4, 0xd0342c, 1).lineBetween(214, 85, 228, 83).lineBetween(212, 93, 226, 91); }]],
  },
  trex: {
    2: [['body', (g) => { g.lineStyle(3, 0x6e4620, 1).beginPath().moveTo(136, 140).lineTo(150, 160).lineTo(166, 168).lineTo(182, 162).lineTo(190, 150).strokePath();
      for (const [x, y] of [[150, 160], [166, 168], [182, 162]]) { gpoly(g, [x - 3, y, x + 3, y, x + 3, y + 12, x - 3, y + 12], 0xfaf3e0, 2); gcirc(g, x - 3, y + 13, 3, 0xfaf3e0, 2); gcirc(g, x + 3, y + 13, 3, 0xfaf3e0, 2); } }]],
    3: [['head', (g) => { gpoly(g, [176, 62, 173, 28, 190, 44, 203, 20, 216, 42, 233, 26, 234, 58], GOLD, 3.5); gcirc(g, 204, 50, 4.5, 0xd0342c, 2); gcirc(g, 186, 54, 3, 0x4a90e2, 1.5); gcirc(g, 222, 51, 3, 0x4a90e2, 1.5); }]],
  },
  stego: {
    2: [['plates', (g) => { for (const [x, y] of [[66, 100], [90, 74], [118, 58], [146, 72], [168, 96]]) gpoly(g, [x - 7, y + 13, x, y - 1, x + 7, y + 13], GOLD, 2.5); }]],
    3: [['tail', (g) => { for (const a of [0, 1.57, 3.14, 4.71, 0.78, 2.36, 3.93, 5.5]) { const c = Math.cos(a), s = Math.sin(a); gpoly(g, [22 + c * 8 - s * 3, 120 + s * 8 + c * 3, 22 + c * 17, 120 + s * 17, 22 + c * 8 + s * 3, 120 + s * 8 - c * 3], STEEL, 2); }
      gcirc(g, 22, 120, 9, 0x8a94a0); }]],
  },
  pachy: {
    2: [['head', (g) => { const p = []; for (let a = 196; a <= 344; a += 8) { const r = a * Math.PI / 180; p.push(200 + 36 * Math.cos(r), 114 + 36 * Math.sin(r)); }
      gpoly(g, p, 0x9aa4b0, 3.5); g.lineStyle(5, 0x6e7884, 1).lineBetween(167, 104, 233, 104); for (let x = 176; x <= 224; x += 12) gcirc(g, x, 100, 2.2, 0x5a6470, 0); }]],
    3: [['head', (g) => { gpoly(g, [194, 80, 172, 56, 186, 58, 178, 42, 198, 60, 200, 44, 208, 78], 0xd0342c); g.lineStyle(5, GOLD, 1).lineBetween(167, 106, 233, 106); }]],
  },
  trike: {
    2: [['head', (g) => { gpoly(g, [225, 84.7, 232, 74, 219.7, 77.5], STEEL, 2.5); gpoly(g, [240.2, 94.2, 248, 84, 235.4, 86.6], STEEL, 2.5); gpoly(g, [227, 124, 232, 112, 236, 124], STEEL, 2); }]],
    3: [['body', (g) => { gpoly(g, [70, 118, 104, 106, 138, 118, 134, 150, 104, 158, 74, 150], 0xb02a2a, 3.5); g.lineStyle(4, GOLD, 1).beginPath().moveTo(74, 148).lineTo(104, 156).lineTo(134, 148).strokePath();
      gcirc(g, 104, 130, 8, GOLD, 2.5); gcirc(g, 104, 130, 3.5, 0xd0342c, 0); }]],
  },
  brachio: {
    2: [['leg_front', (g) => { gpoly(g, [84, 210, 116, 210, 116, 220, 84, 220], GOLD); for (const x of [92, 100, 108]) gcirc(g, x, 215, 1.8, 0xb08a20, 0); }]],
    3: [['neck', (g) => { gpoly(g, [163, 64, 198, 70, 193, 84, 158, 78], 0xb02a2a, 3); g.lineStyle(3, GOLD, 1).lineBetween(162, 70, 196, 76); gcirc(g, 176, 86, 5, GOLD, 2.5); }]],
  },
  ptera: {
    2: [['head', (g) => { g.lineStyle(4, 0x6e4620, 1).lineBetween(148, 78, 156, 82); gcirc(g, 163, 84, 8, 0xbfe9ff, 3); g.fillStyle(0xffffff, 0.7).fillCircle(160, 81, 2.5); g.lineStyle(2.5, GOLD, 1).strokeCircle(163, 84, 6); }]],
    3: [],
  },
  mosa: {
    2: [['head', (g) => { gpoly(g, [170, 66, 178, 40, 192, 60], GOLD); gpoly(g, [188, 58, 200, 36, 210, 56], GOLD); gcirc(g, 186, 62, 2.5, 0xd0342c, 1.5); }]],
    3: [],
  },
};
function boneIndex(d, name) { const i = d.rig.rig.data.bones.findIndex((b) => b.name === name); return i < 0 ? 0 : i; }
function addGear(d, lv) {
  const rest = new DinoRig.Rig(d.rig.rig.data);
  for (const [bone, fn] of (GEAR[d.type] || {})[lv] || []) {
    const bi = boneIndex(d, bone), w = rest.world[bi], px = w[4] + 128, py = 232 - w[5];
    const g = scene.add.graphics(); g.translateCanvas(-px, -py); fn(g);
    d.rig.container.add(g); d.gear.push({ g, bi });
  }
  if (d.type === 'ptera' && lv === 3) { // Sürü: ikinci pteranodon eşlik eder
    const b = new DinoRig.PhaserRig(scene, d.x * U, d.fy * U, RIGDATA.dino_ptera, tex('dino_ptera'), ATL.dino_ptera, d.sc * 0.62).play('idle');
    b.container.setDepth(8699); b.rig.time = 0.4; d.buddy = b;
    b.on('complete', (n) => { if (n === 'attack') b.play('idle', true); });
  }
}
function syncGear(d, dt) {
  for (const q of d.gear) { const m = d.rig.rig.world[q.bi]; q.g.setPosition(m[4], -m[5]).setRotation(Math.atan2(-m[1], m[0])); }
  if (d.buddy) {
    const c = d.rig.container, t = G.time, b = d.buddy.container;
    const o = d.buddyOff || { x: -34, y: -22, bob: 1, k: 0.62 };
    const tx = c.x + o.x * U * d.face + Math.cos(t * 1.7) * 6 * U * o.bob, ty = c.y + o.y * U + Math.sin(t * 2.3) * 5 * U * o.bob;
    b.x += (tx - b.x) * Math.min(1, dt * 6); b.y += (ty - b.y) * Math.min(1, dt * 6);
    b.scaleX = d.sc * o.k * d.face; b.scaleY = d.sc * o.k; d.buddy.update(dt);
  }
  hatFollow(d);
  if (d.deco) { d.deco.t += dt; if (d.deco.spin) d.deco.spin.rotation -= dt * 2.2; if (d.deco.glow) d.deco.glow.setAlpha(0.3 + 0.2 * Math.sin(d.deco.t * 3)); }
}
// Zemin: Sv2 gümüş, Sv3 altın halka; rütbe yıldızları; Mosasaurus girdabı, Stego diken halısı
function drawDeco(d) {
  if (d.deco) { d.deco.parts.forEach((o) => o.destroy()); d.deco = null; }
  if (d.level < 2) return;
  const x = d.slot.x * U, y = (d.slot.y + 8) * U, dep = FLYD(d.type) ? (d.slot.y + 7) * U : (d.y + 8) * U - 1, gold = d.level >= 3, parts = [];
  const rc = d.level >= 4 ? SPECCOL[d.spec] : gold ? GOLD : 0xdfe6ee, gc = d.level >= 4 ? SPECCOL[d.spec] : 0xffd34a; // 4. seviye: dal rengi (A turuncu, B mor)
  const ring = scene.add.graphics().setPosition(x, y).setDepth(dep);
  ring.lineStyle(7, OLC, 0.55).strokeEllipse(0, 0, 112, 38).lineStyle(4, rc, 1).strokeEllipse(0, 0, 112, 38);
  if (d.level >= 4) ring.lineStyle(3, GOLD, 1).strokeEllipse(0, 0, 124, 44);
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; ring.fillStyle(rc, 1).fillCircle(Math.cos(a) * 56, Math.sin(a) * 19, 3.5); }
  parts.push(ring);
  let glow = null, spin = null;
  if (gold) { glow = scene.add.graphics().setPosition(x, y).setDepth(dep - 1).setBlendMode(Phaser.BlendModes.ADD); glow.fillStyle(gc, 0.5).fillEllipse(0, 0, 104, 34).fillStyle(gc, 0.35).fillEllipse(0, 0, 74, 22); parts.push(glow); }
  if (d.type === 'mosa' && gold) {
    spin = scene.add.graphics().setPosition(x, (d.slot.y + 4) * U).setDepth(dep).setScale(1, 0.36);
    for (let k = 0; k < 3; k++) { spin.lineStyle(5, 0xbfe9f7, 0.85).beginPath(); for (let a = 0; a <= 4.2; a += 0.2) { const r = 22 + a * 14, an = a + k * 2.09; a ? spin.lineTo(Math.cos(an) * r, Math.sin(an) * r) : spin.moveTo(Math.cos(an) * r, Math.sin(an) * r); } spin.strokePath(); }
    parts.push(spin);
  }
  if (d.type === 'stego' && gold) {
    const sp = scene.add.graphics().setPosition(x, y).setDepth(dep);
    for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 + 0.3, sx = Math.cos(a) * 70, sy = Math.sin(a) * 26; sp.fillStyle(0x9aa4b0, 1).lineStyle(2, OLC, 1).beginPath().moveTo(sx - 5, sy).lineTo(sx, sy - 13).lineTo(sx + 5, sy).closePath().fillPath().strokePath(); }
    parts.push(sp);
  }
  if (d.level >= 4) { // dal rozeti
    const bg = scene.add.graphics().setPosition(x + 58, y - 4).setDepth(dep + 3); gcirc(bg, 0, 0, 17, SPECCOL[d.spec], 3.5); parts.push(bg);
    parts.push(scene.add.text(x + 58, y - 4, SPECICON[d.type][d.spec], { fontSize: '20px' }).setOrigin(0.5).setDepth(dep + 4));
  }
  const st = scene.add.graphics().setPosition(x, y + 20).setDepth(dep + 2);
  for (let i = 0; i < d.level; i++) {
    const cx = (i - (d.level - 1) / 2) * 20, p = [];
    for (let k = 0; k < 10; k++) { const r = k % 2 ? 4.2 : 9.5, a = -Math.PI / 2 + k * Math.PI / 5; p.push(cx + Math.cos(a) * r, Math.sin(a) * r); }
    gpoly(st, p, 0xffd34a, 2.5);
  }
  parts.push(st);
  if (d.type !== 'compy') parts.push(scene.add.text(x, y + 44, '⚔ ' + Math.round(dstats(d).dmg), { fontFamily: '"Baloo 2", sans-serif', fontStyle: '800', fontSize: '22px', color: '#fffaf0', stroke: '#2a1a12', strokeThickness: 6 }).setOrigin(0.5).setDepth(dep + 2));
  d.deco = { parts, glow, spin, t: 0 };
}
function killGear(d) { killUnits(d); if (d.deco) d.deco.parts.forEach((o) => o.destroy()); if (d.buddy) d.buddy.container.destroy(); d.deco = null; d.buddy = null; }
const LVSCALE = [1, 1.12, 1.24, 1.34];
function levelUp(d) {
  if (d.level === 3) stat('spec');
  d.level++; const lv = d.level, c = d.rig.container, def = DINOS[d.type];
  const to = d.sc0 * LVSCALE[lv - 1];
  // tam kutlama yalnız ilk 3 yükseltmede ve 4. seviyede; sonrası sade (ekran sürekli yanıp sönmesin)
  const seen = +store.get('dd-upfx') || 0; store.set('dd-upfx', seen + 1);
  if (seen >= 3 && lv < 4) {
    sfx('up'); scene.tweens.add({ targets: d, sc: to, duration: 300, ease: 'Back.Out' });
    const n0 = d.gear.length; addGear(d, lv); d.gear.slice(n0).forEach((q) => { q.g.setAlpha(0); scene.tweens.add({ targets: q.g, alpha: 1, duration: 200 }); });
    if (d.type === 'compy') compyLevel(d);
    drawDeco(d); ring(d.x, d.y, 34, 0xffd34a); return;
  }
  sfx('up'); setTimeout(() => sfx('roar', 0.35), 160);
  // ışık sütunu + kıvılcımlar
  const beam = scene.add.graphics().setPosition(d.x * U, (d.slot.y + 8) * U).setDepth(c.depth + 1).setBlendMode(Phaser.BlendModes.ADD);
  for (const [w, c] of [[84, 0xffb030], [62, 0xffd34a], [40, 0xffe8a0], [18, 0xffffff]]) beam.fillStyle(c, 0.24).fillPoints([{ x: -w / 2, y: 0 }, { x: w / 2, y: 0 }, { x: w * 0.12, y: -260 }, { x: -w * 0.12, y: -260 }], true);
  beam.fillStyle(0xffd34a, 0.45).fillEllipse(0, 0, 120, 40);
  beam.scaleX = 0.2; scene.tweens.add({ targets: beam, scaleX: 1.2, duration: 180, yoyo: true, hold: 220, onComplete: () => beam.destroy() });
  for (let k = 0; k < 16; k++) {
    const a = k / 16 * Math.PI * 2, s = scene.add.graphics().setPosition(d.x * U, (d.y - 20) * U).setDepth(9400);
    const p = []; for (let j = 0; j < 10; j++) { const r = j % 2 ? 3 : 8, b = -Math.PI / 2 + j * Math.PI / 5; p.push({ x: Math.cos(b) * r, y: Math.sin(b) * r }); }
    s.fillStyle(k % 2 ? 0xffd34a : 0xffffff, 1).fillPoints(p, true);
    scene.tweens.add({ targets: s, x: s.x + Math.cos(a) * (70 + Math.random() * 50), y: s.y + Math.sin(a) * (50 + Math.random() * 40) - 30, alpha: 0, angle: 180, duration: 650 + Math.random() * 200, ease: 'Cubic.Out', onComplete: () => s.destroy() });
  }
  // gövde: çömel -> beyaz parla -> büyüyerek zıpla
  d.popX = 1.15; d.popY = 0.78;
  const imgs = d.rig.images.filter(Boolean); imgs.forEach((im) => im.setTintFill(0xffffff));
  setTimeout(() => imgs.forEach((im) => { if (im.active) im.setTint(0xffe08a); }), 120);
  setTimeout(() => imgs.forEach((im) => { if (im.active) im.clearTint(); }), 420);
  scene.tweens.add({ targets: d, sc: to, duration: 420, ease: 'Back.Out' });
  scene.tweens.add({ targets: d, popX: 1, popY: 1, duration: 520, ease: 'Elastic.Out', easeParams: [1.1, 0.5] });
  const n0 = d.gear.length; addGear(d, lv);
  d.gear.slice(n0).forEach((q) => { q.g.setAlpha(0); scene.tweens.add({ targets: q.g, alpha: 1, delay: 180, duration: 200 }); });
  if (d.type === 'compy') compyLevel(d);
  drawDeco(d); ring(d.x, d.y, 50, 0xffd34a);
  popText(d.x, d.y - 78, 'SEVİYE ' + lv + '!', '#ffd34a', 30);
  const upName = lv >= 4 ? SPEC[d.type][d.spec].ad : def.yukseltme[lv - 2].split(':')[0];
  setTimeout(() => popText(d.x, d.y - 52, upName + '!', '#fffaf0', 22), 260);
  if (lv >= 4) specVisual(d);
  if (Math.random() < 0.5) setTimeout(() => G.dinos.includes(d) && say(d.x, d.y, LINES.up, { h: 100 }), 900);
}
