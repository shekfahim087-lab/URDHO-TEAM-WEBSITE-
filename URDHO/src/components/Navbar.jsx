import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import LangToggle from './LangToggle'
import { navItems } from '../data/site'
import { useLang } from '../context/LanguageContext'
import { useActiveSection, useScrolled } from '../hooks/useActiveSection'

export default function Navbar() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()
  const active = useActiveSection(navItems)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), open ? 250 : 0)
  }

  return (
    <motion.header className={`navbar ${scrolled ? 'solid' : ''}`} initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      <div className="container nav-inner">
        <a href="#home" onClick={(e) => go(e, 'home')} aria-label="URDHO home"><Logo height={44} /></a>
        <nav className="nav-links" aria-label="Main">
          {navItems.map((id) => (
            <a key={id} href={`#${id}`} onClick={(e) => go(e, id)} className={active === id ? 'active' : ''} aria-current={active === id ? 'true' : undefined}>
              {t.nav[id]}
              {active === id && <motion.span layoutId="nav-ind" className="nav-ind" />}
            </a>
          ))}
        </nav>
        <div className="nav-right">
          <LangToggle />
          <button className={`burger ${open ? 'open' : ''}`} onClick={() => setOpen((o) => !o)} aria-label={open ? t.nav.close : t.nav.menu} aria-expanded={open}>
            <span /><span /><span />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-menu" aria-label="Mobile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            {navItems.map((id, i) => (
              <motion.a key={id} href={`#${id}`} onClick={(e) => go(e, id)} className={active === id ? 'active' : ''}
                initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.05 }}>
                <small>0{i + 1}</small> {t.nav[id]}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
