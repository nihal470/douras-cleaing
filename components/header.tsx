'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Phone, MapPin, Mail, Menu, X, ChevronDown, ArrowUpRight, Youtube, Linkedin, Facebook, Instagram } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/language-context'
import { LanguageToggle } from '@/components/language-toggle'

const socials = [
  { name: 'YouTube', href: '#', icon: Youtube },
  { name: 'LinkedIn', href: '#', icon: Linkedin },
  { name: 'Facebook', href: '#', icon: Facebook },
  { name: 'Instagram', href: '#', icon: Instagram },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const pathname = usePathname()
  const { t } = useLanguage()

  const serviceLinks = [
    { name: t.services.sofa, href: '/sofa-cleaning' },
    { name: t.services.carSeat, href: '/car-seat-cleaning' },
    { name: t.services.chair, href: '/chair-cleaning' },
    { name: t.services.residential, href: '/residential-cleaning' },
    { name: t.services.carpet, href: '/carpet-cleaning' },
    { name: t.services.mattress, href: '/mattress-cleaning' },
    { name: t.services.hospitality, href: '/hospitality-cleaning' },
  ]

  const navigation = [
    { name: t.nav.home, href: '/' },
    { name: t.nav.services, href: '#services', children: serviceLinks },
    { name: t.nav.pricing, href: '#pricing' },
    { name: t.nav.faq, href: '/faq' },
    { name: t.nav.contact, href: '#contact' },
  ]

  const servicePaths = serviceLinks.map((s) => s.href)
  const isServiceActive = servicePaths.includes(pathname)

  const isNavActive = (item: { href: string; children?: { href: string }[] }) => {
    if (item.children) return isServiceActive
    if (item.href === '/') return pathname === '/'
    if (item.href.startsWith('/')) return pathname === item.href
    return false
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top utility bar */}
      <div className="hidden md:block bg-secondary text-secondary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-11 items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                {t.topbar.location}
              </span>
              <span className="hidden lg:flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                {t.topbar.email}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <LanguageToggle />
              <div className="flex items-center gap-2">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    aria-label={s.name}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-card text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <s.icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="bg-card/95 backdrop-blur-sm border-b">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 lg:h-20 items-center justify-between gap-4">
            {/* Logo + Call us */}
            <div className="flex items-center gap-6">
              <a href="/" className="flex items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/douras-logo.png" alt="Douras" className="h-8 lg:h-9 w-auto" />
              </a>
              <a href="tel:50232247" className="hidden xl:flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </span>
                <span className="leading-tight">
                  <span className="block text-xs text-muted-foreground">{t.nav.callUs}</span>
                  <span className="block text-base font-bold text-foreground">5023 2247</span>
                </span>
              </a>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex md:items-center md:gap-7">
              {navigation.map((item) =>
                item.children ? (
                  <div key={item.name} className="relative group">
                    <button
                      type="button"
                      aria-current={isNavActive(item) ? 'page' : undefined}
                      className={`flex items-center gap-1 text-sm font-semibold transition-colors hover:text-primary ${isNavActive(item) ? 'text-primary' : 'text-foreground'}`}
                    >
                      {item.name}
                      <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                    </button>
                    <div className="absolute start-1/2 -translate-x-1/2 rtl:translate-x-1/2 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                      <div className="min-w-52 rounded-2xl border bg-card shadow-xl p-2">
                        <a
                          href="#services"
                          className="block rounded-xl px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted hover:text-primary"
                        >
                          {t.nav.allServices}
                        </a>
                        {item.children.map((child) => (
                          <a
                            key={child.name}
                            href={child.href}
                            aria-current={pathname === child.href ? 'page' : undefined}
                            className={`block rounded-xl px-4 py-2.5 text-sm font-medium hover:bg-muted hover:text-primary ${pathname === child.href ? 'bg-muted text-primary' : 'text-foreground'}`}
                          >
                            {child.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    aria-current={isNavActive(item) ? 'page' : undefined}
                    className={`text-sm font-semibold transition-colors hover:text-primary ${isNavActive(item) ? 'text-primary' : 'text-foreground'}`}
                  >
                    {item.name}
                  </a>
                )
              )}
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-primary px-5 lg:px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              {t.nav.makeAppointment}
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-foreground/20">
                <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
              </span>
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-foreground hover:bg-muted"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t py-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-semibold text-muted-foreground">{t.common.language}</span>
                <LanguageToggle />
              </div>
              <div className="space-y-1">
                {navigation.map((item) =>
                  item.children ? (
                    <div key={item.name}>
                      <button
                        type="button"
                        aria-current={isNavActive(item) ? 'page' : undefined}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-semibold hover:bg-muted ${isNavActive(item) ? 'text-primary' : 'text-foreground'}`}
                        onClick={() => setServicesOpen(!servicesOpen)}
                      >
                        {item.name}
                        <ChevronDown className={`h-5 w-5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {servicesOpen && (
                        <div className="ms-3 mt-1 space-y-1 border-s ps-3">
                          <a
                            href="#services"
                            className="block rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {t.nav.allServices}
                          </a>
                          {item.children.map((child) => (
                            <a
                              key={child.name}
                              href={child.href}
                              aria-current={pathname === child.href ? 'page' : undefined}
                              className={`block rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted hover:text-foreground ${pathname === child.href ? 'text-primary' : 'text-muted-foreground'}`}
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {child.name}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <a
                      key={item.name}
                      href={item.href}
                      aria-current={isNavActive(item) ? 'page' : undefined}
                      className={`block rounded-lg px-3 py-2.5 text-base font-semibold hover:bg-muted ${isNavActive(item) ? 'text-primary' : 'text-foreground'}`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  )
                )}
              </div>
              <div className="mt-4 pt-4 border-t flex flex-col gap-3">
                <a
                  href="tel:50232247"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary px-5 py-3 text-sm font-semibold text-primary"
                >
                  <Phone className="h-4 w-4" />
                  {t.nav.call}: 5023 2247
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t.nav.makeAppointment}
                  <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                </a>
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}
