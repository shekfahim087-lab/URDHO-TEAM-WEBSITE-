import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Globe, Layout, Smartphone, Code2, Cpu, Palette, FileCode2, Lightbulb, Plus, Minus } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { useLang } from '../context/LanguageContext'

const icons = [Globe, Layout, Smartphone, Code2, Cpu, Palette, FileCode2, Lightbulb]

export default function Services() {
  const { t } = useLang()
  const s = t.services
  const [open, setOpen] = useState(null)
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeading eyebrow={s.eyebrow} title={s.title} text={s.text} />
        <div className="services-grid">
          {s.items.map((it, i) => {
            const Icon = icons[i]
            const isOpen = open === i
            return (
              <Reveal key={i} delay={(i % 4) * 0.08}>
                <motion.article className={`card service-card ${isOpen ? 'open' : ''}`} whileHover={{ y: -6 }}>
                  <div className="icon-badge"><Icon size={24} /></div>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.p key="more" className="more" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>{it.more}</motion.p>
                    )}
                  </AnimatePresence>
                  <button className="learn" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
                    {isOpen ? <Minus size={15} /> : <Plus size={15} />} {isOpen ? s.less : s.learnMore}
                  </button>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
