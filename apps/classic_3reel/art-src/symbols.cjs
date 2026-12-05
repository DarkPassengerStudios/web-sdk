// Cartoony pirate art, drawn as SVG. Each entry is the inner markup of a 256x256 viewBox.
const O = '#2a1608'; // outline colour
const sw = 'stroke="' + O + '" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
const gold = `<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".45" stop-color="#ffc93c"/><stop offset="1" stop-color="#c77a12"/></linearGradient>`;
const defs = (extra = '') => `<defs>${gold}${extra}</defs>`;

const S = {};

// WILD: Jolly Roger flag on a pole with a WILD banner
S.W = defs(`<linearGradient id="flag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3a46"/><stop offset="1" stop-color="#101016"/></linearGradient>`) + `
<rect x="34" y="18" width="14" height="214" rx="6" fill="#8a5a2b" ${sw}/>
<circle cx="41" cy="18" r="11" fill="url(#gold)" ${sw}/>
<path d="M48 34 C 100 20, 150 52, 226 34 C 214 80, 222 120, 228 150 C 160 168, 110 136, 48 156 Z" fill="url(#flag)" ${sw}/>
<g transform="translate(138 92)">
  <path d="M-46 -30 L46 30 M-46 30 L46 -30" stroke="#f4efe2" stroke-width="14" stroke-linecap="round"/>
  <path d="M-46 -30 L46 30 M-46 30 L46 -30" stroke="${O}" stroke-width="3" stroke-linecap="round" opacity=".35"/>
  <circle cx="-48" cy="-34" r="8" fill="#f4efe2"/><circle cx="-38" cy="-40" r="8" fill="#f4efe2"/>
  <circle cx="48" cy="-34" r="8" fill="#f4efe2"/><circle cx="38" cy="-40" r="8" fill="#f4efe2"/>
  <circle cx="-48" cy="34" r="8" fill="#f4efe2"/><circle cx="-38" cy="40" r="8" fill="#f4efe2"/>
  <circle cx="48" cy="34" r="8" fill="#f4efe2"/><circle cx="38" cy="40" r="8" fill="#f4efe2"/>
  <path d="M-30 -8 C -30 -44, 30 -44, 30 -8 C 30 8, 20 12, 18 22 L-18 22 C -20 12, -30 8, -30 -8 Z" fill="#f4efe2" stroke="${O}" stroke-width="4"/>
  <ellipse cx="-12" cy="-6" rx="8" ry="9" fill="${O}"/><ellipse cx="12" cy="-6" rx="8" ry="9" fill="${O}"/>
  <path d="M0 4 L-5 13 L5 13 Z" fill="${O}"/>
  <path d="M-10 22 V30 M0 22 V30 M10 22 V30" stroke="${O}" stroke-width="3"/>
</g>
<path d="M18 186 L238 186 L226 208 L238 230 L18 230 L30 208 Z" fill="#c62828" ${sw}/>
<text x="128" y="222" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="900" font-size="40" fill="url(#gold)" stroke="${O}" stroke-width="3" paint-order="stroke">WILD</text>`;

// SCATTER: treasure map scroll with red X
S.S = defs(`<linearGradient id="parch" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbeac0"/><stop offset="1" stop-color="#e0b874"/></linearGradient>`) + `
<path d="M40 40 L216 40 L216 196 L40 196 Z" fill="url(#parch)" ${sw}/>
<rect x="24" y="28" width="26" height="180" rx="13" fill="#c99a5b" ${sw}/>
<rect x="206" y="28" width="26" height="180" rx="13" fill="#c99a5b" ${sw}/>
<path d="M70 150 C 90 120, 70 100, 100 90 C 130 80, 120 120, 150 110 C 170 104, 160 80, 172 72" fill="none" stroke="#7a4a1e" stroke-width="5" stroke-dasharray="4 10"/>
<path d="M60 70 C 70 56, 92 60, 96 72 C 104 66, 116 76, 108 86 C 100 96, 70 94, 60 84 Z" fill="#8bc34a" stroke="#4e7a1e" stroke-width="3"/>
<path d="M156 56 L190 90 M190 56 L156 90" stroke="#d32f2f" stroke-width="12" stroke-linecap="round"/>
<path d="M156 56 L190 90 M190 56 L156 90" stroke="${O}" stroke-width="2" stroke-linecap="round" opacity=".4"/>
<g transform="translate(78 150)"><circle r="16" fill="none" stroke="#7a4a1e" stroke-width="3"/><path d="M0 -20 L5 0 L0 20 L-5 0 Z" fill="#7a4a1e"/></g>
<path d="M14 196 L242 196 L230 218 L242 240 L14 240 L26 218 Z" fill="#1565c0" ${sw}/>
<text x="128" y="231" text-anchor="middle" font-family="Georgia, serif" font-weight="900" font-size="30" fill="url(#gold)" stroke="${O}" stroke-width="3" paint-order="stroke">SCATTER</text>`;

// H1: treasure chest overflowing with gold
S.H1 = defs(`<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9743a"/><stop offset="1" stop-color="#7b4419"/></linearGradient>`) + `
<path d="M40 104 C 40 52, 216 52, 216 104 Z" fill="url(#wood)" ${sw}/>
<circle cx="92" cy="96" r="20" fill="url(#gold)" ${sw}/><circle cx="128" cy="86" r="22" fill="url(#gold)" ${sw}/><circle cx="166" cy="96" r="20" fill="url(#gold)" ${sw}/>
<path d="M112 76 L128 58 L144 76 L128 100 Z" fill="#e53935" stroke="${O}" stroke-width="4"/>
<path d="M120 72 L128 64 L132 72" fill="none" stroke="#ffcdd2" stroke-width="3"/>
<rect x="32" y="104" width="192" height="112" rx="10" fill="url(#wood)" ${sw}/>
<path d="M32 140 H224" stroke="${O}" stroke-width="3" opacity=".4"/><path d="M32 178 H224" stroke="${O}" stroke-width="3" opacity=".4"/>
<rect x="56" y="104" width="22" height="112" fill="url(#gold)" ${sw}/>
<rect x="178" y="104" width="22" height="112" fill="url(#gold)" ${sw}/>
<rect x="106" y="120" width="44" height="50" rx="8" fill="url(#gold)" ${sw}/>
<path d="M128 136 a7 7 0 1 1 0.1 0 Z M124 142 L132 142 L130 156 L126 156 Z" fill="${O}"/>`;

// H2: captain's tricorn hat with skull badge
S.H2 = defs(`<linearGradient id="hat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3f5c"/><stop offset="1" stop-color="#15172a"/></linearGradient>`) + `
<path d="M128 46 C 168 46, 196 80, 200 118 L56 118 C 60 80, 88 46, 128 46 Z" fill="url(#hat)" ${sw}/>
<path d="M14 140 C 40 98, 80 112, 128 104 C 176 112, 216 98, 242 140 C 214 176, 176 170, 128 182 C 80 170, 42 176, 14 140 Z" fill="url(#hat)" ${sw}/>
<path d="M22 140 C 46 108, 84 120, 128 112 C 172 120, 210 108, 234 140" fill="none" stroke="url(#gold)" stroke-width="10"/>
<path d="M22 140 C 46 108, 84 120, 128 112 C 172 120, 210 108, 234 140" fill="none" stroke="${O}" stroke-width="2" opacity=".5"/>
<path d="M160 52 C 200 30, 230 50, 226 86 C 210 66, 190 62, 170 72 Z" fill="#e53935" ${sw}/>
<g transform="translate(128 128)">
  <path d="M-30 -18 L30 18 M-30 18 L30 -18" stroke="#f4efe2" stroke-width="8" stroke-linecap="round"/>
  <path d="M-20 -6 C -20 -32, 20 -32, 20 -6 C 20 6, 13 8, 12 15 L-12 15 C -13 8, -20 6, -20 -6 Z" fill="#f4efe2" stroke="${O}" stroke-width="3"/>
  <circle cx="-8" cy="-6" r="5.5" fill="${O}"/><circle cx="8" cy="-6" r="5.5" fill="${O}"/>
</g>`;

// H3: parrot
S.H3 = defs(`<linearGradient id="red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a4a"/><stop offset="1" stop-color="#c41c1c"/></linearGradient>`) + `
<path d="M100 236 L112 196 L132 196 L124 240 Z" fill="#1e88e5" ${sw}/>
<path d="M140 236 L136 196 L154 196 L164 236 Z" fill="#fdd835" ${sw}/>
<path d="M88 120 C 70 170, 96 214, 140 210 C 182 206, 192 160, 172 120 Z" fill="url(#red)" ${sw}/>
<path d="M150 130 C 196 140, 210 184, 190 214 C 170 196, 150 170, 146 140 Z" fill="#43a047" ${sw}/>
<path d="M170 170 C 190 180, 196 196, 190 214" fill="none" stroke="#1e88e5" stroke-width="8"/>
<circle cx="128" cy="90" r="58" fill="url(#red)" ${sw}/>
<path d="M84 96 C 70 104, 70 132, 92 150 C 98 126, 96 110, 84 96 Z" fill="#fdd835" ${sw} stroke-width="4"/>
<ellipse cx="146" cy="76" rx="22" ry="24" fill="#fff" ${sw} stroke-width="4"/>
<circle cx="150" cy="78" r="10" fill="${O}"/><circle cx="154" cy="73" r="3.5" fill="#fff"/>
<path d="M170 92 C 214 90, 224 122, 206 150 C 200 132, 186 120, 166 122 Z" fill="#ffca28" ${sw}/>
<path d="M168 118 C 182 116, 196 124, 204 140" fill="none" stroke="${O}" stroke-width="3"/>
<path d="M104 36 C 100 16, 116 8, 124 30 C 128 10, 146 12, 140 34" fill="url(#red)" ${sw} stroke-width="5"/>`;

// L1: stack of gold coins
S.L1 = defs() + `
${[0, 1, 2, 3].map(i => `<ellipse cx="96" cy="${206 - i * 26}" rx="56" ry="18" fill="url(#gold)" ${sw}/><path d="M40 ${206 - i * 26} v-8" stroke="${O}" stroke-width="0"/>`).join('')}
${[0, 1, 2].map(i => `<ellipse cx="172" cy="${210 - i * 26}" rx="50" ry="16" fill="url(#gold)" ${sw}/>`).join('')}
<circle cx="136" cy="96" r="58" fill="url(#gold)" ${sw}/>
<circle cx="136" cy="96" r="42" fill="none" stroke="#c77a12" stroke-width="5"/>
<text x="136" y="116" text-anchor="middle" font-family="Georgia, serif" font-weight="900" font-size="56" fill="#c77a12" stroke="${O}" stroke-width="2">$</text>
<path d="M104 64 C 112 54, 124 50, 134 50" fill="none" stroke="#fffbe0" stroke-width="6" stroke-linecap="round"/>`;

// L2: rum bottle
S.L2 = defs(`<linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2e7d32"/><stop offset=".35" stop-color="#66bb6a"/><stop offset="1" stop-color="#1b5e20"/></linearGradient>`) + `
<rect x="110" y="14" width="36" height="30" rx="6" fill="#a1683a" ${sw}/>
<path d="M112 44 H144 V84 C 144 96, 186 104, 186 140 V218 C 186 230, 176 238, 164 238 H92 C 80 238, 70 230, 70 218 V140 C 70 104, 112 96, 112 84 Z" fill="url(#glass)" ${sw}/>
<rect x="78" y="140" width="100" height="62" rx="6" fill="#fbeac0" ${sw} stroke-width="4"/>
<text x="128" y="182" text-anchor="middle" font-family="Georgia, serif" font-weight="900" font-size="30" fill="#b71c1c">RUM</text>
<path d="M90 120 C 88 150, 88 190, 92 220" fill="none" stroke="#c8f7c5" stroke-width="7" stroke-linecap="round" opacity=".7"/>`;

// L3: compass
S.L3 = defs(`<radialGradient id="face" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e6d3a8"/></radialGradient>`) + `
<circle cx="128" cy="30" r="16" fill="none" stroke="url(#gold)" stroke-width="10"/>
<circle cx="128" cy="134" r="98" fill="url(#gold)" ${sw}/>
<circle cx="128" cy="134" r="76" fill="url(#face)" ${sw} stroke-width="4"/>
${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M128 64 V${a % 90 ? 74 : 80}" stroke="${O}" stroke-width="4" transform="rotate(${a} 128 134)"/>`).join('')}
<path d="M128 74 L144 134 L128 194 L112 134 Z" fill="#fff" ${sw} stroke-width="4"/>
<path d="M128 74 L144 134 L112 134 Z" fill="#d32f2f" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
<circle cx="128" cy="134" r="9" fill="url(#gold)" ${sw} stroke-width="3"/>
<text x="128" y="104" text-anchor="middle" font-family="Georgia, serif" font-weight="900" font-size="18" fill="${O}" opacity="0">N</text>`;

module.exports = { S };
