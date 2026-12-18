// js/screens.js: Ekranlar: geri bildirim, duraklatma, bölüm listesi, ana menü, Rehber, bölüm başlatma, üst çubuk, bildirimler, bölüm sonu.
// ===================================================================== geri bildirim (sahibin Google E-Tablosuna gider; Playables sürümünde kapalı)
const FB_ON = true;
// Bildirimler sahibin Google E-Tablosuna gider (Apps Script web uygulaması; kurulum: docs/GERI_BILDIRIM.md). Oynayanın hesabı gerekmez.
const FB_URL = 'https://script.google.com/macros/s/AKfycbyWGEZQ4N_WdyQQH08XG4fPrDSVOQcnbxsyoMOsVVEoRp9nZ35hTwxJcUdnFSu8TwQ/exec';
const BUILD = '__BUILD__';
let fbCat = '', fbShot = '', fbWasPaused = false, fbFromPause = false;
function fbContext() {
  const inGame = G && G.running && !G.over && LV;
  return { level: inGame ? LV.id : null, levelName: inGame ? LV.name : null, mode: MODE, wave: inGame ? G.waves.filter((w) => w.started).length : null,
    time: inGame ? Math.round(G.time) : null, eggs: inGame ? G.eggs : null, amber: inGame ? G.amber : null,
    dinos: inGame ? G.dinos.map((d) => d.type + d.level + (d.spec || '')).join(' ') : '', lang: LANG,
    screen: `${innerWidth}x${innerHeight}`, touch: 'ontouchstart' in window, ua: navigator.userAgent.slice(0, 160), build: BUILD };
}
function fbOpen() {
  if (!FB_ON) return;
  fbWasPaused = !!(G && G.paused); if (G && G.running && !G.over) G.paused = true;
  $('fb-msg').textContent = ''; $('fb-text').value = ''; $('fb-name').value = store.get('dd-fbname') || ''; $('b-fb-send').disabled = false;
  $('fb-img').removeAttribute('src'); fbShot = ''; fbCat = ''; $('fb-cat').querySelectorAll('.btn').forEach((x) => x.classList.remove('sel'));
  try { game.renderer.snapshot((img) => { const c = document.createElement('canvas'), w = 480, h = Math.round(w * img.height / img.width); c.width = w; c.height = h;
    c.getContext('2d').drawImage(img, 0, 0, w, h); fbShot = c.toDataURL('image/jpeg', 0.6); $('fb-img').src = fbShot; }, 'image/png'); } catch (e) {}
  $('ov-fb').classList.add('open');
}
function fbClose() { $('ov-fb').classList.remove('open'); if (fbFromPause) { fbFromPause = false; $('ov-pause').classList.add('open'); } else if (G && !fbWasPaused) G.paused = false; }
async function fbSend() {
  const text = $('fb-text').value.trim(), name = $('fb-name').value.trim(), msg = $('fb-msg');
  $('b-fb-send').disabled = true; msg.textContent = tt('Gönderiliyor…'); store.set('dd-fbname', name);
  const item = { t: Date.now(), cat: fbCat, text: text.slice(0, 600), name: name.slice(0, 40), img: $('fb-useimg').checked ? fbShot : '', ...fbContext() };
  if (!FB_URL) { msg.textContent = tt('Geri bildirim henüz kurulmadı.'); $('b-fb-send').disabled = false; return; }
  try { // no-cors: yanıt okunamaz; ağ hatası yoksa ulaştı sayılır
    await fetch(FB_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(item) });
    msg.textContent = tt('Teşekkürler! Geri bildirimin ulaştı. 🦖'); sfx('coin'); setTimeout(fbClose, 1400);
  } catch (e) { msg.textContent = tt('Gönderilemedi: internet bağlantını kontrol edip tekrar dener misin?'); $('b-fb-send').disabled = false; }
}
if (FB_ON && !YT) {
  $('b-fb-t').onclick = fbOpen; $('b-fb-p').onclick = () => { $('ov-pause').classList.remove('open'); fbFromPause = true; fbOpen(); };
  $('b-fb-cancel').onclick = fbClose; $('b-fb-send').onclick = fbSend;
  $('fb-cat').addEventListener('click', (ev) => { const b = ev.target.closest('[data-c]'); if (!b) return; fbCat = fbCat === b.dataset.c ? '' : b.dataset.c; $('fb-cat').querySelectorAll('.btn').forEach((x) => x.classList.toggle('sel', x.dataset.c === fbCat)); }); // isteğe bağlı; tekrar dokununca kalkar
} else { $('b-fb-t').style.display = 'none'; $('b-fb-p').style.display = 'none'; }
function pause(on) { if (!G.running || G.over) return; G.paused = on; $('ov-pause').classList.toggle('open', on); if (on) PLAT.stop(); else PLAT.start(); }
if (!YT) document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); }); // Playables'ta yasak: orada YT.system.onPause kullanılır

function renderLevels() {
  $('lv-title').textContent = tt(MODEINFO[MODE][0]); $('lv-note').textContent = tt(MODEINFO[MODE][1]); $('lvnote').textContent = '';
  $('levels').innerHTML = LEVELS.map((L) => { const b = best.get(L.id);
    const badge = MODE === 'story' ? [1, 2, 3].map((i) => `<span class="${i <= b ? '' : 'off'}">⭐</span>`).join('')
      : MODE === 'hero' ? `<span class="badge">${heroDone(L.id) ? '🛡️ ✓' : '🛡️ –'}</span>` : `<span class="badge">♾️ ${endlessBest(L.id) || '–'}</span>`;
    return `<button class="btn lv ${modeOpen(L.id) ? '' : 'locked'}" data-lv="${L.id}"><img alt="" src="${ASSETS.bgs[L.bg]}"><div><span class="st">${badge}</span>
      <b>${L.id} · ${esc(L.name)}</b><small>${MODE === 'hero' && HRULE[L.id] ? '⚠️ ' + esc(ruleText(HRULE[L.id])) : esc(L.sub)}</small></div></button>`; }).join('');
}
$('levels').addEventListener('click', (ev) => { const b = ev.target.closest('[data-lv]'); if (!b) return; const id = +b.dataset.lv;
  if (!modeOpen(id)) { const pv = LEVELS.find((l) => l.id === (MODE === 'story' ? id - 1 : id)); $('lvnote').textContent = MODE === 'story' ? (LANG === 'en' ? `🔒 Win "${pv.name}" first.` : `🔒 Önce "${pv.name}" bölümünü kazan.`) : (LANG === 'en' ? `🔒 Win "${pv.name}" in Story first.` : `🔒 Önce "${pv.name}" bölümünü Hikâye'de kazan.`); return; }
  PLAT.adBreak(() => startLevel(id)); });
document.querySelectorAll('#ov-title [data-mode]').forEach((b) => { b.onclick = () => { MODE = b.dataset.mode; $('ov-title').classList.remove('open'); if ($('ov-title').classList.contains('newbie')) { startLevel(1); return; } renderLevels(); $('ov-intro').classList.add('open'); }; });
$('b-back').onclick = () => { $('ov-intro').classList.remove('open'); $('ov-title').classList.add('open'); titleMode(); };
function titleMode() { // ilk kez oynayan: menüde yalnız büyük "Oyna", doğrudan 1. bölüm; ilk zaferden sonra tüm modlar
  const nb = !ALLOPEN && totalStars() === 0 && !LEVELS.some((l) => heroDone(l.id) || endlessBest(l.id));
  $('ov-title').classList.toggle('newbie', nb); $('ov-title').classList.toggle('early', !ALLOPEN && !best.get(3)); /* Kamp (ve içindeki Gardırop) 3. bölümden sonra görünür */ document.querySelector('#ov-title [data-mode="story"]').textContent = tt(nb ? '▶ Oyna' : '▶ Hikâye');
}
titleMode(); store.ready.then(titleMode);
// ---- Rehber: tüm dinolar ve hayvanlar, kim kime iyi gelir, hayvanların neler yapabildiği
function seenEn(t) { const s = new Set((store.get('dd-seen-en') || '').split(',').filter(Boolean)); if (!s.has(t)) { s.add(t); store.set('dd-seen-en', [...s].join(',')); } }
const TINTC = {};
function tintThumb(key, tint) { // bossların renkli hâli: küçük resmi tuvalde renk tonuyla çarp
  const id = key + tint; if (TINTC[id]) return TINTC[id];
  const im = new Image(); im.src = ASSETS.thumbs[key]; TINTC[id] = ASSETS.thumbs[key];
  im.onload = () => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d');
    x.drawImage(im, 0, 0); x.globalCompositeOperation = 'multiply'; x.fillStyle = '#' + tint.toString(16).padStart(6, '0'); x.fillRect(0, 0, c.width, c.height);
    x.globalCompositeOperation = 'destination-in'; x.drawImage(im, 0, 0); TINTC[id] = c.toDataURL(); const el = document.querySelector(`[data-tk="${id}"]`); if (el) el.src = TINTC[id]; };
  return TINTC[id];
}
function enImg(t, cls = '') { const d = ENEM[t]; if (!d) return ''; if (d.raft) return `<span class="em">${d.boat === 'roket' ? '🚀' : d.boat === 'balon' ? '🎈' : '⛵'}</span>`;
  const key = 'enemy_' + (d.sprite || t); return d.tint ? `<img alt="" class="${cls}" data-tk="${key + d.tint}" src="${tintThumb(key, d.tint)}">` : `<img alt="" class="${cls}" src="${ASSETS.thumbs[key]}">`; }
function firstLevels() { // her dino ve hayvanın ilk göründüğü bölüm
  const dl = {}, el = {}, add = (t, id) => { if (ENEM[t] && !(t in el)) { el[t] = id; const d = ENEM[t]; for (const x of [...(d.passengers || []), ...(d.cargo || []), ...(d.summon ? [d.summon[0]] : [])]) add(x, id); } };
  for (const L of LEVELS) { for (const k of L.dinos) if (!(k in dl)) dl[k] = L.id; for (const w of L.waves) for (const g of w.groups) add(g[0], L.id); if (L.waves.some((w) => w.groups.some((g) => g[0] === 'rodeo'))) add('kuzu', L.id); }
  return { dl, el };
}
function lvTable(k) { // Rehber: seviye seviye vuruş, hız, güç, menzil ve kazanılan etki
  const EN = LANG === 'en', d = DINOS[k], f1 = (x) => String(x).replace('.', EN ? '.' : ',');
  const row = (lv, spec, txt) => { if (k === 'compy') return `<tr><td>${lv}${spec ? (spec === 'a' ? '🎯' : '👥') : ''}</td><td>❤️ ${Math.round(compyHp(lv, spec))}</td><td>⚔ ${Math.round(compyDmg(lv))}</td><td colspan="3"></td><td>${esc(txt)}</td></tr>`;
    const st = dstats({ type: k, slot: { rangeMul: 1 }, level: lv, spec }, lv);
    return `<tr><td>${lv}${spec ? (spec === 'a' ? '🎯' : '👥') : ''}</td><td>⚔ ${Math.round(st.dmg)}</td><td>⏱ ${f1(st.rate)}</td><td>💪 ${Math.round(st.dmg / st.rate)}</td><td>📏 ${Math.round(st.range)}</td><td>${st.aoe ? '🌀 ' + Math.round(st.aoe) : ''}</td><td>${esc(txt)}</td></tr>`; };
  const sp = SPEC[k], rows = [row(1, '', d.ozel), row(2, '', d.yukseltme[0]), row(3, '', d.yukseltme[1])];
  if (sp) rows.push(row(4, 'a', tt(sp.a.ad) + ': ' + tt(sp.a.d)), row(4, 'b', tt(sp.b.ad) + ': ' + tt(sp.b.d)));
  return `<table class="lvt"><tr><th>${EN ? 'Lv' : 'Sv'}</th><th>${EN ? 'Hit' : 'Vuruş'}</th><th>${EN ? 'Every' : 'Aralık'}</th><th>${EN ? 'Power/s' : 'Güç/sn'}</th><th>${EN ? 'Range' : 'Menzil'}</th><th></th><th>${EN ? 'Effect' : 'Etki'}</th></tr>${rows.join('')}</table>`;
}
function enAbility(t, d) { return INTRO[t] || d.ozel || ''; }
function renderGuide() {
  const EN = LANG === 'en', { dl, el } = firstLevels(), sd = new Set((store.get('dd-seen-dinos') || '').split(',').filter(Boolean)), se = new Set((store.get('dd-seen-en') || '').split(',').filter(Boolean));
  const unlocked = (lvId) => ALLOPEN || lvId <= 1 || best.get(lvId - 1) > 0 || best.get(lvId) > 0;
  const lvTxt = (id) => EN ? `Level ${id}` : `${id}. bölüm`;
  const dinos = Object.keys(dl).sort((a, b) => dl[a] - dl[b]);
  const dCards = dinos.map((k) => { const d = DINOS[k], open = ALLOPEN || sd.has(k) || unlocked(dl[k]);
    if (!open) return `<div class="gcard lock"><div class="gh"><img alt="" src="${ASSETS.thumbs['dino_' + k]}"><div><b>❓</b><small>${lvTxt(dl[k])}</small></div></div></div>`;
    const good = Object.keys(COUNTER).filter((t) => COUNTER[t].includes(k) && ENEM[t] && t in el).sort((a, b) => el[a] - el[b]);
    const sp = SPEC[k];
    return `<div class="gcard" data-g="d"><div class="gh"><img alt="" src="${ASSETS.thumbs['dino_' + k]}"><div><b>${esc(k === 'pachy' ? 'Pachy' : d.ad)}</b><small>🟠 ${d.maliyet} · ${lvTxt(dl[k])}</small></div></div>
      <div>${(TRAITS[k] || []).map((x) => `<span class="tg">${esc(tt(x))}</span>`).join('')}</div>
      ${good.length ? `<div class="gl">✓ ${good.slice(0, 8).map((t) => enImg(t)).join('')}${good.length > 8 ? `<small>+${good.length - 8}</small>` : ''}</div>` : ''}
      <div class="gx"><div><b>${esc(d.rol)}</b></div>${lvTable(k)}</div></div>`; }).join('');
  const ens = Object.keys(el).sort((a, b) => el[a] - el[b] || (ENEM[a].boss ? 1 : 0) - (ENEM[b].boss ? 1 : 0));
  const eCards = ens.map((t) => { const d = ENEM[t], open = ALLOPEN || se.has(t);
    if (!open) return `<div class="gcard lock"><div class="gh">${d.raft ? '<span class="em" style="font-size:2em">❓</span>' : enImg(t)}<div><b>❓</b><small>${lvTxt(el[t])}</small></div></div></div>`;
    const ct = (COUNTER[t] || []).filter((k) => DINOS[k]);
    const stats = [`❤️ ${d.can}`, d.zirh ? `🛡️ ${d.zirh}` : '', d.wool ? `🧶 ${d.wool}` : '', `👟 ${d.hiz}`, d.yumurtaKaybi ? `🥚 -${d.yumurtaKaybi}` : '', d.fly ? '🕊️' : '', d.swim ? '🌊' : ''].filter(Boolean).join(' · ');
    return `<div class="gcard" data-g="e"><div class="gh">${enImg(t)}<div><b>${d.boss ? '👑 ' : ''}${esc(d.ad || t)}</b><small>${stats}</small></div></div>
      <div style="opacity:.9">${esc(tt(enAbility(t, d)))}</div>
      ${ct.length ? `<div class="gl">${EN ? 'Use:' : 'Bunları koy:'} ${ct.map((k) => `<img alt="" title="${esc(DINOS[k].ad)}" src="${ASSETS.thumbs['dino_' + k]}">`).join('')}</div>` : ''}
      <div class="gx">${lvTxt(el[t])}${d.passengers ? ` · ${EN ? 'Carries' : 'Taşıdığı'}: ${d.passengers.map((p) => esc(ENEM[p].ad)).join(', ')}` : ''}${d.ozel && INTRO[t] ? `<br>${esc(tt(d.ozel))}` : ''}</div></div>`; }).join('');
  const nd = dinos.filter((k) => ALLOPEN || sd.has(k) || unlocked(dl[k])).length, ne = ens.filter((t) => ALLOPEN || se.has(t)).length;
  $('guide-body').innerHTML = `<h3>🦖 ${EN ? 'Dinosaurs' : 'Dinozorlar'} <small>${nd}/${dinos.length}</small></h3><div class="ggrid">${dCards}</div>
    <h3>🐄 ${EN ? 'Animals' : 'Hayvanlar'} <small>${ne}/${ens.length}</small></h3><div class="ggrid">${eCards}</div>`;
}
$('b-guide').onclick = () => { renderGuide(); $('ov-guide').classList.add('open'); };
$('b-guide-close').onclick = () => $('ov-guide').classList.remove('open');
$('guide-body').addEventListener('click', (ev) => { const c = ev.target.closest('.gcard'); if (c && !c.classList.contains('lock')) c.classList.toggle('open'); });
setInterval(() => { if (G && G.running && !G.over) { saveStats(); achCheck(); } }, 8000); // oyun içinde de açılır
setTimeout(() => achCheck(true), 1500); // eski kayıtlardan kazanılmış olanlar sessizce açılır
$('b-about').onclick = () => { $('pcode').style.display = YT ? 'none' : ''; $('pc-msg').textContent = ''; $('about-ver').textContent = (LANG === 'en' ? 'Version ' : 'Sürüm ') + BUILD; const fb = FB_ON && !YT; $('about-fbh').style.display = $('about-fb').style.display = $('about-fbpriv').style.display = fb ? '' : 'none'; $('ov-about').classList.add('open'); };
$('b-about-close').onclick = () => $('ov-about').classList.remove('open');
$('b-camp').onclick = () => { renderCamp(); $('ov-camp').classList.add('open'); };
$('b-camp-close').onclick = () => { $('ov-camp').classList.remove('open'); };
$('b-camp-reset').onclick = () => { store.set('dd-perks', ''); renderCamp(); };
$('perks').addEventListener('click', (ev) => {
  const mb = ev.target.closest('[data-mhat],[data-mface]'); if (mb && !mb.disabled) { if (mb.dataset.mhat != null) store.set('dd-mhat', mb.dataset.mhat); else store.set('dd-mface', mb.dataset.mface); sfx('maia'); renderCamp(); return; }
  const hb = ev.target.closest('[data-hat]'); if (hb && !hb.disabled) { store.set('dd-hat', hb.dataset.hat); sfx('coin'); renderCamp(); return; }
  const sb = ev.target.closest('[data-skin]'); if (sb && !sb.disabled) { const on = skinsOn(), k = sb.dataset.skin; on.has(k) ? on.delete(k) : on.add(k); store.set('dd-skins', [...on].join(',')); sfx('coin'); renderCamp(); return; }
  const b = ev.target.closest('[data-perk]'); if (!b) return; const p = PERKS.find((q) => q.k === b.dataset.perk), lv = perkLv(p.k), nx = p.t[lv];
  if (!nx || starsLeft() < nx[1]) return; const m = new Map(perkMap()); m.set(p.k, lv + 1); store.set('dd-perks', [...m].map(([k, l]) => k + ':' + l).join(',')); sfx('up'); achCheck(); renderCamp(); });
// yeni dino tanıtımı: bu bölümde ilk kez görülen dinolar
function newDinoCard() {
  const seen = new Set((store.get('dd-seen-dinos') || '').split(',').filter(Boolean)), fresh = LV.dinos.filter((t) => !seen.has(t));
  if (!fresh.length) return false;
  $('newdinos').innerHTML = fresh.map((t) => { const d = DINOS[t], gv = goodVs(t).slice(0, 5); return `<div class="perk"><img alt="" src="${ASSETS.thumbs['dino_' + t]}"><b>${esc(t === 'pachy' ? 'Pachy' : d.ad)} <span class="c">🟠 ${d.maliyet}</span></b><span class="r">${esc(d.rol.split('(')[0].trim())}</span>${gv.length ? `<span class="vs">✓ ${gv.map(eThumb).join('')}</span>` : ''}</div>`; }).join('');
  fresh.forEach((t) => seen.add(t)); store.set('dd-seen-dinos', [...seen].join(','));
  G.paused = true; $('ov-newdino').classList.add('open'); return true;
}
$('b-newdino').onclick = () => { $('ov-newdino').classList.remove('open'); G.paused = false; if (LV.id === 1 && typeof tutStart === 'function') tutStart(); };
function startLevel(id) {
  unlockAudio();
  LV = LEVELS.find((l) => l.id === id) || LEVELS[0]; ROUTES = buildRoutes(LV);
  document.body.classList.toggle('nest-br', LV.nest.x > 470 && LV.nest.y > 280); document.body.classList.toggle('nest-top', LV.nest.y < 120);
  ['ov-title', 'ov-intro', 'ov-end', 'ov-pause'].forEach((o) => $(o).classList.remove('open')); document.body.classList.remove('menu');
  if (G) closeSheet();
  $('pbg').style.backgroundImage = ASSETS.bgs[LV.bg] ? `url(${ASSETS.bgs[LV.bg]})` : '';
  G = freshState(); scene.scene.restart(); G.running = true; lastUI = ''; PLAT.start();
  G.amber += 40 * perkLv('amber'); G.eggShield = hasPerk('eggshield') ? 2 : 0;
  { const hr = hrule(); if (hr.eggs) G.eggs = hr.eggs; if (hr.amber) G.amber = Math.round(G.amber * hr.amber);
    $('b-meteor').classList.toggle('ban', !!hr.noMeteor); $('b-roar').classList.toggle('ban', !!hr.noRoar); $('b-hero').style.display = hr.noHero ? 'none' : ''; }
  setTimeout(() => { updateUI(); showHint(); if (MODE === 'hero' && HRULE[LV.id]) toast('🛡️ ' + ruleText(HRULE[LV.id]), 4200); else tip(LV.startTip, 4200); if (!newDinoCard() && LV.id === 1 && typeof tutStart === 'function') tutStart(); }, 50);
}

let lastUI = '';
let wpSig = null;
function wavePreview(n) { // sıradaki dalganın içeriği (sade simgeler)
  const el = $('wprev'); if (wpSig === n) return; wpSig = n; if (!n) { el.innerHTML = ''; return; }
  const cnt = new Map(); for (const [type, , k] of n.groups) cnt.set(type, (cnt.get(type) || 0) + k);
  el.innerHTML = tt('Sıradaki:') + [...cnt].map(([t, k]) => { const d = ENEM[t], im = d.raft ? `<span class="em">${t === 'roket' ? '🚀' : '⛵'}</span>` : `<img alt="" src="${ASSETS.thumbs['enemy_' + (d.sprite || t)]}">`;
    return `<span class="wi" title="${esc(d.ad || t)}">${d.boss ? '<span class="bo">👑</span>' : ''}${im}<small>×${k}</small></span>`; }).join('');
}
function setCd(b, v) { // bekleme sayacı katmanı: bir kez kurulur, yalnız yazısı değişir
  let cd = b.querySelector(':scope > .cd'); if (!cd) { cd = document.createElement('span'); cd.className = 'cd'; b.appendChild(cd); }
  v = String(v); if (cd.textContent !== v) cd.textContent = v; cd.style.display = v ? '' : 'none';
}
function updateUI() {
  const n = nextWave(), cur = G.waves.filter((w) => w.started).length;
  const m = Math.floor(G.time / 60), s = Math.floor(G.time % 60);
  const sig = [G.eggs, G.amber, cur, m, s, G.speed, Math.ceil(G.meteorT), Math.ceil(G.roarT), G.aiming, n && Math.ceil(n.start - G.time)].join();
  if (sig === lastUI) return; lastUI = sig;
  $('v-eggs').textContent = G.eggs; $('v-amber').textContent = G.amber; $('v-wave').textContent = MODE === 'endless' ? `${cur} ♾️` : `${cur}/${G.waves.length}`;
  { const eb = $('b-egg'), on = MODE === 'endless'; eb.style.display = on ? '' : 'none'; if (on) { const c = G.eggCost || EGG0, t = `🟠 ${c}`; const sp = eb.querySelector('span'); if (sp.textContent !== t) sp.textContent = t; eb.classList.toggle('no', G.amber < c || G.eggs >= 20); } }
  $('v-time').textContent = `${m}:${String(s).padStart(2, '0')}`; $('b-speed').textContent = G.speed + '×';
  // Düğmenin içi baştan yazılmaz: dokunurken öğe değişirse tarayıcı tıklamayı yok sayar (düğmeler "tıklanmıyor" olurdu)
  for (const [id, t] of [['b-meteor', G.meteorT], ['b-roar', G.roarT]]) { const b = $(id); setCd(b, t > 0 ? Math.ceil(t) : ''); b.classList.toggle('hot', id === 'b-meteor' && G.aiming); }
  const nb = $('next'); wavePreview(n);
  if (!n) nb.style.display = 'none';
  else { nb.style.display = ''; const gap = Math.ceil(n.start - G.time); nb.textContent = tt(cur === 0 ? `Dalgayı başlat ▶` : `Sonraki dalga ▶ +${Math.max(0, gap) * 2} 🟠`); }
  if (G.sel && !G.sel.dino) $('sheet').querySelectorAll('.card').forEach((c) => c.classList.toggle('no', G.amber < DINOS[c.dataset.d].maliyet));
  if (G.sel && G.sel.dino) { const up = $('sheet').querySelector('[data-up]'); if (up) up.disabled = G.amber < upCost(G.sel.dino.type, G.sel.dino.level);
    $('sheet').querySelectorAll('[data-spec]').forEach((x) => { x.disabled = G.amber < specCost(G.sel.dino.type); }); }
}
let toastT;
let toastAt = 0;
function toast(msg, ms = 2400, img, extra) { const t = $('toast'); msg = tt(msg); if (img || extra) t.innerHTML = `${img ? `<img alt="" class="ti" src="${img}">` : ''}${esc(msg)}${extra || ''}`; else t.textContent = msg;
  ms = Math.min(ms, 1400 + 30 * msg.length + (extra ? 1200 : 0), extra ? 5200 : 4000); // okuma süresi kadar; uzun ipuçları en çok 4 sn
  placeToast();
  t.classList.add('show'); toastAt = performance.now(); clearTimeout(toastT); toastT = setTimeout(hideToast, ms); }
function hideToast() { clearTimeout(toastT); $('toast').classList.remove('show'); }
$('toast').addEventListener('pointerdown', (ev) => { ev.stopPropagation(); hideToast(); }); // bildirime dokun: kapanır
addEventListener('pointerdown', () => { if (performance.now() - toastAt > 500) hideToast(); }, true); // ekranda herhangi bir yere dokunmak da kapatır
function banner(msg) { const b = $('banner'); b.textContent = tt(msg); b.classList.remove('go'); void b.offsetWidth; b.classList.add('go'); }
function showHint() {
  if (!G || G.placed) return; const h = $('hint'), k = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--k')) || 1, s = LV.slots[LV.hintSlot];
  h.style.left = (s[0] * U + OFFX()) * MAPK + 'px'; h.style.top = MAPY + s[1] * U * MAPK + 'px'; h.style.display = 'block';
}
function hideHint() { $('hint').style.display = 'none'; }

let buzzT = -1e9; function buzz(pat, force) { try { const n = performance.now(); if (!navigator.vibrate || (!force && n - buzzT < 150000)) return; buzzT = n; navigator.vibrate(pat); } catch (e) {} } // titreşim: seyrek (en çok 2,5 dk'da bir; zafer her zaman)
function finish(win) {
  if (G.over) return; G.over = true; PLAT.stop(); if (win) buzz([60, 50, 140], true);
  $('end-poll').classList.remove('on'); $('end-stars').classList.remove('pop'); pollCtx = null; // önceki bölümden kalmasın (Sonsuz'un kendi bitiş ekranı var)
  if (win) { stat('wins'); if (G.eggs >= 20) stat('perfect'); if (G.dinos.length <= 4 && MODE !== 'endless') stat('mini'); } closeSheet(); hideToast(); lastUI = ''; updateUI();
  const stars = win ? (G.eggs >= 20 ? 3 : G.eggs >= 15 ? 2 : 1) : 0;
  if (MODE === 'story' && win && ((stars === 3 && best.get(LV.id) < 3) || LV.id % 10 === 0)) PLAT.happy(); // portal kutlaması yalnız büyük anlarda: ilk 3 yıldız, perde finali
  if (MODE === 'story' && stars > best.get(LV.id)) best.set(LV.id, stars);
  const newShield = MODE === 'hero' && win && !heroDone(LV.id);
  if (MODE === 'hero' && win) store.set('dd:h' + LV.id, '1');
  const EN = LANG === 'en', clock = `${Math.floor(G.time / 60)}:${String(Math.floor(G.time % 60)).padStart(2, '0')}`;
  if (MODE === 'endless') { // sonsuz mod: skor ekranı
    const n = G.waves.filter((w) => w.cleared).length, old = endlessBest(LV.id); if (n > old) store.set('dd:e' + LV.id, n);
    const me = { w: n, k: G.kills, t: Math.round(G.time), d: Date.now() }, top = [...endlessTop(LV.id), me].sort((a, b) => b.w - a.w || b.k - a.k).slice(0, 5); store.set('dd:et' + LV.id, JSON.stringify(top));
    if (YT) try { YT.engagement.sendScore({ value: playScore() }).catch(() => {}); } catch (e) {}
    $('end-title').textContent = EN ? `♾️ You held ${n} wave${n === 1 ? '' : 's'}!` : `♾️ ${n} dalga dayandın!`;
    $('end-stars').innerHTML = n > old && old > 0 ? '🏆' : '';
    $('end-text').textContent = EN ? `Best on this map: ${Math.max(n, old)} wave${Math.max(n, old) === 1 ? '' : 's'} · ${G.kills} animals driven off · ${clock}` : `Bu haritada en iyi: ${Math.max(n, old)} dalga · ${G.kills} hayvan geri püskürtüldü · ${clock}`;
    const dt = (x) => new Date(x).toLocaleDateString(EN ? 'en-GB' : 'tr-TR', { day: 'numeric', month: 'short' });
    $('end-stars').innerHTML += `<table class="etop"><tr><th>#</th><th>${EN ? 'Waves' : 'Dalga'}</th><th>${EN ? 'Animals' : 'Hayvan'}</th><th>${EN ? 'Time' : 'Süre'}</th><th></th></tr>${top.map((r, i) => `<tr class="${r === me ? 'me' : ''}"><td>${['🥇', '🥈', '🥉', '4', '5'][i]}</td><td><b>${r.w}</b></td><td>${r.k}</td><td>${Math.floor(r.t / 60)}:${String(r.t % 60).padStart(2, '0')}</td><td>${dt(r.d)}</td></tr>`).join('')}</table>`;
    $('b-nextlv').style.display = $('b-revive').style.display = 'none'; setTimeout(() => $('ov-end').classList.add('open'), 700); sfx('leak'); saveStats(); achCheck(); return;
  }
  if (YT) try { YT.engagement.sendScore({ value: playScore() }).catch(() => {}); } catch (e) {}
  $('end-title').textContent = MODE === 'hero' && win ? (EN ? '🛡️ Heroic victory!' : '🛡️ Kahramanlık zaferi!') : tt(win ? 'Yuva kurtarıldı!' : 'Yumurtalar çalındı…');
  $('end-stars').innerHTML = MODE === 'hero' ? `<span class="${win ? '' : 'off'}">🛡️</span>` : [1, 2, 3].map((i) => `<span class="${i <= stars ? '' : 'off'}">⭐</span>`).join('');
  $('end-text').textContent = win ? (EN ? `${G.eggs}/20 eggs saved · ${G.kills} animals driven off · ${clock}` : `${G.eggs}/20 yumurta kurtarıldı · ${G.kills} hayvan geri püskürtüldü · ${clock}`) + (newShield ? (EN ? ` · 🛡️ +${SHIELD_STARS} ⭐ for the Camp!` : ` · 🛡️ Kamp için +${SHIELD_STARS} ⭐!`) : '')
    : (EN ? `${G.kills} animals driven off. ` : `${G.kills} hayvan geri püskürtüldü. `) + tt(({ 1: "Stegosaurus'u koyunlara, T-Rex'i horozlara karşı dene!", 2: 'Danalara T-Rex, antiloplara Pteranodon dene; trafik ışıklarını unutma!',
      3: 'Salları denizde Mosasaurus ile batır; zırhlı bizonlara T-Rex\'in güçlü ısırığını kullan!',
      4: 'Tiftik keçilerini Stegosaurus ile kırp, hemen ardından vur; Atakule\'ye Pteranodon koy!',
      5: 'Vapurları Boğaz\'da batır, köprü bariyerini kalabalığa sakla; simitleri unutma!',
      6: 'Havuzlu Salon\'a Mosasaurus koy, kayıkları deniz kapısında batır; kapıları ve Has Ahır\'ın atlarını kullan!',
      7: 'Deniz bisikletlerini denizde Mosasaurus ile batır; cankurtaran bayraklarını kıyıya yanaşanlara sakla!',
      8: 'Teleferikten inenlere dikkat; çığı kalabalık patikaya sal, yakın yününü Stegosaurus ile kırp!',
      9: 'Asma köprüyü kalabalığa sakla, mancınığı sürülere at; şövalye danaların zırhını Triceratops ile kır!',
      10: 'Roketleri inmeden Raptor ve Pteranodon ile düşür; düşük yerçekiminde Pachy ve Stego daha uzağa iter!',
      11: 'Felukaları Nil\'de Spinosaurus ile batır; tilkileri kaçmadan yakala, Firavun Keçisi\'nin yününü Stego ile kırp!',
      12: 'Güvercinlere Dilophosaurus ve Raptor koy; köprüleri kalabalığa sakla, gondolları kanalda batır!',
      13: 'Balonları inmeden Dilophosaurus ile patlat; Parasaurolophus\'u dinoların ortasına koy, peri bacalarını kullan!',
      14: 'Martıları düşür, taksileri kalabalığa sakla; Ankylosaurus\'u kavşağa koy, feribotu Spinosaurus ile batır!',
      15: 'Kapibara sürülerine Therizinosaurus koy; sağanakta menzil kısalır, nehri Spinosaurus ile tut!',
      16: 'Ren geyiklerine Carnotaurus koy, gayzerlerin önüne dinolar diz; Misk Öküzü\'nün yününü Stego ile kırp!',
      17: 'Uykucu domuzlara Therizinosaurus koy; dev mantarları kalabalığa sakla, dinoları mor sporlardan uzak tut!',
      18: 'Uçan keçilere Quetzalcoatlus ve Dilophosaurus koy; bulut yuvalarını boş bırakma!',
      19: 'Yarasalara Dilophosaurus, salları Spinosaurus ile batır; kaplumbağanın kabuğunu Stegosaurus ile kır!',
      20: 'Demir miğferlere Triceratops, raydaki kalabalığa maden arabası! Ocak Bekçisi ikinci kez kalkar: meteoru sakla.',
      21: 'Kurt sürülerine Allosaurus ve Stego koy; meşaleleri kalabalık kurtlara sakla!',
      22: 'Önce çoban köpeklerini avla, sonra sürüye Stego; çanı kalabalığa çal!',
      23: 'Kartallara Microraptor ve Dilophosaurus; kartal yuvalarını boş bırakma!',
      24: 'Nehir kıyısına Baryonyx ve Spinosaurus koy; timsahlar suda yalnız onlara görünür!',
      25: 'Köpekbalıklarını denizde Mosasaurus ve Baryonyx ile durdur; kıyıya varmasınlar!',
      26: 'Troodon karanlıkta güçlü; ateş böceklerini kalabalığa, yarasalara Microraptor!',
      27: 'Boğalara Ankylosaurus ve Triceratops; kaburgaları kalabalık sürülere sakla!',
      28: 'Ayılara T-Rex ve Trike, nehre Mosasaurus ve Baryonyx; köprüyü ayı geçerken kapat!',
      29: 'Giganotosaurus\'u lav kenarına koy; kartallara Quetzalcoatlus ve Dilophosaurus!',
      30: 'Dört yönü de koru: denize Mosa, havaya Microraptor, iki yola Giga ve Trike. Meteoru Kral Boğa\'ya sakla!' })[LV.id] || '');
  $('b-nextlv').style.display = MODE === 'story' && win && LEVELS.some((l) => l.id === LV.id + 1) ? '' : 'none';
  $('b-revive').style.display = !win && PLAT.canReward && !G.revived ? '' : 'none'; // ödüllü reklam: kaybedince bir kez +5 yumurtayla devam
  $('end-stars').classList.toggle('pop', !!win && MODE !== 'endless');
  pollShow(win);
  setTimeout(() => { $('ov-end').classList.add('open'); if (win && MODE !== 'endless') { confetti(); for (let i = 0; i < (MODE === 'hero' ? 1 : stars); i++) setTimeout(() => sfx('coin'), 300 + i * 300); } }, 700); sfx(win ? 'up' : 'leak'); saveStats(); achCheck();
}

function confetti() { // zafer: ekrana renkli kâğıt parçaları yağar (3 sn)
  const old = $('confetti'); if (old) old.remove(); const c = document.createElement('div'); c.id = 'confetti';
  const col = ['#ffd34a', '#ff7ab0', '#7cd04a', '#3a8ae0', '#ff8a3a', '#b07aff'];
  for (let i = 0; i < 60; i++) { const p = document.createElement('i'); p.style.left = Math.random() * 100 + 'vw'; p.style.background = col[i % col.length];
    p.style.animationDuration = 1.6 + Math.random() * 1.6 + 's'; p.style.animationDelay = Math.random() * 0.6 + 's'; p.style.transform = `rotate(${Math.random() * 360}deg)`; c.appendChild(p); }
  document.body.appendChild(c); setTimeout(() => c.remove(), 4200);
}
// ---- İlerleme kodu: tüm "dd" kayıtlarını sıkıştırılmış bir metne çevirir; uygularken mevcut ilerlemeyle birleştirir (hiçbir şey silinmez)
const b64u = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode(...u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64u = (t) => { const s = atob(t.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((t.length + 3) % 4)); return Uint8Array.from(s, (c) => c.charCodeAt(0)); };
async function pipeZ(u8, Z) { return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new Z('deflate-raw'))).arrayBuffer()); }
async function progressCode() {
  saveStats(); const o = lsSnap(); delete o['dd-fbname']; const raw = new TextEncoder().encode(JSON.stringify(o));
  if (typeof CompressionStream !== 'undefined') try { return 'DD1-' + b64u(await pipeZ(raw, CompressionStream)); } catch (e) {}
  return 'DD0-' + b64u(raw);
}
async function readProgressCode(code) {
  const m = String(code).replace(/\s+/g, '').match(/^DD([01])-([A-Za-z0-9_-]+)$/); if (!m) throw new Error('bad');
  let u8 = unb64u(m[2]); if (m[1] === '1') u8 = await pipeZ(u8, DecompressionStream);
  const o = JSON.parse(new TextDecoder().decode(u8)); if (!o || typeof o !== 'object') throw new Error('bad');
  return Object.fromEntries(Object.entries(o).filter(([k, v]) => /^dd[:-][\w:-]+$/.test(k) && typeof v === 'string' && v.length < 20000));
}
async function applyProgressCode(code) { // dönüş: değişen kayıt sayısı
  const o = await readProgressCode(code); let n = 0;
  for (const [k, v] of Object.entries(o)) { const a = store.get(k), m = mergeKV(k, a, v); if (m != null && m !== a) { store.set(k, m); n++; } }
  idbSave(true); return n;
}
$('b-pc-copy').onclick = async () => { const msg = $('pc-msg'), t = $('pc-text');
  try { const c = await progressCode(); t.value = c; t.select();
    let ok = false; try { await navigator.clipboard.writeText(c); ok = true; } catch (e) { try { ok = document.execCommand('copy'); } catch (e2) {} }
    msg.textContent = tt(ok ? 'Kod kopyalandı! Öbür tarafta Bilgi → İlerleme kodu → yapıştır → Kodu uygula.' : 'Kod aşağıda: seçip kopyala.'); sfx('coin');
  } catch (e) { msg.textContent = tt('Kod oluşturulamadı.'); } };
$('b-pc-use').onclick = async () => { const msg = $('pc-msg'), t = $('pc-text');
  if (!t.value.trim()) { msg.textContent = tt('Önce kodu kutuya yapıştır.'); t.focus(); return; }
  try { const n = await applyProgressCode(t.value); msg.textContent = tt(n ? 'İlerleme yüklendi! Oyun yeniden açılıyor…' : 'Bu koddaki ilerleme zaten sende var.'); sfx('up'); if (n) setTimeout(() => location.reload(), 1200); }
  catch (e) { msg.textContent = tt('Kod okunamadı: tamamını kopyaladığından emin ol.'); } };
// ---- bölüm sonu anketi: tek dokunuşla "kolay / tam iyi / zor"; her bölüm ve mod için bir kez; geri bildirim tablosuna gider (Playables'ta kapalı)
let pollCtx = null;
function pollShow(win) {
  const el = $('end-poll'), k = 'dd-poll:' + MODE + LV.id; el.classList.remove('done'); el.querySelector('span').textContent = tt('Bu bölüm nasıldı?');
  const on = FB_ON && !YT && !!FB_URL && MODE !== 'endless' && !store.get(k); el.classList.toggle('on', on);
  pollCtx = on ? { k, level: LV.id, levelName: LV.name, mode: MODE, win: !!win, eggs: G.eggs, time: Math.round(G.time), wave: G.waves.filter((w) => w.started).length,
    dinos: G.dinos.map((d) => d.type + d.level + (d.spec || '')).join(' '), amber: G.amber } : null;
}
$('end-poll').addEventListener('click', (ev) => { const b = ev.target.closest('[data-poll]'); if (!b || !pollCtx) return; const c = pollCtx; pollCtx = null;
  store.set(c.k, b.dataset.poll); $('end-poll').classList.add('done'); $('end-poll').querySelector('span').textContent = tt('Teşekkürler! 🦖'); sfx('coin');
  const item = { t: Date.now(), cat: 'anket', name: '', img: '', text: `${b.dataset.poll} · ${c.win ? 'kazandı' : 'kaybetti'}`, level: c.level, levelName: c.levelName, mode: c.mode,
    wave: c.wave, time: c.time, eggs: c.eggs, amber: c.amber, dinos: c.dinos, lang: LANG, screen: `${innerWidth}x${innerHeight}`, ua: navigator.userAgent.slice(0, 160), build: BUILD };
  fetch(FB_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(item) }).catch(() => {}); });
function placeToast() { const t = $('toast'); t.style.left = ''; t.style.maxWidth = ''; t.style.bottom = ''; } // ipucu kutusu: üstte ortada (CSS)
// ---- ipuçları (hayvan tanıtımları, bölüm başı ve hava ipuçları): sağ üstteki 💡 ile kapatılabilir; önemli uyarılar her zaman çıkar
const tipsOn = () => store.get('dd-tips') !== '0';
function tip(msg, ms, img, extra) { if (tipsOn()) toast(msg, ms, img, extra); }
function tipsBtn() { const b = $('b-tips'); b.classList.toggle('off', !tipsOn()); b.title = tt(tipsOn() ? 'İpuçları açık' : 'İpuçları kapalı'); }
$('b-tips').onclick = () => { store.set('dd-tips', tipsOn() ? '0' : '1'); tipsBtn(); hideToast(); toast(tt(tipsOn() ? '💡 İpuçları açık' : '💡 İpuçları kapalı: hayvan tanıtımları ve ipuçları gösterilmeyecek'), 2200); sfx('coin'); };
tipsBtn();
$('rotpill').onclick = () => { store.set('dd-norot', '1'); document.body.classList.add('norot'); sfx('coin'); }; /* dik ekranda 'yan çevir' notu: bir kez kapatınca bir daha çıkmaz */
if (store.get('dd-norot') === '1') document.body.classList.add('norot');

// ---- ödüllü reklamlar (yalnız reklamlı paketlerde görünür; oyuncu isterse)
$('b-revive').onclick = () => { $('b-revive').disabled = true; PLAT.reward('revive-5-eggs').then((ok) => { $('b-revive').disabled = false; if (!ok || !G.over) return;
  G.over = false; G.revived = true; G.eggs = 5; $('ov-end').classList.remove('open'); $('b-revive').style.display = 'none'; $('end-poll').classList.remove('on');
  const f = scene.nestFx; if (f) f.tag.setText('🥚 ' + G.eggs).setColor('#ff8070'); lastUI = ''; updateUI(); PLAT.start(); toast(tt('Devam! +5 yumurta 🥚'), 1800); }); };
$('b-adbonus').onclick = () => { if (G.adBonus) return; $('b-adbonus').disabled = true; PLAT.reward('start-100-amber').then((ok) => { $('b-adbonus').disabled = false; if (!ok) return;
  G.adBonus = true; G.amber += 100; lastUI = ''; updateUI(); popText(LV.nest.x, LV.nest.y - 60, '+100 🟠', '#ffd34a', 34); sfx('coin'); }); };
