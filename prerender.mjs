// Escribe el HTML completo (contenido + SEO) dentro de dist/index.html
import { readFileSync, writeFileSync } from 'node:fs'
import { render, FAQ } from './.ssr/entry-server.js'
// Dirección donde está publicada hoy (para la vista previa al compartir). Al pasar a tpaga.co, cambiarla por esa.
const PUB = 'https://masfacilimposible.vercel.app'
const U = 'https://tpaga.co/mas-facil-imposible', T = 'Agente financiero con IA en Colombia | Más fácil, imposible'
const D = 'Más fácil, imposible es tu agente financiero con IA en Colombia. Compara CDT, créditos, seguros y SOAT, y arma el carrito del mercado. Tú siempre decides.'
const ld = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'Organization', '@id': 'https://tpaga.co/#org', name: 'Tpaga', url: 'https://tpaga.co' },
  { '@type': 'WebPage', '@id': U, url: U, name: T, description: D, inLanguage: 'es-CO', breadcrumb: { '@id': U + '#ruta' } },
  { '@type': 'Service', name: 'Más fácil, imposible', serviceType: 'Agente financiero y de compras con inteligencia artificial', provider: { '@id': 'https://tpaga.co/#org' }, areaServed: { '@type': 'Country', name: 'Colombia' }, description: D, url: U },
  { '@type': 'BreadcrumbList', '@id': U + '#ruta', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Tpaga', item: 'https://tpaga.co' }, { '@type': 'ListItem', position: 2, name: 'Más fácil, imposible', item: U }] },
  { '@type': 'FAQPage', mainEntity: FAQ.filter(f => !f.validar).map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) } ] }
const seo = `<title>${T}</title>
<meta name="description" content="${D}">
<!-- BORRADOR: quitar noindex al publicar. URL final por validar. -->
<meta name="robots" content="noindex"><link rel="canonical" href="${U}"><meta name="theme-color" content="#0B1433">
<meta property="og:type" content="website"><meta property="og:locale" content="es_CO"><meta property="og:site_name" content="Tpaga"><meta property="og:title" content="${T}"><meta property="og:description" content="${D}"><meta property="og:url" content="${PUB}/"><meta property="og:image" content="${PUB}/og-mas-facil-imposible.jpg"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="Más fácil, imposible: tu agente financiero y de compras"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='9' fill='%230B1433'/%3E%3Cpath d='M8 17l6 6L25 9' fill='none' stroke='%231FAFDB' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E">
<noscript><style>[style*="opacity"]{opacity:1!important;filter:none!important;transform:none!important}</style></noscript>
<script type="application/ld+json">${JSON.stringify(ld)}</script>`
const f = 'dist/index.html'; let h = readFileSync(f, 'utf8')
h = h.replace('<!--SEO-->', () => seo).replace('<!--APP-->', () => render()); writeFileSync(f, h)
console.log('title', T.length, 'meta', D.length, 'KB', Math.round(h.length / 1024))
