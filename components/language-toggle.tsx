'use client'

import { Globe, Loader2 } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'

export function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, setLang, isTranslating } = useLanguage()

  return (
    <div
      data-no-translate
      dir="ltr"
      className={`inline-flex items-center gap-1 rounded-full border border-border bg-card p-0.5 ${className}`}
      role="group"
      aria-label="Language switcher"
    >
      {isTranslating ? (
        <span className="pl-2 pr-1 text-muted-foreground" aria-hidden="true">
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        </span>
      ) : (
        <span className="pl-2 pr-1 text-muted-foreground" aria-hidden="true">
          <Globe className="h-3.5 w-3.5" />
        </span>
      )}
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
          lang === 'en'
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('ar')}
        aria-pressed={lang === 'ar'}
        className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
          lang === 'ar'
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        العربية
      </button>
    </div>
  )
}
