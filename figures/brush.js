import { rr, circ, X, Y, Z, NZ, clamp } from '../engine.js';
const A = 19, B = 19, bell = (i) => 4 + 24 * Math.exp(-(((i - 4) / 1.9) ** 2));
export default {
  id: 'perfora', az: 45, el: 20,
  // cap, bristles, handle, battery, plinth
  parts: [{ off: [0, 0, 112] }, { off: [0, 40, 62] }, { off: [0, 0, 44] }, { off: [0, 74, -21] }, { off: [0, 0, 0] }],
  lift: [[0, 0, 8], [0, 7, 0], [4, -4, 3], [0, 6, 2], [0, 0, -4]],
  draw(p, f) {
    p.shadow([[-4, 44, 0], [118, 44, 0], [118, 4, 0], [108, -4, 0], [-4, -4, 0]]);
    const block = (x, h, n) => { p.box(x, 0, 0, x + 38, 40, h, 1.4); p.on([x, 40, h], X, NZ, (c) => c.rect(2.5, 2.5, 33, h - 5), { w: .8 }); p.text(n, [x + 19, 40, h / 2 - h * .2], X, NZ, h * .56 + 1, { align: 'center', col: 4 }); };
    p.part(4, () => { block(0, 27, '2'); p.on([A, B, 27], X, Y, (c) => c.arc(0, 0, 11.4, 0, 7), { fill: 2, w: 1 }); });
    const z = 27;
    p.part(2, () => { // body
      p.guides(4, [[A - 9, B, z + 4], [A + 9, B, z + 4]], [[A - 9, B, z], [A + 9, B, z]]);
      p.cyl(A, B, z, z + 60, 10, { r1: 9.4 }); p.cyl(A, B, z + 60, z + 72, 9.4, { r1: 4 }); p.cyl(A, B, z + 72, z + 74, 4.4, { w: 1.3 }); p.cyl(A, B, z + 74, z + 92, 3, { r1: 2.6, w: 1.5 });
      const q = [A + 7.1, B + 7.1, z]; // the front of the barrel: switch, light, two rings
      for (const h of [6, 9]) p.line(Array.from({ length: 21 }, (_, i) => { const a = -Math.PI / 4 + i / 20 * Math.PI; return [A + 10 * Math.cos(a), B + 10 * Math.sin(a), z + h]; }), .8);
      p.on([q[0], q[1], z + 42], [.707, -.707, 0], Z, (c) => c.roundRect(-4, -8, 8, 16, 4), { fill: 0, w: 1.2 }); p.on([q[0], q[1], z + 45], [.707, -.707, 0], Z, (c) => { c.arc(0, 0, 1.8, -1, 4.14); c.moveTo(0, 1); c.lineTo(0, 3); }, { w: 1 });
      p.on([q[0], q[1], z + 28], [.707, -.707, 0], Z, (c) => { for (const y of [0, -3, -6]) { c.moveTo(.8, y); c.arc(0, y, .8, 0, 7); } }, { fill: 4, w: 0 });
      p.wallY(rr(A - 6, z + 90, A + 6, z + 124, 6, 8), B - 3, B + 2); // head plate
      for (let i = 0; i < 12; i++) for (const k of [-3.4, 0, 3.4]) p.on([A + k, B + 2, z + 94 + i * 2.4], X, Z, (c) => c.arc(0, 0, .75, 0, 7), { fill: 3, w: 0 });
      p.anchor(2, A + 9.8, B, z + 24);
    });
    p.part(1, () => { // bristles: the lengths draw a normal curve
      p.guides(2, [[A - 5, B + 2, z + 93], [A + 5, B + 2, z + 121]]); const o = .34 + .66 * clamp(f.t(1));
      for (let i = 0; i < 9; i++) { const l = bell(i) * o + 2; p.box(A - 4.8, B + 2, z + 93 + i * 3.2, A + 4.8, B + 2 + l, z + 95.4 + i * 3.2, .8, { w: 1.3, n: .7, tones: [0, 1, 3] }); }
      p.anchor(1, A + 4.6, B + 12, z + 110);
    });
    p.part(0, () => { // travel cap
      p.guides(2, [[A - 7, B, z + 90], [A + 7, B, z + 90]]);
      if (f.t(0) > .12) { p.slab(rr(A - 8, B - 5, A + 8, B + 13, 5, 6), z + 90, z + 122, { tones: [1, 1, 2] }); p.loft(rr(A - 8, B - 5, A + 8, B + 13, 5, 6).map((q) => [...q, z + 122]), rr(A - 5, B - 2, A + 5, B + 10, 4, 6).map((q) => [...q, z + 128]), {}); p.on([A - 8, B + 13, z + 116], X, NZ, (c) => { for (const x of [6, 8, 10]) { c.moveTo(x, 0); c.lineTo(x, 16); } }, { w: 1 }); }
      p.anchor(0, A + 8, B + 2, z + 108);
    });
    p.part(4, () => { block(38, 38, '1'); block(76, 17, '3'); p.anchor(4, 114, 20, 9); });
    p.part(3, () => { // battery
      const o = clamp(f.t(3)); if (o < .1) return; 
      p.shadow(circ(A + 1, B + 1, 11, 30).map((q) => [...q, z - 6]));
      p.cyl(A, B, z, z + 38, 6.6); p.cyl(A, B, z + 38, z + 40, 2.6, { w: 1.2 });
      const arc = (h) => Array.from({ length: 21 }, (_, i) => { const a = -Math.PI / 4 + i / 20 * Math.PI; return [A + 6.6 * Math.cos(a), B + 6.6 * Math.sin(a), z + h]; }); p.line([...arc(26), ...arc(34).reverse()], .8, { close: true, fill: 3 });
      p.on([A + 4.7, B + 4.7, z + 15], [.707, -.707, 0], Z, (c) => { c.moveTo(1.4, 6); c.lineTo(-2.2, -.6); c.lineTo(.4, -.6); c.lineTo(-1.4, -6); c.lineTo(2.4, 1.2); c.lineTo(-.2, 1.2); c.closePath(); }, { fill: 4, w: .8 });
      p.anchor(3, A + 6.6, B, z + 20);
    });
  },
};
