import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Logo, Sparkle } from './Doodles'
import { Btn } from './UI'
const links = [['Home', 'top'], ['Collections', 'collections'], ['Our Mission', 'mission'], ['About', 'preserve'], ['Contact', 'contact']]
export default function Navbar() {
  const [active, setActive] = useState('Home'), [open, setOpen] = useState(false), [sc, setSc] = useState(false)
  useEffect(() => { const f = () => setSc(scrollY > 20); addEventListener('scroll', f); return () => removeEventListener('scroll', f) }, [])
  const go = (n, id) => {
    setActive(n); setOpen(false)
    if (id === 'collections') { window.location.hash = 'collections'; return }
    if (window.location.hash && window.location.hash !== '#home') {
      window.location.hash = 'home'
      setTimeout(() => document.getElementById(id)?.scrollIntoView(), 300)
      return
    }
    id === 'top' ? scrollTo({ top: 0 }) : document.getElementById(id)?.scrollIntoView()
  }
  return (
    <header className={`sticky top-0 z-50 transition-colors ${sc || open ? 'bg-cream/85 backdrop-blur-md' : ''}`}>
      <nav aria-label="Main" className="max-w-7xl mx-auto flex items-center justify-between px-5 py-3">
        <a href="#top" onClick={e => { e.preventDefault(); go('Home', 'top') }} className="flex items-center gap-3"><Logo className="w-12 h-10" />
          <span className="font-head font-semibold leading-tight text-sm sm:text-base">THE LAST<br />HUMAN LIBRARY</span></a>
        <ul className="hidden lg:flex gap-2">{links.map(([n, id]) => (
          <li key={n}><button onClick={() => go(n, id)} className="relative px-5 py-2 group">
            {active === n && <motion.span layoutId="pill" className="absolute inset-0 bg-lav rounded-full" />}
            <span className="relative">{n}</span>
            {active !== n && <span className="absolute left-5 right-5 bottom-1 h-0.5 bg-pink scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />}
          </button></li>))}</ul>
        <div className="hidden lg:block"><Btn dark onClick={() => go('Collections', 'collections')}>Explore the Vault</Btn></div>
        <button className="lg:hidden w-11 h-11 grid place-items-center" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" className="w-8 h-8"><motion.path d="M4 7h16" stroke="#172238" strokeWidth="2.5" strokeLinecap="round" animate={open ? { d: 'M5 5l14 14' } : { d: 'M4 7h16' }} />
            <motion.path d="M4 12h16" stroke="#172238" strokeWidth="2.5" strokeLinecap="round" animate={{ opacity: open ? 0 : 1 }} />
            <motion.path d="M4 17h16" stroke="#172238" strokeWidth="2.5" strokeLinecap="round" animate={open ? { d: 'M5 19L19 5' } : { d: 'M4 17h16' }} /></svg></button>
      </nav>
      <AnimatePresence>{open && (
        <motion.ul initial={{ height: 0 }} animate={{ height: '100vh' }} exit={{ height: 0 }} className="lg:hidden overflow-hidden bg-cream px-8 pt-8 flex flex-col gap-6">
          {links.map(([n, id], i) => <motion.li key={n} initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1 + i * 0.07 }}>
            <button onClick={() => go(n, id)} className="font-head text-4xl">{n}</button></motion.li>)}
          <li><Sparkle className="w-8 h-8" /></li></motion.ul>)}</AnimatePresence>
    </header>)
}
