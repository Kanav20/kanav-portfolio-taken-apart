import { rr, fillet, curve, inside, X, Z, NZ } from '../engine.js';
// Upright paddle, face towards +y. Outline in x,z, centred on x = 0, grip at the bottom.
const shape = (d = 0, end = 46) => { const a = 43 - d, k = 12.5 - d * .3 + (end - 46) * .9; return fillet([[-a, 150 - d], [-a, 77], [-k, end], [k, end], [a, 77], [a, 150 - d]], [25 - d, 27, .5, .5, 27, 25 - d], 9); };
const IN = shape(2.6), CORE = shape(.9);
const LET = { T: [[[0, 0], [10, 0], [10, 3], [6.6, 3], [6.6, 10], [3.4, 10], [3.4, 3], [0, 3]]], R: [[[0, 0], [8.6, 0], [10, 1.4], [10, 5.6], [8.7, 7], [10, 10], [6.5, 10], [5.4, 7.2], [3.2, 7.2], [3.2, 10], [0, 10]], [[3.2, 2.9], [3.2, 4.6], [6.8, 4.6], [6.8, 2.9]]], O: [[[1.4, 0], [8.6, 0], [10, 1.4], [10, 8.6], [8.6, 10], [1.4, 10], [0, 8.6], [0, 1.4]], [[3.2, 2.9], [3.2, 7.1], [6.8, 7.1], [6.8, 2.9]]], P: [[[0, 0], [8.6, 0], [10, 1.4], [10, 5.8], [8.6, 7.2], [3.2, 7.2], [3.2, 10], [0, 10]], [[3.2, 2.9], [3.2, 4.4], [6.8, 4.4], [6.8, 2.9]]] };
const letter = (l, i) => LET[l].map((poly) => poly.map(([x, y]) => [i * 9.9 + x * .9 + (10 - y) * .24, y * .88])), word = () => [...[...'TROOP'].flatMap(letter), [[50.6, 6.4], [53, 6.4], [53, 8.8], [50.6, 8.8]]];
const withHandle = (o, w = 9.4, z = 4) => { const i = o.findIndex(([x, q], k) => x > 0 && k > 0 && q < 47); return [...o.slice(0, i), [-w, 44], [-w, z], [w, z], [w, 44], ...o.slice(i)]; };
// The printed artwork, plotted from a photograph of the finished paddle.
const BLOB = curve([[-58, 104], [-41, 115], [-18, 131], [1.6, 139.5], [13.3, 136], [20.5, 124], [17.5, 109], [14, 98.5], [20, 91], [24.8, 83], [18.6, 74.6], [6, 73.5], [-7.6, 76.5], [-18, 71], [-27, 65], [-44, 66], [-60, 78]], 7), THROAT = curve([[-24, 50], [-17, 60.5], [-3.6, 67], [9, 66], [19, 60], [25, 50], [0, 40]], 7);
const HR = 3.05; // one comb cell, flat side up
const CELL = Array.from({ length: 6 }, (_, k) => { const a = k * Math.PI / 3; return [Math.cos(a) * HR * .84, Math.sin(a) * HR * .84]; });
const LIMIT = shape(2.4), CELLS = [];
for (let c = -10; c <= 10; c++) for (let r = 0; r < 24; r++) { const x = c * HR * 1.5, z = 48 + r * HR * 1.732 + (c & 1 ? HR * .866 : 0); if (CELL.every(([a, b]) => inside([x + a, z + b], LIMIT))) CELLS.push([x, z]); }
const clipHex = (poly, clipper) => { let out = poly; for (let i = 0; i < clipper.length; i++) { const a = clipper[i], b = clipper[(i + 1) % clipper.length], s = (p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]), src = out; out = []; for (let j = 0; j < src.length; j++) { const p = src[j], q = src[(j + 1) % src.length], sp = s(p), sq = s(q); if (sp >= 0) out.push(p); if ((sp >= 0) !== (sq >= 0)) { const t = sp / (sp - sq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } } if (!out.length) return out; } return out; };

export default {
  id: 'troop', az: 33, el: 19,
  // name, face, edge guard, honeycomb, back face, grip
  parts: [{ off: [0, 156, 0] }, { off: [0, 112, 0] }, { off: [0, 56, 0] }, { off: [0, 0, 0] }, { off: [0, -58, 0] }, { off: [0, 0, -46] }],
  lift: [[0, 14, 2], [0, 8, 4], [0, 8, 4], [0, 0, 7], [0, -8, 5], [0, 0, -7]],
  draw(p, f) {
    const pegs = [[-40, 120], [40, 120], [0, 150]], g = (y) => pegs.map(([x, z]) => [x, y, z]);
    p.shadow(rr(-30, -8, 34, 16, 6).map(([x, y]) => [x, y, -58]), undefined);
    p.part(4, () => { // back face, seen from the inside: the woven sheet
      p.wallY(CORE, -5.6, -4);
      p.on([0, -4, 0], X, Z, (c) => { IN.forEach(([x, z], i) => i ? c.lineTo(x, z) : c.moveTo(x, z)); c.closePath(); }, { w: .9, clip: () => {
        p.on([0, -4, 0], X, Z, (c) => c.rect(-60, 0, 120, 200), { fill: 1, w: 0 });
        p.on([0, -4, 0], X, Z, (c) => { for (let i = 0; i < 15; i++) c.rect(-50, 49 + i * 7, 100, 3.7); }, { fill: 3, w: .6 });
      } });
      p.anchor(4, 38, -4, 72);
    });
    p.part(3, () => { // honeycomb core, solid handle
      p.guides(4, g(-4));
      p.wallY(withHandle(CORE), -4, 4.6, { capTone: 1 });
      p.on([0, 4.6, 0], X, Z, (c) => { c.moveTo(-10, 46); c.lineTo(10, 46); c.moveTo(-3, 6); c.lineTo(-3, 42); c.moveTo(3, 6); c.lineTo(3, 42); }, { w: .8 });
      if (!p.dry) {
        const O = p.P(0, 4.6, 0), q = ([x, z]) => { const a = p.P(x, 4.6, z); return [a[0] - O[0], a[1] - O[1]]; }, B = p.P(0, -4, 0), d = [B[0] - O[0], B[1] - O[1]];
        let hx = CELL.map(q); if (hx.reduce((s, a, i) => { const b = hx[(i + 1) % 6]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) < 0) hx = hx.reverse();
        const C = CELLS.map(([x, z]) => p.P(x, 4.6, z)), c = p.ctx, all = (poly) => { c.beginPath(); for (const o of C) { poly.forEach((v, i) => i ? c.lineTo(o[0] + v[0], o[1] + v[1]) : c.moveTo(o[0] + v[0], o[1] + v[1])); c.closePath(); } };
        all(hx); c.fillStyle = p.tone(4); c.fill();
        for (let i = 0; i < 6; i++) { const a = hx[i], b = hx[(i + 1) % 6], wall = clipHex([b, a, [a[0] + d[0], a[1] + d[1]], [b[0] + d[0], b[1] + d[1]]].reverse(), hx), nx = (b[1] - a[1]), ny = -(b[0] - a[0]); if (nx * d[0] + ny * d[1] >= 0 || wall.length < 3) continue; all(wall); c.fillStyle = p.tone(Math.abs(nx) > Math.abs(ny) ? 3 : 2); c.fill(); p.stroke(.5); }
        all(hx); p.stroke(.95);
      }
      p.anchor(3, 42, 0, 88);
    });
    p.part(5, () => { // grip and butt cap
      p.guides(3, [[-9, 0, 40], [9, 0, 40]]);
      const g8 = (rx, ry, z) => rr(-rx, -ry, rx, ry, 5.4, 4).map(([x, y]) => [x, y, z]);
      p.loft(g8(12.6, 9.6, -3), g8(11.4, 8.6, 5), { capTone: 1 });
      p.loft(g8(10.6, 8, 5), g8(10.6, 8, 37), { tones: [1, 2, 3], capTone: 1 });
      const ring = rr(-10.6, -8, 10.6, 8, 5.4, 6), seen = ring.filter(([x, y], i) => { const [a, b] = ring[(i + 1) % ring.length], [c, d] = ring[(i + ring.length - 1) % ring.length]; return (b - d) * p.sa - (a - c) * p.ca > .02; }).sort((a, b) => (a[0] * p.ca - a[1] * p.sa) - (b[0] * p.ca - b[1] * p.sa));
      for (let i = 0; i < 4; i++) { const z = 6 + i * 8; p.line(seen.map(([x, y], k) => [x, y, z + k / seen.length * 5]).filter((q) => q[2] < 36.6), 1.3);
        p.on([0, 8, z + 4.6], X, Z, (c) => { for (let k = 0; k < 5; k++) for (let j = 0; j < 2; j++) { const x = -5.2 + k * 2.6 + j * .9, y = k * .55 + j * 2.1; if (z + 4.6 + y < 35.6) { c.moveTo(x + .62, y); c.arc(x, y, .62, 0, 7); } } }, { fill: 4, w: 0 }); }
      for (let i = 0; i < 4; i++) { const z = 37 + i * 1.95; p.loft(g8(11.5, 8.9, z), g8(11.5, 8.9, z + 1.7), { w: 1.3, n: .6 }); }
      p.anchor(5, 10.6, 0, 20);
    });
    { const top = 44.5 + p.off[5][2] - p.off[3][2]; if (top > 3) p.part(3, () => p.wallY(rr(-9.4, Math.min(45.9, top), 9.4, 46.2, 0), -4, 4.6, { capTone: 1, w: 0, n: .85, hits: false })); }
    p.part(2, () => { // edge guard
      p.guides(3, g(4.6));
      p.frame(shape(-1.4), shape(2.2, 49), ([x, z]) => [x, -5.4, z], ([x, z]) => [x, 6.4, z]);
      p.anchor(2, 44, 0, 100);
    });
    p.part(1, () => { // printed face
      p.guides(2, g(6.4));
      p.wallY(CORE, 5, 6.6);
      p.on([0, 6.6, 0], X, Z, (c) => { IN.forEach(([x, z], i) => i ? c.lineTo(x, z) : c.moveTo(x, z)); c.closePath(); }, { w: 1.1, clip: () => {
        const T = p.st === p.pal.held ? [4, 3, 2] : ['#3d1709', '#5b2b19', '#80452f'], o = [0, 6.6, 0], ink = (pts) => (c) => { pts.forEach(([x, z], i) => i ? c.lineTo(x, z) : c.moveTo(x, z)); c.closePath(); };
        p.on(o, X, Z, (c) => c.rect(-60, 0, 120, 200), { fill: T[0], w: 0 }); p.on(o, X, Z, ink(THROAT), { fill: T[1], w: .9 }); p.on(o, X, Z, ink(BLOB), { fill: T[2], w: 1 });
      } });
      p.on([-27, 6.6, 108], X, NZ, (c) => word().forEach((poly) => { poly.forEach(([a, b], k) => k ? c.lineTo(a, b) : c.moveTo(a, b)); c.closePath(); }), { fill: f.t(0) > .25 ? (p.st === p.pal.held ? 1 : '#a4634b') : 0, w: f.t(0) > .25 ? .6 : 1, rule: 'evenodd' });
      p.anchor(1, 42, 5, 118);
    });
    if (f.t(0) <= .25) p.part(1, () => p.on([-27, 6.6, 108], X, NZ, (c) => c.rect(50.6, 6.4, 2.4, 2.4), { fill: '#f4703a', w: .6 }));
    if (f.t(0) > .02) p.part(0, () => { // the name, lifted off the face
      const q = ([a, b]) => [a - 27, 108 - b], y0 = 6.8, y1 = 9.6; p.guides(1, [[-26, y0, 100], [27, y0, 100]]);
      [...'TROOP'].forEach((l, i) => { const [o, h] = letter(l, i); if (h) p.frame(o.map(q), h.map(q), ([x, z]) => [x, y0, z], ([x, z]) => [x, y1, z], { w: 1.5, n: .7 }); else p.wallY(o.map(q), y0, y1, { w: 1.5, n: .7 }); });
      p.wallY(rr(50.6, 6.4, 53, 8.8, .3).map(q), y0, y1, { w: 1.4, tones: ['#ff9a68', '#f4703a', '#c9501f'], capTone: '#f4703a' });
      p.anchor(0, 25.5, y1, 98);
    });
  },
};
