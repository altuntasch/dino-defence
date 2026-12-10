// js/input.js: Dokunma: haritaya dokunulduğunda ne olacağı.
// ===================================================================== dokunma
function onTap(p) {
  if (!G.running || G.paused || G.over) return;
  const x = p.worldX / U, y = p.worldY / U;
  if (G.aiming) return castMeteor(x, y);
  if (!G.rallyPick && !(G.hero && G.hero.sel)) { // düşmana dokun: bilgi kartı (yuva ya da Yuva Bekçisi daha yakınsa onlar seçilir)
    let ed = 22, en = null; for (const e of G.enemies) { if (!targetable(e)) continue; const k = Math.hypot(x - e.x, y - (e.y - 10)); if (k < ed) { ed = k; en = e; } }
    const sd = Math.min(...G.slots.map((s) => Math.hypot(x - s.x, y - s.y))), h = G.hero, hd = h && !h.dead ? Math.hypot((x - h.x) * 0.8, y - (h.y - 16)) : 1e9;
    if (en && sd > ed && hd > ed) { enemyInfo(en); return; }
  }
  if (heroTap(x, y)) return;
  if (G.rallyPick) { const d = G.rallyPick, p = rallyNear(d, x, y); G.rallyPick = null; scene.rangeG.clear(); if (!p) return toast('Menzilde yol yok'); d.rally = { x: p.x, y: p.y }; d.units.forEach(freeUnit); ring(p.x, p.y, 18, 0x7cc05a); popText(p.x, p.y - 30, '📍', '#fffaf0', 26); sfx('whistle'); return; }
  if (LV.log && !G.logCleared && Math.hypot(x - LV.log.x, y - LV.log.y) < 40) return clearLog();
  for (const t of G.traffic) if (Math.hypot(x - t.ix, y - t.iy) < (t.kind === 'barrier' || t.kind === 'painting' || t.kind === 'avalanche' ? 32 : 26)) return trafficTap(t);
  if (LV.stable && Math.hypot(x - LV.stable.x, y - LV.stable.y) < 34) return stableTap();
  for (const f of G.fruits) if (Math.hypot(x - f.x, y - f.y) < 26) {
    if (f.t > 0) return toast(LV.fruitKind === 'simit' ? `Simitler ${Math.ceil(f.t)} sn sonra fırından çıkar` : LV.fruitKind === 'dondurma' ? `Dondurmalar ${Math.ceil(f.t)} sn sonra hazır` : `Meyveler ${Math.ceil(f.t)} sn sonra olgunlaşır`);
    f.t = 60; G.amber += 15; popText(f.x, f.y - 30, '+15 🟠', '#ffd34a', 26); sfx('coin'); drawFruits(); updateUI(); return;
  }
  let hit = null, bd = 30;
  for (const s of G.slots) { const dd = Math.hypot(x - s.x, y - s.y); if (!s.locked && dd < bd) { bd = dd; hit = s; } }
  if (hit && !hit.dino && hit.hot > 0) return toast('Bu yuva lavla kızgın! Birkaç saniye bekle.');
  if (hit) { if (G.sel !== hit) G.specPick = null; G.sel = hit; G.pick = null; openSheet(); hideHint(); } else closeSheet();
  drawSlots();
}
function clearLog() {
  const L = LV.log;
  if (G.amber < L.cost) return toast(`Ağacı kaldırmak için ${L.cost} 🟠 gerekli`);
  G.amber -= L.cost; G.logCleared = true; scene.logTag.destroy(); sfx('thud');
  scene.tweens.add({ targets: scene.log, x: '+=120', y: '-=50', angle: 200, alpha: 0, duration: 700, ease: 'Cubic.In', onComplete: () => scene.log.destroy() });
  const s = G.slots.find((q) => q.locked); s.locked = false; drawSlots(); ring(s.x, s.y, 40, 0xffd34a);
  toast('★ Büyük yuva açıldı: buradaki dino 2× menzil kazanır!', 3500); updateUI();
}

