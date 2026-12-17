import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { siWhatsapp } from 'simple-icons'
export const V = ({ children }) => <span className="validar">⚠️ Validar{children ? `: ${children}` : ''}</span>
export const IcoWA = ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={siWhatsapp.path} /></svg>
/* Botón magnético con relleno que entra desde el puntero */
export function Boton({ href, onClick, children, tono = 'cian', type, ...r }) {
  const ref = useRef(null), quieto = useReducedMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 }), y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 })
  const mv = e => { const b = ref.current.getBoundingClientRect(), dx = e.clientX - b.left, dy = e.clientY - b.top
    ref.current.style.setProperty('--x', dx + 'px'); ref.current.style.setProperty('--y', dy + 'px')
    if (!quieto && e.pointerType === 'mouse') { x.set((dx - b.width / 2) * .22); y.set((dy - b.height / 2) * .3) } }
  const M = href ? motion.a : motion.button
  return <M ref={ref} href={href} type={href ? undefined : type || 'button'} onClick={onClick} onPointerMove={mv} onPointerEnter={mv} onPointerLeave={() => { x.set(0); y.set(0) }} style={{ x, y }} className={`btn btn-${tono}`} {...r}><span>{children}</span></M>
}
/* Tarjeta que se inclina en 3D con el mouse */
export function Tilt({ children, className = '', max = 9, style, ...r }) {
  const ref = useRef(null), rx = useSpring(0, { stiffness: 180, damping: 18 }), ry = useSpring(0, { stiffness: 180, damping: 18 }), quieto = useReducedMotion()
  return <motion.div ref={ref} className={`tilt ${className}`} style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100, ...style }}
    onPointerMove={e => { if (quieto || e.pointerType !== 'mouse') return; const b = ref.current.getBoundingClientRect(); ry.set(((e.clientX - b.left) / b.width - .5) * max * 2); rx.set(-((e.clientY - b.top) / b.height - .5) * max * 2) }}
    onPointerLeave={() => { rx.set(0); ry.set(0) }} {...r}>{children}</motion.div>
}
/* Título que sube palabra por palabra, de borroso a nítido */
export function Titulo({ as = 'h2', children, className = '', id }) {
  const M = motion[as]
  return <M id={id} className={className} initial="a" whileInView="b" viewport={{ once: true, margin: '-12% 0px' }} transition={{ staggerChildren: .07 }}>
    {children.split(' ').map((w, i) => <motion.span key={i} className="pal" variants={{ a: { opacity: 0, y: '.45em', filter: 'blur(10px)' }, b: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: .8, ease: [.2, .8, .2, 1] } } }}>{w}{' '}</motion.span>)}
  </M>
}
export const Sube = ({ children, d = 0, ...r }) => <motion.div initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: .8, delay: d, ease: [.2, .8, .2, 1] }} {...r}>{children}</motion.div>
