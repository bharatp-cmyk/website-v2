{
const T = window.STORY, $ = i => document.getElementById(i), B = document.body, rs = n => '₹' + Math.round(n).toLocaleString('en-IN');
const tick = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';
let s = 0, auto = null, waits = [], loop = null;
const wait = (f, ms) => waits.push(setTimeout(f, ms)), stop = () => { waits.forEach(clearTimeout); waits = []; };

/* fixed words */
$('oT').textContent = T.open.title; $('oP').textContent = T.open.text; $('eT').textContent = T.end.title; $('eP').textContent = T.end.text; $('send').textContent = T.end.button; $('fq').textContent = T.end.question; $('again').textContent = T.end.back; $('fT').textContent = T.finale.title; $('fP').textContent = T.finale.text; $('fGo').textContent = T.finale.button; $('fAgain').textContent = T.finale.again; $('talk').textContent = T.ask; $('begin').textContent = T.open.button;
const M = T.moments, at = id => T.moments.findIndex(m => m.id === id), firstOf = r => M.findIndex(m => m.role === r), last = M.length - 1;
const A = window.ART, face = r => `<span class="fc">${A.person(r, 1)}</span>`;
$('roles').innerHTML = T.roles.map(r => `<button data-role="${r.id}"><i>${face(r.id)}</i><span>${r.job}<small>${r.name}</small></span></button>`).join('');

/* contour lines: a made-up landscape, drawn from smooth hills */
function contours(W, H) {
  const hills = [[.12, .1, .24, 1], [.46, .3, .2, .95], [.74, .74, .26, 1.1], [.98, .1, .2, .7], [.22, .95, .22, .8], [.62, .02, .16, .5]], nx = 100, ny = 60, g = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) g.push(hills.reduce((t, [a, b, r, h]) => t + h * Math.exp(-(((i / nx - a) * 1.6) ** 2 + (j / ny - b) ** 2) / (2 * r * r)), 0) + .04 * Math.sin(i / 6) * Math.cos(j / 5));
  const at = (i, j) => g[j * (nx + 1) + i], X = i => i / nx * W, Y = j => j / ny * H; let out = '';
  for (let l = 1; l < 15; l++) {
    const v = l * .085; let d = '';
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], p = [];
      for (let k = 0; k < 4; k++) { const a = c[k], b = c[(k + 1) % 4], A = at(...a), C = at(...b); if ((A < v) !== (C < v)) { const t = (v - A) / (C - A); p.push([X(a[0] + (b[0] - a[0]) * t), Y(a[1] + (b[1] - a[1]) * t)]); } }
      for (let k = 0; k + 1 < p.length; k += 2) d += `M${p[k].map(n => n.toFixed(1))}L${p[k + 1].map(n => n.toFixed(1))}`;
    }
    out += `<path class="ct ${l % 4 ? '' : 'k'}" d="${d}"/>`;
  }
  return out;
}
const me = [15, 58], near = [[27, 72], [31, 53]], route = (a, b, k) => `M${a[0] * 10} ${a[1] * 6}Q${(a[0] + b[0]) * 5} ${(a[1] + b[1]) * 3 + k} ${b[0] * 10} ${b[1] * 6}`;
const gl = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, who = gl('M12 11.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20.500c.4-4.200 3.300-6.500 7.500-6.500s7.100 2.300 7.500 6.500'), shop = ['M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-6h4v6', 'M4 10v10h16V10M3 10l2-6h14l2 6zM7 14h4v3H7zM14 20v-6h3.500v6', 'M3 20V9l9-5 9 5v11zM7 20v-8h10v8M7 15.500h10'].map(gl);
const main = `M150 348C190 420 230 432 270 432S290 330 310 318C420 250 560 380 660 290S760 190 820 180`;
$('trio').innerHTML = ['coach', 'her', 'head'].map(r => `<div>${A.person(r)}</div>`).join('');
const land = contours(1000, 600);
$('map').innerHTML = `<svg viewBox="0 0 1000 600" preserveAspectRatio="none">${land}${T.buyers.map((b, i) => `<path class="rt" id="r${i}" pathLength="1" d="${route(me, [b.x, b.y], i === 1 ? 60 : -60)}"/>`).join('')}<path class="rt fd" id="rs" pathLength="1" d="${main}"/></svg>
${near.map(n => `<span class="bd nb" style="left:${n[0]}%;top:${n[1]}%">${who}</span>`).join('')}<span class="bd me" style="left:${me[0]}%;top:${me[1]}%"><b></b><b></b>${face('her')}</span><span class="lb" style="left:${me[0]}%;top:${me[1]}%">Meena<small>40 kg to sell</small></span>
${T.buyers.map((b, i) => `<span class="bd" id="p${i}" style="left:${b.x}%;top:${b.y}%">${shop[i]}</span><span class="lb" style="left:${b.x}%;top:${b.y}%">${b.name}<small>${b.km} km away</small></span><span class="pr" id="c${i}" style="left:${b.x}%;top:${b.y}%"></span><span class="msgd" id="d${i}"></span>`).join('')}
<span class="van" id="van"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M2 6h12v10H2zM14 9.500h4l3.500 3.500v3H14z"/><circle cx="6.500" cy="17.500" r="2" fill="#0751ff"/><circle cx="17" cy="17.500" r="2" fill="#0751ff"/></svg></span>
<div class="split" id="split"><b>One Trip, Three Makers</b><div><i>₹1,167</i><i>₹1,167</i><i>₹1,167</i></div></div>`;
/* 20 people and offices: scattered first, then converged */
const cross = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"><path d="M7 7l10 10M17 7L7 17"/></svg>';
const dots = T.around.flatMap(([, k, l], g) => l.map((t, i) => ({ t, k, lead: i === 1 ? T.around[g][0] : '' }))), rs0 = [[9, 14], [78, 9], [31, 80], [92, 58], [22, 33], [63, 88], [88, 27], [8, 63], [47, 12], [72, 70], [13, 87], [62, 24], [91, 84], [30, 12], [27, 58], [76, 42], [46, 86], [15, 42], [64, 8], [80, 90]];
dots.forEach((d, i) => { const a = (i + .5) / 20 * 2 * Math.PI - Math.PI / 2, o = i % 2; d.a = rs0[i]; d.b = [50 + Math.cos(a) * (o ? 29 : 42), 49 + Math.sin(a) * (o ? 28 : 41)]; });
$('all').innerHTML = `<div id="ring"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${dots.map((d, i) => `<line id="l${i}" style="--k:${d.k}" x1="50" y1="50" vector-effect="non-scaling-stroke"/>`).join('')}<g class="x">${[0, 3, 5, 8, 11, 14, 16, 18].map(i => `<line vector-effect="non-scaling-stroke" x1="${rs0[i][0]}" y1="${rs0[i][1]}" x2="${rs0[(i + 7) % 20][0]}" y2="${rs0[(i + 7) % 20][1]}"/>`).join('')}</g></svg>${dots.map((d, i) => `<span class="o ${d.lead ? 'lead' : ''}" id="o${i}" style="--k:${d.k}">${d.t}</span>`).join('')}<div class="mid">${A.person('her', 1)}</div></div><h3 class="eco">${T.ecosystem}</h3>`;
let ringK = -1;
function ring(to, quick) {
  const from = ringK < 0 ? to : ringK, t0 = performance.now(), el = $('ring'); ringK = to; el.classList.toggle('in', !!to);
  (function go(t) { if (ringK !== to) return; const k = quick || from === to ? 1 : Math.min(1, Math.max(0, (t - t0) / 1400)), e = 1 - (1 - k) ** 3, v = from + (to - from) * e; dots.forEach((d, i) => { const x = d.a[0] + (d.b[0] - d.a[0]) * v, y = d.a[1] + (d.b[1] - d.a[1]) * v, o = $('o' + i), l = $('l' + i); o.style.left = x + '%'; o.style.top = y + '%'; l.setAttribute('x2', x); l.setAttribute('y2', y); }); if (k < 1) requestAnimationFrame(go); })(t0);
  dots.forEach((d, i) => { if (d.lead) $('o' + i).textContent = to && innerWidth <= 860 ? d.lead : d.t; });
}
$('exp').innerHTML = `<h3 class="big3">Experts Near Her</h3>${[['Daniel', 'Business adviser', ['Wed 3:00', 'Thu 11:00', 'Fri 2:00'], 1], ['Anita', 'Food testing', ['Fri 10:00', 'Sat 9:00']], ['Joseph', 'Machine repair', ['Thu 4:00', 'Mon 1:00']]].map(x => `<div class="ex"><span class="av">${x[0][0]}</span><span><b>${x[0]}</b><small>${x[1]}</small></span><div>${x[2].map((u, i) => `<u class="${x[3] === i ? 'pk' : ''}">${u}</u>`).join('')}</div></div>`).join('')}`;
$('label').innerHTML = `<div class="tagc"><div class="tp">${A.turmeric()}</div><h3>Turmeric Powder</h3>Net weight 250 g<br>Packed 23 Dec 2026<span class="ad"><br>Meena, North Ridge</span><span class="mis">Batch number missing</span></div><ul class="chk">${['Name and ingredients', 'Net weight', 'Packing and best-before', 'Vegetarian mark', 'Food licence number'].map(x => `<li>${tick}${x}</li>`).join('')}<li class="no">${cross}Batch number</li></ul>`;
$('item').innerHTML = `<div class="shot">${A.turmeric()}</div><div class="det"><h3 class="big3">Meena’s Turmeric Powder</h3><dl><dt>Ready to sell</dt><dd>40 kg</dd><dt>Made by</dt><dd>Meena, by hand</dd><dt>Can be sent</dt><dd>Tomorrow</dd></dl><p>Buyers will see this. They will not see her phone number until she agrees.</p></div>`;
/* the coach's map: 20 women, joining one by one */
const cw = [['Meena', 17, 60, 'Label to check'], ['Sunita', 79, 25, 'Quiet for 12 days'], ['Farida', 74, 76, 'Loan papers due'], ['Asha', 30, 22, 'Flour running short'], ...[[9, 34], [22, 42], [36, 78], [45, 14], [55, 82], [62, 17], [90, 48], [88, 78], [66, 50], [33, 58], [10, 82], [24, 84], [58, 34], [93, 14], [47, 88], [70, 36]].map(p => ['', ...p])], hub = [47, 50];
$('cmap').innerHTML = `<svg viewBox="0 0 1000 600" preserveAspectRatio="none"><g transform="translate(1000 0) scale(-1 1)">${land}</g>${cw.map((w, i) => `<path class="cl ${w[0] ? 'nd' : ''}" id="cl${i}" style="--d:${i * .09}s" pathLength="1" d="M${hub[0] * 10} ${hub[1] * 6}L${w[1] * 10} ${w[2] * 6}"/>`).join('')}</svg>${cw.map((w, i) => w[0] ? `<span class="cp nm" id="cp${i}" style="--d:${i * .09 + .25}s;left:${w[1]}%;top:${w[2]}%"><i>${i ? w[0][0] : face('her')}</i><b>${w[0]}<small>${w[3]}</small></b></span>` : `<span class="cp" style="--d:${i * .09 + .25}s;left:${w[1]}%;top:${w[2]}%"></span>`).join('')}<span class="bd me" style="left:${hub[0]}%;top:${hub[1]}%">${face('coach')}</span><span class="msgd" id="cd"></span><div class="tally"><b id="cn">4</b> need her today<br><span><b id="ct">16</b> on track</span></div>`;
/* the programme's map: 400 women around 20 coaches. 120 of them have a plan but no connection */
const hubs = [[12, 20], [28, 13], [45, 22], [62, 12], [80, 19], [92, 34], [20, 40], [37, 41], [55, 38], [72, 40], [10, 58], [28, 62], [46, 60], [64, 60], [84, 58], [16, 82], [35, 84], [53, 82], [71, 82], [90, 82]];
let dotsP = '', seen = 0; hubs.forEach(([x, y], h) => { for (let i = 0; i < 20; i++) { const a = i * 2.4 + h, r = 1.1 + Math.sqrt(i) * 1.25, t = seen % 100 < 27 ? 'z' : seen % 100 < 57 ? 'w' : 'c'; seen += 37; dotsP += `<circle class="${t}" style="--d:${(h * .07 + i * .02).toFixed(2)}s" cx="${((x + Math.cos(a) * r) * 10).toFixed(0)}" cy="${((y + Math.sin(a) * r * 1.25) * 6).toFixed(0)}" r="6"/>`; } });
$('pmap').innerHTML = `<svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">${land}${dotsP}</svg><div class="nums">${[['Agreements made', 96], ['Women helped today', 31], ['Plan steps completed', 1140]].map(n => `<div><b data-n="${n[1]}">${n[1].toLocaleString('en-IN')}</b><span>${n[0]}</span><em>+1 just now</em></div>`).join('')}</div><div class="keys"><h3>Where Women Get Stuck</h3>${[['c', 172, 'connected'], ['w', 120, 'have a plan, but no connection'], ['z', 108, 'still making a plan']].map(k => `<p><i class="${k[0]}"></i><b>${k[1]}</b> ${k[2]}</p>`).join('')}</div>`;
$('learn').innerHTML = `<div class="lib">${['Your plan', 'Pricing your product', 'Packing and labelling', 'Getting a loan', 'Drying and storage'].map((x, i) => `<p class="${i === 4 ? 'hit' : ''}">${x}</p>`).join('')}</div><div class="pg"><h3>Drying and Storage</h3><p>Dry the slices <mark>until they snap instead of bending</mark>. Let them cool fully before grinding, then <mark>seal the powder the same day</mark> and keep it off the floor.</p><p class="stamp">${tick}From an approved lesson</p></div>`;

/* phone screens */
const chat = (...m) => m.join('');
const row = (b, k, best) => `<div class="of ${best ? 'best' : ''}"><span>${b.name}<small>${b.km} km away</small></span><b>${rs(b[k])}</b></div>`;
const wave = [30, 60, 90, 50, 75, 100, 45, 80, 35, 65, 95, 40, 70, 30].map((h, i) => `<i style="--h:${h};--d:${i * -.09}s"></i>`).join('');
const women = [['Meena', 'First order leaves tomorrow'], ['Sunita', 'No activity for 12 days'], ['Farida', 'Loan papers due in 2 days'], ['Asha', 'Flour running short']];
const lot = `<div class="lot"><span><small>Ready to sell</small>Turmeric powder</span><b>40 kg</b></div>`, cardT = done => `<div class="prod"><div>${A.turmeric()}</div><p><b>Turmeric Powder</b><small>40 kg, ready tomorrow</small></p>${done ? `<em>${tick}Live</em>` : ''}</div>`;
const phone = {
  item: () => `<h3>Add a Product</h3>${cardT()}<div class="of"><span>Quantity</span><b>40 kg</b></div><div class="of"><span>Who can see it</span><b>Buyers</b></div>`,
  home: () => `<h3>Good Morning, Meena</h3>${cardT(1)}<div class="tiles late">${['Buyers', 'Finance', 'Learn', 'Experts', 'Schemes', 'My Coach'].map(x => `<span>${x}</span>`).join('')}</div>`,
  offers: () => `<h3>3 Buyers Answered</h3>${[...T.buyers].sort((a, b) => b.alone - a.alone).map((b, i) => row(b, 'alone', !i)).join('')}<small>What you keep after transport</small>`,
  share: () => `<h3>You Keep</h3><div class="sum" id="sum">₹10,700</div><div class="of best"><span>City wholesaler<small>Your part of transport, ₹1,167</small></span></div><div class="okk late">${tick}Agreed with the buyer</div>`,
  ask: () => `<div class="pic">${A.turmeric()}</div><div class="m me"><div class="voice">${wave}<b>0:06</b></div></div><div class="m late play">Dry the slices until they snap. Cool, grind and seal the same day.<div class="voice">${wave}<b>Reading aloud</b></div></div>`,
  adviser: () => `<h3>Adviser Booked</h3><div class="of done"><span>Daniel, business adviser<small>Thursday, 11:00</small></span></div><div class="of late"><span>Training saved<small>Packing and labelling, starts Monday</small></span></div>`,
  list: () => `<h3>4 Need You Today</h3>${women.map((w, i) => `<div class="of ${i ? '' : 'best'}"><span>${w[0]}<small>${w[1]}</small></span></div>`).join('')}`,
  label: () => `<h3>Meena’s Label</h3><div class="m">Is my label right? I want to print it today.</div><div class="m me draft late">Nearly there. Please add the batch number.</div>`,
  helped: () => `<h3>3 Need You Today</h3><div class="of done"><span>Meena<small>Helped. Ready for tomorrow</small></span></div>${women.slice(1).map(w => `<div class="of"><span>${w[0]}<small>${w[1]}</small></span></div>`).join('')}`,
  results: () => `<h3>Today’s Results</h3>${[['Agreements', 97], ['Women helped', 32], ['Plan steps', '1,141']].map(x => `<div class="of"><span>${x[0]}<small>+1 just now</small></span><b>${x[1]}</b></div>`).join('')}<small>Names stay hidden unless she agrees.</small>`,
  gap: () => `<h3>The Biggest Gap</h3><div class="sum">120</div><div>women have a plan, but no buyer, lender or supplier yet.</div>`
};
const web = { item: ['item', 'Product Page', 'What buyers will see'], home: ['all', 'Her Ecosystem', 'What the platform does'], offers: ['map', 'Buyers Near Her', 'What the network does'], share: ['map', 'One Shared Trip', 'What the network does'], ask: ['learn', 'Lesson Library', 'What the assistant uses'], adviser: ['exp', 'Experts', 'What the network does'], list: ['cmap', 'Rekha’s Women', 'What her coach sees'], label: ['label', 'Label Check', 'What her coach sees'], helped: ['cmap', 'Rekha’s Women', 'What her coach sees'], results: ['pmap', 'The Whole Programme', 'What the programme head sees'], gap: ['pmap', 'The Whole Programme', 'What the programme head sees'] };
const busyFor = { item: 1100, home: 2300, offers: 2800, share: 2600, ask: 2600, adviser: 1700, list: 2700, label: 1700, helped: 2200, results: 3000, gap: 1500 };
function count(el, a, b, f, ms = 1100) { const t0 = performance.now(), my = s; (function go(t) { if (my !== s && B.dataset.mode !== 'open') return; const k = Math.min(1, Math.max(0, (t - t0) / ms)), e = 1 - (1 - k) ** 3; el.textContent = f(a + (b - a) * e); if (k < 1) requestAnimationFrame(go); })(t0); }

/* one moment in the story: phone and web screen change together */
function draw(n) {
  const m = M[n], k = m.id, L = T.roles.find(r => r.id === m.role); stop(); s = n; B.dataset.k = k;
  document.querySelectorAll('[data-role]').forEach(b => { const r = b.dataset.role, f = firstOf(r), c = M.filter(x => x.role === r).length - 1; b.setAttribute('aria-pressed', r === m.role); b.querySelector('i').style.setProperty('--p', Math.max(0, Math.min(1, (n - f) / c)) * 100 + '%'); });
  if (k === 'finale') { B.dataset.v = 'fin'; setAuto(false); speak(`${T.finale.title} ${T.finale.text}`); return; }
  const tell = T.tell[k === 'intro' ? m.role : k]; B.dataset.v = tell ? (k === 'intro' ? 'phone' : 'full') : 'run';
  if (tell) {
    $('intro').innerHTML = `${k === 'intro' && m.role !== 'her' ? face(m.role) : ''}<h2>${tell.title}</h2><p>${tell.text}</p><p class="then">${tell.then}</p>${tell.go ? `<button class="go" data-next>${tell.go}</button>` : ''}`; speak(`${tell.title}. ${tell.text} ${tell.then}`);
    if (k !== 'intro') { $('art').innerHTML = `<div class="who">${A.person('her')}</div><div class="tur">${A.turmeric()}</div>${(tell.doubts || []).map((d, i) => `<span class="q q${i}">${d}</span>`).join('')}`; if (auto) wait(next, voice ? 11000 : 7000); return; }
    $('lock').className = 'lock'; $('lock').setAttribute('aria-label', 'Open the app'); $('lock').innerHTML = `<span class="clk">9:41</span><span class="day">Wednesday, 23 December</span>${tell.alert ? `<span class="al">${face(tell.alert[2])}<span><b>${tell.alert[0]}</b>${tell.alert[1]}</span></span>` : `<span class="app"><i>${shop[0].replace('<svg', '<svg fill="none" stroke="currentColor" stroke-width="1.700" stroke-linejoin="round"')}</i>My Business</span>`}`;
    const h = voice ? 9500 : 5200; wait(() => $('lock').classList.add('hit'), h); wait(next, h + 550); return;
  }
  /* phones show one screen at a time: first what happened, then her phone. Her first listing starts on the phone. */
  const small = innerWidth <= 860; B.dataset.m = small && k !== 'item' ? 'see' : 'do'; $('nxT').textContent = m.note; $('seen').textContent = T.next;
  $('own').innerHTML = `${face(m.role)}<q>${m.me}</q>`; $('ph').innerHTML = phone[k]();
  const busy = busyFor[k], y = $('say'); y.classList.add('wait'); $('sayT').textContent = m.note; $('tap').textContent = m.tap || ''; $('tap').hidden = !m.tap; $('tap').disabled = true; wait(() => { $('tap').disabled = false; y.classList.remove('wait'); speak(m.note); if (B.dataset.mode === 'run' && document.activeElement === B) $('tap').focus({ preventScroll: true }); }, busy);
  const [sc, t1, t2] = web[k]; document.querySelectorAll('.sc').forEach(e => e.classList.toggle('on', e.id === sc)); $('wt').textContent = innerWidth <= 860 && k === 'home' ? T.ecosystem : t1; $('wr').textContent = innerWidth <= 860 ? '' : t2;
  if (k === 'home') { ring(0, true); wait(() => ring(1), 700); } else ring(1, true);
  const best = k === 'offers' ? 1 : 2, on = k === 'offers' || k === 'share'; $('map').classList.toggle('ping', k === 'offers');
  T.buyers.forEach((x, i) => {
    const r = $('r' + i), p = $('p' + i), c = $('c' + i), d = $('d' + i); d.getAnimations().forEach(a => a.cancel());
    r.classList.toggle('go', on); r.classList.toggle('dim', k === 'share');
    if (k === 'offers') { /* the request goes out, then each offer comes back */
      c.textContent = rs(x.alone); c.classList.remove('on', 'best'); p.classList.remove('hot'); r.classList.remove('best'); d.classList.remove('bk'); along(d, r, 850, 350);
      wait(() => { d.classList.add('bk'); along(d, r, 750, 0, true); c.classList.add('on'); }, 1350 + i * 220); wait(() => { const w = i === best; c.classList.toggle('best', w); p.classList.toggle('hot', w); r.classList.toggle('best', w); }, 2350);
    } else { r.classList.remove('best'); p.classList.toggle('hot', on && i === best); c.classList.toggle('best', on && i === best); c.classList.toggle('on', on); if (k === 'share') count(c, x.alone, x.shared, rs); }
  });
  const sh = k === 'share', v = $('van'); $('rs').classList.toggle('go', sh); document.querySelectorAll('.nb').forEach(x => x.classList.toggle('on', sh)); $('split').classList.toggle('on', sh);
  v.getAnimations().forEach(a => a.cancel()); if (sh) { along(v, $('rs'), 2200, 0, false, true); count($('sum'), 10700, 12433, rs, 1300); }
  $('cp0').classList.remove('ok'); $('cl0').classList.remove('ok'); $('cp1').classList.toggle('nx', false); $('cp0').querySelector('small').textContent = 'Label to check'; $('cn').textContent = 4; $('ct').textContent = 16; $('cmap').classList.toggle('still', k === 'helped'); $('cd').getAnimations().forEach(a => a.cancel());
  if (k === 'helped') { along($('cd'), $('cl0'), 1000, 300); wait(() => { $('cp0').classList.add('ok'); $('cl0').classList.add('ok'); $('cp0').querySelector('small').textContent = 'Helped'; $('cp1').classList.add('nx'); $('cn').textContent = 3; $('ct').textContent = 17; }, 1350); }
  $('pmap').classList.toggle('stuck', k === 'gap');
  document.querySelectorAll('[data-n]').forEach(e => { const q = +e.dataset.n; e.textContent = q.toLocaleString('en-IN'); if (k === 'results') wait(() => { e.textContent = (q + 1).toLocaleString('en-IN'); }, 2300); });
  if (!m.tap && B.dataset.mode === 'run' && !small) wait(next, busy + (voice ? 9000 : 6500)); /* the last moment moves on by itself */
  else if (auto && B.dataset.mode === 'run') wait(next, busy + (voice ? 7000 : 3800));
}
/* the story can be heard as well as read */
let voice = false;
function speak(t) { if (!('speechSynthesis' in window)) return; speechSynthesis.cancel(); if (!voice || B.dataset.mode !== 'run') return; const u = new SpeechSynthesisUtterance(t); u.lang = 'en-IN'; u.rate = .95; speechSynthesis.speak(u); }
if (!('speechSynthesis' in window)) $('voice').hidden = true;
/* moves a marker along a route, whatever size the map is */
function along(el, path, ms, delay = 0, back, stay) {
  const L = path.getTotalLength(), f = Array.from({ length: 41 }, (_, i) => { const q = path.getPointAtLength(L * (back ? 40 - i : i) / 40); return { left: q.x / 10 + '%', top: q.y / 6 + '%', opacity: i && (stay || i < 40) ? 1 : 0 }; });
  el.animate(f, { duration: MOTION.still || MOTION.hold ? 1 : ms, delay, easing: 'ease-in-out', fill: stay ? 'forwards' : 'none' });
}
function mode(m) { B.dataset.mode = m; clearInterval(loop); $('win').inert = m === 'open'; $('stage').inert = m !== 'run'; $('open').inert = m !== 'open'; $('end').inert = m !== 'end'; $('fin').inert = m !== 'run'; }
function opening() { setAuto(false); mode('open'); speak(''); let i = 0; const L = ['offers', 'share', 'home'].map(at); draw(L[0]); const turn = () => { if (!document.hidden) draw(L[++i % 3]); }, first = MOTION.hold; MOTION.start(() => { if (B.dataset.mode !== 'open') return; if (first) turn(); loop = setInterval(turn, 5000); }); }
MOTION.onstill = () => { clearInterval(loop); if (B.dataset.mode === 'open') draw(at('share')); };
function begin() { mode('run'); draw(0); }
function finish() { if (B.dataset.mode === 'open') draw(last); stop(); speak(''); mode('end'); $('told').textContent = ''; $('fask').focus({ preventScroll: true }); }
function next() { s < last ? draw(s + 1) : finish(); }
function setAuto(on) { auto = on; $('auto').textContent = on ? 'Pause' : 'Play It for Me'; }

document.addEventListener('click', e => {
  if (B.dataset.mode === 'open') { const r = $('win').getBoundingClientRect(); if (!e.target.closest('header,.open') && e.clientX > r.left && e.clientY > r.top && e.clientY < r.bottom) return begin(); } else if (e.target.id === 'scrim') return opening();
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'begin') begin(); if (b.id === 'close') { opening(); $('begin').focus({ preventScroll: true }); } if (b.id === 'lock' || 'next' in b.dataset) next();
  if (b.id === 'voice') { voice = !voice; b.setAttribute('aria-pressed', voice); const m = M[s], t = T.tell[m.id === 'intro' ? m.role : m.id]; speak(t ? `${t.title}. ${t.text} ${t.then}` : m.note); }
  if (b.id === 'tap') { setAuto(false); next(); } if (b.id === 'seen') { if (!M[s].tap) next(); else { B.dataset.m = 'do'; $('tap').focus({ preventScroll: true }); } }
  if (b.dataset.role) { setAuto(false); draw(firstOf(b.dataset.role)); }
  if (b.id === 'talk') finish(); if (b.id === 'fAgain') begin(); if (b.id === 'fGo') finish(); if (b.id === 'again') { mode('run'); draw(last); }
  if (b.id === 'auto') { setAuto(!auto); if (auto) (M[s].note ? next() : draw(s)); else draw(s); }
});
addEventListener('keydown', e => { if (e.key === 'Escape' && B.dataset.mode !== 'open') { opening(); $('begin').focus({ preventScroll: true }); } });
$('form').addEventListener('submit', e => { e.preventDefault(); const m = $('femail'), p = $('fphone'), t = $('told'); if (!(m.value.trim() && m.checkValidity()) && p.value.replace(/\D/g, '').length < 7) { t.textContent = 'Please add an email or phone number so we can reply.'; return m.focus(); } t.textContent = T.end.note; });

const ids = ['fask', 'fname', 'forg', 'femail', 'fphone'], hot = window.claude?.hot;
hot?.snapshot?.(() => ({ v: ids.map(i => $(i).value), m: B.dataset.mode, s }));
const start = d => { setAuto(false); d?.v?.forEach((v, i) => $(ids[i]).value = v); if (d?.m === 'run') { mode('run'); draw(d.s); } else if (d?.m === 'end') { draw(last); finish(); } else opening(); };
hot?.ready ? hot.ready(start) : start();
}
