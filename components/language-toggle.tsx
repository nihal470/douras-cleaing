'use client'

import { useLanguage } from '@/lib/language-context'

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <div
      className="inline-flex items-center rounded-full border border-border bg-card/80 p-1 shadow-sm"
      role="group"
      aria-label="Language selection"
    >
      <button
        type="button"
        aria-pressed={language === 'en'}
        onClick={() => setLanguage('en')}
        className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-all duration-200 ${
          language === 'en'
            ? 'bg-primary text-primary-foreground shadow-sm'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        }`}
      >
        EN
      </button>
      <span className="px-0.5 text-xs text-muted-foreground" aria-hidden="true">
        |
      </span>
      <button
        type="button"
        aria-pressed={language === 'ar'}
        onClick={() => setLanguage('ar')}
        className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-all duration-200 ${
          language === 'ar'
            ? 'bg-primary text-primary-foreground shadow-sm'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        }`}
        lang="ar"
      >
        العربية
      </button>
    </div>
  )
}
