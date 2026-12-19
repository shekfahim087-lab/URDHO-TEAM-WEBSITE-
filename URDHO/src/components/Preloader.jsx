import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Logo from './Logo'
import { useLang } from '../context/LanguageContext'

export default function Preloader({ onDone }) {
  const { t } = useLang()
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const start = performance.now()
    const dur = 1700
    let raf
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur)
      setPct(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onDone, 250)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <motion.div className="preloader" exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.6, ease: 'easeInOut' }}>
      <div className="preloader-grid" />
      <motion.div className="preloader-logo" initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
        <Logo variant="full" height={150} />
      </motion.div>
      <motion.p className="preloader-tag" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}>
        {t.preloader.tagline}
      </motion.p>
      <div className="preloader-bar" role="progressbar" aria-label={t.preloader.loading} aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100">
        <motion.span style={{ width: `${pct}%` }} />
      </div>
      <span className="preloader-pct">{pct}%</span>
    </motion.div>
  )
}
