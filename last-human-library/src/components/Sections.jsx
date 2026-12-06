import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate, useScroll } from 'framer-motion'
import { Reveal, Btn } from "./UI"
import { Sparkle, Book, Swirl, Planet } from './Doodles'
import { collections as cols } from '../data/collections'

const Head = ({ id, title, text }) => (
  <Reveal className="text-center max-w-2xl mx-auto mb-12"><h2 id={id} className="font-head font-bold text-4xl sm:text-6xl">{title}</h2>
    {text && <p className="mt-4 text-lg">{text}</p>}</Reveal>)
const wrap = 'max-w-7xl mx-auto px-5 py-16 scroll-mt-16'

export function Mission() {
  const c = [['PRESERVE', 'Protect the knowledge that shaped humanity.', 'bg-sage', '🛡️'], ['CONNECT', 'Keep cultures, languages and generations connected.', 'bg-lav', '🔗'], ['INSPIRE', 'Give future generations the power to discover and create.', 'bg-pink', '💡']]
  return (<section id="mission" className={wrap}>
    <Head title="Why We Remember" text="Every book holds a world. Every discovery carries a future. Every story deserves to survive." />
    <div className="grid md:grid-cols-3 gap-8">{c.map(([t, d, bg, e], i) => (
      <Reveal key={t} delay={i * 0.12}><motion.article whileHover={{ y: -10, rotate: i % 2 ? 2 : -2 }} className={`${bg} p-8 min-h-64 shadow-lg`} style={{ borderRadius: i === 1 ? '40% 60% 50% 50% / 50% 40% 60% 50%' : '55% 45% 50% 50% / 45% 55% 45% 55%' }}>
        <motion.div whileHover={{ scale: 1.3, rotate: 15 }} className="text-5xl w-fit">{e}</motion.div>
        <h3 className="font-head text-2xl mt-4">{t}</h3><p className="mt-2">{d}</p></motion.article></Reveal>))}</div></section>)
}

export function Collections() {
  const img = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=60`
  return (<section id="collections" className={wrap}>
    <Head title="A Universe of Knowledge" text="Nine collections. Countless stories. One mission to keep humanity's wisdom alive." />
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: 1000 }}>{cols.map((c, i) => (
      <Reveal key={c.slug} delay={(i % 3) * 0.1}><motion.button onClick={() => { window.location.hash = `collection/${c.slug}` }} whileHover={{ y: -8, rotateX: 4, rotateY: -4 }} className={`${c.color} group text-left w-full p-5 rounded-[2.5rem] shadow-md`}>
        <div className="relative blob overflow-hidden aspect-[4/3] bg-cream"><img src={img(c.image)} alt={`${c.name.toLowerCase()} collection`} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          <span className="absolute top-3 left-3 bg-cream rounded-full px-3 py-1 font-hand text-xl">{c.name}</span></div>
        <div className="flex items-start gap-3 mt-4"><motion.span whileHover={{ y: -8 }} className="text-3xl group-hover:animate-bounce">{c.icon}</motion.span><div><h3 className="font-head text-2xl">{c.name}</h3><p>{c.short}</p></div></div></motion.button></Reveal>))}</div>
    </section>)
}

const steps = [['Ancient Wisdom', '🏺'], ['Written Language', '✍️'], ['Scientific Discoveries', '🔭'], ['Cultural Renaissance', '🎭'], ['The Great Knowledge Loss', '🌫️'], ['The Last Human Library', '📖']]
export function Timeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  return (<section className={wrap}><Head title="From Our Past to Your Future" />
    <div ref={ref} className="relative max-w-2xl mx-auto pl-14">
      <div className="absolute left-5 top-0 bottom-0 border-l-4 border-dotted border-lav/40" />
      <motion.div style={{ scaleY: scrollYProgress }} className="absolute left-5 top-0 bottom-0 border-l-4 border-dotted border-pink origin-top" />
      {steps.map(([t, e], i) => (<Reveal key={t} className="relative mb-12"><span className="absolute -left-14 w-10 h-10 grid place-items-center bg-sun rounded-full text-xl">{e}</span>
        <motion.h3 animate={i === 4 ? { opacity: [1, 0.3, 1, 0.6, 1] } : undefined} transition={{ repeat: Infinity, duration: 3 }} className="font-head text-2xl sm:text-3xl">{t}</motion.h3>
        {i === 5 && <Sparkle className="absolute -left-5 -top-4 w-7 h-7" />}</Reveal>))}</div></section>)
}

export function Preservation() {
  const items = ['Digitally preserved books', 'Historical archives', 'Endangered languages', 'Scientific discoveries', 'Cultural traditions']
  return (<section id="preserve" className={`${wrap} text-center`}>
    <div className="bg-lav/30 blob px-6 py-16 relative overflow-hidden">
      <div className="absolute top-6 left-8"><Book /></div><div className="absolute bottom-6 right-8"><Planet /></div>
      <Reveal><h2 className="font-head font-bold text-4xl sm:text-6xl max-w-3xl mx-auto">Some Things Are Too Important to Lose.</h2></Reveal>
      <div className="flex flex-wrap justify-center gap-3 mt-8">{items.map((x, i) => <motion.span key={x} animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4 + i, delay: i * 0.3 }} className="bg-cream px-5 py-2 rounded-full shadow">{x}</motion.span>)}</div>
      <p className="font-hand text-3xl mt-8">Help Us Keep Humanity's Memory Alive.</p>
      <div className="mt-6"><Btn onClick={() => { window.location.hash = 'contact' }}>Become a Guardian</Btn></div></div></section>)
}

function Count({ to, suffix }) {
  const ref = useRef(null), inView = useInView(ref, { once: true }), [v, setV] = useState(0)
  useEffect(() => { if (inView) { const a = animate(0, to, { duration: 2, onUpdate: x => setV(Math.round(x)) }); return () => a.stop() } }, [inView, to])
  return <span ref={ref}>{v.toLocaleString()}{suffix}</span>
}
export function Stats() {
  const s = [[125000, '+', 'Knowledge Records', 'bg-sun', '📜'], [240, '+', 'Preserved Languages', 'bg-pink', '🗣️'], [18000, '+', 'Historical Archives', 'bg-lav', '🏛️'], [9, '', 'Major Collections', 'bg-sage', '📚']]
  return (<section className={wrap}><div className="grid grid-cols-2 lg:grid-cols-4 gap-6">{s.map(([n, suf, l, bg, e], i) => (
    <Reveal key={l} delay={i * 0.1}><motion.div whileHover="h" className={`${bg} blob p-8 text-center aspect-square grid place-content-center`}>
      <motion.div variants={{ h: { y: [0, -12, 0] } }} className="text-4xl">{e}</motion.div>
      <p className="font-head text-3xl sm:text-4xl font-bold"><Count to={n} suffix={suf} /></p><p className="text-sm sm:text-base">{l}</p></motion.div></Reveal>))}</div>
    <p className="text-center text-sm mt-4 opacity-60">Figures are fictional and illustrative.</p></section>)
}

export function FinalCTA() {
  const [burst, setBurst] = useState(0)
  const explore = () => {
    setBurst(b => b + 1)
    setTimeout(() => { window.location.hash = 'collections' }, 350)
  }
  return (<section className={`${wrap} text-center relative`}>
    <div className="absolute left-4 top-10 hidden md:block"><Book /></div><div className="absolute right-6 bottom-10 hidden md:block"><Swirl /></div>
    <Reveal><h2 className="font-head font-bold text-4xl sm:text-6xl max-w-3xl mx-auto">Humanity May Forget. We Never Will.</h2>
      <p className="mt-4 text-lg max-w-xl mx-auto">The future deserves to know what the past has taught us. Together, we can keep every story alive.</p>
      <div className="mt-8 relative inline-block"><Btn onClick={explore}>Explore the Last Library</Btn>
        {burst > 0 && [...Array(10)].map((_, i) => <motion.span key={burst + '-' + i} className="absolute left-1/2 top-1/2 pointer-events-none" initial={{ x: 0, y: 0, opacity: 1 }}
          animate={{ x: Math.cos(i * 0.63) * 110, y: Math.sin(i * 0.63) * 110, opacity: 0 }} transition={{ duration: 0.9 }}><Sparkle className="w-5 h-5" /></motion.span>)}</div></Reveal></section>)
}
