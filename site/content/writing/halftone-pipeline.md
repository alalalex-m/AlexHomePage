+++
title = "From JPEG to Halftone Portrait"
date = 2026-12-21
summary = "How a portrait becomes a 17,280-byte grayscale payload that animates as a halftone canvas without shipping a single raster image."
+++

The hero portrait is built from a single byte stream rather than a decoded image in the browser. That choice keeps the runtime dependency-free and makes the visual deterministic across devices.

## Build-time pipeline

`scripts/encode_portrait.py` reads `site/static/img/portrait.jpg`, crops it to a `5:6` ratio with a slight top bias so the head and shoulders sit naturally, resizes with Lanczos filtering to `120 x 144`, and applies a linear contrast stretch:

```python
scale = 255.0 / (240 - 50)
value = clamp(round((pixel - 50) * scale), 0, 255)
```

A feathered 1.35x local contrast boost around the face box keeps eyes, nose, and mouth legible at dot-matrix resolution instead of flattening into a single grey mass. The result is 17,280 bytes encoded as 23,040 base64 characters and written to `site/data/portrait.toml`. Zola exposes it to templates as `data.portrait.halftone_b64` alongside `cols` and `rows`, which `base.html` injects into `window.__SITE__`.

## Runtime rendering

`static/js/app.js` decodes the byte stream with `atob`, then maps each brightness `b` to a circle radius `(1 - b) * rmax` on a `500 x 600` canvas. Brightness at or above ~0.84 becomes empty space, so the white background stays clean.

On top of the static grid, the same particle buffer powers three motion states:

1. **Intro** — points begin on a 3D sphere and fly into their grid positions with eased rotation.
2. **Pointer** — hovering over the figure raises local amplitude and gently perturbs neighboring dots.
3. **Scroll** — on touch devices, a directional wavefront sweeps across the portrait.

## Reproducibility

The original JPEG stays in the repository. Re-running the encoder after replacing `portrait.jpg` regenerates `site/data/portrait.toml` exactly, so the generated data never drifts from the source photo.
