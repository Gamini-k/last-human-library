import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Welcome from './components/Welcome'
import Home from './components/Home'
import { CollectionsIndex, CollectionDetail, ContactPage } from './components/CollectionsPages'

export default function App() {
  const [view, setView] = useState('welcome')
  const [sweep, setSweep] = useState(false)
  const [route, setRoute] = useState(window.location.hash.slice(1) || 'welcome')
  useEffect(() => {
    const update = () => setRoute(window.location.hash.slice(1) || 'welcome')
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    if (route !== 'welcome' && route !== 'collections' && !route.startsWith('collection/')) setView('home')
  }, [route])
  const enter = () => {
    setSweep(true)
    setTimeout(() => { setView('home'); window.location.hash = 'home'; setRoute('home') }, 750)
    setTimeout(() => setSweep(false), 1700)
  }
  if (route === 'collections') return <CollectionsIndex />
  if (route.startsWith('collection/')) return <CollectionDetail key={route} slug={route.split('/')[1]} />
  if (route === 'contact') return <ContactPage />
  return (
    <>
      <AnimatePresence mode="wait">
        {view === 'welcome'
          ? <Welcome key="w" onEnter={enter} />
          : <motion.div key="h" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><Home /></motion.div>}
      </AnimatePresence>
      {sweep && ['#BBA5EF', '#F48DB0', '#FFC943'].map((c, i) => (
        <motion.div key={c} aria-hidden className="fixed inset-y-0 z-[100] w-[160vw] -left-[30vw]"
          style={{ background: c, borderRadius: '50% 40% 45% 55% / 60% 50% 50% 40%' }}
          initial={{ x: '-110%' }} animate={{ x: '110%' }}
          transition={{ duration: 1.1, delay: i * 0.18, ease: 'easeInOut' }} />
      ))}
    </>
  )
}
