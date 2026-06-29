'use client'

import { Check, ArrowUpRight } from 'lucide-react'

const plans = [
  {
    name: 'Basic',
    description: 'Perfect for small apartments',
    price: '400',
    period: 'month',
    features: ['1 visit per week', '4 visits per month', 'General cleaning', 'Floor mopping', 'Bathroom cleaning'],
    popular: false,
  },
  {
    name: 'Standard',
    description: 'Ideal for families',
    price: '800',
    period: 'month',
    features: ['2 visits per week', '8 visits per month', 'Deep cleaning', 'Kitchen cleaning', 'Laundry service', 'Window cleaning'],
    popular: true,
  },
  {
    name: 'Premium',
    description: 'Complete home care',
    price: '1200',
    period: 'month',
    features: ['3 visits per week', '12 visits per month', 'Full deep cleaning', 'All rooms included', 'Ironing service', 'Priority support'],
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="relative bg-background py-16 md:py-24 overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <span className="eyebrow-pill">Our Pricing</span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl text-balance">
            The best pricing to help you!
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Choose the plan that fits your needs. All plans include trained, verified staff.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 lg:gap-8 items-center">
          {plans.map((plan) => {
            const accent = plan.popular
            return (
              <div
                key={plan.name}
                className={`relative rounded-[2rem] p-8 ${
                  accent
                    ? 'bg-primary text-primary-foreground shadow-2xl md:scale-105'
                    : 'bg-muted text-foreground'
                }`}
              >
                {accent && (
                  <div className="absolute top-6 right-6 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                    Popular
                  </div>
                )}

                <h3 className={`text-lg font-bold ${accent ? 'text-primary-foreground' : 'text-foreground'}`}>
                  {plan.name}
                </h3>
                <p className={`mt-1 text-sm ${accent ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                  {plan.description}
                </p>

                <div className="mt-6 flex items-end gap-1">
                  <span className={`font-display text-5xl font-extrabold ${accent ? 'text-primary-foreground' : 'text-primary'}`}>
                    QR{plan.price}
                  </span>
                  <span className={`mb-2 text-sm ${accent ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                    /{plan.period}
                  </span>
                </div>

                <div className={`my-6 h-px ${accent ? 'bg-primary-foreground/20' : 'bg-border'}`} />

                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm">
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full ${
                          accent ? 'bg-primary-foreground/20' : 'bg-primary/15'
                        }`}
                      >
                        <Check className={`h-3.5 w-3.5 ${accent ? 'text-primary-foreground' : 'text-primary'}`} />
                      </span>
                      <span className={accent ? 'text-primary-foreground/90' : 'text-muted-foreground'}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`https://api.whatsapp.com/send?phone=97450232247&text=Hi%20Douras,%20I%27m%20interested%20in%20the%20${plan.name}%20plan%20(QR${plan.price}/month).`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group mt-8 inline-flex w-full items-center justify-between gap-3 rounded-full pl-6 pr-2 py-2 text-sm font-bold transition-transform hover:scale-[1.02] ${
                    accent ? 'bg-accent text-accent-foreground' : 'bg-primary text-primary-foreground'
                  }`}
                >
                  Book {plan.name}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-card text-foreground">
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                  </span>
                </a>
              </div>
            )
          })}
        </div>

        <div className="mt-12 text-center rounded-[2rem] bg-muted p-8">
          <h3 className="text-xl font-extrabold text-foreground mb-2">Need a Custom Plan?</h3>
          <p className="text-muted-foreground mb-6">
            We can create a customized cleaning schedule that fits your specific requirements.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-6 py-3 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Get Custom Quote
          </a>
        </div>
      </div>
    </section>
  )
}
