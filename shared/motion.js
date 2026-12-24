/* Animations always play, also in battery saver or with "Remove animations" on.
   In those modes the page waits a little longer, then plays, and offers a "View without animation" link.
   Only that link shows the still version. The main button always brings the full animation back. */
window.MOTION = (() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, B = document.body, WAIT = 2000, t0 = performance.now(), later = [];
  const M = { calm, still: false, hold: calm, left: () => M.hold ? Math.max(0, WAIT - (performance.now() - t0)) : 0, start: f => M.hold ? later.push(f) : f(), onstill: null };
  const paint = () => { B.classList.toggle('motion-still', M.still); B.classList.toggle('motion-hold', M.hold); };
  const go = () => { if (!M.hold) return; M.hold = false; paint(); later.splice(0).forEach(f => f()); };
  if (calm) {
    const link = document.createElement('button'); link.id = 'calm'; link.type = 'button'; link.textContent = 'View without animation'; document.querySelector('.panel, .open').append(link); setTimeout(go, WAIT);
    document.addEventListener('click', e => {
      const b = e.target.closest('button'); if (b === link) { later.length = 0; M.hold = false; M.still = true; paint(); e.stopPropagation(); M.onstill?.(); return; }
      go(); if (b && (b.id === 'go' || b.id === 'begin')) { M.still = false; paint(); }
    }, true);
  }
  paint(); return M;
})();
