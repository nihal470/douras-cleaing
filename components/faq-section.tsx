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
    answer: 'Booking is simple! You can call us directly at 77389302, send a WhatsApp message, or fill out our contact form. We respond within 30 minutes and will confirm your booking immediately.',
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
    <section id="faq" className="bg-muted py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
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
              <a href="tel:77389302">
                <Phone className="mr-2 h-4 w-4" />
                Call 77389302
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a 
                href="https://wa.me/97477389302"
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
