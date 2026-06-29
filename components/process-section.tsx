const steps = [
  {
    number: '01',
    title: 'Book Your Cleaning Service',
    description:
      'Easily schedule your cleaning service at a time that fits your routine — quick, simple, and hassle-free.',
    image: '/genfresco/cleaning-step-1-1.webp',
  },
  {
    number: '02',
    title: 'Our Team Cleans Your Space',
    description:
      'Our trained and verified professionals arrive on time and clean your space with meticulous attention to detail.',
    image: '/genfresco/cln-3-1.webp',
  },
  {
    number: '03',
    title: 'Enjoy Your Fresh Home',
    description:
      'Sit back and unwind while we keep your home fresh, clean, and perfectly cared for every single day.',
    image: '/genfresco/cleaning-step-3-1.webp',
  },
]

export function ProcessSection() {
  return (
    <section className="relative bg-primary py-16 md:py-24 overflow-hidden text-primary-foreground">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Intro */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-4 py-2 text-sm font-semibold text-primary-foreground">
              Our Process
            </span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl lg:text-5xl text-balance">
              Simple Steps To A Cleaner Space
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80 max-w-md text-pretty">
              We deliver reliable, high-quality cleaning services that keep your home fresh,
              hygienic, and perfectly maintained every day.
            </p>
          </div>

          {/* Steps */}
          <div className="space-y-6">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative flex items-center gap-5 rounded-[2rem] bg-card p-6 md:p-8 text-foreground"
              >
                <div className="absolute -top-5 left-6 flex h-14 w-14 items-center justify-center rounded-full bg-accent font-display text-xl font-extrabold text-accent-foreground">
                  {step.number}
                </div>
                <div className="flex-1 pt-4">
                  <h3 className="text-xl font-extrabold md:text-2xl">{step.title}</h3>
                  <div className="my-3 h-px w-16 bg-border" />
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={step.image || "/placeholder.svg"}
                  alt=""
                  aria-hidden="true"
                  className="hidden sm:block w-28 md:w-36 shrink-0 opacity-90"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
