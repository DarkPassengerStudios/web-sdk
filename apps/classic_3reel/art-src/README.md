# Skull Bay Spins art sources

All the game art (symbols, backgrounds, reel frame, logo) is drawn as SVG in code:

- `symbols.cjs` – the 8 symbols (W, S, H1–H3, L1–L3)
- `scenes.cjs` – night-sea and sunset backgrounds, reel frame, logo
- `render.cjs` – renders everything to PNG with Playwright, plus a `_preview.png` contact sheet

```
node render.cjs /tmp/pirate-art
```

Copy the results into `static/assets/sprites/pirate/` (convert `bg_base.png` / `bg_free.png` to `.webp`).
To swap in an artist's images instead, keep the same file names and sizes
(symbols 256x256, `*_win` = glowing version, backgrounds 1920x1080, frame 520x520 with a 400x400 window).
