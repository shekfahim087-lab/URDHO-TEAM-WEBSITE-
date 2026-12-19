import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useScrolled } from '../hooks/useActiveSection'
import { useLang } from '../context/LanguageContext'

export default function BackToTop() {
  const show = useScrolled(600)
  const { t } = useLang()
  return (
    <AnimatePresence>
      {show && (
        <motion.button className="to-top" aria-label={t.footer.top} title={t.footer.top}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, y: 24, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.8 }} whileHover={{ y: -4 }} whileTap={{ scale: 0.92 }}>
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
