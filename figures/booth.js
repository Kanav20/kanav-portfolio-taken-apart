import { rr, X, Y, Z, NY, NZ, clamp, smooth, lerp } from '../engine.js';
const W = 136, D = 98, H = 76;
export default {
  id: 'bharat', az: 45, el: 31,
  // sign, walls, brochure, counter, table, cards
  parts: [{ off: [0, 0, 46] }, { off: [0, 0, 0] }, { off: [-46, 34, 70] }, { off: [-14, 40, 0] }, { off: [0, 0, 30] }, { off: [0, 0, 0] }],
  lift: [[0, 0, 8], [-4, -4, 3], [0, 0, 8], [-2, 7, 3], [0, 0, 6], [0, 4, 4]],
  draw(p, f) {
    const o = clamp(f.t(1)) * 26;
    p.shadow([[-8, D + 8, -4], [W + 6, D + 8, -4], [W + 6, 6, -4], [W - 6, -6, -4], [-8, -6, -4]]);
    p.part(1, () => { // platform and two walls, which stand back when opened
      p.box(-2, -2, -4, W, D, 0, 1.4);
      p.on([0, 0, 0], X, Y, (c) => { for (let i = 1; i < 5; i++) { c.moveTo(i * 27, 2); c.lineTo(i * 27, D); } for (let i = 1; i < 4; i++) { c.moveTo(2, i * 25); c.lineTo(W, i * 25); } }, { w: .5 });
      if (o > 1) p.guides(-1, [[W, -o, 0], [-o, D, 0]], [[W, 0, 0], [0, D, 0]]);
      p.wallY([[-2, 0], [W, 0], [W, H], [-2, H]], -4 - o, 0 - o); p.wallX([[0, 0], [D, 0], [D, H], [0, H]], -4 - o, 0 - o);
      const back = [W, -o, 0], L = [-1, 0, 0];
      p.on(back, L, Z, (c) => { for (let i = 0; i < 6; i++) c.rect(6 + i * 14, 16, 11, 40); }, { fill: 2, w: .9 }); p.on(back, L, Z, (c) => { for (let i = 0; i < 6; i++) { c.moveTo(6 + i * 14, 52); c.lineTo(17 + i * 14, 52); for (const k of [3, 5.6, 8.2]) { c.moveTo(6 + i * 14 + k, 16); c.lineTo(6 + i * 14 + k, 52); } } }, { w: .6 });
      p.on(back, L, Z, (c) => { c.moveTo(3, 59); c.lineTo(93, 59); }, { w: 2.2 });
      p.on([-o, D, 0], NY, Z, (c) => c.rect(0, 0, 66, H), { fill: 4, w: 1 });
      ['Fabrics.', 'Refined.', 'Perfected.'].forEach((t, i) => p.text(t, [-o, D - 6, 56 - i * 11.5], NY, NZ, 10.6, { font: '600', col: 0 }));
      p.anchor(1, W, -o - 2, 58);
    });
    p.part(0, () => { // illuminated sign
      p.guides(1, [[W - 2, 0, H], [0, D - 2, H], [0, 0, H]], [[W - 2, -o, H], [-o, D - 2, H], [-o, -o, H]]);
      p.wallX([[-6, H], [D, H], [D, H + 20], [-6, H + 20]], -6, 0); p.wallY([[-6, H], [W + 1, H], [W + 1, H + 20], [-6, H + 20]], -6, 0);
      p.on([0, D, H], NY, Z, (c) => c.rect(2.5, 2.5, D - 5, 15), { fill: 4, w: .8 }); p.on([0, 0, H], X, Z, (c) => c.rect(2.5, 2.5, W - 4, 15), { fill: 4, w: .8 });
      p.text('Parveen & Co.', [0, D - 8, H + 6.4], NY, NZ, 11.2, { col: 0 }); p.text('Parveen And Company', [8, 0, H + 6.4], X, NZ, 10.3, { col: 0 });
      p.anchor(0, W + 1, -2, H + 10);
    });
    p.part(4, () => { // table and three chairs
      const chair = (x, y, a) => { for (const [i, j] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) p.tube([[x + i, y + j, 0], [x + i, y + j, 13]], .6, { w: 1 }); if (a === 0) p.wallY(rr(x - 6, 14, x + 6, 28, 2), y - 6.4, y - 5, { w: 1.3 }); if (a === 1) p.wallX(rr(y - 6, 14, y + 6, 28, 2), x - 6.4, x - 5, { w: 1.3 }); p.box(x - 6, y - 6, 13, x + 6, y + 6, 15.4, 2, { w: 1.3 }); if (a === 2) p.wallX(rr(y - 6, 14, y + 6, 28, 2), x + 5, x + 6.4, { w: 1.3 }); };
      p.guides(1, [[84, 41, 0]]);
      chair(84, 17, 0); chair(58, 41, 1); p.cyl(84, 41, 0, 1.6, 7, { w: 1.2 }); p.tube([[84, 41, 1.6], [84, 41, 20]], 1.2, { w: 1.2 }); p.cyl(84, 41, 20, 22, 16.5); chair(112, 41, 2);
      p.box(77, 36, 22, 85, 47, 22.8, .3, { w: 1 }); p.cyl(91, 36, 22, 25.6, 1.9, { w: 1, sides: 18 });
      p.anchor(4, 118, 41, 24);
    });
    p.part(3, () => { // counter
      p.guides(1, [[42, 74, 0], [6, 74, 0]]);
      p.box(6, 74, 0, 46, 92, 34, 1); p.box(4, 72, 34, 48, 94, 37, 1.4);
      p.on([26, 92, 6], X, Z, (c) => { c.moveTo(-7.5, 5); c.lineTo(-7.5, 14.6); c.arc(0, 14.6, 7.5, Math.PI, 0, true); c.lineTo(7.5, 5); c.lineTo(4, 5); c.lineTo(4, 14.6); c.arc(0, 14.6, 4, 0, Math.PI, false); c.lineTo(-4, 5); c.closePath(); }, { fill: 4, w: 1 }); p.on([26, 92, 6], X, Z, (c) => { c.moveTo(0, 5); c.lineTo(0, 15); }, { w: 1.6 });
      p.on([46, 92, 0], NY, Z, (c) => c.rect(2.5, 3, 13, 28), { w: .8 });
      p.anchor(3, 48, 80, 20);
    });
    p.part(2, () => { // brochure, folded in three
      const z = 37, h = 25, pn = [[8, 82], [20, 88], [32, 82], [44, 88]]; p.guides(3, [[8, 82, z], [44, 88, z]]);
      for (let i = 0; i < 3; i++) { const [a, b] = [pn[i], pn[i + 1]], u = [(b[0] - a[0]) / 12, (b[1] - a[1]) / 12, 0], q = [a[0], a[1], z]; if (p.dry) p.hit([[...a, z], [...b, z], [...b, z + h], [...a, z + h]].map((r) => p.P(...r)));
        p.line([[...a, z], [...b, z], [...b, z + h], [...a, z + h]], 1.5, { close: true, fill: i === 1 ? 0 : 1 });
        if (i === 0) { p.on(q, u, Z, (c) => c.rect(1.4, 10, 9.2, 13), { fill: 4, w: .8 }); p.on(q, u, Z, (c) => { c.moveTo(1.6, 7); c.lineTo(10, 7); c.moveTo(1.6, 4); c.lineTo(7, 4); }, { w: 1.2 }); }
        if (i === 1) p.on(q, u, Z, (c) => { for (let k = 0; k < 7; k++) { c.moveTo(1.6, 21.6 - k * 2.8); c.lineTo(10.4 - (k * 3) % 4, 21.6 - k * 2.8); } }, { w: 1 });
        if (i === 2) p.on(q, u, Z, (c) => { c.rect(1.4, 13, 4.2, 10); c.rect(6.4, 13, 4.2, 10); c.rect(1.4, 2, 9.2, 9); }, { fill: 3, w: .8 }); }
      p.anchor(2, 44, 88, z + 14);
    });
    p.part(5, () => { // forty visiting cards: a stack at rest, a sheet of eight by five when opened
      const t = clamp(f.t(5));
      for (let k = 0; k < 40; k++) { const c = k % 8, r = Math.floor(k / 8), u = smooth(clamp(t * 1.5 - (39 - k) * .0125)), x = lerp(35, 52 + c * 14, u), y = lerp(73, 122 + r * 10.4, u), z = lerp(37 + k * .16, -3.6, u) + Math.sin(u * Math.PI) * 26;
        if (u < .02 && k < 39 && k % 6) continue; p.box(x, y, z, x + 11, y + 7.2, z + .5, .7, { w: 1.1, n: .5 }); p.on([x, y, z + .5], X, Y, (g) => { g.moveTo(1.6, 2.2); g.lineTo(6, 2.2); g.moveTo(1.6, 4); g.lineTo(8 - (k * 3) % 4, 4); g.moveTo(1.6, 5.4); g.lineTo(5, 5.4); }, { w: .7 }); }
      p.anchor(5, 161, 140, -3);
    });
  },
};
