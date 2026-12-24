/* The turning globe: payments appear at random between cities around the world. */
window.GLOBE = (() => {
  const R = Math.PI / 180, N = 5200, LAND = [], places = [[41, -74], [42, -88], [34, -118], [19, -99], [44, -79], [5, -74], [-23, -47], [-35, -58], [51, 0], [49, 2], [50, 9], [40, -4], [59, 18], [41, 29], [30, 31], [6, 3], [-1, 37], [-26, 28], [25, 55], [19, 73], [13, 78], [28, 77], [1, 104], [14, 101], [22, 114], [31, 121], [36, 140], [37, 127], [-34, 151], [-32, 116], [-37, 175]];
  /* land, stored as steps along an even spiral of points */
  let at = 0; [22,5,3,5,5,3,5,5,3,8,5,8,1,1,11,1,7,13,1,1,7,1,3,1,3,1,3,1,1,7,1,3,1,3,1,2,2,1,3,1,3,4,1,2,1,2,1,2,3,1,1,1,2,2,1,2,2,1,2,1,2,1,2,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,2,2,3,1,1,1,1,1,1,2,1,1,1,1,1,1,2,1,1,1,2,1,1,1,2,1,2,1,1,1,2,1,1,1,1,1,1,2,1,1,1,1,1,1,2,2,3,1,1,1,2,1,2,1,1,3,1,1,1,2,1,2,1,1,1,2,1,2,2,3,1,4,1,2,1,1,2,1,1,1,1,1,1,1,2,1,1,1,2,1,2,2,3,1,1,1,1,1,1,2,1,1,3,1,2,2,3,1,2,2,3,1,1,3,1,3,1,3,1,1,3,3,2,3,1,3,1,3,1,1,3,1,4,3,1,1,3,3,1,1,3,1,1,2,1,3,1,1,3,5,3,1,2,1,1,3,1,1,3,1,1,2,1,3,1,1,3,3,1,1,3,1,1,2,1,3,1,1,3,5,3,1,1,2,1,2,1,1,1,3,1,1,2,1,3,1,1,3,2,1,1,1,3,1,1,1,1,1,3,1,1,3,2,2,1,3,1,1,2,1,3,1,1,3,1,1,2,1,3,1,1,3,2,1,1,1,3,1,1,3,3,1,1,3,2,2,1,3,1,1,3,3,1,1,3,1,1,3,3,1,1,3,2,1,1,1,3,1,1,3,3,1,1,3,2,2,1,3,1,1,3,2,1,1,1,3,1,1,3,3,1,1,3,2,2,1,3,1,1,3,3,1,1,3,1,1,2,1,3,1,4,2,2,1,3,1,1,2,1,3,1,1,3,2,2,1,3,1,4,3,1,4,1,1,3,3,1,4,2,1,1,1,3,1,1,3,3,1,1,3,1,3,1,3,1,4,2,2,1,3,1,1,3,3,1,1,3,2,2,1,3,1,4,2,2,4,1,4,3,1,4,4,1,3,1,1,3,2,1,1,1,3,5,3,1,1,3,2,2,4,1,1,3,3,1,1,3,4,1,3,1,1,3,2,2,1,3,1,4,4,1,3,3,1,1,3,1,1,3,3,1,1,3,5,3,1,1,3,2,2,4,1,4,4,1,3,4,1,3,1,4,4,1,3,5,3,1,1,3,2,1,1,1,3,1,4,4,1,3,2,2,1,3,1,4,3,1,1,3,5,4,1,3,2,2,1,3,1,4,4,1,3,5,3,1,4,2,2,1,3,5,4,1,3,2,3,3,1,4,2,1,1,1,3,5,3,1,4,2,2,1,3,1,1,3,4,1,3,2,3,3,1,4,2,2,1,3,5,4,1,3,2,3,3,1,1,3,2,2,1,3,2,3,3,1,1,3,2,2,1,3,2,3,4,1,3,2,3,3,1,1,3,2,2,1,3,2,3,3,1,1,3,2,2,1,3,2,3,2,3,3,2,3,3,1,1,3,2,6,2,3,4,1,3,2,3,3,2,3,2,3,3,2,3,3,1,1,3,2,6,2,3,2,3,3,2,3,3,1,1,3,2,3,3,2,3,4,4,2,2,4,2,3,2,3,3,2,6,1,1,3,2,6,2,3,2,2,1,3,2,6,1,1,3,2,3,3,2,7,1,3,2,2,1,3,2,3,2,3,3,2,8,3,2,3,3,2,3,2,2,6,2,1,3,2,3,2,3,3,2,4,3,1,3,2,3,3,2,3,2,3,3,2,2,6,3,2,2,1,3,2,7,1,5,3,5,3,2,3,3,2,8,3,2,3,3,2,5,2,6,8,3,2,2,1,3,2,8,5,3,3,2,3,2,2,6,8,3,2,3,3,2,5,1,2,5,8,3,2,2,1,5,8,5,2,4,2,5,3,5,8,3,2,2,1,3,2,8,5,6,2,3,2,8,8,5,2,4,2,5,3,5,8,3,2,8,8,5,2,4,2,5,3,5,8,5,8,2,6,5,8,2,1,2,8,2,6,5,8,2,3,3,5,8,5,3,5,2,6,5,2,6,2,3,3,5,2,6,5,3,5,2,4,2,5,8,2,3,3,5,2,6,5,8,2,4,2,5,2,6,3,2,3,3,2,2,6,13,2,3,3,3,2,2,4,2,2,3,8,2,6,5,8,2,6,5,2,6,2,11,2,6,7,4,2,2,9,2,2,6,13,2,6,5,2,4,2,2,11,2,6,7,4,2,2,9,2,2,6,13,2,6,5,2,4,2,2,9,2,2,6,7,4,2,2,11,2,6,2,11,2,6,7,4,2,2,4,7,2,4,2,2,11,2,11,2,4,2,2,4,5,2,2,6,2,4,1,6,2,8,3,2,6,2,4,7,2,8,5,6,2,8,3,2,6,2,4,1,6,2,8,4,1,6,2,11,2,8,4,1,4,2,2,8,3,2,6,2,4,7,2,8,4,1,6,2,11,2,6,2,4,7,2,8,3,2,6,2,11,2,8,5,6,2,11,2,6,2,11,2,8,5,6,2,11,2,6,2,11,2,4,4,3,2,6,2,11,2,8,5,6,2,4,2,5,2,6,2,4,7,2,4,4,3,2,6,2,11,2,4,2,2,11,2,4,2,5,2,6,2,11,2,4,4,11,2,4,7,2,4,4,4,7,2,4,2,5,2,6,2,4,7,2,4,4,11,2,4,7,2,4,4,4,7,2,4,2,2,11,2,4,7,2,4,4,4,7,1,1,4,2,5,2,4,2,2,4,7,2,4,4,4,5,2,2,4,7,2,4,4,4,7,2,4,2,6,5,2,2,4,7,2,4,8,5,2,2,4,7,2,4,4,4,7,2,4,8,5,2,2,4,7,2,4,8,7,2,4,8,1,4,4,4,7,2,4,8,5,2,2,4,7,2,4,8,7,2,4,8,5,4,4,7,2,4,8,7,2,4,8,1,4,8,7,2,4,8,5,4,4,7,2,4,8,7,2,12,1,4,8,7,2,12,9,13,12,9,12,22,12,9,13,21,12,22,7,27,21,34,34,21,34,7,48,34,55,34,55,55,55].forEach(s => { at += s; const y = 1 - 2 * (at + .5) / N, r = Math.sqrt(1 - y * y), a = ((at * 137.50776) % 360 - 180) * R; LAND.push([r * Math.sin(a), y, r * Math.cos(a)]); });
  const P = places.map(p => { const r = Math.cos(p[0] * R); return [r * Math.sin(p[1] * R), Math.sin(p[0] * R), r * Math.cos(p[1] * R)]; });
  const pick = n => Math.floor(Math.random() * n);
  /* one payment: a curve between two random cities that are neither too close nor too far apart */
  function hop(t0, side) {
    let i, j, w; do { i = pick(P.length); j = pick(P.length); w = Math.acos(Math.min(1, P[i][0] * P[j][0] + P[i][1] * P[j][1] + P[i][2] * P[j][2])); } while (i === j || w < .45 || w > 1.9 || !side(P[i]) && !side(P[j]));
    return { i, j, t0, ms: 2300 + w * 900, pts: Array.from({ length: 61 }, (_, k) => { const t = k / 60, m = Math.sin((1 - t) * w) / Math.sin(w), n = Math.sin(t * w) / Math.sin(w), up = 1 + .13 * w * Math.sin(Math.PI * t); return P[i].map((v, q) => (v * m + P[j][q] * n) * up); }) };
  }
  function start(cv) {
    const g = cv.getContext('2d'), t0 = performance.now() + MOTION.left(); let hops = null;
    (function frame(now) {
      if (!cv.isConnected) return; const still = MOTION.still; const W = cv.clientWidth, H = cv.clientHeight, z = Math.min(2, devicePixelRatio || 1);
      if (cv.width !== Math.round(W * z) || cv.height !== Math.round(H * z)) { cv.width = Math.round(W * z); cv.height = Math.round(H * z); }
      g.setTransform(z, 0, 0, z, 0, 0); g.clearRect(0, 0, W, H);
      const S = Math.min(W * .44, H * .42), cx = W / 2, cy = H / 2, T = still ? 0 : Math.max(0, now - t0), turn = (still ? -110 : -112 + T / 46) * R, c = Math.cos(turn), s = Math.sin(turn), ct = Math.cos(12 * R), st = Math.sin(12 * R);
      const to = v => { const x = v[0] * c + v[2] * s, d = v[2] * c - v[0] * s; return [cx + x * S, cy - (v[1] * ct - d * st) * S, v[1] * st + d * ct]; };
      const ball = g.createRadialGradient(cx - S * .35, cy - S * .4, S * .1, cx, cy, S); ball.addColorStop(0, '#ffffff'); ball.addColorStop(1, '#dbe7ff'); g.fillStyle = ball; g.shadowColor = '#0b2a6b26'; g.shadowBlur = 34; g.shadowOffsetY = 12; g.beginPath(); g.arc(cx, cy, S, 0, 7); g.fill(); g.shadowColor = 'transparent';
      LAND.forEach(v => { const [x, y, d] = to(v); if (d < .02) return; g.globalAlpha = .28 + d * .72; g.fillStyle = '#4f82f8'; g.beginPath(); g.arc(x, y, S * .0118 * (.6 + d * .4), 0, 7); g.fill(); }); g.globalAlpha = 1;
      /* an arc is hidden only where the globe is in front of it */
      const seen = q => q[2] > 0 || Math.hypot(q[0] - cx, q[1] - cy) > S;
      const side = v => to(v)[2] > .15; hops = hops || Array.from({ length: 8 }, (_, i) => hop(i * 420 - 900, side));
      P.forEach(v => { const [x, y, d] = to(v); if (d < .03) return; g.globalAlpha = Math.min(1, d * 4); g.fillStyle = '#0751ff'; g.beginPath(); g.arc(x, y, Math.max(2.200, S * .019), 0, 7); g.fill(); }); g.globalAlpha = 1;
      hops.forEach((h, n) => {
        const p = still ? .6 : (T - h.t0) / h.ms; if (p < 0) return; if (p > 1.35) { hops[n] = hop(T + Math.random() * 500, side); return; }
        const pts = h.pts.map(to), head = Math.min(60, Math.floor(p * 60)), fade = p > 1 ? 1 - (p - 1) / .35 : 1; g.lineWidth = Math.max(1.800, S * .013); g.strokeStyle = n % 2 ? '#8250f5' : '#0751ff'; g.globalAlpha = .85 * fade; g.beginPath();
        for (let k = 1; k <= head; k++) if (seen(pts[k]) && seen(pts[k - 1])) { g.moveTo(pts[k - 1][0], pts[k - 1][1]); g.lineTo(pts[k][0], pts[k][1]); } g.stroke();
        const ring = (q, f) => { if (q[2] < .05 || f <= 0 || f >= 1) return; g.globalAlpha = 1 - f; g.strokeStyle = '#0751ff'; g.lineWidth = 2; g.beginPath(); g.arc(q[0], q[1], 4 + f * S * .1, 0, 7); g.stroke(); }; ring(pts[0], p * 3); ring(pts[60], (p - 1) / .35);
        const q = pts[head]; if (p < 1 && seen(q)) { g.globalAlpha = 1; g.fillStyle = '#0b1533'; g.beginPath(); g.roundRect(q[0] - 8, q[1] - 5.500, 16, 11, 3); g.fill(); g.fillStyle = '#fff'; g.fillRect(q[0] - 8, q[1] - 2.200, 16, 2); } g.globalAlpha = 1;
      });
      requestAnimationFrame(frame);
    })(performance.now());
  }
  return { start };
})();
