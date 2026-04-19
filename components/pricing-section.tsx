'use client'

import { Check, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

const plans = [
  {
    name: 'Basic',
    description: 'Perfect for small apartments',
    price: '400',
    period: 'Month',
    features: [
      '1 visit per week',
      '4 visits per month',
      'General cleaning',
      'Floor mopping',
      'Bathroom cleaning',
    ],
    popular: false,
  },
  {
    name: 'Standard',
    description: 'Ideal for families',
    price: '800',
    period: 'Month',
    features: [
      '2 visits per week',
      '8 visits per month',
      'Deep cleaning',
      'Kitchen cleaning',
      'Laundry service',
      'Window cleaning',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    description: 'Complete home care',
    price: '1200',
    period: 'Month',
    features: [
      '3 visits per week',
      '12 visits per month',
      'Full deep cleaning',
      'All rooms included',
      'Ironing service',
      'Priority support',
    ],
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="relative bg-muted py-16 md:py-24 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Gradient orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/4 rounded-full blur-[80px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
        {/* Subtle circle pattern */}
        <div 
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            House Cleaning Plans
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your needs. All plans include trained, verified staff.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-xl bg-card p-6 sm:p-8 ${
                plan.popular 
                  ? 'ring-2 ring-primary shadow-xl scale-[1.02]' 
                  : 'border'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                  Most Popular
                </div>
              )}

              <div className="text-center">
                <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
                
                <div className="mt-6 flex items-baseline justify-center gap-1">
                  <span className="text-lg font-medium text-muted-foreground">QR</span>
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">/{plan.period}</span>
                </div>
              </div>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button 
                className={`w-full mt-8 ${plan.popular ? '' : 'variant-outline'}`}
                variant={plan.popular ? 'default' : 'outline'}
                asChild
              >
                <a 
                  href={`https://api.whatsapp.com/send?phone=97477389302&text=Hi%20Douras,%20I%27m%20interested%20in%20the%20${plan.name}%20plan%20(QR${plan.price}/month).`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Book {plan.name}
                </a>
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-card rounded-xl border p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-foreground mb-2">Need a Custom Plan?</h3>
          <p className="text-muted-foreground mb-6">
            We can create a customized cleaning schedule that fits your specific requirements.
          </p>
          <Button variant="outline" size="lg" asChild>
            <a href="#contact">Get Custom Quote</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
