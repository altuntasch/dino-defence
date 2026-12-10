// js/fx.js: Vuruş efektleri ve ölüm animasyonu.
// ===================================================================== vuruş efektleri ve ölüm animasyonu
function fxSlash(x, y, col = 0xffffff) {
  const g = scene.add.graphics().setPosition(x * U, (y - 16) * U).setDepth(9300);
  for (let k = -1; k <= 1; k++) g.lineStyle(5, col, 0.95).beginPath().moveTo(-18 + k * 9, -16).lineTo(14 + k * 9, 16).strokePath();
  g.setScale(0.4); scene.tweens.add({ targets: g, scale: 1.1, alpha: 0, duration: 260, ease: 'Cubic.Out', onComplete: () => g.destroy() });
}
function fxBigBite(x, y) { // T-Rex: dev çene (iki sıra diş kapanır) + sarsıntı
  const mk = (dir) => { const g = scene.add.graphics().setPosition(x * U, (y - 20) * U + dir * 54).setDepth(9300);
    g.fillStyle(0xb8463a, 0.95).lineStyle(4, 0x2a1a12, 1).beginPath(); g.moveTo(-70, 0); g.lineTo(70, 0); g.lineTo(58, dir * 22); g.lineTo(-58, dir * 22); g.closePath(); g.fillPath(); g.strokePath();
    g.fillStyle(0xffffff, 1).lineStyle(3, 0x2a1a12, 1);
    for (let k = -3; k <= 3; k++) { const w = k % 2 ? 9 : 11; g.beginPath().moveTo(k * 19 - w, 0).lineTo(k * 19, dir * -(k % 2 ? 20 : 28)).lineTo(k * 19 + w, 0).closePath().fillPath().strokePath(); }
    g.setScale(0.7); scene.tweens.add({ targets: g, y: (y - 20) * U + dir * 6, scale: 1, duration: 140, ease: 'Quad.In', onComplete: () => scene.tweens.add({ targets: g, alpha: 0, duration: 220, delay: 60, onComplete: () => g.destroy() }) }); };
  mk(-1); mk(1); later(0.14, () => { scene.cameras.main.shake(110, 0.006); burst(x, y - 16, 0xffffff, 6); });
}
function fxSplash(x0, y0, x, y, r) { // Mosasaurus: sudan yola kavisli su + taç sıçrama + halkalar
  for (let k = 0; k < 9; k++) { const c = scene.add.ellipse(x0 * U, y0 * U, 28 - k, 34 - k, 0x7fd0f5).setStrokeStyle(3, 0x2a1a12).setDepth(9290); const ctl = { t: 0 };
    scene.tweens.add({ targets: ctl, t: 1, duration: 260, delay: k * 22, onUpdate: () => { const f = ctl.t; c.setPosition((x0 + (x - x0) * f) * U, (y0 + (y - y0) * f - Math.sin(f * Math.PI) * 60) * U); },
      onComplete: () => c.destroy() }); }
  later(0.3, () => {
    for (let k = 0; k < 12; k++) { const a = -Math.PI * (0.08 + 0.84 * k / 11), dx = Math.cos(a), dy = Math.sin(a), dr = scene.add.ellipse(x * U, (y - 4) * U, 18, 28, k % 3 ? 0xbfe9f7 : 0xffffff).setStrokeStyle(2.5, 0x2a1a12).setDepth(9290).setRotation(a + Math.PI / 2);
      scene.tweens.add({ targets: dr, x: (x + dx * r * 0.9) * U, y: (y - 4 + dy * r * 1.2) * U, duration: 260, ease: 'Quad.Out', onComplete: () => scene.tweens.add({ targets: dr, y: (y + 6) * U, alpha: 0, scale: 0.4, duration: 300, ease: 'Quad.In', onComplete: () => dr.destroy() }) }); }
    for (const [d0, rr] of [[0, r], [90, r * 0.6]]) { const e = scene.add.ellipse(x * U, y * U, 20, 8, 0xbfe9f7, 0.35).setStrokeStyle(4, 0x7fd0f5).setDepth(y * U + 1);
      scene.tweens.add({ targets: e, width: rr * 2 * U, height: rr * 0.8 * U, alpha: 0, delay: d0, duration: 520, ease: 'Cubic.Out', onComplete: () => e.destroy() }); }
  });
}
function fxBite(x, y) {
  const mk = (dir) => { const g = scene.add.graphics().setPosition(x * U, (y - 16) * U + dir * 26).setDepth(9300);
    g.fillStyle(0xffffff, 1).lineStyle(3, 0x2a1a12, 1);
    for (let k = -2; k <= 2; k++) { g.beginPath().moveTo(k * 12 - 6, 0).lineTo(k * 12, dir * -14).lineTo(k * 12 + 6, 0).closePath().fillPath().strokePath(); }
    scene.tweens.add({ targets: g, y: (y - 16) * U + dir * 4, duration: 110, ease: 'Quad.In', onComplete: () => scene.tweens.add({ targets: g, alpha: 0, duration: 180, onComplete: () => g.destroy() }) }); };
  mk(-1); mk(1);
}
function fxDust(x, y, n = 6, col = 0xd9c9a3) {
  for (let k = 0; k < n; k++) { const a = Math.PI * (k / (n - 1)), g = scene.add.graphics().setPosition(x * U, y * U).setDepth(y * U + 2);
    g.fillStyle(col, 0.9).fillCircle(0, 0, 7 + Math.random() * 5);
    scene.tweens.add({ targets: g, x: (x + Math.cos(a) * (18 + Math.random() * 12) * (k % 2 ? 1 : -1)) * U, y: (y - 6 - Math.random() * 10) * U, alpha: 0, scale: 1.8, duration: 420 + Math.random() * 160, ease: 'Cubic.Out', onComplete: () => g.destroy() }); }
}
const FEATHER = { tavuk: 0xffffff, horoz: 0xd0502a, devhoroz: 0xd0502a, hindi: 0x8a5a3a, ordek: 0xffe14a, devordek: 0xffe14a, kuzu: -1, koyun: -1, tiftik: -1, koc: -1, devkeci: -1 };
function deathAnim(e) {
  const c = e.rig.container, col = FEATHER[e.type];
  e.rig.images.forEach((im) => im && im.setTintFill(0xffffff));
  scene.tweens.add({ targets: c, y: c.y - 40 * U, angle: 200 * (e.face || 1), alpha: 0, scaleX: c.scaleX * 0.5, scaleY: c.scaleY * 0.5, duration: 420, ease: 'Cubic.Out', onComplete: () => c.destroy() });
  const n = col === undefined ? 0 : 7;
  for (let k = 0; k < n; k++) {
    const g = scene.add.graphics().setPosition(e.x * U, (e.y - 14) * U).setDepth(9200);
    if (col === -1) g.fillStyle(0xf4efe0, 1).lineStyle(2, 0x2a1a12, 0.8).fillCircle(0, 0, 7).strokeCircle(0, 0, 7);
    else g.fillStyle(col, 1).lineStyle(2, 0x2a1a12, 0.8).fillEllipse(0, 0, 18, 7).strokeEllipse(0, 0, 18, 7);
    const dx = (Math.random() - 0.5) * 70, up = 20 + Math.random() * 30;
    scene.tweens.add({ targets: g, x: g.x + dx * U, y: g.y - up * U, angle: (Math.random() - 0.5) * 300, duration: 380, ease: 'Cubic.Out',
      onComplete: () => scene.tweens.add({ targets: g, y: g.y + 30 * U, x: g.x + (Math.random() - 0.5) * 30, alpha: 0, angle: g.angle + 120, duration: 700, ease: 'Sine.InOut', onComplete: () => g.destroy() }) });
  }
}
// ---- ortam hareketi (oyunu etkilemez, yalnız görüntü): gündüz bulut gölgeleri ve kuş sürüleri; gece, mağara ve uzayda süzülen ışıklar
function ambientInit() {
  const X0 = -MARG * U, WW = WMAX, day = !LV.cave && !LV.space, R = Math.random;
  return { day, t: 0, birdT: 6 + R() * 6, birds: [],
    clouds: day ? Array.from({ length: 3 }, (_, i) => ({ x: X0 + R() * WW, y: H * (0.15 + 0.3 * i), rx: 260 + R() * 160, ry: 110 + R() * 60, v: 7 + R() * 6 })) : [],
    motes: Array.from({ length: LV.space ? 26 : 16 }, () => ({ x: X0 + R() * WW, y: R() * H, p: R() * 6.3, v: 0.4 + R() * 0.6 })) };
}
function ambientTick(dt) {
  const A = scene.amb, g = scene.ambG, X0 = -MARG * U, X1 = X0 + WMAX; g.clear(); A.t += dt;
  const dark = !A.day || G.night;
  for (const c of A.clouds) { c.x += c.v * dt; if (c.x - c.rx > X1) c.x = X0 - c.rx; if (!dark) g.fillStyle(0x0a1a10, 0.055).fillEllipse(c.x, c.y, c.rx * 2, c.ry * 2); }
  if (A.day && !G.night) { // kuş sürüsü: 15-25 sn'de bir ekranı boydan boya geçer
    A.birdT -= dt;
    if (A.birdT <= 0) { A.birdT = 15 + Math.random() * 10; const dir = Math.random() < 0.5 ? 1 : -1, y = H * (0.12 + Math.random() * 0.4), n = 3 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) A.birds.push({ x: dir > 0 ? X0 - 40 - i * 34 : X1 + 40 + i * 34, y: y + (i % 2 ? 18 : -10) * Math.ceil(i / 2), v: dir * (110 + Math.random() * 20), p: Math.random() * 6 }); }
    g.lineStyle(3.5, 0x2a1a12, 0.55);
    for (const b of A.birds) { b.x += b.v * dt; b.p += dt * 9; const w = 9 + Math.sin(b.p) * 5;
      g.beginPath().moveTo(b.x - 11, b.y - w * 0.6).lineTo(b.x, b.y).lineTo(b.x + 11, b.y - w * 0.6).strokePath(); }
    A.birds = A.birds.filter((b) => b.x > X0 - 300 && b.x < X1 + 300);
  }
  if (dark) for (const m of A.motes) { // süzülen ışıklar (gece/mağara: ateş böceği, uzay: yıldız parıltısı)
    m.p += dt * m.v * 2; if (!LV.space) { m.x += Math.sin(m.p) * 10 * dt; m.y += Math.cos(m.p * 0.7) * 8 * dt; }
    const a = LV.space ? 0.25 + 0.5 * Math.abs(Math.sin(m.p)) : 0.35 + 0.45 * Math.abs(Math.sin(m.p * 1.3));
    g.fillStyle(LV.space ? 0xffffff : 0xfff2a0, a * 0.5).fillCircle(m.x, m.y, LV.space ? 4 : 7).fillStyle(LV.space ? 0xffffff : 0xfff6c0, a).fillCircle(m.x, m.y, LV.space ? 1.6 : 2.6);
  }
}
