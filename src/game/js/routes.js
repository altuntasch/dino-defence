// js/routes.js: Rotalar: SVG yol tanımlarından örneklenmiş yollar ve yol üstü konum hesapları.
// ===================================================================== rotalar
const svgNS = 'http://www.w3.org/2000/svg', hidden = document.createElementNS(svgNS, 'svg');
hidden.setAttribute('style', 'position:absolute;width:0;height:0'); document.body.appendChild(hidden);
function sample(d, step = 2) {
  const p = document.createElementNS(svgNS, 'path'); p.setAttribute('d', d); hidden.appendChild(p);
  const L = p.getTotalLength(), pts = [];
  for (let s = 0; s < L; s += step) { const q = p.getPointAtLength(s); pts.push({ x: q.x, y: q.y }); }
  const e = p.getPointAtLength(L); pts.push({ x: e.x, y: e.y }); return pts;
}
function mkRoute(pts) {
  let s = 0; const cum = [0];
  for (let i = 1; i < pts.length; i++) { s += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); cum.push(s); }
  return { pts, cum, len: s };
}
function nearestS(r, x, y) { let bi = 0, bd = 1e9; r.pts.forEach((p, i) => { const d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; bi = i; } }); return r.cum[bi]; }
function buildRoutes(L) {
  const raw = {}, out = {};
  for (const [k, v] of Object.entries(L.routes)) raw[k] = sample(typeof v === 'string' ? v : v.d);
  const lead = {}; // kenardan giren yolların önüne yatay giriş (oyun alanını değiştirmez)
  for (const [k, pts] of Object.entries(raw)) {
    const p0 = pts[0], dir = p0.x < 0 ? -1 : p0.x > 640 ? 1 : 0;
    if (!dir || L.lead === false) { lead[k] = []; continue; }
    lead[k] = []; for (let d = LEAD; d > 0; d -= 2) lead[k].push({ x: p0.x + dir * d, y: p0.y });
  }
  // Yolun ucu yuvaya varmıyorsa ve başka bir yolun üstünde bitiyorsa o yola bağlanır (yoksa hayvan haritanın ortasında "sızar")
  const full = {}, nestOK = (pts) => { const e = pts[pts.length - 1]; return Math.hypot(e.x - L.nest.x, e.y - L.nest.y) < 40; };
  const resolve = (k, seen) => {
    if (full[k]) return full[k];
    const v = L.routes[k]; let pts = raw[k], jk = typeof v === 'string' ? null : v.join;
    const end = pts[pts.length - 1];
    if (!jk && !nestOK(pts)) jk = Object.keys(raw).find((o) => o !== k && !seen.has(o) && raw[o].some((p) => Math.hypot(p.x - end.x, p.y - end.y) < 8));
    if (jk && !seen.has(jk)) { seen.add(k); const base = resolve(jk, seen);
      let ji = 0, jd = 1e9; base.forEach((p, i) => { const d = Math.hypot(p.x - end.x, p.y - end.y); if (d < jd) { jd = d; ji = i; } });
      pts = pts.concat(base.slice(ji + 1)); }
    return (full[k] = pts);
  };
  for (const [k, v] of Object.entries(L.routes)) {
    const pts = (typeof v === 'string' || !v.join || v.lead ? lead[k] : []).concat(resolve(k, new Set([k])));
    out[k] = mkRoute(pts); out[k].lead = lead[k].length ? LEAD : 0;
    if (typeof v === 'string') continue;
    out[k].waterS = v.land ? nearestS(out[k], ...v.land) : 0; // bu noktaya kadar deniz
    out[k].coast = !!v.coast;
  }
  return out;
}
function posAt(r, s) {
  s = Math.max(0, Math.min(r.len, s));
  let lo = 0, hi = r.cum.length - 1;
  while (lo < hi - 1) { const m = (lo + hi) >> 1; if (r.cum[m] <= s) lo = m; else hi = m; }
  const p = r.pts[lo], q = r.pts[hi], t = (s - r.cum[lo]) / Math.max(1e-6, r.cum[hi] - r.cum[lo]);
  return { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t, dx: q.x - p.x };
}

