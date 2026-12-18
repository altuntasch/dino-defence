// js/scene.js: Phaser sahnesi: bölüm başına görsel yükleme ve sahne kurulumu.
// ===================================================================== Phaser sahnesi
const RIGDATA = {}, ATL = {};
for (const [k, c] of Object.entries(ASSETS.chars)) { RIGDATA[k] = DinoRig.parse(c.json); ATL[k] = DinoRig.parseAtlas(c.atlas); }
const tex = (k) => 'c_' + k;
const TXT = (size, col = '#fffaf0') => ({ fontFamily: '"Baloo 2", sans-serif', fontSize: `${size}px`, fontStyle: '800', color: col, stroke: '#2a1a12', strokeThickness: 7 });

const levelBgs = (L) => [L.bg, L.tide && L.tide.img, L.lights].filter(Boolean);
function levelChars(L) { // bölümde kullanılabilecek karakter atlasları: tüm dinolar + yuvalar + bölümün hayvanları (yolcu, çağrılan, binici dahil) + menü hayvanları
  const out = new Set(Object.keys(ASSETS.chars).filter((k) => k.startsWith('dino_') || k.startsWith('prop_')));
  const add = (t, seen = new Set()) => { const d = ENEM[t]; if (!d || seen.has(t)) return; seen.add(t); out.add('enemy_' + (d.sprite || t));
    for (const x of [...(d.passengers || []), ...(d.cargo || []), ...(d.summon ? [d.summon[0]] : [])]) add(x, seen); };
  for (const w of L.waves) for (const g of w.groups) add(g[0]);
  for (const t of ['tavuk', 'kuzu', 'koyun', 'dana', 'hindi', 'bizon', 'horoz', 'antilop']) add(t); // devhoroz/rodeo çağrıları ve menü sahnesi
  return out;
}
function bootDone() { const b = $('boot'); if (!b || b.classList.contains('go')) return; PLAT.loaded(); clearInterval(window.__bootT); $('bootfill').style.width = '100%';
  setTimeout(() => { b.classList.add('go'); setTimeout(() => b.remove(), 500); }, 180); }
setTimeout(bootDone, 6000); // her ihtimale karşı
class Play extends Phaser.Scene {
  constructor() { super('play'); }
  preload() { // yalnız bu bölümün gördüğü görseller (hepsini birden çözmek açılışta takılmaya yol açıyordu); yüklenmiş olanlar atlanır
    for (const k of levelBgs(LV)) if (ASSETS.bgs[k] && !this.textures.exists(k)) this.load.image(k, ASSETS.bgs[k]);
    for (const k of levelChars(LV)) if (ASSETS.chars[k] && !this.textures.exists(tex(k))) this.load.image(tex(k), ASSETS.chars[k].png);
    for (const w of LV.waves) for (const g of w.groups) { const d = ENEM[g[0]]; if (!d || d.raft) continue; const key = 'enemy_' + (d.sprite || g[0]); if (ASSETS.thumbs[key] && !this.textures.exists('th_' + key)) this.load.image('th_' + key, ASSETS.thumbs[key]); } // giriş rozetleri için küçük resimler
    for (const [k, v] of Object.entries(ASSETS.cosm)) if (!this.textures.exists('cosm_' + k)) this.load.image('cosm_' + k, v);
  }
  create() {
    scene = this; this.guideG = null; this.guideMk = null; this.fsTx = null; this.fsShow = null; // yeni bölüm: yol göstergesi yeniden kurulur
    if (YT && !Play.ready) { Play.ready = 1; try { YT.game.firstFrameReady(); } catch (e) {} store.ready.then(() => { try { YT.game.gameReady(); } catch (e) {} }); }
    { const bgi = this.add.image(-MARG * U, 0, LV.bg).setOrigin(0).setDisplaySize(WMAX, H); // arka plan biraz sakin: dinolar ve hayvanlar öne çıksın
      if (bgi.preFX) { const cm = bgi.preFX.addColorMatrix(); cm.saturate(-0.18); cm.contrast(-0.06, true); } }
    this.cameras.main.setScroll(-OFFX(), 0);
    const g = this.add.graphics();
    if (!this.textures.exists('claw')) {
      g.fillStyle(0x2a1a12).fillTriangle(16, 4, 36, 11, 16, 18);
      g.fillStyle(0xf2e6c8, 1).lineStyle(5, 0x2a1a12).fillCircle(13, 11, 8).strokeCircle(13, 11, 8);
      g.generateTexture('claw', 40, 22); g.clear();
      g.fillStyle(0x7a5a44).lineStyle(5, 0x2a1a12).fillCircle(24, 24, 18).strokeCircle(24, 24, 18).fillStyle(0xff6a2a).fillCircle(18, 18, 6);
      g.generateTexture('rock', 48, 48); g.clear();
      g.fillStyle(0xb8c2cc).lineStyle(3, 0x2a1a12).fillTriangle(2, 3, 30, 9, 2, 15).strokeTriangle(2, 3, 30, 9, 2, 15); // Stego dikeni
      g.generateTexture('spike', 32, 18); g.clear();
      g.fillStyle(0x8ad04a).lineStyle(3, 0x2a1a12).fillCircle(9, 9, 7).strokeCircle(9, 9, 7).fillStyle(0xd8ff9a).fillCircle(7, 7, 2.5); // Dilophosaurus tükürüğü
      g.generateTexture('spit', 18, 18);
    }
    g.destroy();
    if (LV.tide) this.tideImg = this.add.image(-MARG * U, 0, LV.tide.img).setOrigin(0).setDisplaySize(WMAX, H).setAlpha(0).setDepth(1);
    this.slotG = this.add.graphics().setDepth(2);
    this.bombG = this.add.graphics().setDepth(8950);
    if (LV.snow) {
      this.snowRect = this.add.rectangle(-MARG * U, 0, WMAX, H, 0xf4f8ff, 1).setOrigin(0).setAlpha(0).setDepth(8790);
      this.snowG = this.add.graphics().setDepth(8960);
      this.flakes = Array.from({ length: 90 }, () => ({ x: -MARG * U + Math.random() * WMAX, y: Math.random() * H, v: 30 + Math.random() * 40, r: 2 + Math.random() * 3, p: Math.random() * 6 }));
    }
    this.rangeG = this.add.graphics().setDepth(3);
    this.propG = this.add.graphics().setDepth(4);
    this.barG = this.add.graphics().setDepth(9000);
    this.aimG = this.add.graphics().setDepth(9001);
    if (LV.lights || LV.cave) {
      this.dark = this.add.rectangle(-MARG * U, 0, WMAX, H, 0x2a2350, 1).setOrigin(0).setAlpha(0).setDepth(8800);
      if (LV.lights) this.lightImg = this.add.image(-MARG * U, 0, LV.lights).setOrigin(0).setDisplaySize(WMAX, H).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0).setDepth(8801);
    }
    if (LV.log) {
      const L = LV.log;
      this.log = this.add.container(L.x * U, L.y * U).setDepth(L.y * U);
      const lg = this.add.graphics();
      lg.fillStyle(0x6e4620).lineStyle(6, 0x2a1a12).fillRoundedRect(-70, -16, 140, 32, 14).strokeRoundedRect(-70, -16, 140, 32, 14);
      lg.fillStyle(0xc9a66b).fillEllipse(62, 0, 18, 28).strokeEllipse(62, 0, 18, 28);
      lg.lineStyle(3, 0x4a2e17).lineBetween(-50, -6, 30, -6).lineBetween(-40, 6, 40, 6);
      lg.fillStyle(0x3d7a33).lineStyle(4, 0x2a1a12).fillCircle(-60, -18, 16).strokeCircle(-60, -18, 16);
      this.log.add(lg); this.log.rotation = -0.44;
      this.logTag = this.add.text(L.x * U, L.y * U - 46, `🪓 ${L.cost}`, TXT(30)).setOrigin(0.5).setDepth(9002);
      this.tweens.add({ targets: this.logTag, y: '-=8', yoyo: true, repeat: -1, duration: 700 });
    }
    this.fruitG = G.fruits.map((f) => this.add.graphics().setDepth(f.y * U));
    if (LV.metro) for (const [x, y] of [LV.metro.sign1, LV.metro.sign2]) {
      const m = this.add.graphics().setDepth(y * U);
      if (LV.metro.style === 'portal' || LV.metro.style === 'tomb') continue; // girdap drawProps'ta; mezar kapıları arka planda
      if (LV.metro.style === 'cable') { this.add.text(x * U, y * U, '🚡', { fontSize: '40px' }).setOrigin(0.5).setDepth(y * U + 1); continue; }
      m.fillStyle(0x2b5fd9).lineStyle(4, 0x2a1a12).fillRoundedRect(x * U - 18, y * U - 18, 36, 36, 6).strokeRoundedRect(x * U - 18, y * U - 18, 36, 36, 6);
      this.add.text(x * U, y * U, 'M', TXT(26)).setOrigin(0.5).setDepth(y * U + 1).setStroke('#2b5fd9', 0);
    }
    this.nest = new DinoRig.PhaserRig(this, LV.nest.x * U, LV.nest.y * U, RIGDATA.prop_yuva, skinTex('prop_yuva', 'nest'), ATL.prop_yuva, 0.5).play('idle');
    this.nest.container.setDepth(LV.nest.y * U);
    { // yuva işareti: altında nabız gibi atan halka, üstünde yumurta sayısı; bölüm başında "koru" oku
      const nx = LV.nest.x * U, ny = LV.nest.y * U;
      const glow = this.add.graphics().setPosition(nx, ny + 6).setDepth(ny - 2).setBlendMode(Phaser.BlendModes.ADD);
      glow.fillStyle(0xffd34a, 0.35).fillEllipse(0, 0, 150, 56).fillStyle(0xffe8a0, 0.3).fillEllipse(0, 0, 96, 34);
      const rg = this.add.graphics().setPosition(nx, ny + 6).setDepth(ny - 1);
      rg.lineStyle(8, 0x2a1a12, 0.5).strokeEllipse(0, 0, 160, 60).lineStyle(5, 0xffd34a, 1).strokeEllipse(0, 0, 160, 60);
      this.tweens.add({ targets: [glow, rg], scaleX: 1.12, scaleY: 1.12, alpha: { from: 1, to: 0.55 }, duration: 800, yoyo: true, repeat: -1, ease: 'Sine.InOut' });
      const up = LV.nest.y < 150, rs = up && nx < 640; // yuva üst kenara yakınsa (üst çubuğun altında kalmasın) etiket yanda; yuva soldaysa sağda etiket sağda, ok solda (yana bakar)
      const tb = rs || (up && nx > 1100); /* sağda yer yoksa sayaç yuvanın altına */ const tag = this.add.text(nx + (up && !tb ? 130 : 0), ny + (tb ? 80 : up ? 0 : -80), '🥚 ' + G.eggs, TXT(36, '#fffaf0')).setOrigin(0.5).setDepth(9600);
      this.nestFx = { glow, rg, tag }; if (!G.running) tag.setVisible(false);
      if (G.running) {
      const arrow = this.add.container(up ? nx + (rs ? 120 : -120) : nx, up ? ny : ny - 156).setDepth(9650);
      const at = this.add.text(up ? (rs ? 110 : -110) : Math.max(220, Math.min(1060, nx)) - nx, up ? 0 : -34, tt('Yumurtaları koru!'), TXT(30, '#ffd34a')).setOrigin(up ? (rs ? 0 : 1) : 0.5, 0.5);
      const ag = this.add.graphics(); ag.fillStyle(0xffd34a, 1).lineStyle(5, 0x2a1a12, 1); if (up) ag.setRotation(rs ? Math.PI / 2 : -Math.PI / 2).setPosition(rs ? 26 : -26, 0);
      ag.fillTriangle(-20, 0, 20, 0, 0, 26).strokeTriangle(-20, 0, 20, 0, 0, 26);
      arrow.add([ag, at]); this.tweens.add({ targets: arrow, [up ? 'x' : 'y']: (up ? arrow.x : arrow.y) + (rs ? -14 : 14), duration: 420, yoyo: true, repeat: 6, ease: 'Sine.InOut', onComplete: () => this.tweens.add({ targets: arrow, alpha: 0, duration: 300, onComplete: () => arrow.destroy() }) });
      }
    }
    this.stormG = LV.storm ? this.add.graphics().setDepth(9300) : null;
    this.ambG = this.add.graphics().setDepth(8780); this.amb = ambientInit(); // ortam hareketi: bulut gölgeleri, kuşlar, ateş böcekleri
    this.floodR = LV.flood ? this.add.rectangle(-MARG * U, 0, WMAX, H, 0x3f8fa8, 0).setOrigin(0).setDepth(5) : null;
    this.menu = G.running ? null : menuShow(this); // başlangıç menüsünün arka planı
    if (this.menu && !Play.warm) { this.warmN = 0; this.warmT = 0; } // ilk açılış: sahne görünür ama tarayıcı oturana kadar hareketsiz
    this.input.removeAllListeners();
    this.input.on('pointerdown', onTap);
    this.input.on('pointermove', (p) => { if (G.aiming) drawAim(p.worldX / U, p.worldY / U); });
    drawSlots(); drawFruits(); drawProps();
  }
  update(time, delta) {
    this.nest.update(delta / 1000);
    if (this.menu && !Play.warm) { // ilk karelerde tarayıcı resimleri çözüp ekran kartına yüklerken takılır: akış düzelene (en çok 2 sn) kadar sahne hareketsiz durur
      this.warmT += delta; this.warmN = delta < 34 ? this.warmN + 1 : 0;
      if ((this.warmN >= 10 && this.warmT > 500) || this.warmT > 2500) { Play.warm = 1; bootDone(); }
      return;
    }
    if (this.menu) this.menu(Math.min(delta, 50) / 1000);
    if (!G.running || G.paused || G.adHold || G.over) return;
    let dt = Math.min(delta, 50) / 1000 * G.speed;
    while (dt > 0) { const s = Math.min(dt, 1 / 60); step(s); dt -= s; }
    render(delta / 1000 * G.speed); updateGuides(delta / 1000);
  }
}

