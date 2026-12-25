import { rr, X, Y, Z, NY, NZ, clamp } from '../engine.js';
const W = 108, D = 66, T = 60;
export default {
  id: 'kadam', az: 45, el: 30,
  // stamp, exercise book, recheck, desktop, help button, frame
  parts: [{ off: [0, 0, 122] }, { off: [0, 0, 76] }, { off: [16, -10, 62] }, { off: [0, 0, 34] }, { off: [-4, 46, -6] }, { off: [0, 0, 0] }],
  lift: [[0, 0, 9], [0, 0, 7], [4, 0, 6], [0, 0, 6], [0, 7, 3], [0, 0, -5]],
  draw(p, f) {
    p.shadow([[2, D + 2, 0], [W + 4, D + 2, 0], [W + 4, 2, 0], [W - 6, -4, 0], [2, -4, 0]]);
    p.part(5, () => { // steel frame and book tray
      const side = (x) => { p.tube([[x, 4, T - 1], [x, 4, 3], [x, D - 4, 3], [x, D - 4, T - 1]], 1.7); };
      side(6); p.tube([[6, 10, 14], [W - 6, 10, 14]], 1.5);
      // tray
      p.box(8, 6, T - 18, W - 8, D - 10, T - 16, 1.5); p.wallY(rr(8, T - 16, W - 8, T - 2, .4), 6, 7.4, { w: 1.3 }); p.wallX(rr(6, T - 16, D - 10, T - 2, .4), 8, 9.4, { w: 1.3 });
      p.box(20, 14, T - 16, 58, 44, T - 12.5, 1, { w: 1.3 }); p.box(23, 16, T - 12.5, 57, 43, T - 9.5, 1, { w: 1.3 }); 
      p.wallX(rr(6, T - 16, D - 10, T - 2, .4), W - 9.4, W - 8, { w: 1.3 }); 
      p.tube([[6, D - 4, 26], [W - 6, D - 4, 26]], 1.5); side(W - 6);
      p.wallY(rr(56, 20, 98, 33, 1.6), D - 3, D - 1, { w: 1.4 }); // the plate that says whose desk it is
      p.text('PROPERTY OF', [77, D - 1, 28.2], X, NZ, 4, { fam: 'B612', align: 'center' }); p.text('THE SCHOOL', [77, D - 1, 23], X, NZ, 4.6, { fam: 'B612', align: 'center' });
      p.on([58, D - 1, 26.5], X, Z, (c) => { c.arc(0, 0, .7, 0, 7); c.moveTo(38.7, 0); c.arc(38, 0, .7, 0, 7); }, { fill: 4, w: 0 });
      p.anchor(5, W - 4.3, D - 20, 3);
    });
    p.part(4, () => { // the quiet button, fixed under the front edge
      p.guides(3, [[70, D - 6, T], [90, D - 6, T]]);
      p.box(66, D - 14, T - 12, 94, D - 2, T, 2.4);
      const at = (r, y0, y1, o) => p.loft(Array.from({ length: 36 }, (_, i) => [80 + Math.cos(i / 18 * Math.PI) * r, y0, T - 6 + Math.sin(i / 18 * Math.PI) * r]), Array.from({ length: 36 }, (_, i) => [80 + Math.cos(i / 18 * Math.PI) * r * .94, y1, T - 6 + Math.sin(i / 18 * Math.PI) * r * .94]), o);
      at(5.2, D - 2, D - 1, { w: 1.2 }); at(4, D - 1, D + 2.4, { w: 1.4, tones: [1, 3, 3], capTone: 3 });
      p.on([80, D + 2.4, T - 6], X, Z, (c) => { c.arc(0, .8, 1.5, Math.PI, -.7, true); }, { w: 0 });
      p.on([69.5, D - 2, T - 3.4], X, NZ, (c) => { c.arc(0, 0, .7, 0, 7); c.moveTo(21.7, 0); c.arc(21, 0, .7, 0, 7); }, { fill: 4, w: 0 });
      p.anchor(4, 94, D - 5, T - 6);
    });
    p.part(3, () => { // desktop. 25 dots, seven filled: 28 in every hundred
      p.guides(5, [[6, D - 4, T], [W - 6, D - 4, T], [W - 6, 4, T], [6, 4, T]]);
      p.slab(rr(0, 0, W, D, 5, 6), T, T + 4); const t = T + 4;
      p.on([0, 0, t], X, Y, (c) => c.roundRect(10, 3.6, 62, 4.6, 2.3), { fill: 2, w: 1 });
      p.on([84, 6.4, t], X, Y, (c) => c.arc(0, 0, 3.4, 0, 7), { fill: 4, w: 1 });
      p.on([0, 0, t], X, Y, (c) => { for (const [y, a, b, k] of [[16, 0, 50, 3], [26, 14, 76, -3], [40, 0, 40, 2], [58, 20, 66, 2]]) { c.moveTo(a, y); c.bezierCurveTo(a + 12, y + k, b - 12, y - k, b, y); } }, { w: .5 });
      const dot = (q) => (c) => { for (let i = 0; i < 25; i++) if ([1, 5, 8, 12, 16, 19, 23].includes(i) === q) { const x = 73 + (i % 5) * 6.6, y = 30 + Math.floor(i / 5) * 6.6; c.moveTo(x + 2.2, y); c.arc(x, y, 2.2, 0, 7); } };
      p.on([0, 0, t], X, Y, dot(false), { fill: 0, w: 1 }); p.on([0, 0, t], X, Y, dot(true), { fill: 4, w: 1 });
      p.anchor(3, W, 40, T + 2);
    });
    p.part(2, () => { // three days, then the recheck
      const o = clamp(f.t(2)), z = T + 4; p.guides(3, [[76, 28, z], [102, 28, z], [102, 12, z]]);
      for (let i = 0; i < 3; i++) { const q = z + i * (1.4 + o * 13); p.box(74, 8, q, 104, 32, q + 1.4, 1.6, { w: 1.4 }); const t = q + 1.4;
        p.on([74, 8, t], X, Y, (c) => { c.moveTo(0, 5.4); c.lineTo(30, 5.4); for (const x of [6, 12, 18, 24]) { c.moveTo(x + .9, 2.7); c.arc(x, 2.7, .9, 0, 7); } }, { w: .9 });
        p.text(String(3 - i), [89, 27.5, t], X, Y, 19, { align: 'center', font: '700', col: 4 }); }
      p.anchor(2, 104, 18, z + (1.4 + o * 13) * 2);
    });
    p.part(1, () => { // exercise book, open at the task
      const z = T + 4; p.guides(3, [[8, 56, z], [66, 56, z], [66, 14, z]]);
      p.box(7, 12, z, 67, 57, z + 1, 1.4, { w: 1.4, tones: [3, 3, 4] }); p.box(8.4, 13.4, z + 1, 36.6, 55.6, z + 3, .8, { w: 1.3 }); p.box(37.4, 13.4, z + 1, 65.6, 55.6, z + 3, .8, { w: 1.3 }); const t = [0, 0, z + 3];
      p.on(t, X, Y, (c) => { c.moveTo(13.4, 15); c.lineTo(13.4, 54); c.moveTo(42.4, 15); c.lineTo(42.4, 54); }, { w: .6 });
      p.on(t, X, Y, (c) => { for (let i = 0; i < 9; i++) { c.moveTo(15.4, 20 + i * 4); c.lineTo(34.4 - (i * 7) % 11, 20 + i * 4); } }, { w: 1.1 });
      // the task: a straw in a glass of water
      p.on(t, X, Y, (c) => { c.moveTo(46, 18); c.lineTo(48, 37); c.lineTo(59, 37); c.lineTo(61, 18); c.closePath(); }, { w: 1.2 }); p.on(t, X, Y, (c) => { c.moveTo(46.7, 25); c.lineTo(60.3, 25); c.lineTo(59, 37); c.lineTo(48, 37); c.closePath(); }, { fill: 2, w: .9 }); p.on(t, X, Y, (c) => { c.moveTo(61, 14.6); c.lineTo(55.4, 25); c.moveTo(53.4, 25); c.lineTo(50.6, 36); }, { w: 2 });
      p.on(t, X, Y, (c) => { for (const y of [42, 46]) { c.moveTo(45, y); c.lineTo(62, y); } }, { w: 1 });
      p.anchor(1, 67, 34, z + 1);
    });
    p.part(0, () => { // the approval stamp
      const z = T + 7, x = 24, y = 40; p.guides(1, [[x - 11, y + 8, z], [x + 11, y + 8, z], [x + 11, y - 8, z]]);
      p.box(x - 11, y - 8, z, x + 11, y + 8, z + 2, 1.4, { w: 1.4, tones: [3, 3, 4] }); p.box(x - 12, y - 9, z + 2, x + 12, y + 9, z + 7, 2);
      p.cyl(x, y, z + 7, z + 10, 5, { r1: 4, w: 1.4 }); p.cyl(x, y, z + 10, z + 20, 3.2, { r1: 2.6, w: 1.5 }); p.ball(x, y, z + 24, 6.4, { w: 1.6 });
      p.anchor(0, x + 12, y, z + 5);
    });
  },
};
