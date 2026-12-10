// js/meta.js: Başarımlar ve gardırop: istatistikler, renk değiştirme, şapka/gözlük yerleştirme.
// ===================================================================== başarımlar ve gardırop (kozmetik: güç vermez)
let STATS = (() => { try { return JSON.parse(store.get('dd-stats') || '{}') || {}; } catch (e) { return {}; } })();
const stat = (k, n = 1) => { STATS[k] = (STATS[k] || 0) + n; };
const saveStats = () => store.set('dd-stats', JSON.stringify(STATS));
const WOOL = /^(koyun|kuzu|tiftik|koc|devkeci|yak|firavun|balonkoc|bulutkoc|misk)$/, CHICK = /^(tavuk|horoz|devhoroz|hindi)$/;
const lvWon = (a, b) => LEVELS.filter((l) => l.id >= a && l.id <= b).every((l) => best.get(l.id) > 0);
const maxEndless = () => Math.max(0, ...LEVELS.map((l) => endlessBest(l.id)));
// [anahtar, simge, ad, açıklama, ilerleme(sayı), hedef, ödül]
const ACH = [
  ['win1', '🏁', 'İlk Zafer', 'Bir bölüm kazan', () => STATS.wins || 0, 1, 'h_cap'],
  ['perfect', '💯', 'Kusursuz', 'Bir bölümü 20 yumurtayla kazan', () => STATS.perfect || 0, 1, 's_trex'],
  ['stars30', '⭐', 'Yıldız Avcısı', 'Hikâye\'de 30 yıldız topla', totalStars, 30, 's_brachio'],
  ['stars60', '🌟', 'Yıldız Ustası', 'Hikâye\'de 60 yıldız topla', totalStars, 60, 'h_tophat'],
  ['chick', '🐔', 'Tavuk Kovalayan', '200 tavuk, horoz ya da hindi püskürt', () => STATS.chick || 0, 200, 'h_flower'],
  ['wool', '✂️', 'Yün Makası', '150 yünlü hayvan püskürt', () => STATS.wool || 0, 150, 's_stego'],
  ['boss', '👑', 'Boss Avcısı', '25 boss yen', () => STATS.boss || 0, 25, 'h_helmet'],
  ['fly', '🕊️', 'Kuş Gözlemcisi', '100 uçan hayvan düşür', () => STATS.fly || 0, 100, 's_ptera'],
  ['raft', '⛵', 'Gemi Batıran', '30 tekne batır', () => STATS.raft || 0, 30, 'h_pirate'],
  ['k1000', '🦖', 'Bin Hayvan', 'Toplam 1000 hayvan püskürt', () => STATS.kills || 0, 1000, 's_raptor'],
  ['k5000', '🦕', 'Beş Bin Hayvan', 'Toplam 5000 hayvan püskürt', () => STATS.kills || 0, 5000, 's_spino'],
  ['meteor', '☄️', 'Meteor Ustası', '50 meteor düşür', () => STATS.meteor || 0, 50, 'h_cowboy'],
  ['roar', '📣', 'Kükreyen Bekçi', '50 kez kükre', () => STATS.roar || 0, 50, 's_maia'],
  ['spec', '🎖️', 'Usta Eğitmen', '20 dinoyu 4. seviyeye çıkar', () => STATS.spec || 0, 20, 'h_grad'],
  ['army', '🪖', 'Kalabalık Ordu', 'Bir bölümde 10 dino diz', () => STATS.army || 0, 10, 's_trike'],
  ['mini', '🎯', 'Az ve Öz', 'Bir bölümü en çok 4 dinoyla kazan', () => STATS.mini || 0, 1, 'h_glasses'],
  ['early', '⏩', 'Sabırsız', 'Dalgayı 50 kez erken çağır', () => STATS.early || 0, 50, 's_carno'],
  ['shield5', '🛡️', 'Kahraman', 'Kahramanlık\'ta 5 kalkan', heroShields, 5, 's_ankylo'],
  ['shield20', '🏆', 'Büyük Kahraman', 'Kahramanlık\'ta 20 kalkan', heroShields, 20, 'h_crown'],
  ['end10', '♾️', 'Sonsuz Yolcu', 'Sonsuz\'da 10 dalgaya dayan', maxEndless, 10, 's_mosa'],
  ['end25', '🌌', 'Sonsuz Efsane', 'Sonsuz\'da 25 dalgaya dayan', maxEndless, 25, 's_nest'],
  ['eggs', '🥚', 'Yumurta Bakıcısı', 'Sonsuz\'da 10 yumurta al', () => STATS.eggbuy || 0, 10, 'h_santa'],
  ['act1', '📗', '1. Perde', '1–10. bölümleri kazan', () => (lvWon(1, 10) ? 1 : 0), 1, 's_pachy'],
  ['act2', '📘', '2. Perde', '11–20. bölümleri kazan', () => (lvWon(11, 20) ? 1 : 0), 1, 's_dilo'],
  ['act3', '📙', '3. Perde', '21–30. bölümleri kazan', () => (lvWon(21, 30) ? 1 : 0), 1, 's_giga'],
  ['wolf', '🐺', 'Kurt Avcısı', '100 kurt püskürt', () => STATS.wolf || 0, 100, 's_allo'],
  ['collect', '📖', 'Dino Koleksiyoncusu', '18 farklı dinoyu sahaya koy', () => (STATS.types || '').split(',').filter(Boolean).length, 18, 's_theri'],
  ['camp', '🏕️', 'Kamp Lideri', 'Dino Kampı\'nda 50 yıldız harca', () => perkSpent(), 50, 'h_bow'],
  ['mother', '🦕', 'Güçlü Bekçi', 'Yuva Bekçisi\'ni bir bölümde 3. seviyeye çıkar', () => STATS.mother || 0, 1, 's_quetz'],
];
const HATS = { h_cap: ['🧢', 'Şapka'], h_tophat: ['🎩', 'Silindir'], h_flower: ['🌸', 'Çiçek'], h_helmet: ['⛑️', 'Kask'], h_pirate: ['🏴‍☠️', 'Korsan bayrağı'], h_cowboy: ['🤠', 'Kovboy'],
  h_grad: ['🎓', 'Mezuniyet kepi'], h_glasses: ['🕶️', 'Güneş gözlüğü'], h_crown: ['👑', 'Taç'], h_santa: ['🎅', 'Noel şapkası'], h_bow: ['🎀', 'Fiyonk'] };
// renkler gövdenin asıl rengini (en baskın ton) hedef renge çevirir; ağız, göz, karın ve süsler kendi renginde kalır
const SKINS = { s_trex: ['trex', 0xf2b630, 'Altın T-Rex'], s_brachio: ['brachio', 0xff7ec0, 'Pembe Brachio'], s_stego: ['stego', 0x22c87a, 'Zümrüt Stego'], s_ptera: ['ptera', 0x7cd4ff, 'Buz Ptera'],
  s_raptor: ['raptor', 0xe0362c, 'Kızıl Raptor'], s_spino: ['spino', 0x4a50c8, 'Gece Spino'], s_maia: ['maia', 0x9a5ad8, 'Kraliyet Bekçi'], s_trike: ['trike', 0xff6a1a, 'Lav Trike'],
  s_carno: ['carno', 0x8a4ad8, 'Mor Carno'], s_ankylo: ['ankylo', 0x9aa6b8, 'Çelik Ankylo'], s_mosa: ['mosa', 0x1ec8b8, 'Turkuaz Mosa'], s_nest: ['nest', 0xf2b630, 'Altın Yuva'],
  s_pachy: ['pachy', 0xc07a30, 'Bronz Pachy'], s_dilo: ['dilo', 0xf2e030, 'Limon Dilo'], s_allo: ['allo', 0xc4ccd8, 'Gümüş Allo'], s_theri: ['theri', 0x8ad8ff, 'Buz Theri'], s_quetz: ['quetz', 0xff8a3a, 'Gün Batımı Quetzal'], s_giga: ['giga', 0x7a8698, 'Kül Giga'] };
const achHave = () => new Set((store.get('dd-ach') || '').split(',').filter(Boolean));
const hatOn = () => store.get('dd-hat') || '';
const FACES = { f_reading: ['👓', 'Gözlük'], f_sun: ['🕶️', 'Güneş gözlüğü'], f_mono: ['🧐', 'Tek gözlük'] }; // Yuva Bekçisi'nin yüz aksesuarları
const mHatOn = () => store.get('dd-mhat') ?? '', mFaceOn = () => store.get('dd-mface') ?? ''; // varsayılan: aksesuarsız Yuva Bekçisi
const faceOwn = (k) => !k || k === 'f_reading' || (k === 'f_sun' && hatOwn('h_glasses')) || (k === 'f_mono' && achHave().has('mother'));
const hatOwn = (k) => !k || ACH.some((a) => a[6] === k && achHave().has(a[0]));
const skinsOn = () => new Set((store.get('dd-skins') || '').split(',').filter(Boolean));
const skinFor = (type) => { const on = skinsOn(); for (const [k, v] of Object.entries(SKINS)) if (v[0] === type && on.has(k)) return v[1]; return 0; };
function achCheck(quiet) {
  const have = achHave(); let n = 0;
  for (const [k, ic, ad, , prog, goal, rw] of ACH) if (!have.has(k) && prog() >= goal) { have.add(k); n++;
    if (!quiet) { const r = HATS[rw] ? HATS[rw][0] + ' ' + tt(HATS[rw][1]) : '🎨 ' + tt(SKINS[rw][2]);
      setTimeout(() => { banner(`🏆 ${tt(ad)}!`); toast((LANG === 'en' ? 'Achievement! Unlocked: ' : 'Başarım! Açılan ödül: ') + r, 3200); sfx('up'); }, 600 + n * 1600); } }
  if (n) store.set('dd-ach', [...have].join(','));
}
// ---- gerçek renk değiştirme: dokunun baskın gövde tonunu hedef renge çevirir (ton/doygunluk değişir, gölge-ışık korunur)
function rgb2hsl(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; if (mx === mn) return [0, 0, l];
  const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, s, l]; }
function hsl2rgb(h, s, l) { const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)); return [f(0) * 255, f(8) * 255, f(4) * 255]; }
function recolorData(px, hex) {
  const T = rgb2hsl(hex >> 16 & 255, hex >> 8 & 255, hex & 255), bins = new Float32Array(36), hd = (a, b) => { const x = Math.abs(a - b) % 360; return x > 180 ? 360 - x : x; };
  for (let i = 0; i < px.length; i += 4) { if (px[i + 3] < 120) continue; const [h, s, l] = rgb2hsl(px[i], px[i + 1], px[i + 2]); if (s > 0.2 && l > 0.15 && l < 0.85) bins[Math.floor(h / 10) % 36] += s; }
  let b0 = 0; for (let i = 1; i < 36; i++) if (bins[i] > bins[b0]) b0 = i;
  const H0 = b0 * 10 + 5, ok = (h, s, l) => s > 0.12 && l > 0.1 && l < 0.9 && hd(h, H0) <= 28;
  let sl = 0, ss = 0, n = 0; for (let i = 0; i < px.length; i += 4) { if (px[i + 3] < 120) continue; const [h, s, l] = rgb2hsl(px[i], px[i + 1], px[i + 2]); if (ok(h, s, l)) { sl += l; ss += s; n++; } }
  if (!n) return; const mL = sl / n, mS = ss / n;
  for (let i = 0; i < px.length; i += 4) { if (!px[i + 3]) continue; const [h, s, l] = rgb2hsl(px[i], px[i + 1], px[i + 2]); if (!ok(h, s, l)) continue;
    const [r, g, b] = hsl2rgb(T[0], Math.max(0, Math.min(1, T[1] * (0.7 + 0.3 * s / mS))), Math.max(0.06, Math.min(0.94, l + (T[2] - mL)))); px[i] = r; px[i + 1] = g; px[i + 2] = b; }
}
function recolorCanvas(img, hex) { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
  const id = x.getImageData(0, 0, c.width, c.height); recolorData(id.data, hex); x.putImageData(id, 0, 0); return c; }
function skinTex(rk, type) { // giydirilmiş doku anahtarı (yoksa üretir)
  const c = skinFor(type); if (!c || !scene.textures.exists(tex(rk))) return tex(rk); const key = tex(rk) + '_' + c.toString(16);
  if (!scene.textures.exists(key)) scene.textures.addCanvas(key, recolorCanvas(scene.textures.get(tex(rk)).getSourceImage(), c));
  return key;
}
const SKTH = {}; // gardırop önizlemeleri (renk değiştirilmiş küçük resimler)
function skinThumb(src, hex, cb) { const k = src.length + ':' + src.slice(-40) + ':' + hex; if (SKTH[k]) return SKTH[k]; const im = new Image(); im.onload = () => { SKTH[k] = recolorCanvas(im, hex).toDataURL(); cb && cb(SKTH[k]); }; im.src = src; return src; }
// ---- şapka ve gözlük: export-rig'in hesapladığı kafa noktalarına oturur (göz büyüklüğüne göre ölçeklenir)
const ANCH = Object.fromEntries(Object.entries(ASSETS.chars).filter(([, c]) => c.json.anchors).map(([k, c]) => [k, c.json.anchors]));
const ANCHFIX = { trike: { eyeHat: -6 } }; // dino başına ince ayar: hat [dx, dy], s ölçek, eyeHat: şapkayı gözün hemen üstüne koy (yaka/ibik önünde)
const FACEKEYS = { h_glasses: 1, f_sun: 1, f_reading: 1, f_mono: 1 };
function dressDino(d, hk = hatOn(), fk = '') { // gardırop: şapka ve (Yuva Bekçisi'nde) gözlük; renk dokuyla gelir
  if (d.type === 'compy' || d.type === 'micro') return;
  const A = ANCH['dino_' + d.type]; if (!A) return;
  const items = [hk, fk].filter((x) => x && ASSETS.cosm[x] && scene.textures.exists('cosm_' + x)); if (!items.length) return;
  const bi = d.rig.rig.data.index[A.bone]; if (bi == null) return;
  const fx = ANCHFIX[d.type] || {}, k = A.eye[2] / 8 * 0.5 * (fx.s || 1), c2 = scene.add.container(0, 0);
  for (const it of items) { const face = FACEKEYS[it];
    const p = face ? [A.eye[0], A.eye[1]] : fx.eyeHat != null ? [A.eye[0] - 2, A.eye[1] - A.eye[2] + fx.eyeHat] : [A.hat[0] + (fx.hat ? fx.hat[0] : 0), A.hat[1] + 3 + (fx.hat ? fx.hat[1] : 0)];
    c2.add(scene.add.image(p[0], p[1], 'cosm_' + it).setOrigin(0.5, face ? 0.5 : 100 / 128).setScale(face ? Math.max(6.5, A.eye[2]) / 8 * 0.5 : k)); }
  d.rig.container.add(c2); d.hat = { c: c2, bi };
}
const hatFollow = (d) => { if (d.hat) { const m = d.rig.rig.world[d.hat.bi]; d.hat.c.setPosition(m[4], -m[5]).setRotation(Math.atan2(-m[1], m[0])); } };

