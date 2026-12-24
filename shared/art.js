/* People, drawn from a few settings: skin, hair colour, hair style (bun, bob, crop), top colour, trim and collar. */
window.ART = (() => {
  let n = 0;
  const back = { bun: c => `<path fill="${c}" d="M130 152c-10-74 30-106 71-106s81 32 71 106c-2 26-10 46-22 60H152c-12-14-20-34-22-60z"/><ellipse cx="262" cy="196" rx="27" ry="30" fill="${c}"/>`, bob: c => `<path fill="${c}" d="M128 150c-8-74 32-104 74-104s82 30 74 104c-2 30 8 52 2 74-24 14-46 6-46 6h-60s-22 8-46-6c-6-22 4-44 2-74z"/>`, crop: c => `<path fill="${c}" d="M138 150c-10-68 22-98 63-98s74 30 64 98c-2 14-8 20-12 24H150c-4-4-10-10-12-24z"/>` };
  const front = { bun: 'M142 152c-2-58 22-86 59-86s61 28 59 86c-10-34-30-56-59-66-29 10-49 32-59 66z', bob: 'M142 156c-4-62 20-92 60-92s64 30 60 92c-6-34-20-54-44-62-30 22-62 20-76 62z', crop: 'M142 146c-8-60 18-92 60-92 44 0 68 32 58 92-4-24-10-36-20-44-26 6-56 4-78-6-12 12-18 28-20 50z' };
  const person = (p, face) => {
    const k = 'a' + ++n;
    return `<svg viewBox="${face ? '98 40 204 204' : '0 0 400 460'}" aria-hidden="true"><defs><linearGradient id="${k}s" x1="0" y1="0" x2="1" y2="1"><stop offset=".3" stop-color="${p.skin[0]}"/><stop offset="1" stop-color="${p.skin[1]}"/></linearGradient><linearGradient id="${k}t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.top[0]}"/><stop offset="1" stop-color="${p.top[1]}"/></linearGradient></defs>${back[p.style](p.hair)}
    <path fill="url(#${k}s)" d="M174 196h54v62c0 18-54 18-54 0z"/><path fill="#0002" d="M174 222c16 14 38 14 54 0v14c-16 14-38 14-54 0z"/>
    <path fill="url(#${k}t)" d="M34 460c4-110 32-168 98-190 18-6 34-10 42-16 10 26 44 26 54 0 8 6 24 10 42 16 66 22 94 80 98 190z"/>
    ${p.collar === 'suit' ? `<path fill="${p.trim}" d="M174 254l27 62 27-62 14 6-30 104h-22l-30-104z"/><path fill="${p.top[1]}" d="M160 259l-26 14 50 112 17-28zM242 259l26 14-50 112-17-28z"/>` : p.collar === 'shirt' ? `<path fill="${p.trim}" d="M172 252l29 34-22 26-22-50zM230 252l-29 34 22 26 22-50z"/><path stroke="#0002" stroke-width="3" d="M201 290v170"/>` : `<path fill="${p.trim}" d="M170 256c12 34 50 34 62 0l12 5c-14 48-72 48-86 0z"/>`}
    ${p.style === 'crop' ? `<g fill="${p.skin[1]}"><ellipse cx="145" cy="158" rx="9" ry="14"/><ellipse cx="257" cy="158" rx="9" ry="14"/></g>` : ''}<path fill="url(#${k}s)" d="M146 146c0-52 24-74 55-74s55 22 55 74c0 46-26 78-55 78s-55-32-55-78z"/>
    ${p.beard ? `<path fill="${p.hair}" opacity=".88" d="M147 164c4 40 28 62 54 62s50-22 54-62c-8 14-14 20-24 20-16-8-44-8-60 0-10 0-16-6-24-20z"/><path fill="${p.skin[0]}" d="M182 190c12-5 26-5 38 0-4 14-34 14-38 0z"/>` : ''}<path fill="${p.hair}" d="${front[p.style]}"/>
    <g fill="none" stroke="#2a1a16" stroke-linecap="round"><path stroke-width="${p.style === 'crop' ? 4.6 : 3.6}" d="M164 138c7-6 17-6 24-2M214 136c7-4 17-4 24 2"/><path stroke-width="3" d="M167 155c5-6 15-6 20 0M214 155c5-6 15-6 20 0"/><path stroke-width="8.400" d="M177 156.500h.1M224 156.500h.1"/><path stroke-width="2.600" opacity=".45" d="M201 156c-3 10-6 16-2 20 2 2 5 2 7 0"/><path stroke="#8a3c30" stroke-width="3.600" d="M187 194c9 8 19 8 28 0"/></g>
    ${p.glasses ? '<g fill="#ffffff2e" stroke="#2a2140" stroke-width="3.4"><rect x="158" y="141" width="37" height="27" rx="11"/><rect x="207" y="141" width="37" height="27" rx="11"/><path fill="none" d="M195 152c4-3 8-3 12 0"/></g>' : ''}</svg>`;
  };
  return { person };
})();
