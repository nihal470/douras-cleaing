'use client'

import { Home, Building2, Sofa, Sparkles, Diamond, Users, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const services = [
  {
    icon: Home,
    title: 'House Cleaning',
    description: 'Complete home cleaning including regular, deep cleaning, and move-in/out services.',
    features: ['Regular cleaning', 'Deep cleaning', 'Kitchen & bathroom'],
    popular: true,
  },
  {
    icon: Building2,
    title: 'Office Cleaning',
    description: 'Professional office and commercial space cleaning for a productive work environment.',
    features: ['Daily maintenance', 'Floor polishing', 'Sanitization'],
    popular: false,
  },
  {
    icon: Sofa,
    title: 'Sofa Cleaning',
    description: 'Steam and shampoo washing for sofas, leaving them fresh and 80% dry.',
    features: ['Steam cleaning', 'Stain removal', 'Deodorizing'],
    popular: false,
  },
  {
    icon: Sparkles,
    title: 'Carpet Cleaning',
    description: 'Deep carpet cleaning with professional equipment for spotless results.',
    features: ['Deep extraction', 'Pet stain removal', 'Quick dry'],
    popular: false,
  },
  {
    icon: Diamond,
    title: 'Marble Polishing',
    description: 'Restore the shine of your marble floors with professional polishing services.',
    features: ['Grinding', 'Polishing', 'Sealing'],
    popular: false,
  },
  {
    icon: Users,
    title: 'Manpower Supply',
    description: 'Trained and verified staff for your hospitality and cleaning needs.',
    features: ['Trained staff', 'Background verified', 'Flexible hours'],
    popular: false,
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="relative bg-background py-16 md:py-24 overflow-hidden">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.04]"
        style={{ backgroundImage: 'url(/images/services-bg.jpg)' }}
        aria-hidden="true"
      />
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: '64px 64px',
          }}
        />
        {/* Gradient accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-primary/5 rounded-full blur-[100px]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            From homes to offices, we provide comprehensive cleaning solutions tailored to your needs.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className={`relative rounded-xl border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/30 ${
                service.popular ? 'ring-2 ring-primary' : ''
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Most Popular
                </div>
              )}
              
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Button 
                variant="outline" 
                className="w-full group"
                asChild
              >
                <a href="#contact">
                  Get Quote
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
