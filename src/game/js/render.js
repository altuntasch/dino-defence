// js/render.js: Çizim: her karede sahne, yuvalar, menziller, harita nesneleri, yüzen yazılar.
// ===================================================================== çizim
function render(rdt) {
  if (scene.ambG) ambientTick(rdt);
  const bg = scene.barG; bg.clear();
  if (LV.metro && LV.metro.line) { // teleferik kabini: içinde hayvan varken iki istasyon arasında gider
    const [[x1, y1], [x2, y2]] = LV.metro.line;
    for (const e of G.enemies) if (e.tunnel > 0) { const k = 1 - e.tunnel / LV.metro.time, x = x1 + (x2 - x1) * k, y = y1 + (y2 - y1) * k;
      bg.lineStyle(4, 0x2a1a12).lineBetween(x * U, (y - 8) * U, x * U, (y - 16) * U); bg.fillStyle(0xc0392b).lineStyle(5, 0x2a1a12).fillRoundedRect(x * U - 22, (y - 8) * U, 44, 32, 6).strokeRoundedRect(x * U - 22, (y - 8) * U, 44, 32, 6);
      bg.fillStyle(0x8fd0f0).fillRect(x * U - 14, (y - 8) * U + 6, 28, 10); }
  }
  for (const e of G.enemies) {
    if (e.tunnel > 0) continue;
    const c = e.rig.container, hop = e.hop > 0 ? Math.sin((e.hop / e.hopLen) * Math.PI) * 18 : 0, fly = LV.space && inWater(e), wet = inWater(e) && !LV.space && !e.def.fly;
    if (fly && e.def.raft) { const f = 0.8 + 0.4 * Math.random(); bg.fillStyle(0xffa030, 0.95).fillTriangle(e.x * U - 18, e.y * U - 4, e.x * U + 18, e.y * U - 4, e.x * U, e.y * U + 50 * f).fillStyle(0xfff2a0).fillTriangle(e.x * U - 9, e.y * U - 4, e.x * U + 9, e.y * U - 4, e.x * U, e.y * U + 26 * f); }
    const bob = wet ? Math.sin(scene.time.now / 260 + e.s * 0.1) * 2 : 0;
    const walking = !e.def.raft && !e.def.fly && !wet && e.stun <= 0 && !e.wait && e.s >= e.route.lead, ph = scene.time.now / 95 + e.s * 0.3;
    const step = walking ? Math.abs(Math.sin(ph)) * 1.6 : 0;
    c.setPosition(e.x * U, e.y * U - hop * U + bob * U - step * U).setDepth(e.y * U);
    if (e.def.fly) { c.setPosition(e.x * U, (e.y - 30) * U + Math.sin(scene.time.now / 170 + e.s) * 6).setDepth(9100); bg.fillStyle(0x000000, 0.2).fillEllipse(e.x * U, e.y * U + 6, 56, 16); } // uçan: havada + gölge
    c.setAlpha(e.maskT > 0 ? 0.35 : 1); // maske
    if (e.carryAmber) bg.fillStyle(0xffa030).lineStyle(4, 0x2a1a12).fillCircle(e.x * U, (e.y - 74) * U, 11).strokeCircle(e.x * U, (e.y - 74) * U, 11); // kaçırılan kehribar
    if (e.carry) { const ey = (e.y - (e.def.fly ? 78 : 58)) * U + Math.sin(scene.time.now / 120) * 4; // kaçırılan yumurta: büyük, kırmızı halkalı
      bg.lineStyle(5, 0xff4a3a, 0.9).strokeCircle(e.x * U, ey, 22).fillStyle(0xfffaf0).lineStyle(4, 0x2a1a12).fillEllipse(e.x * U, ey, 22, 28).strokeEllipse(e.x * U, ey, 22, 28); }
    c.rotation = e.def.raft ? 0 : walking ? Math.sin(ph) * 0.07 : e.blockBy && e.wait ? Math.sin(scene.time.now / 55) * 0.09 : 0;
    if (wet) { // su yüzeyi: hayvanların alt gövdesini örter, salların çevresinde köpük
      const ww = e.def.raft ? (e.def.raft > 1 ? 260 : 150) : ESCALE[e.type] * 190;
      if (!e.def.raft) bg.fillStyle(0x3fb0d8, 0.92).fillEllipse(e.x * U, e.y * U + 4, ww, ww * 0.3);
      bg.lineStyle(4, 0xe6f7fc, 0.9).strokeEllipse(e.x * U, e.y * U + 6, ww * 1.05, ww * 0.32);
    }
    const sc = ESCALE[e.type] * (e.puffed && e.dr > 0 ? 1.15 : 1);
    c.scaleX = sc * e.face * (e.flash > 0 ? 1.08 : 1); c.scaleY = sc * (e.flash > 0 ? 0.92 : 1);
    e.rig.rig.speed = e.stun > 0 || e.wait ? 0 : 1; e.rig.update(rdt);
    if (e.def.submerge) e.rig.container.setAlpha(inWater(e) ? 0.4 : 1);
    const tint = e.flash > 0 ? -1 : e.def.tint || (e.poison > 0 ? 0xa8f090 : e.bleed > 0 ? 0xffa0a0 : e.shred > 0 ? 0xc8c8ff : 0);
    if (tint !== e.lastTint) { e.lastTint = tint; e.rig.images.forEach((im) => { if (!im) return; if (tint === -1) im.setTintFill(0xffffff); else if (tint) im.setTint(tint); else im.clearTint(); }); }
    if (e.headH === undefined) { const b = c.getBounds(); e.headH = Math.max(28, Math.min(e.def.boss ? 200 : 120, c.y - b.top)); } /* kafa yüksekliği: can barı ve durum işaretleri hayvanın hemen üstünde dursun, küçük hayvanlarda havada asılı kalmasın */
    if (e.hp < e.max || e.shield > 0) {
      const w = (e.def.boss ? 56 : e.headH < 60 ? 22 : 28) * U, x = e.x * U - w / 2, y = c.y - e.headH - 22;
      bg.fillStyle(0x2a1a12).fillRoundedRect(x - 3, y - 3, w + 6, 16, 6);
      bg.fillStyle(e.dr > 0 ? 0xe0a050 : 0x6ad04a).fillRoundedRect(x, y, w * Math.max(0, e.hp / e.max), 10, 4);
      if (e.shield > 0) bg.fillStyle(0xffffff).fillRoundedRect(x, y - 8, w * (e.shield / e.woolMax), 6, 3);
      if (e.shred > 0) bg.fillStyle(0x8fb8ff).fillRoundedRect(x + w + 6, y - 2, 12, 12, 3);
    }
    if (e.stun > 0 || e.wait) { bg.fillStyle(e.wait ? (e.admire ? 0xff8aa8 : 0xff4a3a) : 0xffd34a); for (let k = 0; k < 3; k++) { const a = scene.time.now / 200 + k * 2.1; bg.fillCircle(e.x * U + Math.cos(a) * 22, c.y - e.headH * 0.8 + Math.sin(a) * 6, 5); } }
  }
  for (const d of G.dinos) d.rig.container.setDepth(FLYD(d.type) ? 8700 : (d.y + 8) * U);
  if (scene.stormG) { const g = scene.stormG; g.clear(); if (G.stormT > 0) { // kum fırtınası
    const a = Math.min(1, G.stormT, LV.storm.dur - G.stormT) * 0.32;
    if (LV.storm.kind === 'fog') { g.fillStyle(0xe8f0e8, a * 1.6).fillRect(-MARG * U, 0, WMAX, H); for (let k = 0; k < 8; k++) { const x = ((k * 211 + scene.time.now * 0.04) % (WMAX + 400)) - MARG * U - 200; g.fillStyle(0xffffff, a * 1.2).fillEllipse(x, (k * 47) % H, 360, 90); } }
    else if (LV.storm.kind === 'rain') { g.fillStyle(0x2a4a6a, a * 0.6).fillRect(-MARG * U, 0, WMAX, H); g.lineStyle(3, 0xbfe3f5, a * 2);
      for (let k = 0; k < 90; k++) { const x = ((k * 97) % (WMAX + 100)) - MARG * U - 50 + ((scene.time.now * 0.15) % 40), y = ((k * 61 + scene.time.now * 1.3) % (H + 60)) - 30; g.lineBetween(x, y, x - 8, y + 34); }
    } else { g.fillStyle(0xe0b070, a).fillRect(-MARG * U, 0, WMAX, H);
      g.lineStyle(3, 0xfff0c8, a * 1.6); for (let k = 0; k < 46; k++) { const y = (k * 53) % H, x = ((k * 137 + scene.time.now * 0.6) % (WMAX + 200)) - MARG * U - 100; g.lineBetween(x, y, x + 70, y + 6); } } } }
  if (G.snow && scene.snowG) { // kar taneleri
    const sg = scene.snowG; sg.clear().fillStyle(0xffffff, 0.9);
    for (const f of scene.flakes) { f.y += f.v * rdt; f.p += rdt; if (f.y > H) { f.y = -5; f.x = -MARG * U + Math.random() * WMAX; } sg.fillCircle(f.x + Math.sin(f.p) * 8, f.y, f.r); }
  }
  const bm = scene.bombG; bm.clear();
  for (const b of G.bombs) { // volkan bombası: büyüyen gölge + yay çizen kaya
    const k = Math.max(0, Math.min(1, 1 - b.t / b.T)), V = LV.volcano;
    bm.fillStyle(0x000000, 0.15 + 0.35 * k).fillEllipse(b.x * U, b.y * U, 80 * k + 20, (80 * k + 20) * 0.5);
    bm.lineStyle(3, 0xff4a3a, 0.8).strokeEllipse(b.x * U, b.y * U, 100, 50);
    const rx = V.x + (b.x - V.x) * k, ry = V.y + (b.y - V.y) * k - Math.sin(k * Math.PI) * 120;
    bm.fillStyle(0x7a5a44).lineStyle(5, 0x2a1a12).fillCircle(rx * U, ry * U, 18).strokeCircle(rx * U, ry * U, 18).fillStyle(0xff6a2a).fillCircle(rx * U - 5, ry * U - 5, 7);
  }
  drawProps(); updateUI();
}
function drawSlots() {
  const g = scene.slotG; g.clear();
  G.slots.forEach((s) => {
    if (s.locked || s.dino) return;
    const x = s.x * U, y = (s.y + 6) * U, big = s.kind === 'big', roof = s.kind === 'roof', water = s.kind === 'water', r = big ? 34 : 26, on = G.sel === s;
    g.fillStyle(0x000000, 0.25).fillEllipse(x + 4, y + 6, r * 2.3, r * 1.2);
    const col = on ? 0xf0a04a : s.hot > 0 ? 0xff6a3a : roof ? 0xd7b5f5 : water ? 0x7fd0f5 : big ? 0xf6c27a : 0xf1e3b5;
    g.fillStyle(col, 0.95).lineStyle(5, 0x2a1a12).fillEllipse(x, y, r * 2.2, r * 1.15).strokeEllipse(x, y, r * 2.2, r * 1.15);
    if (s.hot > 0) { g.lineStyle(5, 0x2a1a12).lineBetween(x - 9, y - 6, x + 9, y + 6).lineBetween(x - 9, y + 6, x + 9, y - 6); return; }
    if (water) { g.lineStyle(5, 0x2a1a12).beginPath(); g.moveTo(x - 16, y); g.lineTo(x - 8, y - 6); g.lineTo(x, y); g.lineTo(x + 8, y - 6); g.lineTo(x + 16, y); g.strokePath(); }
    else if (roof) { g.lineStyle(5, 0x2a1a12).beginPath(); g.moveTo(x - 14, y + 4); g.lineTo(x, y - 8); g.lineTo(x + 14, y + 4); g.strokePath(); }
    else g.lineStyle(6, 0x2a1a12).lineBetween(x - 10, y, x + 10, y).lineBetween(x, y - 8, x, y + 8);
    if (big) g.lineStyle(4, 0xffd34a).strokeEllipse(x, y, r * 2.6, r * 1.45);
  });
  drawRange();
}
function flagAt(g, p) { g.lineStyle(4, 0x2a1a12, 1).lineBetween(p.x * U, p.y * U, p.x * U, (p.y - 26) * U).fillStyle(0x7cc05a, 1).fillTriangle(p.x * U, (p.y - 26) * U, (p.x + 14) * U, (p.y - 21) * U, p.x * U, (p.y - 16) * U).fillStyle(0xfffaf0, 0.5).fillEllipse(p.x * U, p.y * U, 30 * U, 10 * U); }
function drawRallyRange(d) { const g = scene.rangeG; g.clear(); const r = dstats(d).range; g.fillStyle(0x7cc05a, 0.14).fillCircle(d.x * U, d.y * U, r * U).lineStyle(4, 0x7cc05a, 0.9).strokeCircle(d.x * U, d.y * U, r * U); flagAt(g, d.rally); }
function drawRange() {
  const g = scene.rangeG; g.clear();
  let x, y, r, aoe = 0;
  if (G.sel && G.sel.dino) { const d = G.sel.dino, st = dstats(d); x = d.x; y = d.y; r = st.range; aoe = st.aoe; if (d.rally) flagAt(g, d.rally); }
  else if (G.sel && G.pick) { x = G.sel.x; y = G.sel.y; r = DINOS[G.pick].menzil * G.sel.rangeMul; }
  if (!r) return;
  g.fillStyle(0xfffaf0, 0.14).fillCircle(x * U, y * U, r * U).lineStyle(4, 0xfffaf0, 0.8).strokeCircle(x * U, y * U, r * U);
}
function drawProps() {
  const g = scene.propG; g.clear();
  if (LV.stable) drawStable(g);
  for (const d of G.dinos) if (d.type === 'mosa' && !d.dive) { // mosasaurus suda: dalga halkası
    const k = (scene.time.now / 900 + d.x) % 1;
    g.lineStyle(4, 0xe6f7fc, 0.9 * (1 - k)).strokeEllipse(d.x * U, (d.fy + 2) * U, 110 + 50 * k, (110 + 50 * k) * 0.3);
  }
  if (LV.metro && LV.metro.style === 'portal') for (const [px, py] of [LV.metro.sign1, LV.metro.sign2]) { // solucan deliği girdabı
    const tt = scene.time.now / 400;
    for (let k = 0; k < 4; k++) { const rr = 46 - k * 10, a = tt * (k % 2 ? -1 : 1) + k; g.lineStyle(6, [0xb07aff, 0x5fd0ff, 0xe08aff, 0xffffff][k], 0.9).beginPath(); g.arc(px * U, py * U, rr, a, a + 4.2); g.strokePath(); }
  }
  for (const e of G.enemies) if (e.wait && !e.gone && !e.def.fly && targetable(e)) { // durdurulan hayvanın üstünde küçük "dur" tabelası
    const sx = e.x * U + (e.hp < e.max ? 34 : 0), sy = e.y * U - (e.headH || 100) - 16; g.fillStyle(0xe03a2a).lineStyle(3, 0x2a1a12).fillCircle(sx, sy, 10).strokeCircle(sx, sy, 10); g.fillStyle(0xffffff).fillRect(sx - 6, sy - 2, 12, 4); }
  for (const t of G.traffic) {
    const x = t.ix * U, y = t.iy * U, cdMax = TK[t.kind || 'light'][2];
    propOverlay(g, t, x, y);
    const cdRing = (rad) => { if (t.cd > 0 && t.red <= 0) { g.lineStyle(5, 0xfffaf0, 0.9).beginPath(); g.arc(x, y, rad, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - t.cd / cdMax)); g.strokePath(); } else if (t.cd <= 0) g.lineStyle(4, 0xffd34a, 0.6 + 0.4 * Math.sin(scene.time.now / 200)).strokeCircle(x, y, rad); };
    if (t.kind === 'whistle') { // cankurtaran bayrağı: kırmızı-sarı
      g.lineStyle(5, 0x2a1a12).lineBetween(x - 10, y + 22, x - 10, y - 30);
      g.fillStyle(0xe04a3a).fillRect(x - 10, y - 30, 34, 12).fillStyle(0xf0c040).fillRect(x - 10, y - 18, 34, 12).lineStyle(4, 0x2a1a12).strokeRect(x - 10, y - 30, 34, 24);
      if (t.red > 0) g.lineStyle(5, 0xffd34a, 0.8).strokeCircle(t.x * U, t.y * U, t.r * U * (0.95 + 0.05 * Math.sin(scene.time.now / 90)));
      cdRing(40); continue;
    }
    if (t.kind === 'bridge') { // asma köprü: inikken tahta, kalkıkken su + dikilmiş kapak ve zincirler
      if (t.red > 0) {
        g.fillStyle(0x4aa8d8).fillRect(x - 30, y - 26, 52, 52); g.lineStyle(3, 0xbfe9f7).lineBetween(x - 22, y + 6, x - 10, y + 6);
        g.fillStyle(0x8a5a2b).lineStyle(5, 0x2a1a12).fillRect(x + 12, y - 40, 14, 66).strokeRect(x + 12, y - 40, 14, 66);
        g.lineStyle(3, 0x5e6a74).lineBetween(x + 14, y - 38, x + 34, y - 54).lineBetween(x + 24, y - 38, x + 38, y - 50);
      } else { g.lineStyle(3, 0x5e6a74).lineBetween(x - 28, y - 26, x + 24, y - 40).lineBetween(x - 28, y + 26, x + 24, y + 36); }
      cdRing(44); continue;
    }
    if (t.kind === 'avalanche') { // kar saçağı + uyarı üçgeni
      g.fillStyle(0xfbfdff).lineStyle(5, 0x2a1a12).fillEllipse(x, y, 70, 40).strokeEllipse(x, y, 70, 40).fillStyle(0xdfe9f3).fillEllipse(x + 8, y + 6, 40, 18);
      g.fillStyle(0xf0c040).lineStyle(4, 0x2a1a12).fillTriangle(x - 12, y - 6, x + 12, y - 6, x, y - 30).strokeTriangle(x - 12, y - 6, x + 12, y - 6, x, y - 30);
      g.lineStyle(4, 0x2a1a12).lineBetween(x, y - 24, x, y - 14); g.fillStyle(0x2a1a12).fillCircle(x, y - 10, 2);
      if (t.cd <= 0) g.lineStyle(3, 0xfbfdff, 0.35 + 0.2 * Math.sin(scene.time.now / 250)).strokeEllipse(t.zone[0] * U, t.zone[1] * U, t.zone[2] * U * 2, t.zone[2] * U * 1.2);
      cdRing(46); continue;
    }
    if (t.kind === 'catapult') { // mancınık: tekerlekli çatı + kol
      const a = -2.6 + 2.0 * Math.max(0, t.cd) / cdMax;
      g.fillStyle(0x8a5a2b).lineStyle(5, 0x2a1a12).fillRect(x - 30, y + 4, 60, 12).strokeRect(x - 30, y + 4, 60, 12);
      g.fillStyle(0x6e4620).fillCircle(x - 22, y + 18, 9).strokeCircle(x - 22, y + 18, 9).fillCircle(x + 22, y + 18, 9).strokeCircle(x + 22, y + 18, 9);
      g.lineStyle(6, 0x2a1a12).lineBetween(x - 4, y + 6, x + 4, y - 16); g.lineStyle(4, 0x8a5a2b).lineBetween(x - 4, y + 6, x + 4, y - 16);
      const ex = x + Math.cos(a) * 46, ey = y - 14 + Math.sin(a) * 46; g.lineStyle(8, 0x2a1a12).lineBetween(x + 2, y - 14, ex, ey); g.lineStyle(4, 0xc9a66b).lineBetween(x + 2, y - 14, ex, ey);
      if (t.cd <= 0) g.fillStyle(0x7a7a84).lineStyle(4, 0x2a1a12).fillCircle(ex, ey, 9).strokeCircle(ex, ey, 9);
      cdRing(46); continue;
    }
    if (t.kind === 'grav') { // yerçekimi jeneratörü: kaide + parlayan küre
      const on = t.cd <= 0, p = 0.5 + 0.5 * Math.sin(scene.time.now / 220);
      g.fillStyle(0x000000, 0.25).fillEllipse(x + 4, y + 24, 50, 14);
      g.fillStyle(0x7d8a9c).lineStyle(5, 0x2a1a12).fillRoundedRect(x - 18, y + 2, 36, 22, 5).strokeRoundedRect(x - 18, y + 2, 36, 22, 5);
      g.fillStyle(on ? 0x5fd0ff : 0x4a5a7a, 1).lineStyle(5, 0x2a1a12).fillCircle(x, y - 12, 15).strokeCircle(x, y - 12, 15);
      if (on) g.fillStyle(0xffffff, 0.5 + 0.4 * p).fillCircle(x - 5, y - 17, 5);
      if (on) g.lineStyle(3, 0xb07aff, 0.25 + 0.25 * p).strokeEllipse(t.x * U, t.y * U, t.r * U * 2, t.r * U * 1.1);
      cdRing(42); continue;
    }
    if (t.kind === 'mushroom' || t.kind === 'crystal' || t.kind === 'cart' || t.kind === 'torch' || t.kind === 'bell' || t.kind === 'firefly' || t.kind === 'ribs') { // arka planda çizili; hazırken parlayan halka
      const on = t.cd <= 0, p = 0.5 + 0.5 * Math.sin(scene.time.now / 220), col = t.kind === 'mushroom' ? 0xb07aff : t.kind === 'crystal' ? 0xfff6a8 : t.kind === 'bell' ? 0xf2c040 : t.kind === 'ribs' ? 0xf2e6c8 : 0xffb040;
      if (on) g.lineStyle(4, col, 0.35 + 0.35 * p).strokeCircle(x, y, 30 + 4 * p);
      cdRing(36); continue;
    }
    if (t.kind === 'taxi') { // sarı taksi: dokununca kornaya basıp yolu tıkar
      g.fillStyle(0x000000, 0.2).fillEllipse(x + 4, y + 18, 70, 14);
      g.fillStyle(0xf2c040).lineStyle(5, 0x2a1a12).fillRoundedRect(x - 32, y - 14, 64, 30, 8).strokeRoundedRect(x - 32, y - 14, 64, 30, 8);
      g.fillStyle(0x8fb4d8).fillRect(x - 18, y - 10, 36, 10); g.fillStyle(0x2a1a12).fillRect(x - 8, y - 24, 16, 9).fillStyle(0xfffaf0).fillRect(x - 6, y - 22, 12, 5);
      g.fillStyle(0x2a1a12).fillCircle(x - 20, y + 16, 6).fillCircle(x + 20, y + 16, 6);
      if (t.red > 0) { const k = (scene.time.now / 300) % 1; g.lineStyle(4, 0xffd34a, 1 - k).strokeCircle(x, y, 30 + 30 * k); g.lineStyle(5, 0xff4a3a, 0.8).strokeCircle(t.x * U, t.y * U, (t.r || 32) * U); }
      cdRing(44); continue;
    }
    if (t.kind === 'barrier') { // köprü bariyeri: kırmızı-beyaz kol
      g.fillStyle(0x2a2a2e).lineStyle(4, 0x2a1a12).fillRoundedRect(x - 34, y - 6, 16, 26, 4).strokeRoundedRect(x - 34, y - 6, 16, 26, 4);
      const a = t.red > 0 ? 0 : -1.1, L = 66;
      for (let i = 0; i < 6; i++) { const k0 = i / 6, k1 = (i + 1) / 6; g.lineStyle(10, i % 2 ? 0xffffff : 0xe04a3a).lineBetween(x - 26 + Math.cos(a) * L * k0, y + Math.sin(a) * L * k0, x - 26 + Math.cos(a) * L * k1, y + Math.sin(a) * L * k1); }
      g.lineStyle(3, 0x2a1a12).strokeCircle(x - 26, y, 6);
      if (t.cd > 0 && t.red <= 0) { g.lineStyle(5, 0xfffaf0, 0.9).beginPath(); g.arc(x, y, 44, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - t.cd / 18)); g.strokePath(); }
      else if (t.cd <= 0) g.lineStyle(4, 0xffd34a, 0.6 + 0.4 * Math.sin(scene.time.now / 200)).strokeCircle(x, y, 44);
      continue;
    }
    if (t.kind === 'painting') { // yağlıboya Boğaz manzarası: altın varaklı çerçeve
      const on = t.red > 0, w = 56, h = 38;
      g.fillStyle(0xc9a23a).lineStyle(4, 0x2a1a12).fillRect(x - w / 2 - 6, y - h / 2 - 6, w + 12, h + 12).strokeRect(x - w / 2 - 6, y - h / 2 - 6, w + 12, h + 12);
      g.fillStyle(0xf6c27a).fillRect(x - w / 2, y - h / 2, w, h * 0.5).fillStyle(0x2f86c0).fillRect(x - w / 2, y, w, h / 2);
      g.fillStyle(0xfff6d0).fillCircle(x + 14, y - 8, 5);
      g.fillStyle(0x6e4620).fillTriangle(x - 20, y + 2, x - 2, y + 2, x - 8, y + 10).lineStyle(2, 0x2a1a12).lineBetween(x - 11, y + 2, x - 11, y - 14);
      g.fillStyle(0xfffaf0).fillTriangle(x - 10, y - 13, x - 10, y, x - 1, y);
      if (on) g.lineStyle(6, 0xffd34a, 0.9).strokeCircle(x, y, (t.r || 40) * U * (0.9 + 0.1 * Math.sin(scene.time.now / 120)));
      if (t.cd > 0 && t.red <= 0) { g.lineStyle(5, 0xfffaf0, 0.9).beginPath(); g.arc(x, y, 46, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - t.cd / 20)); g.strokePath(); }
      else if (t.cd <= 0) g.lineStyle(4, 0xffd34a, 0.6 + 0.4 * Math.sin(scene.time.now / 200)).strokeCircle(x, y, 46);
      continue;
    }
    if (t.kind === 'door') { // saray kapısı: açıkken kanatlar yana, kapalıyken kapanır
      const shut = t.red > 0;
      g.fillStyle(0xc9a23a).lineStyle(4, 0x2a1a12).fillRoundedRect(x - 26, y - 34, 52, 12, 5).strokeRoundedRect(x - 26, y - 34, 52, 12, 5);
      if (shut) g.fillStyle(0x8a5a2b).lineStyle(4, 0x2a1a12).fillRect(x - 24, y - 22, 24, 40).strokeRect(x - 24, y - 22, 24, 40).fillRect(x, y - 22, 24, 40).strokeRect(x, y - 22, 24, 40).fillStyle(0xc9a23a).fillCircle(x - 5, y, 3).fillCircle(x + 5, y, 3);
      else g.fillStyle(0x8a5a2b).lineStyle(4, 0x2a1a12).fillRect(x - 32, y - 22, 9, 40).strokeRect(x - 32, y - 22, 9, 40).fillRect(x + 23, y - 22, 9, 40).strokeRect(x + 23, y - 22, 9, 40);
      if (t.cd > 0 && t.red <= 0) { g.lineStyle(5, 0xfffaf0, 0.9).beginPath(); g.arc(x, y, 40, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - t.cd / 16)); g.strokePath(); }
      else if (t.cd <= 0) g.lineStyle(4, 0xffd34a, 0.6 + 0.4 * Math.sin(scene.time.now / 200)).strokeCircle(x, y, 40);
      continue;
    }
    g.fillStyle(0x000000, 0.25).fillEllipse(x + 4, y + 30, 30, 10);
    g.fillStyle(0x2a2a2e).lineStyle(4, 0x2a1a12).fillRoundedRect(x - 14, y - 30, 28, 58, 6).strokeRoundedRect(x - 14, y - 30, 28, 58, 6);
    if (t.red > 0) g.fillStyle(0xff4a3a, 0.35 + 0.15 * Math.sin(scene.time.now / 100)).fillCircle(x, y - 14, 20);
    g.fillStyle(t.red > 0 ? 0xff4a3a : 0x55251f).fillCircle(x, y - 14, 9);
    g.fillStyle(t.red > 0 ? 0x1f4a2a : 0x4ade80).fillCircle(x, y + 12, 9);
    if (t.cd > 0 && t.red <= 0) { g.lineStyle(5, 0xfffaf0, 0.9).beginPath(); g.arc(x, y, 38, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - t.cd / 15)); g.strokePath(); }
    else if (t.cd <= 0) g.lineStyle(4, 0xffd34a, 0.6 + 0.4 * Math.sin(scene.time.now / 200)).strokeCircle(x, y, 38);
  }
}
// ---- harita nesneleri: ne işe yaradığını gösteren rozet, etki alanı ve etkin süre göstergesi
const TCAT = { light: 'stop', barrier: 'stop', door: 'stop', painting: 'stop', whistle: 'stop', taxi: 'stop', bridge: 'stop', avalanche: 'hit', catapult: 'hit', cart: 'hit', ribs: 'hit',
  mushroom: 'push', bell: 'push', grav: 'push', torch: 'slow', crystal: 'light', firefly: 'light' };
const TCOL = { stop: 0xff4a3a, hit: 0xff8a2a, push: 0x5fd0ff, slow: 0xffb040, light: 0xfff2a0 }, TICON = { stop: '✋', hit: '💥', push: '💨', slow: '🔥', light: '✨' };
const propArea = (t) => t.zone ? [t.zone[0], t.zone[1], t.zone[2]] : t.kind === 'catapult' ? null : [t.x, t.y, t.r || 32];
function propOverlay(g, t, x, y) {
  const cat = TCAT[t.kind || 'light'], col = TCOL[cat], A = propArea(t), now = scene.time.now, ready = t.cd <= 0 && !(t.red > 0);
  if (A) { const ax = A[0] * U, ay = A[1] * U, ar = A[2] * U;
    if (t.red > 0) { const k = t.red / Math.max(0.1, TK[t.kind || 'light'][1]); // etkin: dolu alan + kalan süre yayı
      g.fillStyle(col, 0.12 + 0.05 * Math.sin(now / 120)).fillCircle(ax, ay, ar); g.lineStyle(5, col, 0.85).strokeCircle(ax, ay, ar);
      g.lineStyle(7, 0xfffaf0, 0.9).beginPath(); g.arc(ax, ay, ar + 8, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); g.strokePath(); }
    else if (ready && A[2] <= 60) { g.lineStyle(3, col, 0.45 + 0.15 * Math.sin(now / 300)); /* büyük alanlar hazırken çizilmez; dokununca görünür */ for (let i = 0; i < 24; i += 2) { g.beginPath(); g.arc(ax, ay, ar, i * Math.PI / 12 + now / 4000, (i + 1) * Math.PI / 12 + now / 4000); g.strokePath(); } } }
  if (!t.badge) { t.badge = scene.add.text(0, 0, TICON[cat], { fontSize: '30px' }).setOrigin(0.5).setDepth(9500); t.badgeG = scene.add.graphics().setDepth(9499); }
  const bx = x + 34, by = y - 46 + Math.sin(now / 260) * 4; t.badge.setVisible(ready).setPosition(bx, by); t.badgeG.clear();
  if (ready) t.badgeG.fillStyle(0xfffaf0).lineStyle(4, 0x2a1a12).fillCircle(bx, by, 23).strokeCircle(bx, by, 23).lineStyle(4, col, 0.95).strokeCircle(bx, by, 28 + 3 * Math.sin(now / 200));
}
function propFx(t) { // dokununca: etki alanına yayılan şok dalgası + etkilenen hayvanlarda işaret
  const cat = TCAT[t.kind || 'light'], col = TCOL[cat], A = propArea(t) || [t.x, t.y, 60];
  const w = scene.add.graphics().setDepth(9300).setPosition(A[0] * U, A[1] * U);
  w.fillStyle(col, 0.25).fillCircle(0, 0, A[2] * U).lineStyle(10, col, 1).strokeCircle(0, 0, A[2] * U); w.setScale(0.15);
  scene.tweens.add({ targets: w, scale: 1, alpha: 0, duration: 650, ease: 'Cubic.Out', onComplete: () => w.destroy() });
  if (cat === 'light') for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, r = scene.add.graphics().setDepth(9300).setPosition(t.ix * U, t.iy * U); r.lineStyle(6, 0xfff6c0, 0.9).lineBetween(0, 0, Math.cos(a) * 40, Math.sin(a) * 40);
    scene.tweens.add({ targets: r, scale: 3, alpha: 0, duration: 600, onComplete: () => r.destroy() }); }
  let n = 0; for (const e of G.enemies) if (n < 8 && !e.gone && targetable(e) && !e.def.fly && Math.hypot(e.x - A[0], e.y - A[1]) < A[2]) { n++;
    const s = scene.add.text(e.x * U, (e.y - 40) * U, TICON[cat], { fontSize: '30px' }).setOrigin(0.5).setDepth(9700);
    scene.tweens.add({ targets: s, y: s.y - 40, alpha: 0, duration: 900, ease: 'Cubic.Out', onComplete: () => s.destroy() }); }
}
function drawStable(g) {
  const S = LV.stable, x = S.x * U, y = S.y * U;
  if (G.stableCd > 0) { g.lineStyle(5, 0xfffaf0, 0.9).beginPath(); g.arc(x, y, 62, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - G.stableCd / S.cd)); g.strokePath(); }
  else g.lineStyle(5, 0xffd34a, 0.6 + 0.4 * Math.sin(scene.time.now / 200)).strokeCircle(x, y, 62);
}
function drawFruits() {
  G.fruits.forEach((f, i) => {
    const g = scene.fruitG[i], x = f.x * U, y = f.y * U; g.clear();
    g.fillStyle(0x000000, 0.22).fillEllipse(x + 6, y + 26, 80, 30);
    if (LV.fruitKind === 'dondurma') { // dondurma arabası: çizgili tente + külahlar
      g.fillStyle(0xf5efe0).lineStyle(5, 0x2a1a12).fillRoundedRect(x - 34, y - 4, 68, 32, 6).strokeRoundedRect(x - 34, y - 4, 68, 32, 6);
      g.fillStyle(0x6ec6e8).fillRect(x - 30, y + 8, 60, 6);
      g.fillStyle(0x2a1a12).fillCircle(x - 20, y + 30, 6).fillCircle(x + 20, y + 30, 6);
      for (let k = 0; k < 5; k++) g.fillStyle(k % 2 ? 0xf5efe0 : 0xe07aa8).fillRect(x - 40 + k * 16, y - 26, 16, 12);
      g.lineStyle(4, 0x2a1a12).strokeRect(x - 40, y - 26, 80, 12);
      if (f.t <= 0) [[-18, 0xf6c2d8], [0, 0xfff2b0], [18, 0xbfe8c8]].forEach(([a, c]) => { g.fillStyle(0xd9a05a).lineStyle(3, 0x2a1a12).fillTriangle(x + a - 6, y - 2, x + a + 6, y - 2, x + a, y + 12).strokeTriangle(x + a - 6, y - 2, x + a + 6, y - 2, x + a, y + 12); g.fillStyle(c).fillCircle(x + a, y - 6, 8).strokeCircle(x + a, y - 6, 8); });
      return;
    }
    if (LV.fruitKind === 'simit') { // simit tezgâhı
      g.fillStyle(0xc0392b).lineStyle(5, 0x2a1a12).fillRoundedRect(x - 36, y - 6, 72, 34, 6).strokeRoundedRect(x - 36, y - 6, 72, 34, 6);
      g.fillStyle(0xf2e6c8).fillRect(x - 32, y - 2, 64, 6);
      g.fillStyle(0xdcd2bd).lineStyle(4, 0x2a1a12).fillRoundedRect(x - 40, y - 22, 80, 18, 5).strokeRoundedRect(x - 40, y - 22, 80, 18, 5);
      if (f.t <= 0) [[-22, -18], [0, -22], [22, -18], [-11, -30], [11, -30]].forEach(([a, b]) => {
        g.fillStyle(0xc77a2e).lineStyle(3, 0x2a1a12).fillCircle(x + a, y + b, 10).strokeCircle(x + a, y + b, 10).fillStyle(0xdcd2bd).fillCircle(x + a, y + b, 4);
        g.fillStyle(0xfff6d0).fillCircle(x + a - 4, y + b - 3, 1.5).fillCircle(x + a + 3, y + b - 5, 1.5); });
      return;
    }
    g.fillStyle(0x5aa040).lineStyle(5, 0x2a1a12).fillCircle(x, y, 34).strokeCircle(x, y, 34);
    g.fillStyle(0xffffff, 0.15).fillCircle(x - 10, y - 10, 12);
    if (f.t <= 0) [[-14, -8], [10, -14], [14, 10], [-8, 14], [0, 0]].forEach(([a, b]) => g.fillStyle(0xe23b3b).lineStyle(3, 0x2a1a12).fillCircle(x + a, y + b, 7).strokeCircle(x + a, y + b, 7));
  });
}
function drawAim(x, y) { scene.aimG.clear().fillStyle(0xff8a3a, 0.2).fillCircle(x * U, y * U, 45 * U).lineStyle(4, 0xff8a3a).strokeCircle(x * U, y * U, 45 * U); }
function ring(x, y, r, col) {
  const g = scene.add.graphics().setDepth(8500);
  scene.tweens.addCounter({ from: 0, to: 1, duration: 380, onUpdate: (tw) => { const k = tw.getValue(); g.clear().lineStyle(8 * (1 - k) + 2, col, 1 - k).strokeEllipse(x * U, y * U, r * U * 2 * k, r * U * 1.1 * k); }, onComplete: () => g.destroy() });
}
function line(x1, y1, x2, y2, col) {
  const g = scene.add.graphics().setDepth(8500);
  scene.tweens.addCounter({ from: 0, to: 1, duration: 300, onUpdate: (tw) => { const k = tw.getValue(); g.clear().lineStyle(14 * (1 - k) + 2, col, 1 - k).lineBetween(x1 * U, y1 * U, (x1 + (x2 - x1) * Math.min(1, k * 2)) * U, (y1 + (y2 - y1) * Math.min(1, k * 2)) * U); }, onComplete: () => g.destroy() });
}
// yüzen yazılar: ekranda aynı anda en çok birkaç tane (telefonda daha az); aynı yazı yakında tekrar edilmez; büyük olanlar (boss, kükreme) her zaman çıkar
let popLive = 0; const popRecent = [];
function popText(x, y, t, col, size) {
  t = tt(t); const now = performance.now(), big = size >= 28, cap = innerHeight < 520 || document.documentElement.classList.contains('small') ? 3 : 5;
  if (!big) { if (popLive >= cap) return; while (popRecent.length && now - popRecent[0].t > 900) popRecent.shift();
    if (popRecent.some((r) => r.s === t && Math.abs(r.x - x) < 90 && Math.abs(r.y - y) < 90)) return; }
  popRecent.push({ t: now, s: t, x, y }); popLive++;
  const o = scene.add.text(x * U, y * U, t, TXT(size * 1.5, col)).setOrigin(0.5).setDepth(9800);
  scene.tweens.add({ targets: o, y: '-=50', alpha: 0, duration: 900, ease: 'Cubic.Out', onComplete: () => { popLive--; o.destroy(); } });
}
function burst(x, y, col, n) {
  for (let i = 0; i < n; i++) {
    const c = scene.add.circle(x * U, y * U, 6 + Math.random() * 6, col).setStrokeStyle(3, 0x2a1a12).setDepth(8600), a = Math.random() * 6.28, r = 30 + Math.random() * 40;
    scene.tweens.add({ targets: c, x: c.x + Math.cos(a) * r, y: c.y + Math.sin(a) * r, alpha: 0, scale: 0.4, duration: 500, onComplete: () => c.destroy() });
  }
}
function poof(x, y) { burst(x, y - 10, 0xf3ead2, 7); }
function star(x, y) {
  const o = scene.add.star(x * U, y * U, 5, 10, 24, 0xffd34a).setStrokeStyle(4, 0x2a1a12).setDepth(8700);
  scene.tweens.add({ targets: o, scale: 1.6, angle: 90, alpha: 0, duration: 400, onComplete: () => o.destroy() });
}

