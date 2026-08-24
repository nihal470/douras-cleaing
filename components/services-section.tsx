'use client'

import { useState } from 'react'
import { Check, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/language-context'

const tabs = [
  {
    key: 'house',
    tabKey: 'services.tab.house',
    titleKey: 'services.house.title',
    descKey: 'services.house.desc',
    featureKeys: ['services.house.f1', 'services.house.f2', 'services.house.f3', 'services.house.f4'],
    image: '/genfresco/service5-800x437.webp',
  },
  {
    key: 'office',
    tabKey: 'services.tab.office',
    titleKey: 'services.office.title',
    descKey: 'services.office.desc',
    featureKeys: ['services.office.f1', 'services.office.f2', 'services.office.f3', 'services.office.f4'],
    image: '/genfresco/service6-800x437.webp',
  },
  {
    key: 'upholstery',
    tabKey: 'services.tab.upholstery',
    titleKey: 'services.upholstery.title',
    descKey: 'services.upholstery.desc',
    featureKeys: [
      'services.upholstery.f1',
      'services.upholstery.f2',
      'services.upholstery.f3',
      'services.upholstery.f4',
    ],
    image: '/genfresco/service7-800x437.webp',
  },
  {
    key: 'marble',
    tabKey: 'services.tab.marble',
    titleKey: 'services.marble.title',
    descKey: 'services.marble.desc',
    featureKeys: ['services.marble.f1', 'services.marble.f2', 'services.marble.f3', 'services.marble.f4'],
    image: '/genfresco/service8-800x437.webp',
  },
]

export function ServicesSection() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const current = tabs[active]

  return (
    <section id="services" className="relative bg-muted py-16 md:py-24 overflow-hidden">
      {/* bubbles decor */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/genfresco/bubble-l.webp" alt="" aria-hidden="true" className="absolute left-0 top-10 w-40 opacity-50" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/genfresco/bubble-r.png" alt="" aria-hidden="true" className="absolute right-0 top-24 w-40 opacity-50" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-14">
          <span className="eyebrow-pill">{t('services.eyebrow')}</span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl text-balance">
            {t('services.title')}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {tabs.map((tab, i) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActive(i)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                i === active
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-foreground hover:bg-primary/10'
              }`}
            >
              {t(tab.tabKey)}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div className="rounded-[2rem] border border-primary/20 bg-card p-4 md:p-6">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-10 items-center">
            <div className="px-2 md:px-6">
              <h3 className="text-2xl font-extrabold text-foreground md:text-3xl">{t(current.titleKey)}</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">{t(current.descKey)}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {current.featureKeys.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-foreground font-medium">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15">
                      <Check className="h-4 w-4 text-primary" />
                    </span>
                    {t(f)}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="group mt-8 inline-flex items-center justify-between gap-3 rounded-full bg-accent ps-6 pe-2 py-2 text-sm font-bold text-accent-foreground transition-transform hover:scale-[1.03]"
              >
                {t('services.readMore')}
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-card text-foreground">
                  <ArrowUpRight className="h-4 w-4 rtl-flip transition-transform group-hover:rotate-45" />
                </span>
              </a>
            </div>
            <div className="overflow-hidden rounded-[1.5rem]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.image || "/placeholder.svg"}
                alt={t(current.titleKey)}
                className="h-full w-full object-cover aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
