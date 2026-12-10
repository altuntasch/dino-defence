// js/audio.js: Ses efektleri (Web Audio ile kodla üretilir).
// ===================================================================== ses
let AC = null, muted = false;
function unlockAudio() { // iOS: ses ancak dokunuşla açılır; ana ekran uygulamasında arka plandan dönünce yeniden askıya alınır
  try {
    if (navigator.audioSession) navigator.audioSession.type = 'playback'; // sessize alma anahtarına takılmasın (iOS 17+)
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state !== 'running') {
      AC.resume();
      const b = AC.createBuffer(1, 1, 22050), src = AC.createBufferSource(); src.buffer = b; src.connect(AC.destination); src.start(0); // sessiz tık: kilidi açar
    }
  } catch (e) {}
}
for (const ev of ['pointerdown', 'touchend', 'click', 'keydown']) addEventListener(ev, unlockAudio, true);
if (!(typeof ytgame !== 'undefined' && ytgame.IN_PLAYABLES_ENV)) document.addEventListener('visibilitychange', () => { if (!document.hidden && AC && AC.state !== 'running') AC.resume().catch(() => {}); }); // Playables: sayfa görünürlüğü yerine onPause/onResume (kural)
// ses motoru: sentezlenmiş dino sesleri (kükreme = testere dalga + gırtlak titreşimi + formant filtreleri + nefes gürültüsü)
let MST = null, NBUF = null; const LAST = {};
function audioBus() {
  if (MST) return MST;
  const comp = AC.createDynamicsCompressor(); comp.threshold.value = -16; comp.knee.value = 10; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.2;
  MST = AC.createGain(); MST.gain.value = 0.85; MST.connect(comp); comp.connect(AC.destination);
  NBUF = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate); const d = NBUF.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return MST;
}
const SHAPE = (() => { const c = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 511.5 - 1; c[i] = Math.tanh(3.2 * x); } return c; })();
function envG(t, a, peak, hold, rel) { // atak → tepe → bekle → sönüm
  const g = AC.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.setValueAtTime(peak, t + a + hold); g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + rel); return g;
}
function nz(t, dur, type, f0, f1, q, vol, out = MST, a = 0.005) { // filtrelenmiş gürültü
  const s = AC.createBufferSource(); s.buffer = NBUF; s.playbackRate.value = 0.8 + Math.random() * 0.4;
  const f = AC.createBiquadFilter(); f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = envG(t, a, vol, 0, dur); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * 1.5); s.stop(t + dur + a + 0.05);
}
function tn(t, dur, type, f0, f1, vol, out = MST, a = 0.004) { // perdesi kayan ton
  const o = AC.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = envG(t, a, vol, 0, dur); o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + a + 0.05);
}
function roarV(t, f, dur, vol, o = {}) { // f: temel perde, o.bright: formant kayması, o.growl: gırtlak titreşim hızı
  const br = o.bright || 1, out = envG(t, dur * 0.12, vol, dur * 0.45, dur * 0.43); out.connect(MST);
  const am = AC.createGain(); am.gain.value = 0.65; const lfo = AC.createOscillator(); lfo.frequency.value = o.growl || 26; const lg = AC.createGain(); lg.gain.value = 0.35;
  lfo.connect(lg); lg.connect(am.gain); am.connect(out);
  const sh = AC.createWaveShaper(); sh.curve = SHAPE; sh.oversample = '2x';
  const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(1800 * br, t); lp.frequency.linearRampToValueAtTime(3400 * br, t + dur * 0.3); lp.frequency.linearRampToValueAtTime(900 * br, t + dur);
  for (const [ff, q, gv] of [[320, 2.5, 1], [850, 4, 0.8], [2300, 6, 0.35]]) { // gırtlak formantları (ağız açılıp kapanır)
    const bp = AC.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = q; bp.frequency.setValueAtTime(ff * br * 0.8, t); bp.frequency.linearRampToValueAtTime(ff * br * 1.15, t + dur * 0.35); bp.frequency.linearRampToValueAtTime(ff * br * 0.75, t + dur);
    const gg = AC.createGain(); gg.gain.value = gv * 2.2; sh.connect(bp); bp.connect(gg); gg.connect(lp);
  }
  lp.connect(am);
  for (const dt of [-14, 9, 0]) { // hafif akortsuz iki testere + bir kare dalga
    const s = AC.createOscillator(); s.type = dt ? 'sawtooth' : 'square'; s.detune.value = dt;
    s.frequency.setValueAtTime(f * 0.75, t); s.frequency.exponentialRampToValueAtTime(f * 1.12, t + dur * 0.3); s.frequency.exponentialRampToValueAtTime(f * 0.55, t + dur);
    const sg = AC.createGain(); sg.gain.value = dt ? 0.5 : 0.25; s.connect(sg); sg.connect(sh); s.start(t); s.stop(t + dur + 0.1);
  }
  const ns = AC.createBufferSource(); ns.buffer = NBUF; const nf = AC.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 700 * br; nf.Q.value = 0.8;
  const ng = AC.createGain(); ng.gain.value = o.breath || 0.55; ns.connect(nf); nf.connect(ng); ng.connect(sh); ns.start(t, Math.random()); ns.stop(t + dur + 0.1);
  lfo.start(t); lfo.stop(t + dur + 0.1);
  if (o.sub) tn(t, dur * 0.9, 'sine', f * 0.6, f * 0.4, vol * 0.8, MST, dur * 0.1); // göğüs titreşimi
}
const SFXGAP = { honk: 0.6, maia: 0.5, warp: 0.2, claw: 0.07, chomp: 0.08, coin: 0.05, thud: 0.07, splash: 0.1, screech: 0.15, boom: 0.12, place: 0.1, roar: 0.4 };
function sfx(kind, arg) {
  if (quiet() || !AC || AC.state !== 'running') return;
  const t = AC.currentTime + 0.005; if (SFXGAP[kind] && LAST[kind] && t - LAST[kind] < SFXGAP[kind]) return; LAST[kind] = t;
  audioBus(); const r = () => 0.92 + Math.random() * 0.16;
  switch (kind) {
    case 'roar': { const k = arg || 1; roarV(t, 62 * r(), 1.5 * k, 0.55 * Math.min(1, k + 0.2), { sub: true, growl: 24 }); nz(t, 1.3 * k, 'lowpass', 500, 120, 0.7, 0.25 * k, MST, 0.15); break; }
    case 'place': { // dinoya göre kısa ses
      const T = arg || 'raptor';
      if (T === 'raptor') { roarV(t, 210 * r(), 0.32, 0.32, { bright: 1.7, growl: 38, breath: 0.8 }); roarV(t + 0.2, 260 * r(), 0.22, 0.22, { bright: 1.9, growl: 45 }); }
      else if (T === 'trex') roarV(t, 72 * r(), 0.75, 0.5, { sub: true });
      else if (T === 'brachio') { roarV(t, 52 * r(), 1.1, 0.42, { bright: 0.6, growl: 12, breath: 0.25, sub: true }); tn(t, 0.25, 'sine', 70, 40, 0.5); }
      else if (T === 'ptera' || T === 'quetz' || T === 'micro') sfx('screech');
      else if (T === 'compy') { for (let k = 0; k < 3; k++) roarV(t + k * 0.11, (330 + k * 40) * r(), 0.14, 0.2, { bright: 2.1, growl: 50 }); }
      else if (T === 'mosa') { sfx('splash'); roarV(t + 0.05, 80, 0.5, 0.3, { bright: 0.8, growl: 18 }); }
      else roarV(t, 95 * r(), 0.42, 0.38, { bright: 0.9, growl: 20 }); // stego, pachy, trike: homurtu
      tn(t, 0.18, 'sine', 90, 45, 0.45); nz(t, 0.12, 'lowpass', 400, 150, 0.7, 0.3); break; // yere basış
    }
    case 'whoosh': nz(t, 0.6, 'bandpass', 300, 1800, 1.2, 0.35); nz(t + 0.15, 0.5, 'bandpass', 500, 2400, 1.2, 0.25); break; // kanat rüzgârı
    case 'claw': { const p = r(); // iki hızlı pençe savuruşu + kazıma
      nz(t, 0.07, 'highpass', 1200 * p, 5200 * p, 0.9, 0.32); nz(t + 0.06, 0.06, 'highpass', 1600 * p, 6000 * p, 0.9, 0.24);
      nz(t + 0.02, 0.05, 'bandpass', 3200 * p, 2400 * p, 9, 0.18); break; }
    case 'chomp': { const p = r(); // çene kapanışı: diş takırtısı + ezilme + gövde
      nz(t, 0.025, 'bandpass', 2600 * p, 2000 * p, 3, 0.35, MST, 0.001); tn(t, 0.14, 'sine', 140 * p, 55, 0.7);
      nz(t + 0.02, 0.12, 'bandpass', 900 * p, 400, 1.5, 0.3); nz(t + 0.09, 0.05, 'bandpass', 1500, 900, 2, 0.15); break; }
    case 'thud': tn(t, 0.25, 'sine', 95 * r(), 38, 0.55); nz(t, 0.18, 'lowpass', 600, 120, 0.8, 0.35, MST, 0.002); break;
    case 'boom': nz(t, 1.1, 'lowpass', 900, 70, 0.8, 0.55, MST, 0.003); tn(t, 0.7, 'sine', 65, 28, 0.6); nz(t, 0.1, 'bandpass', 2500, 800, 1, 0.25, MST, 0.001); break;
    case 'lava': sfx('boom'); nz(t + 0.1, 1.8, 'lowpass', 300, 60, 0.7, 0.4, MST, 0.3); break;
    case 'screech': { const o = AC.createOscillator(), v = AC.createOscillator(), vg = AC.createGain(), bp = AC.createBiquadFilter(), sh = AC.createWaveShaper(), g = envG(t, 0.03, 0.22, 0.12, 0.3);
      o.type = 'sawtooth'; o.frequency.setValueAtTime(1100 * r(), t); o.frequency.exponentialRampToValueAtTime(1700, t + 0.12); o.frequency.exponentialRampToValueAtTime(800, t + 0.45);
      v.frequency.value = 32; vg.gain.value = 60; v.connect(vg); vg.connect(o.frequency); sh.curve = SHAPE; bp.type = 'bandpass'; bp.frequency.value = 2200; bp.Q.value = 3;
      o.connect(sh); sh.connect(bp); bp.connect(g); g.connect(MST); o.start(t); v.start(t); o.stop(t + 0.5); v.stop(t + 0.5);
      nz(t, 0.3, 'highpass', 3000, 5000, 0.7, 0.08); break; }
    case 'splash': nz(t, 0.45, 'bandpass', 1600 * r(), 350, 1.2, 0.65, MST, 0.003); nz(t, 0.15, 'lowpass', 500, 150, 0.8, 0.3);
      for (let i = 0; i < 3; i++) tn(t + 0.1 + i * 0.07 + Math.random() * 0.04, 0.05, 'sine', 500 + Math.random() * 500, 1300, 0.06); break;
    case 'coin': tn(t, 0.05, 'triangle', 1900 * r(), 1800, 0.05); tn(t + 0.04, 0.22, 'sine', 2500, 2450, 0.06); nz(t, 0.03, 'highpass', 5000, 7000, 1, 0.05, MST, 0.001); break;
    case 'up': [392, 523, 784].forEach((f, i) => { tn(t + i * 0.08, 0.35, 'triangle', f, f, 0.12); tn(t + i * 0.08, 0.3, 'sine', f * 2, f * 2, 0.04); }); roarV(t + 0.05, 150, 0.35, 0.18, { bright: 1.2 }); break;
    case 'leak': nz(t, 0.06, 'bandpass', 2200, 1600, 4, 0.3, MST, 0.001); tn(t + 0.04, 0.6, 'sawtooth', 120, 60, 0.12); tn(t + 0.04, 0.6, 'sine', 90, 45, 0.3); break;
    case 'wave': { // savaş borusu + uzaktan kükreme
      for (const f of [98, 147]) { const o = AC.createOscillator(), lp = AC.createBiquadFilter(), g = envG(t, 0.25, 0.14, 0.5, 0.5); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 0.97, t); o.frequency.linearRampToValueAtTime(f, t + 0.2);
        lp.type = 'lowpass'; lp.frequency.setValueAtTime(300, t); lp.frequency.linearRampToValueAtTime(1400, t + 0.4); lp.frequency.linearRampToValueAtTime(500, t + 1.2); o.connect(lp); lp.connect(g); g.connect(MST); o.start(t); o.stop(t + 1.3); }
      if (arg) roarV(t + 0.5, 60, 1.4, 0.45, { sub: true }); break; }
    case 'honk': // Parasaurolophus: tepesindeki borudan derin, yankılı dino böğürmesi
      roarV(t, 118 * r(), 0.75, 0.3, { bright: 0.65, growl: 7, breath: 0.25, sub: true }); roarV(t + 0.05, 236 * r(), 0.6, 0.1, { bright: 0.8, growl: 7, breath: 0.1 }); break;
    case 'maia': // Yuva Bekçisi: raptor benzeri kısa çağrı
      roarV(t, 190 * r(), 0.34, 0.3, { bright: 1.5, growl: 34, breath: 0.7 }); roarV(t + 0.22, 240 * r(), 0.22, 0.2, { bright: 1.7, growl: 40 }); break;
    case 'whistle': { const o = AC.createOscillator(), v = AC.createOscillator(), vg = AC.createGain(), g = envG(t, 0.02, 0.12, 0.45, 0.12); // cankurtaran düdüğü (titreşimli)
      o.type = 'sine'; o.frequency.value = 2900; v.frequency.value = 38; vg.gain.value = 260; v.connect(vg); vg.connect(o.frequency); o.connect(g); g.connect(MST); o.start(t); v.start(t); o.stop(t + 0.62); v.stop(t + 0.62);
      nz(t, 0.5, 'bandpass', 2900, 2900, 4, 0.05); break; }
    case 'warp': tn(t, 0.55, 'sine', 900, 70, 0.3); tn(t, 0.5, 'triangle', 1400, 120, 0.08); nz(t, 0.5, 'bandpass', 3000, 300, 3, 0.15); break; // yerçekimi / solucan deliği
    case 'avalanche': { const k = arg || 1; nz(t, 2.2 * k, 'lowpass', 700, 90, 0.7, 0.55 * k, MST, 0.25); nz(t, 1.6 * k, 'bandpass', 1800, 500, 0.8, 0.18 * k, MST, 0.2); tn(t, 1.2 * k, 'sine', 55, 30, 0.4 * k, MST, 0.2); break; }
    case 'chain': sfx('thud'); for (let i = 0; i < 6; i++) nz(t + 0.05 + i * 0.06, 0.04, 'bandpass', 3200 + Math.random() * 1500, 2500, 6, 0.16, MST, 0.001); break;
    case 'light': tn(t, 0.04, 'square', 1200, 1200, 0.05); tn(t + 0.09, 0.08, 'square', 900, 900, 0.05); nz(t, 0.02, 'highpass', 3000, 4000, 1, 0.15, MST, 0.001); break;
  }
}

