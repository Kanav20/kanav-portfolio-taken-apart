import { rr, X, Y, Z, NY, NZ, clamp, lerp } from '../engine.js';
// Runs at the rates the team timed. One second on screen is two minutes in the cafe.
const H = 34, L = 122, PER = 2 / 60, ARRIVE = 36 * PER, TILL = 30 * PER, BAR = 45 * PER, QX = 22, slot = (i) => [QX, 43 + i * 15], wait = (i) => [78 + (i % 4) * 15, 42 + Math.floor(i / 4) * 15], MAXQ = 9;
const person = (q, i, s = 'queue') => ({ s, x: q[0], y: q[1], g: 1, id: i, done: 0 });
export default {
  id: 'cafe', az: 45, el: 32,
  // queue, till, coffee bar, handheld, shot check, milk
  parts: [{ off: [0, 0, 0] }, { off: [0, 0, 34] }, { off: [0, 0, 44] }, { off: [0, 0, 0] }, { off: [0, 0, 24] }, { off: [30, 10, 0] }],
  lift: [[0, 0, 3], [0, 0, 7], [0, 0, 7], [0, 4, 6], [0, 0, 6], [4, 0, 4]],
  state: (o) => { const n = matchMedia('(prefers-reduced-motion: reduce)').matches || o.lw < .9 ? 8 : 5; return { n: 10, on: false, k: 0, a: 0, t: 0, h: 0, b: 0, ppl: [...Array.from({ length: n }, (_, i) => person(slot(i), i)), person(wait(0), 8, 'bar')] }; },
  set(s, on) { s.on = on; if (matchMedia('(prefers-reduced-motion: reduce)').matches) { s.k = +on; const n = on ? 1 : 8; s.ppl = [...Array.from({ length: n }, (_, i) => person(slot(i), i)), person(wait(0), 8, 'bar')]; } },
  tick(s, dt, st) {
    if (!dt || st.o.idle) return false; s.k = clamp(s.k + (s.on ? dt : -dt) / 1.5);
    let q = s.ppl.filter((p) => p.s === 'queue'); const bar = s.ppl.filter((p) => p.s === 'bar');
    s.a += dt * ARRIVE; if (s.a >= 1) { s.a -= 1; if (q.length < MAXQ) s.ppl.push({ ...person([QX, 43 + (MAXQ + .3) * 15], s.n++), g: 0 }); }
    const near = (p, i) => Math.abs(p.y - slot(i)[1]) < 7, serve = (i) => { q[i].s = 'bar'; q.splice(i, 1); };
    s.t = q[0] && near(q[0], 0) ? s.t + dt * TILL : 0; if (s.t >= 1) { s.t = 0; serve(0); }
    s.h = s.k > .98 && q[2] ? s.h + dt * TILL : 0; if (s.h >= 1) { s.h = 0; serve(2); }
    s.b = bar[0] ? s.b + dt * BAR : 0; if (s.b >= 1) { s.b = 0; bar[0].s = 'out'; }
    q = s.ppl.filter((p) => p.s === 'queue'); let bi = 0;
    s.ppl.forEach((p) => {
      const g = p.s === 'queue' ? slot(q.indexOf(p)) : p.s === 'bar' ? wait(bi++) : [172, 62], dx = g[0] - p.x, dy = g[1] - p.y, d = Math.hypot(dx, dy), v = Math.min(d, dt * Math.max(16, Math.min(78, d * 3.4)));
      if (d > .1) { p.x += dx / d * v; p.y += dy / d * v; } p.step = d > 2 ? (p.step || 0) + dt * 13 : 0;
      p.g = p.s === 'out' && p.x > 146 ? p.g - dt * 3 : Math.min(1, p.g + dt * 3);
    });
    s.ppl = s.ppl.filter((p) => p.g > 0); st.o.onQueue?.(q.length, s.on); return true;
  },
  draw(p, f) {
    const s = f.s, man = (x, y, { staff, cup, g = 1, bob = 0 } = {}) => {
      const z = Math.abs(Math.sin(bob)) * 1.4, k = g * 1.32, R = (r) => Array.from({ length: 18 }, (_, i) => [x + Math.cos(i / 9 * Math.PI) * r * k, y + Math.sin(i / 9 * Math.PI) * r * k]);
      p.on([x, y, 0], X, Y, (q) => q.ellipse(1.4, 1.4, 5.4 * k, 5.4 * k, 0, 0, 7), { fill: p.pal.shadow, w: 0 });
      const T = staff ? [2, 3, 4] : [0, 1, 2]; p.loft(R(5).map((q) => [...q, z]), R(4.2).map((q) => [...q, z + 13 * k]), { w: 1.35, n: 0, tones: T }); p.loft(R(4.2).map((q) => [...q, z + 13 * k]), R(2).map((q) => [...q, z + 18 * k]), { w: 1.35, n: 0, tones: T });
      p.ball(x, y, z + 21.6 * k, 4.1 * k, { w: 1.35 });
      if (cup) { p.cyl(x + 1, y + 7, z + 12, z + 18, 2, { r1: 2.7, w: 1, sides: 16, n: .5 }); }
    };
    if (p.dry) p.see([p.P(QX - 6, 43 + 8.6 * 15, 0), p.P(QX, 43 + 8.6 * 15, 0)]);
    p.shadow([[-4, 32, 0], [L + 8, 32, 0], [L + 8, 4, 0], [L, -4, 0], [-4, -4, 0]]);
    const k = s.k, path = [[60, -14], [-16, -14], [-16, 52], [1, 73]], seg = [76, 66, 27], tot = 169; let d = k * k * (3 - 2 * k) * tot, i = 0; while (i < 2 && d > seg[i]) d -= seg[i++]; const w = d / seg[i], sx = lerp(path[i][0], path[i + 1][0], w), sy = lerp(path[i][1], path[i + 1][1], w), walk = k > .01 && k < .99 ? k * 40 : 0;
    // behind the counter
    if (sy < 0) man(sx, sy, { staff: true, bob: walk }); man(22, -12, { staff: true }); man(98, -12, { staff: true });
    p.layer('counter', () => {
    p.box(-2, -2, 0, L + 2, 25, 3, 1); p.box(0, 0, 3, L, 24, H - 2, 1); p.on([0, 24, 3], X, Z, (c) => { for (let i = 1; i < 24; i++) { c.moveTo(i * 5.08, 1.5); c.lineTo(i * 5.08, H - 6.5); } }, { w: .6 }); p.box(-3, -3, H - 2, L + 3, 28, H, 1.4);
    p.on([L, 24, 3], NY, Z, (c) => c.rect(3, 3, 18, H - 11), { w: .8 });
    p.part(1, () => { // the till. Thirty orders an hour
      p.guides(-1, [[10, 22, H], [34, 22, H], [34, 4, H]]);
      p.box(8, 3, H, 36, 23, H + 6, 1.6); p.on([8, 23, H], X, Z, (c) => { c.roundRect(3, 1.4, 22, 3.2, 1); }, { fill: 3, w: .8 });
      p.wallX([[6, H + 6], [18, H + 6], [18, H + 9], [10, H + 25], [6, H + 25]], 10, 34, { w: 1.5 }); const n = [10, 18, H + 9], v = [0, -.447, .894]; p.on(n, X, v, (c) => c.rect(2, 1.4, 20, 14.6), { fill: 4, w: 1 }); p.on(n, X, v, (c) => { for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) c.rect(4 + i * 5.6, 3.4 + j * 5.6, 4.6, 4.6); }, { fill: 1, w: .6 });
      p.anchor(1, 36, 8, H + 5);
    });
    p.part(4, () => { // the shot check: scale, cup, tamper. Leave this alone
      p.guides(-1, [[46, 20, H], [70, 20, H]]);
      p.box(43, 5, H, 61, 21, H + 3.4, 1.4, { w: 1.4 }); p.on([43, 21, H + .7], X, Z, (c) => c.rect(5, 0, 8, 2), { fill: 4, w: 0 }); p.cyl(52, 13, H + 3.4, H + 4.2, 6, { w: 1 }); p.cyl(52, 13, H + 4.2, H + 10.4, 2.8, { r1: 4.2, w: 1.4 }); p.on([52, 13, H + 10.4], X, Y, (c) => c.arc(0, 0, 3.3, 0, 7), { fill: 3, w: .8 }); p.on([55.6, 13, H + 7.6], [.7, -.7, 0], Z, (c) => c.arc(.6, 0, 2, -1.4, 1.4), { w: 1.4 });
      p.cyl(69, 15, H, H + 3, 3.6, { w: 1.3 }); p.cyl(69, 15, H + 3, H + 9, 1.5, { r1: 2.4, w: 1.3 }); p.ball(69, 15, H + 10.8, 2.8, { w: 1.3 });
      p.anchor(4, 72.4, 14, H + 4);
    });
    p.part(2, () => { // coffee machine. Forty five drinks an hour
      const x = 76, b = 120; p.guides(-1, [[x + 2, 22, H], [b - 2, 22, H], [b - 2, 3, H]]);
      for (const [i, j] of [[x + 3, 4], [b - 3, 4], [x + 3, 20], [b - 3, 20]]) p.cyl(i, j, H, H + 3, 1.6, { w: 1, sides: 14 });
      p.box(x, 1, H + 3, b, 23, H + 8, 2); p.on([x, 1, H + 8], X, Y, (c) => { for (let i = 0; i < 10; i++) { c.moveTo(4 + i * 4.2, 13); c.lineTo(4 + i * 4.2, 20); } }, { w: .9 }); p.box(x, 1, H + 8, b, 11, H + 20, 1.2); 
      for (const g of [84, 98, 112]) { p.cyl(g, 15.6, H + 14.6, H + 18, 3.6, { w: 1.2, sides: 24 }); p.tube([[g, 18, H + 15], [g, 27, H + 13.6]], 1, { w: 1.1, tone: 4 }); p.cyl(g, 15.6, H + 8, H + 11.6, 1.9, { r1: 2.6, w: 1, sides: 18 }); }
      p.box(x, 1, H + 18, b, 23, H + 29, 2.4); p.on([x, 23, H + 18], X, Z, (c) => { c.roundRect(3, 2.6, 38, 6, 1.6); }, { fill: 2, w: .9 }); p.on([x, 23, H + 18], X, Z, (c) => { for (const g of [8, 22, 36]) { c.moveTo(g + 1.8, 5.6); c.arc(g, 5.6, 1.8, 0, 7); } }, { fill: 0, w: .9 });
      for (let i = 0; i < 5; i++) p.cyl(82 + i * 8, 9, H + 29, H + 33.4, 2.2, { r1: 3, w: 1.1, sides: 18, n: .6 }); p.anchor(2, b, 8, H + 22);
    });
    });
    // in front: customers, and the member of staff who steps out
    const front = s.ppl.map((q) => ({ y: q.x + q.y, f: () => p.part(q.s === 'queue' ? 0 : -1, () => man(q.x, q.y, { cup: q.s === 'out', g: clamp(q.g), bob: q.step || 0 })) }));
    if (sy >= 0) front.push({ y: sx + sy, f: () => man(sx, sy, { staff: true, bob: walk }) });
    front.sort((a, b) => a.y - b.y).forEach((q) => { const o = p.off; if (q.f) { p.off = Object.assign([...o], { '-1': [0, 0, 0] }); q.f(); p.off = o; } });
    p.anchor(0, QX + 6, slot(1)[1], 16);
    p.part(5, () => { // milk crate
      const x = 130, y = 0; p.shadow([[x - 1, y + 27, 0], [x + 30, y + 27, 0], [x + 30, y + 4, 0], [x - 1, y - 1, 0]]);
      p.box(x, y, 0, x + 26, y + 22, 2, 1, { hits: false }); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const a = x + 3 + i * 7.4, b = y + 3 + j * 8.6; p.box(a, b, 2, a + 6, b + 7, 20, .4, { w: 1.2 }); p.loft([[a, b, 20], [a + 6, b, 20], [a + 6, b + 7, 20], [a, b + 7, 20]], [[a, b + 3, 24], [a + 6, b + 3, 24], [a + 6, b + 4, 24], [a, b + 4, 24]], { w: 1.2, n: .7 }); }
      const o = rr(x, y, x + 26, y + 22, 1.4), inn = rr(x + 1.6, y + 1.6, x + 24.4, y + 20.4, .6); p.near(o, inn, 0, 14); p.on([x, y + 22, 0], X, Z, (c) => { c.roundRect(8, 8.4, 10, 3, 1.5); }, { fill: 4, w: .8 }); p.on([x, y + 22, 0], X, Z, (c) => { for (let i = 0; i < 5; i++) c.rect(2.6 + i * 4.4, 2, 3, 4.6); }, { fill: 3, w: .7 });
      p.on([x + 26, y + 22, 0], NY, Z, (c) => { for (let i = 0; i < 4; i++) c.rect(2.4 + i * 4.6, 2, 3, 4.6); }, { fill: 3, w: .7 }); p.anchor(5, x + 26, y + 10, 10);
    });
    p.part(3, () => { // the handheld: floats free until it is handed over
      const e = k * k * (3 - 2 * k), sc = lerp(2.5, .95, e), c0 = [lerp(84, sx + 6, e), lerp(110, sy + 10, e), lerp(12 + clamp(f.t(3)) * 10, 12, e)];
      if (k < .02) p.shadow([[c0[0] - 2, c0[1] + 8, 0], [c0[0] + 24, c0[1] + 8, 0], [c0[0] + 24, c0[1] - 2, 0], [c0[0] - 2, c0[1] - 2, 0]]);
      const Q = ([a, b]) => [c0[0] + a * sc, c0[1] - b * .5 * sc, c0[2] + b * .866 * sc], th = ([a, b]) => { const q = Q([a, b]); return [q[0], q[1] - 1.4 * sc * .866, q[2] - 1.4 * sc * .5]; }, o = rr(0, 0, 10, 17, 1.8);
      p.loft(o.map(th), o.map(Q), { w: 1.6 }); const O = Q([0, 0]), U = [sc, 0, 0], V = [0, -.5 * sc, .866 * sc]; p.on(O, U, V, (c) => c.roundRect(1, 5, 8, 11, .8), { fill: 4, w: 1 }); p.on(O, U, V, (c) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) c.rect(1.8 + i * 3.4, 6 + j * 3.2, 2.8, 2.5); }, { fill: 0, w: 0 }); p.on(O, U, V, (c) => { c.roundRect(3, 1.4, 4, 2, 1); }, { fill: 3, w: .8 });
      p.anchor(3, ...Q([10, 9]));
    });
  },
};
