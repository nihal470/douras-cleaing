'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { translations, type Lang } from './translations'

type LanguageContextValue = {
  lang: Lang
  dir: 'ltr' | 'rtl'
  setLang: (lang: Lang) => void
  toggleLang: () => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

const STORAGE_KEY = 'douras-lang'

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  // Load persisted preference on mount
  useEffect(() => {
    const stored = (typeof window !== 'undefined' && window.localStorage.getItem(STORAGE_KEY)) as Lang | null
    if (stored === 'en' || stored === 'ar') {
      setLangState(stored)
    }
  }, [])

  // Apply direction + lang to <html> and persist whenever language changes
  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr'
    const html = document.documentElement
    html.setAttribute('lang', lang)
    html.setAttribute('dir', dir)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, lang)
    }
  }, [lang])

  const setLang = useCallback((next: Lang) => setLangState(next), [])
  const toggleLang = useCallback(() => setLangState((prev) => (prev === 'en' ? 'ar' : 'en')), [])

  const t = useCallback(
    (key: string) => {
      const dict = translations[lang]
      return dict[key] ?? translations.en[key] ?? key
    },
    [lang],
  )

  return (
    <LanguageContext.Provider value={{ lang, dir: lang === 'ar' ? 'rtl' : 'ltr', setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
