import { rr, circ, X, Y, Z, NY, NZ } from '../engine.js';
const S = 48, G = 4;
const cx = (i) => G + (i % 4) * (S + G) + S / 2, cy = (i) => G + Math.floor(i / 4) * (S + G) + S / 2, W = 4 * (S + G) + G, D = 2 * (S + G) + G, H = 13;
export default {
  id: 'spares', az: 45, el: 36,
  // stage light, camera, old photograph, loupe, gauge, pen, hanger, books
  parts: Array.from({ length: 8 }, () => ({ off: [0, 0, 15] })), lift: Array.from({ length: 8 }, () => [0, 0, 17]),
  draw(p, f) {
    p.shadow([[-3, D + 7, 0], [W + 7, D + 7, 0], [W + 7, 5, 0], [W, -3, 0], [-3, -3, 0]]);
    p.box(0, 0, 0, W, D, H, 5);
    for (let i = 0; i < 8; i++) { const x = cx(i), y = cy(i), r = rr(x - S / 2, y - S / 2, x + S / 2, y + S / 2, 5, 5);
      // a well: floor, then the two far walls seen from inside
      p.line(r.map(([a, b]) => [a, b, H]), 1.1, { close: true, fill: 2 }); if (!p.dry) { const c = p.ctx; c.save(); c.beginPath(); p.path(r.map(([a, b]) => p.P(a, b, H))); c.clip(); p.line(r.map(([a, b]) => [a, b, H - 8]), .7, { close: true, fill: 3 }); c.restore(); p.line(r.map(([a, b]) => [a, b, H]), 1.2, { close: true }); } }
    const z = H - 7, it = [
      (x, y) => { // stage light on its yoke
        p.tube([[x - 14, y + 1, z + 20], [x - 14, y + 1, z + 1], [x + 14, y + 1, z + 1], [x + 14, y + 1, z + 20]], 1.1, { w: 1.2 });
        const R = (r, q) => circ(x, 0, r, 30).map(([a, b]) => [a, y + q * .8 - b * .45, z + 20 + b * .89 + q * -.4]); p.loft(R(6, -15), R(9.6, -8), { w: 1.4 }); p.loft(R(9.6, -8), R(11.4, 11), { w: 1.6 }); p.loft(R(12.6, 11), R(12.6, 13), { w: 1.4 }); p.line(R(10, 13), 1, { close: true, fill: 0 }); p.line(R(6.4, 13), .7, { close: true }); p.line(R(3, 13), .7, { close: true });
      },
      (x, y) => { // camera
        p.box(x - 17, y - 7, z, x + 17, y + 7, z + 20, 3); p.box(x - 7, y - 5.5, z + 20, x + 7, y + 6, z + 26, 1.6, { w: 1.4 }); p.cyl(x + 12, y, z + 20, z + 22.6, 3, { w: 1.2, sides: 24 }); p.cyl(x - 12, y, z + 20, z + 22, 3.6, { w: 1.2, sides: 24 });
        p.on([x - 17, y + 7, z], X, Z, (c) => { c.rect(1.5, 2, 6, 14); }, { fill: 3, w: .7 }); p.wallY(circ(x, z + 10, 9), y + 7, y + 13); p.wallY(circ(x, z + 10, 7.6), y + 13, y + 18, { w: 1.4 }); p.on([x, y + 18, z + 10], X, Z, (c) => c.arc(0, 0, 5.4, 0, 7), { fill: 4, w: 1 }); p.on([x, y + 18, z + 10], X, Z, (c) => c.arc(-1, 1, 3, 1.7, 3.2), { w: 0 });
      },
      (x, y) => { // an old photograph, mounted on card
        p.box(x - 19, y - 15, z, x + 19, y + 15, z + 1.4, .6); const t = [x - 19, y - 15, z + 1.4]; p.on(t, X, Y, (c) => c.rect(3.4, 3.4, 31.2, 19), { fill: 2, w: 1 });
        p.on(t, X, Y, (c) => { c.moveTo(3.4, 22.4); c.lineTo(3.4, 14); c.lineTo(9, 14); c.lineTo(9, 9.6); c.bezierCurveTo(9.4, 5.6, 14.6, 5.6, 15, 9.6); c.lineTo(15, 14); c.lineTo(21, 14); c.lineTo(21, 8); c.lineTo(23, 5.6); c.lineTo(25, 8); c.lineTo(25, 14); c.lineTo(34.6, 14); c.lineTo(34.6, 22.4); c.closePath(); }, { fill: 4, w: .9 }); p.text('?', [x + 13, y + 13, z + 1.4], X, Y, 7, {}); p.on(t, X, Y, (c) => { c.moveTo(4, 26); c.lineTo(22, 26); }, { w: 1 });
        for (const [a, b] of [[0, 0], [38, 0], [0, 30], [38, 30]]) p.on(t, X, Y, (c) => { const s = a ? -1 : 1, q = b ? -1 : 1; c.moveTo(a, b); c.lineTo(a + 5 * s, b); c.lineTo(a, b + 5 * q); c.closePath(); }, { fill: 3, w: .7 });
      },
      (x, y) => { // loupe
        p.tube([[x + 6, y + 6, z + 3], [x + 17, y + 17, z + 3]], 2.3, { tone: 3, w: 1.4 }); p.frame(circ(x - 3, y - 3, 13, 44), circ(x - 3, y - 3, 10.4, 44), ([a, b]) => [a, b, z], ([a, b]) => [a, b, z + 5]); p.on([x - 3, y - 3, z + 4], X, Y, (c) => c.arc(0, 0, 10.2, 0, 7), { fill: 0, w: .8 }); p.on([x - 3, y - 3, z + 4], X, Y, (c) => { c.arc(0, 0, 7.4, 3.3, 4.6); }, { w: 1.3 }); p.on([x - 3, y - 3, z + 4], X, Y, (c) => { for (const q of [-2, 1.4, 4.8]) { c.moveTo(-5, q); c.lineTo(5.6, q); } }, { w: 1.6 });
      },
      (x, y) => { // gauge
        p.cyl(x, y, z, z + 7, 17); p.cyl(x, y, z + 7, z + 9, 17.6); const t = [x, y, z + 9]; p.on(t, X, Y, (c) => c.arc(0, 0, 14.6, 0, 7), { w: 1 }); p.on(t, X, Y, (c) => { c.arc(0, 0, 12.4, -Math.PI * .25, Math.PI * .02); c.arc(0, 0, 8.6, Math.PI * .02, -Math.PI * .25, true); c.closePath(); }, { fill: 4, w: .7 });
        p.on(t, X, Y, (c) => { for (let i = 0; i <= 12; i++) { const a = Math.PI * (.75 + i / 12 * 1.5), r = i % 3 ? 11 : 9.4; c.moveTo(Math.cos(a) * r, Math.sin(a) * r); c.lineTo(Math.cos(a) * 12.8, Math.sin(a) * 12.8); } }, { w: 1 }); p.line([[x, y, z + 10], [x + 9.4, y - 6, z + 10]], 2.6); p.cyl(x, y, z + 9, z + 11, 2.2, { w: 1.1, sides: 20 });
      },
      (x, y) => { // fountain pen, cap off
        const R = (q, r) => circ(0, 0, r, 26).map(([a, b]) => [x + q, y - 5 + a, z + 5 + b]); p.loft(R(-20, 2.4), R(-17, 3.6), { w: 1.3 }); p.loft(R(-17, 3.6), R(6, 3.8), {}); p.loft(R(6, 3.2), R(12, 2.4), { w: 1.4, tones: [3, 3, 3] }); p.line([[x + 12, y - 7, z + 6], [x + 21, y - 5, z + 4.6], [x + 12, y - 3, z + 4.6]], 1.3, { close: true, fill: 0 }); p.line([[x + 14, y - 5, z + 5.4], [x + 21, y - 5, z + 4.6]], .8); p.line([[x + 2, y - 2.8, z + 8], [x + 2, y - 1.2, z + 5]], 1);
        const C = (q, r) => circ(0, 0, r, 26).map(([a, b]) => [x + q, y + 10 + a, z + 5 + b]); p.loft(C(-14, 4.2), C(10, 4.6), {}); p.loft(C(10, 4.6), C(12.5, 3), { w: 1.3 }); p.tube([[x + 9, y + 11.6, z + 10], [x - 6, y + 11.6, z + 10]], .7, { w: 1.1 });
      },
      (x, y) => { // hanger
        const t = [x, y, z + 2]; p.tube([[x - 20, y + 9, z + 2], [x, y - 6, z + 2], [x + 20, y + 9, z + 2]], 1.9, { w: 1.4 }); p.tube([[x - 18, y + 9.4, z + 2], [x + 18, y + 9.4, z + 2]], 1.3, { w: 1.3 }); p.tube([[x, y - 6, z + 2], [x, y - 11, z + 2], ...Array.from({ length: 12 }, (_, i) => { const a = 1.6 - i / 11 * 4.4; return [x + 4 * Math.cos(a) - .2, y - 15 + 4 * Math.sin(a), z + 2]; })], .7, { w: 1.1 });
      },
      (x, y) => { // three books
        const b = (a, c, w, d, q, h, k) => { p.box(x + a, y + c, q, x + a + w, y + c + d, q + 1, .5, { w: 1.2, tones: [k, k, k] }); p.box(x + a + 1, y + c, q + 1, x + a + w - 1, y + c + d - 1, q + h - 1, .3, { w: 1, n: .5 }); for (let i = 1; i < 3; i++) p.line([[x + a + 1, y + c + d - 1, q + 1 + i * (h - 2) / 3], [x + a + w - 1, y + c + d - 1, q + 1 + i * (h - 2) / 3], [x + a + w - 1, y + c, q + 1 + i * (h - 2) / 3]], .5); p.box(x + a, y + c, q + h - 1, x + a + w, y + c + d, q + h, .5, { w: 1.4, tones: [k, 3, 3] }); };
        b(-17, -13, 34, 27, z, 7, 3); b(-15, -12, 30, 24, z + 7, 5.6, 0); b(-11, -11, 25, 21, z + 12.6, 6, 2); p.on([x - 11, y - 11, z + 18.6], X, Y, (c) => { c.rect(4, 4, 17, 6); c.moveTo(7, 7); c.lineTo(18, 7); }, { fill: 0, w: .9 });
      }];
    it.forEach((fn, i) => { const sx = cx(i), sy = cy(i); p.part(i, () => { fn(sx, sy); if (p.dry) p.hit([[sx - 22, sy - 22, z], [sx + 22, sy - 22, z], [sx + 22, sy + 22, z], [sx - 22, sy + 22, z]].map((q) => p.P(...q))); p.anchor(i, sx, sy, z); }); });
  },
};
