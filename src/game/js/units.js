// js/units.js: Yolu kesen birimler: Kompsognatus sürüsü ve kahraman Yuva Bekçisi.
// ===================================================================== Kompsognatus sürüsü: yolu kesen birim
const COMPY = { hp: [70, 105, 120], dmg: [7, 10.5, 12], n: [3, 3, 4, 4], resp: [8, 8, 5, 5], rate: 0.8 };
const POSTS = [[-9, -4], [9, -4], [0, 8], [0, -14]];
function landPts() { // kara yolu noktaları (deniz kısmı ve giriş uzantısı hariç)
  const out = [];
  for (const r of Object.values(ROUTES)) for (let i = 0; i < r.pts.length; i += 2) { const s = r.cum[i]; if (s >= r.lead && s >= (r.waterS || 0)) out.push(r.pts[i]); }
  return out;
}
function rallyNear(d, x, y) {
  const R = dstats(d).range; let best = null, bd = 1e9;
  for (const p of landPts()) { if (Math.hypot(p.x - d.x, p.y - d.y) > R) continue; const k = Math.hypot(p.x - x, p.y - y); if (k < bd) { bd = k; best = p; } }
  return best;
}
function compySpawn(d, u) {
  u.hurt = (amt) => hurtUnit(d, u, amt);
  if (!u.rig) { u.rig = new DinoRig.PhaserRig(scene, d.x * U, d.y * U, RIGDATA.dino_compy, tex('dino_compy'), ATL.dino_compy, 0.2).play('idle'); u.rig.rig.time = Math.random();
    u.rig.on('complete', (n) => { if (n === 'attack') u.rig.play(u.moving ? 'walk' : 'idle', true); }); }
  u.x = d.x; u.y = d.y + 4; u.hp = u.max = compyHp(d.level, d.spec); u.dead = false; u.target = null; u.cd = 0.3; u.face = 1; u.moving = false;
  u.rig.container.setVisible(true).setAlpha(0); scene.tweens.add({ targets: u.rig.container, alpha: 1, duration: 250 });
}
function initCompy(d) {
  d.rally = rallyNear(d, d.x, d.y) || { x: d.x, y: d.y + 30 }; d.units = []; d.hpG = scene.add.graphics().setDepth(9050);
  for (let i = 0; i < COMPY.n[0]; i++) { const u = { i }; d.units.push(u); compySpawn(d, u); }
}
function compyLevel(d) {
  for (const u of d.units) if (!u.dead) { u.max = compyHp(d.level, d.spec); u.hp = u.max; }
  while (d.units.length < COMPY.n[d.level - 1]) { const u = { i: d.units.length }; d.units.push(u); compySpawn(d, u); }
}
const blockable = (e) => targetable(e) && !e.def.fly && !inWater(e) && !e.def.raft && !e.def.boat && !(e.hop > 0) && e.tunnel <= 0;
function freeUnit(u) { if (u.target && u.target.blockBy === u) u.target.blockBy = null; u.target = null; }
function updateCompy(d, dt) {
  const sc = 0.2 * (1 + 0.08 * (d.level - 1)), g = d.hpG; g.clear();
  for (const u of d.units) {
    if (u.dead) { u.t -= dt; if (u.t <= 0) compySpawn(d, u); continue; }
    if (u.target && (!blockable(u.target) || Math.hypot(u.target.x - d.rally.x, u.target.y - d.rally.y) > 60)) freeUnit(u);
    if (!u.target) { // toplanma noktasına yakın, henüz kimsenin durdurmadığı hayvanı seç (yoksa başkasına yardım et)
      let best = null, bd = 1e9;
      for (const e of G.enemies) { if (!blockable(e)) continue; const k = Math.hypot(e.x - d.rally.x, e.y - d.rally.y); if (k > 40) continue; const w = k + (e.blockBy && e.blockBy !== u ? 40 : 0); if (w < bd) { bd = w; best = e; } }
      if (best) { u.target = best; if (!best.blockBy || best.blockBy.dead) best.blockBy = u; }
    }
    const [ox, oy] = POSTS[u.i % 4], e = u.target;
    const tx = e ? e.x + (u.i % 2 ? 9 : -9) * (e.face || 1) * -1 : d.rally.x + ox, ty = e ? e.y + (u.i % 2 ? -3 : 3) : d.rally.y + oy;
    const dx = tx - u.x, dy = ty - u.y, dist = Math.hypot(dx, dy), step = 90 * dt;
    const moving = dist > 2;
    if (moving) { const k = Math.min(1, step / dist); u.x += dx * k; u.y += dy * k; if (Math.abs(dx) > 0.5) u.face = dx > 0 ? 1 : -1; }
    if (moving !== u.moving && u.rig.rig.anim && u.rig.rig.anim.name !== 'attack') u.rig.play(moving ? 'walk' : 'idle', true);
    u.moving = moving;
    if (e && Math.hypot(e.x - u.x, e.y - u.y) < 16) {
      u.face = e.x > u.x ? 1 : -1; u.cd -= dt;
      if (u.cd <= 0) { u.cd = COMPY.rate; damage(e, compyDmg(d.level)); if (d.level >= 4 && d.spec === 'b' && !e.gone) { e.bleed = 3; e.slow = Math.max(e.slow, 1); e.slowF = 0.8; } u.rig.play('attack', false); if (Math.random() < 0.4) fxSlash(e.x, e.y); if (Math.random() < 0.35) sfx('claw'); }
    }
    const c = u.rig.container; u.rig.update(dt); c.setPosition(u.x * U, u.y * U).setDepth(u.y * U); c.scaleX = sc * u.face; c.scaleY = sc;
    if (u.hp < u.max) { const w = 26; g.fillStyle(0x2a1a12, 1).fillRect(u.x * U - w / 2 - 2, (u.y - 30) * U - 2, w + 4, 9).fillStyle(0x7cd04a, 1).fillRect(u.x * U - w / 2, (u.y - 30) * U, w * u.hp / u.max, 5); }
  }
}
function hurtUnit(d, u, amt) {
  u.hp -= amt * (d.level >= 4 && d.spec === 'a' ? 0.7 : 1); if (u.hp > 0) return;
  freeUnit(u); u.dead = true; u.t = d.level >= 4 && d.spec === 'b' ? 4 : COMPY.resp[d.level - 1]; poof(u.x, u.y); u.rig.container.setVisible(false);
}
const unitOwner = (u) => G.dinos.find((d) => d.units && d.units.includes(u));
function enemyBlocked(e, dt) { // updateEnemy içinden: durdurulan hayvan kompiyle dövüşür
  const u = e.blockBy;
  if (!u || u.dead || u.target !== e || !blockable(e)) { e.blockBy = null; return false; }
  if (Math.hypot(u.x - e.x, u.y - e.y) > 18) return true; // kompi koşarak geliyor: hayvan durur, bekler
  e.atkCd = (e.atkCd || 0) - dt;
  if (e.atkCd <= 0) { e.atkCd = 1; u.hurt(3 + e.max / 30); }
  return true;
}
function killUnits(d) { if (!d.units) return; for (const u of d.units) { freeUnit(u); u.rig && u.rig.container.destroy(); } d.units = []; d.hpG && d.hpG.destroy(); }
// ===================================================================== kahraman: Yuva Bekçisi (Maiasaura)
// kahraman eklendi: bölüm başına hayvan canı çarpanı (otomatik oyuncuyla eski zorluğa ayarlandı)
const HADJ = { 1: 1, 2: 1.15, 3: 1.08, 4: 1.15, 5: 1.08, 6: 1.1, 7: 1.2, 8: 1.22, 9: 1.14, 10: 1.28 };
const HERO_SC = 0.56; // Yuva Bekçisi diğer dinolardan belirgin biçimde büyük
const HERO = { hp: [200, 260, 340], dmg: [11, 14, 18], rate: 1.0, speed: 62, resp: 15, xp: [0, 260, 760] };
function heroHome() {
  const n = LV.nest; let best = null, bd = 1e9;
  for (const p of landPts()) { const k = Math.hypot(p.x - n.x, p.y - n.y); if (k < 34) continue; if (k < bd) { bd = k; best = p; } }
  return best ? { x: best.x, y: best.y } : { x: n.x - 34, y: n.y + 6 };
}
function initHero() {
  const home = heroHome();
  const h = G.hero = { home, x: home.x, y: home.y, post: { ...home }, lv: 1, xp: 0, hp: HERO.hp[0] * (1 + 0.25 * perkLv('hero')), max: HERO.hp[0] * (1 + 0.25 * perkLv('hero')), dead: false, t: 0, target: null, cd: 0.4, face: -1, moving: false, dest: null, idleT: 0, roar: 12, sel: false, hero: true };
  h.rig = new DinoRig.PhaserRig(scene, h.x * U, h.y * U, RIGDATA.dino_maia, skinTex('dino_maia', 'maia'), ATL.dino_maia, HERO_SC).play('idle'); h.type = 'maia';
  h.rig.on('complete', (n) => { if (HMOVES.includes(n)) h.rig.play(h.moving ? 'walk' : 'idle', true); });
  dressDino(h, mHatOn(), mFaceOn());
  h.aura = scene.add.graphics().setDepth(5); h.g = scene.add.graphics().setDepth(9060); h.at = 0;
  h.hurt = (amt) => { if (h.dead) return; h.hp -= amt; h.idleT = 0; if (h.hp <= 0) heroDown(); };
  const n = +store.get('dd-hero-tip') || 0; store.set('dd-hero-tip', n + 1);
  if (n < 3) setTimeout(() => G && G.hero === h && toast('🦕 Kahramanın Yuva Bekçisi! Ona (ya da sol alttaki düğmesine) dokun, sonra gideceği yere dokun.', 5000, ASSETS.thumbs.dino_maia), 5200);
}
// Yuva Bekçisi'nin saldırıları: sırayla değişir (ısırık, pençe, kuyruk, yere vurma, kafa atma)
const HMOVES = ['attack', 'claw', 'tail', 'stomp', 'butt'];
function heroMove(h, e, base) {
  const near = G.enemies.filter((q) => q !== e && targetable(q) && !q.def.fly && Math.hypot(q.x - h.x, q.y - h.y) < 55);
  let pool = HMOVES.filter((m) => m !== h.lastMove && (m !== 'stomp' || near.length >= 2));
  const m = pool[Math.floor(Math.random() * pool.length)]; h.lastMove = m; h.rig.play(m, false);
  let dm = 0;
  if (m === 'attack') { dm = damage(e, base); fxBite(e.x, e.y); sfx('chomp'); }
  else if (m === 'claw') { dm = damage(e, base * 0.6); fxSlash(e.x, e.y, 0xffd0a0); sfx('claw'); later(0.15, () => { if (!e.gone) { damage(e, base * 0.5); fxSlash(e.x + 4, e.y - 4, 0xffd0a0); } }); dm += base * 0.5; }
  else if (m === 'tail') { dm = damage(e, base * 0.8); for (const q of near.slice(0, 3)) { damage(q, base * 0.6); if (!q.gone && !NOKB(q)) q.s = back(q, 22); } if (!e.gone && !NOKB(e)) e.s = back(e, 22);
    ring(h.x - h.face * 14, h.y, 40, 0xf2846a); popText(h.x, h.y - 70, 'KUYRUK!', '#ffb08a', 22); sfx('whoosh'); }
  else if (m === 'stomp') { for (const q of [e, ...near]) { dm += damage(q, base * 0.7); if (!q.gone) q.stun = Math.max(q.stun, q.def.boss ? 0.2 : 0.7); }
    later(0.3, () => { fxDust(h.x, h.y + 4, 10); ring(h.x, h.y, 55, 0xffd34a); scene.cameras.main.shake(140, 0.005); sfx('thud'); }); popText(h.x, h.y - 70, 'GÜM!', '#ffd34a', 24); }
  else { dm = damage(e, base * 1.2); if (!e.gone && !NOKB(e)) { e.s = back(e, 32); e.stun = Math.max(e.stun, 0.4); } star(e.x, e.y - 20); sfx('thud'); }
  return dm;
}
function heroDown() {
  const h = G.hero; freeUnit(h); h.dead = true; h.t = HERO.resp; h.sel = false; poof(h.x, h.y); burst(h.x, h.y - 20, 0x4fa38a, 10);
  h.rig.container.setVisible(false); h.aura.clear(); toast('Yuva Bekçisi yaralandı! 15 sn sonra yuvada iyileşip döner.', 2600); updateHeroBtn();
}
function heroLevel() {
  const h = G.hero; h.lv++; if (h.lv >= 3) STATS.mother = 1; const k = h.hp / h.max; h.max = HERO.hp[h.lv - 1] * (1 + 0.25 * perkLv('hero')); h.hp = Math.max(h.hp, h.max * k);
  sfx('up'); setTimeout(() => sfx('roar', 0.5), 150); ring(h.x, h.y, 50, 0xffd34a);
  popText(h.x, h.y - 80, 'YUVA BEKÇİSİ SV ' + h.lv + '!', '#ffd34a', 28);
}
function updateHero(dt) {
  if (hrule().noHero) return;
  if (G.hero === undefined) initHero();
  const h = G.hero, c = h.rig.container;
  if (h.dead) { h.t -= dt; if (h.t <= 0) { h.dead = false; h.hp = h.max; h.x = h.home.x; h.y = h.home.y; h.post = { ...h.home }; h.dest = null; c.setVisible(true).setAlpha(0); scene.tweens.add({ targets: c, alpha: 1, duration: 300 }); ring(h.x, h.y, 30, 0x7cd04a); } updateHeroBtn(); h.g.clear(); return; }
  if (h.target && (h.dest || !blockable(h.target) || Math.hypot(h.target.x - h.post.x, h.target.y - h.post.y) > 60)) freeUnit(h);
  if (!h.target && !h.dest) {
    let best = null, bd = 1e9;
    for (const e of G.enemies) { if (!blockable(e)) continue; const k = Math.hypot(e.x - h.post.x, e.y - h.post.y); if (k > 40) continue; const w = k + (e.blockBy && e.blockBy !== h ? 30 : 0); if (w < bd) { bd = w; best = e; } }
    if (best) { h.target = best; if (!best.blockBy || best.blockBy.dead) best.blockBy = h; }
  }
  const e = h.target, goal = h.dest || (e ? { x: e.x + (e.x > h.x ? -12 : 12), y: e.y } : h.post);
  const dx = goal.x - h.x, dy = goal.y - h.y, dist = Math.hypot(dx, dy), moving = dist > 2;
  if (moving) { const k = Math.min(1, HERO.speed * (h.dest ? 1.3 : 1) * dt / dist); h.x += dx * k; h.y += dy * k; if (Math.abs(dx) > 0.5) h.face = dx > 0 ? 1 : -1; }
  else if (h.dest) { h.post = { ...h.dest }; h.dest = null; }
  if (moving !== h.moving && h.rig.rig.anim && h.rig.rig.anim.name !== 'attack') h.rig.play(moving ? 'walk' : 'idle', true);
  h.moving = moving;
  if (e && Math.hypot(e.x - h.x, e.y - h.y) < 22) {
    h.face = e.x > h.x ? 1 : -1; h.cd -= dt; h.idleT = 0;
    if (h.cd <= 0) { h.cd = HERO.rate; const dm = heroMove(h, e, HERO.dmg[h.lv - 1] * (1 + 0.25 * perkLv('hero')));
      h.xp += dm; if (h.lv < 3 && h.xp >= HERO.xp[h.lv]) heroLevel(); }
  } else { h.idleT += dt; if (h.idleT > 2 && h.hp < h.max) h.hp = Math.min(h.max, h.hp + 12 * dt); }
  if (h.lv >= 3) { h.roar -= dt; if (h.roar <= 0) { const near = G.enemies.filter((q) => targetable(q) && Math.hypot(q.x - h.x, q.y - h.y) < 70); if (near.length) { h.roar = 12; near.forEach((q) => { q.stun = Math.max(q.stun, 1); }); ring(h.x, h.y, 70, 0x7cd04a); popText(h.x, h.y - 70, 'YUVAYA DOKUNMA!', '#ffd34a', 22); sfx('roar', 0.6); } } }
  h.rig.update(dt); hatFollow(h); const sc = HERO_SC * (1 + 0.07 * (h.lv - 1));
  c.setPosition(h.x * U, h.y * U).setDepth(h.y * U + 1); c.scaleX = sc * h.face; c.scaleY = sc;
  h.at += dt; const pu = 0.5 + 0.5 * Math.sin(h.at * 3), ax = h.x * U, ay = (h.y + 3) * U;
  const A = h.aura; A.clear(); A.fillStyle(0xffd34a, h.sel ? 0.36 : 0.22 + 0.1 * pu).fillEllipse(ax, ay, 96 + 8 * pu, 34 + 3 * pu); // altın hale: her zaman nerede olduğu belli
  A.lineStyle(h.sel ? 5 : 3, 0xffd34a, h.sel ? 0.95 : 0.7).strokeEllipse(ax, ay, 96 + 8 * pu, 34 + 3 * pu);
  const g = h.g; g.clear(); const w = 54, bx = h.x * U - w / 2, by = (h.y - 62) * U;
  if (h.dest) { // gideceği yer: kesik çizgi ve bayrak
    const tx = h.dest.x * U, ty = h.dest.y * U, L = Math.hypot(tx - ax, ty - ay), n = Math.floor(L / 16);
    g.lineStyle(4, 0xffd34a, 0.8); for (let i = 0; i < n; i += 2) { const a1 = i / n, a2 = Math.min(1, (i + 1) / n); g.beginPath().moveTo(ax + (tx - ax) * a1, ay + (ty - ay) * a1).lineTo(ax + (tx - ax) * a2, ay + (ty - ay) * a2).strokePath(); }
    g.lineStyle(4, 0xffd34a, 0.9).strokeEllipse(tx, ty, 40 + 10 * pu, 16 + 4 * pu);
    g.fillStyle(0x6b4a2a, 1).fillRect(tx - 2, ty - 34, 4, 34).fillStyle(0xffd34a, 1).fillTriangle(tx + 2, ty - 34, tx + 22, ty - 27, tx + 2, ty - 20);
  }
  g.fillStyle(0x2a1a12, 1).fillRoundedRect(bx - 3, by - 3, w + 6, 12, 5).fillStyle(0x7cd04a, 1).fillRoundedRect(bx, by, Math.max(1, w * h.hp / h.max), 6, 3);
  for (let i = 0; i < h.lv; i++) g.fillStyle(0xffd34a, 1).fillCircle(bx + w + 11 + i * 10, by + 3, 4);
  updateHeroBtn();
}
let heroBtnSig = '';
function updateHeroBtn() {
  const h = G.hero, b = $('b-hero'); if (!h || !b) return;
  const sig = h.dead ? 'd' + Math.ceil(h.t) : 'a' + Math.round(h.hp / h.max * 10) + h.sel + h.lv; if (sig === heroBtnSig) return; heroBtnSig = sig;
  if (!b.querySelector('.hb')) b.innerHTML = `<img alt="" src="${ASSETS.thumbs.dino_maia}"><span class="hb"><span></span></span>`; // bir kez kurulur
  b.querySelector('.hb > span').style.width = (h.dead ? 0 : Math.round(h.hp / h.max * 100)) + '%'; setCd(b, h.dead ? Math.ceil(h.t) : '');
  b.classList.toggle('hot', !!h.sel);
}
function heroTap(x, y) { // true: dokunuş kahramanla ilgiliydi
  const h = G.hero; if (!h || h.dead) return false;
  const hd = Math.hypot((x - h.x) * 0.8, y - (h.y - 16)), sd = Math.min(...G.slots.map((s) => Math.hypot(x - s.x, y - s.y)));
  if (!h.sel && hd < 28 && !(sd < 22 && sd < hd)) { h.sel = true; if (h.sel) { sfx('maia'); toast('Yuva Bekçisi: haritada gideceği yere dokun', 2000); closeSheet(); say(h.x, h.y, LINES.hero, { h: 66, gap: 6 }); } updateHeroBtn(); return true; }
  if (h.sel) {
    if (hd < 28) { h.sel = false; updateHeroBtn(); return true; } // kendine yeniden dokun: vazgeç
    let p = null, bd = 1e9; for (const q of landPts()) { const k = Math.hypot(q.x - x, q.y - y); if (k < bd) { bd = k; p = q; } }
    if (!p || bd > 70) { toast(LANG === 'en' ? 'Tap near a road' : 'Yola yakın bir yere dokun', 1600); return true; } // yoldan çok uzak: seçili kalır
    h.sel = false; h.dest = { x: p.x, y: p.y }; freeUnit(h); sfx('maia'); ring(p.x, p.y, 16, 0xffd34a); updateHeroBtn(); return true; }
  return false;
}
