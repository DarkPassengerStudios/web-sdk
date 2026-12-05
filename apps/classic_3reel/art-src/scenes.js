const O = '#2a1608';
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
const stars = Array.from({ length: 90 }, () => `<circle cx="${(rnd() * 1920).toFixed(0)}" cy="${(rnd() * 520).toFixed(0)}" r="${(rnd() * 2.2 + 0.6).toFixed(1)}" fill="#fff" opacity="${(rnd() * 0.6 + 0.3).toFixed(2)}"/>`).join('');

const ship = (fill) => `
<g transform="translate(1420 560) scale(1.15)" fill="${fill}">
  <path d="M-170 0 L170 0 L130 70 L-140 70 Z"/>
  <path d="M-170 0 L-200 -40 L-140 -20 Z"/>
  <rect x="-8" y="-300" width="10" height="300"/><rect x="-108" y="-230" width="8" height="230"/><rect x="92" y="-220" width="8" height="220"/>
  <path d="M-3 -290 C 60 -270, 60 -190, -3 -170 Z"/><path d="M-3 -160 C 75 -140, 75 -50, -3 -30 Z"/>
  <path d="M-104 -220 C -50 -200, -50 -140, -104 -120 Z"/><path d="M-104 -110 C -44 -90, -44 -30, -104 -15 Z"/>
  <path d="M96 -210 C 146 -190, 146 -130, 96 -110 Z"/><path d="M96 -100 C 150 -80, 150 -30, 96 -15 Z"/>
  <path d="M2 -300 L40 -290 L2 -280 Z"/>
</g>`;
const island = (fill, leaf) => `
<path d="M-20 615 C 100 520, 320 520, 480 615 Z" fill="${fill}"/>
<g transform="translate(240 548)">
  <path d="M0 0 C 10 -80, 30 -160, 70 -230" stroke="${fill}" stroke-width="18" fill="none" stroke-linecap="round"/>
  ${[-160, -110, -60, -10, 40].map(a => `<path d="M70 -230 c 40 -30, 110 -20, 150 30 c -50 -20, -100 -20, -150 -30 Z" fill="${leaf}" transform="rotate(${a} 70 -230)"/>`).join('')}
</g>`;
const waves = (c1, c2, c3) => `
<rect x="0" y="600" width="1920" height="480" fill="${c1}"/>
${[0, 1, 2, 3, 4, 5].map(i => `<path d="M0 ${640 + i * 75} ${Array.from({ length: 13 }, (_, j) => `q 80 ${i % 2 ? -26 : -18} 160 0`).join(' ')} V1080 H0 Z" fill="${i % 2 ? c2 : c3}" opacity="${0.55 + i * 0.07}" transform="translate(${(i % 3) * -50} 0)"/>`).join('')}`;

const base = `
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1030"/><stop offset=".6" stop-color="#1d2b63"/><stop offset="1" stop-color="#3a4f8f"/></linearGradient>
  <radialGradient id="moon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe6"/><stop offset=".7" stop-color="#ffe9a3"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></radialGradient>
  <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
</defs>
<rect width="1920" height="1080" fill="url(#sky)"/>${stars}
<circle cx="560" cy="200" r="150" fill="url(#moon)" opacity=".5"/><circle cx="560" cy="200" r="78" fill="#fff6d5"/>
<circle cx="535" cy="185" r="12" fill="#efe1b0"/><circle cx="585" cy="225" r="16" fill="#efe1b0"/>
${ship('#0a0f24')}${island('#0a0f24', '#0a0f24')}
${waves('#13224f', '#1b3170', '#22408a')}
${[...Array(9)].map((_, i) => `<ellipse cx="560" cy="${625 + i * 50}" rx="${40 + i * 14}" ry="5" fill="#fff6d5" opacity="${0.35 - i * 0.03}"/>`).join('')}
<rect width="1920" height="1080" fill="url(#vig)"/>`;

const free = `
<defs>
  <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d1c5c"/><stop offset=".45" stop-color="#c2412d"/><stop offset=".75" stop-color="#ffa23a"/><stop offset="1" stop-color="#ffd27a"/></linearGradient>
  <radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff7cf"/><stop offset=".5" stop-color="#ffd54f" stop-opacity=".9"/><stop offset="1" stop-color="#ff8f00" stop-opacity="0"/></radialGradient>
  <radialGradient id="vig2" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2a0a00" stop-opacity=".55"/></radialGradient>
</defs>
<rect width="1920" height="1080" fill="url(#sky2)"/>
<circle cx="960" cy="600" r="330" fill="url(#sun)"/>
${[...Array(14)].map((_, i) => `<path d="M960 600 L${960 + 1400 * Math.cos(Math.PI + i * Math.PI / 13 - 0.06)} ${600 + 1400 * Math.sin(Math.PI + i * Math.PI / 13 - 0.06)} L${960 + 1400 * Math.cos(Math.PI + i * Math.PI / 13 + 0.06)} ${600 + 1400 * Math.sin(Math.PI + i * Math.PI / 13 + 0.06)} Z" fill="#fff3c4" opacity=".08"/>`).join('')}
${ship('#2b0f1e')}${island('#2b0f1e', '#2b0f1e')}
${waves('#7a2e2a', '#a8452e', '#c96a32')}
${[...Array(9)].map((_, i) => `<ellipse cx="960" cy="${625 + i * 50}" rx="${90 + i * 22}" ry="6" fill="#fff3c4" opacity="${0.45 - i * 0.04}"/>`).join('')}
<rect width="1920" height="1080" fill="url(#vig2)"/>`;

// reel frame (520x520), window 400x400 centred
const W = 520, I = 60;
const planks = [...Array(5)].map((_, i) => `<rect x="${I}" y="${I + i * 80}" width="400" height="80" fill="${i % 2 ? '#3b2414' : '#432a17'}"/><path d="M${I} ${I + i * 80} H${I + 400}" stroke="#1d1007" stroke-width="3"/>`).join('');
const frameBg = `<rect x="${I}" y="${I}" width="400" height="400" fill="#3b2414"/>${planks}<rect x="${I}" y="${I}" width="400" height="400" fill="#000" opacity=".25"/>`;
const rivet = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="url(#g)" stroke="${O}" stroke-width="3"/>`;
const corner = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-8 -8 H70 L56 14 H14 V56 L-8 70 Z" fill="url(#g)" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>${rivet(16, 16)}</g>`;
const frameEdge = `
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".45" stop-color="#ffc93c"/><stop offset="1" stop-color="#c77a12"/></linearGradient>
<linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a5652f"/><stop offset="1" stop-color="#6b3a16"/></linearGradient>
<mask id="m"><rect width="${W}" height="${W}" fill="#fff"/><rect x="${I}" y="${I}" width="400" height="400" rx="6" fill="#000"/></mask></defs>
<rect x="8" y="8" width="${W - 16}" height="${W - 16}" rx="26" fill="url(#wd)" stroke="${O}" stroke-width="8" mask="url(#m)"/>
<rect x="${I - 10}" y="${I - 10}" width="420" height="420" rx="10" fill="none" stroke="url(#g)" stroke-width="10"/>
<rect x="${I - 10}" y="${I - 10}" width="420" height="420" rx="10" fill="none" stroke="${O}" stroke-width="3" opacity=".7"/>
<rect x="${I}" y="${I}" width="400" height="400" fill="none" stroke="${O}" stroke-width="5"/>
${[1, 2].map(i => `<path d="M${I + i * 133.3} ${I} V${I + 400}" stroke="${O}" stroke-width="4" opacity=".55"/>`).join('')}
${[130, 260, 390].flatMap(v => [rivet(v, 30), rivet(v, W - 30), rivet(30, v), rivet(W - 30, v)]).join('')}
${corner(22, 22, 0)}${corner(W - 22, 22, 90)}${corner(W - 22, W - 22, 180)}${corner(22, W - 22, 270)}`;

// logo 900x360
const logo = `
<defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".5" stop-color="#ffc93c"/><stop offset="1" stop-color="#c77a12"/></linearGradient></defs>
<g transform="translate(450 70)">
  <path d="M-30 -18 L30 18 M-30 18 L30 -18" stroke="#f4efe2" stroke-width="10" stroke-linecap="round"/>
  <path d="M-22 -6 C -22 -36, 22 -36, 22 -6 C 22 8, 14 10, 13 18 L-13 18 C -14 10, -22 8, -22 -6 Z" fill="#f4efe2" stroke="${O}" stroke-width="4"/>
  <circle cx="-9" cy="-6" r="6" fill="${O}"/><circle cx="9" cy="-6" r="6" fill="${O}"/>
</g>
<text x="450" y="200" text-anchor="middle" font-family="Georgia, serif" font-weight="900" font-size="112" fill="url(#lg)" stroke="${O}" stroke-width="14" paint-order="stroke" letter-spacing="4">PIRATE'S</text>
<path d="M120 236 L780 236 L750 276 L780 316 L120 316 L150 276 Z" fill="#c62828" stroke="${O}" stroke-width="8" stroke-linejoin="round"/>
<text x="450" y="300" text-anchor="middle" font-family="Georgia, serif" font-weight="900" font-size="66" fill="#fff6d5" stroke="${O}" stroke-width="8" paint-order="stroke" letter-spacing="10">PLUNDER</text>`;

module.exports = {
  bg_base: { svg: base, w: 1920, h: 1080 },
  bg_free: { svg: free, w: 1920, h: 1080 },
  frame_bg: { svg: frameBg, w: W, h: W },
  frame_edge: { svg: frameEdge, w: W, h: W },
  logo: { svg: logo, w: 900, h: 360 },
};
