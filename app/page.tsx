import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { StatsSection } from '@/components/stats-section'
import { ServicesSection } from '@/components/services-section'
import { WhyUsSection } from '@/components/why-us-section'
import { ProcessSection } from '@/components/process-section'
import { BookingCalculator } from '@/components/booking-calculator'
import { PricingSection } from '@/components/pricing-section'
import { TestimonialsSection } from '@/components/testimonials-section'

import { ContactSection } from '@/components/contact-section'
import { Footer } from '@/components/footer'
import { StickyBottomBar } from '@/components/sticky-bottom-bar'

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="pb-20 md:pb-0">
        <HeroSection />
        <BookingCalculator />
        <StatsSection />
        <ServicesSection />
        <WhyUsSection />
        <ProcessSection />
        <PricingSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <StickyBottomBar />
    </>
  )
}
