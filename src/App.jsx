import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Lenis from 'lenis'
import { ArrowRight, ArrowUp, Motorbike, Car, CreditCard, Egg, Globe, Lock, Mic, Moon, Pause, Percent, Play, Plus, ShieldCheck, ShoppingCart, Shuffle, Smartphone, Check } from 'lucide-react'
import Cord from './Cord.jsx'
import EdgeBlurMarqueeHero from './components/edge-blur-marquee-hero.tsx'
import { Boton, IcoWA, Sube, Tilt, Titulo, V } from './ui.jsx'
import { CASOS, DEMOS, DIA, ENLACES, FAQ, IDEAS, PERMISOS } from './data.js'
import logo from './logo.svg?raw'

const TARJETAS = import.meta.glob('./tarjetas/*.webp', { eager: true, import: 'default', query: '?inline' })
let lenis = null
const ir = id => { const e = document.getElementById(id); if (!e) return; lenis ? lenis.scrollTo(e, { offset: -70 }) : e.scrollIntoView() }
const Logo = () => <span className="logo" dangerouslySetInnerHTML={{ __html: logo }} />

function Nav() {
  const { scrollY } = useScroll(), [oculto, setO] = useState(false), [abajo, setB] = useState(false)
  useMotionValueEvent(scrollY, 'change', v => { const a = scrollY.getPrevious() ?? 0; setO(v > a && v > 500); setB(v > 500) })
  return <motion.header className={`nav ${abajo ? 'nav-b' : ''}`} animate={{ y: oculto ? -110 : 0 }} transition={{ duration: .4, ease: [.3, .7, .2, 1] }} onFocus={() => setO(false)}>
    <a href="#inicio" className="nav-logo" aria-label="Tpaga, Más fácil, imposible. Ir al inicio"><Logo /></a>
    <nav aria-label="Principal"><a href="#formas">Cómo empezar</a><a href="#casos">Para qué sirve</a><a href="#dia">Un día con él</a><a href="#privacidad">Tus datos</a><a href="#preguntas">Preguntas</a></nav>
    <Boton href="#empezar" tono="blanco">Empezar</Boton>
  </motion.header>
}

const FILAS = [
  ['lista', 'cuotas', 'quieta', 'cdt', 'seguro'],
  ['nudo-cian', 'chulo', 'nudo-mango', 'carrito', 'nudo-lulo', 'alcancia'],
  ['soat', 'cubre', 'tasas', 'carrito-listo', 'decides'],
].map(f => f.map(n => ({ src: TARJETAS[`./tarjetas/${n}.webp`] })))

function Hero({ pedido }) {
  const reducido = useReducedMotion(), [movil, setMovil] = useState(false), [montado, setMontado] = useState(false), quieto = montado && reducido
  const [txt, setTxt] = useState(''), [res, setRes] = useState(null), [auto, setAuto] = useState(true)
  const i = useRef(0), espera = useRef(0)
  useEffect(() => { const q = matchMedia('(max-width:809px)'), f = () => setMovil(q.matches); f(); setMontado(true); q.addEventListener('change', f); return () => q.removeEventListener('change', f) }, [])
  // Demostración automática: escribe y responde
  useEffect(() => {
    if (!auto || quieto) return
    let vivo = true; const w = ms => new Promise(r => setTimeout(r, ms));
    (async () => { await w(2600)
      while (vivo) { const d = DEMOS[i.current]; setRes(null)
        for (let c = 1; c <= d.pide.length && vivo; c++) { setTxt(d.pide.slice(0, c)); await w(38) }
        await w(500); if (!vivo) return; setRes(d); await w(5600); if (!vivo) return; setTxt(''); setRes(null); i.current = (i.current + 1) % DEMOS.length; await w(1800) } })()
    return () => { vivo = false }
  }, [auto, quieto])
  const envia = t => { setAuto(false); const s = (t ?? txt).trim(); if (!s) return
    const d = DEMOS.find(x => x.pide === s)
    setRes(null); setTxt(s); clearTimeout(espera.current); espera.current = setTimeout(() => setRes(d || { r: 'Esta página es una muestra, así que todavía no respondo de verdad. Cuando salga el agente, aquí va tu respuesta.', tag: 'Demostración' }), 450) }
  useEffect(() => { if (pedido?.t) { setAuto(false); setTxt(pedido.t); ir('inicio'); const k = setTimeout(() => envia(pedido.t), 900); return () => clearTimeout(k) } }, [pedido])
  return <section id="inicio" className="hero" aria-labelledby="h1">
    <EdgeBlurMarqueeHero rowImages={FILAS} headline="Tarjetas con ejemplos de lo que le puedes pedir" repeatRows
      background="#0B1433" backdropColor="#0B1433" backdropOpacity={94} backdropBlur={12}
      backdropWidth={movil ? 100 : 64} backdropHeight={movil ? 80 : 82} backdropSoftness={movil ? 8 : 14}
      phoneCardWidth={184} phoneCardHeight={138} contentWidth={820} edgeFade={9} rainbow={60} speed={34}>
      <div className="hero-txt">
        <h1 id="h1"><span className="h1-sub">Tu agente financiero y de compras</span>{' '}<span className="h1-big"><span>Más fácil,</span> <span>imposible</span></span></h1>
        <div className="hero-zona" aria-live="polite"><AnimatePresence mode="wait" initial={false}>
          {res ? <motion.div key={res.r} className="resp" initial={{ opacity: 0, y: 24, scale: .95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, transition: { duration: .15 } }} transition={{ type: 'spring', stiffness: 200, damping: 19 }}><b>{res.tag}</b><p>{res.r}</p></motion.div>
            : <motion.p key="p" className="hero-p" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: .15 } }}>Pregúntale por tu plata o pídele el mercado. Él busca y compara; tú decides.</motion.p>}
        </AnimatePresence></div>
        <form className="pide" onSubmit={e => { e.preventDefault(); envia() }}>
          <label className="sr" htmlFor="pide">Escribe lo que necesitas</label>
          <input id="pide" value={txt} placeholder="¿Qué necesitas hoy?" autoComplete="off" onFocus={() => { if (auto) { setAuto(false); setTxt(''); setRes(null) } }} onChange={e => setTxt(e.target.value)} />
          <button type="submit" aria-label="Enviar"><ArrowUp size={22} /></button>
        </form>
        <div className="chips" role="group" aria-label="Ejemplos para probar">{DEMOS.map(d => <button key={d.chip} onClick={() => envia(d.pide)}>{d.chip}</button>)}
          {!quieto && <button className="pausa" onClick={() => setAuto(a => !a)} aria-label={auto ? 'Pausar la demostración' : 'Reproducir la demostración'}>{auto ? <Pause size={16} /> : <Play size={16} />}</button>}</div>
      </div>
    </EdgeBlurMarqueeHero>
  </section>
}

function Frase() {
  const ref = useRef(null), { scrollYProgress: s } = useScroll({ target: ref, offset: ['start .75', 'end .6'] })
  const T = 'La plata viene enredada. Una tasa por aquí, un seguro por allá, el mercado que otra vez quedó a medias. Tú solo pregúntale a tu agente. Él busca, compara y tú decides.'.split(' ')
  return <section className="frase" ref={ref} aria-label="Por qué existe">
    <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><motion.path d="M-40 90C260-40 420 260 250 330S40 190 330 150 760 420 600 540 360 480 620 380 1010 180 1000 420 860 640 1260 610" style={{ pathLength: s }} /></svg>
    <p>{T.map((w, i) => <Palabra key={i} s={s} a={i / T.length} b={(i + 1.5) / T.length} fin={i > 19}>{w}</Palabra>)}</p>
  </section>
}
function Palabra({ s, a, b, children, fin }) {
  const o = useTransform(s, [a * .9, b * .9], [.16, 1]), f = useTransform(s, [a * .9, b * .9], ['blur(5px)', 'blur(0px)'])
  return <motion.span style={{ opacity: o, filter: f }} className={fin ? 'fin' : ''}>{children} </motion.span>
}

function Formas() {
  return <section id="formas" className="formas" aria-labelledby="t-formas">
    <div className="cab"><Titulo id="t-formas">Empieza por donde te quede más fácil</Titulo><p>Tres puertas, el mismo agente. Entras por la que ya tienes abierta.</p></div>
    <div className="formas-g">
      <Sube className="f-wa"><Tilt className="forma lulo"><div><h3>WhatsApp</h3><p>Le escribes como a cualquier contacto. Las notas de voz llegan pronto.</p></div>
        <div className="voz" aria-hidden="true"><span className="voz-play"><Play size={18} fill="currentColor" /></span><span className="ondas">{Array.from({ length: 34 }, (_, i) => <i key={i} style={{ '--h': `${22 + Math.abs(Math.sin(i * 1.7) * 60 + Math.sin(i * .6) * 18)}%`, '--d': `${(i % 9) * -.13}s` }} />)}</span><small>Pronto</small></div>
        <div className="voz-r" aria-hidden="true">Agregué 3 productos a tu carrito.</div>
        <Boton href={ENLACES.whatsapp} tono="tinta"><IcoWA /> Abrir en WhatsApp</Boton></Tilt></Sube>
      <Sube className="f-web" d={.1}><Tilt className="forma cian"><div className="nave" aria-hidden="true"><span><i /><i /><i /></span><p>Compara créditos de 8 millones a 36 meses<em /></p></div>
        <div><h3>Web</h3><p>En el computador, sin instalar nada. Cómodo para comparar con calma.</p><Boton href={ENLACES.web} tono="tinta"><Globe size={18} /> Abrir en la web</Boton></div></Tilt></Sube>
      <Sube className="f-app" d={.2}><Tilt className="forma mango"><div><h3>App</h3><p>Tu plata y tu mercado, en el mismo chat.</p><Boton href={ENLACES.app} tono="tinta"><Smartphone size={18} /> Ir a la app</Boton></div>
        <div className="cel" aria-hidden="true"><b>8:00</b><span><strong>Carrito listo</strong>3 productos, $42.450.</span><span><strong>CDT a un año</strong>Tasas para comparar.</span></div></Tilt></Sube>
    </div>
    <p className="nota-v"><V>enlaces definitivos de WhatsApp, web y app</V></p>
  </section>
}

function Pieza({ m, k }) {
  const st = { left: m.x + '%', top: m.y + '%', '--r': m.r + 'deg', '--n': k }
  if (m.k === 'audio') return <span className="pz pz-audio" style={st}><Mic size={16} />{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ height: 5 + Math.abs(Math.sin(i * 1.9)) * 17 }} />)}<small>{m.t}</small></span>
  return <span className={`pz pz-${m.k}`} style={st}>{m.h && <b>{m.h}</b>}{m.t}</span>
}
function Casos() {
  const ref = useRef(null), { scrollYProgress: s } = useScroll({ target: ref, offset: ['start start', 'end end'] }), n = CASOS.length
  const [e, setE] = useState({ i: 0, ok: false })
  useMotionValueEvent(s, 'change', v => { const x = Math.min(n - .001, Math.max(0, v * n)), i = x | 0, ok = x - i > .42; setE(a => a.i === i && a.ok === ok ? a : { i, ok }) })
  const nav = useRef(null)
  useEffect(() => { const c = nav.current, b = c.children[e.i]; c.scrollTo({ left: b.offsetLeft - c.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' }) }, [e.i])
  const salta = i => { const r = ref.current, y = r.getBoundingClientRect().top + scrollY + (r.offsetHeight - innerHeight) * (i + .55) / n; lenis ? lenis.scrollTo(y) : scrollTo(0, y) }
  return <section id="casos" ref={ref} className="casos" style={{ height: `${n * 95 + 100}vh` }} aria-labelledby="t-casos">
    <div className="casos-s" style={{ background: CASOS[e.i].color }}>
      <h2 id="t-casos">Tu plata y tus compras, sin enredos</h2>
      <div ref={nav} className="casos-nav" role="group" aria-label="Elige un caso">{CASOS.map((c, i) => <button key={c.id} aria-pressed={i === e.i} onClick={() => salta(i)}>{c.nav}</button>)}</div>
      <div className="casos-e">{CASOS.map((c, i) => <article key={c.id} className={`caso ${i === e.i ? 'on' : ''} ${i === e.i && e.ok ? 'ok' : ''}`} aria-hidden={i !== e.i}>
        <div className="caso-t"><h3>{c.t}</h3><p>{c.d}</p></div>
        <div className="caso-m"><div className="lio-m">{c.lio.map((m, k) => <Pieza key={k} m={m} k={k} />)}</div>
          <div className="res-m"><h4><Check size={20} strokeWidth={3} />{c.res.h}</h4><ul>{c.res.l.map(l => <li key={l}>{l}</li>)}</ul><p>{c.res.pie}</p></div></div>
      </article>)}</div>
    </div>
  </section>
}

const ICO = { carrito: ShoppingCart, moto: Motorbike, tasa: Percent, carro: Car, huevos: Egg, luna: Moon }
function Dia() {
  const ref = useRef(null), riel = useRef(null), [ancho, setA] = useState(0), { scrollYProgress: s } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useEffect(() => { const f = () => setA(Math.max(0, riel.current.scrollWidth - innerWidth)); f(); const o = new ResizeObserver(f); o.observe(riel.current); return () => o.disconnect() }, [])
  const x = useTransform(s, [.04, .96], [0, -ancho]), hilo = useTransform(s, [0, .95], ['inset(-20px 78% -20px 0)', 'inset(-20px 0% -20px 0)'])
  const bg = useTransform(s, [0, .25, .55, .7, .735, .79, 1], ['#FFD2B0', '#BFE9F8', '#9ADDF5', '#FFA277', '#5B4596', '#1B2A63', '#0A1230'])
  const ink = useTransform(s, [0, .716, .722, 1], ['#101C45', '#101C45', '#FFFFFF', '#FFFFFF'])
  const sx = useTransform(s, [0, .76], ['4vw', '88vw']), sy = useTransform(s, [0, .38, .76], ['72vh', '7vh', '112vh']), lo = useTransform(s, [.78, .92], [0, 1]), ly = useTransform(s, [.78, 1], ['40vh', '9vh'])
  return <section id="dia" ref={ref} className="dia" aria-labelledby="t-dia"><motion.div className="dia-s" style={{ background: bg, color: ink }}>
    <motion.i className="sol" style={{ x: sx, y: sy }} aria-hidden="true" /><motion.i className="lunita" style={{ opacity: lo, y: ly }} aria-hidden="true" />
    <motion.div ref={riel} className="riel" style={{ x }}>
      <div className="dia-cab"><h2 id="t-dia">Un martes cualquiera, sin correr</h2><p>Le preguntas cuando te acuerdas. Tu agente busca, compara y te deja todo listo para decidir.</p></div>
      <motion.svg className="dia-hilo" style={{ clipPath: hilo }} viewBox="0 0 3000 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 110C200 20 330 190 560 100S820 20 1000 110 1300 190 1500 90 1850 30 2050 110 2400 180 2560 100 2850 60 3000 100" /></motion.svg>
      {DIA.map((d, i) => { const I = ICO[d.i]; return <motion.div key={d.h} className={`hora ${i % 2 ? 'baja' : ''}`} initial={{ opacity: 0, y: i % 2 ? 70 : -70, rotate: i % 2 ? 5 : -5 }} whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.5 : -1.5 }} viewport={{ amount: .3 }} transition={{ type: 'spring', stiffness: 130, damping: 16 }}>
        <p className="hora-n">{d.h}<small>{d.ap}</small></p><div className="aviso"><I size={28} strokeWidth={1.8} aria-hidden="true" /><h3>{d.t}</h3><p>{d.d}</p></div></motion.div> })}
    </motion.div></motion.div></section>
}

function Privacidad() {
  const [on, setOn] = useState({ seguro: true, credito: true, mercado: false }), IC = { seguro: ShieldCheck, credito: CreditCard, mercado: ShoppingCart }
  return <section id="privacidad" className="priv" aria-labelledby="t-priv">
    <div className="priv-t"><Titulo id="t-priv">Tú autorizas. Tú decides</Titulo><p>Tu agente usa solo los datos que cada tarea necesita. Apaga una y mira cómo se tapan.</p>
      <ul><li><Lock size={20} aria-hidden="true" /><span>No compartas tu PIN ni tus claves por chat. Si alguien te los pide en su nombre, desconfía.</span></li>
        <li><Check size={20} aria-hidden="true" /><span>Compara y arma el carrito, pero no compra ni invierte por ti. El último paso siempre es tuyo.</span></li>
        <li><Check size={20} aria-hidden="true" /><span>Antes de cotizar te dice qué datos necesita y con quién los comparte. Tú autorizas o no. <V>política de datos y texto legal (Ley 1581)</V></span></li></ul></div>
    <div className="priv-p"><div className="perm" role="group" aria-label="Permisos de ejemplo">{PERMISOS.map(q => { const I = IC[q.id]; return <button key={q.id} role="switch" aria-checked={on[q.id]} onClick={() => setOn(o => ({ ...o, [q.id]: !o[q.id] }))}><I size={24} aria-hidden="true" /><span><b>{q.n}</b>{q.d}</span><i className="sw" aria-hidden="true" /></button> })}</div>
      <div className="ve"><h3>Los datos que usaría</h3>{PERMISOS.map(q => q.ve.map(t => <p key={t} className={on[q.id] ? '' : 'tapado'}><span aria-hidden={!on[q.id]}>{t}</span>{!on[q.id] && <span className="sr">Dato oculto</span>}</p>))}<small><V>permisos reales de la app</V></small></div></div>
  </section>
}

function Resenas() {
  const R = [['guayaba', 'alguien que hizo mercado por chat'], ['cian', 'alguien que comparó un CDT'], ['lulo', 'alguien que por fin entendió su seguro'], ['mango', 'alguien que comparó créditos'], ['lila', 'alguien que averiguó su SOAT']]
  return <section className="resenas" aria-labelledby="t-res"><div className="cab"><Titulo id="t-res">Que lo cuente la gente</Titulo><p>Aquí van reseñas de verdad, con nombre y permiso. Mientras llegan, dejamos el espacio guardado.</p></div>
    <div className="marq"><div>{[0, 1].map(v => R.map(([c, t], i) => <figure key={v + '' + i} aria-hidden={v === 1} className={`res res-${c}`}><blockquote>Espacio para la historia de {t}.</blockquote><figcaption><V>reseña real</V></figcaption></figure>))}</div></div></section>
}

function Ideas({ pide }) {
  const cats = Object.keys(IDEAS), [c, setC] = useState(cats[0]), [o, setO] = useState([0, 1, 2, 3, 4]), col = ['guayaba', 'mango', 'lulo', 'cian', 'lila'], [g, setG] = useState(1)
  useEffect(() => { if (innerWidth < 900) setG(.25) }, [])
  const baraja = () => { setC(cats[(cats.indexOf(c) + 1 + Math.floor(Math.random() * (cats.length - 1))) % cats.length]); setO(a => [...a].sort(() => Math.random() - .5)) }
  return <section className="ideas" aria-labelledby="t-ideas"><div className="cab"><Titulo id="t-ideas">¿No sabes qué pedirle? Saca una carta</Titulo></div>
    <div className="cats" role="group" aria-label="Categorías">{cats.map(k => <button key={k} aria-pressed={k === c} onClick={() => setC(k)}>{k}</button>)}</div>
    <div className="mazo"><AnimatePresence mode="popLayout">{o.map((k, i) => <motion.button key={c + k} className={`carta res-${col[k]}`} style={{ zIndex: i }}
      initial={{ opacity: 0, y: 220, rotate: 0 }} whileInView={{ opacity: 1, y: Math.abs(i - 2) * 16 * (g === 1 ? 1 : 0), rotate: (i - 2) * 5 * g }} viewport={{ once: true }} exit={{ opacity: 0, y: -160, rotate: (i - 2) * 14, transition: { duration: .28, delay: i * .03 } }} whileHover={{ y: -28, rotate: 0, scale: 1.05, zIndex: 9 }} whileFocus={{ y: -28, rotate: 0, zIndex: 9 }} transition={{ type: 'spring', stiffness: 190, damping: 19, delay: i * .04 }}
      onClick={() => pide(IDEAS[c][k])}><span>{IDEAS[c][k]}</span><small>Probar <ArrowRight size={16} aria-hidden="true" /></small></motion.button>)}</AnimatePresence></div>
    <div className="centro"><Boton tono="tinta" onClick={baraja}><Shuffle size={18} /> Sorpréndeme</Boton></div></section>
}

function Preguntas() {
  const [a, setA] = useState(0)
  return <section id="preguntas" className="faq" aria-labelledby="t-faq"><div className="faq-t"><Titulo id="t-faq">Lo que todo el mundo pregunta</Titulo></div>
    <div>{FAQ.map((f, i) => <div key={f.q} className={`q ${a === i ? 'ab' : ''}`}><h3><button aria-expanded={a === i} aria-controls={`r${i}`} onClick={() => setA(a === i ? -1 : i)}>{f.q}<Plus size={22} aria-hidden="true" /></button></h3><div id={`r${i}`} className="q-r" inert={a !== i}><div><p>{f.validar && <><V />{' '}</>}{f.a}</p></div></div></div>)}</div></section>
}

function Cierre() {
  const ref = useRef(null), p = useRef(0), { scrollYProgress: s } = useScroll({ target: ref, offset: ['start .7', 'center .55'] })
  useMotionValueEvent(s, 'change', v => { p.current = v })
  return <section id="empezar" ref={ref} className="cierre" aria-labelledby="t-fin"><Cord p={p} figura="ya" className="cord-ya" />
    <div className="cierre-t"><h2 id="t-fin"><span className="sr">Ya. </span>Pídele lo primero</h2><p>El mercado, el SOAT o esa plata quieta. Empieza por lo que tengas más a la mano.</p>
      <div className="cierre-b"><Boton href={ENLACES.whatsapp}><IcoWA /> Escribirle por WhatsApp</Boton><Boton href={ENLACES.web} tono="linea"><Globe size={18} /> Usar en la web</Boton><Boton href={ENLACES.app} tono="linea"><Smartphone size={18} /> Ir a la app</Boton></div><V>enlaces y fecha de lanzamiento</V></div></section>
}
function Pie() {
  const ref = useRef(null), { scrollYProgress: s } = useScroll({ target: ref, offset: ['start end', 'end end'] }), y = useTransform(s, [0, 1], ['38%', '0%'])
  return <footer ref={ref} className="pie"><div className="pie-a"><Logo /><p>Más fácil, imposible es un agente de Tpaga. Su información es para comparar; no es una asesoría financiera.</p><nav aria-label="Pie"><a href="https://tpaga.co">tpaga.co</a><a href="https://tpaga.co/privacidad">Privacidad</a><a href="#preguntas">Preguntas</a><a href="https://instagram.com/tpaga">Instagram</a></nav></div>
    <div className="pie-g" aria-hidden="true"><motion.span style={{ y }}>imposible</motion.span></div></footer>
}

export default function App() {
  const [ped, setPed] = useState(null), [notas, setNotas] = useState(true)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis = new Lenis({ lerp: .1, anchors: { offset: -60 } }); let r; const f = t => { lenis.raf(t); r = requestAnimationFrame(f) }; r = requestAnimationFrame(f)
    return () => { cancelAnimationFrame(r); lenis.destroy(); lenis = null }
  }, [])
  return <MotionConfig reducedMotion="user"><div className={notas ? '' : 'sin-notas'}>
    <a className="salto" href="#contenido">Saltar al contenido</a><Nav />
    <main id="contenido"><Hero pedido={ped} /><Frase /><Formas /><Casos /><Dia /><Privacidad /><Resenas /><Ideas pide={t => setPed({ t, n: Date.now() })} /><Preguntas /><Cierre /></main><Pie />
    <button className="notas" onClick={() => setNotas(n => !n)}>{notas ? 'Ocultar' : 'Ver'} notas de borrador</button>
  </div></MotionConfig>
}
