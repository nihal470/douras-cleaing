'use client'

import { MessageCircle, ArrowUpRight, ShieldCheck } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative pt-16 md:pt-[124px]">
      <div className="relative mx-auto max-w-[1600px]">
        <div className="relative min-h-[560px] md:min-h-[640px] lg:min-h-[760px] overflow-hidden">
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: 'url(/genfresco/h1-img1.webp)' }}
            aria-hidden="true"
          />
          {/* Readability overlay - fades from left */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(20,40,10,0.78) 0%, rgba(20,40,10,0.45) 45%, rgba(20,40,10,0.05) 75%)',
            }}
            aria-hidden="true"
          />

          {/* Content */}
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full">
            <div className="flex min-h-[560px] md:min-h-[640px] lg:min-h-[760px] flex-col justify-center max-w-2xl py-16">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/20 px-4 py-2 text-sm font-semibold text-primary-foreground backdrop-blur-sm ring-1 ring-primary-foreground/20">
                <ShieldCheck className="h-4 w-4" />
                Trusted by 500+ Homes in Qatar
              </span>

              <h1 className="mt-6 text-balance text-4xl font-extrabold leading-[1.05] text-primary-foreground sm:text-5xl lg:text-6xl">
                Professional Care For Every Space
              </h1>

              <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/85">
                Spend less time worrying about cleaning and more time enjoying a
                spotless, healthy, and beautifully refreshed environment across Qatar.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a
                  href="#services"
                  className="group inline-flex items-center justify-between gap-3 rounded-full bg-accent pl-7 pr-2 py-2 text-base font-bold text-accent-foreground transition-transform hover:scale-[1.03]"
                >
                  Our Services
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-card text-foreground">
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
                  </span>
                </a>
                <a
                  href="https://api.whatsapp.com/send?phone=97450232247&text=Hi%20Douras,%20I%27d%20like%20to%20book%20a%20cleaning%20service."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary-foreground/40 px-7 py-3.5 text-base font-semibold text-primary-foreground backdrop-blur-sm transition-colors hover:bg-primary-foreground hover:text-foreground"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>

          {/* 24H support rotating badge */}
          <div className="absolute bottom-8 right-8 hidden lg:flex h-32 w-32 items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-primary/90 backdrop-blur-sm" />
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_12s_linear_infinite]">
              <defs>
                <path id="circlePath" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
              </defs>
              <text fill="white" fontSize="9" fontWeight="700" letterSpacing="2">
                <textPath href="#circlePath" startOffset="0%">
                  • SUPPORT 24H • SUPPORT 24H
                </textPath>
              </text>
            </svg>
            <ShieldCheck className="relative h-10 w-10 text-primary-foreground" />
          </div>
        </div>
      </div>
    </section>
  )
}
