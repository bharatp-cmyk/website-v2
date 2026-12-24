/* The live team picture. Words are in content.js. */
{
const P = window.PAGE, $ = i => document.getElementById(i), B = document.body;
const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const I = { tick: 'M5 12.500l4.500 4.500L19 7.500', plus: 'M12 5v14M5 12h14' };
const colour = ['#0751ff', '#8250f5', '#0f9fc6', '#3d6fe0', '#5a3fd0', '#0a8f8a', '#a83fdc', '#2b3f9e'];
const looks = [
  { skin: ['#b9825c', '#99623f'], hair: '#1f1a1c', style: 'crop', beard: 1, top: ['#2f6cf6', '#0a45cf'], trim: '#dbe7ff', collar: 'shirt' },
  { skin: ['#d9a57d', '#bb8259'], hair: '#241a1b', style: 'bun', top: ['#8a5cf0', '#6638cf'], trim: '#efe8ff' },
  { skin: ['#8a5a3c', '#6d4228'], hair: '#171214', style: 'crop', glasses: 1, top: ['#17a5c4', '#0c7d99'], trim: '#e0f7fd', collar: 'shirt' },
  { skin: ['#f0c4a4', '#d79f7c'], hair: '#8a4a2c', style: 'bob', top: ['#0f5a78', '#0a3d54'], trim: '#ffffff', collar: 'suit' },
  { skin: ['#e6b893', '#c8926b'], hair: '#4a3022', style: 'crop', top: ['#4a5578', '#2e3858'], trim: '#e6ebf8', collar: 'suit' },
  { skin: ['#c58a62', '#a96b46'], hair: '#2a1f22', style: 'bun', glasses: 1, top: ['#17a08c', '#0c7a69'], trim: '#d5f5ef' },
  { skin: ['#a87350', '#885536'], hair: '#1c1718', style: 'crop', top: ['#b14fe0', '#8730b8'], trim: '#f6e6ff', collar: 'shirt' },
  { skin: ['#c99670', '#aa744e'], hair: '#3a2a2a', style: 'bob', top: ['#3b55b8', '#263a8a'], trim: '#e6ebff' },
  { skin: ['#edc09c', '#d09a72'], hair: '#c08a4a', style: 'bun', top: ['#0751ff', '#0a45cf'], trim: '#dbe7ff', collar: 'suit' }];
const face = i => `<span class="fc">${ART.person(looks[i % 9], 1)}</span>`, hue = k => colour[k % 8], C = i => `style="--c:${hue(i)}"`;
const safe = t => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`).replace(/-/g, '\u2011'), names = [...P.skills], own = names.length, MAX = 8;

let extra = 0, step = 0, far = 0, picks = [], shape = 'pod', t0 = performance.now(), W = 0, H = 0, D = 80, jobs = [], beat = -1;
const phone = matchMedia('(max-width:860px)'), seats = new Map(), wanted = () => step === 2 ? shape : '';

/* left side */
$('ask').textContent = P.ask; $('fT').textContent = P.form.title; $('fP').textContent = P.form.text; $('fQ').textContent = P.form.question; $('send').textContent = P.form.button; $('back').textContent = P.form.back; $('prev').textContent = P.back;
$('tabs').innerHTML = P.steps.map((s, i) => `<button data-go="${i}">${s.tab}</button>`).join('');
const rows = b => `<div class="rows">${b.map(x => `<div class="row"><i>${ic(I.tick)}</i><span><b>${x[0]}</b><small>${x[1]}</small></span></div>`).join('')}</div>`;
function chipList() { $('choices').innerHTML = `<div class="chips">${names.map((k, i) => i < own || picks.includes(i) ? `<button data-skill="${i}" ${C(i)}>${safe(k)}</button>` : '').join('')}<form id="more"><input id="other" maxlength="28" autocomplete="off" placeholder="${P.other.label}" aria-label="${P.other.label}"><button aria-label="${P.other.add}">${ic(I.plus)}</button></form></div><p id="full" role="status"></p>`; chips(); }
function chips() { const full = picks.length >= MAX; document.querySelectorAll('[data-skill]').forEach(b => { const on = picks.includes(+b.dataset.skill); b.setAttribute('aria-pressed', on); b.setAttribute('aria-disabled', !on && full); }); $('full').textContent = full ? P.other.full : ''; $('go').disabled = !picks.length; B.classList.toggle('waiting', !picks.length); }
function strip() {
  const f = P.floor, hue3 = ['#0751ff', '#8250f5', '#14b4dc'], ink3 = ['#0751ff', '#7040e0', '#0b86a8'], set = P.logos.map(x => `<i><img src="logos/${x}.svg" alt=""></i>`).join('');
  $('strip').className = 's' + step; $('strip').innerHTML = step === 0 ? `<div class="bar">${f.shares.map((x, i) => `<i style="flex:${x[0]};background:${hue3[i]}"></i>`).join('')}</div><div class="nums">${f.shares.map((x, i) => `<span style="--c:${ink3[i]}"><b>${x[0]}%</b>${x[1]}</span>`).join('')}<span class="cert"><b>${f.certified[0]}</b>${f.certified[1]}</span></div>`
    : step === 2 ? `<div class="logos" role="img" aria-label="${P.logos.join(', ')}">${set}${set}</div>` : '';
}
function light(n) { if (n === beat) return; beat = n; document.querySelectorAll('div.row').forEach((r, i) => r.classList.toggle('on', i <= n)); }
/* phones show one screen at a time: 'pick' to decide, 'see' to watch */
let view = '';
function look(v) { view = B.dataset.view = v; t0 = performance.now(); const s = P.steps[step]; $('go').textContent = phone.matches && step === 2 && v === 'pick' ? s.see : s.button; $('prev').hidden = !step; size(); }
function goBack() { step === 2 && view === 'see' ? look('pick') : show(step - 1, true); }
function show(n, focus) {
  step = n; far = Math.max(far, n); t0 = performance.now(); beat = -1; B.dataset.step = n; B.dataset.shape = wanted();
  const s = P.steps[n], b = document.querySelector('.body'); $('title').textContent = s.title; $('text').textContent = s.text; $('hint').textContent = s.hint || ''; $('go').disabled = false;
  if (n === 0) chipList(); else $('choices').innerHTML = n === 2 ? `<div class="rows">${P.shapes.map(x => `<button class="row" data-shape-id="${x.id}" aria-pressed="${x.id === shape}"><i>${ic(I.tick)}</i><span><b>${x.name}</b><small>${x.text}</small></span></button>`).join('')}</div><div id="count"><b>${P.count.title}</b><div><button data-n="-1" aria-label="${P.count.less}">${ic('M5 12h14')}</button><output aria-live="polite"></output><button data-n="1" aria-label="${P.count.more}">${ic(I.plus)}</button></div></div>` : rows(s.beats);
  b.classList.remove('in'); void b.offsetWidth; b.classList.add('in');
  document.querySelectorAll('[data-go]').forEach((x, i) => { x.disabled = i > far; x.classList.toggle('done', i < n); i === n ? x.setAttribute('aria-current', 'step') : x.removeAttribute('aria-current'); });
  counter(); strip(); look(n === 1 ? 'see' : 'pick'); setup(); if (focus) $('title').focus({ preventScroll: true });
}

/* how many people: starts at one for each skill picked */
const size2 = () => Math.min(P.count.max, picks.length + extra), counts = () => shape !== 'project', said = () => `${size2()}${size2() >= P.count.max ? '+' : ''} ${size2() === 1 ? P.count.one : P.count.many}`;
function counter() { const e = $('count'); if (!e) return; e.hidden = !counts(); e.querySelector('output').textContent = size2() + (size2() >= P.count.max ? '+' : ''); e.querySelector('[data-n="-1"]').disabled = !extra; e.querySelector('[data-n="1"]').disabled = size2() >= P.count.max; }

/* people on the picture */
function sync() {
  B.classList.toggle('many', picks.length > 5); unit();
  for (const [k, s] of seats) if (!picks.includes(k)) { s.el.remove(); seats.delete(k); }
  picks.forEach(k => { if (seats.has(k)) return; const el = document.createElement('div'); el.className = 'seat'; el.style.setProperty('--c', hue(k)); el.innerHTML = `<i>${ic(I.plus)}</i>${face(k)}<b>${safe(names[k])}</b>`; $('seats').append(el); seats.set(k, { el }); });
}
function setup() {
  sync(); unit(); document.querySelectorAll('.reel,.tag').forEach(e => e.remove()); jobs = [];
  picks.forEach(k => { const e = seats.get(k).el; e.classList.toggle('on', step > 1); e.style.opacity = 1; }); if (step !== 1) return;
  picks.forEach((k, i) => { const j = { s: seats.get(k), k, i, lane: picks.length === 1 ? 1 : i % 3 }; j.reel = document.createElement('div'); j.reel.className = 'reel'; j.reel.innerHTML = [0, 1, 2, 3, 4].map(x => face(k + x * 2 + 1)).join(''); j.tag = document.createElement('u'); j.tag.className = 'tag'; j.s.el.append(j.reel, j.tag); jobs.push(j); });
}
const ring = (n, i, cx, cy, rx, ry, from = -90) => { const a = (from + i * 360 / n) * Math.PI / 180; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; };
const grid = n => { const c = W < 500 ? Math.min(2, n) : n < 5 ? n : Math.ceil(n / 2); return [c, Math.ceil(n / c)]; };
function place(i) {
  const n = picks.length, w = wanted();
  if (step === 1) { const [c, rows] = grid(n), row = Math.floor(i / c), m = row === rows - 1 ? n - c * row : c; if (W < 500) return [W * (.5 + (i % c - (m - 1) / 2) * .48), H * (rows === 1 ? .42 : rows === 2 ? .2 + row * .44 : .1 + row * .69 / (rows - 1))]; return [W * (.5 + (i % c - (m - 1) / 2) * Math.min(.23, .88 / c)), H * (rows === 1 ? .45 : .24 + row * .47)]; }
  if (w === 'project' && W < 500 && n > 1) { const c = n < 5 ? n : Math.ceil(n / 2), rows = Math.ceil(n / c), row = Math.floor(i / c), m = row === rows - 1 ? n - c * row : c; return [W * (.5 + (i % c - (m - 1) / 2) * .21), H * (rows === 1 ? .47 : .37 + row * .19)]; }
  if (w === 'project') return [W * (n === 1 ? .5 : .5 + (i / (n - 1) - .5) * Math.min(.7, n * .14)), H * .5];
  if (w === 'specialist') { const m = n + (n > 5 ? 3 : 5); return ring(m, Math.round(i * m / n), W * .5, H * .48, W * .31, H * .32); }
  if (w === 'coe') return n === 1 ? [W * .5, H * .37] : ring(n, i, W * .5, H * .5, W * (W < 500 ? .235 : .155), H * (W < 500 ? .17 : .19));
  return n === 1 ? [W * .64, H * .49] : ring(n, i, W * .5, H * .47, W * (W < 500 ? .33 : .28), H * .3, n === 2 ? 180 : -90);
}
function corePlace() { const w = wanted(), n = picks.length; return w === 'project' ? [W * .5, H * .15] : w === 'coe' ? [W * .5, H * .5] : [W * (n === 1 && w !== 'specialist' ? .36 : .5), H * (n === 1 && w !== 'specialist' ? .49 : .475)]; }

/* dots: every dot is a person looking for the right team */
const cv = $('cv'), g = cv.getContext('2d'), dots = Array.from({ length: innerWidth < 860 ? 130 : 300 }, (_, i) => ({ k: i % 10, a: Math.random() * 6.300, o: Math.random(), x: Math.random(), y: Math.random(), f: 0, sp: .5 + Math.random(), q: Math.random() }));
function size() { const r = $('scene').getBoundingClientRect(), z = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * z; cv.height = H * z; g.setTransform(z, 0, 0, z, 0, 0); D = W < 500 ? Math.min(58, W * .15, H * .11) : Math.max(32, Math.min(96, W * .084, H * .118)); unit(); const [a, b] = $('ends').children; a.style.left = W * (W < 500 ? .22 : .165) + "px"; b.style.left = W * (W < 500 ? .78 : .835) + 'px'; a.style.top = b.style.top = H * .79 + 'px'; }
const unit = () => $('scene').style.setProperty('--d', D * (step === 1 ? 1.15 : picks.length > 6 ? .82 : 1) + 'px');
const line = (a, b, c, w = 2, dash = [], off = 0) => { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.strokeStyle = c; g.lineWidth = w; g.setLineDash(dash); g.lineDashOffset = off; g.stroke(); g.setLineDash([]); };
const body = (x, y, r, c = '#a9badd') => { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = '#c6d4f0'; g.lineWidth = 2; g.stroke(); g.save(); g.beginPath(); g.arc(x, y, r - 1, 0, 7); g.clip(); g.fillStyle = c; g.beginPath(); g.arc(x, y - r * .2, r * .34, 0, 7); g.fill(); g.beginPath(); g.ellipse(x, y + r * .85, r * .68, r * .62, 0, 0, 7); g.fill(); g.restore(); };
const ease = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2, clamp = v => Math.max(0, Math.min(1, v));
const curve = (a, b, t) => { const m = (a[0] + b[0]) / 2, u = 1 - t; return [u ** 3 * a[0] + 3 * u * u * t * m + 3 * u * t * t * m + t ** 3 * b[0], u ** 3 * a[1] + 3 * u * u * t * a[1] + 3 * u * t * t * b[1] + t ** 3 * b[1]]; };

/* the People step: three crowds narrow down to the right people, then every seat finds its person */
const NARROW = 4600, crew = [0, 1, 2].map(l => Array.from({ length: 28 }, (_, i) => ({ c: i % 7, r: Math.floor(i / 7), rank: (i * 11 + l * 5) % 28 })));
function people(t, at) {
  const tall = W < 500, rad = tall ? Math.min(W * .026, H * .0165) : Math.min(W * .0165, H * .04), gx = tall ? rad * 3.4 : Math.min(W * .038, rad * 2.6), gy = rad * (tall ? 2.6 : 2.75), gone = clamp((t - NARROW - 250) / 600), hw = tall ? gx * 4 : W * .142;
  crew.forEach((all, l) => {
    const cx = tall ? W * .5 : W * [.19, .5, .81][l], y0 = H * (tall ? [.14, .46, .78][l] : .45), stops = P.groups[l].stops, mine = jobs.filter(j => j.lane === l), S = stops.length, v = clamp((t - 500) / (NARROW - 500)) * S, now = Math.min(S - 1, Math.floor(v)), part = v - now, show = 1 - gone;
    if (show > 0) {
      g.globalAlpha = show; g.fillStyle = '#ffffffc4'; g.strokeStyle = '#d5e0f8'; g.lineWidth = 1.5; g.beginPath(); g.roundRect(cx - hw, y0 - gy * 2.4, hw * 2, gy * 4.8, 18); g.fill(); g.stroke();
      if (t > 500 && t < NARROW) { const x = cx - hw * .95 + hw * 1.9 * ease(clamp(part)), q = g.createLinearGradient(x - 46, 0, x + 4, 0); q.addColorStop(0, '#0751ff00'); q.addColorStop(1, '#0751ff30'); g.fillStyle = q; g.fillRect(Math.max(x - 46, cx - hw), y0 - gy * 2.35, Math.min(50, x + 4 - cx + hw), gy * 4.7); }
    }
    all.forEach(p => {
      const x = cx + (p.c - 3) * gx, y = y0 + (p.r - 1.5) * gy, passed = now + (part > (p.c + .5) / 7 ? 1 : 0), on = p.rank < Math.ceil(28 - (28 - mine.length) * passed / S), j = mine[p.rank]; if (t < 60) p.f = 1; p.f += ((on ? 1 : .16) - p.f) * (MOTION.still ? 1 : .12);
      if (j && t > NARROW) { const q = ease(clamp((t - NARROW - j.i * 60) / 900)), xy = curve([x, y], at(j.s), q); g.globalAlpha = 1 - clamp((q - .8) / .2); if (q < 1) body(...xy, rad + (D * .5 - rad) * q, hue(j.k)); } else if (show > 0) { g.globalAlpha = p.f * show; body(x, y, rad, on ? ['#3f78ff', '#9168f5', '#2ab3d6'][l] : '#a9badd'); }
      g.globalAlpha = 1;
    });
    const e = $('groups').children[l]; e.style.left = cx + 'px'; e.style.top = y0 + gy * 2.4 + (tall ? 8 : 14) + 'px'; e.style.opacity = show; const say = e.children[1]; if (say.textContent !== stops[now]) { say.textContent = stops[now]; e.children[2].innerHTML = stops.map((_, i) => `<i${i <= now ? ' class="on"' : ''}></i>`).join(''); }
  });
  let done = 0;
  jobs.forEach(j => {
    const t1 = NARROW + 850 + j.i * 60, ms = 1500 + j.i * 260, p = clamp((t - t1) / ms), ok = p >= 1, [x, y] = at(j.s), R = D * .575 + 13, f = Math.floor((t - t1) / (90 + p * 230)) % 5; done += ok;
    j.s.el.style.opacity = clamp((t - NARROW - 250) / 500); j.reel.style.opacity = p > 0 && !ok ? 1 : 0; [...j.reel.children].forEach((e, i) => { e.style.opacity = i === Math.max(0, f) ? 1 : 0; });
    j.s.el.classList.toggle('on', ok); const words = ok ? P.steps[1].beats[j.lane][0] : ''; if (j.tag.textContent !== words) j.tag.textContent = words;
    g.globalAlpha = clamp((t - NARROW - 250) / 500); g.lineWidth = 5; g.strokeStyle = '#dbe5fa'; g.beginPath(); g.arc(x, y, R, 0, 7); g.stroke(); if (p > 0) { g.strokeStyle = hue(j.k); g.lineCap = 'round'; g.beginPath(); g.arc(x, y, R, -1.571, -1.571 + p * 6.283); g.stroke(); g.lineCap = 'butt'; } g.globalAlpha = 1;
  });
  light(t > 3400 ? 2 : t > 1900 ? 1 : t > 500 ? 0 : -1);
}

let core = [0, 0], prev = 0;
function frame(now) {
  requestAnimationFrame(frame); if (!W || document.hidden) return;
  if (MOTION.hold) now = prev || (prev = now);
  const t = MOTION.still ? 60000 : now - t0, dt = Math.min(50, now - prev); prev = now; const k = MOTION.still ? 1 : 1 - Math.exp(-dt / 170), w = wanted(), n = picks.length; g.clearRect(0, 0, W, H);
  const list = picks.map(p => seats.get(p)), cp = corePlace(); core = core[0] ? core.map((v, i) => v + (cp[i] - v) * k) : cp;
  list.forEach((s, i) => { const p = place(i); s.x = s.x === undefined ? p[0] : s.x + (p[0] - s.x) * k; s.y = s.y === undefined ? p[1] : s.y + (p[1] - s.y) * k; });
  const at = s => [s.x, s.y], c = $('core').firstChild; c.style.left = core[0] + 'px'; c.style.top = core[1] + 'px'; c.style.opacity = step === 1 ? 0 : 1;
  const words = step === 2 ? P.shapes.find(x => x.id === shape).core : P.words.team; if (c.dataset.w !== words) { c.dataset.w = words; c.innerHTML = '<span></span><small></small>'; c.firstChild.textContent = words; } const tell = step === 2 && counts() ? said() : ''; if (c.lastChild.textContent !== tell) c.lastChild.textContent = tell;
  const fade = clamp(t / 700), flow = -now / 40; g.globalAlpha = 1;

  if (step === 0 && !n) { g.lineWidth = 2; g.lineCap = 'round'; for (let i = 0; i < 5; i++) { const [x, y] = ring(5, i, W * .5, H * .47, W * .28, H * .3); line(core, [x, y], '#cbd8f5', 2, [4, 8], flow); g.fillStyle = '#ffffffd9'; g.beginPath(); g.arc(x, y, D * .5, 0, 7); g.fill(); g.strokeStyle = '#a9bde8'; g.setLineDash([6, 7]); g.lineDashOffset = flow / 2; g.stroke(); g.setLineDash([]); g.beginPath(); g.moveTo(x - 7, y); g.lineTo(x + 7, y); g.moveTo(x, y - 7); g.lineTo(x, y + 7); g.stroke(); } }
  if (step === 0) list.forEach(s => line(core, at(s), '#a9bfee', 2, [4, 8], flow));
  if (step === 1) people(t, at);
  if (w === 'pod') { g.globalAlpha = fade; list.forEach((s, i) => { line(core, at(s), '#0751ff66', 2.5); if (n > 2) line(at(s), at(list[(i + 1) % n]), '#9966ff', 2.5, [11, 9], flow); }); g.globalAlpha = 1; }
  if (w === 'specialist') { const m = n + (n > 5 ? 3 : 5), used = list.map((_, i) => Math.round(i * m / n)); g.globalAlpha = fade; const all = Array.from({ length: m }, (_, i) => used.includes(i) ? at(list[used.indexOf(i)]) : ring(m, i, W * .5, H * .48, W * .31, H * .32)); all.forEach((p, i) => { line(p, all[(i + 1) % m], '#b9c8e8', 2.5); line(core, p, used.includes(i) ? '#0751ff80' : '#d5dff3', 2.5); }); all.forEach((p, i) => used.includes(i) || body(...p, D * .4)); g.globalAlpha = 1; }
  if (w === 'coe') { g.globalAlpha = fade; for (let i = 0; i < 6; i++) { const p = W < 500 ? [W * [.18, .5, .82][i % 3], H * (i < 3 ? .09 : .91)] : ring(6, i, W * .5, H * .5, W * .37, H * .36, -60), v = (now / 1700 + i * .17) % 1; line(core, p, '#b4c8f4', 2.5); g.fillStyle = '#0751ff'; const z = .42 + v * .5; g.beginPath(); g.arc(core[0] + (p[0] - core[0]) * z, core[1] + (p[1] - core[1]) * z, 5, 0, 7); g.fill(); body(p[0] - D * .36, p[1] + D * .06, D * .27); body(p[0] + D * .36, p[1] + D * .06, D * .27); body(p[0], p[1] - D * .08, D * .33, '#8ba1d2'); } g.fillStyle = '#ffffffd9'; g.beginPath(); g.ellipse(core[0], core[1], W * (W < 500 ? .235 : .155) + D * .74, H * (W < 500 ? .17 : .19) + D * .74, 0, 0, 7); g.fill(); g.strokeStyle = '#0751ff'; g.lineWidth = 3; g.stroke(); g.globalAlpha = 1; }
  if (w === 'project') { g.globalAlpha = fade; const y = H * .71, a = W * .14, b = W * .86, v = a + (b - a) * (MOTION.still ? 1 : ease(clamp((t - 500) / 3200))); g.fillStyle = '#ffffffb3'; g.strokeStyle = '#0751ff'; g.lineWidth = 3; g.beginPath(); g.roundRect(W * .08, H * .27, W * .84, H * .6, 22); g.fill(); g.stroke(); g.lineCap = 'round'; line([a, y], [b, y], '#d3dff7', 9); line([a, y], [v, y], '#0751ff', 9); g.lineCap = 'butt'; g.fillStyle = v > b - 4 ? '#17a86a' : '#c9d7f5'; g.beginPath(); g.arc(b, y, 14, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 3.5; g.beginPath(); g.moveTo(b - 7, y); g.lineTo(b - 2, y + 5); g.lineTo(b + 7, y - 5); g.stroke(); g.globalAlpha = 1; }
  dots.forEach(d => {
    const s = step === 0 && d.k < n ? list[d.k] : null; let tx, ty, f, r = 3.2;
    if (s) { const R = D * (.78 + d.o * .85), a = d.a + now / 5200 * d.sp; tx = s.x + Math.cos(a) * R; ty = s.y + Math.sin(a) * R * .9; f = .8 - d.o * .35; r = 3.7; }
    else { tx = (d.x + Math.sin(now / 9000 * d.sp + d.a) * .03) * W; ty = (d.y + Math.cos(now / 8000 * d.sp + d.a) * .03) * H; f = step === 0 ? .26 : 0; }
    { d.px = d.px === undefined || MOTION.still ? tx : d.px + (tx - d.px) * k * .55; d.py = d.py === undefined || MOTION.still ? ty : d.py + (ty - d.py) * k * .55; d.f += (f - d.f) * k; }
    if (d.f < .02) return; g.globalAlpha = d.f; g.fillStyle = s ? hue(picks[d.k]) : '#9db4e4'; g.beginPath(); g.arc(d.px, d.py, r * Math.min(1, W / 700 + .3), 0, 7); g.fill();
  }); g.globalAlpha = 1;
  list.forEach(s => { s.el.style.transform = `translate(${s.x}px,${s.y}px)`; });
}

/* taps */
function toggle(k) { if (picks.includes(k)) picks = picks.filter(x => x !== k); else if (picks.length < MAX) picks.push(k); else return; shape = picks.length === 1 ? 'specialist' : 'pod'; far = 0; extra = 0; sync(); k >= own ? chipList() : chips(); document.querySelectorAll('[data-go]').forEach((x, i) => { x.disabled = i > 0; }); }
function add(text) { const t = text.trim().replace(/\s+/g, ' '); if (!t || picks.length >= MAX) return; let k = names.findIndex(x => x.toLowerCase() === t.toLowerCase()); if (k < 0) k = names.push(t) - 1; if (!picks.includes(k)) toggle(k); $('other').value = ''; $('other').focus({ preventScroll: true }); }
let back = null, typed = false;
function form(open, full) { B.classList.toggle('form', open); $('card').inert = !open; $('main').inert = document.querySelector('header').inert = open; if (open) { back = document.activeElement; $('told').textContent = ''; if (!typed) $('need').value = full && picks.length ? `${P.form.need}${step === 2 && counts() ? said() + ' (' + picks.map(k => names[k]).join(', ') + ')' : picks.map(k => names[k]).join(', ')}, ${P.shapes.find(x => x.id === shape).say}.` : ''; $(full ? 'fname' : 'need').focus({ preventScroll: true }); } else back?.focus?.({ preventScroll: true }); }
$('need').addEventListener('input', () => { typed = $('need').value.trim() !== ''; });
document.addEventListener('click', e => {
  if (e.target.id === 'scrim') return form(false); const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.skill) { toggle(+d.skill); } if (d.go) { show(+d.go, true); }
  if (d.n) { extra += +d.n; counter(); }
  if (d.shapeId) { shape = d.shapeId; counter(); t0 = performance.now(); B.dataset.shape = shape; document.querySelectorAll('[data-shape-id]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
  if (b.id === 'prev') goBack();
  if (b.id === 'go') { if (phone.matches && step === 2 && view === 'pick') look('see'); else step < 2 ? show(step + 1, true) : form(true, true); } if (b.id === 'ask') form(true, step > 0); if (b.id === 'back') form(false);
});
addEventListener('keydown', e => { if (e.key === 'Escape' && B.classList.contains('form')) form(false); });
document.addEventListener('submit', e => { if (e.target.id === 'more') { e.preventDefault(); add($('other').value); } });
$('form').addEventListener('submit', e => { e.preventDefault(); const m = $('femail'), ok = (m.value.trim() && m.checkValidity()) || $('fphone').value.replace(/\D/g, '').length > 6; $('told').textContent = ok ? P.form.note : P.form.missing; if (!ok) m.focus(); });

$('groups').innerHTML = P.groups.map(x => `<div class="group"><b>${x.name}</b><span></span><p></p></div>`).join('');
$('core').innerHTML = '<b></b>'; $('ends').innerHTML = `<b>${P.words.start}</b><b>${P.words.end}</b>`;
phone.addEventListener('change', () => show(step));
new ResizeObserver(size).observe($('scene')); size();
const ids = ['need', 'fname', 'forg', 'femail', 'fphone'], hot = window.claude?.hot; hot?.snapshot?.(() => ({ v: ids.map(i => $(i).value), picks: picks.map(k => names[k]), shape, step, typed, extra }));
const start = d => { if (d?.picks?.length) { picks = d.picks.map(x => names.includes(x) ? names.indexOf(x) : names.push(x) - 1); shape = d.shape; extra = d.extra || 0; typed = d.typed; far = d.step; d.v.forEach((v, i) => { $(ids[i]).value = v; }); show(d.step); } else show(0); requestAnimationFrame(frame); };
hot?.ready ? hot.ready(start) : start();
}
