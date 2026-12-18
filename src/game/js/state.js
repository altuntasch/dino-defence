// js/state.js: Oyun durumu, kayıt (localStorage/IndexedDB/YouTube), dil, modlar (Hikâye/Kahramanlık/Sonsuz), Dino Kampı.
// ===================================================================== durum
const $ = (id) => document.getElementById(id);
let G, scene, LV = LEVELS[0], ROUTES = buildRoutes(LV);
function freshState() {
  const m = LV.metro;
  return { amber: LV.start, eggs: 20, time: 0, speed: 1, running: false, paused: false, over: false,
    waves: buildWaves(),
    queue: [], enemies: [], dinos: [], shots: [],
    slots: LV.slots.map(([x, y, kind = 'land', o = {}]) => ({ x, y, kind, name: o.name, locked: !!o.locked, rangeMul: o.rangeMul || 1, tide: !!o.tide, pool: !!o.pool, indoor: !!o.indoor, lava: !!o.lava, hot: 0, dino: null })),
    sel: null, pick: null, aiming: false, meteorT: 0, roarT: 0, logCleared: false, fruits: (LV.fruits || []).map((f) => ({ ...f, t: 0 })),
    traffic: (LV.traffic || []).map((t) => ({ ...t, red: 0, cd: 0 })), stableCd: LV.stable ? LV.stable.first : 0, night: false, seen: {}, kills: 0, placed: 0,
    snow: false, surfT: LV.surf ? LV.surf.first : 0, tideWarn: false, tideDone: false, eruptions: LV.volcano ? [LV.volcano.t, LV.volcano.again].filter(Boolean) : [], bombs: [],
    metro: m ? { route: m.route, inS: nearestS(ROUTES[m.route], ...m.inPt), outS: nearestS(ROUTES[m.route], ...m.outPt) } : null };
}
// ---- YouTube Playables köprüsü: SDK yoksa (GitHub Pages, artifact) oyun bugünkü gibi localStorage ile çalışır
const YT = (typeof ytgame !== 'undefined' && ytgame.IN_PLAYABLES_ENV) ? ytgame : null;
const store = { // küçük anahtar-değer kaydı: Playables'ta ytgame.game.saveData, değilse localStorage
  d: {}, ready: null,
  get(k) { if (!YT) { try { return localStorage.getItem(k); } catch (e) { return null; } } return k in this.d ? this.d[k] : null; },
  set(k, v) { v = String(v); if (!YT) { try { localStorage.setItem(k, v); } catch (e) {} idbSave(); return; } this.d[k] = v; clearTimeout(this.t); this.t = setTimeout(() => YT.game.saveData(JSON.stringify(this.d)).catch(() => {}), 300); },
};
// Yedek kayıt (tarayıcı sürümü): iPhone/Safari localStorage'ı diske geç yazar; uygulama hemen kapanırsa son kayıt kaybolabiliyor.
// Bu yüzden ilerleme ayrıca IndexedDB'ye yazılır ve açılışta iki kayıt birleştirilir (yıldız, rekor, başarım: hangisi ilerideyse o).
let idbT = 0;
function idbOpen() { return new Promise((res) => { try { const r = indexedDB.open('dino-defence', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => res(null); } catch (e) { res(null); } }); }
function lsSnap() { const o = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('dd')) o[k] = localStorage.getItem(k); } } catch (e) {} return o; }
function idbWrite() { idbOpen().then((db) => { if (!db) return; try { const tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').put(lsSnap(), 'snap'); tx.oncomplete = () => db.close(); } catch (e) {} }); }
function idbSave(now) { if (YT || typeof indexedDB === 'undefined') return; clearTimeout(idbT); if (now) idbWrite(); else idbT = setTimeout(idbWrite, 400); }
function mergeKV(k, a, b) { // a: localStorage, b: yedek
  if (a == null) return b; if (b == null || a === b) return a;
  const csv = (x) => x.split(',').filter(Boolean), uni = () => [...new Set([...csv(a), ...csv(b)])].join(',');
  if (/^dd:(l|e)\d+$/.test(k)) return String(Math.max(+a || 0, +b || 0));
  if (/^dd:h\d+$/.test(k)) return a === '1' || b === '1' ? '1' : a;
  if (/^dd:et\d+$/.test(k)) { try { const all = [...JSON.parse(a), ...JSON.parse(b)], seen = new Set(); return JSON.stringify(all.filter((r) => !seen.has(r.d) && seen.add(r.d)).sort((x, y) => y.w - x.w || y.k - x.k).slice(0, 5)); } catch (e) { return a; } }
  if (k === 'dd-ach' || k === 'dd-seen-dinos' || k === 'dd-seen-en' || k === 'dd-seen-mech' || k === 'dd-skins') return uni();
  if (k === 'dd-perks') { const m = new Map(); for (const x of [...csv(a), ...csv(b)]) { const [p, l] = x.split(':'); m.set(p, Math.max(m.get(p) || 0, +l || 1)); } return [...m].map(([p, l]) => p + ':' + l).join(','); }
  if (k === 'dd-stats') { try { const x = JSON.parse(a), y = JSON.parse(b); for (const [q, v] of Object.entries(y)) x[q] = q === 'types' ? [...new Set([...(x.types || '').split(','), ...String(v).split(',')].filter(Boolean))].join(',') : Math.max(+x[q] || 0, +v || 0); return JSON.stringify(x); } catch (e) { return a; } }
  return a;
}
function idbRestore() {
  return new Promise((res) => { if (typeof indexedDB === 'undefined') return res(); const to = setTimeout(res, 1500);
    idbOpen().then((db) => { if (!db) { clearTimeout(to); return res(); }
      try { const rq = db.transaction('kv', 'readonly').objectStore('kv').get('snap');
        rq.onsuccess = () => { const snap = rq.result || {}; let ch = 0;
          for (const [k, v] of Object.entries(snap)) { let a = null; try { a = localStorage.getItem(k); } catch (e) {} const m = mergeKV(k, a, v); if (m !== a && m != null) { try { localStorage.setItem(k, m); ch++; } catch (e) {} } }
          db.close(); clearTimeout(to); if (ch) setTimeout(() => { try { STATS = JSON.parse(localStorage.getItem('dd-stats') || '{}') || {}; } catch (e) {} }, 0); idbSave(true); res(); };
        rq.onerror = () => { clearTimeout(to); res(); }; } catch (e) { clearTimeout(to); res(); } }); });
}
if (!YT) { addEventListener('pagehide', () => idbSave(true)); document.addEventListener('visibilitychange', () => { if (document.hidden) { try { saveStats(); } catch (e) {} idbSave(true); } });
  try { navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => {}); } catch (e) {} }
store.ready = YT ? YT.game.loadData().then((s) => { try { store.d = JSON.parse(s || '{}') || {}; } catch (e) { store.d = {}; } }).catch(() => {}) : idbRestore();
let sysAudio = true; // platformun ses ayarı
const quiet = () => muted || !sysAudio;
if (YT) {
  addEventListener('error', (ev) => { try { YT.health.logError(); } catch (e) {} }); // hataları YouTube'a bildir
  addEventListener('unhandledrejection', () => { try { YT.health.logError(); } catch (e) {} });
  try { sysAudio = YT.system.isAudioEnabled(); YT.system.onAudioEnabledChange((on) => { sysAudio = on; }); } catch (e) {}
  try {
    YT.system.onPause(() => { if (typeof pause === 'function') pause(true); if (AC) AC.suspend().catch(() => {}); });
    YT.system.onResume(() => { if (AC) AC.resume().catch(() => {}); });
  } catch (e) {}
}
const best = { get(id) { return +store.get('dd:l' + id) || 0; }, set(id, v) { store.set('dd:l' + id, v); } };
// ---- dil: kayıtlı seçim > Playables/cihaz dili; EN'de veri nesneleri yerinde çevrilir
let LANG = 'tr';
function tt(s) { if (LANG !== 'en' || typeof s !== 'string') return s; if (s in EN_DICT) return EN_DICT[s];
  for (const [re, f] of EN_PAT) { const m = s.match(re); if (m) { const r = f(...m); if (r !== s) return r; } } return s; }
function xlate(o, seen) { if (!o || typeof o !== 'object' || seen.has(o)) return; seen.add(o);
  for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === 'string') { if (v in EN_DICT) o[k] = EN_DICT[v]; } else xlate(v, seen); } }
function xlateDom(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { const k = n.nodeValue.trim(); if (k && k in EN_DICT) n.nodeValue = n.nodeValue.replace(k, EN_DICT[k]); }
  for (const el of root.querySelectorAll('[aria-label],[title],[placeholder]')) for (const a of ['aria-label', 'title', 'placeholder']) { const v = el.getAttribute(a); if (v && v in EN_DICT) el.setAttribute(a, EN_DICT[v]); }
}
function setLang(l) {
  if (l !== 'en' || LANG === 'en') return; LANG = 'en'; document.documentElement.lang = 'en';
  const seen = new Set(); for (const o of [DINOS, ENEM, INTRO, LEVELS, TK, LINES, MODES]) xlate(o, seen);
  xlateDom(document.body); $('b-lang').querySelector('span').textContent = 'Türkçe';
}
// ---- ilerleme: bölümler sırayla açılır (adres çubuğuna ?tum=1 hepsini açar), yıldızla Dino Kampı güçlendirmeleri
const ALLOPEN = /[?&]tum=1/.test(location.search);
const unlocked = (id) => ALLOPEN || id === 1 || best.get(id - 1) > 0;
// ---- oyun modları: Hikâye (10 bölüm), Kahramanlık (güçlü hayvanlar + 2 ek dalga), Sonsuz (bitmeyen dalgalar, skor)
let MODE = 'story';
const MODEINFO = { story: ['Hikâye', 'Çiftlik hayvanları yumurtalara göz dikti! Yol kenarındaki yuvalara dokunup dino yerleştir.'],
  hero: ['Kahramanlık', 'Kazandığın bölümler: güçlü hayvanlar, 2 ek dalga ve her bölümde özel bir kural. Her 🛡️ Dino Kampı\'nda 5 ⭐.'],
  endless: ['Sonsuz', 'Dalgalar bitmez, her 5. dalgada boss, her 10. dalgada ödül. Biriken kehribarla 🥚 yumurta al. Kaç dalga dayanabilirsin?'] };
const modeOpen = (id) => MODE === 'story' ? unlocked(id) : ALLOPEN || best.get(id) > 0;
const heroDone = (id) => store.get('dd:h' + id) === '1';
// Kahramanlık kuralları: her bölümde bir zorlaştırma (denge botuyla kazanılabilir olduğu ölçüldü)
const HRULE = { 1: { max: 4, noMeteor: 1 }, 2: { noMeteor: 1 }, 3: { ban: 'raptor', maxLv: 2 }, 4: { maxLv: 2 }, 5: { max: 6 }, 6: { eggs: 10 }, 7: { noHero: 1 }, 8: { amber: 0.7 },
  9: { max: 6 }, 10: { noMeteor: 1 }, 11: { maxLv: 2, eggs: 10 }, 12: { eggs: 10 }, 13: { ban: 'ptera' }, 14: { max: 6 }, 15: { max: 7 }, 16: { noMeteor: 1, noRoar: 1 },
  17: { maxLv: 2 }, 18: { eggs: 10 }, 19: { max: 6 }, 20: { noMeteor: 1 }, 21: { max: 6 }, 22: { noMeteor: 1 }, 23: { maxLv: 2 }, 24: { eggs: 10 }, 25: { max: 6 }, 26: { noHero: 1 }, 27: { maxLv: 2 }, 28: { noMeteor: 1 }, 29: { max: 7 }, 30: { max: 10 } };
const hrule = () => (MODE === 'hero' && LV && HRULE[LV.id]) || {};
function ruleText(r) { const EN = LANG === 'en', o = [];
  if (r.max) o.push(EN ? `Max ${r.max} dinos` : `En çok ${r.max} dino`);
  if (r.noMeteor) o.push(EN ? 'No meteor' : 'Meteor yok');
  if (r.noRoar) o.push(EN ? 'No roar' : 'Kükreme yok');
  if (r.noHero) o.push(EN ? 'No Nest Guardian' : 'Yuva Bekçisi yok');
  if (r.maxLv) o.push(EN ? `Dinos max Lv ${r.maxLv}` : `Dinolar en çok Sv ${r.maxLv}`);
  if (r.eggs) o.push(EN ? `Start with ${r.eggs} eggs` : `${r.eggs} yumurtayla başla`);
  if (r.amber) o.push(EN ? `${Math.round((1 - r.amber) * 100)}% less amber` : `%${Math.round((1 - r.amber) * 100)} az kehribar`);
  if (r.ban) o.push(EN ? `No ${DINOS[r.ban].ad}` : `${DINOS[r.ban].ad} yasak`);
  return o.join(' · '); }
const SHIELD_STARS = 5; // her 🛡️ Dino Kampı'nda 5 yıldız
const heroShields = () => LEVELS.filter((l) => heroDone(l.id)).length;
const endlessBest = (id) => +store.get('dd:e' + id) || 0;
const endlessTop = (id) => { try { return JSON.parse(store.get('dd:et' + id) || '[]'); } catch (e) { return []; } }; // haritanın en iyi 5 koşusu
const playScore = () => totalStars() + LEVELS.reduce((a, l) => a + endlessBest(l.id), 0); // Playables skoru: yıldız + sonsuz modda dayanılan dalgalar
// Sonsuz: biriken kehribarla yumurta alınır (her alışta pahalanır), 10 dalgada bir ödül, rekor geçilince kutlama
const EGG0 = 300, EGGSTEP = 120;
function buyEgg() {
  if (MODE !== 'endless' || !G.running || G.over) return; const c = G.eggCost || EGG0;
  if (G.eggs >= 20) return toast(tt('Yuva dolu: en çok 20 yumurta'));
  if (G.amber < c) return toast(tt('Yeterli kehribar yok'));
  G.amber -= c; G.eggs++; G.eggCost = c + EGGSTEP; stat('eggbuy'); sfx('coin'); popText(LV.nest.x, LV.nest.y - 40, '+1 🥚', '#7cd04a', 30);
  const f = scene.nestFx; if (f) f.tag.setText('🥚 ' + G.eggs); lastUI = ''; updateUI();
}
function endlessCleared() { // bir dalga temizlenince (yalnız Sonsuz)
  const n = G.waves.filter((w) => w.cleared).length, old = endlessBest(LV.id);
  if (n % 10 === 0) { const b = 100 + 10 * n; G.amber += b; banner(LANG === 'en' ? `♾️ Wave ${n}! +${b} 🟠` : `♾️ ${n}. dalga! +${b} 🟠`); sfx('up'); }
  if (old > 0 && n === old + 1) { banner(LANG === 'en' ? '🏆 New record!' : '🏆 Yeni rekor!'); sfx('up'); }
}
const modeHp = (wave) => MODE === 'hero' ? 1.1 : MODE === 'endless' ? 1 + 0.1 * Math.max(0, wave - 4) + 0.008 * Math.max(0, wave - 4) ** 2 : 1; // sonsuz: dalgalar ilerledikçe hızlanan artış
const mkWave = (w) => ({ ...w, started: false, spawned: 0, total: w.groups.reduce((n, g) => n + g[2], 0), alive: 0, cleared: false });
const scaleWave = (w, start, k, name) => ({ start, name, groups: w.groups.map((g) => { const c = [...g]; c[2] = Math.max(1, Math.round(g[2] * k)); return c; }) });
function buildWaves() {
  const w = LV.waves.map((x) => ({ ...x })), NW = LV.waves.length, last = LV.waves[NW - 1];
  if (MODE === 'hero') w.push(scaleWave(LV.waves[NW - 2], last.start + 26, 1.4), scaleWave(last, last.start + 52, 1.3, last.name));
  return w.map(mkWave);
}
function endlessMore() { // sonsuz mod: sıradaki dalgaları üret
  while (G.waves.filter((w) => !w.started).length < 2) {
    const i = G.waves.length, boss = i % 5 === 4, NW = LV.waves.length, base = boss ? LV.waves[NW - 1] : LV.waves[i % (NW - 1)], prev = G.waves[i - 1];
    const w = scaleWave(base, prev.start + 26, 1 + 0.12 * (i - 4), boss ? base.name : undefined);
    if (i >= 8 && !boss) { const mix = LV.waves[(i + 2) % 4]; for (const g of mix.groups) { const c = [...g]; c[2] = Math.max(1, Math.round(g[2] * 0.4 * (1 + 0.06 * (i - 8)))); c[4] = (g[4] || 0) + 4; w.groups.push(c); } } // 9. dalgadan sonra karışık sürüler
    G.waves.push(mkWave(w));
  }
}
// Dino Kampı: kademeli güçlendirmeler (temel), dino aileleri, yardımcılar. Kayıt: "anahtar:kademe" virgüllü.
const PERKS = [
  { k: 'amber', g: 'temel', i: '🟠', ad: 'Kehribar Kesesi', t: [['+40 başlangıç kehribarı', 3], ['+80 başlangıç kehribarı', 5], ['+120 başlangıç kehribarı', 7]] },
  { k: 'meteor', g: 'temel', i: '☄️', ad: 'Büyük Meteor', t: [['Meteor %30 güçlü, 5 sn erken', 3], ['Meteor %60 güçlü, 8 sn erken', 5], ['Meteor %90 güçlü, 10 sn erken', 7]] },
  { k: 'roar', g: 'temel', i: '📣', ad: 'Güçlü Kükreme', t: [['Kükreme 10 sn erken hazır', 2], ['Kükreme 18 sn erken hazır', 4], ['Kükreme 25 sn erken hazır', 6]] },
  { k: 'hero', g: 'temel', i: '🦕', ad: 'Güçlü Bekçi', t: [['Yuva Bekçisi canı ve hasarı +%25', 3], ['Yuva Bekçisi canı ve hasarı +%50', 5], ['Yuva Bekçisi canı ve hasarı +%75', 7]] },
  { k: 'train', g: 'temel', i: '🎓', ad: 'Usta Eğitmen', t: [['Yükseltmeler %10 ucuz', 4], ['Yükseltmeler %18 ucuz', 6], ['Yükseltmeler %25 ucuz', 8]] },
  { k: 'carn', g: 'aile', i: '🦖', ad: 'Etçiller', t: [['Raptor, T-Rex, Carno, Dilo, Spino: +%10 hasar', 8]] },
  { k: 'armor', g: 'aile', i: '🛡️', ad: 'Zırhlılar', t: [['Stego, Ankylo, Trike, Pachy: sersemletme ve geri itme +%25', 8]] },
  { k: 'sky', g: 'aile', i: '🪽', ad: 'Gök ve Deniz', t: [['Ptera, Quetzal, Mosa: +%15 menzil', 8]] },
  { k: 'giant', g: 'aile', i: '🦕', ad: 'Devler ve Sürü', t: [['Brachio, Para, Theri: +%15 alan · Kompi canı +%15', 8]] },
  { k: 'eggshield', g: 'yard', i: '🥚', ad: 'Yumurta Kalkanı', t: [['Her bölümde ilk 2 yumurta kaybını engeller', 6]] },
  { k: 'wave', g: 'yard', i: '🎁', ad: 'Dalga Ödülü', t: [['Dalga temizleme ödülü 40 → 60', 5]] },
  { k: 'sell', g: 'yard', i: '💰', ad: 'Satış İadesi', t: [['Dino satınca %70 yerine %90 geri', 4]] },
  { k: 'fence', g: 'yard', i: '🌿', ad: 'Yuva Çiti', t: [['Yuvanın yakınındaki hayvanlar %20 yavaş', 8]] },
  { k: 'faststart', g: 'yard', i: '⚡', ad: 'Hızlı Başlangıç', t: [['Erken çağrı bonusu 2 kat', 4]] },
];
const PGROUPS = [['temel', 'Temel'], ['aile', 'Aileler'], ['yard', 'Yardımcı']];
const FAM = { carn: ['giga', 'raptor', 'trex', 'carno', 'dilo', 'spino', 'allo', 'bary', 'troo'], armor: ['stego', 'ankylo', 'trike', 'pachy'], sky: ['ptera', 'quetz', 'mosa', 'micro'], giant: ['brachio', 'para', 'theri', 'compy'] };
let PKRAW = null, PKMAP = new Map();
function perkMap() { const raw = store.get('dd-perks') || ''; if (raw !== PKRAW) { PKRAW = raw; PKMAP = new Map(raw.split(',').filter(Boolean).map((x) => { const [k, l] = x.split(':'); return [k, +l || 1]; })); } return PKMAP; }
const perkLv = (k) => perkMap().get(k) || 0;
const famHas = (k, type) => perkLv(k) > 0 && FAM[k].includes(type);
const hasPerk = (k) => perkLv(k) > 0;
const perkSpent = () => PERKS.reduce((a, p) => a + p.t.slice(0, perkLv(p.k)).reduce((b, x) => b + x[1], 0), 0);
const starsLeft = () => totalStars() + heroShields() * SHIELD_STARS - perkSpent();
let campTab = 'temel';
function renderCamp() {
  const left = starsLeft();
  const total = totalStars(), max = LEVELS.length * 3, sh = heroShields();
  $('camp-left').textContent = `${left} ⭐`; $('camp-fill').style.width = Math.round(total / max * 100) + '%';
  $('camp-sub').textContent = (LANG === 'en' ? `Stars to spend · ${total}/${max} earned in Story` : `Harcanabilir yıldız · Hikâye'de ${total}/${max} kazanıldı`) + (sh ? (LANG === 'en' ? ` · 🛡️ ${sh} × ${SHIELD_STARS} ⭐` : ` · 🛡️ ${sh} × ${SHIELD_STARS} ⭐`) : '');
  const card = (p) => { const lv = perkLv(p.k), max = p.t.length, nx = p.t[lv], full = lv >= max;
    const pips = max > 1 ? `<span class="pips">${p.t.map((_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('')}</span>` : '';
    return `<button class="btn perk ${full ? 'own' : left < nx[1] ? 'no' : ''}" data-perk="${p.k}"><span class="i">${p.i}</span><b>${esc(tt(p.ad))}</b>${pips}<span>${esc(tt((full ? p.t[max - 1] : nx)[0]))}</span><span class="c">${full ? (LANG === 'en' ? 'MAX' : 'TAM') : nx[1] + ' ⭐'}</span></button>`; };
  const have = achHave(), hk = hatOn(), on = skinsOn(), EN = LANG === 'en';
  const rwName = (rw) => HATS[rw] ? HATS[rw][0] + ' ' + tt(HATS[rw][1]) : '🎨 ' + tt(SKINS[rw][2]);
  const achs = ACH.map(([k, ic, ad, ds, prog, goal, rw]) => { const ok = have.has(k), v = Math.min(goal, Math.floor(prog()));
    return `<div class="ach ${ok ? 'ok' : ''}"><span class="ai">${ok ? ic : '🔒'}</span><b>${esc(tt(ad))}</b><small>${esc(tt(ds))}</small>
      ${goal > 1 ? `<span class="abar"><i style="width:${Math.round(v / goal * 100)}%"></i></span><small>${v}/${goal}</small>` : ''}<span class="arw">${rwName(rw)}</span></div>`; }).join('');
  const hats = [['', ['🚫', EN ? 'None' : 'Yok']], ...Object.entries(HATS)].map(([k, [ic, nm]]) => { const own = !k || ACH.some((a) => a[6] === k && have.has(a[0]));
    return `<button class="btn wd ${hk === k ? 'sel' : ''} ${own ? '' : 'lk'}" data-hat="${k}" ${own ? '' : 'disabled'}><span class="wi">${!own ? '🔒' : k ? `<img alt="" src="${ASSETS.cosm[k]}">` : ic}</span><small>${esc(tt(nm))}</small></button>`; }).join('');
  const mh = mHatOn(), mf = mFaceOn();
  const mhats = [['', ['🚫', EN ? 'None' : 'Yok']], ...Object.entries(HATS).filter(([k]) => k !== 'h_glasses')].map(([k, [ic, nm]]) => { const own = hatOwn(k);
    return `<button class="btn wd ${mh === k ? 'sel' : ''} ${own ? '' : 'lk'}" data-mhat="${k}" ${own ? '' : 'disabled'}><span class="wi">${!own ? '🔒' : k ? `<img alt="" src="${ASSETS.cosm[k]}">` : ic}</span><small>${esc(tt(nm))}</small></button>`; }).join('');
  const mfaces = [['', ['🚫', EN ? 'None' : 'Yok']], ...Object.entries(FACES)].map(([k, [ic, nm]]) => { const own = faceOwn(k);
    return `<button class="btn wd ${mf === k ? 'sel' : ''} ${own ? '' : 'lk'}" data-mface="${k}" ${own ? '' : 'disabled'}><span class="wi">${!own ? '🔒' : k ? `<img alt="" src="${ASSETS.cosm[k]}">` : ic}</span><small>${esc(tt(nm))}${own || !k ? '' : '<br>' + esc(tt(k === 'f_sun' ? 'Az ve Öz başarımı' : 'Güçlü Bekçi başarımı'))}</small></button>`; }).join('');
  const skins = Object.entries(SKINS).map(([k, [ty, col, nm]]) => { const own = ACH.some((a) => a[6] === k && have.has(a[0])), src0 = ty === 'nest' ? ASSETS.thumbs.prop_yuva : ASSETS.thumbs['dino_' + ty], img = skinThumb(src0, col, (u) => { const e = document.querySelector(`[data-skin="${k}"] img`); if (e) e.src = u; }), hex = '#' + col.toString(16).padStart(6, '0');
    return `<button class="btn wd ${on.has(k) ? 'sel' : ''} ${own ? '' : 'lk'}" data-skin="${k}" ${own ? '' : 'disabled'}><span class="wimg" style="--c:${hex}"><img alt="" src="${img}"></span><small>${own ? esc(tt(nm)) : '🔒 ' + esc(tt(nm))}</small></button>`; }).join('');
  $('perks').innerHTML = PGROUPS.map(([g, n]) => `<div class="psec"><h3>${esc(tt(n))}</h3><div class="pgrid">${PERKS.filter((p) => p.g === g).map(card).join('')}</div></div>`).join('')
    + `<div class="psec"><h3>🏆 ${EN ? 'Achievements' : 'Başarımlar'} <small>${have.size}/${ACH.length}</small></h3><div class="agrid">${achs}</div></div>`
    + `<div class="psec"><h3>👕 ${EN ? 'Wardrobe' : 'Gardırop'} <small>${EN ? 'looks only, no power' : 'yalnız görünüm, güç vermez'}</small></h3><p class="wsub">🦕 ${EN ? 'Nest Guardian: hat' : 'Yuva Bekçisi: şapka'}</p><div class="wgrid">${mhats}</div><p class="wsub">🦕 ${EN ? 'Nest Guardian: glasses' : 'Yuva Bekçisi: gözlük'}</p><div class="wgrid">${mfaces}</div><p class="wsub">${EN ? 'Hat (other dinos)' : 'Şapka (diğer dinolar)'}</p><div class="wgrid">${hats}</div><p class="wsub">${EN ? 'Colors' : 'Renkler'}</p><div class="wgrid">${skins}</div></div>`;
}
const totalStars = () => LEVELS.reduce((a, l) => a + best.get(l.id), 0);
