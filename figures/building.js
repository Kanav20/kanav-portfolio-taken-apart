import { rr, X, Y, Z, NY, NZ } from '../engine.js';
const W = 108, D = 78, H = 31, T = 2.6;
export default {
  id: 'parveen', az: 45, el: 32,
  // roof, people, samples, card index, showroom, board on the pavement
  parts: [{ off: [90, -90, 92] }, { off: [68, -68, 68] }, { off: [45, -45, 44] }, { off: [22, -22, 21] }, { off: [0, 0, 0] }, { off: [-4, 40, 0] }],
  lift: [[0, 0, 9], [-4, 4, 4], [-4, 4, 4], [-4, 4, 4], [0, 0, -4], [0, 7, 3]],
  draw(p, f) {
    p.shadow([[-6, D + 8, 0], [W + 14, D + 8, 0], [W + 14, 4, 0], [W + 2, -4, 0], [-6, -4, 0]]);
    const floor = (i, n, inside, over) => p.part(i, () => {
      const z = n * H, a = z + T, b = z + H;
      if (i < 4) p.guides(i + 1, [[4, D - 4, z], [W - 4, 4, z]]);
      if (over) return over(a, b), p.anchor(i, W, 30, z + 4);
      p.box(0, 0, z, W, D, a, .8);
      p.wallY([[0, a], [W, a], [W, b], [0, b]], 0, T, { w: 1.4 }); p.wallX([[0, a], [D, a], [D, b], [0, b]], 0, T, { w: 1.4 });
      p.on([T, D, a], NY, Z, (c) => { c.moveTo(0, 3); c.lineTo(D - T, 3); }, { w: .6 }); p.on([T, T, a], X, Z, (c) => { c.moveTo(0, 3); c.lineTo(W, 3); }, { w: .6 });
      inside(a, b);
      // the front: sill, posts, lintel, so you can look in
      const s = a + (n ? 6 : 3), l = b - 4.6, bx = (x0, y0, z0, x1, y1, z1) => p.box(x0, y0, z0, x1, y1, z1, .2, { w: 1.15, n: .7 });
      const cols = n ? [0, 27, 54, 81, W - T] : [0, 38, 72, W - T], rows = n ? [0, 26, 52] : [0, 30];
      bx(W - T, 0, a, W, D, s); for (const y of rows) bx(W - T, y, s, W, y + T, l); bx(W - T, 0, l, W, D, b);
      bx(0, D - T, a, W, D, s); for (const x of cols) bx(x, D - T, s, x + T, D, l); bx(0, D - T, l, W, D, b);
      p.anchor(i, W, 30, z + H * .62);
    });
    floor(4, 0, (a) => { // showroom. Fifty rolls in the rack, one for each new line
      p.box(8, T, a, 76, 10, a + 26, .4, { w: 1.3 });
      p.on([8, 10, a], X, Z, (c) => { for (let i = 0; i < 10; i++) for (let j = 0; j < 5; j++) { c.moveTo(6.8 + i * 6.5, 3.4 + j * 5); c.arc(4.6 + i * 6.5, 3.4 + j * 5, 2.2, 0, 7); } }, { fill: 3, w: .9 }); p.on([8, 10, a], X, Z, (c) => { for (let i = 0; i < 10; i++) for (let j = 0; j < 5; j++) { c.moveTo(5.3 + i * 6.5, 3.4 + j * 5); c.arc(4.6 + i * 6.5, 3.4 + j * 5, .7, 0, 7); } }, { fill: 0, w: .6 });
      p.box(84, 8, a, 100, 34, a + 11, .8, { w: 1.3 }); p.box(14, 28, a, 66, 44, a + 11, .8, { w: 1.3 }); p.on([14, 28, a + 11], X, Y, (c) => { c.rect(5, 3, 12, 10); c.rect(20, 3, 12, 10); c.rect(35, 3, 12, 10); }, { fill: 2, w: .8 });
    });
    p.part(4, () => { // shop sign and doors
      p.wallY(rr(3, T + 22, 71, T + 31, 1), D, D + 1.6, { w: 1.3 }); p.text('Parveen & Company', [37, D + 1.6, T + 24.8], X, NZ, 5.7, { align: 'center' });
      p.on([75, D, T], X, Z, (c) => { c.rect(1.4, 0, 13.6, 22); c.rect(15.6, 0, 13.6, 22); c.moveTo(13, 10); c.lineTo(13, 13.6); c.moveTo(17.6, 10); c.lineTo(17.6, 13.6); }, { w: 1.1 });
    });
    floor(3, 1, (a) => { // the card index and a desk with a screen
      p.box(8, 6, a, 44, 20, a + 24, .6, { w: 1.4 }); p.on([8, 20, a], X, Z, (c) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) c.rect(1.4 + i * 8.6, 1.4 + j * 5.6, 7.6, 4.6); }, { fill: 2, w: .8 }); p.on([8, 20, a], X, Z, (c) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.moveTo(4 + i * 8.6, 3 + j * 5.6); c.lineTo(6.6 + i * 8.6, 3 + j * 5.6); } }, { w: 1.2 });
      p.box(17, 20, a + 12.6, 24, 32, a + 16.8, .3, { w: 1.2 }); p.on([17.8, 20.6, a + 16.8], X, Y, (c) => { for (let i = 0; i < 7; i++) { c.moveTo(0, 1 + i * 1.5); c.lineTo(5.4, 1 + i * 1.5); } }, { w: .7 });
      p.box(58, 18, a, 96, 36, a + 10, .8, { w: 1.3 }); p.box(74, 22, a + 10, 80, 26, a + 12, .5, { w: 1 }); p.wallY(rr(65, a + 12, 89, a + 25, 1), 22.6, 24.4, { w: 1.3 }); p.on([66.4, 24.4, a + 13.4], X, Z, (c) => c.rect(0, 0, 21.2, 10.2), { fill: 2, w: .7 }); p.on([66.4, 24.4, a + 13.4], X, Z, (c) => { c.moveTo(2, 2); c.lineTo(7, 4); c.lineTo(12, 4.4); c.lineTo(19, 8.6); }, { w: 1.4 });
      p.box(68, 29, a + 10, 86, 33, a + 10.8, .5, { w: 1 });
    });
    floor(2, 2, (a) => { // samples: four stages on one long bench
      p.box(10, T, a + 13, 98, 9, a + 14.4, .2, { w: 1.1 }); for (let i = 0; i < 11; i++) p.box(13 + i * 7.6, 3.4, a + 14.4, 18.6 + i * 7.6, 8, a + 20 + (i * 5) % 4, .2, { w: 1, n: .6 });
      p.box(12, 22, a, 96, 46, a + 10, .8, { w: 1.4 }); for (let i = 0; i < 4; i++) { const x = 15 + i * 20.4; p.box(x, 25, a + 10, x + 16, 43, a + 11.6, .8, { w: 1.2 }); p.on([x, 25, a + 11.6], X, Y, (c) => { c.rect(3, 3, 10, 12); }, { fill: i === 3 ? 4 : 3, w: .8 }); if (i < 3) p.on([x, 25, a + 10], X, Y, (c) => { c.moveTo(16.6, 9); c.lineTo(19.8, 9); }, { w: 1.6 }); }
    });
    floor(1, 3, (a) => { // people: four desks, a clear line round each
      for (const [x, y] of [[10, 8], [58, 8], [10, 40], [58, 40]]) { p.on([x - 3, y - 3, a], X, Y, (c) => c.rect(0, 0, 42, 29), { fill: 2, w: 1 }); p.box(x + 12, y, a, x + 20, y + 5, a + 5, .8, { w: 1.1 }); p.box(x + 11.6, y - .4, a + 5, x + 20.4, y + .9, a + 13, .3, { w: 1.1 }); p.box(x + 3, y + 7, a, x + 33, y + 19, a + 8, .6, { w: 1.3 }); p.wallY(rr(x + 11, a + 9, x + 24, a + 16, .6), y + 11, y + 12.2, { w: 1.1 }); }
    });
    floor(0, 4, null, (z) => { // roof: the sign is the website; also a water tank, since this is Delhi
      p.box(0, 0, z - T, W, D, z, .8); p.frame([[W, D], [0, D], [0, 0], [W, 0]], [[W - 3, D - 3], [3, D - 3], [3, 3], [W - 3, 3]], ([x, y]) => [x, y, z - .01], ([x, y]) => [x, y, z + 5], { w: 1.4 });
      for (const [x, y] of [[82, 12], [96, 12], [82, 26], [96, 26]]) p.tube([[x, y, z], [x, y, z + 7]], .7, { w: 1.1 }); p.cyl(89, 19, z + 7, z + 21, 10.5); p.cyl(89, 19, z + 21, z + 24, 10.5, { r1: 4.4, w: 1.5 }); p.cyl(89, 19, z + 24, z + 25.4, 3.6, { w: 1.1 }); for (const h of [11, 15.5]) p.line(Array.from({ length: 21 }, (_, i) => { const q = -Math.PI / 4 + i / 20 * Math.PI; return [89 + 10.5 * Math.cos(q), 19 + 10.5 * Math.sin(q), z + h]; }), .8);
      for (const x of [14, 40, 66]) { p.tube([[x, 40, z], [x, 50, z + 26]], .7, { w: 1 }); p.tube([[x, 54, z], [x, 54, z + 12]], .8, { w: 1.1 }); }
      p.wallY(rr(6, z + 10, 74, z + 38, 1.4), 53, 56, { w: 1.6 }); p.on([6, 56, z + 38], X, NZ, (c) => c.roundRect(4, 5, 60, 10, 5), { fill: 0, w: 1.3 }); p.on([6, 56, z + 38], X, NZ, (c) => { c.arc(10, 9.6, 2, 0, 7); c.moveTo(11.5, 11.1); c.lineTo(13, 12.6); c.moveTo(16, 10); c.lineTo(48, 10); }, { w: 1.4 });
      p.on([6, 56, z + 38], X, NZ, (c) => { c.moveTo(6, 19.4); c.lineTo(46, 19.4); c.moveTo(6, 23); c.lineTo(36, 23); }, { w: 1.5 });
      p.box(82, 48, z, 98, 62, z + 9, 1, { w: 1.3 }); p.on([90, 62, z + 4.5], X, Z, (c) => { c.arc(0, 0, 3.2, 0, 7); c.moveTo(-3.2, 0); c.lineTo(3.2, 0); c.moveTo(0, -3.2); c.lineTo(0, 3.2); }, { w: .9 });
    });
    p.part(5, () => { // the advert on the pavement
      p.shadow([[14, 110, 0], [48, 110, 0], [54, 96, 0], [20, 90, 0]]);
      p.line([[18, 91, 0], [44, 91, 0], [44, 99, 30], [18, 99, 30]], 1.4, { close: true, fill: 2 }); p.line([[44, 91, 0], [44, 99, 30], [44, 107, 0]], 1.4, { close: true, fill: 3 }); p.loft([[17, 107, 0], [45, 107, 0], [45, 99, 31], [17, 99, 31]], [[17, 109, 0], [45, 109, 0], [45, 101, 31], [17, 101, 31]], { w: 1.6, capTone: 0 });
      const o = [17, 101, 31], v = [0, 8 / 31, -1]; p.on(o, X, v, (c) => c.rect(3, 3, 22, 22), { fill: 4, w: 1 }); p.on(o, X, v, (c) => { c.moveTo(10, 8); c.lineTo(10, 19); c.lineTo(13, 16.4); c.lineTo(15, 21); c.lineTo(17, 20.2); c.lineTo(15, 15.6); c.lineTo(18.6, 15.4); c.closePath(); }, { fill: 0, w: 0 });
      p.anchor(5, 45, 104, 14);
    });
  },
};
