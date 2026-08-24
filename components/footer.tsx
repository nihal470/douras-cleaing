'use client'

import { Phone, MessageCircle, Mail, MapPin } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/language-context'

const services = [
  'service.house',
  'service.office',
  'service.sofa',
  'service.carpet',
  'service.marble',
  'service.manpower',
]

const quickLinks = [
  { key: 'nav.services', href: '#services' },
  { key: 'nav.pricing', href: '#pricing' },
  { key: 'nav.faq', href: '/faq' },
  { key: 'nav.contact', href: '#contact' },
]

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="relative bg-foreground text-background overflow-hidden">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: 'url(/images/footer-bg.jpg)' }}
        aria-hidden="true"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/95 to-foreground/90" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="inline-flex items-center mb-4 rounded-lg bg-background px-3 py-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/douras-logo.png"
                alt="Douras"
                className="h-8 w-auto"
              />
            </a>
            <p className="text-sm text-background/70 mb-6 leading-relaxed">
              {t('footer.about')}
            </p>
            <div className="flex gap-4">
              <a 
                href="tel:50232247"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 hover:bg-background/20 transition-colors"
                aria-label="Call us"
              >
                <Phone className="h-5 w-5" />
              </a>
              <a 
                href="https://api.whatsapp.com/send?phone=97450232247&text="
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 hover:bg-background/20 transition-colors"
                aria-label="WhatsApp us"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a 
                href="mailto:info@douras.com"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 hover:bg-background/20 transition-colors"
                aria-label="Email us"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
              {t('footer.servicesTitle')}
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a 
                    href="#services" 
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {t(service)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <a 
                    href={link.href} 
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
              {t('footer.contactTitle')}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <a href="tel:50232247" className="text-sm hover:text-primary transition-colors">
                    5023 2247
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <a 
                    href="https://api.whatsapp.com/send?phone=97450232247&text="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm hover:text-primary transition-colors"
                  >
                    +974 5023 2247
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <a href="mailto:info@douras.com" className="text-sm hover:text-primary transition-colors">
                    info@douras.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />
                <div className="text-sm text-background/70">
                  {t('footer.location')}<br />
                  {t('footer.servingAll')}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-background/60">
              © {new Date().getFullYear()} Douras. {t('footer.rights')}
            </p>
            <div className="flex items-center gap-6 text-sm text-background/60">
              <a href="#" className="hover:text-background transition-colors">{t('footer.privacy')}</a>
              <a href="#" className="hover:text-background transition-colors">{t('footer.terms')}</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
