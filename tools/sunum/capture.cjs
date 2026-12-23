// Oynanış kliplerini kare kare çeker: oyun döngüsü uyutulur, her karede game.step(t, 33.33) + ekran görüntüsü (pürüzsüz 30 fps)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), http = require('http');
const OUT = '/tmp/claude-0/s/066565066745/scratchpad/sunum/clips', ROOT = '/home/user/dino-defence';
const SEEN = 'raptor,trex,stego,ptera,mosa,trike,pachy,brachio,compy,spino,dilo,para,ankylo,theri,carno,quetz,allo,micro,bary,troo,giga';
const only = process.argv[2] ? process.argv[2].split(',') : null;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });

const CLIPS = {
  howto: { lv: 1, frames: 270, setup: `G.amber = 400;`,
    at: { 15: `__dd.sheet(0)`, 35: `pick('raptor')`, 55: `pick('raptor')`, 75: `__dd.sheet(3)`, 92: `pick('stego')`, 110: `pick('stego')`, 128: `__dd.sheet(4)`, 143: `pick('raptor')`, 158: `pick('raptor')`,
      172: `document.getElementById('next').click(); for (let i = 0; i < 60 * 5; i++) __dd.step(1 / 60);` } },
  istanbul: { lv: 5, frames: 120, pre: 16, setup: `for (const [i,k] of [[0,'raptor'],[1,'trex'],[2,'stego'],[3,'raptor'],[4,'trike'],[5,'raptor'],[9,'mosa'],[10,'mosa']]) { try { __dd.place(i,k); __dd.upgrade(i); } catch(e){} }` },
  venedik: { lv: 12, frames: 105, pre: 18, setup: `for (let i = 0; i < 10; i++) { try { __dd.place(i, ['raptor','stego','ptera','raptor','trex','mosa','raptor','ptera','stego','raptor'][i]); __dd.upgrade(i); } catch(e){} }` },
  bulut: { lv: 18, frames: 105, pre: 14, setup: `for (let i = 0; i < 9; i++) { try { __dd.place(i, ['raptor','ptera','stego','quetz','raptor','dilo','trex','ptera','raptor'][i]); __dd.upgrade(i); } catch(e){} }` },
  resif: { lv: 25, frames: 105, pre: 16, setup: `for (let i = 0; i < 12; i++) { try { __dd.place(i, ['raptor','mosa','trike','mosa','bary','raptor','stego','mosa','trex','raptor','spino','mosa'][i]); __dd.upgrade(i); } catch(e){} }` },
  final: { lv: 30, frames: 165, pre: 0, waves: 6, setup: `for (const [i,k] of [[3,'raptor'],[9,'raptor'],[12,'mosa'],[13,'mosa'],[5,'giga'],[11,'trike'],[14,'micro'],[1,'trex'],[7,'trex'],[4,'brachio'],[10,'giga'],[0,'raptor'],[6,'raptor']]) { try { __dd.place(i,k); __dd.upgrade(i); __dd.upgrade(i); } catch(e){} }`,
    presim: 49, at: { 20: `{ const e = G.enemies.find((x) => x.def.boss && !x.gone) || G.enemies.find((x) => !x.gone); if (e) __dd.castMeteor(e.x, e.y); }`, 110: `__dd.roar()` } },
  dik: { lv: 4, frames: 120, pre: 14, portrait: true, setup: `for (let i = 0; i < 12; i++) { try { __dd.place(i, ['raptor','trike','ptera','raptor','stego','trex','raptor','ptera','raptor','trike','stego','raptor'][i]); __dd.upgrade(i); } catch(e){} }` },
};

(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r)); const URL = `http://127.0.0.1:${server.address().port}/dist/index.html`;
  const b = await chromium.launch();
  for (const [name, c] of Object.entries(CLIPS)) { if (only && !only.includes(name)) continue;
    const dir = path.join(OUT, name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const ctx = await b.newContext(c.portrait ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 });
    const p = await ctx.newPage(); p.on('pageerror', (e) => console.log(name, 'ERR', e.message));
    await p.addInitScript((s) => { const L = localStorage; L.setItem('dd-tut', 'done'); L.setItem('dd-lang', 'tr'); L.setItem('dd-seen-dinos', s); L.setItem('dd-seen-en', 'x'); L.setItem('dd-hero-tip', '9'); L.setItem('dd-tips', '0'); L.setItem('dd-norot', '1');
      L.setItem('dd-seen-mech', 'water,roof,big,stop,hit,push,slow,light'); L.setItem('dd-gtip', '1'); for (let i = 1; i <= 30; i++) L.setItem('dd:l' + i, '3'); L.setItem('dd-upfx', '9'); L.setItem('dd-mhat', 'h_crown'); }, SEEN);
    await p.goto(URL); await p.waitForTimeout(3500);
    await p.addStyleTag({ content: '#hint,#toast,#tut,#end-poll,#rotpill,#einfo{display:none!important}' });
    await p.evaluate((lv) => __dd.startLevel(lv), c.lv); await p.waitForTimeout(2500);
    await p.evaluate(({ setup, waves, presim, pre }) => { const G = __dd.G; window.G = G; window.pick = (k) => { const b = document.querySelector(`#sheet [data-d="${k}"]`); if (b) b.click(); };
      G.amber = 99999; eval(setup); G.amber = 650;
      if (pre || presim) { for (let k = 0; k < (waves || 2); k++) document.getElementById('next').click(); for (let i = 0; i < 60 * (pre || presim); i++) { __dd.step(1 / 60); G.eggs = Math.max(G.eggs, 17); } } }, c);
    await p.waitForTimeout(300);
    await p.evaluate(() => { __dd.game.loop.sleep(); window.__T = performance.now(); });
    for (let f = 0; f < c.frames; f++) {
      if (c.at && c.at[f]) await p.evaluate((code) => { const G = __dd.G; eval(code); }, c.at[f]);
      await p.evaluate(() => { window.__T += 1000 / 30; __dd.game.step(window.__T, 1000 / 30); const G = __dd.G; if (G && G.eggs < 15) G.eggs = 15; });
      await p.screenshot({ path: path.join(dir, String(f).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 88 });
    }
    console.log(name, c.frames, 'kare'); await ctx.close(); }
  await b.close(); server.close();
})();
