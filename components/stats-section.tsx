const stats = [
  {
    value: '98%',
    label: 'Customer Satisfaction Rate',
    description: 'Delivering consistent, high-quality cleaning that keeps every space fresh and comfortable.',
  },
  {
    value: '4.9/5',
    label: 'Average Customer Rating',
    description: 'Trusted across Qatar for reliable, detail-focused cleaning with outstanding results every time.',
  },
  {
    value: '10+',
    label: 'Years of Work Experience',
    description: 'Bringing years of expertise to provide professional, efficient, and high-standard cleaning services.',
  },
]

export function StatsSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2rem] bg-muted px-6 py-12 md:px-12 md:py-16 overflow-hidden">
          {/* Floating soap */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/genfresco/soapp-1.webp"
            alt=""
            aria-hidden="true"
            className="absolute -top-6 left-1/2 hidden md:block w-28 -translate-x-1/2"
          />
          {/* Floating bottle */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/genfresco/can-1.webp"
            alt=""
            aria-hidden="true"
            className="absolute -bottom-4 right-6 hidden lg:block w-20"
          />

          <div className="relative grid gap-10 md:grid-cols-3 md:gap-0">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`text-center px-4 ${i < stats.length - 1 ? 'md:border-r md:border-dashed md:border-primary/30' : ''}`}
              >
                <div className="font-display text-5xl font-extrabold text-primary md:text-6xl">
                  {stat.value}
                </div>
                <div className="mt-3 text-lg font-bold text-foreground">{stat.label}</div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground max-w-xs mx-auto">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
