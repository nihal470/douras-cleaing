'use client'

import { useState } from 'react'
import { Check, ArrowUpRight } from 'lucide-react'

const tabs = [
  {
    key: 'house',
    tab: 'House Cleaning',
    title: 'House Cleaning',
    description:
      'We help maintain a clean, fresh, and comfortable home with consistent, high-quality cleaning tailored to your space.',
    features: ['Deep clean all areas', 'Dust, vacuum & mop', 'Safe eco products', 'Satisfaction guaranteed'],
    image: '/genfresco/service5-800x437.webp',
  },
  {
    key: 'office',
    tab: 'Office Cleaning',
    title: 'Office Cleaning',
    description:
      'Professional office and commercial space cleaning that keeps your workplace productive, hygienic, and presentable.',
    features: ['Daily maintenance', 'Floor polishing', 'Sanitization', 'Flexible scheduling'],
    image: '/genfresco/service6-800x437.webp',
  },
  {
    key: 'upholstery',
    tab: 'Sofa & Carpet',
    title: 'Sofa & Carpet Cleaning',
    description:
      'Steam and shampoo washing for sofas, chairs, car seats and carpets — leaving them fresh, sanitized and quick to dry.',
    features: ['Steam cleaning', 'Stain removal', 'Deodorizing', 'Quick dry finish'],
    image: '/genfresco/service7-800x437.webp',
  },
  {
    key: 'marble',
    tab: 'Marble & Floors',
    title: 'Marble Polishing',
    description:
      'Restore the shine of your marble and stone floors with professional grinding, polishing and sealing services.',
    features: ['Grinding & honing', 'High-gloss polishing', 'Sealing & protection', 'Crack repair'],
    image: '/genfresco/service8-800x437.webp',
  },
]

export function ServicesSection() {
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
          <span className="eyebrow-pill">Our Services</span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl text-balance">
            Comprehensive Cleaning Solutions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            We provide consistent, high-quality cleaning services designed to keep your home and
            office fresh, healthy, and beautifully maintained every single day.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {tabs.map((t, i) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setActive(i)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                i === active
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-foreground hover:bg-primary/10'
              }`}
            >
              {t.tab}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div className="rounded-[2rem] border border-primary/20 bg-card p-4 md:p-6">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-10 items-center">
            <div className="px-2 md:px-6">
              <h3 className="text-2xl font-extrabold text-foreground md:text-3xl">{current.title}</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">{current.description}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {current.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-foreground font-medium">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15">
                      <Check className="h-4 w-4 text-primary" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="group mt-8 inline-flex items-center justify-between gap-3 rounded-full bg-accent pl-6 pr-2 py-2 text-sm font-bold text-accent-foreground transition-transform hover:scale-[1.03]"
              >
                Read More
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-card text-foreground">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </span>
              </a>
            </div>
            <div className="overflow-hidden rounded-[1.5rem]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.image || "/placeholder.svg"}
                alt={current.title}
                className="h-full w-full object-cover aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
