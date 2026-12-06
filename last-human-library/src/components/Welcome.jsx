import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Sparkle, Logo, Planet, Book, Swirl, Underline } from './Doodles'
import { Btn } from './UI'

const word = { hidden: { y: 60, opacity: 0, rotate: -6 }, show: { y: 0, opacity: 1, rotate: 0, transition: { type: 'spring', bounce: 0.6 } } }

export default function Welcome({ onEnter }) {
  const layer = useRef(null)
  useEffect(() => {
    const m = e => layer.current && (layer.current.style.transform = `translate(${(e.clientX / innerWidth - 0.5) * -24}px,${(e.clientY / innerHeight - 0.5) * -24}px)`)
    addEventListener('mousemove', m); return () => removeEventListener('mousemove', m)
  }, [])
  useEffect(() => { const k = e => e.key === 'Escape' && onEnter(); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [onEnter])
  return (
    <motion.main exit={{ opacity: 0 }} className="relative min-h-screen grid place-items-center overflow-hidden px-4 text-center">
      <div ref={layer} aria-hidden className="absolute inset-0 transition-transform duration-300 ease-out">
        {Array.from({ length: 14 }).map((_, i) => (
          <motion.span key={i} className="absolute bottom-0 w-3 h-4 rounded-sm bg-lav/50" style={{ left: `${(i * 7.3) % 100}%` }}
            animate={{ y: [0, -900], opacity: [0, 0.8, 0], rotate: [0, 120] }} transition={{ repeat: Infinity, duration: 9 + (i % 5) * 2, delay: i * 0.7 }} />))}
        <div className="absolute top-[10%] left-[8%]"><Book /></div>
        <div className="absolute top-[14%] right-[10%]"><Planet /></div>
        <div className="absolute bottom-[14%] left-[12%]"><Swirl /></div>
        <div className="absolute bottom-[18%] right-[12%]"><Sparkle className="w-10 h-10" /></div>
        <div className="absolute top-[40%] left-[4%]"><Sparkle c="#BBA5EF" /></div>
        <div className="absolute top-[45%] right-[5%]"><Sparkle c="#F48DB0" /></div>
      </div>
      <div className="relative z-10 flex flex-col items-center">
        <motion.div initial={{ scale: 0.3, rotateX: 90, opacity: 0 }} animate={{ scale: 1, rotateX: 0, opacity: 1 }} transition={{ duration: 1, type: 'spring' }}
          className="relative"><div className="absolute inset-0 -m-6 rounded-full bg-sun/40 blur-2xl" /><Logo className="w-28 h-24 relative" /></motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="font-hand text-3xl text-lav mt-4">Welcome to</motion.p>
        <motion.h1 initial="hidden" animate="show" transition={{ staggerChildren: 0.18, delayChildren: 1.3 }}
          className="font-head font-bold text-5xl sm:text-7xl lg:text-8xl leading-[0.95] max-w-4xl">
          {['THE', 'LAST', 'HUMAN', 'LIBRARY'].map(w => <motion.span key={w} variants={word} className="inline-block mr-3 sm:mr-5">{w}</motion.span>)}
        </motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3 }} className="mt-5 font-hand text-3xl sm:text-4xl">
          Preserving humanity's knowledge for generations.<Underline className="w-full h-3 mt-1" /></motion.div>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.9, type: 'spring', bounce: 0.6 }} className="mt-10">
          <Btn pulse onClick={onEnter}>Explore</Btn></motion.div>
        <button onClick={onEnter} className="mt-6 font-hand text-xl underline decoration-pink decoration-2 underline-offset-4">Skip</button>
      </div>
    </motion.main>)
}
