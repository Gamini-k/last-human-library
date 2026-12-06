import { motion } from 'framer-motion'
const S = { fill: 'none', stroke: '#172238', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' }
export const Sparkle = ({ c = '#FFC943', className = 'w-6 h-6' }) => (
  <motion.svg viewBox="0 0 24 24" className={className} aria-hidden animate={{ scale: [1, 1.25, 1], rotate: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 2.5 }}>
    <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill={c} /></motion.svg>)
export const Logo = ({ className = 'w-14 h-12' }) => (
  <svg viewBox="0 0 64 52" className={className} role="img" aria-label="Open book logo">
    <path d="M32 0c1 5 4 8 8 9-4 1-7 4-8 8-1-4-4-7-8-8 4-1 7-4 8-9z" fill="#FFC943" transform="translate(0 -1) scale(.8) translate(8 0)" />
    <g {...S} strokeWidth="3.5"><path d="M32 22C24 17 12 17 4 20v22c8-3 20-3 28 2 8-5 20-5 28-2V20c-8-3-20-3-28 2zM32 22v22M8 30c7-2 15-2 20 1M56 30c-7-2-15-2-20 1" /></g></svg>)
export const Planet = ({ className = 'w-16 h-16' }) => (
  <motion.svg viewBox="0 0 64 64" className={className} aria-hidden animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 5 }}>
    <g {...S}><circle cx="32" cy="32" r="12" /><ellipse cx="32" cy="32" rx="28" ry="9" transform="rotate(-20 32 32)" /></g></motion.svg>)
export const Swirl = ({ c = '#F48DB0', className = 'w-24 h-16' }) => (
  <svg viewBox="0 0 100 60" className={className} aria-hidden><path d="M4 50C20 10 50 10 40 30S20 40 40 20s50-15 56 5" fill="none" stroke={c} strokeWidth="6" strokeLinecap="round" /></svg>)
export const Book = ({ className = 'w-24 h-20' }) => (
  <motion.svg viewBox="0 0 64 52" className={className} aria-hidden animate={{ y: [0, -10, 0], rotate: [-3, 3, -3] }} transition={{ repeat: Infinity, duration: 6 }}>
    <g {...S}><path d="M32 12C24 7 12 7 4 10v30c8-3 20-3 28 2 8-5 20-5 28-2V10c-8-3-20-3-28 2zM32 12v30" /></g></motion.svg>)
export const Arrow = ({ className = 'w-20 h-12' }) => (
  <svg viewBox="0 0 90 50" className={className} aria-hidden><g {...S} strokeWidth="2.5"><path d="M86 6C60 0 40 30 12 40M12 40l12-14M12 40l16 4" /></g></svg>)
export const Underline = ({ c = '#F48DB0', className = 'w-full h-3' }) => (
  <svg viewBox="0 0 300 12" preserveAspectRatio="none" className={className} aria-hidden>
    <motion.path d="M3 7C60 2 140 10 297 4" fill="none" stroke={c} strokeWidth="5" strokeLinecap="round"
      initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.6 }} /></svg>)
export const Arr = () => <svg viewBox="0 0 24 24" className="w-5 h-5 inline" aria-hidden><path d="M4 12h16m-6-7 7 7-7 7" {...S} strokeWidth="2.5" /></svg>
