import { Users, Clock, Award, CheckCircle } from 'lucide-react'

const stats = [
  { 
    value: '10+', 
    label: 'Years Experience', 
    icon: Award,
    description: 'Trusted expertise'
  },
  { 
    value: '500+', 
    label: 'Happy Clients', 
    icon: Users,
    description: 'Across Qatar'
  },
  { 
    value: '24/7', 
    label: 'Support Available', 
    icon: Clock,
    description: 'Always here for you'
  },
  { 
    value: '50+', 
    label: 'Trained Staff', 
    icon: CheckCircle,
    description: 'Verified professionals'
  },
]

export function StatsSection() {
  return (
    <section className="bg-primary py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {stats.map((stat) => (
            <div 
              key={stat.label} 
              className="text-center"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground/10 mb-3">
                <stat.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="text-3xl font-bold text-primary-foreground md:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-medium text-primary-foreground/90">
                {stat.label}
              </div>
              <div className="mt-0.5 text-xs text-primary-foreground/70 hidden sm:block">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
