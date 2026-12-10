// js/music.js: Müzik: bölüm temasına göre kodla üretilen müzik.
// ===================================================================== müzik: bölüm temasına göre sentezlenen döngü (sakin / dalga davulu / boss gerilimi)
const MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10], DOR = [0, 2, 3, 5, 7, 9, 10], HICAZ = [0, 1, 4, 5, 7, 8, 10], LYD = [0, 2, 4, 6, 7, 9, 11];
const THEMES = {
  1: { bpm: 100, root: 60, scale: MAJ, prog: [0, 5, 3, 4], lead: 'marimba', bass: 'triangle', drums: 'tribal', seed: 11 },
  2: { bpm: 112, root: 57, scale: MIN, prog: [0, 5, 2, 6], lead: 'brass', bass: 'saw', drums: 'rock', seed: 22 },
  3: { bpm: 104, root: 62, scale: MAJ, prog: [0, 4, 5, 3], lead: 'steel', bass: 'triangle', drums: 'tribal', seed: 33 },
  4: { bpm: 96, root: 57, scale: HICAZ, prog: [0, 6, 0, 4], lead: 'pluck', bass: 'triangle', drums: 'davul', seed: 44 },
  5: { bpm: 92, root: 59, scale: HICAZ, prog: [0, 3, 6, 0], lead: 'flute', bass: 'triangle', drums: 'davul', seed: 55 },
  6: { bpm: 94, root: 62, scale: MIN, prog: [0, 3, 4, 0], lead: 'harp', bass: 'triangle', drums: 'soft', seed: 66 },
  7: { bpm: 120, root: 64, scale: MAJ, prog: [0, 3, 4, 3], lead: 'steel', bass: 'saw', drums: 'rock', seed: 77 },
  8: { bpm: 88, root: 57, scale: DOR, prog: [0, 6, 3, 0], lead: 'flute', bass: 'triangle', drums: 'soft', seed: 88 },
  9: { bpm: 102, root: 57, scale: MIN, prog: [0, 6, 5, 4], lead: 'pluck', bass: 'triangle', drums: 'march', seed: 99 },
  10: { bpm: 108, root: 60, scale: LYD, prog: [0, 1, 5, 4], lead: 'synth', bass: 'saw', drums: 'synth', seed: 1010 },
  11: { bpm: 90, root: 57, scale: HICAZ, prog: [0, 1, 0, 6], lead: 'pluck', bass: 'triangle', drums: 'davul', seed: 1111 }, // çöl
  12: { bpm: 96, root: 62, scale: MAJ, prog: [0, 3, 1, 4], lead: 'harp', bass: 'triangle', drums: 'soft', seed: 1212 }, // kanallar
  13: { bpm: 98, root: 60, scale: DOR, prog: [0, 3, 6, 4], lead: 'flute', bass: 'triangle', drums: 'soft', seed: 1313 }, // balon vadisi
  14: { bpm: 116, root: 58, scale: MIN, prog: [0, 5, 6, 4], lead: 'brass', bass: 'saw', drums: 'rock', seed: 1414 }, // liman şehri
  15: { bpm: 106, root: 63, scale: DOR, prog: [0, 6, 3, 4], lead: 'marimba', bass: 'triangle', drums: 'tribal', seed: 1515 }, // yağmur ormanı
  16: { bpm: 86, root: 59, scale: MIN, prog: [0, 5, 3, 6], lead: 'steel', bass: 'triangle', drums: 'soft', seed: 1616 }, // buzul
  17: { bpm: 100, root: 61, scale: LYD, prog: [0, 4, 1, 5], lead: 'marimba', bass: 'triangle', drums: 'tribal', seed: 1717 }, // mantar ormanı
  18: { bpm: 110, root: 65, scale: MAJ, prog: [0, 4, 3, 5], lead: 'flute', bass: 'triangle', drums: 'soft', seed: 1818 }, // yüzen adalar
  19: { bpm: 92, root: 56, scale: MIN, prog: [0, 2, 5, 4], lead: 'steel', bass: 'saw', drums: 'synth', seed: 1919 }, // kristal mağara
  20: { bpm: 120, root: 57, scale: HICAZ, prog: [0, 1, 4, 0], lead: 'brass', bass: 'saw', drums: 'march', seed: 2020 }, // ateş dağı finali
  21: { bpm: 94, root: 55, scale: MIN, prog: [0, 5, 6, 4], lead: 'flute', bass: 'triangle', drums: 'tribal', seed: 2121 }, // kurt ormanı (gece)
  22: { bpm: 108, root: 62, scale: MAJ, prog: [0, 3, 4, 0], lead: 'flute', bass: 'triangle', drums: 'davul', seed: 2222 }, // yayla
  23: { bpm: 112, root: 60, scale: DOR, prog: [0, 6, 3, 4], lead: 'brass', bass: 'saw', drums: 'rock', seed: 2323 }, // kayalıklar
  24: { bpm: 90, root: 55, scale: DOR, prog: [0, 3, 6, 4], lead: 'marimba', bass: 'triangle', drums: 'tribal', seed: 2424 }, // bataklık
  25: { bpm: 112, root: 64, scale: MAJ, prog: [0, 4, 5, 3], lead: 'steel', bass: 'triangle', drums: 'tribal', seed: 2525 }, // resif
  26: { bpm: 88, root: 58, scale: MIN, prog: [0, 5, 3, 6], lead: 'harp', bass: 'triangle', drums: 'soft', seed: 2626 }, // ay ışığı
  27: { bpm: 100, root: 57, scale: DOR, prog: [0, 6, 3, 4], lead: 'marimba', bass: 'saw', drums: 'davul', seed: 2727 }, // kemik vadisi
  28: { bpm: 104, root: 60, scale: MAJ, prog: [0, 5, 3, 4], lead: 'flute', bass: 'triangle', drums: 'tribal', seed: 2828 }, // kayıp vadi
  29: { bpm: 120, root: 52, scale: MIN, prog: [0, 6, 5, 4], lead: 'brass', bass: 'saw', drums: 'rock', seed: 2929 }, // volkan
  30: { bpm: 126, root: 55, scale: MIN, prog: [0, 5, 3, 4], lead: 'brass', bass: 'saw', drums: 'rock', seed: 3030 }, // büyük final
};
let MUS = null, musT = 0, musStep = 0, musTheme = null, musMotif = null;
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
function motifFor(th) { let a = th.seed * 9301 + 49297; const R = () => ((a = (a * 9301 + 49297) % 233280) / 233280);
  const m = []; for (let i = 0; i < 16; i++) m.push(R() < (i % 4 === 0 ? 0.9 : 0.55) ? [0, 2, 4, 2, 7, 4, 1, 5, 3][Math.floor(R() * 9)] : null); m[0] = 0; return m; }
function note(th, deg) { const s = th.scale, o = Math.floor(deg / 7); return th.root + s[((deg % 7) + 7) % 7] + 12 * o; }
function inst(kind, t, f, dur, vol) {
  const g = AC.createGain(); g.connect(MUS);
  const osc = (type, ff, gv, d2 = dur) => { const o = AC.createOscillator(); o.type = type; o.frequency.value = ff; const gg = AC.createGain(); gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(gv, t + 0.01); gg.gain.exponentialRampToValueAtTime(0.0001, t + d2); o.connect(gg); gg.connect(g); o.start(t); o.stop(t + d2 + 0.05); return o; };
  g.gain.value = vol;
  if (kind === 'marimba') { osc('sine', f, 0.9, 0.35); osc('sine', f * 4, 0.25, 0.08); }
  else if (kind === 'steel') { osc('sine', f, 0.8, 0.5); osc('sine', f * 2.01, 0.3, 0.3); osc('triangle', f * 3, 0.1, 0.12); }
  else if (kind === 'harp') { osc('triangle', f, 0.8, 0.6); osc('sine', f * 2, 0.25, 0.3); }
  else if (kind === 'flute') { const o = AC.createOscillator(); o.type = 'sine'; o.frequency.value = f; const v = AC.createOscillator(); v.frequency.value = 5.5; const vg = AC.createGain(); vg.gain.value = f * 0.012; v.connect(vg); vg.connect(o.frequency);
    const gg = AC.createGain(); gg.gain.setValueAtTime(0.0001, t); gg.gain.linearRampToValueAtTime(0.7, t + 0.06); gg.gain.setValueAtTime(0.7, t + dur * 0.6); gg.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(gg); gg.connect(g); o.start(t); v.start(t); o.stop(t + dur + 0.05); v.stop(t + dur + 0.05);
    nz(t, 0.08, 'bandpass', f * 2, f * 2, 3, vol * 0.25, MUS); }
  else { // pluck / brass / synth / saw bas: filtrelenmiş testere
    const o = AC.createOscillator(); o.type = kind === 'synth' ? 'square' : 'sawtooth'; o.frequency.value = f;
    const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = kind === 'synth' ? 6 : 2;
    const top = kind === 'brass' ? 2200 : kind === 'synth' ? 3200 : 2600; lp.frequency.setValueAtTime(top, t); lp.frequency.exponentialRampToValueAtTime(kind === 'brass' ? 900 : 300, t + dur);
    const gg = AC.createGain(); gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(0.6, t + (kind === 'brass' ? 0.04 : 0.005)); gg.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(lp); lp.connect(gg); gg.connect(g); o.start(t); o.stop(t + dur + 0.05);
  }
}
function drum(kind, t, v) {
  if (kind === 'kick') { tn(t, 0.22, 'sine', 120, 42, 0.9 * v, MUS); }
  else if (kind === 'tom') { tn(t, 0.25, 'sine', 180, 90, 0.6 * v, MUS); nz(t, 0.05, 'bandpass', 300, 200, 2, 0.2 * v, MUS); }
  else if (kind === 'snare') { nz(t, 0.16, 'bandpass', 1800, 1200, 0.8, 0.5 * v, MUS); tn(t, 0.08, 'triangle', 220, 160, 0.25 * v, MUS); }
  else if (kind === 'hat') { nz(t, 0.04, 'highpass', 8000, 9000, 0.7, 0.16 * v, MUS); }
  else if (kind === 'clap') { for (let k = 0; k < 3; k++) nz(t + k * 0.012, 0.05, 'bandpass', 1500, 1400, 1.5, 0.3 * v, MUS); }
}
const DRUMS = { // 16'lık adımlar: k=kick, s=snare, t=tom, h=hat, c=clap, d=davul (kick+tom)
  tribal: 'k..t..k.t.k.t.tt', rock: 'k.h.s.h.k.k.s.h.', davul: 'd..t..d.t..d.t..', soft: 'k...h...k...h...', march: 's.ss.s.ss.s.ssss', synth: 'k.h.c.h.k.h.c.hh',
};
function musicTick() {
  if (!AC || AC.state !== 'running' || !G || !LV) return;
  audioBus();
  if (!MUS) { MUS = AC.createGain(); MUS.gain.value = 0; const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 7000; MUS.connect(lp); lp.connect(AC.destination); }
  const th = THEMES[LV.id] || THEMES[1], now = AC.currentTime;
  const on = !quiet() && G.running && !G.paused && !G.over;
  MUS.gain.setTargetAtTime(on ? 0.16 : 0, now, on ? 0.6 : 0.15);
  if (th !== musTheme) { musTheme = th; musMotif = motifFor(th); musStep = 0; musT = now + 0.1; }
  if (!on) { musT = Math.max(musT, now + 0.05); return; }
  const sp = 60 / th.bpm / 4, fight = G.enemies.some((e) => !e.gone) || G.queue.length > 0, boss = G.enemies.some((e) => !e.gone && e.def.boss);
  while (musT < now + 0.3) {
    const st = musStep % 16, bar = Math.floor(musStep / 16) % 4, deg = th.prog[bar], t = musT;
    if (st === 0) for (const k of [0, 2, 4]) inst('harp', t, mtof(note(th, deg + k) - 12), sp * 15, 0.05); // akor dokusu
    if (st === 0 || st === 8 || (fight && (st === 6 || st === 14))) inst(th.bass === 'saw' ? 'pluck' : 'harp', t, mtof(note(th, deg) - 24), sp * 3, th.bass === 'saw' ? 0.22 : 0.38);
    if (st % 2 === 0) { const m = musMotif[(st / 2) + (bar % 2) * 8]; if (m !== null && m !== undefined) inst(th.lead, t, mtof(note(th, deg + m)), sp * (th.lead === 'flute' ? 3.5 : 2.5), fight ? 0.3 : 0.2); }
    if (fight) { const c = DRUMS[th.drums][st];
      if (c === 'k') drum('kick', t, 1); else if (c === 's') drum('snare', t, 1); else if (c === 't') drum('tom', t, 1); else if (c === 'h') drum('hat', t, 1); else if (c === 'c') drum('clap', t, 1); else if (c === 'd') { drum('kick', t, 1); drum('tom', t, 0.6); }
      if (st % 2 === 1 && th.drums !== 'tribal' && th.drums !== 'davul') drum('hat', t, 0.6); }
    else if (st === 0 || st === 8) drum('hat', t, 0.5);
    if (boss && st % 4 === 0) inst('pluck', t, mtof(note(th, deg) - 36), sp * 3.5, 0.3);
    musStep++; musT += sp;
  }
}
setInterval(musicTick, 100);
