import { motion, useScroll, useTransform } from 'framer-motion'
import { Sparkle, Planet, Swirl, Arrow, Book, Underline } from './Doodles'
import { Btn } from './UI'
const IMG = 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=70'
const IMG2 = 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=300&q=70'
const pop = d => ({ initial: { scale: 0, rotate: -20 }, animate: { scale: 1, rotate: 0 }, transition: { delay: d, type: 'spring', bounce: 0.6 } })
export default function Hero() {
  const { scrollY } = useScroll(); const py = useTransform(scrollY, [0, 600], [0, -50])
  return (
    <section id="top" className="relative max-w-7xl mx-auto px-5 pt-6 pb-10 grid lg:grid-cols-2 gap-10 items-center">
      <div className="relative">
        <div className="absolute -top-6 -left-8 hidden sm:block"><Swirl /></div>
        <div className="absolute top-0 right-4 hidden md:block"><Planet className="w-14 h-14" /></div>
        <h1 className="font-head font-bold text-6xl sm:text-7xl xl:text-8xl leading-[0.95]">
          {['The Last', 'Human Library'].map((l, i) => <span key={l} className="block overflow-hidden pb-2"><motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.2 + i * 0.25, type: 'spring', bounce: 0.35 }}>{l}</motion.span></span>)}</h1>
        <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 }} className="font-hand text-3xl sm:text-4xl mt-5 max-w-md">
          Preserving humanity's knowledge for generations.<Underline /></motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="mt-6 border-l-4 border-lav pl-4 text-lg max-w-md">
          In a world where knowledge is fading, we keep the stories, ideas and discoveries of humanity alive.</motion.p>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.3, type: 'spring' }} className="mt-8 flex items-center gap-4">
          <Btn onClick={() => { window.location.hash = 'collections' }}>Enter the Library</Btn><Arrow className="hidden sm:block w-24 h-12" /></motion.div>
        <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 6 }} className="mt-10 bg-sage p-6 pr-10 max-w-sm" style={{ borderRadius: '45% 55% 50% 50% / 55% 45% 55% 45%' }}>
          <h2 className="font-head text-xl font-semibold">🎯 Our Mission</h2>
          <p className="text-sm mt-1">To protect, preserve and share human knowledge — because every story matters.</p></motion.div>
      </div>
      <div className="relative">
        <motion.div style={{ y: py }}><motion.div animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 7 }}
          initial={{ clipPath: 'circle(0%)' }} whileInView={{ clipPath: 'circle(75%)' }} className="relative">
          <div className="blob border-4 border-sun overflow-hidden shadow-2xl bg-lav/30 aspect-[1/1.05]">
            <img src={IMG} alt="A hand pulling an old leather-bound book from a library shelf" loading="lazy" width="1000" height="1050" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" /></div></motion.div></motion.div>
        <motion.div {...pop(1.5)} className="absolute top-6 left-0 -rotate-12 bg-lav px-5 py-3 rounded-2xl font-hand text-2xl border-2 border-dashed border-cream shadow">Books Forever 📖</motion.div>
        <motion.div {...pop(1.7)} className="absolute bottom-24 right-0 sm:-right-4 -rotate-12 bg-pink px-6 py-3 rounded-[50%] font-hand text-xl shadow">Keep Knowledge Alive ♡</motion.div>
        <motion.button {...pop(1.9)} aria-label="Play library tour" className="absolute -bottom-4 right-6 w-28 h-28 sm:w-36 sm:h-36 rounded-full border-[6px] border-sun overflow-hidden grid place-items-center">
          <img src={IMG2} alt="Grand library hall" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
          <span className="relative w-10 h-10 rounded-full bg-navy text-cream grid place-items-center">▶</span></motion.button>
        <div className="absolute -top-2 right-2 hidden md:block font-hand text-2xl text-right -rotate-6">Explore<br />Our Collections</div>
        <div className="absolute top-14 right-0 hidden md:block"><Sparkle className="w-9 h-9" /></div>
      </div>
    </section>)
}
