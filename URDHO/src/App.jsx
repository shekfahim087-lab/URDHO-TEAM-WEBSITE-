import { useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { LanguageProvider, useLang } from './context/LanguageContext'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import Hero from './sections/Hero'
import About from './sections/About'
import Team from './sections/Team'
import Projects from './sections/Projects'
import Services from './sections/Services'
import Skills from './sections/Skills'
import Innovation from './sections/Innovation'
import Contact from './sections/Contact'

function Site() {
  const [loaded, setLoaded] = useState(false)
  const { lang } = useLang()
  return (
    <>
      <AnimatePresence>{!loaded && <Preloader onDone={() => setLoaded(true)} />}</AnimatePresence>
      {loaded && (
        <div className={`site lang-${lang}`}>
          <Navbar />
          <main>
            <Hero /><About /><Team /><Projects /><Services /><Skills /><Innovation /><Contact />
          </main>
          <Footer />
          <BackToTop />
        </div>
      )}
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider><Site /></LanguageProvider>
    </MotionConfig>
  )
}
