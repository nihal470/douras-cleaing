'use client'

import { useLanguage } from '@/lib/i18n/language-context'

const stats = [
  { value: 'stats.1.value', label: 'stats.1.label', description: 'stats.1.desc' },
  { value: 'stats.2.value', label: 'stats.2.label', description: 'stats.2.desc' },
  { value: 'stats.3.value', label: 'stats.3.label', description: 'stats.3.desc' },
]

export function StatsSection() {
  const { t } = useLanguage()

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2rem] bg-muted px-6 py-12 md:px-12 md:py-16 overflow-hidden">
          {/* Floating soap */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/genfresco/soapp-1.webp"
            alt=""
            aria-hidden="true"
            className="absolute -top-6 left-1/2 hidden md:block w-28 -translate-x-1/2"
          />
          {/* Floating bottle */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/genfresco/can-1.webp"
            alt=""
            aria-hidden="true"
            className="absolute -bottom-4 right-6 hidden lg:block w-20"
          />

          <div className="relative grid gap-10 md:grid-cols-3 md:gap-0">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`text-center px-4 ${i < stats.length - 1 ? 'md:border-e md:border-dashed md:border-primary/30' : ''}`}
              >
                <div className="font-display text-5xl font-extrabold text-primary md:text-6xl">
                  {t(stat.value)}
                </div>
                <div className="mt-3 text-lg font-bold text-foreground">{t(stat.label)}</div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground max-w-xs mx-auto">
                  {t(stat.description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
