import { Pen, spring, step, clamp, lerp, inside } from './engine.js';
const mq = matchMedia('(prefers-reduced-motion: reduce)');
export const still = () => mq.matches;
const live = new Set(); let raf = 0, last = 0, pace = .016;
function loop(now) { pace += (Math.min(.1, (now - last) / 1000) - pace) * .1; const dt = Math.min(.04, (now - last) / 1000); last = now; let any = false; for (const s of live) if (s.vis && s.awake) { s.awake = s.tick(dt, now); any ||= s.awake; } raf = any ? requestAnimationFrame(loop) : 0; }
const io = new IntersectionObserver((es) => es.forEach((e) => { const s = e.target._stage; if (s) { s.vis = e.isIntersecting; if (s.vis) s.wake(); } }), { rootMargin: '60px' });
const ro = new ResizeObserver((es) => es.forEach((e) => e.target._stage?.resize()));

export class Stage {
  /** el: a positioned box. The figure is drawn on a canvas that fills it. */
  constructor(el, fig, pal, o = {}) {
    this.el = el; this.fig = fig; this.o = o; this.pen = new Pen(pal); this.lw = o.lw || 1;
    this.cv = el.appendChild(document.createElement('canvas')); this.cv.setAttribute('aria-hidden', 'true'); this.ctx = this.cv.getContext('2d');
    this.s = fig.parts.map((p) => spring(o.open ?? 0, 62 / (p.m || 1), 10.6 / Math.sqrt(p.m || 1)));
    this.fs = fig.state?.(o); this.h = fig.parts.map(() => spring(0, 190, 20)); this.goal = o.open ?? 0; this.due = fig.parts.map(() => null);
    this.az = spring(0, 60, 14); this.elv = spring(0, 60, 14); this.held = -1; this.vis = false; this.awake = true;
    el._stage = this; live.add(this); this.resize(); io.observe(el); ro.observe(el);
    if (o.touch !== false) this.listen();
  }
  destroy() { live.delete(this); io.unobserve(this.el); ro.unobserve(this.el); this.cv.remove(); this.off?.abort(); }
  wake() { this.awake = true; if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }
  resize() {
    const w = this.el.clientWidth, h = this.el.clientHeight; if (!w || !h) return; const d = Math.min(2, devicePixelRatio || 1);
    this.w = w; this.H = h; this.cv.width = Math.round(w * d); this.cv.height = Math.round(h * d); this.base = new DOMMatrix([this.cv.width / w, 0, 0, this.cv.height / h, 0, 0]);
    this.pen.kept = {}; this.pen.calm = false; this.fit(); this.wake(); if (this.vis === false) this.paint();
  }
  offs(at, lift) { return this.fig.parts.map((p, i) => { const t = at(i), k = lift ? this.h[i].x : 0, L = this.fig.lift?.[i] || [0, 0, 6]; return [0, 1, 2].map((j) => p.off[j] * t + L[j] * k); }); }
  fit() {
    const p = this.pen, F = this.fig, pad = this.o.pad ?? [.045, .05]; this.f = [0, 1].map((o) => {
      p.camera(F.az, F.el, 1, 0, 0); p.off = this.offs(() => o); p.begin(null, { dry: true }); F.draw(p, { t: () => o, open: o, hot: -1, s: this.fs, fit: true });
      const [a, b, c, d] = p.bb; return { s: Math.min(this.w * (1 - 2 * pad[0]) / (c - a), this.H * (1 - 2 * pad[1]) / (d - b)), x: (a + c) / 2, y: (b + d) / 2 };
    });
    this.f[0].s = Math.min(this.f[0].s * .86, this.f[1].s * (this.o.zoom ?? 1.4));
    this.line = clamp(.25 + this.f[1].s / 3.9, .5, 1.25) * this.lw;
  }
  cam(m) { const [a, b] = this.f, s = lerp(a.s, b.s, m), x = lerp(a.x, b.x, m), y = lerp(a.y, b.y, m); this.pen.camera(this.fig.az + this.az.x, this.fig.el + this.elv.x, s, this.w / 2 - x * s, this.H / 2 - y * s); }
  open(v, quick) {
    v = clamp(v); if (Math.abs(v - this.goal) < .001) return; this.goal = v; const now = performance.now(), n = this.s.length;
    if (still() || quick) this.s.forEach((s, i) => { this.due[i] = null; s.t = v; if (still()) { s.x = v; s.v = 0; } });
    else this.s.forEach((s, i) => { this.due[i] = { at: now + (v > s.t ? i : n - 1 - i) * 55, v }; });
    this.o.onOpen?.(v); this.wake();
  }
  hold(i) { if (i === this.held) return; this.held = i; this.h.forEach((s, k) => { s.t = k === i ? 1 : 0; if (still()) s.x = s.t; }); this.o.onHold?.(i); this.wake(); }
  tick(dt, now) {
    if (!this.w) return false; let m = false;
    this.due.forEach((d, i) => { if (!d) return; if (now >= d.at) { this.s[i].t = d.v; this.due[i] = null; } m = true; });
    this.s.forEach((s) => { if (step(s, dt)) m = true; if (s.x < 0) { s.x = 0; s.v *= -.28; } });
    this.h.forEach((s) => { if (step(s, dt)) m = true; }); if (step(this.az, dt, .01)) m = true; if (step(this.elv, dt, .01)) m = true;
    this.pen.calm = !m; if (this.fig.tick?.(this.fs, still() ? 0 : dt, this)) m = true;
    // On a machine that is struggling, draw every second frame so scrolling stays smooth.
    if (m && pace > .021 && (this.skip = !this.skip)) return m;
    this.paint(); return m;
  }
  get mean() { return clamp(this.s.reduce((a, s) => a + s.x, 0) / this.s.length, 0, 1.1); }
  paint() {
    if (!this.w || !this.f) return; const c = this.ctx, p = this.pen, m = this.mean; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.cv.width, this.cv.height); c.setTransform(this.base);
    this.cam(m); p.off = this.offs((i) => this.s[i].x, true); p.hold = this.h.map((s) => (s.t ? 1 : 0)); p.begin(c, { lw: this.line, base: this.base });
    this.fig.draw(p, { t: (i) => this.s[i].x, open: m, hot: this.held, s: this.fs }); this.o.onPaint?.(p.anchors, this);
  }
  /** Which part is at a point? Tested against where the parts are going, never where they are. */
  pick(x, y, slack = 0) {
    const p = this.pen, m = clamp(this.s.reduce((a, s) => a + s.t, 0) / this.s.length); this.cam(m); p.off = this.offs((i) => this.s[i].t); p.begin(null, { dry: true }); this.fig.draw(p, { t: (i) => this.s[i].t, open: m, hot: -1, s: this.fs });
    const at = (a, b) => { for (let i = p.hits.length - 1; i >= 0; i--) { const h = p.hits[i]; if (inside([a, b], h.poly) && !(h.hole && inside([a, b], h.hole))) return h.i; } return -1; };
    let r = at(x, y); for (let k = 1; r < 0 && k <= 3 && slack; k++) for (let a = 0; a < 8 && r < 0; a++) r = at(x + Math.cos(a * .785) * slack * k / 3, y + Math.sin(a * .785) * slack * k / 3); return r;
  }
  tilt(x, y) { if (still()) return; this.az.t = -x * 9; this.elv.t = y * 6; this.wake(); }
  listen() {
    this.off = new AbortController(); const on = (t, f) => this.el.addEventListener(t, f, { signal: this.off.signal }), o = this.o; let drag = null;
    const xy = (e) => { const r = this.el.getBoundingClientRect(); return [(e.clientX - r.left), (e.clientY - r.top)]; };
    on('pointermove', (e) => {
      const [x, y] = xy(e);
      if (e.pointerType === 'mouse') { this.tilt(x / this.w * 2 - 1, y / this.H * 2 - 1); o.onEnter?.(); const i = this.pick(x, y, 6); this.el.style.cursor = i >= 0 && o.onPick ? 'pointer' : ''; if (i >= 0 || !o.sticky) this.hold(i); }
      else if (drag) { const d = (x - drag.x) / this.w; if (Math.abs(d) > .03) { drag.moved = true; this.open(drag.v + d * 1.3, true); this.tilt(clamp(d * 2, -1, 1), 0); } }
    });
    on('pointerdown', (e) => { const [x, y] = xy(e); if (e.pointerType !== 'mouse') drag = { x, y, v: this.goal, moved: false }; });
    on('pointerup', (e) => { const [x, y] = xy(e); if (drag) { if (!drag.moved) { const i = this.pick(x, y, 16); if (this.goal < .5) this.open(1); if (i >= 0) this.hold(i); } drag = null; this.tilt(0, 0); } });
    on('pointercancel', () => { drag = null; this.tilt(0, 0); });
    on('pointerleave', (e) => { if (e.pointerType === 'mouse') { this.tilt(0, 0); if (!o.sticky) this.hold(-1); o.onLeave?.(); } });
    on('click', (e) => { if (e.pointerType && e.pointerType !== 'mouse') return; const [x, y] = xy(e), i = this.pick(x, y, 6); if (i >= 0) o.onPick?.(i); });
  }
}
