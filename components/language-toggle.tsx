'use client'

import { Globe } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/language-context'

export function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLanguage()

  return (
    <div
      className={`inline-flex items-center rounded-full border border-border bg-card p-0.5 text-xs font-semibold ${className}`}
      role="group"
      aria-label="Language switcher"
    >
      <Globe className="mx-1.5 h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-full px-2.5 py-1 transition-colors ${
          lang === 'en'
            ? 'bg-primary text-primary-foreground'
            : 'text-foreground hover:text-primary'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('ar')}
        aria-pressed={lang === 'ar'}
        className={`rounded-full px-2.5 py-1 transition-colors ${
          lang === 'ar'
            ? 'bg-primary text-primary-foreground'
            : 'text-foreground hover:text-primary'
        }`}
      >
        العربية
      </button>
    </div>
  )
}
