import { Header } from '@/components/header'
import { FAQSection } from '@/components/faq-section'
import { Footer } from '@/components/footer'
import { StickyBottomBar } from '@/components/sticky-bottom-bar'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FAQ | Douras Cleaning Services Qatar',
  description: 'Find answers to frequently asked questions about our cleaning services in Qatar. Learn about booking, pricing, service areas, and more.',
}

export default function FAQPage() {
  return (
    <>
      <Header />
      <main className="pb-20 md:pb-0 pt-16">
        <FAQSection />
      </main>
      <Footer />
      <StickyBottomBar />
    </>
  )
}
