// The drawing engine. Same approach as Hairline (rounded solids, silhouettes heavier than creases,
// opaque plates painted back to front, springs for motion) but on canvas, with free orientation,
// printed tone on the faces, and parts that can be held.
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const rad = (d) => d * Math.PI / 180;

/* ---------- colour ---------- */
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const mix = (a, b, t) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(lerp(v, q[i], t)).toString(16).padStart(2, '0')).join(''); };
export function palette({ ground, text, paper, ink, hi }) {
  const lum = hex(ground).reduce((a, b) => a + b) / 765, k = lum > .42 ? [.22, .46, .8, .72] : [.13, .27, .55, .15], mk = (p, g, i) => ({ p: [p, mix(p, g, k[0]), mix(p, g, k[1]), mix(p, g, k[2]), mix(g, i, k[3])], ink: i });
  return { ground, text, hi, shadow: mix(ground, ink, .34), guide: mix(ground, text, .62), rest: mk(paper, ground, ink), held: { p: [hi, mix(hi, ink, .1), mix(hi, ink, .2), mix(hi, ink, .42), mix(hi, ink, .8)], ink: mix(ink, '#000000', .3) } };
}

/* ---------- outlines ---------- */
export function rr(u0, v0, u1, v1, r = 0, n = 5) {
  r = Math.max(0, Math.min(r, (u1 - u0) / 2, (v1 - v0) / 2));
  if (r < .01) return [[u1, v1], [u0, v1], [u0, v0], [u1, v0]];
  const out = [];
  for (const [cu, cv, a0] of [[u1 - r, v1 - r, 0], [u0 + r, v1 - r, 90], [u0 + r, v0 + r, 180], [u1 - r, v0 + r, 270]])
    for (let k = 0; k <= n; k++) { const a = rad(a0 + 90 * k / n); out.push([cu + r * Math.cos(a), cv + r * Math.sin(a)]); }
  return out;
}
export const circ = (cu, cv, r, n = 40) => Array.from({ length: n }, (_, k) => { const a = k / n * Math.PI * 2; return [cu + r * Math.cos(a), cv + r * Math.sin(a)]; });
export function fillet(pts, r, n = 5) {
  const m = pts.length, out = [];
  for (let i = 0; i < m; i++) {
    const a = pts[(i + m - 1) % m], p = pts[i], b = pts[(i + 1) % m], R = Array.isArray(r) ? r[i] : r;
    const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), t = Math.min(R, la / 2, lb / 2);
    if (t < .02) { out.push(p); continue; }
    const p1 = [p[0] + (a[0] - p[0]) / la * t, p[1] + (a[1] - p[1]) / la * t], p2 = [p[0] + (b[0] - p[0]) / lb * t, p[1] + (b[1] - p[1]) / lb * t];
    for (let k = 0; k <= n; k++) { const s = k / n, w = 1 - s, q = .58, c1 = [lerp(p1[0], p[0], q), lerp(p1[1], p[1], q)], c2 = [lerp(p2[0], p[0], q), lerp(p2[1], p[1], q)]; out.push([0, 1].map((j) => w ** 3 * p1[j] + 3 * w * w * s * c1[j] + 3 * w * s * s * c2[j] + s ** 3 * p2[j])); }
  }
  return out;
}
/** Smooth closed curve through points (Catmull-Rom). */
export function curve(pts, n = 8, closed = true) {
  const m = pts.length, out = [], at = (i) => closed ? pts[(i + m) % m] : pts[clamp(i, 0, m - 1)];
  for (let i = 0; i < (closed ? m : m - 1); i++) for (let k = 0; k < n; k++) {
    const t = k / n, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    out.push([0, 1].map((j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)));
  }
  if (!closed) out.push(pts[m - 1]);
  return out;
}
export function hull(input) {
  const pts = input.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), x = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const p of pts) { while (lo.length > 1 && x(lo.at(-2), lo.at(-1), p) <= 0) lo.pop(); lo.push(p); }
  for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; while (up.length > 1 && x(up.at(-2), up.at(-1), p) <= 0) up.pop(); up.push(p); }
  lo.pop(); up.pop(); return lo.concat(up);
}
const area = (p) => { let s = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) s += p[j][0] * p[i][1] - p[i][0] * p[j][1]; return s / 2; };
export const inside = (pt, pg) => { let c = false; for (let i = 0, j = pg.length - 1; i < pg.length; j = i++) { const [xi, yi] = pg[i], [xj, yj] = pg[j]; if (yi > pt[1] !== yj > pt[1] && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) c = !c; } return c; };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const newell = (p) => { let n = [0, 0, 0]; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const c = cross(p[j], p[i]); n = [n[0] + c[0], n[1] + c[1], n[2] + c[2]]; } return n; };
const mid = (p) => p.reduce((s, q) => [s[0] + q[0] / p.length, s[1] + q[1] / p.length, s[2] + q[2] / p.length], [0, 0, 0]);

/* ---------- the pen ---------- */
export class Pen {
  constructor(pal) { this.pal = pal; this.off = []; this.o = [0, 0, 0]; }
  camera(az, el, S, ox, oy) {
    const a = rad(az), e = rad(el);
    Object.assign(this, { ca: Math.cos(a), sa: Math.sin(a), se: Math.sin(e), ce: Math.cos(e), S, ox, oy });
  }
  /** dry: measure and collect hit shapes without painting. */
  begin(ctx, { dry = false, lw = 1, base } = {}) { this.ctx = ctx; this.dry = dry; this.lw = lw; this.base = base; this.o = [0, 0, 0]; this.cur = -1; this.hits = []; this.bb = [1e9, 1e9, -1e9, -1e9]; this.st = this.pal.rest; this.anchors = {}; if (ctx) { ctx.lineJoin = 'round'; ctx.lineCap = 'round'; } }
  part(i, fn) {
    this.cur = i; this.o = this.off[i] || [0, 0, 0]; this.st = this.hold?.[i] > .5 && !this.dry ? this.pal.held : this.pal.rest;
    fn(this); this.cur = -1; this.o = [0, 0, 0]; this.st = this.pal.rest;
  }
  /** Paint a group once and keep the picture while nothing in it is moving. */
  layer(name, fn) {
    const K = this.kept ||= {}; if (this.dry) return fn(); if (!this.calm) { delete K[name]; return fn(); }
    const k = K[name], real = this.ctx; if (k) { Object.assign(this.anchors, k.a); } else {
      const cv = document.createElement('canvas'); cv.width = real.canvas.width; cv.height = real.canvas.height; const c = this.ctx = cv.getContext('2d'), a = this.anchors; c.lineJoin = c.lineCap = 'round'; c.setTransform(this.base); this.anchors = {}; fn(); K[name] = { cv, a: this.anchors }; this.anchors = { ...a, ...this.anchors }; this.ctx = real; }
    real.save(); real.setTransform(1, 0, 0, 1, 0, 0); real.drawImage(K[name].cv, 0, 0); real.restore();
  }
  P(x, y, z) {
    x += this.o[0]; y += this.o[1]; z += this.o[2];
    const X = x * this.ca - y * this.sa, Y = x * this.sa + y * this.ca;
    return [this.ox + this.S * X, this.oy + this.S * (Y * this.se - z * this.ce)];
  }
  anchor(i, x, y, z) { this.anchors[i] = this.P(x, y, z); }
  tone(k) { return typeof k === 'number' ? this.st.p[k] : k; }
  see(pts) { for (const p of pts) { if (p[0] < this.bb[0]) this.bb[0] = p[0]; if (p[1] < this.bb[1]) this.bb[1] = p[1]; if (p[0] > this.bb[2]) this.bb[2] = p[0]; if (p[1] > this.bb[3]) this.bb[3] = p[1]; } }
  path(pts, close = true) { const c = this.ctx; c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); if (close) c.closePath(); }
  stroke(w, col) { const c = this.ctx; c.lineWidth = w * this.lw; c.strokeStyle = col || this.st.ink; c.stroke(); }
  hit(poly, hole) { if (this.cur >= 0) this.hits.push({ i: this.cur, poly, hole }); }

  /** The one solid: ring A joined to ring B. Everything else is made of these. */
  loft(A, B, { w = 1.7, n = .85, tones, cap = true, hits = true, capTone, seams = true } = {}) {
    if (dot(newell(A), sub(mid(B), mid(A))) < 0) { A = A.slice().reverse(); B = B.slice().reverse(); }
    const a = A.map((p) => this.P(...p)), b = B.map((p) => this.P(...p)), N = a.length;
    if (this.dry) { this.see(a); this.see(b); if (hits) this.hit(hull(a.concat(b))); return; }
    const c = this.ctx, T = tones || [0, 1, 2], quads = [], vis = [], ax = sub(mid(B), mid(A));
    const capB = area(b) > 0, C = capB ? b : a, H = capB ? a : b, C3 = capB ? B : A, normals = [];
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N, q = [a[i], a[j], b[j], b[i]]; vis[i] = area(q) > .001;
      const e = sub(A[j], A[i]), nn = cross(Math.hypot(...e) > 1e-6 ? e : sub(B[j], B[i]), ax); normals[i] = nn;
      if (vis[i]) { const L = Math.hypot(...nn) || 1, t = nn[2] / L > .55 ? T[0] : nn[2] / L < -.55 ? T[2] : (nn[0] - nn[1]) / L > .02 ? T[2] : T[1]; quads.push([q, t, (A[i][0] + A[j][0]) * this.sa + (A[i][1] + A[j][1]) * this.ca]); }
    }
    quads.sort((p, q) => p[2] - q[2]);
    for (let k = 0; k < quads.length;) { const t = quads[k][1]; c.beginPath(); while (k < quads.length && quads[k][1] === t) this.path(quads[k++][0]); c.fillStyle = c.strokeStyle = this.tone(t); c.lineWidth = .7; c.fill(); c.stroke(); }
    if (cap) { c.beginPath(); this.path(C); let t = capTone; if (t == null) { const m = newell(C3), L = Math.hypot(...m) || 1, s = capB ? 1 : -1; t = s * m[2] / L > .55 ? T[0] : s * (m[0] - m[1]) / L > .02 ? T[2] : T[1]; } c.fillStyle = this.tone(t); c.fill(); }
    // light lines: creases and hard corners
    c.beginPath();
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N, h = (i + N - 1) % N;
      if (vis[i] && cap) { c.moveTo(...C[i]); c.lineTo(...C[j]); }
      if (seams && vis[i] && vis[h]) { const L = Math.hypot(...normals[i]) * Math.hypot(...normals[h]); if (L && dot(normals[i], normals[h]) / L < .8) { c.moveTo(...a[i]); c.lineTo(...b[i]); } }
    }
    this.stroke(n);
    // heavy lines: the outline
    if (w) { c.beginPath();
      for (let i = 0; i < N; i++) {
        const j = (i + 1) % N, h = (i + N - 1) % N, R = vis[i] ? H : C;
        c.moveTo(...R[i]); c.lineTo(...R[j]);
        if (vis[i] !== vis[h]) { c.moveTo(...a[i]); c.lineTo(...b[i]); }
      }
      this.stroke(w); }
  }
  slab(ring, z0, z1, o) { this.loft(ring.map(([x, y]) => [x, y, z0]), ring.map(([x, y]) => [x, y, z1]), o); }
  box(x0, y0, z0, x1, y1, z1, r = 1, o) { this.slab(rr(x0, y0, x1, y1, r, 4), z0, z1, o); }
  /** upright plate facing +y, outline in x,z */
  wallY(ring, y0, y1, o) { this.loft(ring.map(([x, z]) => [x, y0, z]), ring.map(([x, z]) => [x, y1, z]), o); }
  /** upright plate facing +x, outline in y,z */
  wallX(ring, x0, x1, o) { this.loft(ring.map(([y, z]) => [x0, y, z]), ring.map(([y, z]) => [x1, y, z]), o); }
  cyl(x, y, z0, z1, r, o = {}) { const r1 = o.r1 ?? r, n = o.sides || 40; this.loft(circ(x, y, r, n).map((p) => [...p, z0]), circ(x, y, r1, n).map((p) => [...p, z1]), o); }
  /** a plate with a hole through it, standing from z0 to z1 along frame f */
  frame(outer, inner, f0, f1, { w = 1.7, n = .85, tones } = {}) {
    let O0 = outer.map(f0), O1 = outer.map(f1), I0 = inner.map(f0), I1 = inner.map(f1);
    if (dot(newell(O0), sub(mid(O1), mid(O0))) < 0) { O0.reverse(); O1.reverse(); }
    if (dot(newell(I0), sub(mid(I1), mid(I0))) > 0) { I0.reverse(); I1.reverse(); }
    const pj = (r) => r.map((p) => this.P(...p)), o0 = pj(O0), o1 = pj(O1), i0 = pj(I0), i1 = pj(I1);
    if (this.dry) { this.see(o0); this.see(o1); this.hit(hull(o0.concat(o1)), hull(i1)); return; }
    const c = this.ctx, T = tones || [0, 1, 2], front = area(o1) > 0, F = front ? o1 : o0, B = front ? o0 : o1, f = front ? i1 : i0, bk = front ? i0 : i1;
    const sides = (p, q, P3, Q3) => { const vis = [], ax = sub(mid(Q3), mid(P3)); for (let i = 0; i < p.length; i++) { const j = (i + 1) % p.length, quad = [p[i], p[j], q[j], q[i]]; vis[i] = area(quad) > .0005; if (vis[i]) { const nn = cross(sub(P3[j], P3[i]), ax), L = Math.hypot(...nn) || 1, t = nn[2] / L > .5 ? T[0] : (nn[0] - nn[1]) / L > .02 ? T[2] : T[1]; c.beginPath(); this.path(quad); c.fillStyle = c.strokeStyle = this.tone(t); c.lineWidth = .8; c.fill(); c.stroke(); } } return vis; };
    const vi = sides(i0, i1, I0, I1);
    c.beginPath(); vi.forEach((v, i) => { if (v) { const j = (i + 1) % vi.length; c.moveTo(...bk[i]); c.lineTo(...bk[j]); } }); this.stroke(w * .8);
    const vo = sides(o0, o1, O0, O1);
    const m = newell(O0), L = Math.hypot(...m), s = front ? 1 : -1, t = s * m[2] / L > .5 ? T[0] : s * (m[0] - m[1]) / L > .02 ? T[2] : T[1];
    c.beginPath(); this.path(F); this.path(f); c.fillStyle = this.tone(t); c.fill('evenodd');
    c.beginPath(); vo.forEach((v, i) => { const j = (i + 1) % vo.length; if (v) { c.moveTo(...F[i]); c.lineTo(...F[j]); } }); vi.forEach((v, i) => { const j = (i + 1) % vi.length; if (v) { c.moveTo(...f[i]); c.lineTo(...f[j]); } }); this.stroke(n);
    c.beginPath(); vo.forEach((v, i) => { const N = vo.length, j = (i + 1) % N, R = v ? B : F; c.moveTo(...R[i]); c.lineTo(...R[j]); if (v !== vo[(i + N - 1) % N]) { c.moveTo(...o0[i]); c.lineTo(...o1[i]); } }); vi.forEach((v, i) => { const j = (i + 1) % vi.length; if (!v) { c.moveTo(...f[i]); c.lineTo(...f[j]); } }); this.stroke(w);
  }
  /** the nearer half of an upright rim, repainted over whatever sits inside it */
  near(outer, inner, z0, z1, { w = 1.7, n = .85 } = {}) {
    if (this.dry) return; const c = this.ctx, a = outer.map(([x, y]) => this.P(x, y, z0)), b = outer.map(([x, y]) => this.P(x, y, z1)), i1 = inner.map(([x, y]) => this.P(x, y, z1)), N = a.length, vis = a.map((_, i) => area([a[i], a[(i + 1) % N], b[(i + 1) % N], b[i]]) > .001);
    const each = (fn) => vis.forEach((v, i) => v && fn(i, (i + 1) % N));
    each((i, j) => { const dx = outer[j][0] - outer[i][0], dy = outer[j][1] - outer[i][1]; for (const [q, t] of [[[a[i], a[j], b[j], b[i]], dy + dx > .02 ? 2 : 1], [[b[i], b[j], i1[j], i1[i]], 0]]) { c.beginPath(); this.path(q); c.fillStyle = c.strokeStyle = this.tone(t); c.lineWidth = .8; c.fill(); c.stroke(); } });
    c.beginPath(); each((i, j) => { c.moveTo(...b[i]); c.lineTo(...b[j]); }); this.stroke(n);
    c.beginPath(); each((i, j) => { c.moveTo(...a[i]); c.lineTo(...a[j]); c.moveTo(...i1[i]); c.lineTo(...i1[j]); }); vis.forEach((v, i) => { if (v !== vis[(i + N - 1) % N]) { c.moveTo(...a[i]); c.lineTo(...b[i]); } }); this.stroke(w);
  }
  /** a round bar along a path of world points */
  tube(pts, r, { tone = 1, w = 1.5, hits = true, close = false } = {}) {
    const q = pts.map((p) => this.P(...p)); if (this.dry) { this.see(q); if (hits) for (let i = 1; i < q.length; i++) { const [a, b] = [q[i - 1], q[i]], R = r * this.S + 2, d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d * R, ny = (b[0] - a[0]) / d * R; this.hit([[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]); } return; }
    const c = this.ctx; c.beginPath(); this.path(q, close); c.strokeStyle = this.st.ink; c.lineWidth = 2 * r * this.S + w * this.lw; c.stroke(); c.strokeStyle = this.tone(tone); c.lineWidth = Math.max(.4, 2 * r * this.S - w * this.lw); c.stroke();
  }
  ball(x, y, z, r, { tone = 0, w = 1.5, shade = 2 } = {}) {
    const [X, Y] = this.P(x, y, z), R = r * this.S; if (this.dry) { const b = circ(X, Y, R, 14); this.see(b); this.hit(b); return; }
    const c = this.ctx; c.beginPath(); c.arc(X, Y, R, 0, 7); c.fillStyle = this.tone(tone); c.fill();
    if (shade != null) { c.beginPath(); c.arc(X, Y, R, -.9, 2.2); c.ellipse(X - R * .16, Y - R * .12, R * .92, R * .98, 0, 2.2, -.9, true); c.fillStyle = this.tone(shade); c.fill(); }
    c.beginPath(); c.arc(X, Y, R, 0, 7); this.stroke(w);
  }
  /** loose lines in world space */
  line(pts, w = .85, { close = false, fill, dash, col } = {}) {
    const q = pts.map((p) => this.P(...p)); if (this.dry) { this.see(q); return; }
    const c = this.ctx; c.beginPath(); this.path(q, close); if (fill != null) { c.fillStyle = this.tone(fill); c.fill(); } if (dash) c.setLineDash(dash.map((d) => d * this.lw)); if (w) this.stroke(w, col); if (dash) c.setLineDash([]);
  }
  /** draw on a flat face with the plain canvas API; lines keep an even weight */
  on(o, u, v, fn, { fill, w = .85, clip, rule = 'nonzero' } = {}) {
    if (this.dry) return; const c = this.ctx, O = this.P(...o), U = this.P(o[0] + u[0], o[1] + u[1], o[2] + u[2]), V = this.P(o[0] + v[0], o[1] + v[1], o[2] + v[2]);
    c.save(); c.beginPath(); c.transform(U[0] - O[0], U[1] - O[1], V[0] - O[0], V[1] - O[1], O[0], O[1]); fn(c); c.setTransform(this.base); if (clip) { c.clip(); clip(this); } if (fill != null) { c.fillStyle = this.tone(fill); c.fill(rule); } if (w) this.stroke(w); c.restore();
  }
  text(str, o, u, v, size, { font = '700', fam = 'Besley', col = 'ink', align = 'left' } = {}) {
    if (this.dry) return; const c = this.ctx, O = this.P(...o), U = this.P(o[0] + u[0], o[1] + u[1], o[2] + u[2]), V = this.P(o[0] + v[0], o[1] + v[1], o[2] + v[2]);
    c.save(); c.transform(U[0] - O[0], U[1] - O[1], V[0] - O[0], V[1] - O[1], O[0], O[1]); c.font = `${font} ${size}px ${fam}, serif`; c.textAlign = align; c.textBaseline = 'alphabetic'; c.fillStyle = col === 'ink' ? this.st.ink : this.tone(col); c.fillText(str, 0, 0); c.restore();
  }
  /** flat printed shadow */
  shadow(pts, col) { const q = pts.map((p) => this.P(...p)); if (this.dry) return; const c = this.ctx; c.beginPath(); this.path(q); c.fillStyle = col || this.pal.shadow; c.fill(); }
  /** dashed assembly lines from this part back to where part j holds it. Paint before the part. */
  guides(j, pts, to = pts) {
    if (this.dry) return; const c = this.ctx, a = pts.map((p) => this.P(...p)), o = this.o; this.o = j < 0 ? [0, 0, 0] : this.off[j] || [0, 0, 0]; const b = to.map((p) => this.P(...p)); this.o = o;
    c.beginPath(); a.forEach((p, i) => { if (Math.hypot(p[0] - b[i][0], p[1] - b[i][1]) > 6) { c.moveTo(...p); c.lineTo(...b[i]); } }); c.setLineDash([1.5 * this.lw, 5 * this.lw]); this.stroke(1.25, this.pal.guide); c.setLineDash([]);
  }
}
export const X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], NX = [-1, 0, 0], NY = [0, -1, 0], NZ = [0, 0, -1];

/* ---------- springs ---------- */
export const spring = (x = 0, k = 90, c = 13) => ({ x, v: 0, t: x, k, c });
export function step(s, dt, eps = .0006) {
  const n = Math.max(1, Math.ceil(dt * 240)), h = dt / n;
  for (let i = 0; i < n; i++) { s.v += (-s.k * (s.x - s.t) - s.c * s.v) * h; s.x += s.v * h; }
  if (Math.abs(s.x - s.t) < eps && Math.abs(s.v) < eps * 12) { s.x = s.t; s.v = 0; return false; }
  return true;
}
