import { motion } from 'framer-motion'
import { Globe } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

export default function LangToggle() {
  const { lang, toggle, t } = useLang()
  return (
    <button className="lang-toggle" onClick={toggle} aria-label={t.nav.switchTo} title={t.nav.switchTo}>
      <Globe size={15} aria-hidden="true" />
      <span className={`lt-opt ${lang === 'en' ? 'on' : ''}`}>EN</span>
      <span className={`lt-opt ${lang === 'bn' ? 'on' : ''}`}>বাংলা</span>
      <motion.span className="lt-thumb" layout transition={{ type: 'spring', stiffness: 420, damping: 32 }} style={{ [lang === 'en' ? 'left' : 'right']: 3 }} />
    </button>
  )
}
