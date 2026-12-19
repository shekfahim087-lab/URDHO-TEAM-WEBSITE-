import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { team } from '../data/team'
import { useLang } from '../context/LanguageContext'

export default function Team() {
  const { t, lang } = useLang()
  const [idx, setIdx] = useState(0)
  const m = team[idx]
  const lastName = m.name.split(' ').slice(-1)[0].toUpperCase()

  return (
    <section id="team" className="section team">
      <div className="team-bg" aria-hidden="true" />
      <div className="container">
        <SectionHeading eyebrow={t.team.eyebrow} title={t.team.title} text={t.team.text} align="center" />
        <Reveal className="team-stage">
          <div className="team-list" role="tablist" aria-label={t.team.select}>
            {team.map((p, i) => (
              <button key={p.id} role="tab" aria-selected={i === idx} className={`team-pick ${i === idx ? 'on' : ''}`} onClick={() => setIdx(i)}>
                <img src={p.photo} alt="" loading="lazy" style={{ objectPosition: p.position }} />
                <span><strong>{p.name}</strong><small>{t.team.roles[p.roleKey]}</small></span>
              </button>
            ))}
            <p className="team-more">{t.team.more}</p>
          </div>

          <div className="team-center">
            <AnimatePresence mode="wait">
              <motion.div key={m.id + 'bg'} className="ghost-name" aria-hidden="true" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.5 }}>{lastName}</motion.div>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.figure key={m.id} className="portrait" initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)', scale: 1.05 }} animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)', scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -6 }}>
                <img src={m.photo} alt={m.alt} style={{ objectPosition: m.position }} />
                <div className="portrait-light" />
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="team-info">
            <AnimatePresence mode="wait">
              <motion.div key={m.id + lang} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.45 }}>
                <span className="role-pill">{t.team.roles[m.roleKey]}</span>
                <h3>{m.name}</h3>
                <p>{t.team.teamLabel}</p>
                <p className="muted">{t.team.department}</p>
                <div className="info-line" />
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
