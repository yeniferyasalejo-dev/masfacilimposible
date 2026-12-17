# Más fácil, imposible

Landing del agente financiero y de compras de Tpaga. Borrador: tiene `noindex` y datos marcados con "⚠️ Validar".

## Verla en tu computador

```bash
npm install
npm run dev
```

## Generar la versión final

```bash
npm run build
```

El resultado es un solo archivo: `dist/index.html`.

## Dónde cambiar cosas

- Textos y enlaces: `src/data.js` (los botones usan `ENLACES`)
- Título, descripción y `noindex`: `prerender.mjs`
- Tarjetas del hero: `tarjetas/generar.cjs`

## Créditos

Hero: [Edge Blur Marquee Hero](https://21st.dev/@cycloto/components/edge-blur-marquee-hero), de Cycloto, licencia MIT.
