import { Stage, still } from './stage.js';
import { palette, clamp } from './engine.js';
import { PAL } from './palettes.js';
import { WORK, CASES, TILL, SPARES } from './content.js';
import till from './figures/till.js'; import tray from './figures/tray.js'; import screw from './figures/screw.js';

const ALL = [...WORK, ...CASES], own = (w, i) => w.parts.findIndex((q) => q.p.includes(i));
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const SIZE = { 'trippin-home': [900, 1948], 'trippin-reel': [900, 1948], 'trippin-places': [900, 1948], 'cafe-night': [750, 1017], stall: [960, 1280], 'adult-store': [1900, 805], night: [1280, 960], class: [1900, 1425], 'kadam-class': [780, 1768], 'kadam-help': [780, 1768], 'perfora-post': [808, 1220], 'parveen-hero': [1900, 1023], 'parveen-1': [1900, 1069], 'bharat-tex-1': [960, 1280], 'bharat-tex-hero': [1280, 960], 'bharat-tex-brochure': [1600, 1130], bharat: [1280, 960], 'troop-logo-white': [785, 124], 'troop-launch': [960, 1280], 'troop-ishant': [960, 1280], 'troop-paddle-court': [960, 1280], 'kab-aur-kahan-1': [836, 1558], 'lead-agent-hero': [1900, 1018] };
import booth from './figures/booth.js';
const pals = Object.fromEntries(Object.entries(PAL).map(([k, v]) => [k, palette(v)]));
const palOf = (w) => w.pal || w.id;
const paint = (node, key) => { const p = PAL[key]; for (const k of ['ground', 'text', 'paper', 'ink', 'hi']) node.style.setProperty('--' + k, p[k]); };
$$('[data-pal]').forEach((n) => paint(n, n.dataset.pal));
const phone = matchMedia('(max-width: 899px)');
await Promise.race([Promise.all(['700 20px Besley', '600 20px Besley', '700 20px B612'].map((f) => document.fonts.load(f))), new Promise((r) => setTimeout(r, 1800))]);

/** Arrow keys walk the parts; Enter opens the one in hand. */
function keys(node, stage, order, go) {
  node.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (d) { e.preventDefault(); stage.open(1); const o = order(), at = o.indexOf(stage.held); stage.hold(o[(at + d + o.length) % o.length] ?? o[0]); }
    else if (e.key === 'Enter' && stage.held >= 0 && go) go(stage.held);
  });
}
/** Order the labels so the leader lines cross as little as possible and stay short. */
function untangle(at, w, h) {
  const n = at.length, lx = w + 40, ly = (k) => h * (.2 + .62 * k / (n - 1)), side = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
  let best = null, low = 1e9; const used = Array(n).fill(false), now = [];
  const walk = (cost) => { const k = now.length; if (cost >= low) return; if (k === n) { low = cost; best = [...now]; return; }
    for (let i = 0; i < n; i++) { if (used[i]) continue; const e = [lx, ly(k)]; let c = cost + Math.abs(at[i][1] - ly(k)); now.forEach((j, m) => { const f = [lx, ly(m)]; if (side(at[i], e, at[j]) !== side(at[i], e, f) && side(at[j], f, at[i]) !== side(at[j], f, e)) c += h; }); used[i] = true; now.push(i); walk(c); now.pop(); used[i] = false; } };
  walk(0); return best;
}
const SHOTS = ['adult-store', 'parveen-hero', 'lead-agent-hero', 'bharat-tex-brochure'];
const picture = ([f, alt, cap, shape = 'wide']) => `<figure class="pic ${shape}${SHOTS.includes(f) ? ' shot' : ''}"><div class="slab"><img src="img/${f}.webp" width="${SIZE[f][0]}" height="${SIZE[f][1]}" alt="${alt}" loading="lazy"></div>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
// Photos lean towards the pointer, like the drawings do.
addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || still()) return; const s = e.target.closest?.('.pic')?.querySelector('.slab'); if (s) { const r = s.getBoundingClientRect(); s.style.setProperty('--ry', `${clamp((e.clientX - r.left) / r.width) * 12 - 6}deg`); s.style.setProperty('--rx', `${3 - clamp((e.clientY - r.top) / r.height) * 6}deg`); } }, { passive: true });
const paras = (a) => a.map((t) => `<p>${t}</p>`).join('');
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

/* ---------- hero ---------- */
{
  const read = $('.hero-read'), idle = 'Everything on the counter opens. Try the till.'; read.textContent = idle; let timer;
  const st = new Stage($('.hero-stage'), till, pals.hero, {
    zoom: 1.16, pad: [.02, .03],
    onEnter: () => { clearTimeout(timer); st.open(1); }, onLeave: () => { timer = setTimeout(() => st.open(0), 900); },
    onHold: (i) => { read.innerHTML = i < 0 ? idle : `<b>${TILL[i].n}</b> ${TILL[i].s} <a href="#${TILL[i].to}">See how</a>`; }, onPick: (i) => { location.hash = TILL[i].to; }, sticky: true,
  });
  keys($('.hero-stage'), st, () => [0, 1, 2, 3, 4], (i) => { location.hash = TILL[i].to; });
  if (still()) st.open(1);
  for (const a of $$('.prop')) { const w = ALL.find((x) => x.id === a.dataset.fig), s = new Stage(a, w.fig, palette({ ...PAL[palOf(w)], ground: PAL.hero.ground, hi: PAL.hero.hi }), { touch: false, idle: true, lw: .8, zoom: 1.9, pad: [.03, .03] }); a.onmouseenter = a.onfocus = () => { s.open(1); read.innerHTML = `<b>${w.name}</b> Click to see how.`; }; a.onmouseleave = a.onblur = () => { s.open(0); read.textContent = idle; }; }
  const scene = $('.scene'); $('#top').addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || still()) return; scene.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3)); scene.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3)); }, { passive: true });
}

/* ---------- one screen per object ---------- */
const stages = {};
function handheld(st, box) { // the cafe's one added part
  const b = $('button', box), out = $('output', box); let last = '';
  st.o.onQueue = (n, on) => { const t = `${n} in the queue`; if (t !== last) out.textContent = last = t; };
  b.onclick = () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.textContent = on ? 'Take the handheld out' : 'Put the handheld in'; st.fig.set(st.fs, on); st.hold(-1); st.wake(); };
}
const SWITCH = '<div class="switch"><button type="button" class="btn" aria-pressed="false">Put the handheld in</button><output aria-live="off"></output></div>';
const clip = (w) => `<figure class="clip"><video src="video/${w.video}.mp4" poster="video/${w.video}-poster.webp" width="1590" height="1006" muted loop playsinline preload="none" aria-label="${w.alt}"></video><button type="button">Pause</button></figure>`;
function play(v) { const b = v.nextElementSibling; let off = still(); const say = () => { b.textContent = v.paused ? 'Play' : 'Pause'; }; v.onplay = v.onpause = say; say(); b.onclick = () => { off = !v.paused; off ? v.pause() : v.play(); }; new IntersectionObserver(([e]) => { if (e.isIntersecting && !off) v.play().catch(() => {}); else v.pause(); }, { threshold: .35 }).observe(v); }
function tile(w, zoom = 1.2) { const li = el(`<li><a href="#${w.id}"><span class="mini"></span><span class="mini-t"><b>${w.name}</b><span>${w.result}</span></span></a></li>`); paint(li, palOf(w)); return li; }
for (const w of WORK) {
  const key = palOf(w), sec = el(`<section class="obj" id="obj-${w.id}" aria-labelledby="h-${w.id}">
    <div class="obj-text"><h2 id="h-${w.id}">${w.name}</h2><p class="result">${w.result}</p><p class="when">${w.when}</p>
      <div class="obj-foot"><a class="btn" href="#${w.id}">Read the story</a>${w.link ? `<a class="lnk" href="${w.link[1]}">${w.link[0]}</a>` : ''}
      </div></div>
    ${w.video ? clip(w) : `<div class="stage" tabindex="0" role="group" aria-label="${w.name}, drawn as ${w.thing}. Arrow keys step through the chapters, Enter opens one."></div>`}
    <ul class="labels"></ul>
    <div class="held"><button type="button" data-d="-1" aria-label="Previous part">Back</button><p aria-live="polite"></p><button type="button" data-d="1" aria-label="Next part">Next</button></div>
    <svg class="leads" aria-hidden="true"></svg></section>`);
  paint(sec, key); $('#work').append(sec);
  if (w.video) { sec.classList.add('film'); $('.labels', sec).append(...w.parts.map((q) => el(`<li><a href="#${w.id}/${slug(q.n)}"><b>${q.n}</b><span>${q.s}</span></a></li>`))); $('.held', sec).remove(); $('.leads', sec).remove(); play($('video', sec)); stages[w.id] = {}; continue; }
  const list = $('.labels', sec), svg = $('.leads', sec), stageEl = $('.stage', sec), held = $('.held p', sec);
  let order = w.parts.map((_, i) => i), items = [], marks = [], box = null, manual = false, seen = false;
  const go = (i) => { location.hash = `${w.id}/${slug(w.parts[i].n)}`; };
  const place = () => { const r = sec.getBoundingClientRect(), s = stageEl.getBoundingClientRect(); box = phone.matches ? null : { dx: s.left - r.left, dy: s.top - r.top, at: items.map((li) => { const q = $('b', li).getBoundingClientRect(); return [q.left - r.left - 12, q.top - r.top + q.height / 2]; }) }; };
  const st = stages[w.id] = new Stage(stageEl, w.fig, pals[key], {
    sticky: true, pad: [.03, .05], onPick: (i) => go(own(w, i)),
    onEnter: () => { if (!manual) st.open(1); },
    onHold: (f) => { const i = f < 0 ? -1 : own(w, f); items.forEach((li) => li.classList.toggle('on', +li.dataset.i === i)); marks.forEach((m) => m.g.classList.toggle('on', m.i === i)); if (phone.matches) held.innerHTML = i < 0 ? 'Drag across it, or tap a part.' : `<b>${w.parts[i].n}</b> ${w.parts[i].s}`; },
    onPaint: (a, s) => { if (!box) return; const m = clamp(s.mean); svg.style.opacity = .25 + m * .75; marks.forEach((k, n) => { const p = a[w.parts[k.i].p[0]]; if (!p) return; const x = p[0] + box.dx, y = p[1] + box.dy, [lx, ly] = box.at[n], d = `M${x.toFixed(1)} ${y.toFixed(1)}L${(lx - 26).toFixed(1)} ${ly.toFixed(1)}L${lx.toFixed(1)} ${ly.toFixed(1)}`; if (d !== k.d) { k.d = d; k.a.setAttribute('d', d); k.b.setAttribute('d', d); k.c.setAttribute('cx', x); k.c.setAttribute('cy', y); } }); },
  });
  held.textContent = 'Drag across it, or tap a part.';
  const build = () => { // labels run top to bottom in the order the parts sit, so the lines do not cross
    const p = st.pen; st.cam(1); p.off = st.offs(() => 1); p.begin(null, { dry: true }); w.fig.draw(p, { t: () => 1, open: 1, hot: -1, s: st.fs }); const at = order.map((i) => p.anchors[w.parts[i].p[0]]); /* chapters stay in the order of the story */
    list.replaceChildren(...order.map((i) => el(`<li data-i="${i}"><a href="#${w.id}/${slug(w.parts[i].n)}"><b>${w.parts[i].n}</b><span>${w.parts[i].s}</span></a></li>`))); items = [...list.children];
    items.forEach((li) => { const i = +li.dataset.i; li.onmouseenter = () => { if (!manual) st.open(1); st.hold(w.parts[i].p[0]); }; $('a', li).onfocus = () => { st.open(1); st.hold(w.parts[i].p[0]); }; });
    svg.innerHTML = order.map(() => '<g><path class="halo"/><path/><circle r="3.2"/></g>').join(''); marks = $$('g', svg).map((g, n) => ({ g, i: order[n], a: g.children[0], b: g.children[1], c: g.children[2] })); place(); st.wake();
  };
  build(); let rz; new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(() => { if (st.w) { st.resize(); order = w.parts.map((_, i) => i); build(); } }, 80); }).observe(sec);
  list.onmouseleave = () => st.hold(-1);
  $$('.held button', sec).forEach((b) => b.onclick = () => { st.open(1); const at = order.indexOf(own(w, st.held)); st.hold(w.parts[order[at < 0 ? 0 : (at + +b.dataset.d + order.length) % order.length]].p[0]); });
  keys(stageEl, st, () => order.map((i) => w.parts[i].p[0]), (i) => go(own(w, i)));
  new IntersectionObserver(([e]) => { if (e.isIntersecting === seen) return; seen = e.isIntersecting; if (seen) { if (!manual) st.open(1); } else { manual = false; st.open(0); st.hold(-1); } }, { threshold: phone.matches ? .35 : .5 }).observe(stageEl);
}

/* ---------- shorter jobs ---------- */
for (const w of CASES) { const li = tile(w); $('.cases ul').append(li); const s = new Stage($('.mini', li), w.fig, pals[palOf(w)], { touch: false, idle: true, lw: .85, zoom: 1.9, pad: [.04, .04] }), a = $('a', li); a.onmouseenter = a.onfocus = () => s.open(1); a.onmouseleave = a.onblur = () => s.open(0); stages[w.id] = {}; }

/* ---------- spare parts ---------- */
{
  const list = $('.spares-list'), sec = $('#spares');
  [4, 3, 2, 0, 1, 6, 7, 5].forEach((i) => { const s = SPARES[i]; list.append(el(`<li data-i="${i}"><button type="button" aria-expanded="false" aria-controls="sp-${i}"><b>${s.s}</b></button><div id="sp-${i}" hidden>${paras(s.t)}${s.link ? `<p><a class="lnk" href="${s.link[1]}">${s.link[0]}</a></p>` : ''}${s.img ? picture([...s.img, '', s.img[0].startsWith('kab') ? 'phone' : 'wide']) : ''}</div></li>`)); });
  const items = [...list.children].sort((a, b) => a.dataset.i - b.dataset.i), st = new Stage($('.tray-stage'), tray, pals.spares, { sticky: true, pad: [.03, .11], open: 0, onPick: (i) => show(i, true), onHold: (i) => { items.forEach((li, k) => li.classList.toggle('on', k === i)); if (phone.matches && i >= 0) show(i); } });
  function show(i, move) { items.forEach((li, k) => { const on = k === i; $('button', li).setAttribute('aria-expanded', on); $('div', li).hidden = !on; }); st.open(1); st.hold(i); if (move && phone.matches) items[i].scrollIntoView({ block: 'nearest', behavior: still() ? 'instant' : 'smooth' }); }
  items.forEach((li, i) => { const b = $('button', li); b.onclick = () => { if (b.getAttribute('aria-expanded') === 'true') { b.setAttribute('aria-expanded', false); $('div', li).hidden = true; } else show(i); }; li.onmouseenter = () => st.hold(i); });
  keys($('.tray-stage'), st, () => SPARES.map((_, i) => i), (i) => show(i, true)); show(4);
  new IntersectionObserver(([e]) => { if (e.isIntersecting) st.open(1); }, { threshold: .4 }).observe(sec);
}
{ const st = new Stage($('.screw-stage'), screw, pals.hero, { pad: [.12, .12], zoom: 1, onEnter: () => st.open(1), onLeave: () => st.open(0) }); }

/* ---------- talk to me ---------- */
{
  const TOPICS = [['A role beside a founder', 'Hi Kanav, I’m building '], ['A business that needs fixing', 'Hi Kanav, something in our business isn’t working: '], ['Starting something', 'Hi Kanav, I have an idea I’d like to try with you: '], ['Just saying hello', 'Hi Kanav, ']];
  const msg = $('#msg'), box = $('.topics'), out = $('.sent'); let last = '';
  TOPICS.forEach(([t, m], i) => { const b = el(`<label><input type="radio" name="topic"><span>${t}</span></label>`); $('input', b).onchange = () => { if (msg.value === last || !msg.value.trim()) msg.value = last = m; }; if (!i) { $('input', b).checked = true; msg.value = last = m; } box.append(b); });
  const LI = 'https://www.linkedin.com/in/kanav-sahni258/', go = (u) => window.open(u, '_blank', 'noopener');
  $('.chat').onsubmit = (e) => e.preventDefault();
  $$('[data-send]').forEach((b) => b.onclick = async () => { const t = msg.value.trim(), k = b.dataset.send;
    if (k === 'wa') { go(`https://wa.me/918850570558?text=${encodeURIComponent(t)}`); out.textContent = 'WhatsApp should be open with your message. Press send there.'; }
    else if (k === 'mail') { location.href = `mailto:kanavsahni@gmail.com?subject=${encodeURIComponent('From your portfolio')}&body=${encodeURIComponent(t)}`; out.textContent = 'Your email app should be open. If not, write to kanavsahni@gmail.com.'; }
    else { let ok = true; try { await navigator.clipboard.writeText(t); } catch { ok = false; } go(LI); out.textContent = ok ? 'Message copied. Paste it into LinkedIn.' : 'LinkedIn is open. Your message is still here to copy.'; } });
  new IntersectionObserver(([e]) => $('.talk').classList.toggle('off', e.isIntersecting), { threshold: .15 }).observe($('#contact'));
}

/* ---------- header colour follows the page ---------- */
const bar = $('.bar');
function tint() { const y = 34, s = $$('#home > section, #work > section, .cases li:first-child').find((n) => { const r = n.getBoundingClientRect(); return r.top <= y && r.bottom > y; }); if (s && !document.body.dataset.view) bar.style.color = s.style.getPropertyValue('--text'); }
addEventListener('scroll', tint, { passive: true }); tint();

/* ---------- everything at once ---------- */
const sheet = $('#sheet'); let sheetStages = [];
function openSheet() {
  sheet.innerHTML = `<div class="sheet-head"><h1 tabindex="-1">Everything at once</h1><p>The big ones first.</p></div><ul></ul>`; const ul = $('ul', sheet);
  for (const w of ALL) { const li = tile(w); if (WORK.includes(w)) li.className = 'big'; ul.append(li); const s = new Stage($('.mini', li), w.fig, pals[palOf(w)], { touch: false, idle: true, lw: .8, zoom: 1.25, pad: [.05, .06] }); sheetStages.push(s); const a = $('a', li); a.onmouseenter = a.onfocus = () => s.open(1); a.onmouseleave = a.onblur = () => s.open(0); }
  const more = el(`<li class="more"><a href="#spares"><span class="mini"></span><span class="mini-t"><b>Spare parts</b><span>Earlier jobs, theatre, education.</span></span></a></li>`); paint(more, 'spares'); ul.append(more); const s = new Stage($('.mini', more), tray, pals.spares, { touch: false, idle: true, lw: .8, zoom: 1.1, pad: [.05, .06] }); sheetStages.push(s); $('a', more).onmouseenter = () => s.open(1); $('a', more).onmouseleave = () => s.open(0);
}

/* ---------- the full account ---------- */
const story = $('#story'); let live = null;
function openStory(w, part) {
  const key = palOf(w), n = ALL[(ALL.indexOf(w) + 1) % ALL.length]; paint(story, key);
  const order = stages[w.id].storyOrder ||= w.parts.map((_, i) => i);
  story.innerHTML = `<article><div class="fix"><div class="stage" tabindex="0" role="group" aria-label="${w.name}, drawn as ${w.thing}. Arrow keys step through the chapters."></div>${w.id === 'cafe' ? SWITCH : ''}</div>
  <div class="read"><header class="step first" data-i="-1"><h1 tabindex="-1">${w.name}</h1><p class="result">${w.result}</p><p class="when">${w.when}</p>${w.video ? clip(w) : ''}${paras(w.open)}${w.facts ? `<ul class="facts">${w.facts.map((f) => `<li>${f}</li>`).join('')}</ul>` : ''}${w.openImg ? picture(w.openImg) : ''}
  <h2 class="plist-h">Chapters</h2><ul class="plist">${order.map((i) => `<li><a href="#${w.id}/${slug(w.parts[i].n)}">${w.parts[i].n}</a></li>`).join('')}</ul></header>
  ${order.map((i) => { const q = w.parts[i]; return `<section class="step" data-i="${i}" id="p-${slug(q.n)}"><h2 tabindex="-1">${q.n}</h2><p class="short">${q.s}</p><h3>The problem</h3><p>${q.why}</p><h3>${w.we ? 'What we did' : 'What I did'}</h3>${paras(q.did)}${q.list ? `<dl>${q.list.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}<h3>What changed</h3><p class="got">${q.got}</p>${q.src ? `<p class="src"><a class="lnk" href="${q.src[1]}">${q.src[0]}</a></p>` : ''}${q.booth ? '<div class="booth"></div>' : ''}${q.img ? picture(q.img) : ''}</section>`; }).join('')}
  <section class="step end" data-i="end"><h2>Where it ended up</h2>${paras(w.end)}${w.endImg ? picture(w.endImg) : ''}<h3>What I took from it</h3><p class="took">${w.took}</p>${w.link ? `<p><a class="btn" href="${w.link[1]}">${w.link[0]}</a></p>` : ''}
  <p class="next"><a class="lnk" href="#${n.id}">Next: ${n.name}</a><a class="lnk" href="#" data-close>Back to the page</a></p></section></div></article>`;
  const steps = $$('.step', story); let now = null;
  const st = live = new Stage($('.stage', story), w.fig, pals[key], { sticky: true, pad: [.04, .05], zoom: 1.2, onPick: (i) => jump(own(w, i)), onHold: () => {} });
  const jump = (i, quick) => { const s = steps.find((x) => +x.dataset.i === i); s.scrollIntoView({ block: 'start', behavior: quick || still() ? 'instant' : 'smooth' }); $('h2', s).focus({ preventScroll: true }); };
  const follow = () => { if (live !== st) return; const line = innerHeight * (phone.matches ? .62 : .45); let c = steps[0]; for (const s of steps) if (s.getBoundingClientRect().top < line) c = s; if (c === steps.at(-2) && scrollY + innerHeight > document.documentElement.scrollHeight - 40) c = steps.at(-1); if (c === now) return; now = c; steps.forEach((s) => s.classList.toggle('now', s === c)); const i = c.dataset.i; if (i === '-1') { st.hold(-1); st.open(scrollY > 60 ? .5 : 0); } else if (i === 'end') { st.hold(-1); st.open(0); } else { st.open(1); st.hold(w.parts[+i].p[0]); } };
  addEventListener('scroll', follow, { passive: true }); st.unfollow = () => removeEventListener('scroll', follow);
  keys($('.stage', story), st, () => order.map((i) => w.parts[i].p[0]), null); $('.stage', story).addEventListener('keyup', (e) => { if (/^Arrow/.test(e.key) && st.held >= 0) steps.find((x) => +x.dataset.i === own(w, st.held)).scrollIntoView({ block: 'start', behavior: 'instant' }); });
  if (w.id === 'cafe') handheld(st, $('.switch', story));
  if (w.video) play($('.clip video', story));
  const bx = $('.booth', story); if (bx) { paint(bx, 'bharat'); const s = new Stage(bx, booth, pals.bharat, { pad: [.05, .06], zoom: 1.2, onEnter: () => s.open(1) }); sheetStages.push(s); new IntersectionObserver(([e]) => s.open(e.isIntersecting ? 1 : 0), { threshold: .6 }).observe(bx); }
  $('[data-close]', story).onclick = (e) => { e.preventDefault(); close(); };
  if (part) { const i = w.parts.findIndex((q) => slug(q.n) === part); if (i >= 0) { requestAnimationFrame(() => { jump(i, true); follow(); }); return; } }
  scrollTo({ top: 0, behavior: 'instant' }); follow(); $('h1', story).focus({ preventScroll: true });
}

/* ---------- where we are ---------- */
const TITLE = document.title; let homeY = 0, from = null;
const back = el('<a class="bar-back" href="#" hidden>Close</a>'); $('.bar nav').prepend(back); back.onclick = (e) => { e.preventDefault(); close(); };
// Close goes back to the page, by the real Back button when the page is one step behind.
function close() { if (history.state?.home) history.back(); else { history.pushState(null, '', location.pathname); route(); } }
let first = true, lastY = 0, lastLink = null;
addEventListener('scroll', () => { if (!document.body.dataset.view) lastY = scrollY; }, { passive: true });
addEventListener('click', (e) => { if (!document.body.dataset.view) { lastY = scrollY; lastLink = e.target.closest('a,button,.stage'); } }, true);
function route() {
  let [id, part] = decodeURIComponent(location.hash.slice(1)).split('/'); if (id === 'bharat-tex') [id, part] = ['parveen', 'going-to-the-buyer']; const w = ALL.find((x) => x.id === id), was = document.body.dataset.view || '', view = w ? 'story' : id === 'everything' ? 'sheet' : '';
  if (!was && view) { homeY = lastY; from = lastLink; if (!first) history.replaceState({ home: 1 }, ''); }
  if (was === 'story' && view === 'story' && live && story.dataset.id === id) { const i = part ? w.parts.findIndex((q) => slug(q.n) === part) : -1; const s = $(`.step[data-i="${i}"]`, story); s?.scrollIntoView({ block: 'start', behavior: still() ? 'instant' : 'smooth' }); return; }
  if (live) { live.unfollow(); live.destroy(); live = null; story.innerHTML = ''; } sheetStages.forEach((s) => s.destroy()); sheetStages = []; sheet.innerHTML = '';
 document.body.dataset.view = view; if (!view) delete document.body.dataset.view; $('#home').hidden = !!view; story.hidden = view !== 'story'; sheet.hidden = view !== 'sheet'; back.hidden = !view; story.dataset.id = view === 'story' ? id : '';
  $('.bar nav a[href="#everything"]').hidden = view === 'sheet';
  bar.style.setProperty('--barbg', w ? PAL[palOf(w)].ground : '#efece9');
  if (view === 'story') { bar.style.color = PAL[palOf(w)].text; document.title = `${w.name}, taken apart. Kanav Sahni`; openStory(w, part); }
  else if (view === 'sheet') { bar.style.color = ''; document.title = 'Everything at once. Kanav Sahni'; openSheet(); scrollTo({ top: 0, behavior: 'instant' }); $('h1', sheet).focus({ preventScroll: true }); }
  else { document.title = TITLE; const t = id && document.getElementById(id); if (was) { scrollTo({ top: homeY, behavior: 'instant' }); if (t && id !== 'top') t.scrollIntoView({ behavior: 'instant' }); else from?.focus?.({ preventScroll: true }); } tint(); }
}
addEventListener('hashchange', route);
addEventListener('popstate', () => { if (!location.hash) route(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.dataset.view) close(); });
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (location.hash) { const id = location.hash.slice(1).split('/')[0]; if (id === 'everything' || id === 'bharat-tex' || ALL.some((w) => w.id === id)) route(); else document.getElementById(id)?.scrollIntoView(); }
first = false;
