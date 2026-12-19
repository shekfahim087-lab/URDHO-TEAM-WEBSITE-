import { motion, useReducedMotion } from 'framer-motion'
import { Smartphone, Network, Radio, Settings2, CircuitBoard } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { useLang } from '../context/LanguageContext'

const icons = [Smartphone, Network, Radio, Settings2, CircuitBoard]
const nodes = [
  { x: 50, y: 50, r: 9, c: '#F79428' }, { x: 18, y: 25, r: 5, c: '#2563EB' }, { x: 82, y: 22, r: 5, c: '#2563EB' },
  { x: 14, y: 72, r: 5, c: '#2563EB' }, { x: 84, y: 74, r: 5, c: '#2563EB' }, { x: 50, y: 12, r: 4, c: '#F79428' }, { x: 50, y: 90, r: 4, c: '#F79428' },
]

export default function Innovation() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const n = t.innovation
  return (
    <section id="innovation" className="section">
      <div className="container innov">
        <div>
          <SectionHeading eyebrow={n.eyebrow} title={n.title} text={n.text} />
          <ul className="innov-list">
            {n.items.map((it, i) => {
              const Icon = icons[i]
              return (
                <Reveal as="li" key={i} delay={i * 0.08}>
                  <span className="icon-badge sm"><Icon size={20} /></span>
                  <div><strong>{it.title}</strong><span>{it.text}</span></div>
                </Reveal>
              )
            })}
          </ul>
          <p className="honest-note">{n.note}</p>
        </div>
        <Reveal className="network" delay={0.2}>
          <svg viewBox="0 0 100 100" role="img" aria-label="Connected network of devices and sensors">
            {nodes.slice(1).map((nd, i) => (
              <motion.line key={i} x1="50" y1="50" x2={nd.x} y2={nd.y} stroke="rgba(120,160,255,.45)" strokeWidth="0.35" strokeDasharray="1.5 1.5"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.3 + i * 0.1 }} />
            ))}
            {nodes.map((nd, i) => (
              <g key={i}>
                <motion.circle cx={nd.x} cy={nd.y} r={nd.r + 3} fill={nd.c} opacity="0.12" animate={reduce ? undefined : { r: [nd.r + 2, nd.r + 5, nd.r + 2] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }} />
                <circle cx={nd.x} cy={nd.y} r={nd.r} fill="#0B1425" stroke={nd.c} strokeWidth="0.8" />
                <circle cx={nd.x} cy={nd.y} r={nd.r / 3} fill={nd.c} />
              </g>
            ))}
          </svg>
        </Reveal>
      </div>
    </section>
  )
}
