// Dino Defence — otomatik duman testleri (dist/index.html ve dist-playables/index.html üzerinde).
// Çalıştır: node tools/build-game.cjs && node tools/test.cjs   [BAL=1: denge parmak izini de ölç, ~5 dk]
// Her test "✓ ad" ya da "✗ ad: neden" yazar; biri bile başarısızsa çıkış kodu 1 olur.
const { chromium, devices } = require('playwright');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
// Oyun gerçek bir sunucudaki gibi http üzerinden açılır (görseller ayrı dosyalar: a/)
const http = require('http'), fs = require('fs');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
let URL, PURL;
const SEEN = 'raptor,trex,stego,ptera,mosa,trike,pachy,brachio,compy,spino,dilo,para,ankylo,theri,carno,quetz,allo,micro,bary,troo,giga';
let fails = 0;
const ok = (n) => console.log('✓ ' + n);
const bad = (n, why) => { fails++; console.log('✗ ' + n + ': ' + why); };

async function page(b, opt = {}, init = {}) {
  const ctx = await b.newContext(opt.device ? { ...devices[opt.device], locale: 'tr-TR' } : { viewport: opt.viewport || { width: 1280, height: 720 }, locale: 'tr-TR' });
  const p = await ctx.newPage(); p.errs = []; p.on('pageerror', (e) => p.errs.push(e.message));
  await p.addInitScript(([init, SEEN]) => { localStorage.setItem('dd-tut', 'done'); localStorage.setItem('dd-hero-tip', '9'); localStorage.setItem('dd-seen-dinos', SEEN);
    for (const [k, v] of Object.entries(init)) localStorage.setItem(k, v); }, [init, SEEN]);
  await p.goto(opt.url || URL); await p.waitForTimeout(opt.wait || 2500);
  return { p, ctx };
}
const run = (p, sec) => p.evaluate((n) => { const D = __dd; for (let i = 0; i < n; i++) D.step(1 / 60); }, Math.round(sec * 60));

(async () => {
  await new Promise((res) => server.listen(0, '127.0.0.1', res)); const base = `http://127.0.0.1:${server.address().port}`;
  URL = base + '/dist/index.html'; PURL = base + '/dist-playables/index.html';
  const b = await chromium.launch();
  const T0 = Date.now();

  // 1. açılış ve menüler
  { const { p, ctx } = await page(b, {}, { 'dd:l1': '3', 'dd:l2': '3', 'dd:l3': '3' });
    const st = await p.evaluate(() => ({ title: document.getElementById('ov-title').classList.contains('open'), boot: !document.getElementById('boot') || document.getElementById('boot').classList.contains('go') }));
    st.title ? ok('açılış: ana menü açık') : bad('açılış', 'ana menü açılmadı');
    for (const [btn, ov] of [['b-camp', 'ov-camp'], ['b-guide', 'ov-guide'], ['b-about', 'ov-about'], ['b-fb-t', 'ov-fb']]) {
      await p.click('#' + btn); await p.waitForTimeout(300);
      const open = await p.evaluate((ov) => document.getElementById(ov).classList.contains('open'), ov);
      open ? ok('menü: ' + btn) : bad('menü: ' + btn, ov + ' açılmadı');
      await p.evaluate((ov) => { document.getElementById(ov).classList.remove('open'); document.getElementById('ov-title').classList.add('open'); }, ov);
    }
    p.errs.length ? bad('menü hataları', p.errs.join(' | ')) : ok('menülerde hata yok');
    await ctx.close(); }

  // 2. yeni oyuncu: yalnız "Oyna", doğrudan 1. bölüm
  { const { p, ctx } = await page(b);
    const vis = await p.evaluate(() => getComputedStyle(document.querySelector('#ov-title [data-mode="hero"]')).display);
    await p.click('#ov-title [data-mode="story"]'); await p.waitForTimeout(1200);
    const lv = await p.evaluate(() => __dd.LV && __dd.LV.id);
    vis === 'none' && lv === 1 ? ok('yeni oyuncu: Oyna → 1. bölüm') : bad('yeni oyuncu', `kahramanlık görünürlüğü=${vis}, bölüm=${lv}`);
    await ctx.close(); }

  // 3. 30 bölümün her biri başlar ve 15 sn hatasız oynar
  { const { p, ctx } = await page(b);
    const levels = await p.evaluate(() => (typeof LEVELS !== 'undefined' ? LEVELS : []).map((l) => l.id));
    const list = levels.length ? levels : Array.from({ length: 30 }, (_, i) => i + 1);
    const bads = [];
    for (const id of list) {
      p.errs = [];
      await p.evaluate((id) => __dd.startLevel(id), id); await p.waitForTimeout(250);
      const r = await p.evaluate(() => { const D = __dd, G = D.G; G.amber = 5000; let placed = 0;
        for (let i = 0; i < D.LV.slots.length && placed < 4; i++) for (const t of ['raptor', 'trex', 'mosa', 'ptera']) if (D.place(i, t)) { placed++; break; }
        for (let i = 0; i < 60 * 15; i++) D.step(1 / 60);
        return { placed, started: G.waves[0].started, spawned: G.waves.reduce((a, w) => a + (w.spawned || 0), 0), eggs: G.eggs }; });
      if (p.errs.length || !r.placed || !r.started || !r.spawned) bads.push(`${id}: ${p.errs[0] || JSON.stringify(r)}`);
    }
    bads.length ? bad(`${list.length} bölüm oynanıyor`, bads.join(' ; ')) : ok(`${list.length} bölümün hepsi başlıyor ve 15 sn hatasız oynuyor`);
    await ctx.close(); }

  // 4. kayıt: kazan, yeniden yükle, yıldız ve sonraki bölüm duruyor
  { const { p, ctx } = await page(b, {}, { 'dd:l1': '3' });
    await p.evaluate(() => { __dd.setMode('story'); __dd.startLevel(2); }); await p.waitForTimeout(400);
    await p.evaluate(() => __dd.finish(true)); await p.waitForTimeout(800);
    await p.reload(); await p.waitForTimeout(2500);
    const v = await p.evaluate(() => localStorage.getItem('dd:l2'));
    +v > 0 ? ok('kayıt: kazanılan bölüm yenilemeden sonra duruyor') : bad('kayıt', 'dd:l2=' + v);
    await ctx.close(); }

  // 5. modlar: Kahramanlık kuralı, Sonsuz'da yumurta alma
  { const { p, ctx } = await page(b, { }, { 'dd:l1': '3', 'dd:l2': '3' });
    const h = await p.evaluate(() => { __dd.setMode('hero'); __dd.startLevel(1); return __dd.maxLv(); });
    const hp = await p.evaluate(() => { const D = __dd; D.G.amber = 9999; let n = 0; for (let i = 0; i < D.LV.slots.length; i++) if (D.place(i, 'raptor')) n++; return n; });
    hp <= 4 ? ok('Kahramanlık: kural (en çok 4 dino) uygulanıyor') : bad('Kahramanlık', 'yerleşen dino ' + hp);
    const e = await p.evaluate(() => { __dd.setMode('endless'); __dd.startLevel(1); const G = __dd.G; G.amber = 9999; G.eggs = 10; __dd.buyEgg(); return G.eggs; });
    e === 11 ? ok('Sonsuz: yumurta alınabiliyor') : bad('Sonsuz', 'yumurta ' + e);
    p.errs.length ? bad('mod hataları', p.errs.join(' | ')) : ok('modlarda hata yok');
    await ctx.close(); }

  // 6. İngilizce: ekranda Türkçe karakterli metin kalmasın
  { const { p, ctx } = await page(b, { url: URL + '?lang=en' }, { 'dd-lang': 'en', 'dd:l1': '3' });
    const found = new Set();
    const grab = async () => { const t = await p.evaluate(() => { const out = [document.body.innerText]; const sc = __dd.S; if (sc) sc.children.list.forEach((o) => { if (o.type === 'Text') out.push(o.text); }); return out.join('\n'); });
      for (const l of t.split('\n')) if (/[ğışçöüİĞŞÇÖÜ]/.test(l)) found.add(l.trim()); };
    await grab();
    for (const id of [1, 13, 27, 30]) { await p.evaluate((id) => __dd.startLevel(id), id); await p.waitForTimeout(300); await run(p, 40); await grab(); }
    const allow = /^Türkçe$|İstanbul|Beylerbeyi|Ankara|Türkiye/; // dil düğmesi "Türkçe" yazar; yer adları
    const left = [...found].filter((l) => l && !allow.test(l));
    left.length ? bad('İngilizce', left.slice(0, 5).join(' | ')) : ok('İngilizce: Türkçe metin kalmadı');
    await ctx.close(); }

  // 7. dik ekran: üst çubuk ekrana sığıyor
  { const { p, ctx } = await page(b, { device: 'iPhone 13' }, { 'dd:l1': '3' });
    await p.evaluate(() => __dd.startLevel(1)); await p.waitForTimeout(600);
    const w = await p.evaluate(() => { const r = document.getElementById('top').getBoundingClientRect(); return { r: r.right, w: innerWidth }; });
    w.r <= w.w + 1 ? ok('dik ekran: arayüz taşmıyor') : bad('dik ekran', JSON.stringify(w));
    p.errs.length ? bad('dik ekran hataları', p.errs.join(' | ')) : 0;
    await ctx.close(); }

  // 8. YouTube Playables paketi: dış istek yok, SDK çağrıları doğru
  { const ctx = await b.newContext({ viewport: { width: 844, height: 390 } }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    const ext = []; p.on('request', (r) => { const u = r.url(); if (!/^(file|data|blob):/.test(u) && !u.startsWith(new globalThis.URL(PURL).origin)) ext.push(u); }); // kendi paketimizin dosyaları dış istek sayılmaz
    const MOCK = `window.__log=[];const L=(m)=>window.__log.push(m);window.ytgame={IN_PLAYABLES_ENV:true,game:{firstFrameReady(){L('firstFrameReady')},gameReady(){L('gameReady')},loadData(){L('loadData');return Promise.resolve('')},saveData(d){L('saveData');return Promise.resolve()}},
      system:{isAudioEnabled(){return true},onAudioEnabledChange(){},onPause(){},onResume(){},getLanguage(){return Promise.resolve('en-US')}},engagement:{sendScore(s){L('sendScore');return Promise.resolve()}},ads:{requestInterstitialAd(){L('inter');return Promise.resolve()},requestRewardedAd(id){L('rew:'+id);return Promise.resolve(true)}},health:{logError(){L('logError')},logWarning(){}}};`;
    await p.route('https://www.youtube.com/game_api/v1', (r) => r.fulfill({ body: MOCK, contentType: 'application/javascript' }));
    await p.goto(PURL); await p.waitForTimeout(2500);
    await p.evaluate(() => { __dd.startLevel(1); }); await p.waitForTimeout(600);
    const yb = await p.evaluate(async () => { const a = __dd.G.amber; document.getElementById('b-adbonus').click(); await new Promise((x) => setTimeout(x, 200)); return __dd.G.amber - a; });
    if (yb !== 100) errs.push('ödüllü reklam bonusu ' + yb);
    await p.evaluate(() => __dd.finish(true)); await p.waitForTimeout(600);
    const log = await p.evaluate(() => window.__log);
    const other = ext.filter((u) => u !== 'https://www.youtube.com/game_api/v1');
    const need = ['firstFrameReady', 'gameReady', 'saveData', 'sendScore', 'rew:start-100-amber'].filter((k) => !log.includes(k));
    !other.length && !need.length && !errs.length ? ok('Playables: yalnız SDK isteniyor, SDK çağrıları tamam') : bad('Playables', `dış=${other} eksik=${need} hata=${errs}`);
    await ctx.close(); }


  // 10. zafer ekranı: yıldızlar fırlar, konfeti, anket (Hikâye'de var, Sonsuz'da yok) ve anket gönderimi
  { const { p, ctx } = await page(b, {}, { 'dd:l1': '3', 'dd:l2': '3' }); const posts = [];
    await p.route('https://script.google.com/**', (r) => { posts.push(r.request().postData() || ''); r.fulfill({ body: 'ok' }); });
    await p.evaluate(() => { __dd.setMode('story'); __dd.startLevel(2); }); await p.waitForTimeout(400); await p.evaluate(() => { __dd.G.eggs = 20; __dd.finish(true); }); await p.waitForTimeout(1200);
    const v = await p.evaluate(() => ({ open: document.getElementById('ov-end').classList.contains('open'), pop: document.getElementById('end-stars').classList.contains('pop'),
      stars: document.querySelectorAll('#end-stars span:not(.off)').length, conf: !!document.getElementById('confetti'), poll: document.getElementById('end-poll').classList.contains('on') }));
    v.open && v.pop && v.stars === 3 && v.conf ? ok('zafer ekranı: 3 yıldız fırlıyor, konfeti yağıyor') : bad('zafer ekranı', JSON.stringify(v));
    if (v.poll) { await p.click('[data-poll="iyi"]'); await p.waitForTimeout(500); }
    const pj = posts[0] ? JSON.parse(posts[0]) : null;
    v.poll && pj && pj.cat === 'anket' && pj.level === 2 && /^iyi/.test(pj.text) ? ok('anket: oy geri bildirim tablosuna gidiyor') : bad('anket', JSON.stringify({ poll: v.poll, pj }));
    await p.evaluate(() => { __dd.setMode('endless'); __dd.startLevel(1); }); await p.waitForTimeout(400); await p.evaluate(() => __dd.finish(false)); await p.waitForTimeout(1000);
    const pe = await p.evaluate(() => document.getElementById('end-poll').classList.contains('on'));
    !pe ? ok('anket: Sonsuz modda sorulmuyor') : bad('anket', 'Sonsuz modda göründü');
    p.errs.length ? bad('zafer ekranı hataları', p.errs.join(' | ')) : 0;
    await ctx.close(); }

  // 11. ilerleme kodu: bir tarayıcıda kopyala, boş tarayıcıda uygula, ilerleme birleşir
  { const { p, ctx } = await page(b, {}, { 'dd:l1': '3', 'dd:l2': '2', 'dd:l3': '1', 'dd:h1': '1', 'dd-perks': 'meteor:2', 'dd-ach': 'win1', 'dd-skins': 's_trex' });
    await p.click('#b-about'); await p.click('#b-pc-copy'); await p.waitForTimeout(600);
    const code = await p.evaluate(() => document.getElementById('pc-text').value); await ctx.close();
    const { p: q, ctx: c2 } = await page(b, {}, { 'dd:l5': '3' });
    await q.click('#b-about'); await q.fill('#pc-text', code); await q.click('#b-pc-use'); await q.waitForTimeout(3500);
    const st = await q.evaluate(() => ['dd:l1', 'dd:l2', 'dd:l3', 'dd:l5', 'dd:h1', 'dd-perks', 'dd-ach', 'dd-skins'].map((k) => localStorage.getItem(k)).join('|'));
    st === '3|2|1|3|1|meteor:2|win1|s_trex' ? ok(`ilerleme kodu: ${code.length} harf, başka tarayıcıda birleşerek yüklendi`) : bad('ilerleme kodu', st);
    await q.click('#b-about'); await q.fill('#pc-text', 'yanlis-kod'); await q.click('#b-pc-use'); await q.waitForTimeout(400);
    const m = await q.evaluate(() => document.getElementById('pc-msg').textContent);
    /okunamadı|Couldn/.test(m) ? ok('ilerleme kodu: bozuk kod reddediliyor') : bad('ilerleme kodu', 'bozuk kod mesajı: ' + m);
    await c2.close(); }

  // 12. gardırop: renkler dokuya işleniyor, şapka ve gözlük kafaya bağlanıyor (tüm dinolar)
  { const { p, ctx } = await page(b, {}, { 'dd:l1': '3', 'dd-hat': 'h_crown', 'dd-mhat': 'h_tophat', 'dd-mface': 'f_sun',
      'dd-skins': 's_trex,s_brachio,s_stego,s_ptera,s_raptor,s_spino,s_maia,s_trike,s_carno,s_ankylo,s_mosa,s_nest,s_pachy,s_dilo,s_allo,s_theri,s_quetz,s_giga' });
    const types = SEEN.split(',').filter((t) => t !== 'compy' && t !== 'micro'); // Kompi yuvaya sürü kurar, Microraptor sürüdür: ikisinde şapka yok
    const r = await p.evaluate((types) => { const out = { placed: 0, hats: 0, skinned: 0, miss: [] };
      for (let i = 0; i < types.length; i += 6) { __dd.startLevel(30); const D = __dd, G = D.G; G.amber = 99999; const used = new Set();
        for (const t of types.slice(i, i + 6)) { let okp = false; for (let s = 0; s < D.LV.slots.length && !okp; s++) if (!used.has(s) && D.place(s, t)) { used.add(s); okp = true; } if (!okp) out.miss.push(t); }
        for (let k = 0; k < 20; k++) D.step(1 / 60);
        for (const d of G.dinos) { out.placed++; if (d.hat) out.hats++; if (/_[0-9a-f]+$/.test(d.rig.images.find(Boolean).texture.key)) out.skinned++; } }
      const h = __dd.G.hero; out.hero = !!(h && h.hat); out.heroSkin = h ? /_[0-9a-f]+$/.test(h.rig.images.find(Boolean).texture.key) : false; return out; }, types);
    const expHats = types.length, expSkin = 16; // 18 rengin ikisi dino değil: Anne Dino ve yuva
    r.placed === types.length && r.hats >= expHats && r.skinned >= expSkin && r.hero && r.heroSkin ? ok(`gardırop: ${r.placed} dino, ${r.hats} şapka, ${r.skinned} renk, Yuva Bekçisi şapka+gözlük+renk`) : bad('gardırop', JSON.stringify(r));
    p.errs.length ? bad('gardırop hataları', p.errs.join(' | ')) : 0;
    await ctx.close(); }

  // 13. Anne Dino: seçim, yola gitme, yoldan uzak dokunuşu reddetme, saldırı çeşitliliği
  { const { p, ctx } = await page(b, {}, { 'dd:l1': '3' });
    await p.evaluate(() => __dd.startLevel(2)); await p.waitForTimeout(400);
    const r = await p.evaluate(() => { const D = __dd, G = D.G, h = G.hero; const o = {};
      D.tap(h.x, h.y - 16); o.sel = h.sel; D.tap(4, 355); o.stillSel = h.sel; D.tap(320, 60); o.dest = !!h.dest; o.selAfter = h.sel;
      const P = D.R && Object.values(D.R); const onRoad = h.dest ? Object.values(D.R).some((r) => r.pts.some((q) => Math.hypot(q.x - h.dest.x, q.y - h.dest.y) < 1)) : false; o.onRoad = onRoad;
      const moves = new Set(); G.amber = 0; h.dest = null; for (let i = 0; i < 60 * 70; i++) { D.step(1 / 60); if (h.lastMove) moves.add(h.lastMove); } o.moves = [...moves]; return o; });
    r.sel && r.stillSel && r.dest && !r.selAfter && r.onRoad ? ok('Yuva Bekçisi: seçiliyor, yoldan uzağa gitmiyor, hedefi yolda') : bad('Yuva Bekçisi hareket', JSON.stringify(r));
    r.moves.length >= 3 ? ok(`Yuva Bekçisi: ${r.moves.length} farklı saldırı kullandı (${r.moves.join(', ')})`) : bad('Yuva Bekçisi saldırı', JSON.stringify(r.moves));
    await ctx.close(); }

  // 14. telefon (yatay): ipucu kutusu alttaki düğmelerin üstüne binmiyor; yüzen yazı sınırı
  { const { p, ctx } = await page(b, { device: 'iPhone 13 landscape' }, { 'dd:l1': '3' });
    await p.evaluate(() => __dd.startLevel(27)); await p.waitForTimeout(500);
    await p.evaluate(() => { const D = __dd, G = D.G; G.amber = 9999; [0, 1, 2, 3, 4, 5, 7, 8].forEach((i) => D.place(i, 'raptor')); for (let i = 0; i < 60 * 40; i++) D.step(1 / 60); });
    await p.evaluate(() => toast('Deneme ipucu: hindi kabarır, Triceratops ve T-Rex iyi gelir.', 4000)); await p.waitForTimeout(400);
    const o = await p.evaluate(() => { const R = (id) => document.getElementById(id).getBoundingClientRect(), t = R('toast'), hit = (a, c) => !(a.right <= c.left || c.right <= a.left || a.bottom <= c.top || c.bottom <= a.top);
      return { abil: hit(t, R('abil')), next: hit(t, R('next')), top: hit(t, R('stats')), live: __dd.S.children.list.filter((x) => x.type === 'Text' && x.depth === 9800 && x.alpha > 0.05 && parseInt(x.style.fontSize) < 42).length }; /* büyük yazılar (boss, kükreme) sınıra dahil değil */ });
    !o.abil && !o.next && !o.top ? ok('telefon: ipucu kutusu düğmelerle çakışmıyor') : bad('telefon ipucu', JSON.stringify(o));
    o.live <= 3 ? ok(`telefon: yüzen yazı sınırı (${o.live} ≤ 3)`) : bad('yüzen yazı', 'aynı anda ' + o.live);
    await p.evaluate(() => { __dd.sheet(0); toast('Kart açıkken ipucu: kartın üstünde durmalı.', 4000); }); await p.waitForTimeout(400);
    const k = await p.evaluate(() => { const a = document.getElementById('toast').getBoundingClientRect(), c = document.getElementById('sheet').getBoundingClientRect(); return { over: !(a.bottom <= c.top || c.bottom <= a.top), open: document.getElementById('sheet').classList.contains('open') }; });
    k.open && !k.over ? ok('telefon: dino kartı açıkken ipucu kartın üstünde') : bad('telefon ipucu/kart', JSON.stringify(k));
    await ctx.close(); }

  // 14b. açılışta ekran dönerse (ana ekran uygulaması) oyun alanı çerçeveyi tam doldurur
  for (const delay of [100, 400, 1500]) { const ctx = await b.newContext({ viewport: { width: 393, height: 852 }, isMobile: true, hasTouch: true }); const p = await ctx.newPage();
    await p.addInitScript(() => { localStorage.setItem('dd-tut', 'done'); localStorage.setItem('dd:l1', '3'); });
    p.goto(URL).catch(() => {}); await p.waitForTimeout(delay); await p.setViewportSize({ width: 852, height: 393 }); await p.waitForTimeout(3000);
    const r = await p.evaluate(() => { const c = document.querySelector('canvas').getBoundingClientRect(), s = document.getElementById('game').getBoundingClientRect(); return [Math.round(c.width), Math.round(s.width)]; });
    Math.abs(r[0] - r[1]) <= 3 ? ok(`döndürme (${delay} ms): oyun alanı çerçeveyi dolduruyor`) : bad(`döndürme (${delay} ms)`, `tuval ${r[0]} / çerçeve ${r[1]}`);
    await ctx.close(); }

  // 14c. ipuçları düğmesi: kapatınca hayvan tanıtımı ve bölüm ipucu çıkmaz, önemli uyarılar çıkar
  { const { p, ctx } = await page(b, { device: 'iPhone 13 landscape' }, { 'dd:l1': '3' });
    await p.evaluate(() => __dd.startLevel(2)); await p.waitForTimeout(500); await p.click('#b-tips'); await p.waitForTimeout(300);
    const off = await p.evaluate(() => localStorage.getItem('dd-tips') === '0' && document.getElementById('b-tips').classList.contains('off'));
    await p.evaluate(() => { localStorage.setItem('dd-seen-en', ''); __dd.startLevel(3); }); await p.waitForTimeout(4600);
    await p.evaluate(() => { const D = __dd; document.getElementById('next').click(); for (let i = 0; i < 60 * 6; i++) D.step(1 / 60); }); await p.waitForTimeout(200);
    const shown = await p.evaluate(() => document.getElementById('toast').classList.contains('show'));
    const r = await p.evaluate(() => { const a = document.getElementById('top').getBoundingClientRect(); return a.right <= innerWidth + 1; });
    off && !shown && r ? ok('ipuçları düğmesi: kapalıyken tanıtım ve ipucu çıkmıyor, üst çubuk sığıyor') : bad('ipuçları düğmesi', JSON.stringify({ off, shown, r }));
    await ctx.close(); }

  // 14d. dik ekran: düğmeler haritanın hemen altında, dino kartı ekrana sığıyor, boşlukta bulanık manzara var
  for (const vp of [{ width: 390, height: 844 }, { width: 375, height: 548 }]) { const { p, ctx } = await page(b, { viewport: vp, isMobile: true, hasTouch: true }, { 'dd:l1': '3' });
    await p.evaluate(() => __dd.startLevel(2)); await p.waitForTimeout(600); await p.evaluate(() => __dd.sheet(0)); await p.waitForTimeout(400);
    const r = await p.evaluate(() => { const q = (i) => document.getElementById(i).getBoundingClientRect(), g = q('game'), a = q('abil'), s = q('sheet'), t = q('top');
      return { gap: Math.round(a.top - g.bottom), sheetIn: s.bottom <= innerHeight && s.top >= g.top, hud: t.bottom <= g.top, bg: !!document.getElementById('pbg').style.backgroundImage }; });
    r.gap >= 0 && r.gap < 40 && r.sheetIn && r.hud && r.bg ? ok(`dik ekran ${vp.width}x${vp.height}: düğmeler haritaya yakın, kart sığıyor`) : bad('dik ekran yerleşimi ' + vp.height, JSON.stringify(r));
    await ctx.close(); }

  // 14e. giriş rozetleri: dalga öncesi her girişte gelen hayvanın resmi ve sayısı, ekran içinde ve üst çubuğun altında değil
  { const { p, ctx } = await page(b, {}, Object.fromEntries(Array.from({ length: 30 }, (_, i) => ['dd:l' + (i + 1), '3'])));
    const bads = [];
    for (const id of [1, 5, 12, 18, 25, 30]) { await p.evaluate((id) => __dd.startLevel(id), id); await p.waitForTimeout(900); const r = await p.evaluate((id) => {
      const S = __dd.S, ms = Object.values(S.guideMk || {}).filter((m) => m.visible); const cam = S.cameras.main;
      return { n: ms.length, out: ms.filter((m) => { const x = m.x - cam.scrollX; return x - m.bw / 2 < -2 || x + m.bw / 2 > cam.width + 2 || m.y - m.bh / 2 < 0 || m.y + m.bh / 2 > 720; }).length,
        cnt: ms.every((m) => m.list.some((o) => o.text && /^×\d+$/.test(o.text))) }; }, id);
      if (!r.n || r.out || !r.cnt) bads.push(id + ':' + JSON.stringify(r)); }
    bads.length ? bad('giriş rozetleri', bads.join(' ; ')) : ok('giriş rozetleri: her girişte ne geldiği ve kaç tane, ekran içinde');
    await ctx.close(); }

  // 14f. yeni oyuncu: Kamp 3. bölüm bitmeden gizli; 1. bölümde iki dino; ilk kez görülen yuva türü etiketlenir (bir kez)
  { const { p, ctx } = await page(b, {}, { 'dd-seen-dinos': '' });
    const camp0 = await p.evaluate(() => getComputedStyle(document.getElementById('b-camp')).display === 'none');
    const l1 = await p.evaluate(() => __dd.LEVELS[0].dinos.length);
    await p.evaluate(() => { localStorage.setItem('dd-seen-mech', ''); __dd.startLevel(3); }); await p.waitForFunction(() => __dd.S.fsTx, null, { timeout: 8000 }).catch(() => {});
    const lab = await p.evaluate(() => (__dd.S.fsTx || []).map((t) => t.text));
    await p.evaluate(() => __dd.startLevel(3)); await p.waitForFunction(() => __dd.S.fsTx, null, { timeout: 8000 }).catch(() => {});
    const lab2 = await p.evaluate(() => (__dd.S.fsTx || []).length);
    camp0 && l1 === 2 && lab.length >= 1 && lab2 === 0 ? ok('yeni oyuncu: Kamp gizli, 1. bölümde 2 dino, yeni yuva türü bir kez etiketleniyor') : bad('yeni oyuncu sadeliği', JSON.stringify({ camp0, l1, lab, lab2 }));
    await ctx.close(); }

  // 14g. portal paketleri: sahte SDK ile açılış/oyun sinyalleri, bölüm arası reklam (seyrek), ödüllü devam ve başlangıç bonusu
  { const MOCKS = {
      crazygames: ['https://sdk.crazygames.com/crazygames-sdk-v3.js', `window.CrazyGames={SDK:{init(){L('init');return Promise.resolve()},game:{loadingStart(){L('loadingStart')},loadingStop(){L('loaded')},gameplayStart(){L('start')},gameplayStop(){L('stop')},happytime(){L('happy')},settings:{muteAudio:true},addSettingsChangeListener(){L('settingsListener')}},data:{getItem(k){return k==='dd-save'?JSON.stringify({'dd:l7':'2'}):null},setItem(k,v){if(k==='dd-save')window.__cgsave=v}},ad:{requestAd(t,c){L('ad:'+t);c.adStarted();setTimeout(()=>c.adFinished(),60)}}}};`],
      poki: ['https://game-cdn.poki.com/scripts/v2/poki-sdk.js', `window.PokiSDK={init(){L('init');return Promise.resolve()},gameLoadingFinished(){L('loaded')},gameplayStart(){L('start')},gameplayStop(){L('stop')},commercialBreak(f){L('ad:midgame');f&&f();return new Promise(r=>setTimeout(r,60))},rewardedBreak(f){L('ad:rewarded');f&&f();return new Promise(r=>setTimeout(()=>r(true),60))}};`],
      gamedistribution: ['https://html5.api.gamedistribution.com/main.min.js', `L('init');window.gdsdk={showAd(t){L('ad:'+(t==='rewarded'?'rewarded':'midgame'));return new Promise(r=>setTimeout(r,60))}};`] };
    const bads = [];
    for (const [name, [src, body]] of Object.entries(MOCKS)) {
      const ctx = await b.newContext({ viewport: { width: 1280, height: 720 } }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
      await p.addInitScript(() => { window.__log = []; const r = Date.now; let off = 0; Date.now = () => r() + off; window.__adv = (ms) => { off += ms; };
        localStorage.setItem('dd-tut', 'done'); localStorage.setItem('dd-seen-dinos', 'raptor,trex,stego,ptera,mosa,trike'); localStorage.setItem('dd-seen-mech', 'water,roof,big,stop,hit,push,slow,light'); for (let i = 1; i <= 6; i++) localStorage.setItem('dd:l' + i, '3'); });
      await p.route(src, (r) => r.fulfill({ body: 'var L=(m)=>window.__log.push(m);' + body, contentType: 'application/javascript' }));
      await p.goto(URL.replace('/dist/index.html', `/dist-portals/${name}/index.html`)); await p.waitForTimeout(2500);
      const r = await p.evaluate(async () => { const D = __dd, log = window.__log, wait = (ms) => new Promise((x) => setTimeout(x, ms));
        D.startLevel(2); await wait(400); const bonusBtn = getComputedStyle(document.getElementById('b-adbonus')).display !== 'none';
        const a0 = D.G.amber; document.getElementById('b-adbonus').click(); await wait(300); const bonus = D.G.amber - a0;
        D.G.eggs = 0; D.finish(false); await wait(900); const rv = getComputedStyle(document.getElementById('b-revive')).display !== 'none';
        document.getElementById('b-revive').click(); await wait(300); const revived = !D.G.over && D.G.eggs === 5;
        D.finish(true); await wait(900); const before = log.filter((x) => x === 'ad:midgame').length;
        document.getElementById('b-again').click(); await wait(300); D.finish(true); await wait(900); window.__adv(200000); document.getElementById('b-again').click(); await wait(400);
        const mid = log.filter((x) => x === 'ad:midgame').length - before;
        const cg = window.CrazyGames ? { pulled: localStorage.getItem('dd:l7') === '2', pushed: !!window.__cgsave && JSON.parse(window.__cgsave)['dd:l1'] === '3', mute: D.quiet() } : null;
        return { log: [...new Set(log)].join(','), bonusBtn, bonus, rv, revived, mid, adHold: !!D.G.adHold, cg }; });
      const need = ['init', 'loaded', 'start', 'stop', 'ad:rewarded'].filter((k) => !r.log.split(',').includes(k) && !(name === 'gamedistribution' && ['loaded', 'start', 'stop'].includes(k)));
      if (r.cg && !(r.cg.pulled && r.cg.pushed && r.cg.mute && r.log.includes('settingsListener'))) bads.push(name + ' veri/ses ' + JSON.stringify(r.cg));
      if (need.length || !r.bonusBtn || r.bonus !== 100 || !r.rv || !r.revived || r.mid !== 1 || r.adHold || errs.length) bads.push(name + ' ' + JSON.stringify({ need, ...r, errs }));
      await ctx.close(); }
    bads.length ? bad('portal paketleri', bads.join(' ; ')) : ok('portal paketleri (CrazyGames, Poki, GameDistribution): sinyaller, seyrek bölüm arası reklam, ödüllü devam ve bonus');
  }
  // reklamsız sürümde reklam düğmeleri hiç görünmez
  { const { p, ctx } = await page(b, {}, { 'dd:l1': '3' });
    const r = await p.evaluate(async () => { __dd.startLevel(2); await new Promise((x) => setTimeout(x, 400)); const a = getComputedStyle(document.getElementById('b-adbonus')).display;
      __dd.G.eggs = 0; __dd.finish(false); await new Promise((x) => setTimeout(x, 900)); return { a, rv: getComputedStyle(document.getElementById('b-revive')).display, ads: __dd.PLAT.adsOn }; });
    r.a === 'none' && r.rv === 'none' && !r.ads ? ok('reklamsız sürüm: reklam düğmesi yok') : bad('reklamsız sürüm', JSON.stringify(r));
    await ctx.close(); }

  // 15. Kahramanlık ve Sonsuz: 30 bölümün hepsi hatasız başlıyor (Sonsuz'da final 6 dalgalı)
  { const { p, ctx } = await page(b, {}, Object.fromEntries(Array.from({ length: 30 }, (_, i) => ['dd:l' + (i + 1), '3'])));
    const bads = [];
    for (const mode of ['hero', 'endless']) for (let id = 1; id <= 30; id++) { p.errs = [];
      const r = await p.evaluate(([m, id]) => { __dd.setMode(m); __dd.startLevel(id); const D = __dd, G = D.G; G.amber = 5000; for (let i = 0; i < 4; i++) D.place(i, 'raptor');
        for (let i = 0; i < 60 * 15; i++) D.step(1 / 60); return { n: G.waves.length, s: G.waves[0].started }; }, [mode, id]);
      if (p.errs.length || !r.s || !r.n) bads.push(`${mode} ${id}: ${p.errs[0] || JSON.stringify(r)}`); }
    bads.length ? bad('Kahramanlık/Sonsuz 30 bölüm', bads.slice(0, 4).join(' ; ')) : ok('Kahramanlık ve Sonsuz: 30 bölümün hepsi hatasız');
    const e = await p.evaluate(() => { __dd.setMode('endless'); __dd.startLevel(30); const G = __dd.G; G.amber = 99999; for (let i = 0; i < 14; i++) __dd.place(i, i > 11 ? 'mosa' : 'giga');
      for (let i = 0; i < 60 * 260; i++) { __dd.step(1 / 60); G.eggs = 20; if (G.over) break; } return { waves: G.waves.filter((w) => w.started).length, boss: G.waves.some((w) => w.name) }; });
    e.waves >= 6 ? ok(`Sonsuz final: ${e.waves} dalga oynandı, hata yok`) : bad('Sonsuz final', JSON.stringify(e));
    p.errs.length ? bad('Sonsuz final hataları', p.errs.join(' | ')) : 0;
    await ctx.close(); }

  await b.close();

  // 9. (isteğe bağlı) denge parmak izi: akıllı oyuncu bilinen aralıkta kazanıyor
  if (process.env.BAL) {
    const { execFileSync } = require('child_process');
    for (const [lv, lo] of [[1, 16], [10, 16], [20, 16], [25, 1], [30, 4]]) {
      const out = execFileSync('node', [path.join(__dirname, 'balance.cjs')], { env: { ...process.env, LVL: String(lv), RUNS: '1', S: 'smart', SPEC: 'mix' }, encoding: 'utf8' });
      const m = out.match(/"win":(\w+),"eggs":(\d+)/);
      m && m[1] === 'true' && +m[2] >= lo ? ok(`denge ${lv}: ${m[2]} yumurta`) : bad(`denge ${lv}`, m ? `${m[1]} ${m[2]}` : 'sonuç yok');
    }
  }
  console.log(`\n${fails ? '✗ ' + fails + ' test başarısız' : '✓ tüm testler geçti'} (${Math.round((Date.now() - T0) / 1000)} sn)`);
  server.close(); process.exit(fails ? 1 : 0);
})();
