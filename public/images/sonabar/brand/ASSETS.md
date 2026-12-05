# SonaBar brand assets

This folder contains the user-supplied mascot artwork and official SonaBar logo artwork copied from the public SonaBar repository (`resources/SonaBar.svg`).

- `mascot.png` — supplied transparent PNG, 1254 × 1254. One base expression only.
- `mascot-icon.png` — transparent 512 × 512 size-optimized export of the exact supplied mascot PNG; no redraw or background was added. This is general app-icon artwork, not a packaged Windows `.ico`.
- `sonabar-logo.svg` — official waveform logo SVG, 1024 × 1024.
- `sonabar-wordmark.svg` — a website lockup pairing the official waveform geometry with the SonaBar name. The SonaBar repository currently provides a symbol, not a standalone official wordmark; this lockup is explicitly a derived convenience asset, not a source-repository original.

The website's favicon, touch icon, and web-app manifest now use resized mascot artwork. The previous logo-based icon files and their HTML references are kept/commented out temporarily. `public/images/sonabar/logo.png` remains available as the original waveform asset but is disabled in the App Icon preview while this mascot test is active. No additional mascot expressions or animation source files were supplied; Windows `.ico` packaging is not included.
