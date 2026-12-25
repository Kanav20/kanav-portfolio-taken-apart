import { rr, circ, X, Y, Z, NY, NZ } from '../engine.js';
const W = 88, D = 78, u = [0, -.8, .6], n = [0, .6, .8]; // the sloping key bank: up-slope and outward
const at = (x, s, h) => [x, 72 + u[1] * s + n[1] * h, 36 + u[2] * s + n[2] * h];
export default {
  id: 'hero', az: 45, el: 27,
  // display, keys, drawer, crank, case
  parts: [{ off: [0, 0, 40] }, { off: [0, 26, 34] }, { off: [0, 56, 0], m: 1.5 }, { off: [40, 0, 0] }, { off: [0, 0, 0] }],
  lift: [[0, 0, 8], [0, 5, 7], [0, 10, 0], [9, 0, 0], [0, 0, -3]],
  draw(p, f) {
    p.shadow([[-4, D + 8, 0], [W + 10, D + 8, 0], [W + 10, 6, 0], [W + 2, -4, 0], [-4, -4, 0]]);
    p.part(4, () => { // case
      p.box(-3, -3, 0, W + 3, D + 3, 4, 3); p.box(0, 0, 4, W, D, 26, 2.4);
      p.on([0, D, 4], X, Z, (c) => c.rect(5, 2, W - 10, 18), { fill: 4, w: 1 });
      p.on([W, D, 4], NY, Z, (c) => c.roundRect(5, 4, D - 10, 14, 2), { w: .8 });
      p.wallX([[4, 26], [74, 26], [74, 36], [42, 60], [4, 60]], 3, W - 3);
      p.on([W - 3, 74, 26], NY, Z, (c) => { c.moveTo(5, 4); c.lineTo(65, 4); c.lineTo(65, 30); c.lineTo(34, 30); c.lineTo(5, 9); c.closePath(); }, { w: .8 });
      p.on(at(10, 4, 0), X, u, (c) => c.roundRect(0, 0, W - 20, 32, 2), { fill: 2, w: 1 });
      p.on(at(0, 0, 0), X, u, (c) => { for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const x = 16 + i * 11.2, s = 8.4 + j * 7.8; c.moveTo(x + 1.7, s); c.arc(x, s, 1.7, 0, 7); } }, { fill: 4, w: 0 });
      p.on([W - 3, 28, 44], NY, Z, (c) => { c.arc(0, 0, 4.6, 0, 7); c.moveTo(2.2, 0); c.arc(0, 0, 2.2, 0, 7); }, { fill: 2, w: 1.1 });
      p.on([22, 6, 60], X, Y, (c) => c.rect(0, 0, W - 44, 14), { fill: 2, w: .9 });
      p.anchor(4, W + 3, 40, 10);
    });
    p.part(2, () => { // drawer
      const o = p.off[2][1], y0 = Math.max(D - o, 6), y1 = D + 2, a = 7, b = W - 7;
      if (o > 2) {
        p.box(a, y0, 6, b, y1, 8, .4, { hits: false }); 
        const wall = (x) => p.box(x, y0, 8, x + 1.6, y1, 20, .2, { w: 1.2, n: .6 });
        wall(a); const cols = [a + 25, a + 49];
        const stack = (x, w, y, l) => { if (y < y0 + 1) return; for (let i = 0; i < 4; i++) p.box(x, y, 8 + i * 1.7, x + w, y + l, 9.5 + i * 1.7, .4, { w: i === 3 ? 1.2 : .9, n: .5 }); p.on([x + w / 2, y + l / 2, 14.6], X, Y, (c) => { c.ellipse(0, 0, 3.4, 4.6, 0, 0, 7); }, { w: .9 }); };
        const coins = (x, y, k) => { if (y - 4 < y0 + 1) return; for (let i = 0; i < k; i++) p.cyl(x, y, 8 + i * 1.8, 9.6 + i * 1.8, 4, { w: 1.1, n: .6, sides: 24 }); };
        coins(a + 8, 32, 2); coins(a + 18, 34, 4); coins(a + 33, 32, 3); coins(a + 43, 35, 1); coins(a + 58, 32, 5); coins(a + 67, 35, 2);
        if (43 > y0) p.box(a, 42, 8, b, 43.2, 20, .1, { w: 1.1, n: .6 });
        stack(a + 5, 17, 48, 25); wall(cols[0]); stack(a + 29.5, 17, 48, 25); wall(cols[1]); stack(a + 53.5, 17, 48, 25); wall(b - 1.6);
      }
      p.box(5, D - .4, 5, W - 5, D + 3, 24.4, .8, { w: 1.6 });
      p.on([W / 2, D + 3, 14.7], X, Z, (c) => c.roundRect(-12, -3, 24, 6, 3), { fill: 3, w: 1.2 }); p.on([W / 2, D + 3, 14.7], X, Z, (c) => c.roundRect(-10, -1.4, 20, 2.8, 1.4), { fill: 4, w: 0 });
      p.on([5, D + 3, 5], X, Z, (c) => c.roundRect(2.4, 2.4, W - 14.8, 14.6, 1.4), { w: .8 });
      p.anchor(2, W - 5, D + 2, 12);
    });
    p.part(0, () => { // display: five little windows
      p.guides(4, [[22, 20, 62], [W - 22, 20, 62], [W - 22, 6, 62]], [[22, 20, 60], [W - 22, 20, 60], [W - 22, 6, 60]]);
      p.box(24, 8, 60, W - 24, 18, 68, 1); p.wallY(rr(8, 67, W - 8, 94, 5, 7), 4, 24);
      p.on([13, 24, 71], X, Z, (c) => { for (let i = 0; i < 5; i++) c.roundRect(i * 12.7, 0, 11.2, 18, 1.4); }, { fill: 4, w: 1 });
      [...'KANAV'].forEach((l, i) => p.text(l, [18.6 + i * 12.7, 24, 75.2], X, NZ, 13.2, { align: 'center', col: 0 }));
      p.anchor(0, W - 8, 14, 82);
    });
    p.part(1, () => { // keys
      p.guides(4, [at(16, 8.4, 0), at(72, 8.4, 0), at(72, 31.8, 0)]);
      for (let j = 3; j >= 0; j--) for (let i = 0; i < 6; i++) { const x = 16 + i * 11.2, s = 8.4 + j * 7.8, C = (r, h) => circ(0, 0, r, 22).map(([a, b]) => { const q = at(x + a, s + b, h); return q; }); p.loft(C(1.2, 0), C(1.2, 4), { w: 1, n: .4, hits: false }); p.loft(C(3.7, 4), C(3.3, 6.4), { w: 1.35, n: .7, tones: [0, 2, 2], capTone: i === 5 ? 3 : 0 }); }
      p.anchor(1, 76, at(0, 20, 5)[1], at(0, 20, 5)[2]);
    });
    p.part(3, () => { // crank
      p.guides(4, [[W - 1, 28, 44]], [[W - 3, 28, 44]]);
      const c = (r, y = 28, z = 44) => circ(y, z, r, 30); p.wallX(c(3), W - 2, W + 6, { w: 1.4 }); p.wallX(c(6), W + 5, W + 8.4, { w: 1.5 });
      const ang = -.55, l = 25, yy = 28 + Math.cos(ang) * l, zz = 44 + Math.sin(ang) * l, nx = Math.sin(ang), nz = Math.cos(ang);
      p.wallX([[28 - nx * 3, 44 + nz * 3], [28 + nx * 3, 44 - nz * 3], [yy + nx * 2.2, zz - nz * 2.2], [yy - nx * 2.2, zz + nz * 2.2]], W + 8.4, W + 11, { w: 1.4 });
      p.wallX(c(2), W + 11, W + 12.6, { w: 1.1 }); p.wallX(c(4, yy, zz), W + 10.6, W + 25, { w: 1.5 }); p.on([W + 25, yy, zz], NY, Z, (k) => k.arc(0, 0, 2, 0, 7), { w: .8 });
      p.anchor(3, W + 25, yy - 2, zz);
    });
  },
};
