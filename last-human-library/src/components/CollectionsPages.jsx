import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { collections } from '../data/collections'
import { Logo, Arrow, Sparkle } from './Doodles'
import { Btn } from './UI'
import Footer from './Footer'

const img = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=75`

function PageHeader({ title }) {
  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-navy/5">
      <nav className="max-w-7xl mx-auto px-5 py-3 flex items-center justify-between" aria-label="Collection pages">
        <button onClick={() => { window.location.hash = 'home' }} className="flex items-center gap-3 text-left">
          <Logo className="w-12 h-10" />
          <span className="font-head font-semibold text-sm sm:text-base leading-tight">THE LAST<br />HUMAN LIBRARY</span>
        </button>
        <Btn dark onClick={() => { window.location.hash = 'collections' }}>All Collections</Btn>
      </nav>
    </header>
  )
}

export function CollectionsIndex() {
  return (
    <main className="min-h-screen bg-cream">
      <PageHeader title="Collections" />
      <section className="max-w-7xl mx-auto px-5 py-14">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
          <p className="font-hand text-3xl text-pink">Choose a collection</p>
          <h1 className="font-head font-bold text-5xl sm:text-7xl mt-2">A Universe of Knowledge</h1>
          <p className="text-lg mt-5">Explore nine worlds of preserved human wisdom. Open each collection for a closer look.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {collections.map((item, i) => (
            <motion.button
              key={item.slug}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              whileHover={{ y: -8, rotate: i % 2 ? 1 : -1 }}
              onClick={() => { window.location.hash = `collection/${item.slug}` }}
              className={`${item.color} group text-left p-5 rounded-[2.5rem] shadow-md`}
            >
              <div className="relative blob overflow-hidden aspect-[4/3] bg-cream">
                <img src={img(item.image)} alt={`${item.name} collection`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <span className="absolute top-3 left-3 bg-cream rounded-full px-3 py-1 font-hand text-xl">{item.name}</span>
              </div>
              <div className="flex items-center gap-3 mt-4">
                <span className="text-3xl">{item.icon}</span>
                <p>{item.short}</p>
              </div>
              <span className="inline-flex items-center gap-2 font-head mt-5">Open collection <Arrow className="w-8 h-5" /></span>
            </motion.button>
          ))}
        </div>
      </section>
    </main>
  )
}

export function CollectionDetail({ slug }) {
  const index = collections.findIndex(item => item.slug === slug)
  const item = collections[index] || collections[0]
  const previous = collections[(index - 1 + collections.length) % collections.length]
  const next = collections[(index + 1) % collections.length]
  const isLast = index === collections.length - 1
  const nextLabel = isLast ? 'Team & Contact' : next.name

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [slug])

  useEffect(() => {
    const handleKey = event => {
      if (event.key === 'ArrowRight') isLast ? (window.location.hash = 'contact') : (window.location.hash = `collection/${next.slug}`)
      if (event.key === 'ArrowLeft') window.location.hash = `collection/${previous.slug}`
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [next.slug, previous.slug, isLast])

  const goTo = target => {
    window.location.hash = `collection/${target}`
  }
  const goNext = () => isLast ? (window.location.hash = 'contact') : goTo(next.slug)

  return (
    <main className="min-h-screen bg-cream">
      <PageHeader title={item.name} />
      <section className="max-w-7xl mx-auto px-5 py-10 sm:py-16">
        <button onClick={() => { window.location.hash = 'collections' }} className="font-hand text-2xl underline decoration-pink underline-offset-4">
          ← All Collections
        </button>
        <div className="grid lg:grid-cols-[1fr_1fr] gap-10 items-center mt-8">
          <motion.div key={item.slug} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} className="relative">
            <div className={`${item.color} blob p-5 shadow-xl`}>
              <img src={img(item.image)} alt={`Preserved ${item.name.toLowerCase()} in the library`} className="w-full aspect-[4/3] object-cover blob" />
            </div>
            <Sparkle className="absolute -top-5 -right-3 w-12 h-12" />
          </motion.div>
          <motion.div key={`${item.slug}-text`} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}>
            <span className="font-hand text-3xl text-pink">{String(index + 1).padStart(2, '0')} / {String(collections.length).padStart(2, '0')}</span>
            <h1 className="font-head font-bold text-5xl sm:text-7xl mt-2">{item.name}</h1>
            <p className="text-xl mt-5 max-w-xl">{item.description}</p>
            <ul className="mt-7 space-y-3">
              {item.details.map(detail => (
                <li key={detail} className="bg-white/70 rounded-full px-5 py-3 flex items-center gap-3">
                  <span className="text-2xl">{item.icon}</span>{detail}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
        <div className="mt-12 flex flex-col sm:flex-row justify-between gap-4">
          <Btn onClick={() => goTo(previous.slug)}>← {previous.name}</Btn>
          <Btn onClick={goNext}>{nextLabel} →</Btn>
        </div>
      </section>
    </main>
  )
}

export function ContactPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <main className="min-h-screen bg-cream">
      <PageHeader title="Team & Contact" />
      <section className="max-w-5xl mx-auto px-5 py-16 text-center">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-hand text-3xl text-pink">
          The people behind the library
        </motion.p>
        <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-head font-bold text-5xl sm:text-7xl mt-3">
          Every story is kept together.
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="max-w-2xl mx-auto mt-5 text-lg">
          Thank you for exploring the collections. Meet the team preserving humanity's memory and find our contact details below.
        </motion.p>
        <div className="mt-8">
          <Btn onClick={() => { window.location.hash = 'collection/nature' }}>← Back to Nature</Btn>
        </div>
      </section>
      <Footer />
    </main>
  )
}
