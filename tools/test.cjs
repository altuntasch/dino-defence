// Dino Defence — otomatik duman testleri (dist/index.html ve dist-playables/index.html üzerinde).
// Çalıştır: node tools/build-game.cjs && node tools/test.cjs   [BAL=1: denge parmak izini de ölç, ~5 dk]
// Her test "✓ ad" ya da "✗ ad: neden" yazar; biri bile başarısızsa çıkış kodu 1 olur.
const { chromium, devices } = require('playwright');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const URL = 'file://' + path.join(ROOT, 'dist', 'index.html');
const PURL = 'file://' + path.join(ROOT, 'dist-playables', 'index.html');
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
  const b = await chromium.launch();
  const T0 = Date.now();

  // 1. açılış ve menüler
  { const { p, ctx } = await page(b, {}, { 'dd:l1': '3' });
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
    const ext = []; p.on('request', (r) => { const u = r.url(); if (!/^(file|data|blob):/.test(u)) ext.push(u); });
    const MOCK = `window.__log=[];const L=(m)=>window.__log.push(m);window.ytgame={IN_PLAYABLES_ENV:true,game:{firstFrameReady(){L('firstFrameReady')},gameReady(){L('gameReady')},loadData(){L('loadData');return Promise.resolve('')},saveData(d){L('saveData');return Promise.resolve()}},
      system:{isAudioEnabled(){return true},onAudioEnabledChange(){},onPause(){},onResume(){},getLanguage(){return Promise.resolve('en-US')}},engagement:{sendScore(s){L('sendScore');return Promise.resolve()}},health:{logError(){L('logError')},logWarning(){}}};`;
    await p.route('https://www.youtube.com/game_api/v1', (r) => r.fulfill({ body: MOCK, contentType: 'application/javascript' }));
    await p.goto(PURL); await p.waitForTimeout(2500);
    await p.evaluate(() => { __dd.startLevel(1); }); await p.waitForTimeout(600); await p.evaluate(() => __dd.finish(true)); await p.waitForTimeout(600);
    const log = await p.evaluate(() => window.__log);
    const other = ext.filter((u) => u !== 'https://www.youtube.com/game_api/v1');
    const need = ['firstFrameReady', 'gameReady', 'saveData', 'sendScore'].filter((k) => !log.includes(k));
    !other.length && !need.length && !errs.length ? ok('Playables: yalnız SDK isteniyor, SDK çağrıları tamam') : bad('Playables', `dış=${other} eksik=${need} hata=${errs}`);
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
  process.exit(fails ? 1 : 0);
})();
