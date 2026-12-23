/* Illustrations: people and turmeric, drawn once and reused at any size. */
window.ART = (() => {
  let n = 0;
  const P = {
    her: { skin: ['#c58a62', '#a96b46'], hair: '#241a1b', top: ['#1f5cf0', '#0a3cc0'], trim: '#f0ab22' },
    coach: { skin: ['#b67a55', '#98603f'], hair: '#33262a', top: ['#8a5cf0', '#6638cf'], trim: '#e9e1ff', short: 1, glass: 1 },
    head: { skin: ['#cf9870', '#b27850'], hair: '#4b4549', top: ['#22345f', '#16244a'], trim: '#ffffff', suit: 1 }
  };
  const person = (id, face) => {
    const p = P[id], k = 'a' + ++n;
    return `<svg viewBox="${face ? '98 40 204 204' : '0 0 400 460'}" aria-hidden="true"><defs><linearGradient id="${k}s" x1="0" y1="0" x2="1" y2="1"><stop offset=".3" stop-color="${p.skin[0]}"/><stop offset="1" stop-color="${p.skin[1]}"/></linearGradient><linearGradient id="${k}t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.top[0]}"/><stop offset="1" stop-color="${p.top[1]}"/></linearGradient></defs>
    ${p.short ? `<path fill="${p.hair}" d="M128 150c-8-74 32-104 74-104s82 30 74 104c-2 30 8 52 2 74-24 14-46 6-46 6h-60s-22 8-46-6c-6-22 4-44 2-74z"/>` : `<path fill="${p.hair}" d="M130 152c-10-74 30-106 71-106s81 32 71 106c-2 26-10 46-22 60H152c-12-14-20-34-22-60z"/><ellipse cx="262" cy="196" rx="27" ry="30" fill="${p.hair}"/>`}
    <path fill="url(#${k}s)" d="M174 196h54v62c0 18-54 18-54 0z"/><path fill="#00000022" d="M174 222c16 14 38 14 54 0v14c-16 14-38 14-54 0z"/>
    <path fill="url(#${k}t)" d="M34 460c4-110 32-168 98-190 18-6 34-10 42-16 10 26 44 26 54 0 8 6 24 10 42 16 66 22 94 80 98 190z"/>
    ${p.suit ? `<path fill="${p.trim}" d="M174 254l27 62 27-62 14 6-30 104h-22l-30-104z"/><path fill="${p.top[1]}" d="M160 259l-26 14 50 112 17-28zM242 259l26 14-50 112-17-28z"/>` : id === 'her' ? `<path fill="${p.trim}" d="M132 270c30 66 92 118 176 190h-72C178 408 126 346 106 284z"/><path fill="#0000001f" d="M106 284c20 62 72 124 130 176h-20C160 404 116 346 96 290z"/><path fill="none" stroke="#fff8" stroke-width="3" d="M126 276c30 66 92 124 168 184"/>` : `<path fill="${p.trim}" d="M170 256c12 34 50 34 62 0l12 5c-14 48-72 48-86 0z"/>`}
    <path fill="url(#${k}s)" d="M146 146c0-52 24-74 55-74s55 22 55 74c0 46-26 78-55 78s-55-32-55-78z"/>
    <path fill="${p.hair}" d="${p.short ? 'M142 156c-4-62 20-92 60-92s64 30 60 92c-6-34-20-54-44-62-30 22-62 20-76 62z' : 'M142 152c-2-58 22-86 59-86s61 28 59 86c-10-34-30-56-59-66-29 10-49 32-59 66z'}"/>
    <g fill="none" stroke="#2a1a16" stroke-linecap="round"><path stroke-width="3.6" d="M164 138c7-6 17-6 24-2M214 136c7-4 17-4 24 2"/><path stroke-width="3" d="M167 155c5-6 15-6 20 0M214 155c5-6 15-6 20 0"/><path stroke-width="8.400" d="M177 156.500h.1M224 156.500h.1"/><path stroke-width="2.6" opacity=".45" d="M201 156c-3 10-6 16-2 20 2 2 5 2 7 0"/><path stroke="#8a3c30" stroke-width="3.6" d="M185 194c10 9 22 9 32 0"/></g>
    ${id === 'her' ? '<g fill="#f0ab22"><circle cx="146" cy="178" r="5"/><circle cx="256" cy="178" r="5"/></g>' : ''}${p.glass ? '<g fill="#ffffff2e" stroke="#2a2140" stroke-width="3.4"><rect x="158" y="141" width="37" height="27" rx="11"/><rect x="207" y="141" width="37" height="27" rx="11"/><path fill="none" d="M195 152c4-3 8-3 12 0"/></g>' : ''}</svg>`;
  };
  const root = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 18c-4-14 12-22 30-20 12-20 32-16 32 0 22-4 48 0 50 16 2 16-22 22-46 20-6 14-26 14-30 0C16 38 4 32 0 18z" fill="#b9702a"/><path d="M8 14c10-10 24-10 36-8M66 8c12-2 26-2 36 4" stroke="#e0a05a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M30 2c-3 10-3 22 1 32M62 2c4 10 4 20 0 32M88 2c4 9 3 18-1 28" stroke="#8a4d18" stroke-width="2" fill="none" opacity=".7"/><ellipse cx="108" cy="15" rx="8" ry="12" fill="#f39a17"/><ellipse cx="108" cy="15" rx="4" ry="7" fill="#ffbe4a"/></g>`;
  const turmeric = () => {
    const k = 't' + ++n; let g = ''; for (let i = 0; i < 46; i++) { const a = i * 2.4, r = Math.sqrt(i / 46); g += `<circle cx="${(200 + Math.cos(a) * r * 88).toFixed(1)}" cy="${(104 + Math.sin(a) * r * 26 - (1 - r) * 34).toFixed(1)}" r="${1.4 + i % 3 * .6}" fill="${i % 2 ? '#ffd36a' : '#c9780c'}" opacity=".75"/>`; }
    return `<svg viewBox="0 0 400 240" aria-hidden="true"><defs><linearGradient id="${k}p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc638"/><stop offset="1" stop-color="#d9860f"/></linearGradient><linearGradient id="${k}b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5a3a"/><stop offset=".45" stop-color="#b98058"/><stop offset="1" stop-color="#6f4227"/></linearGradient></defs><ellipse cx="200" cy="218" rx="176" ry="14" fill="#0b1533" opacity=".13"/><path fill="url(#${k}p)" d="M92 118c30-28 66-88 108-92 42 4 78 64 108 92z"/><path fill="#fff" opacity=".22" d="M116 112c26-26 50-70 84-84-14 24-28 54-34 84z"/>${g}<path fill="url(#${k}b)" d="M78 112h244c0 62-52 104-122 104S78 174 78 112z"/><ellipse cx="200" cy="113" rx="122" ry="13" fill="none" stroke="#d6a27a" stroke-width="5"/>${root(12, 176, -8, .95)}${root(284, 184, 10, .92)}</svg>`;
  };
  return { person, turmeric };
})();
