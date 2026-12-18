# Portfolio — Xojiakbar Saydullayev

**Live → https://xojiakbar3031.github.io/portfolio-pro/**

Personal site of an **AI engineer & frontend developer**. Three languages (UZ / RU / EN),
no build step: plain HTML, CSS and vanilla JavaScript.

## Look

- Light theme with iOS system blue and a soft, slowly drifting colour wallpaper (WebGL shader,
  CSS fallback).
- Liquid glass surfaces: clear glass with bright specular edges; small surfaces refract the
  page behind them through an SVG displacement filter (Chrome / Edge).

## Scroll scenes

| Section | What happens |
|---|---|
| Agent | the agent window zooms in, then a 4-step story types into the terminal as you scroll |
| Work | pinned horizontal gallery with a project index and a progress bar |
| About | portrait zooms from a card to full screen; the bio lights up word by word |
| Services | cards stack on top of each other |
| Process | a path draws itself through the four steps |

Plus a preloader, split-letter hero title, magnetic buttons, a scroll-skewed marquee and a
footer letter wave. Everything rests under `prefers-reduced-motion`.

## Files

- `index.html`: markup and copy (Uzbek)
- `i18n.js`: Russian and English strings
- `main.js`: shader, scroll scenes, interactions, contact form (FormSubmit)
- `style.css`: tokens, liquid glass, layout
- `cv/`: CV sources (`build.py` renders the PDFs in `assets/`)

## Run locally

```bash
python -m http.server 8765
# open http://127.0.0.1:8765/
```
