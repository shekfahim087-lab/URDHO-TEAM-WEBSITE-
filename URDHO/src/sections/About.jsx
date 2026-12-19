import { motion } from 'framer-motion'
import { Target, Eye, Compass } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Logo from '../components/Logo'
import { useLang } from '../context/LanguageContext'

const icons = [Target, Eye, Compass]

export default function About() {
  const { t } = useLang()
  const a = t.about
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-top">
          <div>
            <SectionHeading eyebrow={a.eyebrow} title={a.title} text={a.text} />
            <Reveal className="facts" delay={0.2}>
              {[['institution', 'institutionV'], ['department', 'departmentV'], ['academic', 'academicV']].map(([k, v]) => (
                <div key={k}><small>{a.facts[k]}</small><strong>{a.facts[v]}</strong></div>
              ))}
            </Reveal>
          </div>
          <Reveal className="about-logo" delay={0.15}><div className="about-logo-card"><Logo variant="full" height={230} /></div></Reveal>
        </div>
        <div className="cards-3">
          {a.cards.map((c, i) => {
            const Icon = icons[i]
            return (
              <Reveal key={c.n} delay={i * 0.12}>
                <motion.article className="card info-card" whileHover={{ y: -8 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                  <span className="card-num">{c.n}</span>
                  <motion.div className="icon-badge" whileHover={{ rotate: 12, scale: 1.1 }}><Icon size={26} /></motion.div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
