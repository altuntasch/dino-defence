// js/dinos.js: Dino davranışları: konuşma balonları, saldırılar, yetenekler, meteor/kükreme, haritadaki dokunma nesneleri.
// ===================================================================== tek tük replikler (konuşma balonu)
const LINES = {
  raptor: ['Hızlıyım, avlanıyorum!', 'Pençelerim hazır!'], trex: ['Acıktım!', 'Büyük ısırık geliyor!'], stego: ['Dikenlerime dikkat!', 'Kuyruğum sallanıyor!'],
  pachy: ['Kafam sağlam!', 'Toslamaya hazırım!'], trike: ['Boynuzlar hazır!', 'Zırhını kırarım!'], brachio: ['Yukarıdan her şey görünüyor.', 'Yer sarsılacak!'],
  spino: ['Nehir benim!', 'Yelkenimi gör!'], para: ['Düüüt!', 'Herkes hızlansın!'], ankylo: ['Buradan geçemezsin!', 'Zırhım sağlam!'],
  theri: ['Pençelerim keskin!', 'Kim yün istedi?'], carno: ['Hücuuum!', 'Boynuzlar hazır!'], dilo: ['Tısss!', 'Zehrim hazır!'],
  ptera: ['Gökyüzü benim!', 'Tepeden dalıyorum!'], quetz: ['Kanatlarımı gördün mü?', 'Seni uzaklara götüreyim!'], allo: ['Av başladı!', 'Dişlerim keskin!'], giga: ['Ben en büyüğüm!', 'Yer titresin!'], bary: ['Balık mı dedin?', 'Pençem suya yetişir!'], troo: ['Karanlıkta görürüm!', 'Gece benim!'], micro: ['Biz üç kişiyiz!', 'Süzülüyoruz!'], mosa: ['Su benim bölgem!', 'Derinlerden geliyorum!'], compy: ['Sürü, toplanın!', 'Kimse geçemez!'],
  up: ['Güçlendim!', 'Daha büyük, daha güçlü!', 'Bunu hissettim!'],
  hero: ['Geliyorum!', 'Yumurtalara dokunma!', 'Önce beni geç!'], heroHit: ['Hayır! Bir yumurta!', 'Bir daha olmayacak!'],
  boss: ['O da ne öyle?!', 'Dev bir şey geliyor!', 'Hep birlikte!'],
  enemy: { tavuk: 'Gıdak!', horoz: 'Ü-ürü-üüü!', kuzu: 'Mee!', koyun: 'Meee!', dana: 'Mööö!', ordek: 'Vak vak!', hindi: 'Glu glu!', bizon: 'Hörrr!', antilop: 'Hop!' },
};
let sayT = 0, enemySayT = 0, lastLine = '';
function say(x, y, list, opt = {}) {
  const now = G.time; if (!opt.force && now < sayT) return false;
  if (!opt.force && G.enemies.some((e) => !e.gone && Math.hypot(e.x - x, e.y - y) < 150)) return false; // savaş sırasında konuşmazlar: yalnız sakin anlarda
  const pool = Array.isArray(list) ? list : [list]; let txt = pool[Math.floor(Math.random() * pool.length)];
  if (txt === lastLine && pool.length > 1) txt = pool[(pool.indexOf(txt) + 1) % pool.length];
  lastLine = txt; sayT = now + (opt.gap || 9); txt = tt(txt);
  const t = scene.add.text(0, 0, txt, { fontFamily: '"Baloo 2", sans-serif', fontSize: '24px', fontStyle: '800', color: '#2a1a12' }).setOrigin(0.5);
  const w = t.width + 26, h = t.height + 10, g = scene.add.graphics();
  g.fillStyle(0xfffaf0, 1).lineStyle(4, 0x2a1a12, 1).fillRoundedRect(-w / 2, -h / 2, w, h, 14).strokeRoundedRect(-w / 2, -h / 2, w, h, 14);
  g.fillTriangle(-8, h / 2 - 2, 8, h / 2 - 2, -4, h / 2 + 12).lineBetween(-8, h / 2, -4, h / 2 + 12).lineBetween(8, h / 2, -4, h / 2 + 12);
  const bx = Math.max(w / 2 + 6, Math.min(1280 - w / 2 - 6, x * U)), c = scene.add.container(bx, (y - (opt.h || 62)) * U, [g, t]).setDepth(9700).setScale(0.3);
  scene.tweens.add({ targets: c, scale: 1, duration: 220, ease: 'Back.Out' });
  scene.tweens.add({ targets: c, alpha: 0, y: c.y - 16, delay: 1900, duration: 300, onComplete: () => c.destroy() });
  if (opt.voice) sfx('place', opt.voice);
  return true;
}
function updateDino(d, dt) {
  if (d.type === 'compy') { updateCompy(d, dt); d.rig.update(dt); d.rig.container.scaleX = d.sc * d.popX; d.rig.container.scaleY = d.sc * d.popY; syncGear(d, dt); return; }
  if (d.sleepT > 0) { d.sleepT -= dt; d.zz = (d.zz || 0) - dt; if (d.zz <= 0) { d.zz = 0.8; popText(d.x, d.y - 50, d.zzs || 'z', '#c8a0ff', 22); } if (d.sleepT <= 0) d.zzs = ''; d.rig.update(dt); syncGear(d, dt); return; } // uyku sporu
  const cute = G.enemies.some((e) => (e.type === 'kuzu' || e.def.cute) && targetable(e) && Math.hypot(e.x - d.x, e.y - d.y) < 60);
  d.cd -= dt * (cute ? 0.85 : 1) * (d.slot.lava ? 1.2 : 1) * (G.night && d.slot.indoor ? 1.25 : 1) * (G.leaders && G.leaders.some((o) => o !== d && Math.hypot(o.x - d.x, o.y - d.y) < 110) ? 1.2 : 1) * paraBoost(d);
  if (cute) { d.aww -= dt; if (d.aww <= 0) { d.aww = 1.6; popText(d.x, d.y - 60, '♥', '#ff8aa8', 26); } }
  if (d.type === 'trex' && d.level >= 3) {
    d.roar -= dt;
    if (d.roar <= 0 && inRange(d, 90).length) { d.roar = d.level >= 4 && d.spec === 'b' ? 6 : 8; inRange(d, 90).forEach((e) => { e.stun = Math.max(e.stun, 1); }); ring(d.x, d.y, 90, 0xffd34a); popText(d.x, d.y - 70, 'ROOOAR!', '#ffd34a', 30); sfx('roar', 0.55); scene.cameras.main.shake(150, 0.004); }
  }
  if (d.type === 'trike' && d.level >= 3) {
    d.charge -= dt; const bull = d.level >= 4 && d.spec === 'b';
    if (d.charge <= 0 && inRange(d, dstats(d).range).length) { d.charge = bull ? 8 : 12;
      for (const e of inRange(d, dstats(d).range)) { damage(e, bull ? 120 : 60); if (bull && !e.gone && !e.def.boss) { e.s = back(e, 60); e.stun = Math.max(e.stun, 0.5); } }
      ring(d.x, d.y, dstats(d).range, 0xe0a050); if (bull) { fxDust(d.x, d.y, 10); scene.cameras.main.shake(200, 0.006); } popText(d.x, d.y - 70, 'HÜCUM!', '#ffd34a', 30); sfx('thud'); }
  }
  if (d.level >= 4 && d.spec === 'b') specTimers(d, dt);
  if (d.grabCd > 0) d.grabCd -= dt;
  if (d.glowT > 0) d.glowT -= dt;
  if (d.type === 'para' || d.type === 'ankylo') auras(d, dt);
  if (d.type === 'ankylo' && d.level >= 4 && d.spec === 'a') { d.wall = (d.wall ?? 3) - dt; if (d.wall <= 0) { const near = G.enemies.filter((e) => targetable(e) && !e.def.fly && Math.hypot(e.x - d.x, e.y - d.y) < 58);
    if (near.length) { d.wall = 5; near.forEach((e) => { e.stun = Math.max(e.stun, e.def.boss ? 0.4 : 0.9); }); ring(d.x, d.y, 58, 0xc8a878); popText(d.x, d.y - 60, 'DUVAR!', '#f2e6c8', 24); sfx('thud'); } } }
  if (d.type === 'carno' && d.level >= 3) { d.charge2 = (d.charge2 ?? 4) - dt; const st = dstats(d), near = inRange(d, st.range);
    if (d.charge2 <= 0 && near.length) { d.charge2 = d.level >= 4 && d.spec === 'b' ? 5 : 9; for (const e of near) { damage(e, 90); if (!e.gone && !e.def.boss) e.s = back(e, 40); }
      ring(d.x, d.y, st.range, 0xb8463a); fxDust(d.x, d.y, 8); popText(d.x, d.y - 70, 'HÜCUM!', '#ff8a5a', 28); sfx('thud'); d.rig.play('attack', false); } }
  if (d.type === 'spino' && d.level >= 3) { // Yelken Gösterisi: çevresindekileri geri kaçırır
    d.sail = (d.sail ?? 4) - dt; const near = inRange(d, dstats(d).range), big = d.level >= 4 && d.spec === 'b';
    if (d.sail <= 0 && near.length) { d.sail = big ? 5 : 9; for (const e of near) if (!e.def.boss) { e.s = back(e, big ? 50 : 30); e.slow = 2; e.slowF = 0.7; }
      ring(d.x, d.y, dstats(d).range, 0xd0502a); popText(d.x, d.y - 80, 'YELKEN!', '#ff8a5a', 28); sfx('roar', 0.45); d.rig.play('attack', false); }
  }
  if (d.type === 'trex' && d.level >= 4 && d.spec === 'a') { // Tiran: dev ısırık
    d.sk = (d.sk || 0) - dt; const near = inRange(d, dstats(d).range + 20);
    if (d.sk <= 0 && near.length) { d.sk = 10; const t = near.reduce((p, q) => (q.hp > p.hp ? q : p)); damage(t, 400); fxBite(t.x, t.y); fxBite(t.x + 6, t.y - 6);
      popText(t.x, t.y - 56, 'TİRAN!', '#ff8a2a', 34); scene.cameras.main.shake(180, 0.008); sfx('chomp'); sfx('roar', 0.4); d.rig.play('attack', false); }
  }
  if (d.type === 'giga' && d.level >= 3) { // kükreme: yakındakileri geri kaçırır (Yer Sarsan: sersemletir)
    d.groar = (d.groar ?? 3) - dt; const near = inRange(d, 100), big = d.level >= 4 && d.spec === 'b';
    if (d.groar <= 0 && near.length) { d.groar = big ? 6 : 10; for (const e of near) { if (!e.def.boss) e.s = back(e, 35); e.stun = Math.max(e.stun, big ? 1.2 : 0.5); }
      ring(d.x, d.y, 100, 0xff8a2a); popText(d.x, d.y - 80, 'GROOOAR!', '#ff8a2a', 32); sfx('roar', 0.6); scene.cameras.main.shake(200, 0.007); d.rig.play('attack', false); }
  }
  if (d.type === 'brachio' && d.level >= 3) {
    d.quake -= dt;
    if (d.quake <= 0 && G.enemies.length) { d.quake = 20; for (const e of [...G.enemies]) if (targetable(e)) damage(e, 25); scene.cameras.main.shake(500, 0.012); banner('DEPREM!'); sfx('boom'); }
  }
  if (!d.busy && d.cd <= 0) {
    const st = dstats(d), cand = inRange(d, st.range), wet = d.type === 'mosa' ? cand.filter((e) => mosaWet(d, e)) : null, t = pickTarget(d, wet && wet.length ? wet : cand);
    if (t) {
      d.busy = true; d.target = t; d.cd = st.rate; d.face = t.x < d.x ? -1 : 1; d.rig.play('attack', false);
      if (d.type === 'ptera') { d.dive = { k: 0, x: t.x, y: t.y - 10, dur: 0.7, frac: 1, arc: 0 }; if (d.buddy) d.buddy.play('attack', false); }
      if (d.type === 'quetz') d.dive = { k: 0, x: t.x, y: t.y - 14, dur: 0.8, frac: 1, arc: 10 };
      if (d.type === 'micro') d.dive = { k: 0, x: t.x, y: t.y - 12, dur: 0.55, frac: 0.8, arc: 8 };
      if (d.type === 'bary' || d.type === 'troo') d.dive = { k: 0, x: t.x, y: t.y, dur: 0.4, frac: 0.25, arc: 4 };
      if (d.type === 'allo') d.dive = { k: 0, x: t.x, y: t.y, dur: 0.35, frac: 0.3, arc: 4 };
      if (d.type === 'mosa') d.dive = mosaWet(d, t) ? { k: 0, x: t.x, y: t.y, dur: 0.9, frac: 0.7, arc: 40 } : { k: 0, x: t.x, y: t.y, dur: 0.7, frac: 0.12, arc: 24 };
      if (d.type === 'trex') d.dive = { k: 0, x: t.x, y: t.y, dur: 0.55, frac: 0.45, arc: 10 }; // büyük öne atılış
      if (d.type === 'giga') d.dive = { k: 0, x: t.x, y: t.y, dur: 0.66, frac: 0.4, arc: 12 };
      if (d.type === 'spino' || d.type === 'carno') d.dive = { k: 0, x: t.x, y: t.y, dur: 0.5, frac: 0.3, arc: 5 }; // ısırmak için öne atılır
      if (d.type === 'brachio') d.dive = { k: 0, x: t.x, y: t.y, dur: 0.7, frac: 0.1, arc: 10 }; // ağır gövde öne yüklenir
    }
  }
  if (d.dive) { // pteranodon dalışı / mosasaurus sıçrayışı: oyun zamanıyla ilerler (hız/duraklatma ile uyumlu)
    const v = d.dive; v.k += dt / v.dur; if (v.k >= 1) d.dive = null;
    const a = Math.sin(Math.min(1, v.k) * Math.PI);
    d.rig.container.setPosition((d.x + (v.x - d.x) * a * v.frac) * U, (d.fy + (v.y - d.fy) * a * v.frac - v.arc * a) * U);
  }
  d.rig.update(dt);
  d.rig.container.scaleX = d.sc * d.face * d.popX; d.rig.container.scaleY = d.sc * d.popY;
  syncGear(d, dt);
}
function paraBoost(d) { // yakındaki Parasaurolophus'un boru sesi dinoları hızlandırır
  let b = 1; if (!G.paras) return b;
  for (const p of G.paras) if (p !== d && Math.hypot(p.x - d.x, p.y - d.y) < (p.level >= 3 ? 150 : 125)) b = Math.max(b, p.level >= 4 && p.spec === 'a' ? 1.4 : p.level >= 2 ? 1.3 : 1.2);
  return b;
}
function auraSlow(e, t, f) { if (e.slow > 0) e.slowF = Math.min(e.slowF, f); else e.slowF = f; e.slow = Math.max(e.slow, t); }
function auras(d, dt) { // Parasaurolophus ve Ankylosaurus: sürekli yavaşlatma alanı
  d.auraT = (d.auraT || 0) - dt; if (d.auraT > 0) return; d.auraT = 0.3;
  if (d.type === 'para') { const f = d.level >= 3 ? 0.65 : 0.8; for (const e of inRange(d, dstats(d).range)) if (!e.def.boss) auraSlow(e, 0.5, f); }
  if (d.type === 'ankylo') { const f = d.level >= 3 ? 0.4 : 0.55, r = 58;
    for (const e of G.enemies) if (targetable(e) && !e.def.fly && Math.hypot(e.x - d.x, e.y - d.y) < r && (!e.def.boss || d.level >= 3)) auraSlow(e, 0.5, e.def.boss ? 0.7 : f); }
}
function specTimers(d, dt) { // B dallarının bekleme süreli yetenekleri
  d.sk = (d.sk || 0) - dt; if (d.sk > 0) return;
  const st = dstats(d), near = inRange(d, st.range);
  if (d.type === 'stego' && near.length) { // Kuyruk Fırtınası: iki dönüş
    d.sk = 8; for (let k = 0; k < 2; k++) later(k * 0.28, () => { if (!G.dinos.includes(d)) return; ring(d.x, d.y, st.range * 1.1, 0xa070ff); fxDust(d.x, d.y + 6, 8, 0xc8b0ff);
      for (const e of inRange(d, st.range * 1.1)) { damage(e, st.dmg, { strip: true }); if (!e.gone && !NOKB(e)) e.s = back(e, 25); } sfx('thud'); });
    popText(d.x, d.y - 70, 'FIRTINA!', '#c8b0ff', 28); d.rig.play('attack', false);
  } else if (d.type === 'ptera' && near.length) { // Fırtına Kanatları
    d.sk = 6; ring(d.x, d.y, st.range, 0xd8f0ff); ring(d.x, d.y, st.range * 0.6, 0xd8f0ff);
    for (const e of near) { if (!e.def.boss) e.s = back(e, 35); if (e.def.raft) { e.slow = 3; e.slowF = 0.5; } }
    popText(d.x, d.y - 60, 'RÜZGÂR!', '#d8f0ff', 26); sfx('whoosh');
  } else if (d.type === 'para' && near.length) { // Ninni
    d.sk = 7; for (const e of near) e.stun = Math.max(e.stun, e.def.boss ? 0.5 : 1.2); ring(d.x, d.y, st.range, 0xc8b0ff); popText(d.x, d.y - 60, 'NİNNİ 💤', '#c8b0ff', 24);
  } else if (d.type === 'dilo' && near.length) { // Zehir Bulutu
    d.sk = 6; const t = near.reduce((p, q) => (G.enemies.filter((o) => Math.hypot(o.x - q.x, o.y - q.y) < 50).length > G.enemies.filter((o) => Math.hypot(o.x - p.x, o.y - p.y) < 50).length ? q : p));
    for (const e of G.enemies) if (targetable(e) && Math.hypot(e.x - t.x, e.y - t.y) < 55) { e.poison = 3; e.pdps = Math.max(e.pdps || 0, 10); }
    const cg = scene.add.graphics().setPosition(t.x * U, t.y * U).setDepth(9050); cg.fillStyle(0x8ad04a, 0.35).fillCircle(0, 0, 55 * U).fillStyle(0xb8f07a, 0.3).fillCircle(-20, -10, 30 * U);
    scene.tweens.add({ targets: cg, alpha: 0, scale: 1.2, duration: 1600, onComplete: () => cg.destroy() }); popText(t.x, t.y - 50, 'ZEHİR!', '#b8f07a', 26);
  } else if (d.type === 'mosa') { // Gelgit Dalgası
    const wet = inRange(d, st.range).filter(inWater), dry = G.enemies.filter((e) => targetable(e) && !inWater(e) && Math.hypot(e.x - d.x, e.y - d.y) < st.range);
    if (!wet.length && !dry.length) return;
    d.sk = 10; ring(d.x, d.y, st.range, 0x7fd0f5); burst(d.x, d.y, 0xbfe9f7, 12);
    for (const e of wet) { if (!e.def.boss) e.s = back(e, 50); e.slow = 3; e.slowF = 0.5; }
    for (const e of dry) { e.slow = 2; e.slowF = 0.7; }
    popText(d.x, d.y - 60, 'DALGA!', '#bfe9f7', 28); sfx('splash');
  }
}
function tailSweep(d, r, col) { // kuyruk savuruşu: dönen yay
  const g = scene.add.graphics().setPosition(d.x * U, (d.y - 4) * U).setDepth(d.y * U + 2), o = { a: 0 }, a0 = d.face > 0 ? Math.PI * 0.6 : Math.PI * 0.4, dir = d.face > 0 ? 1 : -1;
  scene.tweens.add({ targets: o, a: 1, duration: 260, ease: 'Cubic.Out', onUpdate: () => {
    g.clear(); const R = r * U, sweep = Math.PI * 1.6 * o.a;
    for (let k = 0; k < 4; k++) { const t0 = a0 + dir * (sweep - k * 0.25); g.lineStyle(10 - k * 2, col, 0.75 - k * 0.15).beginPath().arc(0, 0, R * (0.92 - k * 0.04), t0 - dir * 0.6, t0, dir < 0).strokePath(); }
  }, onComplete: () => scene.tweens.add({ targets: g, alpha: 0, duration: 140, onComplete: () => g.destroy() }) });
}
function spit(d, e, dmg, pdps, shred) {
  if (!G.dinos.includes(d)) return;
  const x = d.x + 14 * d.face, y = d.y - 26, img = scene.add.image(x * U, y * U, 'spit').setDepth(9200);
  G.shots.push({ x, y, t: e, dmg, img, kind: 'spit', pdps, shred, done: false });
}
function spikeShot(d, e, dmg) {
  if (!G.dinos.includes(d) || !targetable(e)) return;
  const img = scene.add.image(d.x * U, (d.y - 20) * U, 'spike').setDepth(8000);
  G.shots.push({ x: d.x, y: d.y - 20, t: e, dmg, img, kind: 'spike', done: false });
}
function quakeFx(x, y, r) { // Brachio: çatlak izi + yayılan şok dalgası
  const c = scene.add.graphics().setPosition(x * U, (y + 4) * U).setDepth(4);
  for (let k = 0; k < 7; k++) { let a = k / 7 * Math.PI * 2 + Math.random() * 0.4, px = 0, py = 0; c.lineStyle(5, 0x3a2a1c, 0.75).beginPath().moveTo(0, 0);
    for (let j = 0; j < 3; j++) { a += (Math.random() - 0.5) * 0.7; const L = (r * U * 0.35) * (0.6 + Math.random() * 0.5); px += Math.cos(a) * L; py += Math.sin(a) * L * 0.45; c.lineTo(px, py); } c.strokePath(); }
  scene.tweens.add({ targets: c, alpha: 0, delay: 900, duration: 500, onComplete: () => c.destroy() });
  const w = scene.add.graphics().setPosition(x * U, (y + 4) * U).setDepth(5); w.lineStyle(8, 0xf2e6c8, 0.9).strokeEllipse(0, 0, r * U * 2, r * U * 0.9);
  w.setScale(0.15); scene.tweens.add({ targets: w, scale: 1.15, alpha: 0, duration: 380, ease: 'Cubic.Out', onComplete: () => w.destroy() });
}
function strike(d) { // Zırhlılar ailesi: vuruşun verdiği sersemletme ve geri itme %25 artar
  if (!famHas('armor', d.type)) return strike0(d);
  const snap = G.enemies.map((e) => [e, e.stun, e.s]); strike0(d);
  for (const [e, st0, s0] of snap) { if (e.gone) continue; if (e.stun > st0) e.stun += (e.stun - Math.max(0, st0)) * 0.25; if (e.s < s0 - 1) e.s = back(e, (s0 - e.s) * 0.25); }
}
function strike0(d) {
  const st = dstats(d);
  let t = d.target;
  if (!t || !targetable(t) || Math.hypot(t.x - d.x, t.y - d.y) > st.range + 10) t = pickTarget(d, inRange(d, st.range));
  const sp = d.level >= 4 ? d.spec : '';
  if (d.type === 'stego') {
    const hits = inRange(d, st.range); fxDust(d.x, d.y + 6, 4, 0x9fd0b8); tailSweep(d, st.range, sp === 'a' ? 0xff8a2a : 0x7fd0a8);
    d.sw = (d.sw || 0) + 1;
    if (d.sw % 3 === 0) { // diken yelpazesi: menzilin biraz ötesine 3 diken
      const far = G.enemies.filter((e) => targetable(e) && canHit(d, e) && Math.hypot(e.x - d.x, e.y - d.y) < st.range * 1.6).sort((p, q) => Math.hypot(q.x - d.x, q.y - d.y) - Math.hypot(p.x - d.x, p.y - d.y)).slice(0, 3);
      far.forEach((e, i) => later(i * 0.07, () => spikeShot(d, e, st.dmg * 0.8)));
    }
    for (const e of hits) { damage(e, st.dmg, { strip: true }); if (!NOKB(e)) e.s = back(e, 15); if (d.level >= 3) { e.slow = sp === 'a' ? 3 : 2; e.slowF = sp === 'a' ? 0.5 : 0.7; } if (sp === 'a') e.vuln = 3; }
    if (hits.length) sfx('thud'); return;
  }
  if (!t) return;
  if (d.type === 'raptor') {
    d.shots = (d.shots || 0) + 1; const big = sp === 'a' && d.shots % 4 === 0;
    shoot(d, t, st.dmg * (big ? 3 : 1)); if (big) popText(t.x, t.y - 46, 'İSABET!', '#ff8a2a', 24);
    if (d.level >= 2) { const o = pickTarget(d, inRange(d, st.range).filter((e) => e !== t)); if (o) shoot(d, o, st.dmg);
      if (sp === 'b') { const o2 = pickTarget(d, inRange(d, st.range).filter((e) => e !== t && e !== o)); if (o2) shoot(d, o2, st.dmg); if (d.buddy) d.buddy.play('attack', false); } }
    sfx('claw'); return;
  }
  if (d.type === 'giga') { // dev ısırık: çevreye yarı hasar, küçükleri geri kaçırır
    fxBigBite(t.x, t.y); fxBigBite(t.x + 8, t.y - 4); scene.cameras.main.shake(120, 0.005); sfx('chomp');
    damage(t, st.dmg * (sp === 'a' && t.def.boss ? 2 : 1)); if (!t.gone && !NOKB(t)) t.s = back(t, 18);
    for (const e of G.enemies.filter((e) => e !== t && targetable(e) && canHit(d, e) && Math.hypot(e.x - t.x, e.y - t.y) < (d.level >= 2 ? 60 : 48))) { damage(e, st.dmg * 0.5); if (!e.gone && !NOKB(e)) e.s = back(e, 20); }
    if (d.level >= 3 && Math.random() < 0.3) popText(t.x, t.y - 50, 'GIGA ISIRIK!', '#ff8a2a', 30);
    return;
  }
  if (d.type === 'trex') {
    fxBigBite(t.x, t.y);
    { const n = d.level >= 2 ? 3 : 2, side = G.enemies.filter((e) => e !== t && targetable(e) && canHit(d, e) && Math.hypot(e.x - t.x, e.y - t.y) < 45).slice(0, n); // toplu ısırık
      for (const e of side) { damage(e, st.dmg * 0.6); fxBite(e.x, e.y); } }
    if (t.hp <= 40 && !t.def.boss) { damage(t, 9999); popText(t.x, t.y - 40, 'GULP!', '#fffaf0', 28); d.cd += 0.5; sfx('chomp'); return; }
    if (!t.def.boss && !NOKB(t) && t.hp <= Math.max(120, t.max * 0.3) && !inWater(t)) { // Yakala-salla-fırlat
      t.stun = Math.max(t.stun, 0.9); popText(t.x, t.y - 46, 'YAKALADI!', '#ffd34a', 24); sfx('chomp');
      const c = t.rig.container; scene.tweens.add({ targets: c, angle: { from: -25, to: 25 }, duration: 70, yoyo: true, repeat: 3, onComplete: () => c.setAngle(0) });
      later(0.45, () => { if (t.gone) return; damage(t, st.dmg * 1.5); if (!t.gone) { t.s = back(t, 60); t.hop = t.hopLen = 0.5; } fxDust(t.x, t.y, 6); scene.cameras.main.shake(100, 0.005); });
      return;
    }
    const crit = Math.random() < 0.25, m = crit ? (d.level >= 2 ? 2.5 : 2) : 1;
    damage(t, st.dmg * m); sfx('chomp'); if (!t.gone && !NOKB(t)) t.s = back(t, 10);
    if (crit) { popText(t.x, t.y - 46, 'CHOMP!', '#ff6a4a', 34); scene.cameras.main.shake(90, 0.004); }
    return;
  }
  if (d.type === 'para') { // boru sesi: hafif hasar + nota halkası
    damage(t, st.dmg); ring(d.x, d.y - 20, 30, 0xe8742a); popText(d.x + 10, d.y - 70, '♪', '#ffd34a', 26); sfx('honk'); return;
  }
  if (d.type === 'ankylo') { // topuz kuyruk: sersemletir, zırhlılara ek hasar
    const list = sp === 'b' ? G.enemies.filter((e) => targetable(e) && canHit(d, e) && Math.hypot(e.x - t.x, e.y - t.y) < 45) : [t];
    for (const e of list) { damage(e, st.dmg * (e.armor >= 3 ? 1.5 : 1)); if (!e.gone) e.stun = Math.max(e.stun, (d.level >= 2 ? 1.2 : 0.8) * (e.def.boss ? 0.4 : 1)); }
    star(t.x, t.y - 20); fxDust(t.x, t.y, 6); if (sp === 'b') ring(t.x, t.y, 45, 0xc8a878); sfx('thud'); return;
  }
  if (d.type === 'theri') { // dev pençeler: hedef + çevresindekiler
    const n = sp === 'b' ? 6 : d.level >= 2 ? 4 : 3;
    const list = [t, ...G.enemies.filter((e) => e !== t && targetable(e) && canHit(d, e) && Math.hypot(e.x - t.x, e.y - t.y) < (famHas('giant', 'theri') ? 52 : 45)).sort((a, b) => Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y))].slice(0, n);
    for (const e of list) { damage(e, st.dmg * (sp === 'a' ? 1.6 : 1), { strip: true }); if (e.gone) continue; if (d.level >= 3) e.bleed = 3; if (sp === 'a') e.perm = Math.min(6, (e.perm || 0) + 2); fxSlash(e.x, e.y, 0xf2e6c8); }
    sfx('claw'); return;
  }
  if (d.type === 'carno') { // boynuz: hızlılara katlı hasar
    fxBite(t.x, t.y); const fast = t.speed >= 60;
    damage(t, st.dmg * (fast ? (sp === 'a' ? 3.5 : d.level >= 2 ? 2.5 : 2) : 1)); if (!t.gone && fast && sp === 'a') t.stun = Math.max(t.stun, 1);
    if (!t.gone && !NOKB(t)) t.s = back(t, 14); sfx('thud'); return;
  }
  if (d.type === 'spino') { // amfibi ısırık: sudakilere fazladan hasar
    fxBite(t.x, t.y); const wet = inWater(t) || !!t.def.raft;
    if (sp === 'a' && wet && t.hp <= 120 && !t.def.boss) { damage(t, 9999); popText(t.x, t.y - 40, 'HAM!', '#bfe9f7', 28); sfx('chomp'); return; }
    damage(t, st.dmg * (wet ? (sp === 'a' ? 3 : d.level >= 2 ? 2 : 1.5) : 1)); sfx('chomp');
    if (wet) { ring(t.x, t.y, 22, 0xbfe9f7); burst(t.x, t.y, 0xbfe9f7, 5); } else if (!t.gone && !NOKB(t)) t.s = back(t, 10);
    return;
  }
  if (d.type === 'dilo') { // zehir tükürüğü
    const pd = sp === 'a' ? 20 : d.level >= 2 ? 14 : 8;
    spit(d, t, st.dmg, pd, sp === 'a');
    if (d.level >= 3) { const o = pickTarget(d, inRange(d, st.range).filter((e) => e !== t)); if (o) later(0.09, () => spit(d, o, st.dmg, pd, sp === 'a')); }
    sfx('whoosh'); return;
  }
  if (d.type === 'pachy') {
    const kb = d.level >= 2 ? 70 : 40, list = [t], bowl = sp === 'b';
    if (d.level >= 3) list.push(...G.enemies.filter((e) => targetable(e) && canHit(d, e) && e !== t && Math.hypot(e.x - t.x, e.y - t.y) < (bowl ? 80 : 60)).slice(0, bowl ? 6 : 2));
    list.forEach((e, i) => { damage(e, i ? st.dmg / 2 : st.dmg); if (sp === 'a' && !i) e.perm = Math.min(6, (e.perm || 0) + 2);
      if (!e.gone && !NOKB(e)) { e.s = back(e, kb); e.stun = Math.max(e.stun, sp === 'a' ? 1.5 : 0.6); } });
    if (bowl && list.length > 2) popText(t.x, t.y - 50, 'STRIKE!', '#c8b0ff', 26);
    star(t.x, t.y - 20); fxDust(t.x, t.y, 5); sfx('thud'); return;
  }
  if (d.type === 'trike') {
    const dx = t.x - d.x, dy = t.y - d.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    let n = 0;
    for (const e of G.enemies) {
      if (!targetable(e) || !canHit(d, e)) continue;
      const px = e.x - d.x, py = e.y - d.y, along = px * ux + py * uy, perp = Math.abs(px * uy - py * ux);
      if (along >= 0 && along <= st.range && perp < 20) { e.shred = 4; e.shredAmt = d.level >= 2 ? 5 : 3; if (sp === 'a') e.perm = Math.min(6, (e.perm || 0) + 2); damage(e, st.dmg * (sp === 'a' && e.def.boss ? 1.5 : 1)); n++; }
    }
    line(d.x, d.y - 10, d.x + ux * st.range, d.y - 10 + uy * st.range, 0xf2e6c8);
    if (n) { popText(t.x, t.y - 46, 'ZIRH KIRILDI', '#f2e6c8', 20); sfx('thud'); }
    return;
  }
  if (d.type === 'brachio') {
    const hits = inRange(d, st.aoe, t.x, t.y);
    for (const e of hits) { damage(e, st.dmg); e.slow = sp === 'b' ? 3 : 2; e.slowF = sp === 'b' ? 0.4 : 0.6; }
    quakeFx(t.x, t.y, st.aoe); burst(t.x, t.y, 0xd9c9a3, 8); fxDust(t.x, t.y, 9); fxDust(d.x, d.y + 6, 5); scene.cameras.main.shake(220, 0.01); sfx('boom');
    const close = G.enemies.filter((e) => targetable(e) && canHit(d, e) && !hits.includes(e) && Math.hypot(e.x - d.x, e.y - d.y) < 60)[0]; // dibine sokulana kuyruk kamçısı
    if (close) { damage(close, st.dmg * 0.4); if (!close.gone && !NOKB(close)) close.s = back(close, 30); line(d.x, d.y - 6, close.x, close.y - 8, 0xd9c9a3); popText(close.x, close.y - 40, 'KAMÇI!', '#f2e6c8', 22); }
    return;
  }
  if (d.type === 'bary') { // kıyı pençesi: sudakilere katlı hasar; her 3. vuruş tutar
    const wet = inWater(t) || !!t.def.raft || t.def.swim, n = sp === 'b' ? 2 : 1;
    const list = [t, ...pickTargets(d, n - 1, t)];
    d.bc = (d.bc || 0) + 1;
    for (const e of list) { damage(e, st.dmg * ((inWater(e) || e.def.raft || e.def.swim) ? (d.level >= 2 ? 2.5 : 2) : 1) * (sp === 'a' && (e.def.boss || e.def.submerge) ? 1.8 : 1)); fxSlash(e.x, e.y, 0xbfe9f7);
      if (!e.gone && d.level >= 3 && d.bc % 3 === 0 && !e.def.boss) { e.stun = Math.max(e.stun, 1.5); popText(e.x, e.y - 50, 'KAPAN!', '#bfe9f7', 22); } }
    if (wet) { ring(t.x, t.y, 20, 0xbfe9f7); } sfx('claw'); return;
  }
  if (d.type === 'troo') { // gece avcısı: hızlı pençe; Pusu: her hayvana ilk vuruş 3 kat
    let m = 1; if (d.level >= 3 && !t.trooHit) { t.trooHit = 1; m = 3; popText(t.x, t.y - 50, 'PUSU!', '#c8c8ff', 22); }
    damage(t, st.dmg * m); fxSlash(t.x, t.y, 0xc8c8ff);
    if (sp === 'b') for (const o of G.dinos) if (o !== d && Math.hypot(o.x - d.x, o.y - d.y) < 110) o.glowT = Math.max(o.glowT || 0, 1);
    sfx('claw'); return;
  }
  if (d.type === 'allo') { // art arda ısırık + kanama
    const bd = sp === 'a' ? 20 : d.level >= 2 ? 12 : 6, list = [t];
    if (d.level >= 3 || sp === 'b') list.push(...G.enemies.filter((e) => e !== t && targetable(e) && canHit(d, e) && Math.hypot(e.x - t.x, e.y - t.y) < 50).slice(0, sp === 'b' ? 2 : 1));
    list.forEach((e, i) => { damage(e, st.dmg * (i ? 0.5 : 1) * (sp === 'a' && e.def.boss ? 1.6 : 1)); if (!e.gone) { e.bleed = 3; e.bleedDps = Math.max(e.bleedDps || 0, bd); } fxBite(e.x, e.y); });
    sfx('chomp'); return;
  }
  if (d.type === 'micro') { // 3 minik raptor ayrı hedeflere dalar
    const n = sp === 'b' ? 6 : d.level >= 3 ? 4 : 3, fm = sp === 'a' ? 4 : d.level >= 2 ? 3 : 2.5;
    const list = [t, ...pickTargets(d, n - 1, t)];
    for (const e of list) { damage(e, st.dmg * (e.def.fly ? fm : 1)); fxSlash(e.x, e.y, 0x7fd0f5); }
    sfx('screech'); return;
  }
  if (d.type === 'quetz') { // dev uçan: uçanlara katlı hasar; ara ara hayvanı kapıp yolun gerisine taşır
    const fly = !!t.def.fly; damage(t, st.dmg * (fly ? (sp === 'a' ? 4 : d.level >= 2 ? 2.5 : 2) : 1)); sfx('screech');
    d.grabCd = d.grabCd ?? 0;
    if (d.grabCd <= 0) { const pool = [t, ...inRange(d, st.range).filter((e) => e !== t)].filter((e) => !e.gone && !e.def.boss && !e.def.raft).slice(0, d.level >= 3 ? 2 : 1);
      if (pool.length) { d.grabCd = sp === 'b' ? 3 : 5; for (const e of pool) { e.s = back(e, sp === 'b' ? 220 : d.level >= 2 ? 150 : 110); e.stun = Math.max(e.stun, 0.6); e.hop = e.hopLen = 0.6; popText(e.x, e.y - 50, 'KAPTI!', '#8fd8f0', 24); } } }
    return;
  }
  if (d.type === 'ptera') {
    damage(t, st.dmg * (sp === 'a' ? 2 : 1)); sfx('screech'); if (sp === 'a') fxSlash(t.x, t.y, 0xff8a2a);
    if (d.level >= 2 && !t.gone && SMALL(t)) { t.s = back(t, 150); t.stun = 0.5; t.hop = t.hopLen = 0.5; popText(t.x, t.y - 50, 'KALDIR-AT!', '#ffd34a', 22); }
    if (d.level >= 3) { const o = pickTarget(d, inRange(d, st.range).filter((e) => e !== t)); if (o) { damage(o, st.dmg); star(o.x, o.y - 20); } }
    return;
  }
  if (d.type === 'mosa' && !mosaWet(d, t)) { // karadakilere su sıçratma: yarı hasar + yavaşlatma, küçük alan
    sfx('splash'); const r = d.level >= 2 ? 50 : 40;
    fxSplash(d.x, d.y - 10, t.x, t.y, r);
    for (const e of inRange(d, 9999).filter((e) => !e.def.fly && Math.hypot(e.x - t.x, e.y - t.y) < r)) { damage(e, st.dmg * 0.5); if (!e.gone) { e.slow = Math.max(e.slow, 2); e.slowF = Math.min(e.slowF || 1, d.level >= 3 ? 0.5 : 0.65); } }
    if (!G.seen.mosaSplash) { G.seen.mosaSplash = true; popText(t.x, t.y - 50, 'ŞLAP!', '#bfe9f7', 26); }
    return;
  }
  if (d.type === 'mosa') {
    sfx('splash'); ring(t.x, t.y, 24, 0xbfe9f7); burst(t.x, t.y, 0xbfe9f7, 6);
    if (inWater(t) && t.hp <= (sp === 'a' ? 150 : 60) && !t.def.boss) { damage(t, 9999); popText(t.x, t.y - 40, 'HAM!', '#bfe9f7', 28); }
    else { damage(t, st.dmg * (t.def.raft ? 1.7 : 1) * (sp === 'a' && t.def.boss ? 2 : 1)); sfx('chomp'); }
    if (d.level >= 3) { for (const e of inRange(d, st.range)) if (inWater(e)) { e.slow = 3; e.slowF = 0.4; } ring(d.x, d.y, st.range, 0x7fd0f5); popText(d.x, d.y - 60, 'GİRDAP!', '#bfe9f7', 22); }
  }
}
// ---- gelgit ve volkan
function doTide() {
  G.tideDone = true; banner('🌊 Gelgit! Kum yolu açıldı'); sfx('splash');
  scene.tweens.add({ targets: scene.tideImg, alpha: 1, duration: 2500 });
  for (const sl of G.slots) if (sl.tide) {
    sl.kind = 'land'; if (G.sel === sl) closeSheet();
    const d = sl.dino; if (!d) continue;
    const to = G.slots.find((q) => q.kind === 'water' && !q.dino);
    sl.dino = null;
    if (to) { // mosasaurus başka su yuvasına yüzer
      to.dino = d; d.slot = to; d.x = to.x; d.y = to.y; d.fy = to.y + 4; d.dive = null;
      scene.tweens.add({ targets: d.rig.container, x: to.x * U, y: d.fy * U, duration: 1200, ease: 'Sine.InOut' });
      toast('Mosasaurus başka bir su yuvasına yüzdü.');
    } else { G.amber += d.spent; G.dinos = G.dinos.filter((q) => q !== d); poof(d.x, d.y); killGear(d); d.rig.container.destroy(); toast(`Su çekildi: Mosasaurus için +${d.spent} 🟠 iade.`); }
  }
  drawSlots();
}
function erupt() {
  const V = LV.volcano; banner('🌋 VOLKAN PATLADI!'); sfx('lava'); scene.cameras.main.shake(700, 0.01);
  burst(V.x, V.y, 0xff6a2a, 14); burst(V.x, V.y - 10, 0x888888, 10);
  const live = G.enemies.filter((e) => targetable(e) && !inWater(e)).sort(() => Math.random() - 0.5);
  const land = ROUTES.W || Object.values(ROUTES)[0];
  for (let i = 0; i < V.n; i++) {
    let x, y; const e = live[i];
    if (e) { const p = posAt(e.route, e.s + e.speed * 2); x = p.x; y = p.y; }
    else { const p = posAt(land, land.waterS + Math.random() * (land.len - land.waterS - 40)); x = p.x; y = p.y; }
    G.bombs.push({ x, y, t: 2 + i * 0.25, T: 2 + i * 0.25, done: false });
  }
}
function explode(b) {
  b.done = true; sfx('boom'); scene.cameras.main.shake(250, 0.012);
  ring(b.x, b.y, 40, 0xff6a2a); ring(b.x, b.y, 26, 0xffd34a); burst(b.x, b.y, 0xff6a2a, 12);
  for (const e of [...G.enemies]) if (targetable(e) && Math.hypot(e.x - b.x, e.y - b.y) < 40) damage(e, 200);
  let hot = false; for (const sl of G.slots) if (!sl.dino && Math.hypot(sl.x - b.x, sl.y - b.y) < 45) { sl.hot = 5; hot = true; }
  if (hot) drawSlots();
}
function shoot(d, t, dmg) {
  const img = scene.add.image(d.x * U, (d.y - 22) * U, 'claw').setDepth(8000);
  G.shots.push({ x: d.x, y: d.y - 22, t, dmg, img, bleed: d.level >= 3, done: false });
}
function updateShot(s, dt) {
  if (!targetable(s.t)) { s.img.destroy(); s.done = true; return; }
  const tx = s.t.x, ty = s.t.y - (s.t.def.fly ? 30 : 14), dx = tx - s.x, dy = ty - s.y, L = Math.hypot(dx, dy), v = (s.kind === 'spit' ? 360 : 420) * dt;
  if (L <= v) {
    const e = s.t;
    if (s.kind === 'spit') { // zehir: hasar + zehir + bir an şaşırma; uçanlara 2,5 kat (uçaksavar)
      damage(e, s.dmg * (e.def.fly ? 2.5 : 1)); if (!e.gone) { e.poison = 3; e.pdps = Math.max(e.pdps || 0, s.pdps); if (s.shred) { e.shred = 3; e.shredAmt = 2; }
        if (!e.def.boss && !NOKB(e) && !e.def.fly) { e.s = back(e, 6); e.stun = Math.max(e.stun, 0.25); } } burst(tx, ty, 0x8ad04a, 5);
    } else if (s.kind === 'spike') { damage(e, s.dmg, { strip: true }); e.slow = Math.max(e.slow, 1.5); e.slowF = Math.min(e.slowF || 1, 0.7); fxSlash(e.x, e.y, 0xc8d2dc);
    } else if (s.t.type === 'antilop' && Math.random() < 0.3) popText(tx, ty - 20, 'ıska', '#fff', 20);
    else { const tt = s.t; damage(tt, s.dmg); if (s.bleed) tt.bleed = 3; if (Math.random() < 0.5) fxSlash(tt.x, tt.y, 0xfff3d0); }
    s.img.destroy(); s.done = true; return;
  }
  s.x += (dx / L) * v; s.y += (dy / L) * v;
  s.img.setPosition(s.x * U, s.y * U).setRotation(s.kind === 'spit' ? s.img.rotation + 0.3 : Math.atan2(dy, dx));
}

// ---- yetenekler ve çevre
function castMeteor(x, y) {
  stat('meteor');
  if (hrule().noMeteor) return;
  G.aiming = false; scene.aimG.clear(); G.meteorT = 35 - [0, 5, 8, 10][perkLv('meteor')]; updateUI();
  const r = scene.add.image((x - 80) * U, (y - 160) * U, 'rock').setDepth(9500).setScale(1.4);
  scene.tweens.add({ targets: r, x: x * U, y: y * U, duration: 550 / G.speed, ease: 'Quad.In', onComplete: () => r.destroy() });
  later(0.55, () => { // çarpma oyun zamanıyla (duraklatma/hız uyumlu)
    scene.cameras.main.shake(250, 0.012); sfx('boom'); ring(x, y, 45, 0xff8a3a); ring(x, y, 30, 0xffd34a); burst(x, y, 0xff8a3a, 12);
    for (const e of [...G.enemies]) if (targetable(e) && Math.hypot(e.x - x, e.y - y) < 45) damage(e, 150 * (1 + 0.3 * perkLv('meteor')));
  });
}
function roar() {
  if (G.roarT > 0 || !G.running || hrule().noRoar) return;
  G.roarT = 50 - [0, 10, 18, 25][perkLv('roar')]; stat('roar'); sfx('roar'); scene.cameras.main.shake(400, 0.008);
  ring(LV.nest.x, LV.nest.y, 160, 0xffd34a); banner('YUVA BEKÇİSİ KÜKREDİ!');
  for (const e of G.enemies) { e.stun = Math.max(e.stun, 2); if (!e.def.boss) e.s = back(e, 30); }
  updateUI();
}
const TK = { barrier: ['Köprü bariyeri', 4, 18, 'KÖPRÜ KAPALI!'], door: ['Saray kapısı', 4, 16, 'KAPI KAPANDI!'], painting: ['Tablo', 3, 20, 'HAYRAN KALDILAR!'], light: ['Trafik ışığı', 3, 15, 'DUR!'],
  whistle: ['Cankurtaran bayrağı', 3, 16, 'DÜDÜK!'], taxi: ['Taksi', 3, 15, 'KORNA!'], bridge: ['Asma köprü', 5, 20, 'KÖPRÜ KALKTI!'], avalanche: ['Çığ', 0, 24, 'ÇIĞ!'], catapult: ['Mancınık', 0, 16, 'ATEŞ!'], grav: ['Yerçekimi jeneratörü', 0, 18, 'YERÇEKİMİ!'],
  mushroom: ['Zıplatan mantar', 0, 14, 'BOİNG!'], crystal: ['Işık kristali', 0, 16, 'IŞIK!'], cart: ['Maden arabası', 0, 14, 'GÜMBÜR!'], torch: ['Meşale', 0, 14, 'ATEŞ!'], firefly: ['Ateş böcekleri', 0, 16, 'PARILTI!'], ribs: ['Dev kaburga', 0, 18, 'KÜT!'], bell: ['Çoban çanı', 0, 16, 'DAN DAN!'] };
const TSND = { taxi: 'light', door: 'thud', whistle: 'whistle', bridge: 'chain', light: 'light', barrier: 'light', painting: 'up' };
function avalanche(t) { // çığ: kar saçağı kopar, bölgedeki hayvanları ezer ve geri iter
  const [zx, zy, zr] = t.zone; sfx('avalanche'); scene.cameras.main.shake(700, 0.009); banner('🏔️ ÇIĞ DÜŞTÜ!');
  for (let i = 0; i < 18; i++) {
    const a = Math.random() * 6.28, r = Math.random() * zr, c = scene.add.circle(t.ix * U, t.iy * U, 10 + Math.random() * 12, 0xfbfdff).setStrokeStyle(4, 0x2a1a12).setDepth(8650);
    scene.tweens.add({ targets: c, x: (zx + Math.cos(a) * r) * U, y: (zy + Math.sin(a) * r * 0.6) * U, delay: i * 25, duration: 520, ease: 'Quad.In', onComplete: () => scene.tweens.add({ targets: c, alpha: 0, scale: 1.6, duration: 500, onComplete: () => c.destroy() }) });
  }
  later(0.56, () => {
    if (!G.running) return; ring(zx, zy, zr, 0xfbfdff);
    for (const e of [...G.enemies]) if (targetable(e) && !inWater(e) && Math.hypot(e.x - zx, e.y - zy) < zr) { damage(e, 70); if (e.gone) continue; if (!NOKB(e)) e.s = back(e, 50); e.stun = Math.max(e.stun, e.def.boss ? 0.6 : 1.5); burst(e.x, e.y, 0xfbfdff, 4); }
  });
}
function catapultFire(t) { // mancınık: menzildeki en kalabalık sürüye kaya
  const live = G.enemies.filter((e) => targetable(e) && Math.hypot(e.x - t.x, e.y - t.y) <= (t.range || 300));
  if (!live.length) { t.cd = 0; return toast('Mancınığın menzilinde hayvan yok'); }
  const score = (e) => live.filter((o) => Math.hypot(o.x - e.x, o.y - e.y) < 42).length * 1000 + e.s;
  const tgt = live.reduce((p, q) => (score(q) > score(p) ? q : p)), aim = posAt(tgt.route, tgt.s + tgt.speed * 0.7);
  sfx('thud'); const r = scene.add.image(t.x * U, (t.y - 20) * U, 'rock').setDepth(9500).setScale(1.2), x0 = t.x, y0 = t.y - 20;
  scene.tweens.addCounter({ from: 0, to: 1, duration: 700, onUpdate: (tw) => { const k = tw.getValue(); r.setPosition((x0 + (aim.x - x0) * k) * U, (y0 + (aim.y - y0) * k - Math.sin(k * Math.PI) * 110) * U).setAngle(k * 400); },
    onComplete: () => { r.destroy(); if (!G.running) return; sfx('boom'); scene.cameras.main.shake(250, 0.01); ring(aim.x, aim.y, 42, 0xd9c9a3); burst(aim.x, aim.y, 0xa89a80, 10);
      for (const e of [...G.enemies]) if (targetable(e) && Math.hypot(e.x - aim.x, e.y - aim.y) < 42) damage(e, 130); } });
}
function gravPulse(t) { // yerçekimi jeneratörü: çevresindekileri havaya kaldırıp geri savurur
  sfx('warp'); ring(t.x, t.y, t.r, 0xb07aff); ring(t.x, t.y, t.r * 0.6, 0x5fd0ff);
  for (const e of [...G.enemies]) if (targetable(e) && Math.hypot(e.x - t.x, e.y - t.y) < t.r) { damage(e, 25); if (e.gone) continue; if (!NOKB(e)) e.s = back(e, 40); e.stun = Math.max(e.stun, e.def.boss ? 0.6 : 1.5); e.hop = e.hopLen = 0.9; }
}
function mushroomBounce(t) { // zıplatan mantar: üstündekileri geri fırlatır
  sfx('thud'); ring(t.x, t.y, t.r, 0xb07aff);
  for (const e of G.enemies) if (targetable(e) && !e.def.fly && Math.hypot(e.x - t.x, e.y - t.y) < t.r) { if (e.def.boss) e.stun = Math.max(e.stun, 0.6); else { e.s = back(e, 70); e.hop = e.hopLen = 0.7; e.stun = Math.max(e.stun, 0.5); } }
}
function crystalFlash(t) { // ışık kristali: yakındaki dinoların menzili 8 sn %30 artar
  sfx('up'); ring(t.x, t.y, t.r, 0xfff6a8); ring(t.x, t.y, t.r * 0.5, 0xffffff);
  let n = 0; for (const d of G.dinos) if (Math.hypot(d.x - t.x, d.y - t.y) < t.r) { d.glowT = 8; n++; ring(d.x, d.y, 26, 0xfff6a8); }
  if (!n) toast('Kristalin yakınında dino yoktu!');
}
function cartRun(t) { // maden arabası: raydaki hayvanları ezer ve geri iter
  sfx('thud'); scene.cameras.main.shake(250, 0.006); fxDust(t.x, t.y, 8);
  const c = scene.add.text((t.x - t.r) * U, t.y * U, '🛒', { fontSize: '50px' }).setOrigin(0.5).setDepth(8650);
  scene.tweens.add({ targets: c, x: (t.x + t.r) * U, duration: 500, ease: 'Quad.In', onComplete: () => c.destroy() });
  for (const e of [...G.enemies]) if (targetable(e) && !e.def.fly && Math.hypot(e.x - t.x, e.y - t.y) < t.r) { damage(e, 120); if (e.gone) continue; if (!NOKB(e)) e.s = back(e, 40); e.stun = Math.max(e.stun, e.def.boss ? 0.4 : 0.8); }
}
function torchFire(t) { // meşale: yakındakiler yavaşlar, kurtlar korkup geri kaçar
  sfx('whoosh'); ring(t.x, t.y, t.r, 0xffb040); burst(t.x, t.y - 20, 0xff8a2a, 10);
  for (const e of G.enemies) if (targetable(e) && !e.def.fly && Math.hypot(e.x - t.x, e.y - t.y) < t.r) { e.torchT = 5; if (e.def.pack && !e.def.boss) { e.s = back(e, 50); e.stun = Math.max(e.stun, 0.8); } }
}
function ribsFall(t) { // dev kaburga devrilir: yoldaki hayvanları ezer ve kısa süre tutar
  sfx('thud'); sfx('boom', 0.3); scene.cameras.main.shake(350, 0.009); fxDust(t.x, t.y, 12); ring(t.x, t.y, t.r, 0xf2e6c8);
  const b = scene.add.text(t.ix * U, (t.iy - 40) * U, '🦴', { fontSize: '64px' }).setOrigin(0.5).setDepth(8650).setAngle(-60);
  scene.tweens.add({ targets: b, angle: 20, y: t.y * U, duration: 380, ease: 'Quad.In', onComplete: () => scene.tweens.add({ targets: b, alpha: 0, delay: 1500, duration: 400, onComplete: () => b.destroy() }) });
  for (const e of [...G.enemies]) if (targetable(e) && !e.def.fly && Math.hypot(e.x - t.x, e.y - t.y) < t.r) { damage(e, 80); if (e.gone) continue; e.stun = Math.max(e.stun, e.def.boss ? 0.8 : 2.5); }
}
function bellRing(t) { // çoban çanı: sürü dağılır, hayvanlar geri kaçar ve sersemler
  sfx('up'); ring(t.x, t.y, t.r, 0xf2c040); ring(t.x, t.y, t.r * 0.6, 0xffe08a);
  for (const e of G.enemies) if (targetable(e) && !e.def.fly && Math.hypot(e.x - t.x, e.y - t.y) < t.r) { if (!e.def.boss) e.s = back(e, 45); e.stun = Math.max(e.stun, e.def.boss ? 0.5 : 1.2); }
}
const TFX = { avalanche, catapult: catapultFire, grav: gravPulse, mushroom: mushroomBounce, crystal: crystalFlash, cart: cartRun, torch: torchFire, bell: bellRing, firefly: crystalFlash, ribs: ribsFall };
function surf() { // büyük dalga: kumsaldaki hayvanları geri iter
  banner('🌊 Büyük dalga!'); sfx('splash'); sfx('avalanche', 0.5);
  const w = scene.add.graphics().setDepth(8790).setPosition(0, 360 * U);
  w.fillStyle(0x7fd3ec, 0.45).fillRect(-MARG * U, 0, WMAX, 130 * U).fillStyle(0xffffff, 0.85);
  for (let x = -MARG * U; x < WMAX; x += 36) w.fillCircle(x, 2, 14 + (x / 36 % 2) * 5);
  scene.tweens.add({ targets: w, y: (LV.surf.y - 6) * U, duration: 650, ease: 'Sine.Out', yoyo: true, hold: 150, onComplete: () => w.destroy() });
  later(0.6, () => { if (!G.running) return;
    for (const e of G.enemies) if (targetable(e) && !inWater(e) && !e.def.boss && e.y > LV.surf.y) { e.s = back(e, 30); e.stun = Math.max(e.stun, 1); burst(e.x, e.y, 0xbfe9f7, 4); } });
}
function trafficTap(t) {
  const [nm, red, cd, txt] = TK[t.kind || 'light'];
  if (t.cd > 0) return toast(`${nm} ${Math.ceil(t.cd)} sn sonra hazır`);
  t.cd = cd;
  propFx(t);
  if (TFX[t.kind]) { popText(t.ix, t.iy - 30, txt, '#ffd34a', 28); return TFX[t.kind](t); }
  t.red = red; sfx(TSND[t.kind || 'light'] || 'light'); popText(t.x, t.y - 30, txt, '#ff6a4a', 28); ring(t.x, t.y, t.r || 32, 0xff4a3a);
}
function stableTap() { // Has Ahır: atlar bahçe yollarında dörtnala koşar, hayvanları geri püskürtür
  const S = LV.stable;
  if (G.stableCd > 0) return toast(`Atlar ${Math.ceil(G.stableCd)} sn sonra hazır`);
  G.stableCd = S.cd; sfx('thud'); scene.cameras.main.shake(300, 0.006); banner('🐎 Has Ahır\'ın atları salındı!');
  let n = 0;
  for (const e of G.enemies) if (targetable(e) && !inWater(e) && e.y < S.yMax) { n++; e.stun = Math.max(e.stun, e.def.boss ? 0.6 : 1.4); if (!NOKB(e)) e.s = back(e, 50); damage(e, 20); burst(e.x, e.y, 0xd9c9a3, 4); }
  for (const [k, [tx, ty]] of S.run.entries()) { // koşan atlar
    const h = scene.add.text(S.x * U, S.y * U, '🐎', { fontSize: '54px' }).setOrigin(0.5).setDepth(8650).setScale(-1, 1);
    scene.tweens.add({ targets: h, x: tx * U, y: ty * U, delay: k * 120, duration: 900, ease: 'Quad.Out', onComplete: () => scene.tweens.add({ targets: h, alpha: 0, duration: 300, onComplete: () => h.destroy() }) });
  }
  if (!n) toast('Bahçede hayvan yoktu… atlar boşuna koştu!');
}

