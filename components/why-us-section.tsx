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
    <section className="bg-card py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
