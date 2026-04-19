'use client'

import { useState } from 'react'
import { Phone, MessageCircle, Calendar, Clock, Shield, Star, CheckCircle, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          service,
          source: 'hero_form',
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to submit')
      }

      setIsSuccess(true)
      setName('')
      setPhone('')
      setService('')
    } catch {
      setError('Something went wrong. Please try again or call us directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="relative bg-card pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}
        aria-hidden="true"
      />
      {/* Overlay gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-card via-card/95 to-card/80" aria-hidden="true" />
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Large gradient circle top right */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        {/* Smaller gradient circle bottom left */}
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-primary/8 rounded-full blur-3xl" />
        {/* Dot pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }}
        />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary mb-6">
              <Star className="h-4 w-4 fill-primary" />
              <span>Trusted by 500+ Homes in Qatar</span>
            </div>

            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Professional Cleaning Services in Qatar
            </h1>
            
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground max-w-xl mx-auto lg:mx-0">
              Transform your space with expert cleaning for homes, offices, and commercial spaces. Quality service, affordable prices, on time — every time.
            </p>

            {/* Trust Signals */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <span>Response in 30 mins</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>Verified Staff</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-primary fill-primary" />
                <span>4.9 Google Rating</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button 
                size="lg" 
                className="w-full sm:w-auto gap-2 h-14 px-8 text-base font-semibold"
                asChild
              >
                <a href="tel:77389302">
                  <Phone className="h-5 w-5" />
                  Call Now: 77389302
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="w-full sm:w-auto gap-2 h-14 px-8 text-base font-semibold border-2"
                asChild
              >
                <a 
                  href="https://api.whatsapp.com/send?phone=97477389302&text=Hi%20Douras,%20I%27d%20like%20to%20book%20a%20cleaning%20service."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </div>

          {/* Quick Contact Form */}
          <div className="bg-background rounded-2xl border p-6 sm:p-8 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">Book Free Consultation</h2>
                <p className="text-sm text-muted-foreground">We&apos;ll call you within 30 minutes</p>
              </div>
            </div>

            {isSuccess ? (
              <div className="text-center py-8">
                <div className="flex justify-center mb-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Request Submitted!</h3>
                <p className="text-muted-foreground mb-4">We&apos;ll call you within 30 minutes.</p>
                <Button variant="outline" onClick={() => setIsSuccess(false)}>
                  Submit Another Request
                </Button>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="hero-name" className="sr-only">Your Name</label>
                  <input
                    id="hero-name"
                    type="text"
                    placeholder="Your Name *"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-input bg-card px-4 py-3.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label htmlFor="hero-phone" className="sr-only">Phone Number</label>
                  <input
                    id="hero-phone"
                    type="tel"
                    placeholder="Phone Number *"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-input bg-card px-4 py-3.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label htmlFor="hero-service" className="sr-only">Service Needed</label>
                  <select
                    id="hero-service"
                    className="w-full rounded-lg border border-input bg-card px-4 py-3.5 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  >
                    <option value="" disabled>Select Service *</option>
                    <option value="house">House Cleaning</option>
                    <option value="office">Office Cleaning</option>
                    <option value="sofa">Sofa Cleaning</option>
                    <option value="carpet">Carpet Cleaning</option>
                    <option value="marble">Marble Polishing</option>
                    <option value="manpower">Manpower Supply</option>
                  </select>
                </div>
                {error && (
                  <p className="text-sm text-destructive text-center">{error}</p>
                )}
                <Button type="submit" className="w-full h-14 text-base font-semibold" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Get Free Quote'
                  )}
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  By submitting, you agree to be contacted via phone or WhatsApp.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
