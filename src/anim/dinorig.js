/* DinoRig — Dino Defence'ın ücretsiz, bağımlılıksız 2D iskelet animasyon runtime'ı.
 *
 * Veri biçimi: Spine 4.x JSON'unun bir alt kümesi (bones, slots, skins/region attachment,
 * animations: rotate/translate/scale + events). Böylece dosyalar ileride Spine Editor'e
 * "Import Data" ile de açılabilir; ama oyunun çalışması için hiçbir lisans gerekmez.
 *
 * Koordinatlar Spine gibi y-yukarı; çizim katmanları (Canvas, Phaser) dönüşümü kendisi yapar.
 * Kullanım:
 *   const data = DinoRig.parse(json);            const rig = new DinoRig.Rig(data);
 *   rig.play('attack', false); rig.on('hit', ...); rig.update(dt);  // her karede
 *   DinoRig.drawCanvas(ctx, rig, regions, img, x, y, scale)          // veya PhaserRig
 */
(function (root) {
  'use strict';
  const D2R = Math.PI / 180;

  function parse(json) {
    const bones = json.bones.map((b) => ({
      name: b.name, parent: b.parent ?? null, x: b.x || 0, y: b.y || 0,
      rotation: b.rotation || 0, scaleX: b.scaleX ?? 1, scaleY: b.scaleY ?? 1,
    }));
    const index = Object.fromEntries(bones.map((b, i) => [b.name, i]));
    bones.forEach((b) => { b.p = b.parent == null ? -1 : index[b.parent]; });
    const skin = (json.skins || []).find((s) => s.name === 'default') || { attachments: {} };
    const slots = json.slots.map((s) => ({
      name: s.name, bone: index[s.bone], attachmentName: s.attachment || null,
      attachment: s.attachment ? (skin.attachments[s.name] || {})[s.attachment] || null : null,
    }));
    const animations = {};
    for (const [name, a] of Object.entries(json.animations || {})) {
      let duration = 0;
      const timelines = [];
      for (const [bn, types] of Object.entries(a.bones || {})) {
        if (index[bn] == null) continue;
        for (const [type, keys] of Object.entries(types)) {
          const def = type === 'scale' ? 1 : 0;
          const ks = keys.map((k) => ({ time: k.time || 0, value: k.value ?? 0, x: k.x ?? def, y: k.y ?? def, curve: k.curve }))
            .sort((p, q) => p.time - q.time);
          ks.forEach((k) => { duration = Math.max(duration, k.time); });
          if (ks.length) timelines.push({ bone: index[bn], type, keys: ks });
        }
      }
      const events = (a.events || []).map((e) => ({ time: e.time || 0, name: e.name }));
      events.forEach((e) => { duration = Math.max(duration, e.time); });
      animations[name] = { name, duration: duration || 0.0001, timelines, events };
    }
    return { bones, slots, animations, index };
  }

  function sample(keys, t, f) {
    if (t <= keys[0].time) return keys[0][f];
    for (let i = 0; i < keys.length - 1; i++) {
      const a = keys[i], b = keys[i + 1];
      if (t < b.time) {
        if (a.curve === 'stepped') return a[f];
        return a[f] + (b[f] - a[f]) * ((t - a.time) / (b.time - a.time));
      }
    }
    return keys[keys.length - 1][f];
  }

  // 2D afin matris [a, b, c, d, e, f]:  X = a*x + c*y + e,  Y = b*x + d*y + f
  const mul = (P, L) => [P[0] * L[0] + P[2] * L[1], P[1] * L[0] + P[3] * L[1], P[0] * L[2] + P[2] * L[3],
    P[1] * L[2] + P[3] * L[3], P[0] * L[4] + P[2] * L[5] + P[4], P[1] * L[4] + P[3] * L[5] + P[5]];
  const trs = (x, y, rot, sx, sy) => {
    const r = rot * D2R, c = Math.cos(r), s = Math.sin(r);
    return [c * sx, s * sx, -s * sy, c * sy, x, y];
  };

  class Rig {
    constructor(data) {
      this.data = data; this.anim = null; this.time = 0; this.loop = true; this.speed = 1;
      this.local = data.bones.map(() => ({})); this.world = data.bones.map(() => [1, 0, 0, 1, 0, 0]);
      this.handlers = {}; this.apply();
    }
    on(name, fn) { (this.handlers[name] = this.handlers[name] || []).push(fn); return this; }
    emit(name, arg) { (this.handlers[name] || []).forEach((fn) => fn(arg)); }
    play(name, loop = true) {
      this.anim = this.data.animations[name] || null; this.time = 0; this.loop = loop; this.apply(); return this;
    }
    fire(from, to) {
      for (const e of this.anim.events) if (e.time > from && e.time <= to) { this.emit(e.name, e); this.emit('event', e); }
    }
    update(dt) {
      if (!this.anim) return this.apply();
      const d = this.anim.duration, prev = this.time;
      let t = prev + dt * this.speed;
      if (t >= d) {
        this.fire(prev, d);
        if (this.loop) { t %= d; this.fire(-1, t); } else t = d;
        this.emit('complete', this.anim.name);
      } else this.fire(prev === 0 ? -1 : prev, t);
      this.time = t; return this.apply();
    }
    seek(t) { this.time = t; return this.apply(); }
    apply() {
      const { bones } = this.data;
      bones.forEach((b, i) => Object.assign(this.local[i], { x: b.x, y: b.y, rotation: b.rotation, scaleX: b.scaleX, scaleY: b.scaleY }));
      if (this.anim) {
        const t = this.time;
        for (const tl of this.anim.timelines) {
          const l = this.local[tl.bone];
          if (tl.type === 'rotate') l.rotation += sample(tl.keys, t, 'value');
          else if (tl.type === 'translate') { l.x += sample(tl.keys, t, 'x'); l.y += sample(tl.keys, t, 'y'); }
          else if (tl.type === 'scale') { l.scaleX *= sample(tl.keys, t, 'x'); l.scaleY *= sample(tl.keys, t, 'y'); }
        }
      }
      bones.forEach((b, i) => {
        const l = this.local[i], m = trs(l.x, l.y, l.rotation, l.scaleX, l.scaleY);
        this.world[i] = b.p < 0 ? m : mul(this.world[b.p], m);
      });
      return this;
    }
    /** Slotun görüntü matrisi (y-yukarı uzay; görüntü piksel y'si aşağı doğru olduğu için ters çevrilmiş). */
    slotMatrix(slot) {
      const a = slot.attachment;
      return mul(this.world[slot.bone], trs(a.x || 0, a.y || 0, a.rotation || 0, a.scaleX ?? 1, -(a.scaleY ?? 1)));
    }
  }

  function parseAtlas(text) {
    const out = { page: null, size: null, regions: {} };
    let cur = null;
    for (const raw of text.split(/\r?\n/)) {
      const line = raw.trim();
      if (!line) continue;
      const i = line.indexOf(':');
      if (i < 0) { if (!out.page) out.page = line; else out.regions[cur = line] = {}; continue; }
      const k = line.slice(0, i).trim(), v = line.slice(i + 1).split(',').map((n) => +n.trim());
      if (!cur && k === 'size') out.size = { w: v[0], h: v[1] };
      if (cur && k === 'bounds') Object.assign(out.regions[cur], { x: v[0], y: v[1], w: v[2], h: v[3] });
    }
    return out;
  }

  /** Canvas 2D çizimi (önizleme, editör, test). x,y = ayak noktasının ekran konumu. */
  function drawCanvas(ctx, rig, regions, img, x, y, scale = 1, flipX = false) {
    for (const slot of rig.data.slots) {
      const a = slot.attachment, r = regions[slot.attachmentName];
      if (!a || !r) continue;
      const m = rig.slotMatrix(slot);
      ctx.save();
      ctx.translate(x, y); ctx.scale(flipX ? -scale : scale, -scale);
      ctx.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
      ctx.drawImage(img, r.x, r.y, r.w, r.h, -a.width / 2, -a.height / 2, a.width, a.height);
      ctx.restore();
    }
  }

  /** Phaser 3 köprüsü: her slot bir Image, hepsi bir Container içinde. */
  class PhaserRig {
    constructor(scene, x, y, data, textureKey, atlas, scale = 1) {
      this.rig = new Rig(data);
      const tex = scene.textures.get(textureKey);
      for (const [n, r] of Object.entries(atlas.regions)) if (!tex.has(n)) tex.add(n, 0, r.x, r.y, r.w, r.h);
      this.container = scene.add.container(x, y).setScale(scale);
      this.images = data.slots.map((s) => (s.attachment && atlas.regions[s.attachmentName]
        ? this.container.add(scene.add.image(0, 0, textureKey, s.attachmentName)).last : null));
      this.sync();
    }
    play(name, loop = true) { this.rig.play(name, loop); this.sync(); return this; }
    on(name, fn) { this.rig.on(name, fn); return this; }
    update(dtSeconds) { this.rig.update(dtSeconds); this.sync(); }
    sync() {
      this.rig.data.slots.forEach((s, i) => {
        const im = this.images[i];
        if (!im) return;
        // slotMatrix: görüntü pikseli (y-aşağı) -> dünya (y-yukarı). Ekrana: M' = F·M, F = diag(1,-1)
        const m = this.rig.slotMatrix(s), a = m[0], b = -m[1], c = m[2], d = -m[3];
        const sx = Math.hypot(a, b);
        im.setPosition(m[4], -m[5]).setRotation(Math.atan2(b, a)).setScale(sx, (a * d - b * c) / sx);
      });
    }
  }

  const api = { parse, Rig, parseAtlas, drawCanvas, PhaserRig, sample };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.DinoRig = api;
})(typeof self !== 'undefined' ? self : this);
