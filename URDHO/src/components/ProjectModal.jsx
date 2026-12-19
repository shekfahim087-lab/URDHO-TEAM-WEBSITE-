import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, Github, ExternalLink, Boxes } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

export default function ProjectModal({ project, onClose }) {
  const { t } = useLang()
  const p = t.projects
  const item = p.items[project.id]

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])

  return (
    <motion.div className="modal-back" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="modal" role="dialog" aria-modal="true" aria-label={item.title} onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.97 }} transition={{ type: 'spring', stiffness: 260, damping: 28 }}>
        <button className="modal-close" onClick={onClose} aria-label={p.closeModal}><X size={20} /></button>
        <div className="modal-thumb">
          {project.image ? <img src={project.image} alt={item.title} loading="lazy" /> : <Boxes size={54} aria-hidden="true" />}
        </div>
        <div className="modal-body">
          <span className={`status status-${project.status}`}>{p.status[project.status]}</span>
          <h3>{item.title}</h3>
          <p>{item.long}</p>
          {project.status === 'placeholder' && <p className="note">{p.sampleNote}</p>}
          <dl className="modal-meta">
            <div><dt>{p.category}</dt><dd>{p.filters[project.category]}</dd></div>
            <div><dt>{p.technologies}</dt><dd className="chips">{project.tech.map((x) => <span key={x}>{x}</span>)}</dd></div>
          </dl>
          <div className="modal-links">
            {project.github ? <a className="btn btn-ghost" href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> {p.github}</a>
              : <span className="btn btn-disabled" aria-disabled="true"><Github size={16} /> {p.github} · {p.notAvailable}</span>}
            {project.demo ? <a className="btn btn-primary" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={16} /> {p.demo}</a>
              : <span className="btn btn-disabled" aria-disabled="true"><ExternalLink size={16} /> {p.demo} · {p.notAvailable}</span>}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
