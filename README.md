# Carousel Agent Starter Kit

Starter kit generico per creare caroselli Instagram con AI, esportarli in PNG HD e condividerli facilmente.

## Struttura minima
- `README.md`: guida rapida
- `CAROUSEL_AGENT.md`: unico file da personalizzare (brand brief + system prompt + user prompt)
- `templates/carousel-template.html`: template HTML base
- `templates/carousel-sample.html`: esempio già compilato
- `scripts/export-carousel.mjs`: export automatico PNG HD + IG

## Setup
```bash
cd carousel-agent-starter-kit
npm install
npx playwright install chromium
```

## Workflow consigliato
1. Compila i placeholder in `CAROUSEL_AGENT.md`.
2. Duplica `templates/carousel-template.html` e sostituisci i placeholder testo/brand.
3. Esporta le PNG:
```bash
npm run export -- --input templates/carousel-template.html --name my-carousel
```

## Output
- HD: `output/hd/<name>-slide-XX-2160x2700.png`
- IG: `output/ig1080/<name>-slide-XX-1080x1350.png`

## Comando completo
```bash
node scripts/export-carousel.mjs \
  --input templates/carousel-template.html \
  --name my-carousel \
  --hd-width 2160 \
  --hd-height 2700 \
  --ig-width 1080 \
  --ig-height 1350
```
