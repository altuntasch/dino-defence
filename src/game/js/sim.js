// js/sim.js: Simülasyon: zaman adımı, dalgalar, hayvan hareketi ve davranışları, hasar, dino yerleştirme.
// ===================================================================== simülasyon
function later(sec, fn) { (G.later || (G.later = [])).push({ t: G.time + sec, fn }); } // oyun zamanıyla gecikme (duraklatma ve hızla uyumlu)
function step(dt) {
  if (G.hold) return; // öğretici: ilk dino konana kadar zaman durur
  G.time += dt;
  if (G.later && G.later.length) { const due = G.later.filter((q) => q.t <= G.time); if (due.length) { G.later = G.later.filter((q) => q.t > G.time); due.forEach((q) => q.fn()); } }
  G.meteorT = Math.max(0, G.meteorT - dt); G.roarT = Math.max(0, G.roarT - dt);
  G.fruits.forEach((f) => { if (f.t > 0) { f.t -= dt; if (f.t <= 0) drawFruits(); } });
  G.traffic.forEach((t) => { t.red = Math.max(0, t.red - dt); t.cd = Math.max(0, t.cd - dt); });
  G.stableCd = Math.max(0, G.stableCd - dt);
  if (LV.night && !G.night && G.time >= LV.night) startNight();
  if (LV.storm) { G.stormT = Math.max(0, (G.stormT || 0) - dt); for (const t0 of LV.storm.t) if (!G.seen['storm' + t0] && G.time >= t0) { G.seen['storm' + t0] = true; G.stormT = LV.storm.dur;
    if (LV.storm.kind === 'fog') { banner('🌫️ Sis çöktü!'); toast('Sis: dinoların menzili kısa süre %25 düşük.', 3000); } else if (LV.storm.kind === 'rain') { banner('🌧️ Sağanak!'); toast('Sağanak: dinoların menzili kısa süre %20 düşük.', 3000); sfx('splash'); } else { banner('🌪️ Kum fırtınası!'); toast('Kum fırtınası: dinoların menzili kısa süre %25 düşük.', 3000); sfx('avalanche', 0.4); } } }
  if (LV.spores) for (const [i, sp] of LV.spores.entries()) { const k = 'sp' + i; G[k] = (G[k] ?? sp.first) - dt; if (G[k] <= 0) { G[k] = sp.every; spores(sp); } }
  if (LV.wind) { G.windT = (G.windT ?? LV.wind.first) - dt; if (G.windT <= 0) { G.windT = LV.wind.every; gust(); } }
  if (LV.geysers) for (const [i, gz] of LV.geysers.entries()) { const k = 'gz' + i; G[k] = (G[k] ?? gz.first) - dt; if (G[k] <= 0) { G[k] = gz.every; geyser(gz); } }
  if (LV.flood && !G.flood && G.time >= LV.flood.t) { G.flood = true; banner('🌊 Sular yükseldi!'); toast('Sular yükseldi: karadaki hayvanlar %15 yavaş, gondollar hızlı geliyor!', 3500); sfx('splash'); if (scene.floodR) scene.tweens.add({ targets: scene.floodR, fillAlpha: 0.14, duration: 2000 }); }
  if (LV.snow && !G.snow && G.time >= LV.snow) startSnow();
  if (LV.tips) for (const tp of LV.tips) if (!G.seen['tip' + tp.t] && G.time >= tp.t) { G.seen['tip' + tp.t] = true; toast(tp.msg, 4200); }
  if (LV.tide) {
    if (!G.tideWarn && G.time >= LV.tide.t - 5) { G.tideWarn = true; toast('🌊 Gelgit geliyor! Batıda kum yolu açılacak.', 3500); }
    if (!G.tideDone && G.time >= LV.tide.t) doTide();
  }
  if (LV.surf && G.time >= G.surfT) { G.surfT += LV.surf.every; surf(); }
  if (G.eruptions.length && G.time >= G.eruptions[0]) { G.eruptions.shift(); erupt(); }
  for (const b of G.bombs) { b.t -= dt; if (b.t <= 0 && !b.done) explode(b); }
  G.bombs = G.bombs.filter((b) => !b.done);
  for (const sl of G.slots) if (sl.hot > 0) { sl.hot -= dt; if (sl.hot <= 0) drawSlots(); }
  for (const [i, w] of G.waves.entries()) if (!w.started && G.time >= w.start) startWave(i);
  while (G.queue.length && G.queue[0].t <= G.time) { const q = G.queue.shift(); const e = spawn(q.type, q.route, q.wave, 0); if (q.metro) e.metro = true; }
  for (const e of G.enemies) updateEnemy(e, dt);
  G.leaders = G.dinos.filter((d) => d.type === 'trex' && d.level >= 4 && d.spec === 'b'); // Sürü Lideri
  G.paras = G.dinos.filter((d) => d.type === 'para'); // Parasaurolophus boru sesi
  for (const d of G.dinos) updateDino(d, dt);
  updateHero(dt);
  for (const s of G.shots) updateShot(s, dt);
  G.shots = G.shots.filter((s) => !s.done);
  G.enemies = G.enemies.filter((e) => !e.gone);
  for (const w of G.waves) if (w.started && !w.cleared && w.spawned >= w.total && w.alive <= 0) { w.cleared = true; const wb = hasPerk('wave') ? 60 : 40; G.amber += wb; toast(`Dalga temizlendi! +${wb} 🟠`); sfx('coin'); if (MODE === 'endless') endlessCleared(); }
  if (G.eggs <= 0) return finish(false);
  if (MODE === 'endless') endlessMore();
  else if (G.waves.every((w) => w.cleared)) finish(true);
}
function startNight() {
  G.night = true; banner(LV.nightBanner || '🌙 Gece çöktü'); if (LV.nightTip) toast(LV.nightTip, 3800);
  if (scene.dark) { scene.tweens.add({ targets: scene.dark, alpha: LV.cave ? 0.22 : 0.16, duration: 3500 }); if (scene.lightImg) scene.tweens.add({ targets: scene.lightImg, alpha: 0.7, duration: 3500 }); }
}
function startSnow() {
  G.snow = true; banner(LV.snowBanner || '❄️ Ankara ayazı!'); toast(LV.snowTip || 'Kar yağıyor: hayvanlar %20 yavaş. Tiftik keçileri ayaza alışık!', 3500);
  scene.tweens.add({ targets: scene.snowRect, alpha: 0.16, duration: 3000 });
}
function startWave(i) {
  const w = G.waves[i]; w.started = true;
  if (LV.tide && !G.tideDone && w.groups.some((g) => g[1] === 'C')) doTide(); // erken çağrıda kum yolu hemen açılır
  for (const [type, rt, n, every, delay, opt = {}] of w.groups) for (let k = 0; k < n; k++)
    G.queue.push({ t: G.time + delay + k * every, type, route: rt, wave: i, metro: opt.metro ? Math.random() < opt.metro : false });
  G.queue.sort((p, q) => p.t - q.t);
  const of = MODE === 'endless' ? '' : '/' + G.waves.length; banner(w.name ? `Dalga ${i + 1}${of} · ${w.name}` : `Dalga ${i + 1}${of}`); sfx('wave', !!w.name); hideHint();
}
function spawn(type, rt, wave, s) {
  const def = ENEM[type], sprite = def.sprite || type, key = 'enemy_' + sprite;
  const rig = def.raft ? makeRaft(def) : new DinoRig.PhaserRig(scene, -100, -100, RIGDATA[key], tex(key), ATL[key], ESCALE[type]).play('walk');
  rig.rig.time = Math.random() * 0.5;
  const hp = Math.round(def.can * LV.hpMul * (globalThis.__heroAdj || HADJ[LV.id] || 1) * (globalThis.__hpk || HPK_()) * modeHp(wave)); // HPK: kehribar artışını dengeler
  const e = { type, def, rig, route: ROUTES[rt], rt, s, hp, max: hp, armor: def.zirh, shield: def.wool || 0, woolMax: def.wool || 0, hitT: 0, speed: def.hiz,
    stun: 0, slow: 0, slowF: 1, buff: 0, dr: 0, shred: 0, shredAmt: 0, puffed: false, hopped: false, hop: 0, hopLen: 0.35, bleed: 0, wait: false,
    crow: 2 + Math.random() * 3, summon: 3, jump: 3 + Math.random() * 3, rider: type === 'rodeo', rush: 0, stampede: 4 + Math.random() * 4, tunnel: 0, metroDone: false, flash: 0, wave, x: -50, y: -50, face: -1 };
  if (LV.space && !def.raft) { // uzay kaskı: tüm gövdeyi saran cam fanus
    const hg = scene.add.graphics(); hg.fillStyle(0xbfe9ff, 0.2).fillCircle(0, -112, 122).lineStyle(9, 0xffffff, 0.8).strokeCircle(0, -112, 122).lineStyle(5, 0x2a1a12, 0.6).strokeCircle(0, -112, 128);
    hg.fillStyle(0xffffff, 0.55).fillEllipse(-56, -180, 46, 24); hg.fillStyle(0x9aa4b4).lineStyle(5, 0x2a1a12).fillRoundedRect(-60, 0, 120, 16, 6).strokeRoundedRect(-60, 0, 120, 16, 6);
    rig.container.add(hg);
  }
  if (MODE === 'endless' && wave >= 8) { e.armor += Math.floor((wave - 4) / 8); e.speed = Math.round(e.speed * (1 + Math.min(0.3, 0.015 * Math.max(0, wave - 10)))); } // geç dalgalar: zırh ve hız
  G.enemies.push(e); G.waves[wave].spawned++; G.waves[wave].alive++;
  if (def.boss) setTimeout(() => { const d = G.dinos[Math.floor(Math.random() * G.dinos.length)], h = G.hero; if (h && !h.dead && Math.random() < 0.5) say(h.x, h.y, LINES.hero, { h: 66, force: true }); else if (d) say(d.x, d.y, LINES.boss, { force: true }); }, 1200);
  else if (LINES.enemy[type] && G.time > enemySayT && Math.random() < 0.06) { enemySayT = G.time + 14; setTimeout(() => !e.gone && say(e.x, e.y, LINES.enemy[type], { h: 46, gap: 4 }), 2500); }
  if (!G.seen[type]) { G.seen[type] = true; seenEn(type); if (INTRO[type]) { const ct = (COUNTER[type] || []).filter((t) => LV.dinos.includes(t)); toast(INTRO[type], 4600, def.raft ? null : ASSETS.thumbs[key], ct.length ? `<span class="tg">${tt('İyi gelir:')} ${dThumbs(ct)}</span>` : ''); } }
  return e;
}
function updateEnemy(e, dt) {
  if (e.gone) return;
  if (e.bleed > 0) { e.bleed -= dt; damage(e, (e.bleedDps || 4) * dt, { bleed: true }); if (e.gone) return; }
  if (e.poison > 0) { e.poison -= dt; damage(e, e.pdps * dt, { bleed: true }); if (e.gone) return; } // Dilophosaurus zehri
  for (const k of ['dr', 'buff', 'slow', 'hop', 'flash', 'shred', 'vuln', 'blessT', 'maskT', 'torchT']) e[k] = Math.max(0, (e[k] || 0) - dt);
  if (e.def.heal) { e.hitT += dt; if (e.hitT > 2 && e.hp < e.max) e.hp = Math.min(e.max, e.hp + e.def.heal * dt); } // Orman Mandası yaralarını sarar
  if (e.def.market) { const k = 0.5 + 0.5 * Math.sin(G.time * 1.3); e.mk = 0.45 + 1.15 * k; // Borsa Boğası: hızı inip çıkar
    if (k > 0.97 && !e.mkUp) { e.mkUp = 1; popText(e.x, e.y - 70, '📈', '#9ae07a', 30); } else if (k < 0.03 && e.mkUp) { e.mkUp = 0; popText(e.x, e.y - 70, '📉', '#ff8070', 30); } }
  if (e.def.bless) { e.blessCd = (e.blessCd ?? 4) - dt; if (e.blessCd <= 0) { e.blessCd = 6; let n = 0; for (const o of G.enemies) if (!o.gone && Math.hypot(o.x - e.x, o.y - e.y) < 90) { o.blessT = 3; n++; } ring(e.x, e.y, 90, 0xf0c75e); if (n > 1) popText(e.x, e.y - 70, 'KUTSAMA!', '#f0c75e', 24); } }
  if (e.def.mask && e.s >= e.route.lead) { e.maskCd = (e.maskCd ?? 6) - dt; if (e.maskCd <= 0) { e.maskCd = 9; e.maskT = 1.6; popText(e.x, e.y - 70, 'MASKE!', '#c08aff', 26); burst(e.x, e.y - 20, 0xc08aff, 8); } }
  if (e.back && e.s <= e.route.lead + 2) { // hırsız yumurtalarla kaçtı
    e.gone = true; G.waves[e.wave].alive--; e.rig.container.destroy();
    toast(e.carryAmber ? (LANG === 'en' ? `${e.def.ad} escaped with ${e.carryAmber} 🟠!` : `${e.def.ad} ${e.carryAmber} kehribarla kaçtı!`) : (LANG === 'en' ? `${e.def.ad} escaped with ${e.carry} 🥚!` : `${e.def.ad} ${e.carry} yumurtayla kaçtı! 🥚`), 2400); return;
  }
  if (e.def.regen) { e.hitT += dt; if (e.hitT > 2 && e.shield < e.woolMax) e.shield = Math.min(e.woolMax, e.shield + e.def.regen * dt); } // tiftik yeniden uzar
  if (e.tunnel > 0) {
    e.tunnel -= dt;
    if (e.tunnel <= 0) { e.s = G.metro.outS; e.stun = 1; e.rig.container.setVisible(true); const p = posAt(e.route, e.s); e.x = p.x; e.y = p.y; popText(e.x, e.y - 40, LV.metro.pop || 'Metro!', '#8fb8ff', 22); ring(e.x, e.y, 20, LV.metro.style === 'portal' ? 0xb07aff : 0x2b5fd9); if (LV.metro.style === 'portal') sfx('warp'); }
    return;
  }
  const wt = e.def.fly ? null : G.traffic.find((t) => t.red > 0 && Math.hypot(e.x - t.x, e.y - t.y) < (t.r || 32)); e.wait = !!wt; e.admire = wt && wt.kind === 'painting';
  if (e.blockBy && enemyBlocked(e, dt)) e.wait = true;
  if (e.def.sleeper && e.s >= e.route.lead && e.stun <= 0 && !(e.napT > 0)) { e.napCd = (e.napCd ?? 3 + Math.random() * 4) - dt; // uykucu domuz
    if (e.napCd <= 0) { e.napCd = 7; e.napT = 2.5; popText(e.x, e.y - 50, 'Zzz', '#c8d8ff', 24); } }
  if (e.def.pack && e.s >= e.route.lead) { e.packCd = (e.packCd || 0) - dt; if (e.packCd <= 0) { e.packCd = 0.5; // kurt sürüsü: yanında 2+ kurt varsa hızlanır
      const n = G.enemies.filter((o) => o !== e && !o.gone && o.def.pack && Math.hypot(o.x - e.x, o.y - e.y) < 70).length; if (n >= 2) e.buff = Math.max(e.buff, 0.6); } }
  if (e.def.howl) { e.howlCd = (e.howlCd ?? 5) - dt; if (e.howlCd <= 0) { e.howlCd = 7; for (const o of G.enemies) if (!o.gone && o.def.pack) o.buff = 3; ring(e.x, e.y, 120, 0x9aa0c8); popText(e.x, e.y - 70, 'AUUUU!', '#c8d0ff', 28); sfx('roar', 0.3); } }
  if (e.def.swipe && e.s >= e.route.lead) { e.swCd = (e.swCd ?? 2) - dt; if (e.swCd <= 0) { const d = G.dinos.filter((q) => q.type !== 'compy' && !FLYD(q.type) && !(q.sleepT > 0) && Math.hypot(q.x - e.x, q.y - e.y) < (e.def.boss ? 70 : 56))[0]; // ayı: pati
      if (d) { e.swCd = e.def.boss ? 4 : 6; d.sleepT = e.def.boss ? 2 : 1.5; d.zzs = '💫'; d.zz = 0; fxSlash(d.x, d.y, 0xc08a60); popText(d.x, d.y - 60, 'PAT!', '#e0a070', 24); sfx('thud'); } else e.swCd = 0.5; } }
  if (e.def.seaOnly && e.route.waterS > 0 && e.s >= e.route.waterS) { sharkShore(e, dt); return; } // köpekbalığı kıyıda: dinoyu ısırır, karaya çıkamaz
  if (e.def.escort) for (const o of G.enemies) if (o !== e && !o.gone && o.def.raft && Math.hypot(o.x - e.x, o.y - e.y) < 80) o.buff = Math.max(o.buff, 0.3);
  if (e.def.biter && e.s >= e.route.lead) { e.biteCd = (e.biteCd ?? 3) - dt; if (e.biteCd <= 0) { const d = G.dinos.filter((q) => q.type !== 'compy' && !(q.sleepT > 0) && Math.hypot(q.x - e.x, q.y - e.y) < 58).sort((a, b) => Math.hypot(a.x - e.x, a.y - e.y) - Math.hypot(b.x - e.x, b.y - e.y))[0];
      if (d) { e.biteCd = 6; d.sleepT = 2; d.zzs = '💫'; d.zz = 0; fxBite(d.x, d.y); popText(d.x, d.y - 60, 'ŞAP!', '#9ac870', 24); sfx('chomp'); } else e.biteCd = 0.5; } }
  if (e.def.guard) for (const o of G.enemies) if (o !== e && !o.gone && /koyun|kuzu|tiftik|koc/.test(o.type) && Math.hypot(o.x - e.x, o.y - e.y) < e.def.guard) o.blessT = Math.max(o.blessT || 0, 0.3); // çoban köpeği sürüyü korur
  if (e.napT > 0) { e.napT -= dt; e.wait = true; if (e.napT <= 0) { e.buff = 2; popText(e.x, e.y - 50, 'UYANDI!', '#ffd34a', 20); } }
  e.rush = Math.max(0, e.rush - dt); if (e.angryCd > 0) e.angryCd -= dt;
  if (e.def.stampede && e.stun <= 0) { e.stampede -= dt; if (e.stampede <= 0) { e.stampede = 8; e.rush = 2; popText(e.x, e.y - 60, e.def.rushTxt || 'İZDİHAM!', '#ff8a3a', 24); scene.cameras.main.shake(200, 0.004); } }
  if (e.stun > 0) e.stun -= dt * (e.def.stampede ? 2 : 1);
  else if (e.s < e.route.lead) e.s += Math.max(e.speed, 40) * 3 * dt;
  else if (!e.wait) e.s += (e.back ? -1.2 : 1) * (hasPerk('fence') && Math.hypot(e.x - LV.nest.x, e.y - LV.nest.y) < 90 ? 0.8 : 1) * (e.def.market ? e.mk || 1 : 1) * (G.flood && !e.def.fly && !e.def.swim && !inWater(e) ? 0.85 : 1) * (e.rush > 0 ? 90 : e.speed) * (e.buff > 0 ? 1.3 : 1) * (e.slow > 0 ? e.slowF : 1) * (inWater(e) && !e.def.swim ? 0.7 : 1) * (G.snow && !e.def.snowProof ? 0.8 : 1) * (G.night && e.def.pack ? 1.15 : 1) * (e.torchT > 0 ? 0.5 : 1) * (LV.stairs && !inWater(e) && LV.stairs.some(([sx, sy, sr]) => Math.hypot(e.x - sx, e.y - sy) < sr) ? 0.6 : 1) * dt;
  if (e.def.raft && e.s >= e.route.waterS) return unload(e);
  if (e.metro && !e.metroDone && G.metro && e.rt === G.metro.route && e.s >= G.metro.inS) {
    e.metroDone = true; e.tunnel = LV.metro.time; e.rig.container.setVisible(false); ring(e.x, e.y, 20, 0x2b5fd9);
    if (LV.metro.style === 'portal') sfx('warp');
    if (!G.seen.metro) { G.seen.metro = true; toast(LV.metro.msg || 'Bazı hayvanlar metroya girdi! Tünel çıkışına (M) dikkat.', 3500); }
    return;
  }
  if (e.type === 'horoz' || e.type === 'devhoroz') {
    e.crow -= dt;
    if (e.crow <= 0) { e.crow = 5; let n = 0; for (const o of G.enemies) if (o.type === 'tavuk' && Math.hypot(o.x - e.x, o.y - e.y) < 100) { o.buff = 3; n++; } if (n) popText(e.x, e.y - 40, '♪ Ü-ÜRÜ-Üüü!', '#ffd34a', 22); }
  }
  if (e.def.summon) {
    e.summon -= dt;
    if (e.summon <= 0) { e.summon = e.def.summon[1]; for (let k = 0; k < 2; k++) { const c = spawn(e.def.summon[0], e.rt, e.wave, back0(e, 14 + k * 12)); G.waves[e.wave].total++; } popText(e.x, e.y - 70, 'VAAK!', '#ffe14a', 26); }
  }
  if (e.type === 'devhoroz') {
    e.summon -= dt;
    if (e.summon <= 0) { e.summon = 3; for (let k = 0; k < 2; k++) { const c = spawn('tavuk', e.rt, e.wave, back0(e, 12 + k * 10)); G.waves[e.wave].total++; c.hopped = true; } }
  }
  const jp = e.type === 'antilop' ? 7 : e.def.jumper;
  if (jp && e.stun <= 0 && !e.wait && (e.type === 'antilop' || (e.s >= e.route.lead && !inWater(e)))) {
    e.jump -= dt;
    if (e.jump <= 0) { e.jump = jp; e.s += (e.def.jumpLen || 40) * (e.type === 'antilop' ? 1 : LV.kb || 1); e.hop = e.hopLen = 0.45 * (LV.kb || 1); if (e.def.jumpTxt) popText(e.x, e.y - 70, e.def.jumpTxt, '#dfe6ff', 26); }
  }
  const p = posAt(e.route, e.s); e.x = p.x; e.y = p.y; if (Math.abs(p.dx) > 0.05) e.face = (p.dx > 0 ? -1 : 1) * (e.back ? -1 : 1);
  if (e.s >= e.route.len - 4) { if (e.def.thief) steal(e); else if (e.def.amberThief) stealAmber(e); else leak(e); }
}
function damage(e, amt, src = {}) {
  if (e.def.angry && !(e.angryCd > 0) && e.stun <= 0) { e.angryCd = e.def.boss ? 6 : 5; e.rush = Math.max(e.rush, 1.2); popText(e.x, e.y - 56, '😤', '#ff6a4a', 26); } // boğa: vurulunca öfkelenip hücum eder
  if (e.gone) return 0;
  if (!src.bleed) amt = Math.max(1, amt - Math.max(0, e.armor + (e.blessT > 0 ? 2 : 0) - (e.shred > 0 ? e.shredAmt : 0) - (e.perm || 0)));
  if (e.vuln > 0) amt *= 1.3; // Diken Kalesi
  if (e.dr > 0) amt *= 0.6;
  if (e.napT > 0) amt *= 0.5; // uyuyan domuzun yağı
  e.hitT = 0;
  if (e.shield > 0) {
    if (src.strip) { e.shield = 0; burst(e.x, e.y - 14, 0xffffff, 9); popText(e.x, e.y - 50, 'KIRP!', '#fffaf0', 26); }
    else { const t = Math.min(e.shield, amt); e.shield -= t; amt -= t; if (e.shield <= 0) burst(e.x, e.y - 14, 0xffffff, 7); }
    if (e.def.crystal && e.shield <= 0 && !e.cracked) { e.cracked = true; e.stun = Math.max(e.stun, 2); burst(e.x, e.y - 30, 0x8fe0f0, 12); popText(e.x, e.y - 70, 'KABUK KIRILDI!', '#8fe0f0', 28); sfx('boom'); }
  }
  e.hp -= amt; if (!src.bleed) e.flash = 0.08;
  if (e.type === 'tavuk' && !e.hopped && e.hp > 0) { e.hopped = true; e.s += 40; e.hop = e.hopLen = 0.35; }
  if (e.type === 'hindi' && !e.puffed && e.hp < e.max / 2 && e.hp > 0) { e.puffed = true; e.dr = 3; popText(e.x, e.y - 50, 'KABARDI!', '#e0a050', 22); }
  if (e.rider && e.hp < e.max / 2 && e.hp > 0) {
    e.rider = false; const k = spawn('kuzu', e.rt, e.wave, e.s + 10); G.waves[e.wave].total++; k.buff = 4; k.hop = k.hopLen = 0.5;
    popText(e.x, e.y - 70, 'YİİHAA!', '#ffd34a', 30);
  }
  if (e.def.helmet && !e.helmOff && e.hp < e.max / 2 && e.hp > 0) { e.helmOff = true; e.armor = 2; burst(e.x, e.y - 30, 0x9aa4b4, 8); popText(e.x, e.y - 60, 'MİĞFER DÜŞTÜ!', '#c8d2e0', 24); sfx('thud'); }
  if (e.hp <= 0 && e.def.phase2 && !e.phased) { // Ocak Bekçisi: ikinci aşama
    e.phased = true; e.hp = Math.round(e.max * 0.6); e.armor += 1; e.speed = Math.round(e.speed * 1.3); e.stun = 1.2; e.rush = 0;
    ring(e.x, e.y, 60, 0xff6a1a); burst(e.x, e.y - 30, 0xff8a3a, 16); scene.cameras.main.shake(500, 0.012); sfx('boom'); banner('🔥 2. AŞAMA!'); popText(e.x, e.y - 80, e.def.phaseTxt || 'ALEVLENDİ!', '#ff8a3a', 30); if (e.def.summon) e.summon = 0;
    return amt; }
  if (e.hp <= 0) kill(e);
  return amt;
}
const ECON = 1.3; // daha çok kehribar: pahalı dinolar da alınsın
const HPKL = { 2: 1.08, 3: 1, 4: 1.27, 5: 1.18, 8: 1.35, 9: 1.32, 10: 1.08, 11: 1.75, 13: 1.6, 14: 1.6, 15: 1.5, 16: 1.45, 17: 1.15, 18: 1.75, 19: 1.5, 20: 1.45, 21: 2.1, 22: 2.6, 23: 2.5, 24: 1.8, 25: 1.8, 26: 1.7, 27: 1.55, 28: 2.05, 29: 2.4, 30: 1.35 }; // düşman canı kehribar artışına göre (bölüm bazında; varsayılan 1,15)
const HPK_ = () => HPKL[LV.id] ?? 1.15;
function kill(e) {
  if (e.def.boss) buzz(90); stat('kills'); if (CHICK.test(e.type)) stat('chick'); if (WOOL.test(e.type)) stat('wool'); if (e.def.boss) stat('boss'); if (e.def.fly) stat('fly'); if (e.def.raft) stat('raft'); if (e.def.pack) stat('wolf');
  const gain = Math.round(e.def.odul * (globalThis.__econ || ECON)); // ödül çarpanı: pahalı dinolar da alınabilsin
  e.gone = true; G.kills++; G.amber += gain; G.waves[e.wave].alive--;
  if (e.carryAmber) { G.amber += e.carryAmber; popText(e.x, e.y - 76, `+${e.carryAmber} 🟠`, '#ffd34a', 28); e.carryAmber = 0; }
  if (e.carry) { G.eggs += e.carry; popText(e.x, e.y - 60, `+${e.carry} 🥚`, '#7cd04a', 30); const f = scene.nestFx; if (f) f.tag.setText('🥚 ' + G.eggs).setColor(G.eggs <= 8 ? '#ff8070' : '#fffaf0'); e.carry = 0; }
  if (e.def.cargo) e.def.cargo.forEach((t, i) => { const c = spawn(t, e.rt, e.wave, Math.max(e.route.lead, e.s - 6 - i * 10)); G.waves[e.wave].total++; c.hop = c.hopLen = 0.5; c.stun = 0.9; });
  poof(e.x, e.y); popText(e.x, e.y - 30, `+${gain} 🟠`, '#ffd34a', 24); sfx('coin');
  if (e.def.raft) e.rig.container.destroy(); else deathAnim(e);
  if (e.def.boss) { sfx('boom'); scene.cameras.main.shake(300, 0.01); banner(`${e.def.ad} düştü!`); }
  if (e.def.raft) {
    if (LV.space) { sfx('boom'); ring(e.x, e.y, 34, 0xff8a3a); burst(e.x, e.y, 0xff8a3a, 10); popText(e.x, e.y - 50, 'DÜŞTÜ!', '#ffb070', 28); }
    else if (e.def.boat === 'balon') { sfx('boom'); ring(e.x, e.y - 30, 30, 0xffd34a); burst(e.x, e.y - 30, 0xe04a3a, 10); popText(e.x, e.y - 70, 'PATLADI!', '#ffd34a', 28); }
    else { sfx('splash'); ring(e.x, e.y, 30, 0xbfe9f7); popText(e.x, e.y - 50, 'BATTI!', '#bfe9f7', 28); }
    e.def.passengers.forEach((p, i) => { const c = spawn(p, e.rt, e.wave, back0(e, i * 9)); G.waves[e.wave].total++; c.stun = 0.6; });
  }
}
function unload(e) { // sal kıyıya vardı: yolcular iner
  e.gone = true; G.waves[e.wave].alive--; const L = e.route.waterS;
  if (LV.space || e.def.boat === 'balon') { ring(e.x, e.y, 30, 0xffd34a); sfx('thud'); popText(e.x, e.y - 50, 'İNİŞ!', '#ffd34a', 24); } else { ring(e.x, e.y, 26, 0xbfe9f7); sfx('splash'); }
  e.def.passengers.forEach((p, i) => { const c = spawn(p, e.rt, e.wave, L + 4 + i * 10); G.waves[e.wave].total++; c.hop = c.hopLen = 0.4; });
  scene.tweens.add({ targets: e.rig.container, alpha: 0, duration: 600, onComplete: () => e.rig.container.destroy() });
}
function makeRaft(def) { // sal / feribot: grafik + güvertede yolcu
  const c = scene.add.container(-100, -100), g = scene.add.graphics(), ferry = def.raft > 1;
  if (def.boat === 'roket') { // kargo roketi: gövde, kanatçıklar, pencere, alev (render ekler)
    g.fillStyle(0xe8ecf2).lineStyle(6, 0x2a1a12).fillRoundedRect(-26, -120, 52, 110, 22).strokeRoundedRect(-26, -120, 52, 110, 22);
    g.fillStyle(0xe04a3a).beginPath(); g.moveTo(-26, -96); g.lineTo(0, -150); g.lineTo(26, -96); g.closePath(); g.fillPath(); g.strokePath();
    g.fillStyle(0xe04a3a).beginPath(); g.moveTo(-26, -40); g.lineTo(-50, -4); g.lineTo(-26, -14); g.closePath(); g.fillPath(); g.strokePath();
    g.beginPath(); g.moveTo(26, -40); g.lineTo(50, -4); g.lineTo(26, -14); g.closePath(); g.fillPath(); g.strokePath();
    g.fillStyle(0x5fd0ff).lineStyle(5, 0x2a1a12).fillCircle(0, -78, 13).strokeCircle(0, -78, 13);
    g.fillStyle(0x2a1a12).fillRect(-14, -12, 28, 8);
    c.add(g);
    const pk2 = 'enemy_' + (ENEM[def.passengers[0]].sprite || def.passengers[0]);
    const pr2 = new DinoRig.PhaserRig(scene, 0, -64, RIGDATA[pk2], tex(pk2), ATL[pk2], 0.14).play('idle'); c.add(pr2.container);
    return { container: c, images: [], rig: { speed: 1, time: 0 }, update(dt) { pr2.update(dt); }, play() { return this; } };
  }
  if (def.boat === 'pedalo') { // deniz bisikleti: iki şamandıra, koltuk, sarı tente
    g.fillStyle(0xf5efe0).lineStyle(6, 0x2a1a12).fillRoundedRect(-70, -6, 140, 18, 9).strokeRoundedRect(-70, -6, 140, 18, 9);
    g.fillStyle(0x4a90d9).fillRect(-64, 0, 128, 5);
    g.fillStyle(0xe04a3a).lineStyle(5, 0x2a1a12).fillRoundedRect(-40, -26, 70, 22, 6).strokeRoundedRect(-40, -26, 70, 22, 6);
    g.lineStyle(5, 0x2a1a12).lineBetween(-40, -26, -40, -78).lineBetween(30, -26, 30, -78);
    g.fillStyle(0xf0c040).beginPath(); g.moveTo(-52, -78); g.lineTo(42, -78); g.lineTo(34, -92); g.lineTo(-44, -92); g.closePath(); g.fillPath(); g.strokePath();
    g.fillStyle(0xffffff).lineStyle(4, 0x2a1a12).fillCircle(54, -6, 14).strokeCircle(54, -6, 14); g.lineStyle(3, 0x2a1a12).lineBetween(42, -6, 66, -6).lineBetween(54, -18, 54, 6);
  } else if (def.boat === 'balon') { // sıcak hava balonu: çizgili zarf, ipler, sepet
    g.lineStyle(3, 0x2a1a12).lineBetween(-22, -40, -14, -4).lineBetween(22, -40, 14, -4);
    g.fillStyle(0xe04a3a).lineStyle(5, 0x2a1a12).fillCircle(0, -86, 52).strokeCircle(0, -86, 52);
    g.fillStyle(0xf2c040); for (const k of [-1, 1]) { g.beginPath(); g.moveTo(0, -138); g.lineTo(k * 30, -86); g.lineTo(0, -34); g.lineTo(k * 12, -86); g.closePath(); g.fillPath(); }
    g.lineStyle(5, 0x2a1a12).strokeCircle(0, -86, 52); g.fillStyle(0xffffff, 0.35).fillCircle(-18, -106, 12);
    g.fillStyle(0x8a5a2a).lineStyle(4, 0x2a1a12).fillRect(-18, -6, 36, 22).strokeRect(-18, -6, 36, 22);
    c.add(g);
    const pk3 = 'enemy_' + (ENEM[def.passengers[0]].sprite || def.passengers[0]);
    const pr3 = new DinoRig.PhaserRig(scene, 0, -2, RIGDATA[pk3], tex(pk3), ATL[pk3], 0.2).play('idle'); c.add(pr3.container);
    return { container: c, images: [], rig: { speed: 1, time: 0 }, update(dt) { pr3.update(dt); }, play() { return this; } };
  } else if (def.boat === 'gondol') { // gondol: ince siyah gövde, kıvrık uçlar, kırmızı minder, kürekçi
    g.fillStyle(0x1f1a18).lineStyle(6, 0x2a1a12).beginPath(); g.moveTo(-96, -24); g.lineTo(-80, -4); g.lineTo(80, -4); g.lineTo(100, -30); g.lineTo(92, 6); g.lineTo(-84, 8); g.closePath(); g.fillPath(); g.strokePath();
    g.fillStyle(0xc0392b).lineStyle(4, 0x2a1a12).fillRoundedRect(-20, -18, 44, 16, 5).strokeRoundedRect(-20, -18, 44, 16, 5);
    g.fillStyle(0xd9cbb0).fillRect(-94, -30, 10, 8); g.lineStyle(5, 0x6e4620).lineBetween(70, -60, 40, 30);
    g.fillStyle(0xfffaf0).lineStyle(4, 0x2a1a12).fillRect(60, -56, 16, 28).strokeRect(60, -56, 16, 28); g.fillStyle(0x2a2a40).fillRect(60, -48, 16, 6);
    g.fillStyle(0xf0c890).fillCircle(68, -64, 8).strokeCircle(68, -64, 8); g.fillStyle(0xe8d070).fillRect(58, -74, 20, 5);
  } else if (def.boat === 'kayik') { // saltanat kayığı: ince uzun gövde, altın süs, kürekler
    g.fillStyle(0xfffaf0).lineStyle(6, 0x2a1a12).beginPath(); g.moveTo(-90, -14); g.lineTo(84, -14); g.lineTo(104, -34); g.lineTo(94, 2); g.lineTo(-74, 8); g.closePath(); g.fillPath(); g.strokePath();
    g.fillStyle(0xc9a23a).fillRect(-84, -10, 172, 6);
    g.lineStyle(5, 0x6e4620); for (const ox of [-50, -10, 30]) g.lineBetween(ox, -6, ox - 18, 26);
    g.fillStyle(0xb8322a).lineStyle(4, 0x2a1a12).fillRoundedRect(40, -48, 44, 34, 6).strokeRoundedRect(40, -48, 44, 34, 6);
    g.fillStyle(0xc9a23a).fillCircle(62, -52, 5);
  } else if (ferry) {
    g.fillStyle(0xf2e6c8).lineStyle(6, 0x2a1a12).beginPath(); g.moveTo(-120, -30); g.lineTo(110, -30); g.lineTo(80, 10); g.lineTo(-100, 10); g.closePath(); g.fillPath(); g.strokePath();
    g.fillStyle(0xc0392b).fillRect(-112, -22, 214, 10);
    g.fillStyle(0xfffaf0).lineStyle(5, 0x2a1a12).fillRoundedRect(20, -84, 70, 54, 6).strokeRoundedRect(20, -84, 70, 54, 6);
    g.fillStyle(0x8fd0f0).fillRect(30, -74, 18, 14).fillRect(58, -74, 18, 14);
    g.fillStyle(0x2a2a2e).lineStyle(5, 0x2a1a12).fillRect(42, -112, 18, 28).strokeRect(42, -112, 18, 28);
    g.fillStyle(0xc0392b).fillRect(42, -112, 18, 8);
  } else {
    for (let i = 0; i < 5; i++) g.fillStyle(i % 2 ? 0x8a5a2b : 0xa8743a).lineStyle(5, 0x2a1a12).fillRoundedRect(-60 + i * 24, -12, 24, 22, 8).strokeRoundedRect(-60 + i * 24, -12, 24, 22, 8);
    g.lineStyle(6, 0x2a1a12).lineBetween(30, -10, 30, -96);
    g.fillStyle(0xfffaf0).lineStyle(5, 0x2a1a12).beginPath(); g.moveTo(34, -92); g.lineTo(80, -44); g.lineTo(34, -40); g.closePath(); g.fillPath(); g.strokePath();
    g.fillStyle(0xe04a3a).fillCircle(50, -56, 7);
  }
  c.add(g);
  const pt = def.passengers[0], pk = 'enemy_' + (ENEM[pt].sprite || pt);
  const pr = new DinoRig.PhaserRig(scene, ferry ? -40 : -18, ferry ? -30 : -10, RIGDATA[pk], tex(pk), ATL[pk], ferry ? 0.5 : 0.3).play('idle');
  c.add(pr.container);
  return { container: c, images: pr.images, rig: { speed: 1, time: 0 }, update(dt) { pr.update(dt); }, play() { return this; } };
}
function spores(sp) { // uyku sporu: çevresindeki dinolar kısa süre uyur
  ring(sp.x, sp.y, sp.r, 0xc8a0ff); ring(sp.x, sp.y, sp.r * 0.6, 0xe0c8ff); burst(sp.x, sp.y - 10, 0xc8a0ff, 10); sfx('whoosh');
  let n = 0; for (const d of G.dinos) if (d.type !== 'compy' && Math.hypot(d.x - sp.x, d.y - sp.y) < sp.r) { d.sleepT = 2.5; d.zz = 0; n++; }
  if (n && !G.seen.spore) { G.seen.spore = true; toast('Uyku sporları! Mor bulutun içindeki dinolar 2,5 sn uyur.', 3200); }
}
function gust() { // rüzgâr akımı: hayvanları geri savurur, uçanları daha çok
  banner('🌬️ Rüzgâr!'); sfx('whoosh'); sfx('avalanche', 0.25);
  for (let k = 0; k < 7; k++) { const y = 30 + k * 48, l = scene.add.rectangle(-MARG * U, y * U, 160, 6, 0xffffff, 0.8).setOrigin(0, 0.5).setDepth(8650);
    scene.tweens.add({ targets: l, x: (640 + MARG) * U, delay: k * 60, duration: 700, onComplete: () => l.destroy() }); }
  for (const e of G.enemies) if (targetable(e) && !e.def.boss) { e.s = back(e, e.def.fly ? LV.wind.push * 1.5 : LV.wind.push); e.hop = e.hopLen = 0.4; }
}
function geyser(gz) { // gayzer: üstündeki hayvanları geri fırlatır (lav: daha çok hasar)
  const L = !!gz.lava, c1 = L ? 0xffb040 : 0xe8f6ff, c2 = L ? 0xff5a1a : 0xbfe3f5;
  const g = scene.add.graphics().setPosition(gz.x * U, gz.y * U).setDepth(gz.y * U + 50); g.fillStyle(c1, 0.9).fillEllipse(0, -60, 34, 130).fillStyle(c2, 0.8).fillEllipse(0, -40, 20, 80);
  g.scaleY = 0.2; scene.tweens.add({ targets: g, scaleY: 1, duration: 180, yoyo: true, hold: 500, onComplete: () => g.destroy() });
  burst(gz.x, gz.y - 20, c1, 10); ring(gz.x, gz.y, 34, c2); sfx(L ? 'boom' : 'splash', L ? 0.4 : 1);
  let n = 0; for (const e of [...G.enemies]) if (targetable(e) && !e.def.fly && Math.hypot(e.x - gz.x, e.y - gz.y) < 34) { n++; damage(e, L ? 60 : 20); if (e.gone) continue; if (!e.def.boss) { e.s = back(e, 45); e.hop = e.hopLen = 0.5; } e.stun = Math.max(e.stun, 0.5); }
  if (n) popText(gz.x, gz.y - 70, L ? 'LAV!' : 'GAYZER!', L ? '#ffb040' : '#bfe3f5', 24);
}
function hurtFlash() { const v = $('vig'); v.classList.remove('hit'); void v.offsetWidth; v.classList.add('hit'); } // yumurta kaybı: ekran kenarı kırmızı parlar
function stealAmber(e) { // martı: kehribar kapar
  if (e.back) return; const n = Math.min(G.amber, e.def.amberThief); G.amber -= n; e.carryAmber = n; e.back = true; sfx('leak');
  popText(LV.nest.x, LV.nest.y - 50, `-${n} 🟠 ${e.def.ad}`, '#ffb070', 28); updateUI();
  toast(LANG === 'en' ? `${e.def.ad} grabbed ${n} 🟠! Shoot it down before it escapes!` : `${e.def.ad} ${n} kehribar kaptı! Kaçmadan düşür!`, 2400);
}
function steal(e) { // hırsız yuvaya vardı: yumurta kapıp geri kaçar
  if (e.back) return; const n = Math.min(G.eggs, e.def.thief); G.eggs -= n; e.carry = n; e.back = true; sfx('leak');
  $('eggs').classList.remove('hurt'); void $('eggs').offsetWidth; $('eggs').classList.add('hurt');
  popText(LV.nest.x, LV.nest.y - 50, `-${n} 🥚 ${e.def.ad}`, '#ff8070', 30); hurtFlash(); ring(LV.nest.x, LV.nest.y + 3, 70, 0xff4a3a);
  const f = scene.nestFx; if (f) f.tag.setText('🥚 ' + G.eggs).setColor(G.eggs <= 8 ? '#ff8070' : '#fffaf0');
  toast(LANG === 'en' ? `${e.def.ad} grabbed ${n} 🥚! Catch it before it escapes!` : `${e.def.ad} ${n} yumurta kaptı! Kaçmadan yakala!`, 2400);
}
// köpekbalığı kıyıya varınca: karaya çıkamaz; kıyıdaki en yakın dinoyu ısırıp sersemletir ve suya dalıp gider (yumurta almaz).
// Kaptan Köpekbalığı kıyıda 12 sn kalır, 3 sn'de bir ısırır; öldürülmezse herkesin göreceği bir uyarıyla yumurta kapıp gider.
function sharkShore(e, dt) {
  const bite = (n) => { const ds = G.dinos.filter((q) => q.type !== 'compy' && !FLYD(q.type) && Math.hypot(q.x - e.x, q.y - e.y) < 110).sort((a, b) => Math.hypot(a.x - e.x, a.y - e.y) - Math.hypot(b.x - e.x, b.y - e.y)).slice(0, n);
    for (const d of ds) { d.sleepT = Math.max(d.sleepT || 0, e.def.boss ? 2.5 : 1.8); d.zzs = '💫'; d.zz = 0; fxBite(d.x, d.y); popText(d.x, d.y - 60, 'ŞAP!', '#7a9ab8', 24); }
    burst(e.x, e.y, 0xbfe9f7, 10); ring(e.x, e.y, 30, 0xbfe9f7); sfx('chomp'); return ds.length; };
  if (!e.shore) { e.shore = true; e.shoreT = e.def.boss ? 12 : 0; e.biteT = 0; if (!e.def.boss) { bite(1); popText(e.x, e.y - 50, '🦈 daldı', '#bfe9f7', 20); e.gone = true; G.waves[e.wave].alive--;
      scene.tweens.add({ targets: e.rig.container, alpha: 0, y: '+=20', duration: 500, onComplete: () => e.rig.container.destroy() }); return; }
    banner('🦈 ' + tt('Kaptan kıyıda!')); toast(tt('Kaptan Köpekbalığı kıyıda: 12 sn içinde yenilmezse yumurta kapıp kaçar!'), 3200); }
  e.shoreT -= dt; e.biteT -= dt; if (e.biteT <= 0) { e.biteT = 3; bite(2); }
  if (e.shoreT <= 0) { popText(e.x, e.y - 70, '🦈 -' + e.def.yumurtaKaybi + ' 🥚', '#ff8070', 28); leak(e); }
}
function leak(e) {
  const sv = Math.min(G.eggShield || 0, e.def.yumurtaKaybi); if (sv) { G.eggShield -= sv; popText(LV.nest.x, LV.nest.y - 80, `🛡️ ${sv} 🥚`, '#9ae07a', 26); }
  e.gone = true; G.eggs = Math.max(0, G.eggs - (e.def.yumurtaKaybi - sv)); G.waves[e.wave].alive--;
  e.rig.container.destroy(); sfx('leak'); (G.leaks = G.leaks || []).push(e.type + '@' + Math.round(G.time));
  $('eggs').classList.remove('hurt'); void $('eggs').offsetWidth; $('eggs').classList.add('hurt');
  popText(LV.nest.x, LV.nest.y - 50, `-${e.def.yumurtaKaybi} 🥚 ${e.def.ad}`, '#ff8070', 30); hurtFlash();
  scene.tweens.add({ targets: scene.nest.container, x: '+=6', yoyo: true, repeat: 3, duration: 40 });
  const f = scene.nestFx; if (f) { f.tag.setText('🥚 ' + G.eggs).setColor(G.eggs <= 8 ? '#ff8070' : '#fffaf0'); ring(LV.nest.x, LV.nest.y + 3, 70, 0xff4a3a);
    scene.tweens.add({ targets: f.tag, scale: { from: 1.5, to: 1 }, duration: 350, ease: 'Back.Out' }); }
  const h = G.hero; if (h && !h.dead && Math.random() < 0.4) say(h.x, h.y, LINES.heroHit, { h: 66, gap: 12 });
}
const back = (e, d) => Math.max(Math.min(e.s, e.route.lead), e.s - d * (LV.kb || 1)); // geri itme: harita kenarında durur
const back0 = (e, d) => Math.max(e.route.lead, e.s - d);
const targetable = (e) => !e.gone && e.tunnel <= 0 && e.s >= e.route.lead && !(e.maskT > 0);
const SEEUNDER = (t) => t === 'mosa' || t === 'spino' || t === 'bary'; // suyun altındaki timsahı görenler // maskeli boss kısa süre vurulamaz
const inWater = (e) => e.route.waterS > 0 && e.s < e.route.waterS;
const mosaWet = (d, e) => d.slot.pool || inWater(e) || !!e.def.raft || e.route.coast || (e.route.waterS > 0 && e.s < e.route.waterS + 60);
function canHit(d, e) { // deniz katmanı: sudakilere yalnız raptor, pteranodon, mosasaurus yetişir
  if (d.type === 'brachio' && d.level >= 4 && d.spec === 'a') return true; // Uzun Boyun: suya ve havaya yetişir
  if (e.def.fly) return d.type === 'raptor' || FLYD(d.type) || d.type === 'dilo'; // uçanlar (Microraptor dahil)
  if (e.def.submerge && inWater(e)) return SEEUNDER(d.type); // su altındaki timsah
  if (d.type === 'spino' || d.type === 'bary') return true; // amfibi / kıyı avcısı: kara ve su
  if (LV.space && inWater(e)) return d.type === 'raptor' || FLYD(d.type); // uzay: havadaki roket
  if (d.type === 'mosa') return true; // sudakileri ısırır, karadakilere su sıçratır (mosaWet)
  if (inWater(e)) return d.type === 'raptor' || FLYD(d.type);
  return true;
}

// ---- dinolar
// Yükseltme güçleri. 'old': eski bölümler (+%15 hasar/seviye). 'strong': yükseltme yeni dino almaktan kârlı olsun diye
// (Sv2: hasar ×1,5, %12 hızlı, menzil +%10 · Sv3: hasar ×2,2, %22 hızlı, menzil +%20 · kompi canı 70/120/175, hasarı 7/12/18; Raptor yalnız menzil kazanır)
const UPG = { old: { dmg: [1, 1.15, 1.3, 1.3], rate: [1, 1, 1, 1], range: [1, 1, 1, 1] },
  strong: { dmg: [1, 1.5, 2.2, 2.6], rate: [1, 0.88, 0.78, 0.74], range: [1, 1.1, 1.2, 1.25], chp: [70, 120, 175], cdmg: [7, 12, 18] } };
// ---- 4. seviye uzmanlık: 3. seviyeden sonra iki daldan biri (A: tek hedef/boss, B: kalabalık/kontrol). LV.spec olan bölümlerde açılır.
const SPEC = {
  raptor: { a: { ad: 'Keskin Göz', d: 'Menzil +%25; her 4. tırnak 3 kat hasar.' }, b: { ad: 'Raptor Çetesi', d: 'Yanına ikinci raptor gelir: aynı anda 3 hedefe tırnak.' } },
  stego: { a: { ad: 'Diken Kalesi', d: 'Vurduğu hayvanlar 3 sn %50 yavaşlar ve herkesten %30 fazla hasar alır.' }, b: { ad: 'Kuyruk Fırtınası', d: '8 sn\'de bir dönerek iki kez vurur ve hayvanları geri savurur.' } },
  trike: { a: { ad: 'Zırh Delen', d: 'Her vuruş zırhı kalıcı -2 düşürür (en çok -6); bosslara +%50 hasar.' }, b: { ad: 'Boğa Hücumu', d: '8 sn\'de bir menzildeki herkese 120 hasar ve geri itme (bosslar hariç).' } },
  ptera: { a: { ad: 'Dalış Avcısı', d: 'En güçlü hayvana dalar; dalış hasarı 2 kat.' }, b: { ad: 'Fırtına Kanatları', d: '6 sn\'de bir rüzgâr: hayvanları geri iter, tekneleri 3 sn %50 yavaşlatır.' } },
  trex: { a: { ad: 'Tiran', d: '10 sn\'de bir menzildeki en güçlü hayvana 400 hasarlık dev ısırık.' }, b: { ad: 'Sürü Lideri', d: 'Yakınındaki dinolar %20 hızlı saldırır; kükreme 6 sn\'de bir.' } },
  pachy: { a: { ad: 'Demir Boynuz', d: 'Sersemletme 1,5 sn; tosladığı hayvanın zırhı kalıcı -2 (en çok -6).' }, b: { ad: 'Bovling', d: 'Fırlattığı hayvan çevresindeki 6 hayvanı da devirir.' } },
  brachio: { a: { ad: 'Uzun Boyun', d: 'Menzil 260; sudakilere ve havadakilere de yetişir.' }, b: { ad: 'Dev Gölge', d: 'Ezme alanı 140; sarsıntı 3 sn %60 yavaşlatır.' } },
  compy: { a: { ad: 'Zırhlı Sürü', d: 'Kompi canı 280, aldıkları hasar -%30.' }, b: { ad: 'Zehirli Dişler', d: 'Isırık 3 sn zehirler ve yavaşlatır; ölen kompi 4 sn\'de döner.' } },
  para: { a: { ad: 'Savaş Borusu', d: 'Yakındaki dinolar %40 hızlı saldırır.' }, b: { ad: 'Ninni', d: '7 sn\'de bir menzildeki hayvanları 1,2 sn uyutur.' } },
  ankylo: { a: { ad: 'Kale Duvarı', d: '5 sn\'de bir yanındaki hayvanları tamamen durdurur.' }, b: { ad: 'Deprem Topuzu', d: 'Topuz, hedefin çevresindeki herkese vurur.' } },
  theri: { a: { ad: 'Yolucu', d: 'Pençe hasarı 1,6 kat; yünü ve zırhı (-2) yolar.' }, b: { ad: 'Kasırga Pençe', d: 'Aynı anda 6 hayvanı keser.' } },
  carno: { a: { ad: 'Boynuz Darbesi', d: 'Hızlılara 3,5 kat hasar ve 1 sn sersemletme.' }, b: { ad: 'Kızgın Boğa', d: 'Hücum 5 sn\'de bir.' } },
  spino: { a: { ad: 'Nehir Kralı', d: 'Sudakilere 3 kat hasar; 120 cana kadar deniz hayvanını yutar.' }, b: { ad: 'Fırtına Yelkeni', d: 'Yelken gösterisi 5 sn\'de bir; çevresindekileri daha uzağa kaçırır.' } },
  dilo: { a: { ad: 'Ölümcül Zehir', d: 'Zehir saniyede 16; zehirli hayvanın zırhı -2.' }, b: { ad: 'Zehir Bulutu', d: '6 sn\'de bir hedefin çevresine zehir bulutu.' } },
  giga: { a: { ad: 'Dev Isırık', d: 'Bosslara 2 kat hasar.' }, b: { ad: 'Yer Sarsan Kükreme', d: '6 sn\'de bir çevresindekileri 1,2 sn sersemletir.' } },
  bary: { a: { ad: 'Timsah Avcısı', d: 'Timsahlara ve bosslara +%80 hasar.' }, b: { ad: 'Çift Pençe', d: 'Aynı anda 2 hedefe vurur.' } },
  troo: { a: { ad: 'Gölge Avcı', d: 'Karanlıkta 2 kat hasar.' }, b: { ad: 'Gece Gözü', d: 'Yanındaki dinoların menzili %30 artar.' } },
  allo: { a: { ad: 'Kemik Ezici', d: 'Bosslara +%60 hasar; kanama saniyede 20.' }, b: { ad: 'Sürü Avcısı', d: 'Her ısırık 3 hayvana yayılır.' } },
  micro: { a: { ad: 'Gök Avcıları', d: 'Uçanlara 4 kat hasar.' }, b: { ad: 'Büyük Sürü', d: 'Aynı anda 6 hedef.' } },
  quetz: { a: { ad: 'Gök Avcısı', d: 'Uçanlara 4 kat hasar.' }, b: { ad: 'Uzun Yolculuk', d: 'Kapış 3 sn\'de bir; hayvanı 220 birim geriye taşır.' } },
  mosa: { a: { ad: 'Leviathan', d: '150 cana kadar deniz hayvanını tek ısırıkta yutar; bosslara 2 kat hasar.' }, b: { ad: 'Gelgit Dalgası', d: '10 sn\'de bir dalga: sudakileri geri iter ve yavaşlatır, kıyıdakileri yavaşlatır.' } },
};
const SPECCOL = { a: 0xff8a2a, b: 0xa070ff };
const specCost = (t) => DINOS[t].maliyet * 2;
const canSpec = (d) => LV.spec !== false && d.level === 3 && !hrule().maxLv && SPEC[d.type];
const SPECICON = { giga: { a: '👑', b: '📣' }, bary: { a: '🐊', b: '🪝' }, troo: { a: '🌑', b: '👁️' }, allo: { a: '🦴', b: '🐺' }, micro: { a: '🎯', b: '👥' }, quetz: { a: '🎯', b: '🪂' }, para: { a: '📯', b: '💤' }, ankylo: { a: '🧱', b: '💥' }, theri: { a: '✂️', b: '🌪️' }, carno: { a: '🐂', b: '🔥' }, spino: { a: '👑', b: '⛵' }, dilo: { a: '☠️', b: '☁️' }, trex: { a: '👑', b: '📣' }, pachy: { a: '⛑️', b: '🎳' }, brachio: { a: '🦒', b: '🌑' }, compy: { a: '🛡️', b: '🧪' }, raptor: { a: '🎯', b: '👥' }, stego: { a: '🌵', b: '🌪️' }, trike: { a: '💥', b: '🐂' }, ptera: { a: '🎯', b: '🌬️' }, mosa: { a: '👑', b: '🌊' } };
function specVisual(d) { // Raptor Çetesi: yanında ikinci raptor
  if (d.type === 'raptor' && d.spec === 'b' && !d.buddy) {
    const b = new DinoRig.PhaserRig(scene, (d.x - 22) * U, (d.fy + 6) * U, RIGDATA.dino_raptor, tex('dino_raptor'), ATL.dino_raptor, d.sc * 0.8).play('idle');
    b.container.setDepth(d.rig.container.depth + 1); b.rig.time = 0.3; d.buddy = b; d.buddyOff = { x: -22, y: 6, bob: 0, k: 0.8 };
    b.on('complete', (n) => { if (n === 'attack') b.play('idle', true); });
  }
}
const upg = () => UPG[LV.upg || 'strong']; // tüm bölümler güçlü yükseltme (İstanbul denemesi beğenildi)
function dstats(d, lv = d.level) {
  const def = DINOS[d.type], i = lv - 1, u = d.type === 'raptor' ? { ...UPG.old, range: upg().range } : upg(); // Raptor'un Çift Pençe'si zaten hasarı ikiye katlar
  let range = def.menzil * d.slot.rangeMul;
  if (d.type === 'stego' && lv >= 2) range *= 1.25;
  if (d.type === 'mosa' && lv >= 2) range = 200 * d.slot.rangeMul;
  const sp = lv >= 4 ? d.spec : '', rr = d.type === 'raptor' && sp === 'a' ? 1.25 : 1, rt = 1;
  if (d.type === 'brachio' && sp === 'a') range = 260 * d.slot.rangeMul / u.range[i]; // Uzun Boyun
  if (famHas('sky', d.type) || (d.type === 'para' && famHas('giant', 'para'))) range *= 1.15;
  const dark = d.type === 'troo' && G && (G.night || LV.cave); if (dark) range *= lv >= 2 ? 1.6 : 1.4;
  return { dmg: def.hasar * u.dmg[i] * (famHas('carn', d.type) ? 1.1 : 1) * (dark ? (sp === 'a' ? 2 : 1.4) : 1), rate: +(def.atisAraligi * u.rate[i] * rt).toFixed(2), range: range * u.range[i] * rr * (G && G.stormT > 0 ? LV.storm.mul || 0.75 : 1) * (d.glowT > 0 ? 1.3 : 1), aoe: d.type === 'brachio' ? (sp === 'b' ? 140 : lv >= 2 ? 110 : 80) * (famHas('giant', 'brachio') ? 1.15 : 1) : 0 };
}
const compyHp = (lv, sp) => (lv >= 4 ? (sp === 'a' ? 280 : 190) : (upg().chp || COMPY.hp)[lv - 1]) * (famHas('giant', 'compy') ? 1.15 : 1), compyDmg = (lv) => lv >= 4 ? 20 : (upg().cdmg || COMPY.dmg)[lv - 1];
function pickTargets(d, n, not) { const st = dstats(d); return inRange(d, st.range).filter((e) => e !== not).sort((a, b) => (b.def.fly ? 1 : 0) - (a.def.fly ? 1 : 0) || (b.s / b.route.len) - (a.s / a.route.len)).slice(0, n); }
function inRange(d, r, x = d.x, y = d.y) { return G.enemies.filter((e) => targetable(e) && canHit(d, e) && Math.hypot(e.x - x, e.y - y) <= r); }
function pickTarget(d, list) {
  if (!list.length) return null;
  const key = { ilk: (e) => e.route.len - e.s, guclu: (e) => -e.hp, hizli: (e) => -e.speed, yakin: (e) => Math.hypot(e.x - d.x, e.y - d.y) }[d.mode];
  return list.reduce((p, q) => (key(q) < key(p) ? q : p));
}
function fits(slot, type) {
  const k = DINOS[type].slot;
  if (k === 'amfibi') return slot.kind !== 'roof'; // Spinosaurus: kara, büyük ya da su yuvası
  if (slot.kind === 'roof') return k === 'cati';
  if (slot.kind === 'water') return k === 'su';
  if (k === 'cati' || k === 'su') return false;
  return true;
}
function place(slot, type) {
  const hr = hrule(); if (hr.ban === type) return false;
  if (hr.max && G.dinos.length >= hr.max) { toast(LANG === 'en' ? `Heroic rule: max ${hr.max} dinos` : `Kahramanlık kuralı: en çok ${hr.max} dino`); return false; }
  const def = DINOS[type]; if (G.amber < def.maliyet || slot.dino || slot.locked || slot.hot > 0 || !fits(slot, type)) return false;
  G.amber -= def.maliyet;
  const big = slot.kind === 'big' && type !== 'brachio', sc = DSCALE[type] * (big ? 1.15 : 1);
  const fy = FLYD(type) ? slot.y + 14 : type === 'mosa' ? slot.y + 4 : slot.y + 8;
  const rk = type === 'compy' ? 'prop_in' : 'dino_' + type;
  const rig = new DinoRig.PhaserRig(scene, slot.x * U, fy * U, RIGDATA[rk], type === 'compy' ? tex(rk) : skinTex(rk, type), ATL[rk], sc).play('idle');
  rig.rig.time = Math.random();
  const d = { type, slot, x: slot.x, y: slot.y, fy, sc, level: 1, cd: 0.3, rig, busy: false, target: null, mode: { trex: 'guclu', ptera: 'hizli', quetz: 'ilk', micro: 'hizli', trike: 'guclu', carno: 'hizli', ankylo: 'guclu' }[type] || 'ilk',
    spent: def.maliyet, roar: 8, charge: 12, quake: 20, aww: 0, face: 1, sc0: sc, gear: [], popX: 1, popY: 1, deco: null, buddy: null };
  rig.on('hit', () => strike(d));
  rig.on('complete', (n) => { if (n === 'attack') { d.busy = false; d.rig.play('idle', true); } });
  slot.dino = d; G.dinos.push(d); G.placed++; dressDino(d);
  { const ts = new Set((STATS.types || '').split(',').filter(Boolean)); if (!ts.has(type)) { ts.add(type); STATS.types = [...ts].join(','); } STATS.army = Math.max(STATS.army || 0, G.dinos.length); }
  if (type === 'compy') initCompy(d);
  rig.container.y -= 60; rig.container.setAlpha(0);
  scene.tweens.add({ targets: rig.container, y: '+=60', alpha: 1, duration: 260, ease: 'Bounce.Out', onComplete: () => ring(slot.x, slot.y + 6, 30, 0xd9c9a3) });
  if (type === 'brachio') scene.cameras.main.shake(200, 0.006);
  sfx('place', type); drawSlots();
  if (LINES[type] && Math.random() < 0.35) setTimeout(() => G.dinos.includes(d) && say(d.x, d.y, LINES[type], { h: type === 'brachio' ? 90 : 64 }), 350);
  return true;
}
