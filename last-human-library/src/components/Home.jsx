import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './Navbar'
import Hero from './Hero'
import { Mission, Collections, Timeline, Preservation, Stats, FinalCTA } from './Sections'
import Footer from './Footer'
import { Book } from './Doodles'

export default function Home() {
  const { scrollYProgress } = useScroll()
  const w = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  const [top, setTop] = useState(false)
  useEffect(() => { const f = () => setTop(scrollY > 600); addEventListener('scroll', f); return () => removeEventListener('scroll', f) }, [])
  const words = ['Literature', 'Science', 'History', 'Art', 'Music', 'Culture']
  return (
    <>
      <motion.div style={{ scaleX: w }} className="fixed top-0 inset-x-0 h-1.5 bg-pink origin-left z-[60]" />
      <Navbar />
      <main>
        <Hero />
        <div className="bg-lav py-4 overflow-hidden -rotate-1 my-10" aria-hidden>
          <div className="marq flex w-max font-head text-3xl text-navy">
            {[...Array(2)].map((_, k) => <div key={k} className="flex">{words.concat(words).map((x, i) => <span key={i} className="mx-6">{x} •</span>)}</div>)}
          </div></div>
        <Mission /><Collections /><Timeline /><Preservation /><Stats /><FinalCTA />
      </main>
      <Footer />
      {top && <motion.button initial={{ scale: 0 }} animate={{ scale: 1 }} whileHover={{ scale: 1.15 }} aria-label="Back to top"
        onClick={() => scrollTo({ top: 0 })} className="fixed bottom-6 right-6 z-50 bg-sun rounded-full p-3 shadow-lg"><Book className="w-10 h-8" /></motion.button>}
    </>)
}
