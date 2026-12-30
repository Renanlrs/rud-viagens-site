import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react'
import qrcode from 'qrcode-generator'
import Globo from './Globo'
import { BILHETES, DESTINOS, ESTILOS, HERO, img, LOGO, OPCOES, ORIGEM, PASSOS, RITMO, ROTAS, vid, zap } from './dados'

const useTela = () => {
  const [t, s] = useState([innerWidth, innerHeight])
  useEffect(() => { const f = () => s([innerWidth, innerHeight]); addEventListener('resize', f); return () => removeEventListener('resize', f) }, [])
  return t
}
const useTrecho = (ref, offset = ['start start', 'end end']) => useScroll({ target: ref, offset }).scrollYProgress
const Seta = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
const Aviao = ({ s = 22 }) => <svg viewBox="-32 -30 64 64" width={s} height={s} fill="currentColor" aria-hidden="true"><path d="M0-27c4 0 5 5 5 9v11l25 15v7L5 8v13l8 6v5L0 28l-13 4v-5l8-6V8l-25 7V8L-5-7v-11c0-4 1-9 5-9z" /></svg>
const Zap = ({ s = 28 }) => <svg viewBox="0 0 24 24" width={s} height={s} fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3-.4-4.300-1.200l-.3-.2-3 .8.8-3-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.600-6.100c-.3-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.700-1.300.1-.2 0-.3 0-.4l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300c-.2.300-.9.900-.9 2.200s1 2.600 1.100 2.700c.1.200 1.900 2.900 4.600 4 1.700.7 2.400.8 3.200.700.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.100-.3-.200-.500-.3z" /></svg>

/* vídeo mudo que só roda quando está na tela */
function Video({ n, className, ...r }) {
  const el = useRef()
  useEffect(() => {
    const v = el.current, parado = matchMedia('(prefers-reduced-motion:reduce)').matches
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !parado) v.play().catch(() => {}); else v.pause() }); io.observe(v); return () => io.disconnect()
  }, [])
  return <video ref={el} className={className} src={vid(n)} poster={img(`v-${n}`)} muted loop playsInline preload="metadata" {...r} />
}

/* título que sobe de trás de uma máscara */
const Titulo = ({ a, b, className = '', quebra }) => (
  <motion.h2 className={`tit ${className}`} initial="o" whileInView="v" viewport={{ once: true, amount: 0.4 }} transition={{ staggerChildren: 0.05 }}>
    {[...a.split(' ').map((p) => [p, 0]), ...(b ? b.split(' ').map((p) => [p, 1]) : [])].map(([p, i], k, l) => (
      <span key={k}>{quebra && i && !l[k - 1][1] ? <br /> : null}<span className="masc"><motion.span className={i ? 'it' : 'gr'} variants={{ o: { y: '110%' }, v: { y: 0 } }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>{p}</motion.span></span>{' '}</span>
    ))}
  </motion.h2>
)

function Abertura() {
  const [on, set] = useState(!new URLSearchParams(location.search).has('skip'))
  useEffect(() => { const t = setTimeout(() => set(false), 1500); return () => clearTimeout(t) }, [])
  return <AnimatePresence>{on && (
    <motion.div className="abertura" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.8, ease: [0.8, 0, 0.2, 1] }}>
      <motion.img src={LOGO} alt="Rud Viagens" initial={{ scale: 0.6, rotate: -40, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }} />
    </motion.div>)}</AnimatePresence>
}

function Cursor() {
  const el = useRef(), [m, setM] = useState('')
  useEffect(() => {
    if (!matchMedia('(hover:hover)').matches) return
    let x = -99, y = -99, a = x, b = y, r
    const mv = (e) => { x = e.clientX; y = e.clientY; setM(e.target.closest?.('[data-cur]')?.dataset.cur || '') }
    const f = () => { a += (x - a) * 0.18; b += (y - b) * 0.18; if (el.current) el.current.style.transform = `translate(${a}px,${b}px)`; r = requestAnimationFrame(f) }
    addEventListener('mousemove', mv); f(); return () => { removeEventListener('mousemove', mv); cancelAnimationFrame(r) }
  }, [])
  return <div ref={el} className={`cursor ${m ? 'cheio' : ''}`} aria-hidden="true"><i>{m}</i></div>
}

/* letra que se solta quando a página rola */
function Letra({ c, i, p, it }) {
  const s = useMemo(() => { const r = (n) => { const x = Math.sin((i + 1) * n) * 9999; return x - Math.floor(x) }; return [r(12.9), r(78.2), r(37.7)] }, [i])
  const y = useTransform(p, [0.12, 0.75], [0, (it ? 260 : -420) * (0.4 + s[0])]), ro = useTransform(p, [0.12, 0.75], [0, (s[1] - 0.5) * 70]), o = useTransform(p, [0.4 + s[2] * 0.15, 0.75], [1, 0])
  return <motion.span className={it ? 'it' : 'gr'} style={{ y, rotate: ro, opacity: o, display: 'inline-block' }}>{c === ' ' ? '\u00a0' : c}</motion.span>
}
function Embaralha({ t }) {
  const [v, s] = useState(t)
  useEffect(() => { let n = 0; const A = 'ABCDEFGHIJKLMNOPRSTUVZ'; const k = setInterval(() => { n++; s([...t].map((c, i) => (i < n || c === ' ' ? c : A[(i * 7 + n * 5) % A.length])).join('')); if (n >= t.length) clearInterval(k) }, 35); return () => clearInterval(k) }, [t])
  return v
}
function Hero() {
  const ref = useRef(), p = useTrecho(ref), [k, setK] = useState(0), [hora, setH] = useState('')
  useEffect(() => {
    const f = () => setH(new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' })); f()
    const a = setInterval(f, 10000); return () => clearInterval(a)
  }, [])
  useEffect(() => { const b = setTimeout(() => setK((x) => (x + 1) % HERO.length), HERO[k].ms || 4200); return () => clearTimeout(b) }, [k])
  const esc = useTransform(p, [0, 0.6], [1, 0.84]), raio = useTransform(p, [0, 0.3], [0, 28]), some = useTransform(p, [0.05, 0.32], [1, 0]), sobe = useTransform(p, [0.5, 1], ['0%', '-45%'])
  let n = 0; const linha = (t, it) => <span className="ln">{t.split(' ').map((w, j) => <span className="pal" key={j}>{[...w].map((c) => <Letra key={n} c={c} i={n++} p={p} it={it} />)}</span>)}</span>
  return (
    <section ref={ref} className="hero" id="inicio"><div className="fixo">
      <motion.div className="cena" style={{ scale: esc, borderRadius: raio, y: sobe }}>
        {HERO.map((h, i) => h.v ? <Video key={h.f} n={h.v} className={i === k ? 'on' : ''} aria-label={h.nome} preload="auto" /> : <img key={h.f} src={img(h.f)} alt={i === k ? h.nome : ''} className={i === k ? 'on' : ''} />)}
        <div className="veu" />
      </motion.div>
      <motion.div className="local" style={{ opacity: some }}><b>● BRASÍLIA {hora}</b><span>{HERO[k].co}</span></motion.div>
      <motion.div className="painel" style={{ opacity: some }}>
        <div className="cab"><b>DESTINOS · RUD</b><span>UF</span><span>ESTILO</span></div>
        {HERO.map((h, i) => <button key={h.f} onClick={() => setK(i)} className={i === k ? 'on' : ''}><b>{i === k ? <Embaralha t={h.nome.toUpperCase()} /> : h.nome.toUpperCase()}</b><span>{h.uf}</span><span>{h.tipo.toUpperCase()}</span></button>)}
      </motion.div>
      <h1 aria-label="Viaje mais. Viva cada aventura.">{linha('Viaje mais.')}{linha('Viva cada')}{linha('aventura.', true)}</h1>
      <motion.div className="chamada" style={{ opacity: some }}>
        <p>Roteiros personalizados, cruzeiros, passagens e consultoria de milhas, com atendimento próximo de quem ama viajar.</p>
        <a className="bt" href="#planejar">Planejar viagem <Seta /></a><a className="bt vz" href="#destinos">Ver destinos</a>
      </motion.div>
      <motion.div className="desliza" style={{ opacity: some }}>DESLIZE<i /></motion.div>
    </div></section>
  )
}

const MANIF = ['Somos', 'Rudnei', 'e', 'Gessica.', ['pil-paris'], 'A', 'paixão', 'por', 'lugares', 'novos', ['pil-agua'], 'e', 'frio', 'na', 'barriga', ['pil-salto'], 'virou', 'agência.', 'Você', 'escolhe', 'o', 'destino,', 'a', 'gente', 'planeja', 'o', 'caminho.']
function Palavra({ w, i, p }) {
  const a = i / MANIF.length * 0.8, o = useTransform(p, [a, a + 0.12], [0.12, 1]), l = useTransform(p, [a, a + 0.14], [0.3, 1])
  return Array.isArray(w) ? <motion.span className="pil" style={{ scaleX: l, opacity: o }}><Video n={w[0]} aria-hidden="true" /></motion.span> : <motion.span className="gr" style={{ opacity: o }}>{w} </motion.span>
}
function Manifesto() {
  const ref = useRef(), p = useTrecho(ref, ['start 0.85', 'end 0.75'])
  return <section className="manif" id="sobre"><div className="mcol"><p className="grande" ref={ref}>{MANIF.map((w, i) => <Palavra key={i} w={w} i={i} p={p} />)}</p>
    <figure><img src={img('rudnei')} alt="Rudnei Domingues, da Rud Viagens, diante do mar" loading="lazy" /><figcaption><b>Rudnei Domingues</b><a href="https://www.instagram.com/rud_domingues" target="_blank" rel="noopener">@rud_domingues</a></figcaption></figure></div>
    <div className="pe"><p>Das nossas viagens nasceu a vontade de compartilhar o que aprendemos e ajudar outras pessoas a conhecer novos destinos.</p>
      <div className="selo"><img src={LOGO} alt="" /><span>Rud Viagens<br />Ecoturismo e aventura</span></div></div></section>
}

function Janela() {
  const ref = useRef(), p = useSpring(useTrecho(ref), { stiffness: 120, damping: 26, restDelta: 0.0005 }), [W, H] = useTela()
  const h = Math.min(H * 0.55, W * 0.95), w = h * 0.7, ty = (H - h) / 2, lx = (W - w) / 2
  const clip = useTransform(p, (v) => { const t = Math.min(1, Math.max(0, (v - 0.52) / 0.26)), e = 1 - t * t * (3 - 2 * t); return `inset(${ty * e}px ${lx * e}px round ${(w / 2) * e}px)` })
  const pers = useTransform(p, [0.06, 0.4], ['0%', '-101%']), t1 = useTransform(p, [0.3, 0.38], [1, 0]), t2 = useTransform(p, [0.36, 0.43, 0.54, 0.6], [0, 1, 1, 0]), lado = useTransform(p, [0.54, 0.6], [1, 0]), esc = useTransform(p, [0.86, 1], [0, 1]), zoom = useTransform(p, [0.1, 0.8], [1.25, 1])
  const alt = useTransform(p, [0, 0.55], [0, 11000]), vel = useTransform(p, [0, 0.55], [0, 880])
  const br = (m) => useTransform(m, (v) => Math.round(v).toLocaleString('pt-BR'))
  const A = br(alt), V = br(vel)
  return <section ref={ref} className="janela"><div className="fixo">
    <div className="aro" style={{ width: w + 34, height: h + 34 }} />
    <motion.div className="ceu" style={{ clipPath: clip }}><motion.img src={img('ceu')} alt="Pôr do sol visto da janela do avião" style={{ scale: zoom }} /></motion.div>
    <div className="vao" style={{ width: w, height: h }}><motion.div className="persiana" style={{ y: pers }}><i /></motion.div></div>
    <div className="jt"><motion.h2 style={{ opacity: t1 }}>Suba a<br />persiana.</motion.h2><motion.h2 style={{ opacity: t2 }}>O próximo<br />é o <em className="it">seu.</em></motion.h2></div>
    <motion.div className="voo" style={{ opacity: lado }}><small>ALTITUDE</small><motion.b>{A}</motion.b><small>M</small><small>VELOCIDADE</small><motion.b>{V}</motion.b><small>KM/H</small><small>ROTA</small><b>BRA → ?</b></motion.div>
    <motion.div className="noite" style={{ opacity: esc }} />
  </div></section>
}

const km = (a, b) => { const r = Math.PI / 180, s = Math.sin((b.la - a.la) * r / 2) ** 2 + Math.cos(a.la * r) * Math.cos(b.la * r) * Math.sin((b.lo - a.lo) * r / 2) ** 2; return Math.round(12742 * Math.asin(Math.sqrt(s)) / 10) * 10 }
function Rotas() {
  const ref = useRef(), p = useTrecho(ref, ['start 0.6', 'end end']), [k, setK] = useState(0), r = ROTAS[k]
  useMotionValueEvent(p, 'change', (v) => setK(Math.min(ROTAS.length - 1, Math.max(0, Math.floor((v - 0.2) / 0.8 * ROTAS.length)))))
  const ir = (i) => { const e = ref.current, t = e.getBoundingClientRect().top + scrollY - innerHeight * 0.6, L = e.offsetHeight - innerHeight * 0.4; scrollTo({ top: t + L * (0.2 + 0.8 * (i + 0.5) / ROTAS.length), behavior: 'smooth' }) }
  return <section ref={ref} className="rotas" id="rotas"><div className="fixo">
    <Globo prog={p} idx={k} />
    <div className="rt"><Titulo a="Do Brasil para onde" b="você quiser." quebra />
      <p>Passagem, hospedagem, passeios e seguro na mesma proposta. Deslize e veja aonde a gente pode levar você.</p>
      <div className="ficha"><div><div className="cod"><Embaralha t={r.cod} /></div><h3>{r.nome}</h3><span>{r.via}</span></div>
        <AnimatePresence mode="popLayout"><motion.img key={r.f} src={img(r.f)} alt={r.nome} initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }} /></AnimatePresence></div>
      <dl><div><dt>DISTÂNCIA</dt><dd>{km(ORIGEM, r).toLocaleString('pt-BR')} km</dd></div><div><dt>ESTILO</dt><dd>{r.tipo}</dd></div><div><dt>ROTEIRO</dt><dd>Sob medida</dd></div></dl>
      <div className="pts">{ROTAS.map((x, i) => <button key={x.cod} className={i === k ? 'on' : ''} onClick={() => ir(i)} aria-label={x.nome}>{x.cod}</button>)}</div>
    </div></div></section>
}

function Destinos() {
  const ref = useRef(), tr = useRef(), p = useSpring(useTrecho(ref), { stiffness: 160, damping: 30, restDelta: 0.0005 }), [W] = useTela(), [d, setD] = useState(3000)
  useEffect(() => setD(tr.current.scrollWidth - W), [W])
  const x = useTransform(p, [0.02, 0.96], [0, -d])
  return <section ref={ref} className="dest" id="destinos" style={{ height: `calc(100vh + ${d}px)` }}><div className="fixo">
    <Titulo a="Destinos para" b="sentir de perto." />
    <motion.div className="trilho" ref={tr} style={{ x }}>
      {DESTINOS.map((c, i) => <a key={c.n} className="cartao" data-cur="COTAR" href={zap(`Olá! Quero planejar uma viagem para ${c.n}.`)} target="_blank" rel="noopener">
        {c.v ? <Video n={c.v} aria-label={c.n} /> : <img src={img(c.f)} alt={c.n} loading="lazy" />}<small><span>{String(i + 1).padStart(2, '0')}</span><span>{c.uf}</span></small><div><h3>{c.n}</h3><p>{c.t}</p><footer><span>{c.k}</span><b>{c.s || 'Sob medida'}</b></footer></div></a>)}
      <a className="cartao cor" href="#planejar"><h3>Conte para onde e a gente monta a viagem.</h3><i><Seta /></i></a>
    </motion.div></div></section>
}

function Circulo() {
  const ref = useRef(), p = useSpring(useTrecho(ref), { stiffness: 140, damping: 28, restDelta: 0.0005 }), [W, H] = useTela()
  const R0 = Math.min(W, H) * 0.2, R1 = Math.hypot(W, H) / 2 + 20
  const c = useTransform(p, (v) => { const t = Math.max(0, Math.min(1, (v - 0.12) / 0.45)); return `circle(${R0 + (R1 - R0) * t * t}px at 50% 50%)` })
  const s = useTransform(p, [0, 0.55], [1, 1.3]), o = useTransform(p, [0.45, 0.6], [1, 0]), b = useTransform(p, [0.62, 0.75], [0, 1]), y = useTransform(p, [0.62, 0.75], [40, 0]), z = useTransform(p, [0, 1], [1.25, 1])
  return <section ref={ref} className="circ" id="cachoeirao"><div className="fixo">
    <motion.div className="mar" style={{ clipPath: c }}><motion.div className="zoom" style={{ scale: z }}><Video n="cachoeirao" aria-label="Cachoeirão, no Vale do Pati, entre a névoa" /></motion.div></motion.div>
    <motion.h2 style={{ scale: s, opacity: o }}><span className="gr">10 milhões</span><span className="it bco">de visualizações.</span></motion.h2>
    <motion.div className="barra" style={{ opacity: b, y }}><div><small>O VÍDEO QUE VIRALIZOU</small><h3>Cachoeirão</h3></div><div><small>ROTEIRO</small><b>3 dias e 2 noites</b></div><div><small>HOSPEDAGEM</small><b>Casa de moradores</b></div><div><small>ONDE</small><b>Vale do Pati, Bahia</b></div><a className="bt" href={zap('Olá! Vi o Cachoeirão no site e quero conhecer o Vale do Pati.')} target="_blank" rel="noopener">Quero ir <Seta /></a></motion.div>
  </div></section>
}

const Barras = ({ n = 46 }) => <div className="barras" aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} style={{ flexGrow: 1 + ((i * 7919) % 5) * 0.55, opacity: (i * 31) % 3 ? 1 : 0 }} />)}</div>
function Bilhetes() {
  return <section className="bil" id="cruzeiros"><header><Titulo a="Tudo pronto" b="para embarcar." quebra className="esc" /><p>Cruzeiros com saída de Santos e a consultoria para voar com milhas. Datas, cabines e tarifas são confirmadas na proposta.</p></header>
    {BILHETES.map((b, i) => <motion.article key={i} className={i % 2 ? 'dir' : ''} initial={{ opacity: 0, x: i % 2 ? 140 : -140, rotate: i % 2 ? 2 : -2 }} whileInView={{ opacity: 1, x: 0, rotate: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>
      <img src={img(b.f)} alt="" loading="lazy" /><div className="meio"><div className="de"><b>{b.de}</b><span className="tr"><Aviao s={18} /></span><b>{b.para}</b></div><h3>{b.t}</h3><ul>{b.i.map((x) => <li key={x}>{x}</li>)}</ul></div>
      <div className="canhoto"><strong>{b.v}</strong><Barras n={30} /><a className="bt" href={zap(b.m)} target="_blank" rel="noopener">{b.b || 'Pedir proposta'}</a></div></motion.article>)}
  </section>
}

function Letreiro() {
  const ref = useRef(), p = useTrecho(ref, ['start end', 'end start']), bg = useTransform(p, [0.3, 0.45], ['#f4f7f9', '#0a0d0e']), t = useTransform(p, [0.3, 0.45], ['#0a0d0e', '#ffffff']), a = useTransform(p, [0, 1], ['0%', '-22%']), b = useTransform(p, [0, 1], ['-22%', '0%'])
  const f = (l) => [0, 1, 2].flatMap((r) => l.map((w, i) => <span key={r + w} className={['', 'oco', 'it'][i % 3]}>{w}</span>))
  return <motion.section ref={ref} className="letr" style={{ background: bg, color: t }} aria-label="Passagens, hospedagem, cruzeiros, passeios, milhas, seguro viagem, aluguel de carros e roteiros"><motion.div style={{ x: a }}>{f(['Passagens', 'Hospedagem', 'Cruzeiros', 'Passeios', 'Trilhas', 'Praias'])}</motion.div><motion.div style={{ x: b }}>{f(['Carros', 'Seguro viagem', 'Milhas', 'Roteiros', 'Expedições', 'Grupos'])}</motion.div></motion.section>
}

function Ritmo() {
  const [k, setK] = useState(-1), el = useRef()
  const mv = (e) => { if (el.current) el.current.style.transform = `translate(${Math.min(e.clientX + 30, innerWidth - 340)}px,${Math.max(20, e.clientY - 240)}px)` }
  return <section className="ritmo" onMouseMove={mv} onMouseLeave={() => setK(-1)}><Titulo a="Qual é o" b="seu ritmo?" />
    {RITMO.map((r, i) => <motion.a key={r.n} href={zap(`Olá! Quero uma viagem no estilo "${r.n}". O que vocês sugerem?`)} target="_blank" rel="noopener" onMouseEnter={() => setK(i)} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }}><h3>{r.n}</h3><span>{r.d}</span><i><Seta /></i></motion.a>)}
    <div ref={el} className={`espia ${k >= 0 ? 'on' : ''}`} aria-hidden="true">{RITMO.map((r, i) => r.v ? <Video key={r.f} n={r.v} className={i === k ? 'on' : ''} /> : <img key={r.f} src={img(r.f)} alt="" className={i === k ? 'on' : ''} loading="lazy" />)}</div></section>
}

function Passos() {
  const ref = useRef(), p = useTrecho(ref, ['start 0.85', 'end 0.55']), w = useTransform(p, [0, 1], ['0%', '100%'])
  return <section className="passos" ref={ref}><Titulo a="É simples viajar" b="com a gente." /><div className="linha"><motion.i style={{ width: w }}><span><Aviao s={24} /></span></motion.i></div>
    <ol>{PASSOS.map((x, i) => <li key={x.n}><small>Passo {i + 1}</small><h3>{x.n}</h3><p>{x.t}</p></li>)}</ol></section>
}

function Planejar() {
  const meses = useMemo(() => Array.from({ length: 12 }, (_, i) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + i + 1); const s = d.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }).replace(' de ', ' '); return s[0].toUpperCase() + s.slice(1) }), [])
  const [o, setO] = useState(0), [mes, setMes] = useState(meses[0]), [nome, setNome] = useState(''), [ad, setAd] = useState(2), [cr, setCr] = useState(0), [e, setE] = useState(0)
  const pes = `${ad} ${ad > 1 ? 'adultos' : 'adulto'}${cr ? ` e ${cr} ${cr > 1 ? 'crianças' : 'criança'}` : ''}`
  const url = zap(`Olá! ${nome ? `Sou ${nome.trim()} e quero` : 'Quero'} planejar uma viagem.\nDestino: ${OPCOES[o][0]}\nQuando: ${mes}\nPessoas: ${pes}\nEstilo: ${ESTILOS[e]}`)
  const qr = useMemo(() => { const q = qrcode(0, 'L'); q.addData(unescape(encodeURIComponent(url)), 'Byte'); q.make(); return q.createSvgTag({ cellSize: 2, margin: 0, scalable: true }) }, [url])
  const Conta = ({ n, v, s, min }) => <div className="conta"><span>{n}</span><button type="button" aria-label={`Menos ${n}`} onClick={() => s(Math.max(min, v - 1))}>−</button><b>{v}</b><button type="button" aria-label={`Mais ${n}`} onClick={() => s(Math.min(12, v + 1))}>+</button></div>
  return <section className="plan" id="planejar"><Titulo a="Monte sua viagem" b="em 30 segundos." /><div className="duas">
    <form onSubmit={(ev) => { ev.preventDefault(); open(url, '_blank', 'noopener') }}>
      <fieldset><legend>PARA ONDE VOCÊ QUER IR?</legend><div className="chips">{OPCOES.map((x, i) => <button type="button" key={x[0]} aria-pressed={i === o} onClick={() => setO(i)}>{x[0]}</button>)}</div></fieldset>
      <div className="campos"><label>QUANDO?<select value={mes} onChange={(ev) => setMes(ev.target.value)}>{meses.map((m) => <option key={m}>{m}</option>)}</select></label><label>SEU NOME<input value={nome} maxLength={40} placeholder="Ex.: Ana Souza" onChange={(ev) => setNome(ev.target.value)} /></label>{Conta({ n: 'Adultos', v: ad, s: setAd, min: 1 })}{Conta({ n: 'Crianças', v: cr, s: setCr, min: 0 })}</div>
      <fieldset><legend>ESTILO DA VIAGEM</legend><div className="chips">{ESTILOS.map((x, i) => <button type="button" key={x} aria-pressed={i === e} onClick={() => setE(i)}>{x}</button>)}</div></fieldset>
      <div className="env"><button className="bt"><Zap s={20} /> Enviar pelo WhatsApp</button><small>A conversa começa sem compromisso.</small></div>
    </form>
    <motion.div className="passe" initial={{ rotateY: -35, rotateX: 14, opacity: 0, y: 80 }} whileInView={{ rotateY: 0, rotateX: 0, opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}>
      <header><img src={LOGO} alt="" /><b>Rud Viagens</b><span>CARTÃO DE EMBARQUE</span></header>
      <div className="de"><b>BRA</b><span className="tr"><Aviao s={24} /></span><b><Embaralha t={OPCOES[o][1]} /></b></div><div className="sub"><span>Brasil</span><span>{OPCOES[o][0]}</span></div>
      <dl><div><dt>PASSAGEIRO</dt><dd>{nome.toUpperCase() || 'SEU NOME'}</dd></div><div><dt>DATA</dt><dd>{mes.toUpperCase()}</dd></div><div><dt>PESSOAS</dt><dd>{pes.toUpperCase()}</dd></div><div><dt>ESTILO</dt><dd>{ESTILOS[e].toUpperCase()}</dd></div></dl>
      <div className="picote" /><div className="cod2"><Barras /><div className="qr" role="img" aria-label="QR code que abre este pedido no WhatsApp" dangerouslySetInnerHTML={{ __html: qr }} /></div>
    </motion.div></div></section>
}

function Final() {
  const ref = useRef(), p = useTrecho(ref, ['start end', 'end end']), y = useTransform(p, [0, 1], ['-14%', '0%'])
  return <footer className="final" ref={ref} id="contato"><motion.img className="fundo" src={img('final')} alt="" style={{ y }} loading="lazy" /><div className="veu2" />
    <div className="cta"><Titulo a="Sua próxima história começa com" b="uma mensagem." quebra /><a className="bt" href={zap('Olá! Quero falar com a Rud Viagens.')} target="_blank" rel="noopener">Falar com a Rud <Seta /></a></div>
    <motion.div className="gig" role="img" aria-label="RUD" initial="o" whileInView="v" viewport={{ once: true, amount: 0.25 }}>{['R', 'U', 'D'].map((c, i) => <motion.span key={c} variants={{ o: { y: '105%' }, v: { y: 0 } }} transition={{ duration: 0.9, delay: i * 0.08, ease: [0.2, 0.8, 0.2, 1] }}>{c}</motion.span>)}<motion.img src={LOGO} alt="Escudo da Rud Viagens" variants={{ o: { y: '105%', rotate: 90 }, v: { y: 0, rotate: 0 } }} transition={{ duration: 1.1, delay: 0.24, ease: [0.2, 0.8, 0.2, 1] }} /></motion.div>
    <div className="cols"><div><small>AGÊNCIA</small><p>Ecoturismo, aventura e viagens personalizadas.<br />Primeiro contato pelo WhatsApp.</p></div><div><small>FALE COM A GENTE</small><a href={zap('Olá! Quero falar com a Rud Viagens.')} target="_blank" rel="noopener">WhatsApp</a><a href="#planejar">Montar minha viagem</a></div><div><small>EXPLORE</small><a href="#rotas">Rotas</a><a href="#destinos">Destinos</a><a href="#cruzeiros">Cruzeiros e milhas</a></div><div><small>SIGA</small><a href="https://www.instagram.com/rud.viagens/" target="_blank" rel="noopener">Instagram da Rud Viagens</a><a href="https://www.instagram.com/rud_domingues" target="_blank" rel="noopener">Instagram do Rudnei</a></div></div>
    <p className="leg">© {new Date().getFullYear()} Rud Viagens · Cadastur e CNPJ 51.688.736/0001-35 · Foto do céu: Unsplash</p></footer>
}

export default function App() {
  const { scrollYProgress, scrollY } = useScroll(), [f, setF] = useState(false), [esconde, setE] = useState(false), [menu, setMenu] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => { setF(v > innerHeight * 0.6); const a = scrollY.getPrevious() ?? 0; setE(v > 120 && v > a); if (v > a + 4) setMenu(false) })
  const L = [['Rotas', '#rotas'], ['Destinos', '#destinos'], ['Cruzeiros', '#cruzeiros'], ['Quem somos', '#sobre']]
  return <><Abertura /><Cursor /><motion.div className="prog" style={{ scaleX: scrollYProgress }} />
    <nav className={`topo ${esconde && !menu ? 'fora' : ''} ${f ? 'fundo' : ''}`}><a className="marca" href="#inicio"><img src={LOGO} alt="" /><b>Rud</b><span>VIAGENS</span></a><div className={menu ? 'ab' : ''}>{L.map(([n, h]) => <a key={h} href={h} onClick={() => setMenu(false)}>{n}</a>)}</div><a className="bt" href="#planejar">Planejar viagem</a><button className="ham" aria-label="Abrir menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><i /><i /></button></nav>
    <main><Hero /><Manifesto /><Janela /><Rotas /><Destinos /><Circulo /><Bilhetes /><Letreiro /><Ritmo /><Passos /><Planejar /></main><Final />
    <a className={`zap ${f ? 'on' : ''}`} href={zap('Olá! Quero falar com a Rud Viagens.')} target="_blank" rel="noopener" aria-label="Falar no WhatsApp"><Zap /></a></>
}
