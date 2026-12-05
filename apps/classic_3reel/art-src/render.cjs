const { chromium } = require('playwright');
const fs = require('fs');
const { S } = require('./symbols.cjs');
// Usage: node render.cjs <output-folder> [symbols|scenes]
// Then copy the PNGs into static/assets/sprites/pirate (backgrounds are saved there as .webp).
const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
const svg = (inner, w = 256, h = 256) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg>`;
const glow = `<defs><radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6b0" stop-opacity=".95"/><stop offset=".55" stop-color="#ffc93c" stop-opacity=".55"/><stop offset="1" stop-color="#ff9800" stop-opacity="0"/></radialGradient></defs><circle cx="128" cy="128" r="128" fill="url(#glow)"/>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ deviceScaleFactor: 1 });
  const shoot = async (name, markup, w, h) => {
    await p.setViewportSize({ width: w, height: h });
    await p.setContent(`<html><body style="margin:0;background:transparent">${markup}</body></html>`);
    await p.screenshot({ path: `${out}/${name}.png`, omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
  };
  const only = process.argv[3];
  for (const [k, inner] of Object.entries(S)) {
    if (only && only !== 'symbols') continue;
    await shoot(`${k.toLowerCase()}`, svg(inner), 256, 256);
    // win variant: gold glow behind, symbol scaled so the glow shows around it
    await shoot(`${k.toLowerCase()}_win`, svg(glow + `<g transform="translate(128 128) scale(.92) translate(-128 -128)">${inner}</g>`), 256, 256);
  }
  if (!only || only === 'scenes') {
    const scenes = require('./scenes.cjs');
    for (const [k, v] of Object.entries(scenes)) await shoot(k, svg(v.svg, v.w, v.h), v.w, v.h);
  }
  // preview sheet
  const names = Object.keys(S).map(k => k.toLowerCase());
  await p.setViewportSize({ width: 1100, height: 600 });
  await p.setContent(`<body style="margin:0;background:#1b2440;display:flex;flex-wrap:wrap;gap:8px;padding:8px">${names.flatMap(n => [n, n + '_win']).map(n => `<img src="data:image/png;base64,${fs.readFileSync(`${out}/${n}.png`).toString('base64')}" width="128">`).join('')}</body>`);
  await p.screenshot({ path: `${out}/_preview.png` });
  await b.close();
})();
