import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown, Code2, Cpu, Braces, Wifi } from 'lucide-react'
import ParticleField from '../components/ParticleField'
import { useLang } from '../context/LanguageContext'

const floats = [
  { Icon: Code2, top: '18%', left: '7%', d: 0 }, { Icon: Cpu, top: '68%', left: '9%', d: 1.2 },
  { Icon: Braces, top: '22%', right: '8%', d: 0.6 }, { Icon: Wifi, top: '64%', right: '10%', d: 1.8 },
]
const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Hero() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const h = t.hero
  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true"><div className="hero-glow g1" /><div className="hero-glow g2" /><div className="grid-bg" /></div>
      <ParticleField />
      {floats.map(({ Icon, d, ...pos }, i) => (
        <motion.div key={i} className="float-icon" style={pos} aria-hidden="true"
          animate={reduce ? undefined : { y: [0, -16, 0], rotate: [0, 6, 0] }} transition={{ duration: 6, repeat: Infinity, delay: d, ease: 'easeInOut' }}>
          <Icon size={26} />
        </motion.div>
      ))}
      <div className="container hero-inner">
        <motion.span className="hero-label" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <i /> {h.label}
        </motion.span>
        <h1>
          {[h.line1, h.line2].map((line, li) => (
            <span key={li} className={`h1-line ${li === 1 ? 'accent' : ''}`}>
              {line.split(' ').map((w, wi) => (
                <span key={wi} className="word-mask">
                  <motion.span initial={{ y: '115%' }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.35 + li * 0.25 + wi * 0.08, ease: [0.22, 1, 0.36, 1] }}>{w}&nbsp;</motion.span>
                </span>
              ))}
            </span>
          ))}
        </h1>
        <motion.p className="hero-text" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.7 }}>{h.text}</motion.p>
        <motion.div className="hero-cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.7 }}>
          <motion.button className="btn btn-primary" onClick={() => go('projects')} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>{h.ctaPrimary} <ArrowRight size={18} /></motion.button>
          <motion.button className="btn btn-ghost" onClick={() => go('team')} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>{h.ctaSecondary}</motion.button>
        </motion.div>
        <motion.span className="hero-badge" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>{h.badge}</motion.span>
      </div>
      <motion.button className="scroll-ind" onClick={() => go('about')} aria-label={h.scroll} animate={reduce ? undefined : { y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
        <span>{h.scroll}</span><ChevronDown size={18} />
      </motion.button>
      <div className="cube-wrap" aria-hidden="true">
        <div className="cube"><i /><i /><i /><i /><i /><i /></div>
      </div>
    </section>
  )
}
