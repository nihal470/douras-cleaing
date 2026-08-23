'use client'

import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { translations, type Language, type TranslationTree } from './translations'

type LanguageContextValue = {
  lang: Language
  dir: 'ltr' | 'rtl'
  setLang: (lang: Language) => void
  toggle: () => void
  t: TranslationTree
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const STORAGE_KEY = 'douras-lang'

function applyDocumentLang(lang: Language) {
  if (typeof document === 'undefined') return
  const html = document.documentElement
  html.lang = lang
  html.dir = lang === 'ar' ? 'rtl' : 'ltr'
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>('en')

  // Load persisted language on mount
  useEffect(() => {
    const stored = (typeof window !== 'undefined'
      ? window.localStorage.getItem(STORAGE_KEY)
      : null) as Language | null
    if (stored === 'en' || stored === 'ar') {
      setLangState(stored)
      applyDocumentLang(stored)
    } else {
      applyDocumentLang('en')
    }
  }, [])

  const setLang = useCallback((next: Language) => {
    setLangState(next)
    applyDocumentLang(next)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, next)
    }
  }, [])

  const toggle = useCallback(() => {
    setLang(lang === 'en' ? 'ar' : 'en')
  }, [lang, setLang])

  const value: LanguageContextValue = {
    lang,
    dir: lang === 'ar' ? 'rtl' : 'ltr',
    setLang,
    toggle,
    t: translations[lang],
  }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
