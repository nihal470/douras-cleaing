import { Check, ArrowUpRight } from 'lucide-react'

const points = ['Professional & Verified Team', 'Reliable Service Quality', 'Safe & Hygienic Products', '24/7 Support Available']

export function WhyUsSection() {
  return (
    <section className="relative bg-background py-16 md:py-24 overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] rounded-bl-[5rem]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/genfresco/service-single3.webp"
                alt="Douras cleaning professional at work"
                className="h-full w-full object-cover aspect-[4/3]"
              />
            </div>
            {/* Award badge card */}
            <div className="absolute -bottom-6 right-6 flex items-center gap-3 rounded-2xl bg-muted p-4 shadow-lg max-w-[240px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/genfresco/arward.webp" alt="Award winning service" className="h-14 w-auto" />
              <span className="text-sm font-bold text-foreground leading-tight">
                Certified &amp; Award Winning Service
              </span>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="eyebrow-pill">Who We Are</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl text-balance">
              Crafting Spotless, Healthier Living Spaces
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed text-pretty">
              Douras delivers reliable, high-quality cleaning services that keep your home and office
              fresh, hygienic, and perfectly maintained every single day across Qatar.
            </p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-3 font-semibold text-foreground">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-4 w-4" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#contact"
                className="group inline-flex items-center justify-between gap-3 rounded-full bg-primary pl-7 pr-2 py-2 text-base font-bold text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                Discover More
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-card text-foreground">
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
                </span>
              </a>
              <a href="tel:50232247" className="text-lg font-bold text-foreground hover:text-primary">
                Call Us: 5023 2247
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
