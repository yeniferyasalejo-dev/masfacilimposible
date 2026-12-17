import { useEffect, useRef } from 'react'
/* Cordón 3D (Three.js): pasa de enredo a figura. `p` es un ref 0..1 (0 enredado, 1 resuelto). */
const N = 240, R = 22
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const FIG = {
  chulo: { r: .34, pts: [[-1.75, .15, 0], [-1.35, -.22, .05], [-.95, -.62, .05], [-.5, -1.02, 0], [-.1, -.72, -.05], [.45, -.02, 0], [1.05, .78, .05], [1.75, 1.7, 0]] },
  ya: { r: .17, pts: [[-2.75, .75, 0], [-2.7, .1, 0], [-2.4, -.35, 0], [-1.95, -.22, 0], [-1.62, .25, 0], [-1.5, .85, 0], [-1.52, .2, .05], [-1.55, -.7, .1], [-1.75, -1.5, .1], [-2.2, -1.75, .1], [-2.5, -1.4, .1], [-2.15, -.95, .05], [-1.4, -.6, -.2], [-.5, -.15, -.2], [.2, .45, -.15], [.6, .78, -.05], [.1, .85, .05], [-.4, .5, .1], [-.5, .0, .1], [-.2, -.38, .1], [.3, -.25, .1], [.7, .25, .1], [.92, .85, .1], [.92, .2, .15], [1.1, -.28, .1], [1.55, -.32, 0], [2.1, .05, 0], [2.6, .6, 0]] },
}
export default function Cord({ p, figura = 'chulo', tags, onReady, className = '' }) {
  const box = useRef(null)
  useEffect(() => {
    let off = false, clean = () => {}
    const el = box.current
    const boot = async () => {
      const T = await import('three')
      const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js')
      if (off) return
      const chico = window.innerWidth < 768, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches
      let gl
      try { gl = new T.WebGLRenderer({ antialias: !chico || devicePixelRatio < 2, alpha: true, powerPreference: 'high-performance' }) }
      catch { el.dataset.fallo = '1'; return }
      gl.setPixelRatio(Math.min(devicePixelRatio, chico ? 1.5 : 2))
      gl.toneMapping = T.NoToneMapping
      gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap
      el.appendChild(gl.domElement); gl.domElement.setAttribute('aria-hidden', 'true')
      const sc = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, .1, 60)
      const pm = new T.PMREMGenerator(gl); sc.environment = pm.fromScene(new RoomEnvironment(), .04).texture; sc.environmentIntensity = .42
      const key = new T.DirectionalLight('#fff6e6', 2.1); key.position.set(3.5, 6, 6); key.castShadow = true
      key.shadow.mapSize.setScalar(chico ? 1024 : 2048); Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 18 }); key.shadow.bias = -.0006; key.shadow.normalBias = .03; key.shadow.radius = 5
      const rim = new T.DirectionalLight('#5CCBF0', 1.6); rim.position.set(-5, -2, -3); sc.add(key, rim)
      const g = new T.Group(); sc.add(g)
      const mat = new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .36, clearcoat: .7, clearcoatRoughness: .25 })
      const geo = new T.BufferGeometry(), V = N * (R + 1), pos = new Float32Array(V * 3), nor = new Float32Array(V * 3), col = new Float32Array(V * 3), idx = []
      for (let i = 0; i < N - 1; i++) for (let j = 0; j < R; j++) { const a = i * (R + 1) + j, b = a + R + 1; idx.push(a, a + 1, b, b, a + 1, b + 1) }
      const stops = ['#12A5DB', '#A9E02B', '#FFAB12', '#FF5440'].map(c => new T.Color(c)), tint = t => { const x = clamp(t) * 3, i = Math.min(2, x | 0); return stops[i].clone().lerp(stops[i + 1], x - i) }
      for (let i = 0; i < N; i++) { const c = tint(i / (N - 1)); for (let j = 0; j <= R; j++) c.toArray(col, (i * (R + 1) + j) * 3) }
      geo.setIndex(idx); geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.BufferAttribute(nor, 3)); geo.setAttribute('color', new T.BufferAttribute(col, 3))
      const tubo = new T.Mesh(geo, mat); tubo.frustumCulled = false; tubo.castShadow = tubo.receiveShadow = true; g.add(tubo)
      const esf = new T.SphereGeometry(1, 24, 16), caps = [0, 1].map(k => { const m = new T.Mesh(esf, new T.MeshPhysicalMaterial({ color: tint(k), roughness: .36, clearcoat: .7, clearcoatRoughness: .25 })); g.add(m); return m })
      const F = FIG[figura], B = new T.CatmullRomCurve3(F.pts.map(a => new T.Vector3(...a)), false, 'centripetal').getSpacedPoints(N - 1)
      const C = Array.from({ length: N }, () => new T.Vector3()), tan = new T.Vector3(), prev = new T.Vector3(), n = new T.Vector3(), b = new T.Vector3(), v = new T.Vector3()
      const tau = Math.PI * 2
      let W = 1, H = 1
      const size = () => { W = el.clientWidth; H = el.clientHeight; gl.setSize(W, H, false); cam.aspect = W / H; cam.position.z = Math.max(figura === 'ya' ? 8.6 : 9.6, (figura === 'ya' ? 11.6 : 9) / cam.aspect); cam.updateProjectionMatrix() }
      size(); const ro = new ResizeObserver(size); ro.observe(el)
      const mouse = { x: 0, y: 0 }, mv = e => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1 }
      addEventListener('pointermove', mv, { passive: true })
      let vivo = true, raf = 0, q = p.current, rx = 0, ry = 0, primero = true
      const dibuja = ms => {
        const t = quieto ? 2 : ms / 1000, meta = clamp(p.current)
        q += (meta - q) * (quieto || primero ? 1 : .055)
        const grueso = .128 + (F.r - .128) * q * q
        for (let i = 0; i < N; i++) {
          const u = i / (N - 1), s = tau * u, w = t * .35, m = clamp(q * 1.7 - u * .7), e = m * m * (3 - 2 * m)
          const ax = 1.5 * Math.sin(s * 3 + .4 + w * .25) + .62 * Math.sin(s * 7 + 1), ay = 1.22 * Math.sin(s * 4 + 1.1 - w * .2) + .55 * Math.cos(s * 5 + w * .4), az = .95 * Math.cos(s * 5 + w * .3) + .45 * Math.sin(s * 3)
          const hop = Math.sin(Math.PI * e)
          C[i].set(ax + (B[i].x - ax) * e, ay + (B[i].y - ay) * e + hop * .35, az + (B[i].z - az) * e + hop * .8)
        }
        prev.set(0, 0, 1); n.set(0, 1, 0)
        for (let i = 0; i < N; i++) {
          tan.subVectors(C[Math.min(N - 1, i + 1)], C[Math.max(0, i - 1)]).normalize()
          n.addScaledVector(tan, -n.dot(tan)); if (n.lengthSq() < 1e-5) n.set(tan.y, -tan.x, .01); n.normalize(); b.crossVectors(tan, n)
          for (let j = 0; j <= R; j++) { const a = tau * j / R, c = Math.cos(a), d = Math.sin(a), k = (i * (R + 1) + j) * 3; v.set(0, 0, 0).addScaledVector(n, c).addScaledVector(b, d); v.toArray(nor, k); pos[k] = C[i].x + v.x * grueso; pos[k + 1] = C[i].y + v.y * grueso; pos[k + 2] = C[i].z + v.z * grueso }
        }
        geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true
        caps[0].position.copy(C[0]); caps[1].position.copy(C[N - 1]); caps.forEach(c => c.scale.setScalar(grueso))
        rx += (mouse.y * .28 - rx) * .05; ry += (mouse.x * .5 - ry) * .05
        g.rotation.set(rx, ry + (1 - q) * Math.sin(t * .22) * .5, 0); g.position.y = quieto ? 0 : Math.sin(t * .9) * .06
        cam.lookAt(0, 0, 0); gl.render(sc, cam)
        tags?.current?.forEach((d, i) => { if (!d) return; const c = C[Math.floor((i + .5) / tags.current.length * N)]; v.copy(c); g.localToWorld(v).project(cam)
          const w2 = d.offsetWidth / 2 + 6, x = clamp((v.x * .5 + .5) * W, w2, Math.max(w2, W - w2)), y = (-v.y * .5 + .5) * H, o = clamp(1 - q * 3.2)
          d.style.transform = `translate(${x}px,${y}px) translate(-50%,0) scale(${.7 + o * .3})`; d.style.opacity = o; d.style.zIndex = v.z < .965 ? 2 : 1 })
        if (primero) { primero = false; el.dataset.listo = '1'; onReady?.() }
      }
      const loop = ms => { if (!vivo) return; dibuja(ms); raf = requestAnimationFrame(loop) }
      const io = new IntersectionObserver(([e]) => { vivo = e.isIntersecting; cancelAnimationFrame(raf); if (vivo) raf = requestAnimationFrame(loop) }); io.observe(el)
      clean = () => { vivo = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener('pointermove', mv); geo.dispose(); gl.dispose(); gl.domElement.remove() }
    }
    // El 3D se carga cuando está cerca, sin frenar el primer pintado
    const near = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; near.disconnect(); ('requestIdleCallback' in window ? requestIdleCallback : setTimeout)(boot, { timeout: 600 }) }, { rootMargin: '600px' })
    near.observe(el)
    return () => { off = true; near.disconnect(); clean() }
  }, [])
  return <div ref={box} className={`cord ${className}`}>
    <svg className="cord-resp" viewBox="-3 -2.4 6 4.8" aria-hidden="true"><path d="M-1.7-.1-.5 1.05 1.7-1.6" /></svg>
  </div>
}
