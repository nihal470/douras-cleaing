'use client'

import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { translations, type Lang } from './translations'

type LanguageContextValue = {
  lang: Lang
  dir: 'ltr' | 'rtl'
  setLang: (lang: Lang) => void
  toggleLang: () => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const STORAGE_KEY = 'douras-lang'

function applyDocumentLang(lang: Lang) {
  if (typeof document === 'undefined') return
  const dir = lang === 'ar' ? 'rtl' : 'ltr'
  document.documentElement.lang = lang
  document.documentElement.dir = dir
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  // Load persisted language on mount
  useEffect(() => {
    const stored = (typeof window !== 'undefined' && window.localStorage.getItem(STORAGE_KEY)) as Lang | null
    if (stored === 'ar' || stored === 'en') {
      setLangState(stored)
      applyDocumentLang(stored)
    } else {
      applyDocumentLang('en')
    }
  }, [])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    applyDocumentLang(next)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, next)
    }
  }, [])

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'ar' : 'en')
  }, [lang, setLang])

  const t = useCallback(
    (key: string): string => {
      const dict = translations[lang] as Record<string, string>
      if (dict[key] !== undefined) return dict[key]
      const fallback = translations.en as Record<string, string>
      return fallback[key] ?? key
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
