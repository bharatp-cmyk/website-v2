/* Choose solutions, then follow one payment through them. Words are in content.js. */
{
const P = window.PAGE, $ = i => document.getElementById(i), B = document.body, all = new Map(P.solutions.map(x => [x[0], x]));
const phone = matchMedia('(max-width:860px)');
let step = 0, picks = [], now = null, timer = 0, ran = false, W = 0, H = 0, runAt = -1, token = 0;
const sorted = () => P.solutions.map(x => x[0]).filter(x => picks.includes(x)), safe = t => t.replace(/ /g, ' ');

/* left side */
Object.entries({ ask: P.ask, fT: P.form.title, fP: P.form.text, fE: P.form.email, prev: P.prev, fQ: P.form.question, send: P.form.button, back: P.form.back, from: P.start, to: P.end, cT: P.clientsTitle }).forEach(([i, t]) => { $(i).textContent = t; });
$('logos').innerHTML = P.clients.map(c => `<img src="clients/${c[0]}.webp" alt="${c[1]}">`).join('');
$('tabs').innerHTML = P.steps.map((s, i) => `<button data-go="${i}">${s.tab}</button>`).join('');
function chips() {
  const show = step ? sorted() : [...all.keys()];
  $('chips').innerHTML = show.map(k => `<button data-k="${k}" aria-pressed="${step ? k === now : picks.includes(k)}" class="${step && ran | sorted().indexOf(k) < runAt ? 'past' : ''}">${SCENES.icon(all.get(k)[1])}${safe(all.get(k)[2])}</button>`).join('');
  $('go').disabled = !picks.length; B.classList.toggle('waiting', !picks.length);
}
function mark() { document.querySelectorAll('#chips button').forEach(b => { const k = b.dataset.k; b.setAttribute('aria-pressed', step ? k === now : picks.includes(k)); b.classList.toggle('past', !!step && (ran || sorted().indexOf(k) < runAt)); }); $('go').disabled = !picks.length; B.classList.toggle('waiting', !picks.length); document.querySelectorAll('.stn').forEach(e => { const i = sorted().indexOf(e.dataset.k); e.classList.toggle('now', e.dataset.k === now); e.classList.toggle('past', !!step && (ran || i < runAt)); }); }

/* the picture in the middle */
function play(k) {
  const x = all.get(k); if (!x) k = k || 'globe'; if (!(now === k && !x)) $('scene').innerHTML = x ? SCENES.S[x[4]](x[5]) : SCENES.S.globe(); const world = $('scene').querySelector('.globe:not([data-on])'); if (world) { world.dataset.on = 1; GLOBE.start(world); } now = k;
  $('name').innerHTML = x ? x[2] : k === 'done' ? `<i>${SCENES.tick}</i>${P.end}` : P.globe.title; $('line').textContent = x ? x[3] : P.globe.text; mark(); const m = $('scene').querySelector('animateMotion'); if (m && !MOTION.still) setTimeout(() => m.beginElement?.(), 900);
}
/* the road: one stop for each solution picked */
function stops() { const s = sorted(); $('stops').innerHTML = s.map(k => `<button class="stn" data-k="${k}" tabindex="-1">${SCENES.icon(all.get(k)[1])}</button>`).join(''); place(); mark(); }
const X = i => { const n = picks.length; return W * (.13 + .74 * (i + 1) / (n + 1)); };
function place() { const z = Math.max(9, Math.min(W < 500 ? 34 : 44, W * .74 / (picks.length + 1) * .8)); $('road').style.setProperty('--z', z + 'px'); $('road').classList.toggle('tiny', z < 19); [...$('stops').children].forEach((e, i) => { e.style.left = X(i) + 'px'; }); }
function show(n, focus) {
  clearTimeout(timer); step = n; ran = false; runAt = -1; B.dataset.step = n; const s = P.steps[n]; $('title').textContent = s.title; $('text').textContent = s.text; $('hint').textContent = s.hint || ''; chips(); B.dataset.view = n ? 'see' : 'pick'; $('prev').hidden = !n; label();
  const b = document.querySelector('.body'); b.classList.remove('in'); void b.offsetWidth; b.classList.add('in');
  document.querySelectorAll('[data-go]').forEach((x, i) => { x.disabled = i === 1 && !picks.length; x.classList.toggle('done', i < n); i === n ? x.setAttribute('aria-current', 'step') : x.removeAttribute('aria-current'); });
  if (focus) $('title').focus({ preventScroll: true }); if (n) { token = W * .06; run(0); } else play(picks.includes(now) ? now : sorted()[0] || null);
}
/* phones open with the globe, which plays by itself and then makes way for the choices */
const INTRO = 5000;
function intro() {
  B.dataset.intro = 'wait'; if (phone.matches) B.dataset.view = 'intro'; const end = () => { if (B.dataset.intro === 'done') return; B.dataset.intro = 'done'; if (B.dataset.view === 'intro') show(0); };
  MOTION.start(() => { B.dataset.intro = 'play'; timer = setTimeout(end, INTRO); });
  MOTION.onstill = () => { if (B.dataset.view === 'intro') { clearTimeout(timer); B.dataset.intro = 'still'; timer = setTimeout(end, 3000); } };
}
/* phones show one screen at a time, and the visitor moves on with Next */
function label() { $('go').textContent = phone.matches && step && !ran ? P.next : P.steps[step].button; }
function goBack() { clearTimeout(timer); const i = ran ? picks.length - 1 : runAt - 1; ran = false; i < 0 ? show(0, true) : run(i); }
/* step 2: the payment moves from stop to stop */
function run(i) {
  clearTimeout(timer); const s = sorted(); runAt = i; if (i >= s.length) { ran = true; $('name').textContent = ''; label(); timer = setTimeout(() => play('done'), MOTION.still ? 0 : 500); return mark(); }
  label();
  mark(); timer = setTimeout(() => { play(s[i]); if (!phone.matches) timer = setTimeout(() => run(i + 1), s.length > 8 ? 3000 : 3900); }, MOTION.still || !i ? 250 : phone.matches ? 380 : 650);
}

/* payments on the road: untidy at first, calmer after every stop */
const cv = $('cv'), g = cv.getContext('2d'), dots = Array.from({ length: innerWidth < 860 ? 46 : 92 }, () => ({ t: Math.random(), y: Math.random() * 2 - 1, w: Math.random() * 6.3, v: .7 + Math.random() * .6 }));
function size() { const r = $('road').getBoundingClientRect(), z = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * z; cv.height = H * z; g.setTransform(z, 0, 0, z, 0, 0); place(); }
let last = 0;
function frame(t) {
  requestAnimationFrame(frame); if (document.hidden || !W) return; const dt = Math.min(50, t - last), n = picks.length, y = H * (W < 500 ? .46 : .42), a = W * .07, b = W * .93; last = t; g.clearRect(0, 0, W, H);
  g.lineCap = 'round'; g.lineWidth = 5; g.strokeStyle = '#dbe5fa'; g.beginPath(); g.moveTo(a, y); g.lineTo(b, y); g.stroke();
  if (step) { const goal = ran || runAt >= n ? b : runAt < 0 ? a : X(runAt); token += (goal - token) * (MOTION.still ? 1 : 1 - Math.exp(-dt / 210)); g.strokeStyle = '#0751ff'; g.beginPath(); g.moveTo(a, y); g.lineTo(token, y); g.stroke(); $('token').style.transform = `translate(${token}px,${y}px)`; }
  dots.forEach(d => {
    if (!MOTION.still && !MOTION.hold) d.t = (d.t + dt * d.v / 11000) % 1; const x = a + (b - a) * d.t; let calm = 0; for (let i = 0; i < n; i++) calm += Math.max(0, Math.min(1, (x - X(i)) / 34 + .5)); calm = n ? Math.min(1, calm / Math.min(n, 5)) : 0;
    const wild = 1 - calm, py = y + (d.y * H * .34 + Math.sin(t / 900 * d.v + d.w) * H * .07) * wild; g.globalAlpha = step ? .28 : Math.min(1, d.t * 12, (1 - d.t) * 12) * (.5 + calm * .5); g.fillStyle = calm > .66 ? '#0751ff' : calm > .3 ? '#7f7bf3' : '#b3bfda'; g.beginPath(); g.roundRect(x - 5, py - 3.2, 10, 6.4, 2); g.fill();
  }); g.globalAlpha = 1;
}

/* taps */
function toggle(k) { const on = picks.includes(k); picks = on ? picks.filter(x => x !== k) : [...picks, k]; document.querySelector('[data-go="1"]').disabled = !picks.length; stops(); play(on ? (now === k ? picks[picks.length - 1] : now) : k); }
let typed = false, was = null;
function form(open) { B.classList.toggle('form', open); $('card').inert = !open; $('main').inert = document.querySelector('header').inert = open; if (open) { was = document.activeElement; $('told').textContent = ''; if (!typed) $('need').value = picks.length ? P.form.need + sorted().map(k => all.get(k)[2]).join(', ') + '.' : ''; $('email').focus({ preventScroll: true }); } else was?.focus?.({ preventScroll: true }); }
$('need').addEventListener('input', () => { typed = $('need').value.trim() !== ''; });
document.addEventListener('click', e => {
  if (e.target.id === 'scrim') return form(false); const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.k) { if (!step && b.classList.contains('stn')) play(b.dataset.k); else if (!step) toggle(b.dataset.k); else { clearTimeout(timer); runAt = sorted().indexOf(b.dataset.k); const f = ran; play(b.dataset.k); if (f) ran = true; if (!phone.matches) timer = setTimeout(() => f ? run(picks.length) : run(runAt + 1), 4200); } }
  if (b.dataset.go) show(+b.dataset.go, true); if (b.id === 'prev') goBack(); if (b.id === 'go') step && phone.matches && !ran ? run(runAt + 1) : step ? form(true) : show(1, true); if (b.id === 'ask') form(true); if (b.id === 'back') form(false);
});
addEventListener('keydown', e => { if (e.key === 'Escape' && B.classList.contains('form')) form(false); });
$('form').addEventListener('submit', e => { e.preventDefault(); const m = $('email'), ok = m.value.trim() && m.checkValidity(); $('told').textContent = ok ? P.form.note : P.form.missing; if (!ok) m.focus(); });

phone.addEventListener('change', () => show(step));
new ResizeObserver(size).observe($('road')); size(); $('token').innerHTML = SCENES.icon('card');
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ picks, step, typed, v: [$('email').value, $('need').value] }));
const start = d => { if (d?.picks?.length) { picks = d.picks; typed = d.typed; [$('email').value, $('need').value] = d.v; stops(); show(d.step); } else { show(0); intro(); } requestAnimationFrame(frame); };
hot?.ready ? hot.ready(start) : start();
}
