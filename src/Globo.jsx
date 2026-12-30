import { useEffect, useRef } from 'react'
import P from './pontos.json'
import { ORIGEM, ROTAS } from './dados'
const R = Math.PI / 180, N = P.length / 2
const v3 = (lo, la) => [Math.cos(la * R) * Math.sin(lo * R), Math.sin(la * R), Math.cos(la * R) * Math.cos(lo * R)]
const X = new Float32Array(N * 3), S = new Float32Array(N * 3)
for (let i = 0; i < N; i++) {
  const v = v3(P[i * 2], P[i * 2 + 1]); X.set(v, i * 3)
  S.set([Math.random() * 2.6 - 1.3, Math.random() * 2.6 - 1.3, Math.random()], i * 3)
}
const slerp = (a, b, t) => {
  const w = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), s = Math.sin(w) || 1
  const k = Math.sin((1 - t) * w) / s, l = Math.sin(t * w) / s
  return [a[0] * k + b[0] * l, a[1] * k + b[1] * l, a[2] * k + b[2] * l]
}
const ease = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3)

// Pontos soltos viram o mapa-múndi; a rota acende a cada destino. Tudo em canvas 2D.
export default function Globo({ prog, idx }) {
  const cv = useRef(), id = useRef(idx); id.current = idx
  useEffect(() => {
    const c = cv.current, g = c.getContext('2d'); let raf, on = false, w, h, d
    let lo = -75, la = 8, ult = -1, t0 = 0
    const O = v3(ORIGEM.lo, ORIGEM.la)
    const size = () => { d = Math.min(devicePixelRatio || 1, 2); w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d }
    const quadro = (now) => {
      raf = on ? requestAnimationFrame(quadro) : 0
      const m = ease(prog.get() / 0.16), r = Math.min(w, h) * 0.46, cx = w / 2, cy = h / 2
      if (ult !== id.current) { ult = id.current; t0 = now }
      const a = ROTAS[ult], tl = (ORIGEM.lo + a.lo) / 2 - 8, ta = (ORIGEM.la + a.la) / 2 + 9
      lo += (tl * m + -110 * (1 - m) - lo) * 0.05; la += (ta - la) * 0.05
      const sl = Math.sin(lo * R), cl = Math.cos(lo * R), sa = Math.sin(la * R), ca = Math.cos(la * R)
      const pj = (x, y, z) => { const x1 = x * cl - z * sl, z1 = x * sl + z * cl; return [x1, y * ca - z1 * sa, y * sa + z1 * ca] }
      g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h)
      // anel: estoura forte e assenta num fio fino
      const br = 1 - m, rr = r * (0.45 + 0.55 * m) * 1.03
      const gr = g.createRadialGradient(cx, cy, rr * 0.86, cx, cy, rr * (1.06 + br * 0.4))
      gr.addColorStop(0, 'rgba(243,108,33,0)'); gr.addColorStop(0.45, `rgba(243,108,33,${0.16 + br * 0.8 * Math.min(1, prog.get() * 30)})`); gr.addColorStop(1, 'rgba(243,108,33,0)')
      g.fillStyle = gr; g.fillRect(0, 0, w, h)
      g.strokeStyle = `rgba(243,108,33,${0.45 * m})`; g.lineWidth = 1.2; g.beginPath(); g.arc(cx, cy, r * 1.03, 0, 7); g.stroke()
      const s = Math.max(1.3, r / 210)
      for (let i = 0; i < N; i++) {
        const q = pj(X[i * 3], X[i * 3 + 1], X[i * 3 + 2]); if (q[2] < 0 && m > 0.98) continue
        const x = q[0] * m + S[i * 3] * br, y = q[1] * m + S[i * 3 + 1] * br
        g.globalAlpha = q[2] < 0 ? 0.5 * br : 0.3 + 0.65 * q[2] * m + 0.4 * br * S[i * 3 + 2]
        g.fillStyle = '#e9f1f5'; g.fillRect(cx + x * r, cy - y * r, s, s)
      }
      g.globalAlpha = m
      const D = v3(a.lo, a.la), f = ease((now - t0) / 1400)
      if (m > 0.9) {
        g.strokeStyle = '#ff7a2e'; g.lineWidth = 3; g.lineCap = 'round'; g.shadowColor = '#f36c21'; g.shadowBlur = 14; g.beginPath()
        for (let k = 0; k <= 40 * f; k++) { const t = k / 40, e = 1 + 0.09 * Math.sin(Math.PI * t), u = slerp(O, D, t), q = pj(u[0] * e, u[1] * e, u[2] * e); g[k ? 'lineTo' : 'moveTo'](cx + q[0] * r, cy - q[1] * r) }
        g.stroke(); g.shadowBlur = 0
        const marca = (v, cod, nome, cor, dy) => {
          const q = pj(...v), x = cx + q[0] * r, y = cy - q[1] * r
          g.fillStyle = cor; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill()
          g.strokeStyle = cor; g.lineWidth = 1.5; g.globalAlpha = 1 - ((now / 1600) % 1); g.beginPath(); g.arc(x, y, 6 + ((now / 1600) % 1) * 18, 0, 7); g.stroke(); g.globalAlpha = 1
          g.font = '700 13px "Space Mono"'; const wd = Math.max(g.measureText(cod).width, nome.length * 6.6) + 22
          g.fillStyle = 'rgba(10,13,14,.86)'; g.beginPath(); g.roundRect(x + 14, y + dy, wd, 42, 8); g.fill()
          g.fillStyle = cor; g.fillText(cod, x + 24, y + dy + 18); g.font = '500 11.5px Archivo'; g.fillStyle = '#dfe8ec'; g.fillText(nome, x + 24, y + dy + 33)
        }
        marca(O, ORIGEM.cod, ORIGEM.nome, '#fff', 6)
        if (f > 0.85) marca(D, a.cod, a.nome, '#ff8a45', a.la < -20 ? -2 - 50 : -46)
      }
      g.globalAlpha = 1
    }
    size(); const ro = new ResizeObserver(size); ro.observe(c)
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) raf = requestAnimationFrame(quadro) }); io.observe(c)
    return () => { on = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [])
  return <canvas ref={cv} className="globo" aria-hidden="true" />
}
