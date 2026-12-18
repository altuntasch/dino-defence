// js/ui.js: Arayüz: dino kartı, menü, yol göstergesi, hayvan bilgi kartı, öğretici, dalga düğmesi.
// ===================================================================== arayüz
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function openSheet() {
  const s = G.sel, sh = $('sheet'); sh.classList.add('open'); requestAnimationFrame(placeToast);
  if (!s.dino) {
    const list = LV.dinos.filter((k) => fits(s, k) && hrule().ban !== k);
    sh.innerHTML = list.map((k) => { const d = DINOS[k];
      return `<button class="btn card ${G.pick === k ? 'sel' : ''} ${G.amber < d.maliyet ? 'no' : ''}" data-d="${k}"><img alt="" src="${ASSETS.thumbs['dino_' + k]}"><b>${esc(k === 'pachy' ? 'Pachy' : d.ad)}</b><span class="c">🟠 ${d.maliyet}</span>${G.pick === k ? `<span>${tt('Tekrar dokun: koy')}</span>` : `<span>${esc(d.rol.split('(')[0])}</span>`}${(() => { const gv = goodVs(k).slice(0, 4); return gv.length ? `<span class="vs">✓ ${gv.map(eThumb).join('')}</span>` : ''; })()}</button>`; }).join('')
      + (s.kind === 'roof' || s.kind === 'water' ? `<span style="align-self:center;font-size:.7em;max-width:8em;line-height:1.1">${s.kind === 'water' ? tt('Suya yalnız Mosasaurus konur') : LANG === 'en' ? (s.name ? `${s.name}: flying dinos only; range ×${s.rangeMul}` : 'Flying dinos only') : s.name ? `${s.name}: yalnız uçan dino; menzil ×${String(s.rangeMul).replace('.', ',')}` : (LV.roofName || 'Çatıya') + ' yalnız uçan dino konur'}</span>` : '')
      + '<button class="btn" data-close aria-label="Kapat">✕</button>';
  } else {
    const d = s.dino, def = DINOS[d.type], can = d.level < (hrule().maxLv || 3), cost = can ? upCost(d.type, d.level) : 0, EN = LANG === 'en';
    const gv = goodVs(d.type).slice(0, 5), sp = canSpec(d), pick = G.specPick;
    // sade kart: ad + 3 etiket + bu bölümde iyi geldiği hayvanlar; düğmeler kısa
    sh.innerHTML = `<div class="dm"><img alt="" class="dmt" src="${ASSETS.thumbs['dino_' + d.type]}"><div class="dmi"><b>${esc(d.type === 'pachy' ? 'Pachy' : def.ad)} <small>${EN ? 'Lv' : 'Sv'} ${d.level}${d.level >= 4 ? ' ' + SPECICON[d.type][d.spec] : ''}</small></b>
      ${d.type === 'compy' ? '' : (() => { const st = dstats(d); return `<span class="pw">⚔ ${Math.round(st.dmg)} <small>${EN ? 'per hit' : 'vuruş'}</small> · 💪 ${Math.round(st.dmg / st.rate)}<small>/${EN ? 's' : 'sn'}</small></span>`; })()}
      <div class="traits">${(TRAITS[d.type] || []).slice(0, sp ? 2 : 3).map((x) => `<span>${esc(tt(x))}</span>`).join('')}</div>
      ${gv.length ? `<div class="vs">✓ ${gv.map(eThumb).join('')}</div>` : ''}</div></div>
      ${can ? `<button class="btn hot up" data-up ${G.amber < cost ? 'disabled' : ''}>⬆ 🟠 ${cost}<small>${nextGain(d).split(' · ')[0]}</small></button>`
        : sp ? ['a', 'b'].map((k) => `<button class="btn spec sc ${k} ${pick === k ? 'sel' : ''}" data-spec="${k}" ${G.amber < specCost(d.type) ? 'disabled' : ''}><b>${SPECICON[d.type][k]} ${esc(tt(SPEC[d.type][k].ad))}</b><small>${pick === k ? esc(tt(SPEC[d.type][k].d)) : tt(SPECTAG[k])}</small><em>${pick === k ? tt('Tekrar dokun: al') : '🟠 ' + specCost(d.type)}</em></button>`).join('') : ''}
      ${d.type === 'compy' ? `<button class="btn sm" data-rally>📍</button>` : ''}<button class="btn sm" data-sell>${EN ? 'Sell' : 'Sat'}<small>+${Math.round(d.spent * (hasPerk('sell') ? 0.9 : 0.7))}</small></button><button class="btn sm" data-close aria-label="Kapat">✕</button>`;
  }
}
function nextGain(d) { // yükseltmenin sayısal kazancı: "⚔ 8→12 · ⏱ 0,6→0,53 sn"
  if (d.type === 'compy') return `❤ ${compyHp(d.level)}→${compyHp(d.level + 1)} · ⚔ ${Math.round(compyDmg(d.level))}→${Math.round(compyDmg(d.level + 1))}`;
  const a = dstats(d), b = dstats(d, d.level + 1);
  return `⚔ ${Math.round(a.dmg)}→${Math.round(b.dmg)}` + (b.rate < a.rate ? ` · ⏱ ${a.rate}→${b.rate}s` : '') + (Math.round(b.range) > Math.round(a.range) ? ` · 📏 ${Math.round(a.range)}→${Math.round(b.range)}` : '');
}
function closeSheet() { if (!G) return; G.sel = null; G.pick = null; G.specPick = null; $('sheet').classList.remove('open'); placeToast(); if (scene && scene.slotG) drawSlots(); }
$('sheet').addEventListener('click', (ev) => {
  const b = ev.target.closest('button'); if (!b || !G.sel) return;
  if (b.hasAttribute('data-close')) return closeSheet();
  if (b.dataset.d) {
    const k = b.dataset.d;
    if (G.pick === k) { if (G.amber < DINOS[k].maliyet) return toast('Yeterli kehribar yok'); place(G.sel, k); closeSheet(); return; }
    G.pick = k; openSheet(); drawRange(); return;
  }
  const d = G.sel.dino; if (!d) return;
  if (b.dataset.spec) { const k = b.dataset.spec;
    if (G.specPick !== k) { G.specPick = k; openSheet(); return; }
    const c = specCost(d.type); if (G.amber < c || !canSpec(d)) return; G.amber -= c; d.spent += c; d.spec = k; G.specPick = null;
    if (d.type === 'ptera' && k === 'a') d.mode = 'guclu'; levelUp(d); openSheet(); drawRange(); updateUI(); return; }
  if (b.hasAttribute('data-up')) { const c = upCost(d.type, d.level); if (G.amber < c || d.level >= (hrule().maxLv || 3)) return; G.amber -= c; d.spent += c; levelUp(d); openSheet(); drawRange(); }
  if (b.hasAttribute('data-rally')) { G.rallyPick = d; closeSheet(); toast('📍 Yolda, inin menzili içinde bir yere dokun'); G.rallyRange = d; drawRallyRange(d); return; }
  if (b.hasAttribute('data-mode')) { const ks = Object.keys(MODES); d.mode = ks[(ks.indexOf(d.mode) + 1) % ks.length]; openSheet(); }
  if (b.hasAttribute('data-sell')) { G.amber += Math.round(d.spent * (hasPerk('sell') ? 0.9 : 0.7)); killGear(d); d.rig.container.destroy(); G.dinos = G.dinos.filter((q) => q !== d); G.sel.dino = null; poof(d.x, d.y); sfx('coin'); closeSheet(); }
  updateUI();
});
// ---- başlangıç menüsü sahnesi: kükreyen T-Rex, üstüne koşan hayvanları savurur
function menuShow(S) {
  if (S.slotG) S.slotG.setVisible(false); if (S.logTag) S.logTag.setVisible(false);
  const X = OFFX(), tx = W * 0.6, ty = 600;
  const sh = S.add.graphics().setDepth(ty - 1); sh.fillStyle(0x000000, 0.25).fillEllipse(tx, ty + 6, 300, 60);
  const rex = new DinoRig.PhaserRig(S, tx, ty, RIGDATA.dino_trex, tex('dino_trex'), ATL.dino_trex, 1.05).play('idle');
  rex.container.setDepth(ty); rex.on('complete', (n) => { if (n === 'attack') rex.play('idle', true); });
  const KINDS = ['tavuk', 'koyun', 'dana', 'kuzu', 'hindi', 'bizon', 'horoz', 'antilop'], mobs = [];
  let warmers = KINDS.map((k) => { const key = 'enemy_' + k, r = new DinoRig.PhaserRig(S, tx, ty, RIGDATA[key], tex(key), ATL[key], 0.3).play('walk'); r.container.setAlpha(0.003).setDepth(1); return r; }); // ilk çizim maliyeti görünmezken ödensin
  let t = 0, next = 0.3, roarT = 4;
  return (dt) => {
    t += dt; next -= dt; roarT -= dt; rex.update(dt);
    if (warmers) { warmers.forEach((r) => r.container.destroy()); warmers = null; }
    if (roarT <= 0) { roarT = 7 + Math.random() * 4; rex.play('attack', false); S.cameras.main.shake(200, 0.004); }
    if (next <= 0 && mobs.length < 7) {
      next = 0.7 + Math.random() * 0.9; const k = KINDS[Math.floor(Math.random() * KINDS.length)], key = 'enemy_' + k, sc = ESCALE[k] * 1.5;
      const y = ty - 30 + Math.random() * 80, r = new DinoRig.PhaserRig(S, W + X + 80, y, RIGDATA[key], tex(key), ATL[key], sc).play('walk');
      r.container.setDepth(y).setScale(sc, sc); mobs.push({ r, x: W + X + 80, y, v: 140 + Math.random() * 90, fly: 0, sc });
    }
    for (const m of mobs) {
      m.r.update(dt);
      if (m.fly) { m.fly += dt; m.x += m.vx * dt; m.y += m.vy * dt; m.vy += 1400 * dt; m.r.container.angle += m.spin * dt; m.r.container.setAlpha(Math.max(0, 1 - m.fly / 1.4)); }
      else { m.x -= m.v * dt; if (m.x < tx + 190) { m.fly = 0.01; m.vx = 300 + Math.random() * 300; m.vy = -900 - Math.random() * 300; m.spin = 500 + Math.random() * 500; rex.play('attack', false);
        fxBite(m.x / U, m.y / U - 20); if (Math.random() < 0.5) popText(m.x / U, m.y / U - 60, ['CHOMP!', 'GULP!', 'ROOOAR!'][Math.floor(Math.random() * 3)], '#ffd34a', 30); } }
      m.r.container.setPosition(m.x, m.y);
    }
    for (const m of mobs.filter((q) => q.fly > 1.4)) { m.r.container.destroy(); mobs.splice(mobs.indexOf(m), 1); }
  };
}
// ---- yol göstergesi: dalga öncesi akan oklar; grup gelmeden 3 sn önce girişte uyarı (sudan gelenler de habersiz çıkmasın)
const WATERY = (type) => { const d = ENEM[type]; return !!(d && (d.swim || d.raft)); }, AIRY = (type) => !!(ENEM[type] && ENEM[type].fly);
function updateGuides(dt) {
  const S = scene; if (!S || !S.sys || !G) return;
  if (!S.guideG) { S.guideG = S.add.graphics().setDepth(3); S.guideMk = {}; }
  const g = S.guideG; g.clear(); G.guideT = (G.guideT || 0) + dt;
  const n = nextWave(), active = {}; // rota -> { full, water, air, soon, cnt: {tür: sayı} }
  const put = (rt, type, k, full, soon) => { const a = active[rt] || (active[rt] = { full: false, water: false, cnt: {} }); a.full = a.full || full; a.soon = a.soon || !!soon; a.water = a.water || WATERY(type); a.air = a.air || AIRY(type); a.cnt[type] = (a.cnt[type] || 0) + k; };
  const first = n === G.waves[0]; // tüm yol boyunca akan oklar yalnız ilk dalgadan önce; sonra yalnız girişte kısa bir iz (harita sade kalsın)
  if (n && !G.enemies.some((e) => !e.gone)) for (const gr of n.groups) put(gr[1], gr[0], gr[2] || 1, first);
  if (S.slotG) { const mc = Math.min(...LV.dinos.map((t) => DINOS[t].maliyet)); S.slotG.setAlpha(G.sel || G.amber >= mc ? 1 : 0.45); } // param yetmiyorsa boş yuvalar soluk
  for (const q of G.queue) { if (q.t - G.time > 3) break; put(q.route, q.type, 1, false, true); }
  const marks = {}; // aynı yerden başlayan rotalar tek rozette birleşir
  for (const [k, a] of Object.entries(active)) {
    const r = ROUTES[k]; if (!r) continue;
    const s0 = r.lead || 0, s1 = a.full ? r.len : Math.min(r.len, s0 + 130), col = a.air ? 0xffffff : a.water ? 0x7fd0f5 : 0xffd34a, step = 38, ph = (G.guideT * 45) % step;
    for (let s = s0 + ph; s < s1; s += step) { // akan V okları
      const p = posAt(r, s), q = posAt(r, s + 3), ang = Math.atan2(q.y - p.y, q.x - p.x), fade = a.full ? 0.36 : 0.7 * (1 - (s - s0) / 130);
      const c = Math.cos(ang), sn = Math.sin(ang), x = p.x * U, y = p.y * U, L = 10;
      g.lineStyle(7, 0x2a1a12, fade * 0.45).beginPath().moveTo(x - c * L - sn * L, y - sn * L + c * L).lineTo(x, y).lineTo(x - c * L + sn * L, y - sn * L - c * L).strokePath();
      g.lineStyle(4, col, fade).beginPath().moveTo(x - c * L - sn * L, y - sn * L + c * L).lineTo(x, y).lineTo(x - c * L + sn * L, y - sn * L - c * L).strokePath();
    }
    const e0 = posAt(r, s0 + 8), e1 = posAt(r, s0 + 40), key = Math.round(e0.x / 30) + ',' + Math.round(e0.y / 30);
    const m = marks[key] || (marks[key] = { x: e0.x, y: e0.y, ang: Math.atan2(e1.y - e0.y, e1.x - e0.x), air: false, water: false, soon: false, cnt: {} });
    m.air = m.air || a.air; m.water = m.water || a.water; m.soon = m.soon || a.soon; for (const [t, c] of Object.entries(a.cnt)) m.cnt[t] = (m.cnt[t] || 0) + c;
  }
  for (const k of Object.keys(S.guideMk)) if (!marks[k]) S.guideMk[k].setVisible(false);
  if (Object.keys(marks).length && LV.id >= 2 && store.get('dd-gtip') !== '1' && typeof tip === 'function') { store.set('dd-gtip', '1'); tip(tt('Kenardaki kartlar hayvanların nereden geleceğini gösterir: resim ne geldiğini, sayı kaç tane olduğunu söyler. Turuncu kara, mavi su, açık mavi hava.'), 5200); }
  firstSee(g);
  { const on = PLAT.canReward && !G.adBonus && !G.over && G.waves[0] && !G.waves[0].started; if (on !== G.adBtn) { G.adBtn = on; $('b-adbonus').style.display = on ? '' : 'none'; } } // dalga başlamadan: ödüllü +100 kehribar
  const placed = [];
  for (const [k, m] of Object.entries(marks)) { const mk = guideBadge(S, k, m); // üst üste binen rozetler aşağı kayar
    for (let i = 0; i < 4; i++) { const hit = placed.find((o) => Math.abs(o.x - mk.x) < (o.sw + mk.sw) / 2 + 4 && Math.abs(o.y - mk.y) < (o.sh + mk.sh) / 2 + 4); if (!hit) break; mk.y = hit.y + (hit.sh + mk.sh) / 2 + 6; }
    placed.push(mk); }
}
// ilk kez görülen yuva türü ve dokunma nesnesi: bölümün ilk 9 sn'sinde nabız atan halka + kısa etiket (bir kez)
const FS_SLOT = { water: 'Su yuvası: suda yüzen dinolar', roof: 'Çatı yuvası: uçan dinolar', big: 'Büyük yuva: iri dinolar' };
const FS_PROP = { stop: 'Dokun: hayvanları durdurur', hit: 'Dokun: hayvanlara vurur', push: 'Dokun: geri iter', slow: 'Dokun: yavaşlatır', light: 'Dokun: yolu aydınlatır' };
function firstSee(g) {
  const S = scene; if (!G || G.time > 9) { if (S.fsTx) { S.fsTx.forEach((t) => t.destroy()); S.fsTx = null; } return; }
  if (!S.fsTx) { S.fsTx = []; const seen = new Set((store.get('dd-seen-mech') || '').split(',').filter(Boolean)), show = [];
    for (const k of Object.keys(FS_SLOT)) { const sl = G.slots.filter((q) => q.kind === k && !q.locked); if (sl.length && !seen.has(k)) show.push([k, FS_SLOT[k], sl.map((q) => [q.x, q.y])]); }
    for (const c of Object.keys(FS_PROP)) { const ts = G.traffic.filter((t) => TCAT[t.kind || 'light'] === c); if (ts.length && !seen.has(c)) show.push([c, FS_PROP[c], ts.map((t) => [t.ix, t.iy])]); }
    S.fsShow = show; show.forEach(([k]) => seen.add(k)); if (show.length) store.set('dd-seen-mech', [...seen].join(','));
    for (const [, txt, pts] of show) { const [x, y] = pts[0];
      const t = S.add.text(x * U, (y + 24) * U, tt(txt), { fontFamily: '"Baloo 2", sans-serif', fontSize: '20px', fontStyle: '800', color: '#fffaf0', backgroundColor: '#2a1a12dd', padding: { x: 10, y: 4 } }).setOrigin(0.5, 0).setDepth(9600);
      if (t.y + t.height > 560) t.y = (y - 24) * U - t.height; /* altta düğmelerin arkasında kalmasın: yuvanın üstüne */
      t.x = Math.max(t.width / 2 + 8, Math.min(W - t.width / 2 - 8, t.x)); t.y = Math.max(100, t.y);
      for (let i = 0; i < 5; i++) { const o = S.fsTx.find((q) => Math.abs(q.x - t.x) < (q.width + t.width) / 2 + 6 && Math.abs(q.y - t.y) < (q.height + t.height) / 2 + 4); if (!o) break; t.y = o.y + (t.y >= o.y ? 1 : -1) * (o.height + 6); }
      S.fsTx.push(t); } }
  const now = G.time, a = Math.min(1, (9 - now) / 1.5);
  for (const [, , pts] of S.fsShow || []) for (const [x, y] of pts) { const k = (now * 0.9) % 1;
    g.lineStyle(5, 0xffffff, 0.9 * (1 - k) * a).strokeCircle(x * U, y * U, 30 + 40 * k); g.lineStyle(4, 0xffd34a, 0.8 * a).strokeCircle(x * U, y * U, 30); }
  for (const t of S.fsTx) t.setAlpha(a);
}
// giriş rozeti: "buradan ne geliyor" — hayvanın resmi + sayısı, türe göre renk (kara turuncu, hava açık mavi, su mavi), yola doğru ok; 3 sn kala nabız atar
function guideBadge(S, k, m) {
  const types = Object.entries(m.cnt).sort((p, q) => q[1] - p[1]), show = types.slice(0, 2), more = types.length - show.length;
  const sig = types.map(([t, c]) => t + c).join('|') + (m.air ? 'A' : m.water ? 'W' : 'L') + more;
  const col = m.air ? 0x8fd8ff : m.water ? 0x2f8fd8 : 0xf08a2a;
  let mk = S.guideMk[k];
  if (!mk) { mk = S.guideMk[k] = S.add.container(0, 0).setDepth(9500); mk.bg = S.add.graphics(); mk.add(mk.bg); mk.items = []; }
  if (mk.sig !== sig) { mk.sig = sig;
    for (const it of mk.items) it.destroy(); mk.items = [];
    const parts = []; let w = 0; const IH = 30, GAP = 4;
    for (const [t, c] of show) { const d = ENEM[t], key = 'th_enemy_' + (d.sprite || t);
      const im = !d.raft && S.textures.exists(key) ? S.add.image(0, 0, key) : S.add.text(0, 0, t === 'roket' ? '🚀' : '⛵', { fontSize: '22px' }).setOrigin(0.5);
      if (im.setDisplaySize && im.type === 'Image') { const sc = IH / Math.max(im.height, im.width * 0.8); im.setScale(sc); if (d.tint) im.setTint(d.tint); }
      const tx = S.add.text(0, 0, '×' + c, { fontFamily: '"Baloo 2", sans-serif', fontSize: '19px', fontStyle: '800', color: '#2a1a12' }).setOrigin(0, 0.5);
      parts.push([im, tx]); w += im.displayWidth + tx.width + 2 + GAP; }
    if (more) { const tx = S.add.text(0, 0, '+' + more, { fontFamily: '"Baloo 2", sans-serif', fontSize: '18px', fontStyle: '800', color: '#2a1a12' }).setOrigin(0, 0.5); parts.push([null, tx]); w += tx.width + GAP; }
    const icon = S.add.text(0, 0, m.air ? '🪽' : m.water ? '🌊' : '', { fontSize: '13px' }).setOrigin(0.5); if (icon.text) w += 14;
    w = Math.max(48, w + 10); const h = 38; mk.bw = w; mk.bh = h;
    let x = -w / 2 + 6; if (icon.text) { icon.setPosition(x + 6, 0); x += 14; }
    for (const [im, tx] of parts) { if (im) { im.setPosition(x + im.displayWidth / 2, 0); x += im.displayWidth + 2; } tx.setPosition(x, 2); x += tx.width + GAP; }
    mk.items = [icon, ...parts.flat().filter(Boolean)]; mk.add(mk.items);
    mk.bg.clear().fillStyle(0x2a1a12, 0.35).fillRoundedRect(-w / 2 + 2, -h / 2 + 3, w, h, 10).fillStyle(0xfff6e0, 0.95).fillRoundedRect(-w / 2, -h / 2, w, h, 10).lineStyle(3, col, 1).strokeRoundedRect(-w / 2, -h / 2, w, h, 10);
    const ca = Math.cos(m.ang), sa = Math.sin(m.ang), R = Math.min(w, h) / 2 + 6; // yola doğru küçük ok
    mk.arrow = mk.arrow || S.add.graphics(); mk.add(mk.arrow); mk.arrow.clear().fillStyle(col, 1).lineStyle(2, 0x2a1a12, 1);
    const ax = ca * (Math.abs(ca) > 0.5 ? w / 2 + 4 : 0), ay = sa * (Math.abs(sa) > 0.5 ? h / 2 + 4 : 0), L = 8;
    mk.arrow.beginPath().moveTo(ax + ca * L, ay + sa * L).lineTo(ax - sa * L * 0.8, ay + ca * L * 0.8).lineTo(ax + sa * L * 0.8, ay - ca * L * 0.8).closePath().fillPath().strokePath(); void R;
  }
  const zs = Math.max(1, 24 / (38 * (MAPK || 1))); mk.sw = mk.bw * zs; mk.sh = mk.bh * zs; // küçük ekranda (dik telefon) okunacak kadar
  const hw = mk.sw / 2 / U + 4, hh = mk.sh / 2 / U + 4, ex = Math.max(hw, Math.min(640 - hw, m.x)), ey = Math.max((document.body.classList.contains('portrait') ? 6 : 50) + hh, Math.min(300 - hh, m.y)); // üst çubuğun ve düğmelerin arkasında kalmasın
  const pulse = m.soon ? 1 + 0.1 * Math.sin(G.guideT * 8) : 1;
  mk.setVisible(true).setPosition(ex * U, ey * U).setScale(pulse * zs); return mk;
}
// ---- düşman bilgi kartı
const COUNTER = { ayi: ['giga', 'trex', 'trike'], boga: ['ankylo', 'trike', 'giga'], kemikboga: ['trike', 'giga', 'ankylo'], devayi: ['giga', 'trex', 'trike'], lavayi: ['giga', 'trike', 'trex'], kralboga: ['giga', 'trike', 'trex', 'ankylo'], timsah: ['bary', 'mosa', 'spino'], kopekbaligi: ['mosa', 'bary', 'spino'], devtimsah: ['bary', 'mosa', 'trike'], kaptankb: ['mosa', 'bary', 'spino'], baykus: ['micro', 'dilo', 'quetz', 'troo'], kurt: ['allo', 'stego', 'theri', 'raptor'], coban: ['raptor', 'carno', 'allo'], kurtreis: ['allo', 'trex', 'trike'], devcoban: ['trike', 'trex', 'allo'], altinkartal: ['micro', 'dilo', 'quetz', 'ptera'], domuz: ['theri', 'trike', 'trex'], yabandomuz: ['trike', 'trex', 'theri'], ucankeci: ['quetz', 'dilo', 'raptor', 'ptera', 'micro'], bulutkoc: ['stego', 'trike'], yarasa: ['dilo', 'quetz', 'raptor', 'micro'], kaplumbaga: ['stego', 'trike', 'trex'], okuz: ['trike', 'ankylo', 'trex'], ocakbizon: ['trike', 'trex', 'ankylo'], balon: ['dilo', 'raptor', 'ptera', 'micro'], balonkoc: ['stego', 'trike'], marti: ['dilo', 'raptor', 'ptera', 'micro'], liman: ['spino', 'mosa'], borsa: ['ankylo', 'trike'], kapibara: ['theri', 'raptor'], ormanmanda: ['theri', 'trike'], rengeyigi: ['carno', 'ankylo'], misk: ['stego', 'trike'], deve: ['trex', 'trike', 'spino'], tilki: ['raptor', 'ptera', 'spino'], kartal: ['dilo', 'raptor', 'ptera', 'micro'], guvercin: ['dilo', 'raptor', 'ptera', 'micro'], firavun: ['stego', 'trike'], karnaval: ['trike', 'trex'], feluka: ['spino', 'mosa'], gondol: ['mosa', 'spino'], tavuk: ['raptor', 'stego', 'compy'], horoz: ['raptor', 'trex', 'ptera'], hindi: ['trex', 'raptor'], koyun: ['stego', 'theri'], kuzu: ['stego', 'brachio', 'compy', 'theri'], dana: ['trike', 'trex', 'ankylo'],
  antilop: ['ptera', 'raptor', 'carno'], bizon: ['trike', 'trex', 'ankylo'], ordek: ['mosa', 'raptor', 'ptera', 'spino'], sal: ['mosa', 'spino'], feribot: ['mosa', 'spino'], kaptan: ['trike', 'trex'], devhoroz: ['trex'],
  rodeo: ['trike', 'trex'], tiftik: ['stego', 'theri'], devkeci: ['stego', 'trike'], vapur: ['mosa', 'spino'], manda: ['mosa', 'trike', 'spino'], kayik: ['mosa', 'spino'], koc: ['stego', 'trike'],
  devordek: ['mosa', 'spino'], pedalo: ['mosa', 'spino'], dagkeci: ['ptera', 'raptor', 'carno'], yak: ['stego', 'trike'], sovalye: ['trike'], karasovalye: ['trike', 'trex'], roket: ['raptor', 'ptera', 'dilo'], ayinek: ['pachy', 'trike'] };
// bu bölümde gelecek hayvan türleri ve bir dinonun iyi geldiği hayvanlar
function lvEnemies() { const s = new Set(); for (const w of (G && G.waves) || []) for (const [t] of w.groups) if (ENEM[t]) s.add(t); return [...s]; }
function goodVs(dino) { return lvEnemies().filter((t) => (COUNTER[t] || []).includes(dino)); }
function eThumb(t) { const d = ENEM[t]; return d.raft ? `<span class="em" title="${esc(d.ad || t)}">${t === 'roket' ? '🚀' : '⛵'}</span>` : `<img alt="" title="${esc(d.ad || t)}" src="${ASSETS.thumbs['enemy_' + (d.sprite || t)]}">`; }
function dThumbs(list) { return list.map((t) => `<img alt="" title="${esc(DINOS[t].ad)}" src="${ASSETS.thumbs['dino_' + t]}">`).join(''); }
let einfoT = 0, einfoE = null;
function enemyInfo(e) {
  einfoE = e; einfoT = performance.now(); ring(e.x, e.y - 6, 20, 0xffd34a);
  const d = e.def, key = 'enemy_' + (d.sprite || e.type), img = d.raft ? '' : `<img alt="" class="th" src="${ASSETS.thumbs[key]}">`;
  const ct = (COUNTER[e.type] || ['raptor']).filter((t) => LV.dinos.includes(t)); const EN = LANG === 'en';
  const stats = [`⚔ ${EN ? 'armor' : 'zırh'} ${e.armor}`, e.woolMax ? `🧶 ${EN ? 'wool' : 'yün'} ${Math.round(e.shield)}` : '', `👟 ${e.speed}`, `🥚 -${d.yumurtaKaybi}`].filter(Boolean).join(' · ');
  $('einfo').innerHTML = `${img}<div><b>${d.boss ? '👑 ' : ''}${esc(d.ad)}</b> <small>${Math.ceil(e.hp)}/${e.max}</small><span class="hp"><i style="width:${Math.max(0, e.hp / e.max * 100)}%"></i></span><small>${stats}</small>
    ${ct.length ? `<div class="ct">${EN ? 'Good against it:' : 'İyi gelir:'} ${ct.map((t) => `<img alt="" title="${esc(DINOS[t].ad)}" src="${ASSETS.thumbs['dino_' + t]}">`).join('')}</div>` : ''}</div>`;
  $('einfo').classList.add('show');
}
setInterval(() => { // kart açıkken canı günceller; 4 sn sonra ya da hayvan gidince kapanır
  if (!einfoE) return; const e = einfoE, el = $('einfo');
  if (e.gone || performance.now() - einfoT > 4000) { el.classList.remove('show'); einfoE = null; return; }
  const bar = el.querySelector('.hp i'), sm = el.querySelector('small'); if (bar) bar.style.width = Math.max(0, e.hp / e.max * 100) + '%'; if (sm) sm.textContent = `${Math.ceil(Math.max(0, e.hp))}/${e.max}`;
}, 200);
addEventListener('pointerdown', () => { if (einfoE && performance.now() - einfoT > 300) { $('einfo').classList.remove('show'); einfoE = null; } }, true);
// ---- ilk bölüm öğreticisi: parmak işaretiyle adım adım (bir kez)
let tutI = null;
function tutStart() {
  if (store.get('dd-tut') === 'done' || LV.id !== 1 || tutI) return;
  G.hold = true; hideHint(); let st = 0, d0 = null;
  const show = (x, y, txt) => { const t = $('tut'); t.style.display = 'block'; t.style.left = x + 'px'; t.style.top = y + 'px'; t.querySelector('.tl').textContent = tt(txt); };
  const atMap = (mx, my) => [(mx * U + OFFX()) * MAPK, MAPY + my * U * MAPK];
  const atEl = (el) => { const r = el.getBoundingClientRect(), b = $('stage').getBoundingClientRect(); return [r.left - b.left + r.width / 2, r.top - b.top + r.height * 0.55]; };
  tutI = setInterval(() => {
    if (!G || LV.id !== 1 || G.over || !G.running) { clearInterval(tutI); tutI = null; $('tut').style.display = 'none'; return; }
    const s0 = G.slots[LV.hintSlot], card = $('sheet').querySelector('[data-d="raptor"]');
    if (st === 0) { if (G.dinos.length) st = 3; else if (card) st = 1; else show(...atMap(s0.x, s0.y), 'Boş yuvaya dokun'); }
    if (st === 1) { if (!card) st = 0; else if (G.pick === 'raptor') st = 2; else show(...atEl(card), 'Raptor\'u seç'); }
    if (st === 2) { if (G.dinos.length) st = 3; else if (!card) st = 0; else show(...atEl(card), 'Tekrar dokun: koy'); }
    if (st === 3) { G.hold = false; if (G.waves[0].started) { st = 4; $('tut').style.display = 'none'; } else show(...atEl($('next')), 'Dalgayı başlat'); }
    if (st === 4 && G.waves[0].cleared) { d0 = G.dinos[0]; st = d0 ? 5 : 7; }
    if (st === 5) { if (!d0 || !G.dinos.includes(d0)) st = 7; else if ($('sheet').querySelector('[data-up]')) st = 6; else show(...atMap(d0.x, d0.y - 10), 'Dinoya dokun'); }
    if (st === 6) { const up = $('sheet').querySelector('[data-up]'); if (d0.level >= 2) st = 7; else if (!up) st = 5; else show(...atEl(up), 'Yükselt: daha güçlü!'); }
    if (st === 7) { clearInterval(tutI); tutI = null; $('tut').style.display = 'none'; store.set('dd-tut', 'done'); toast('Harika! Artık hazırsın. Yumurtaları koru! 🥚', 3000); }
  }, 200);
}
function nextWave() { return G.waves.find((w) => !w.started); }
$('next').onclick = () => {
  if (!G.running || G.paused) return;
  const n = nextWave(); if (!n) return;
  const gap = Math.max(0, n.start - G.time), bonus = Math.ceil(gap) * 2 * (hasPerk('faststart') ? 2 : 1);
  if (gap > 0) { for (const w of G.waves) if (!w.started) w.start -= gap;
    if (bonus && G.time > 9) { stat('early'); G.amber += bonus; popText(LV.nest.x - 40, LV.nest.y - 60, `Erken çağrı +${bonus} 🟠`, '#ffd34a', 24); } }
  step(0);
};
$('b-hero').onclick = () => { const h = G && G.hero; if (!G.running || !h || h.dead) return; h.sel = !h.sel; if (h.sel) sfx('maia'); if (h.sel) toast('Yuva Bekçisi: haritada gideceği yere dokun', 2000); heroBtnSig = ''; updateHeroBtn(); };
$('b-meteor').onclick = () => { if (hrule().noMeteor) return toast(ruleText(hrule())); if (!G.running || G.meteorT > 0) return; G.aiming = !G.aiming; scene.aimG.clear(); if (G.aiming) toast('Meteorun düşeceği yere dokun'); updateUI(); };
$('b-roar').onclick = roar;
$('b-egg').onclick = buyEgg;
$('b-speed').onclick = () => { G.speed = G.speed === 1 ? 2 : 1; updateUI(); };
$('b-mute').onclick = () => { muted = !muted; $('b-mute').textContent = muted ? '🔇' : '🔊'; };
$('b-pause').onclick = () => pause(true);
$('b-resume').onclick = () => pause(false);
$('b-restart2').onclick = () => startLevel(LV.id);
$('b-again').onclick = () => PLAT.adBreak(() => startLevel(LV.id)); // bölüm geçişi: platform reklamı (açıksa, seyrek)
$('b-nextlv').onclick = () => PLAT.adBreak(() => startLevel(LV.id + 1));
$('b-menu').onclick = $('b-menu2').onclick = () => { $('ov-end').classList.remove('open'); $('ov-pause').classList.remove('open'); G.running = false; PLAT.stop(); document.body.classList.add('menu'); renderLevels(); $('ov-intro').classList.add('open'); };
