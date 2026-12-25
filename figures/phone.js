import { rr, circ, clamp, smooth, lerp, X, Y } from '../engine.js';
const W = 78, L = 156, R = 12;
// Pins for the places in a trip. The ones lying down are places that have closed.
const DOWN = new Set([4, 11, 17, 22, 30, 37, 43, 51]);
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const PINS = Array.from({ length: 54 }, (_, i) => { const c = i % 6, r = Math.floor(i / 6); return { x: 9.5 + c * 11.8 + (rnd() - .5) * 5, y: 12 + r * 16.4 + (rnd() - .5) * 7, up: !DOWN.has(i), a: rnd() * 6.28 }; }).sort((a, b) => a.x + a.y - b.x - b.y);
const body = rr(0, 0, W, L, R, 7), inn = rr(3, 3, W - 3, L - 3, R - 3, 7);

export default {
  id: 'trippin', az: 45, el: 31,
  // glass, reel, words, matching, map, case
  parts: [{ off: [0, 0, 204] }, { off: [0, 0, 163] }, { off: [0, 0, 122] }, { off: [0, 0, 81] }, { off: [0, 0, 34] }, { off: [0, 0, 0] }],
  lift: [[0, 0, 9], [0, 0, 7], [0, 0, 7], [0, 0, 6], [0, 0, 5], [0, 0, -5]],
  draw(p, f) {
    const corners = [[W - 3.5, 3.5], [3.5, L - 3.5]];
    p.shadow(rr(-4, 5, W + 1, L + 8, R).map(([x, y]) => [x, y, -7]));
    p.part(5, () => { // case, with the works inside
      p.frame(body, inn, ([x, y]) => [x, y, 0], ([x, y]) => [x, y, 14]);
      p.slab(inn, 0, 2, { w: .8, hits: false });
      p.box(9, 74, 2, W - 9, 140, 6, 5); // battery
      p.on([0, 0, 6], X, Y, (c) => { c.moveTo(16, 84); c.lineTo(W - 16, 84); c.moveTo(16, 90); c.lineTo(W - 26, 90); });
      p.on([W / 2, 116, 6], X, Y, (c) => { for (const r of [15, 12.6, 10.2, 7.8]) { c.moveTo(r, 0); c.arc(0, 0, r, 0, 7); } });
      p.box(9, 9, 2, 38, 64, 4, 3); // board
      for (const [x0, y0, x1, y1, h] of [[13, 13, 30, 30, 7], [13, 35, 22, 42, 6], [26, 35, 34, 47, 5.4], [13, 47, 22, 58, 5.4]]) p.box(x0, y0, 4, x1, y1, h, 1.2, { w: 1.2 });
      p.on([0, 0, 4], X, Y, (c) => { for (let i = 0; i < 6; i++) { c.moveTo(31, 14 + i * 3); c.lineTo(36, 14 + i * 3); } });
      for (const y of [17, 31]) p.cyl(W - 17, y, 2, 6, 6.2, { w: 1.3 }), p.on([W - 17, y, 6], X, Y, (c) => { c.arc(0, 0, 4, 0, 7); c.moveTo(2, 0); c.arc(0, 0, 2, 0, 7); });
      p.box(44, 42, 2, W - 9, 64, 5, 2);
      p.on([44, 42, 5], X, Y, (c) => { for (let i = 0; i < 5; i++) { c.moveTo(4, 4 + i * 3.5); c.lineTo(21, 4 + i * 3.5); } });
      p.near(body, inn, 0, 14);
      p.anchor(5, W, 20, 7);
    });
    p.part(4, () => { // map
      p.guides(5, corners.map(([x, y]) => [x, y, 14]));
      const z = 5, t = 7, g = smooth(clamp((f.t(4) - .35) / .6));
      p.slab(rr(3.4, 3.4, W - 3.4, L - 3.4, R - 3, 7), z, t);
      p.on([0, 0, t], X, Y, (c) => { c.roundRect(5.4, 5.4, W - 10.8, L - 10.8, R - 5); }, { w: 0, clip: () => {
        p.on([0, 0, t], X, Y, (c) => { c.moveTo(-5, 96); c.bezierCurveTo(24, 84, 26, 112, 48, 104); c.bezierCurveTo(64, 98, 62, 84, 90, 86); c.lineTo(90, 100); c.bezierCurveTo(70, 98, 70, 114, 50, 119); c.bezierCurveTo(28, 124, 22, 100, -5, 112); c.closePath(); }, { fill: 2 });
        p.on([0, 0, t], X, Y, (c) => { for (const [a, b, d, e] of [[20, 0, 24, 90], [52, 0, 48, 98], [0, 26, 90, 34], [0, 60, 90, 52], [20, 112, 16, 160], [54, 118, 60, 160], [0, 136, 90, 130]]) { c.moveTo(a, b); c.lineTo(d, e); } }, { w: 2.6 });
        p.on([0, 0, t], X, Y, (c) => { for (const [a, b, d, e] of [[36, 30, 34, 56], [66, 0, 64, 88], [0, 78, 48, 74], [36, 120, 38, 160], [0, 44, 24, 45], [48, 14, 90, 16], [66, 116, 72, 160]]) { c.moveTo(a, b); c.lineTo(d, e); } }, { w: .7 });
      } });
      for (const q of PINS) {
        if (!q.up || g < .02) { // lying down
          const dx = Math.cos(q.a) * 8, dy = Math.sin(q.a) * 8, k = q.up ? .8 : 1;
          if (q.up) continue;
          p.line([[q.x, q.y, t], [q.x + dx, q.y + dy, t + 1]], 1.2); const [cx, cy] = p.P(q.x + dx, q.y + dy, t + 2);
          if (!p.dry) { const c = p.ctx, r = 2.7 * p.S * k; c.beginPath(); c.ellipse(cx, cy, r, r * .72, 0, 0, 7); c.fillStyle = p.tone(2); c.fill(); p.stroke(1.2); }
        } else {
          const h = 14.5 * g, a = p.P(q.x, q.y, t), b = p.P(q.x, q.y, t + h), r = 3.5 * p.S * (.4 + .6 * g);
          if (p.dry) { p.see([[b[0], b[1] - r]]); continue; }
          const c = p.ctx, d = Math.max(r * 1.02, a[1] - b[1]), th = Math.asin(clamp(r / d));
          p.on([q.x, q.y, t], X, Y, (k) => k.arc(1.4, 1.4, 1.7, 0, 7), { fill: 3, w: 0 });
          c.beginPath(); c.moveTo(...a); c.arc(b[0], b[1], r, Math.PI - th, th + Math.PI * 2, false); c.closePath(); c.fillStyle = p.tone(0); c.fill(); p.stroke(1.25);
          c.beginPath(); c.arc(b[0], b[1], r * .44, 0, 7); c.fillStyle = p.st.ink; c.fill();
        }
      }
      p.anchor(4, W - 3.4, 30, 6);
    });
    p.part(3, () => { // matching plate: one socket for each place, 46 filled
      p.guides(4, corners.map(([x, y]) => [x, y, 7]));
      p.slab(rr(3.4, 3.4, W - 3.4, L - 3.4, R - 3, 7), 7.4, 9);
      const t = 9;
      p.on([0, 0, t], X, Y, (c) => { for (let i = 1; i < 6; i++) { c.moveTo(3.6 + i * 11.8, 9); c.lineTo(3.6 + i * 11.8, L - 9); } for (let i = 1; i < 9; i++) { c.moveTo(8, 3.8 + i * 16.4); c.lineTo(W - 8, 3.8 + i * 16.4); } }, { w: .55 });
      p.on([0, 0, t], X, Y, (c) => { for (const q of PINS) if (q.up) { c.moveTo(q.x + 3, q.y); c.arc(q.x, q.y, 3, 0, 7); } }, { fill: 3, w: 1.1 });
      p.on([0, 0, t], X, Y, (c) => { for (const q of PINS) if (!q.up) { c.moveTo(q.x + 3, q.y); c.arc(q.x, q.y, 3, 0, 7); } }, { fill: 0, w: 1.1 });
      p.on([0, 0, t], X, Y, (c) => { for (const q of PINS) if (!q.up) { c.moveTo(q.x - 1.5, q.y - 1.5); c.lineTo(q.x + 1.5, q.y + 1.5); c.moveTo(q.x + 1.5, q.y - 1.5); c.lineTo(q.x - 1.5, q.y + 1.5); } }, { w: 1 });
      p.anchor(3, W - 3.4, 34, 8);
    });
    p.part(2, () => { // three ways in: voiceover, on-screen text, caption
      p.guides(3, corners.map(([x, y]) => [x, y, 9]));
      const s = (y0, y1, fn) => { p.slab(rr(3.4, y0, W - 3.4, y1, 7, 6), 9.4, 11.4); fn(11.4); };
      s(3.4, 52, (t) => { p.on([0, 0, t], X, Y, (c) => { c.arc(14, 28, 5.5, 0, 7); c.moveTo(12.4, 25); c.lineTo(12.4, 31); c.lineTo(17, 28); c.closePath(); }, { w: 1.1 }); p.on([0, 0, t], X, Y, (c) => { for (let i = 0; i < 17; i++) { const h = 2 + Math.abs(Math.sin(i * 1.9) * 11 + Math.sin(i * .7) * 5); c.moveTo(24 + i * 2.75, 28 - h); c.lineTo(24 + i * 2.75, 28 + h); } }, { w: 1.9 }); });
      s(55, 99, (t) => { p.on([0, 0, t], X, Y, (c) => c.roundRect(12, 64, W - 24, 15, 2.5), { fill: 3, w: 1 }); p.on([0, 0, t], X, Y, (c) => { c.moveTo(17, 71.5); c.lineTo(W - 24, 71.5); }, { w: 3 }); p.on([0, 0, t], X, Y, (c) => c.roundRect(12, 83, 32, 9, 2), { fill: 3, w: 1 }); });
      s(102, L - 3.4, (t) => p.on([0, 0, t], X, Y, (c) => { c.arc(14.5, 113, 4.4, 0, 7); for (const [y, e] of [[111, 46], [115, 34], [124, 66], [130, 62], [136, 66], [142, 30]]) { c.moveTo(y < 118 ? 23 : 10, y); c.lineTo(e, y); } }, { w: 1.2 }));
      p.anchor(2, W - 3.4, 34, 10);
    });
    p.part(1, () => { // the reel
      p.guides(2, corners.map(([x, y]) => [x, y, 11]));
      p.slab(rr(3.4, 3.4, W - 3.4, L - 3.4, R - 3, 7), 12, 13.6); const t = 13.6;
      p.on([0, 0, t], X, Y, (c) => c.roundRect(7, 7, W - 14, L - 14, 6), { w: 1.1, clip: () => {
        p.on([0, 0, t], X, Y, (c) => c.rect(0, 0, W, 112), { fill: 1, w: 0 });
        p.on([0, 0, t], X, Y, (c) => c.arc(53, 36, 10, 0, 7), { fill: 0, w: 1.1 });
        p.on([0, 0, t], X, Y, (c) => { c.moveTo(0, 92); c.lineTo(20, 60); c.lineTo(32, 76); c.lineTo(46, 54); c.lineTo(80, 96); c.lineTo(80, 120); c.lineTo(0, 120); c.closePath(); }, { fill: 2, w: 1.1 });
        p.on([0, 0, t], X, Y, (c) => { c.moveTo(20, 60); c.lineTo(17, 74); c.lineTo(23, 80); c.lineTo(19, 92); c.moveTo(46, 54); c.lineTo(44, 68); c.lineTo(51, 78); c.lineTo(48, 90); }, { w: .8 });
        p.on([0, 0, t], X, Y, (c) => { c.moveTo(0, 100); c.bezierCurveTo(24, 92, 44, 108, 80, 96); c.lineTo(80, 160); c.lineTo(0, 160); c.closePath(); }, { fill: 3, w: 1.1 });
        p.on([0, 0, t], X, Y, (c) => { c.moveTo(30, 160); c.bezierCurveTo(48, 138, 18, 122, 36, 99.5); c.moveTo(46, 160); c.bezierCurveTo(60, 138, 26, 122, 39, 100); }, { w: 1 });
      } });
      p.on([33, 74, t], X, Y, (c) => c.arc(0, 0, 13, 0, 7), { fill: 0, w: 1.4 });
      p.on([33, 74, t], X, Y, (c) => { c.moveTo(-4, -6.5); c.lineTo(7, 0); c.lineTo(-4, 6.5); c.closePath(); }, { fill: 4, w: 1 });
      p.on([0, 0, t], X, Y, (c) => { for (const y of [104, 115, 126]) { c.moveTo(66, y); c.arc(62.5, y, 3.5, 0, 7); } }, { fill: 0, w: 1.1 });
      p.on([0, 0, t], X, Y, (c) => { c.moveTo(12, 141); c.lineTo(66, 141); }, { w: 1 });
      p.on([0, 0, t], X, Y, (c) => { c.moveTo(12, 141); c.lineTo(34, 141); }, { w: 3.2 });
      p.anchor(1, W - 3.4, 34, 13);
    });
    if (f.t(4) * 34 < 12) p.part(5, () => p.near(body, inn, 0, 14));
    p.part(0, () => { // glass, with the share sheet open
      p.guides(1, corners.map(([x, y]) => [x, y, 14]));
      p.slab(body, 14, 16.4); const t = 16.4;
      p.on([0, 0, t], X, Y, (c) => c.roundRect(3, 3, W - 6, L - 6, R - 3), { w: .8 });
      p.on([0, 0, t], X, Y, (c) => c.roundRect(W / 2 - 10, 7, 20, 5, 2.5), { fill: 4, w: 0 });
      p.on([0, 0, t], X, Y, (c) => { c.moveTo(12, 58); c.lineTo(46, 24); c.moveTo(12, 68); c.lineTo(56, 24); }, { w: .8 });
      p.on([0, 0, t], X, Y, (c) => { c.roundRect(3, 84, W - 6, L - 87, [7, 7, R - 3, R - 3]); }, { fill: 1, w: 1.1 });
      p.on([0, 0, t], X, Y, (c) => { c.moveTo(W / 2 - 7, 89); c.lineTo(W / 2 + 7, 89); }, { w: 1.8 });
      p.on([0, 0, t], X, Y, (c) => { for (const x of [15, 31, 47, 63]) { c.moveTo(x + 5.6, 102); c.arc(x, 102, 5.6, 0, 7); } }, { fill: 0, w: 1.1 });
      p.on([0, 0, t], X, Y, (c) => c.arc(15, 102, 5.6, 0, 7), { fill: 4, w: 1.1 });
      p.on([0, 0, t], X, Y, (c) => { for (const y of [118, 127]) { c.moveTo(10, y); c.lineTo(W - 28, y); } }, { w: 1 });
      p.on([0, 0, t], X, Y, (c) => c.roundRect(9, 135, W - 18, 11, 5.5), { fill: 4, w: 1 });
      p.anchor(0, W, 30, 15);
    });
  },
};
