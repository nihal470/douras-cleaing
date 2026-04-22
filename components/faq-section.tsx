'use client'

import { Phone, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    question: 'How do I book a cleaning service?',
    answer: 'Booking is simple! You can call us directly at 50232247, send a WhatsApp message, or fill out our contact form. We respond within 30 minutes and will confirm your booking immediately.',
  },
  {
    question: 'What areas in Qatar do you serve?',
    answer: 'We serve all areas in Qatar including Doha, The Pearl, West Bay, Al Dafna, Lusail, Al Wakrah, Al Khor, and surrounding areas. Contact us to confirm service availability in your location.',
  },
  {
    question: 'Are your cleaning staff trained and verified?',
    answer: 'Yes, all our staff undergo rigorous background checks and comprehensive training. They are trained in professional cleaning techniques, safety protocols, and customer service to ensure the highest quality.',
  },
  {
    question: 'What cleaning products do you use?',
    answer: 'We use eco-friendly, professional-grade cleaning products that are safe for your family and pets. Our products are effective yet gentle, ensuring a thorough clean without harmful chemicals.',
  },
  {
    question: 'Can I reschedule or cancel my booking?',
    answer: 'Yes, you can reschedule or cancel your booking with at least 24 hours notice. Simply contact us via phone or WhatsApp, and we will accommodate your request without any extra charges.',
  },
  {
    question: 'Do you provide cleaning supplies and equipment?',
    answer: 'Yes, we bring all necessary cleaning supplies and professional equipment. You don\'t need to provide anything unless you have specific products you prefer us to use.',
  },
  {
    question: 'What is your response time?',
    answer: 'We pride ourselves on quick response times. We typically respond within 30 minutes during business hours, and same-day service may be available depending on our schedule.',
  },
  {
    question: 'Do you offer one-time cleaning or only regular plans?',
    answer: 'We offer both! Whether you need a one-time deep clean, move-in/out cleaning, or regular scheduled services, we have flexible options to meet your needs.',
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="relative bg-muted py-16 md:py-24 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Subtle wave pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M21.184 20c.357-.13.72-.264 1.088-.402l1.768-.661C33.64 15.347 39.647 14 50 14c10.271 0 15.362 1.222 24.629 4.928.955.383 1.869.74 2.75 1.072h6.225c-2.51-.73-5.139-1.691-8.233-2.928C65.888 13.278 60.562 12 50 12c-10.626 0-16.855 1.397-26.66 5.063l-1.767.662c-2.475.923-4.66 1.674-6.724 2.275h6.335z' fill='%23000' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          }}
        />
        {/* Gradient blob */}
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/4 rounded-full blur-[100px]" />
      </div>
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Find answers to common questions about our cleaning services.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="rounded-lg border bg-card px-6 data-[state=open]:ring-2 data-[state=open]:ring-primary/20"
            >
              <AccordionTrigger className="text-left font-semibold hover:no-underline py-5 text-foreground">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 text-center bg-card rounded-xl border p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-foreground mb-2">Still have questions?</h3>
          <p className="text-muted-foreground mb-6">
            Can&apos;t find the answer you&apos;re looking for? Contact our support team.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild>
              <a href="tel:50232247">
                <Phone className="mr-2 h-4 w-4" />
                Call 50232247
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a 
                href="https://api.whatsapp.com/send?phone=97450232247&text="
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp Us
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
