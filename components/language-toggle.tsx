'use client'

import { useLanguage } from '@/lib/i18n/language-context'
import { Globe } from 'lucide-react'

export function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLanguage()

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border border-border bg-card p-0.5 text-sm font-semibold ${className}`}
      role="group"
      aria-label="Language selector"
    >
      <Globe className="ms-2 h-4 w-4 text-muted-foreground" aria-hidden="true" />
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-full px-3 py-1.5 transition-colors ${
          lang === 'en' ? 'bg-primary text-primary-foreground' : 'text-foreground hover:text-primary'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('ar')}
        aria-pressed={lang === 'ar'}
        className={`rounded-full px-3 py-1.5 transition-colors ${
          lang === 'ar' ? 'bg-primary text-primary-foreground' : 'text-foreground hover:text-primary'
        }`}
      >
        العربية
      </button>
    </div>
  )
}
