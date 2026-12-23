// Oynanış kliplerini kare kare çeker: oyun döngüsü uyutulur, her karede game.step(t, 33.33) + ekran görüntüsü (pürüzsüz 30 fps)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), http = require('http');
const OUT = '/tmp/claude-0/s/066565066745/scratchpad/sunum/clips', ROOT = '/home/user/dino-defence';
const SEEN = 'raptor,trex,stego,ptera,mosa,trike,pachy,brachio,compy,spino,dilo,para,ankylo,theri,carno,quetz,allo,micro,bary,troo,giga';
const only = process.argv[2] ? process.argv[2].split(',') : null;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });

const UPG = (list) => `for (const [i,k] of ${JSON.stringify(list)}) { try { __dd.place(i,k); __dd.upgrade(i); __dd.upgrade(i); } catch(e){} }`;
const CLIPS = {
  menu: { menu: true, frames: 135 },
  hook: { lv: 29, frames: 165, presim: 24, waves: 3, setup: UPG([[1,'raptor'],[4,'giga'],[10,'dilo'],[6,'trike'],[8,'raptor'],[11,'quetz'],[2,'stego'],[7,'giga'],[9,'raptor'],[0,'raptor'],[3,'ankylo']]) },
  props: { lv: 2, frames: 120, presim: 7, waves: 1, setup: UPG([[0,'raptor'],[2,'stego'],[3,'raptor']]), at: { 25: `__dd.trafficTap(G.traffic[0])`, 70: `__dd.trafficTap(G.traffic[1])` } },
  rain: { lv: 15, frames: 120, presim: 43, waves: 3, setup: UPG([[0,'raptor'],[1,'trex'],[2,'stego'],[3,'raptor'],[4,'trike'],[5,'raptor'],[6,'ptera'],[7,'raptor']]) },
  boss2: { lv: 30, frames: 150, presim: 120, waves: 6, until: `(G.enemies.some((e) => !e.gone && e.def.boss && e.hp / e.max < 0.62))`, setup: UPG([[3,'raptor'],[9,'raptor'],[12,'mosa'],[13,'mosa'],[5,'giga'],[11,'trike'],[14,'micro'],[1,'trex'],[7,'trex'],[4,'brachio'],[10,'giga'],[0,'raptor'],[6,'raptor']]) },
  win: { lv: 12, frames: 120, presim: 10, waves: 2, setup: UPG([[0,'raptor'],[1,'stego'],[2,'ptera'],[3,'raptor'],[4,'trex']]), at: { 5: `G.eggs = 20; __dd.finish(true)` }, noEgg: true },
};

(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r)); const URL = `http://127.0.0.1:${server.address().port}/dist/index.html`;
  const b = await chromium.launch();
  for (const [name, c] of Object.entries(CLIPS)) { if (only && !only.includes(name)) continue;
    const dir = path.join(OUT, name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const ctx = await b.newContext(c.portrait ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 });
    const p = await ctx.newPage(); p.on('pageerror', (e) => console.log(name, 'ERR', e.message));
    await p.addInitScript((s) => { const L = localStorage; L.setItem('dd-tut', 'done'); L.setItem('dd-lang', 'tr'); L.setItem('dd-seen-dinos', s); L.setItem('dd-seen-en', 'x'); L.setItem('dd-hero-tip', '9'); L.setItem('dd-tips', '0'); L.setItem('dd-norot', '1');
      L.setItem('dd-seen-mech', 'water,roof,big,stop,hit,push,slow,light'); L.setItem('dd-gtip', '1'); for (let i = 1; i <= 30; i++) L.setItem('dd:l' + i, '3'); L.setItem('dd-upfx', '9'); L.setItem('dd-mhat', 'h_crown'); L.setItem('dd-ach', 'win1,perfect,stars30,stars60,chick,wool,boss,fly,raft,k1000,k5000,meteor,roar,spec,army,mini,early,shield5,shield20,end10,end25,eggs,act1,act2,act3,wolf,collect,camp,mother'); }, SEEN);
    await p.goto(URL); await p.waitForTimeout(3500);
    await p.addStyleTag({ content: '#hint,#toast,#tut,#end-poll,#rotpill,#einfo{display:none!important}' });
    if (!c.menu) { await p.evaluate((lv) => __dd.startLevel(lv), c.lv); await p.waitForTimeout(2500);
    await p.evaluate(({ setup, waves, presim, pre, until }) => { const G = __dd.G; window.G = G; window.pick = (k) => { const b = document.querySelector(`#sheet [data-d="${k}"]`); if (b) b.click(); };
      G.amber = 99999; eval(setup); G.amber = 650;
      if (pre || presim) { for (let k = 0; k < (waves || 2); k++) document.getElementById('next').click(); for (let i = 0; i < 60 * (pre || presim); i++) { __dd.step(1 / 60); G.eggs = Math.max(G.eggs, 17); if (until && eval(until)) break; } } }, c); }
    await p.waitForTimeout(300);
    await p.evaluate(() => { __dd.game.loop.sleep(); window.__T = performance.now(); window.__V = 0; const Q = []; window.__Q = Q;
      window.setTimeout = (f, ms, ...a) => { const id = Math.random(); Q.push({ at: window.__V + (ms || 0), f, a, id }); return id; }; window.clearTimeout = (id) => { const i = Q.findIndex((x) => x.id === id); if (i >= 0) Q.splice(i, 1); }; });
    for (let f = 0; f < c.frames; f++) {
      if (c.at && c.at[f]) await p.evaluate((code) => { const G = __dd.G; eval(code); }, c.at[f]);
      await p.evaluate((noEgg) => { const dt = 1000 / 30; window.__T += dt; window.__V += dt; __dd.game.step(window.__T, dt);
        const Q = window.__Q; Q.sort((x, y) => x.at - y.at); while (Q.length && Q[0].at <= window.__V) { const j = Q.shift(); try { typeof j.f === 'function' ? j.f(...j.a) : 0; } catch (e) {} }
        for (const an of document.getAnimations()) { if (an.__b === undefined) { an.__b = window.__V; an.pause(); } an.currentTime = window.__V - an.__b; }
        const G = __dd.G; if (!noEgg && G && G.running && !G.over && G.eggs < 15) G.eggs = 15; }, !!c.noEgg);
      await p.screenshot({ path: path.join(dir, String(f).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 88 });
    }
    console.log(name, c.frames, 'kare'); await ctx.close(); }
  await b.close(); server.close();
})();
