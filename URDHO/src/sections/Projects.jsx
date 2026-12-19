import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Boxes, Github, ExternalLink, ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import ProjectModal from '../components/ProjectModal'
import { projects, categories } from '../data/projects'
import { useLang } from '../context/LanguageContext'

export default function Projects() {
  const { t } = useLang()
  const p = t.projects
  const [cat, setCat] = useState('all')
  const [selected, setSelected] = useState(null)
  const list = useMemo(() => projects.filter((x) => cat === 'all' || x.category === cat), [cat])

  return (
    <section id="projects" className="section alt">
      <div className="container">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} text={p.text} />
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((c) => (
            <button key={c} className={`chip-btn ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)} aria-pressed={cat === c}>
              {cat === c && <motion.span layoutId="filter-bg" className="chip-bg" />}
              <span>{p.filters[c]}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="project-grid">
          <AnimatePresence mode="popLayout">
            {list.map((pr) => {
              const item = p.items[pr.id]
              return (
                <motion.article layout key={pr.id} className="card project-card" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.4 }} whileHover={{ y: -8 }}>
                  <div className="thumb">
                    {pr.image ? <img src={pr.image} alt={item.title} loading="lazy" /> : <Boxes size={44} aria-hidden="true" />}
                    <span className="thumb-cat">{p.filters[pr.category]}</span>
                  </div>
                  <div className="pc-body">
                    <span className={`status status-${pr.status}`}>{p.status[pr.status]}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <div className="chips">{pr.tech.map((x) => <span key={x}>{x}</span>)}</div>
                    <div className="pc-actions">
                      <button className="btn btn-primary sm" onClick={() => setSelected(pr)}>{p.viewDetails} <ArrowUpRight size={15} /></button>
                      <span className="icon-links">
                        {pr.github ? <a href={pr.github} target="_blank" rel="noreferrer" aria-label={p.github}><Github size={18} /></a> : <span className="off" title={`${p.github}: ${p.notAvailable}`}><Github size={18} /></span>}
                        {pr.demo ? <a href={pr.demo} target="_blank" rel="noreferrer" aria-label={p.demo}><ExternalLink size={18} /></a> : <span className="off" title={`${p.demo}: ${p.notAvailable}`}><ExternalLink size={18} /></span>}
                      </span>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && <p className="empty">{p.empty}</p>}
      </div>
      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  )
}
