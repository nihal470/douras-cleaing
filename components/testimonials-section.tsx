import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Ahmed Al-Thani',
    role: 'Homeowner, The Pearl',
    content: 'I had an excellent experience with Douras. The team was professional, thorough, and efficient. The cleaning was top-notch, and their attention to detail really stood out. Highly recommend!',
    rating: 5,
    initials: 'AA',
  },
  {
    name: 'Fatima Hassan',
    role: 'Villa Owner, Al Dafna',
    content: 'I recently hired Douras, and I\'m absolutely thrilled with the results. The team was not only efficient but also exceptionally thorough in every aspect of their work. Highly recommended!',
    rating: 5,
    initials: 'FH',
  },
  {
    name: 'Mohammad Khan',
    role: 'Office Manager, West Bay',
    content: 'I am genuinely impressed with Douras cleaning services. Their professionalism and affordability stand out when compared to other options. Great value for money.',
    rating: 5,
    initials: 'MK',
  },
  {
    name: 'Sara Al-Mahmoud',
    role: 'Apartment Owner, Lusail',
    content: 'The cleaning team did an excellent job. They are hardworking, efficient, and always ensure everything is spotless. Their attention to detail and professionalism are impressive.',
    rating: 5,
    initials: 'SA',
  },
]

export function TestimonialsSection() {
  return (
    <section className="relative bg-card py-16 md:py-24 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Diagonal lines pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, currentColor 35px, currentColor 36px)`,
          }}
        />
        {/* Gradient blobs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary mb-4">
            <Star className="h-4 w-4 fill-primary" />
            <span>4.9 rating on Google</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our satisfied customers have to say.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="relative rounded-xl border bg-background p-6 sm:p-8"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/10" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                &quot;{testimonial.content}&quot;
              </p>
              
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                  {testimonial.initials}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
