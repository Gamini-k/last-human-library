import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Arr } from './Doodles'

export function Reveal({ children, delay = 0, className = '' }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay }}>{children}</motion.div>
}
export function Btn({ children, dark, onClick, href, pulse }) {
  const ref = useRef(null)
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const move = e => { const r = ref.current.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.25); y.set((e.clientY - r.top - r.height / 2) * 0.25) }
  const Tag = href ? motion.a : motion.button
  return (
    <Tag ref={ref} href={href} onClick={onClick} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0) }}
      style={{ x, y }} whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.94 }}
      animate={pulse ? { boxShadow: ['0 0 0 0 rgba(255,201,67,.6)', '0 0 0 18px rgba(255,201,67,0)'] } : undefined}
      transition={pulse ? { repeat: Infinity, duration: 1.8 } : undefined}
      className={`group inline-flex items-center gap-2 rounded-full px-7 py-4 font-medium text-lg min-h-12 transition-colors ${dark ? 'bg-navy text-cream hover:bg-lav hover:text-navy' : 'bg-sun text-navy hover:bg-pink'}`}>
      {children}<span className="transition-transform group-hover:translate-x-1.5"><Arr /></span>
    </Tag>)
}
