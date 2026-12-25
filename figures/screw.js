import { circ, X, Z } from '../engine.js';
export default { id: 'screw', az: 45, el: 30, parts: [{ off: [0, 0, 14] }], lift: [[0, 0, 5]],
  draw(p, f) { // one left over
    const R = (x, r) => circ(0, 0, r, 34).map(([a, b]) => [x, a, 9 + b]), t = f.t(0) * 3; p.shadow([[-2, 8, -8], [60, 8, -8], [62, -4, -8], [2, -4, -8]]);
    p.part(0, () => { p.loft(R(0, 1), R(8, 4.6), { w: 1.6 }); p.loft(R(8, 4.6), R(46, 4.6), { w: 1.6 });
      for (let i = 0; i < 11; i++) { const x = 9 + i * 3.4; p.line(Array.from({ length: 19 }, (_, k) => { const a = -.75 + k / 18 * 3.1; return [x + k / 18 * 2.2, 5 * Math.cos(a), 9 + 5 * Math.sin(a)]; }), 1.3); }
      p.loft(R(46, 9), R(50, 10), { w: 1.7 }); p.loft(R(50, 10), R(54, 7), { w: 1.7, capTone: 0 }); const c = Math.cos(t) * 5.6, s = Math.sin(t) * 5.6; p.line([[54, c, 9 + s], [54, -c, 9 - s]], 3.4); p.line([[54, -s, 9 + c], [54, s, 9 - c]], 3.4); p.anchor(0, 50, 0, 18); }); } };
