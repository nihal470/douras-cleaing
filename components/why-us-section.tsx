import { Shield, Clock, Award, ThumbsUp, Sparkles, HeadphonesIcon } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Verified Staff',
    description: 'All our cleaning professionals undergo thorough background checks and verification.',
  },
  {
    icon: Clock,
    title: '30-Min Response',
    description: 'Quick response times. We get back to you within 30 minutes during business hours.',
  },
  {
    icon: Award,
    title: '10+ Years Experience',
    description: 'Decade of experience serving homes and businesses across Qatar.',
  },
  {
    icon: ThumbsUp,
    title: 'Satisfaction Guaranteed',
    description: 'Not happy with our service? We will re-clean at no extra cost.',
  },
  {
    icon: Sparkles,
    title: 'Eco-Friendly Products',
    description: 'We use professional, eco-friendly cleaning products safe for your family.',
  },
  {
    icon: HeadphonesIcon,
    title: '24/7 Support',
    description: 'Round-the-clock support for emergencies and urgent cleaning needs.',
  },
]

export function WhyUsSection() {
  return (
    <section className="relative bg-card py-16 md:py-24 overflow-hidden">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.03]"
        style={{ backgroundImage: 'url(/images/why-us-bg.jpg)' }}
        aria-hidden="true"
      />
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Radial gradient center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-gradient-to-r from-primary/3 via-primary/5 to-primary/3 rounded-full blur-[80px]" />
        {/* Cross-hatch subtle pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, currentColor 0px, currentColor 1px, transparent 1px, transparent 50px), repeating-linear-gradient(90deg, currentColor 0px, currentColor 1px, transparent 1px, transparent 50px)`,
          }}
        />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Why Choose Douras?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We&apos;re committed to providing exceptional cleaning services with professionalism and care.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex gap-4 rounded-xl border bg-background p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
