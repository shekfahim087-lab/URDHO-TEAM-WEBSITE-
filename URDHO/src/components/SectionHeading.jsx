import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, text, align = 'left' }) {
  const words = title.split(' ')
  return (
    <div className={`section-head ${align === 'center' ? 'center' : ''}`}>
      <motion.span className="eyebrow" initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <i /> {eyebrow}
      </motion.span>
      <h2 aria-label={title}>
        {words.map((w, i) => (
          <span key={i} className="word-mask" aria-hidden="true">
            <motion.span initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}>{w}&nbsp;</motion.span>
          </span>
        ))}
      </h2>
      {text && (
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.25, duration: 0.6 }}>{text}</motion.p>
      )}
    </div>
  )
}
