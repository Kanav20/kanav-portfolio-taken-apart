import { rr, circ, curve, X, Y, Z, NX, NY, NZ, clamp } from '../engine.js';
const W = 118, H = 38, N = 8;
export default {
  id: 'adult', az: 45, el: 27,
  // awning, banner, products, card reader, counter, cash box
  parts: [{ off: [0, 0, 50] }, { off: [-34, 6, 0] }, { off: [0, 0, 22] }, { off: [-22, 52, -4] }, { off: [0, 0, 0] }, { off: [44, 6, -6] }],
  lift: [[0, 0, 8], [-5, 5, 2], [0, 0, 7], [2, 6, 4], [0, 0, -4], [7, 0, 3]],
  draw(p, f) {
    p.shadow([[-8, 52, 0], [W + 14, 52, 0], [W + 14, 0, 0], [W + 2, -6, 0], [-8, -6, 0]]);
    p.part(1, () => { // roll-up banner
      p.shadow([[-54, 47, 0], [-10, 47, 0], [-4, 38, 0], [-48, 38, 0]]);
      p.box(-52, 38, 0, -14, 47, 5, 3);
      p.wallY(rr(-50, 4, -16, 96, .6), 41.6, 43);
      p.box(-51, 41, 95, -15, 43.6, 97.5, .6, { w: 1.3 });
      const o = [-50, 43, 96];
      p.on(o, X, NZ, (c) => c.rect(2, 3, 30, 25), { fill: 4, w: 0 }); p.text('ADULT', [-33, 43, 81.5], X, NZ, 8.6, { fam: 'B612', align: 'center', col: 0 }); p.text('MONEY', [-33, 43, 72], X, NZ, 8.2, { fam: 'B612', align: 'center', col: 0 });
      p.on(o, X, NZ, (c) => c.roundRect(6, 34, 22, 30, 3), { fill: 2, w: 1.1 });
      p.on(o, X, NZ, (c) => { c.moveTo(13.5, 43); c.lineTo(22, 49); c.lineTo(13.5, 55); c.closePath(); }, { fill: 4, w: .8 });
      p.on(o, X, NZ, (c) => { c.moveTo(7, 71); c.lineTo(27, 71); c.moveTo(7, 76); c.lineTo(20, 76); }, { w: 1.6 });
      p.on(o, X, NZ, (c) => { for (let i = 0; i < 5; i++) { c.moveTo(9.2 + i * 4.2, 83); c.arc(7.6 + i * 4.2, 83, 1.6, 0, 7); } }, { fill: 3, w: .9 });
      p.anchor(1, -16, 43, 60);
    });
    const pole = (x, y) => p.tube([[x, y, 0], [x, y, 102 - (y > 20 ? 8 : 0)]], 1.5);
    p.part(4, () => { pole(1, 1); pole(W - 1, 1); }); // back poles
    p.part(4, () => { // counter
      p.box(0, 6, 0, W, 48, H - 3, 1.5);
      p.on([0, 48, H - 3], X, NZ, (c) => { for (let i = 0; i < 7; i++) c.roundRect(4 + i * 16, 4, 13.6, 27, 1.2); }, { fill: 2, w: .9 });
      p.on([0, 48, H - 3], X, NZ, (c) => { for (let i = 0; i < 7; i++) for (const k of [4.6, 9]) { c.moveTo(4 + i * 16 + k, 4); c.lineTo(4 + i * 16 + k, 31); } }, { w: .6 });
      p.on([W, 48, H - 3], NY, NZ, (c) => { c.roundRect(5, 5, 32, 25, 1.4); }, { w: .9 });
      p.on([W, 48, H - 3], NY, NZ, (c) => { c.moveTo(5, 17.5); c.lineTo(37, 17.5); c.roundRect(17, 9, 8, 2.6, 1.3); c.roundRect(17, 21.5, 8, 2.6, 1.3); }, { w: .8 });
      p.box(-3, 3, H - 3, W + 3, 52, H, 2);
      p.anchor(4, W, 40, 18);
    });
    p.part(5, () => { // cash box
      const o = clamp(f.t(5)), z = H; 
      p.box(W - 31, 14, z, W - 5, 34, z + 9, 2);
      p.on([W - 18, 34, z + 4.6], X, Z, (c) => c.arc(0, 0, 1.7, 0, 7), { fill: 4, w: .8 });
      p.box(W - 28, 17, z + 9, W - 8, 31, z + 10 + o * 6, .8, { w: 1.2, tones: [1, 1, 2] });
      for (let i = 1; i < 4; i++) p.line([[W - 28, 31, z + 9 + i * 1.7 * o], [W - 8, 31, z + 9 + i * 1.7 * o], [W - 8, 17, z + 9 + i * 1.7 * o]], .6);
      p.on([W - 18, 24, z + 10 + o * 6], X, Y, (c) => { c.arc(0, 0, 4, 0, 7); c.moveTo(-1.6, -2); c.lineTo(1.8, -2); c.moveTo(-1.6, -.4); c.lineTo(1.8, -.4); c.moveTo(-1.4, .4); c.lineTo(1.2, 2.8); }, { w: .9 });
      const L = z + 10 + o * 24; p.box(W - 31, 14, L, W - 5, 34, L + 4, 2);
      p.tube([[W - 24, 24, L + 4], [W - 24, 24, L + 8], [W - 12, 24, L + 8], [W - 12, 24, L + 4]], .9, { w: 1.1 });
      p.anchor(5, W - 5, 24, z + 5);
    });
    p.part(2, () => { // products, back row first
      const z = H, B = (x, y, a, b, h, o = {}) => { p.box(x, y, o.z ?? z, x + a, y + b, (o.z ?? z) + h, .8, { w: 1.35 }); const t = (o.z ?? z) + h; p.line([[x + a / 2 - 1.5, y, t], [x + a / 2 - 1.5, y + b, t], [x + a / 2 - 1.5, y + b, t - h * .3], [x + a / 2 + 1.5, y + b, t - h * .3], [x + a / 2 + 1.5, y + b, t], [x + a / 2 + 1.5, y, t]], .7, { close: true, fill: 3 }); if (o.k) p.on([x + a * .5, y + b, t - h * .62], X, NZ, (c) => { c.arc(0, 0, h * .18, 0, 7); }, { fill: 4, w: .8 }); };
      B(2, 9, 16, 13, 13, { k: 1 }); B(4, 10, 12, 11, 9, { z: z + 13 });
      // popcorn machine
      p.box(24, 9, z, 42, 24, z + 5, 1, { w: 1.4 }); p.box(25.5, 10.5, z + 5, 40.5, 22.5, z + 22, .4, { w: 1.3, tones: [0, 3, 3] });
      for (const [a, b] of [[2, 1.6], [4.6, 2.2], [7.4, 1.5], [10, 2.3], [12.8, 1.7], [3.4, 4.7], [6.2, 5.2], [9, 4.6], [11.8, 5], [5, 7.6], [8.4, 7.4]]) p.on([25.5 + a, 22.5, z + 5 + b], X, Z, (c) => c.arc(0, 0, 1.75, 0, 7), { fill: 0, w: .8 });
      for (const [a, b] of [[2, 1.7], [5, 2.2], [8, 1.6], [10.4, 2.2], [3.6, 4.8], [6.8, 5]]) p.on([40.5, 22.5 - a, z + 5 + b], NY, Z, (c) => c.arc(0, 0, 1.75, 0, 7), { fill: 0, w: .8 });
      p.loft(rr(23.5, 8.5, 42.5, 24.5, 1).map((q) => [...q, z + 22]), rr(27.5, 12, 38.5, 21, 1).map((q) => [...q, z + 28]), { w: 1.4 });
      B(48, 9, 13, 11, 9); B(66, 8, 15, 14, 14, { k: 1 }); B(49, 10, 11, 9, 8, { z: z + 9 });
      // micro bricks
      const brick = (x, y, zz, a, b) => { p.box(x, y, zz, x + a * 5, y + b * 5, zz + 5, .3, { w: 1.3 }); for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) p.cyl(x + i * 5 + 2.5, y + j * 5 + 2.5, zz + 5, zz + 6.5, 1.55, { w: .95, sides: 16 }); };
      brick(5, 33, z, 4, 2); brick(10, 33, z + 5, 2, 2); 
      // mini camera
      p.box(33, 32, z, 50, 39, z + 11, 2, { w: 1.4 }); p.box(37, 33.4, z + 11, 43, 37.6, z + 13, .8, { w: 1.1 }); p.cyl(47, 35.4, z + 11, z + 12.4, 1.5, { w: 1, sides: 16 });
      p.wallY(circ(42, z + 5.4, 4.3, 28), 39, 43, { w: 1.3 }); p.on([42, 43, z + 5.4], X, Z, (c) => c.arc(0, 0, 2.7, 0, 7), { fill: 4, w: .9 }); p.on([35.6, 39, z + 8.7], X, Z, (c) => c.rect(-1.2, -.9, 2.6, 1.9), { fill: 3, w: .7 });
      // the duck, on its key ring
      { const d = curve([[0, 3], [3, .4], [8, 0], [12.4, 1.4], [13.6, 5], [12, 7.6], [13.2, 8.6], [16.6, 8.6], [15.6, 10.4], [13.6, 11.4], [11.4, 14], [7.6, 13.6], [6.2, 10.8], [6.6, 8], [3, 7.6], [-1, 8.2]], 4).map(([a, b]) => [55 + a, z + b]); p.wallY(d, 38, 41, { w: 1.4 }); p.on([66, 41, z + 11.2], X, Z, (c) => c.arc(0, 0, .8, 0, 7), { fill: 4, w: 0 }); p.on([55, 41, z], X, Z, (c) => { c.moveTo(12.8, 8.8); c.lineTo(15.8, 9.4); c.moveTo(3.6, 5.2); c.bezierCurveTo(5, 2.4, 9, 2.6, 9.6, 5.6); }, { w: .9 }); p.on([64.4, 39.6, z + 16], X, Z, (c) => c.arc(0, 0, 2.3, 0, 7), { w: 1.2 }); }
      // desk gadget: the five ball cradle
      const cr = (y) => p.tube([[70, y, z], [70, y, z + 14], [86, y, z + 14], [86, y, z]], .55, { w: 1 }); cr(31); for (let i = 0; i < 5; i++) { const k = i === 4 ? 3.4 : 0, x = 72.6 + i * 2.8; p.line([[x, 31, z + 14], [x + k, 36, z + 4.6 + k * .3], [x, 41, z + 14]], .6); p.ball(x + k, 36, z + 4 + k * .3, 1.5, { w: 1, shade: null }); } cr(41);
      p.anchor(2, 81, 12, z + 14);
    });
    p.part(4, () => { pole(1, 50); pole(W - 1, 50); }); // front poles
    p.part(0, () => { // awning
      const a = [-6, 112], b = [68, 90], s = (W + 12) / N, x0 = -6, d = 8;
      p.guides(4, [[1, 1, 106], [W - 1, 1, 106], [W - 1, 50, 95], [1, 50, 95]], [[1, 1, 102], [W - 1, 1, 102], [W - 1, 50, 94], [1, 50, 94]]);
      if (p.dry) p.hit([[x0, ...a], [W + 6, ...a], [W + 6, ...b], [W + 6, b[0], b[1] - d], [x0, b[0], b[1] - d], [x0, ...b]].map((q) => p.P(...q)));
      p.line([[W + 6, ...a], [W + 6, ...b], [W + 6, b[0], b[1] - d * .5], [W + 6, a[0], a[1] - d * .5]], 1.6, { close: true, fill: 2 });
      for (let i = 0; i < N; i++) p.line([[x0 + i * s, ...a], [x0 + i * s + s, ...a], [x0 + i * s + s, ...b], [x0 + i * s, ...b]], .85, { close: true, fill: i % 2 ? 0 : 3 });
      for (let i = 0; i < N; i++) p.on([x0 + i * s, b[0], b[1]], X, NZ, (c) => { c.moveTo(0, 0); c.lineTo(0, d * .5); c.ellipse(s / 2, d * .5, s / 2, d * .62, 0, Math.PI, 0, true); c.lineTo(s, 0); c.closePath(); }, { fill: i % 2 ? 1 : 3, w: 1.3 });
      p.line([[W + 6, ...b], [W + 6, ...a], [x0, ...a], [x0, ...b]], 1.7);
      p.line([[x0, ...b], [W + 6, ...b]], .9);
      p.anchor(0, W + 6, 20, 103);
    });
    p.part(3, () => { // card reader, card in
      const z = H, k = .5 + .5 * clamp(f.t(3)), x = 90, y = 32 - 6 * k, w = 20 * k, l = 30 * k; if (k > .9) p.guides(4, [[x + w, y + 4, z], [x, y + 4, z]], [[x + w, 40, z], [x, 40, z]]);
      const U = [k, 0, 0], V = [0, k, 0], h = 7 * k;
      p.box(x + 3.5 * k, y - 9 * k, z + 3 * k, x + w - 3.5 * k, y + 8 * k, z + 4 * k, .8 * k, { w: 1.3 }); p.on([x + 3.5 * k, y - 9 * k, z + 4 * k], U, V, (c) => c.rect(0, 3, 13, 3), { fill: 4, w: 0 });
      p.box(x, y, z, x + w, y + l, z + h, 4 * k); const t = [x, y, z + h];
      p.on(t, U, V, (c) => c.roundRect(3, 3, 14, 9, 1), { fill: 4, w: 1 }); p.line([[6.6, 7.6], [9, 9.8], [13.6, 5.2]].map(([a, b]) => [x + a * k, y + b * k, z + h]), 1.8, { col: p.tone(0) });
      for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) p.on(t, U, V, (c) => c.roundRect(3.4 + i * 4.8, 14.6 + j * 3.5, 3.6, 2.4, .7), { fill: j === 3 && i === 2 ? 4 : 2, w: .8 });
      p.anchor(3, x + w, y + l * .6, z + 3);
    });
  },
};
