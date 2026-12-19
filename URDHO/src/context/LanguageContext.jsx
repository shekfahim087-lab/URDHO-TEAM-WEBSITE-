import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { translations } from '../translations/translations'

const LanguageContext = createContext(null)
const STORAGE_KEY = 'urdho-lang'

function getInitial() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'bn') return saved
  } catch { /* storage unavailable */ }
  return 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitial)

  useEffect(() => {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en'
    document.title = translations[lang].meta.title
    try { localStorage.setItem(STORAGE_KEY, lang) } catch { /* ignore */ }
  }, [lang])

  const toggle = useCallback(() => setLang((l) => (l === 'en' ? 'bn' : 'en')), [])

  const value = useMemo(() => ({ lang, setLang, toggle, t: translations[lang] }), [lang, toggle])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>')
  return ctx
}
