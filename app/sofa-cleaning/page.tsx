'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { 
  Phone, 
  MessageCircle, 
  Droplets,
  Wind,
  Sparkles,
  Clock,
  CheckCircle,
  MapPin,
  Calendar,
  ArrowRight,
  Star,
  Shield,
  Zap,
  Home,
  Sofa
} from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function SofaCleaningPage() {
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [location, setLocation] = useState('')
  const [seats, setSeats] = useState('')
  const [date, setDate] = useState('')

  const handleWhatsAppBooking = () => {
    const message = `Hi, I want sofa cleaning service.

*My Details:*
- Name: ${name || 'Not provided'}
- Mobile: ${mobile || 'Not provided'}
- Location: ${location || 'Not provided'}
- Number of Seats: ${seats || 'Not provided'}
- Preferred Date: ${date || 'Not provided'}

Please send details and availability. Thank you!`
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://api.whatsapp.com/send?phone=97450232247&text=${encodedMessage}`, '_blank')
  }

  const handleQuickWhatsApp = () => {
    const message = 'Hi, I want sofa cleaning service. Please send details and availability.'
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://api.whatsapp.com/send?phone=97450232247&text=${encodedMessage}`, '_blank')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl text-foreground">Douras</span>
            </Link>
            <div className="hidden md:flex items-center gap-4">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
                Home
              </Link>
              <a href="tel:5023 2247" className="flex items-center gap-2 text-sm font-medium text-primary">
                <Phone className="h-4 w-4" />
                5023 2247
              </a>
              <Button size="sm" className="gap-2" onClick={handleQuickWhatsApp}>
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </Button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 bg-foreground text-background overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(/images/sofa-cleaning-hero.jpg)' }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/95 to-foreground/80" aria-hidden="true" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-1.5 text-sm text-primary mb-6">
              <Home className="h-4 w-4" />
              Doorstep Service in Qatar
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance">
              Professional Sofa Cleaning at Your Doorstep
            </h1>
            
            <p className="text-xl md:text-2xl text-background/80 mb-8">
              Steam &amp; Shampoo Deep Cleaning - Dust Removal - 80% Machine Drying
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button size="lg" className="h-14 px-8 text-lg gap-2" asChild>
                <a href="#booking">
                  <Calendar className="h-5 w-5" />
                  Book Now
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="h-14 px-8 text-lg gap-2 bg-[#25D366] border-[#25D366] text-white hover:bg-[#20BD5A] hover:border-[#20BD5A]"
                onClick={handleQuickWhatsApp}
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp Us
              </Button>
            </div>

            {/* Quick Price Preview */}
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>Starting from <strong className="text-primary">QR 30</strong>/seat</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>80% Machine Drying</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>Same Day Service</span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="relative border-t border-background/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-wrap justify-center md:justify-start gap-8 text-sm text-background/70">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                <span>4.9 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>Verified Staff</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <span>Quick Response</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                <span>Professional Equipment</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Description */}
      <section className="py-16 md:py-20 bg-card">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Expert Sofa Cleaning Services
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We provide professional sofa cleaning services in Qatar using advanced steam and shampoo techniques. 
            Our service removes deep dust, stains, bacteria, and odors while ensuring hygienic and fresh sofas.
          </p>
        </div>
      </section>

      {/* Cleaning Methods */}
      <section className="py-16 md:py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How We Work
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our 4-step professional cleaning process ensures thorough cleaning and fast drying
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Droplets,
                title: 'Steam Cleaning',
                description: 'High-temperature steam cleaning removes deep dirt, bacteria, and germs from sofa fabric.',
                color: 'bg-blue-500'
              },
              {
                icon: Sparkles,
                title: 'Shampoo Washing',
                description: 'Professional fabric-safe shampoo removes stains and refreshes sofa material.',
                color: 'bg-purple-500'
              },
              {
                icon: Wind,
                title: 'Dust Extraction',
                description: 'Deep vacuum extraction removes hidden dust particles and allergens.',
                color: 'bg-orange-500'
              },
              {
                icon: Zap,
                title: 'Machine Drying (80%)',
                description: 'High-speed drying machines ensure sofas are almost dry and ready to use quickly.',
                color: 'bg-primary',
                highlight: true
              }
            ].map((method, index) => (
              <div 
                key={index}
                className={`relative p-6 rounded-2xl border ${method.highlight ? 'bg-primary/5 border-primary' : 'bg-card border-border'}`}
              >
                {method.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    Key Feature
                  </div>
                )}
                <div className={`h-14 w-14 rounded-xl ${method.color} flex items-center justify-center mb-4`}>
                  <method.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{method.title}</h3>
                <p className="text-sm text-muted-foreground">{method.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Types */}
      <section className="py-16 md:py-20 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Service Types
            </h2>
            <p className="text-muted-foreground">
              We handle all types of sofas with specialized care
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: Sofa,
                title: 'Fabric Sofa Cleaning',
                description: 'Deep cleaning for all fabric sofas with safe chemical treatment.'
              },
              {
                icon: Sparkles,
                title: 'Leather Sofa Cleaning',
                description: 'Safe cleaning and polishing for leather sofas to maintain shine and quality.'
              },
              {
                icon: Zap,
                title: 'Stain Removal Treatment',
                description: 'Special treatment for removing tough stains, spots, and odor issues.'
              }
            ].map((service, index) => (
              <div key={index} className="p-6 rounded-2xl border bg-background hover:shadow-lg transition-shadow">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 md:py-20 bg-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Transparent Pricing
            </h2>
            <p className="text-muted-foreground">
              Clear pricing for all sofa types and sizes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Standard Pricing */}
            <div className="bg-card rounded-2xl border p-6">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Sofa className="h-5 w-5 text-primary" />
                Standard Pricing
              </h3>
              <p className="text-sm text-muted-foreground mb-4">Per seat pricing</p>
              <div className="space-y-3">
                {[
                  { seats: '1 Seat', price: '30' },
                  { seats: '2 Seats', price: '60' },
                  { seats: '3 Seats', price: '90' }
                ].map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                    <span className="text-foreground">{item.seats}</span>
                    <span className="font-bold text-primary">QR {item.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Large Sofa Pricing */}
            <div className="bg-card rounded-2xl border-2 border-primary p-6 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                Most Popular
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Sofa className="h-5 w-5 text-primary" />
                Large Sofa Pricing
              </h3>
              <p className="text-sm text-muted-foreground mb-4">For bigger sofas</p>
              <div className="space-y-3">
                {[
                  { seats: '3-Seater Large', price: '130' },
                  { seats: '5-Seater Large', price: '180' },
                  { seats: '6-Seater Large', price: '200' },
                  { seats: '8-Seater Large', price: '250' }
                ].map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                    <span className="text-foreground">{item.seats}</span>
                    <span className="font-bold text-primary">QR {item.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Majlis Pricing */}
            <div className="bg-card rounded-2xl border p-6">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Sofa className="h-5 w-5 text-primary" />
                Majlis Sofa Pricing
              </h3>
              <p className="text-sm text-muted-foreground mb-4">Traditional seating</p>
              <div className="space-y-3">
                {[
                  { seats: '2-Seater Majlis', price: '50' },
                  { seats: '3-Seater Majlis', price: '75' }
                ].map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                    <span className="text-foreground">{item.seats}</span>
                    <span className="font-bold text-primary">QR {item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Minimum Charge Notice */}
          <div className="mt-8 max-w-md mx-auto">
            <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 text-center">
              <p className="text-sm text-foreground">
                <strong>Minimum Service Charge:</strong> QR 100
              </p>
            </div>
          </div>

          {/* Service Type Badge */}
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-2 bg-card border rounded-full px-6 py-3">
              <Home className="h-5 w-5 text-primary" />
              <span className="text-foreground font-medium">
                On-site doorstep service (we come to your home or office)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-16 md:py-20 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Work
            </h2>
            <p className="text-muted-foreground">
              See the transformation in our sofa cleaning results
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { src: '/images/sofa-before-after.jpg', alt: 'Sofa before and after cleaning' },
              { src: '/images/sofa-steam-cleaning.jpg', alt: 'Steam cleaning process' },
              { src: '/images/majlis-sofa-cleaning.jpg', alt: 'Majlis sofa cleaning' },
              { src: '/images/sofa-cleaning-hero.jpg', alt: 'Professional sofa cleaning' }
            ].map((image, index) => (
              <div key={index} className="relative aspect-square rounded-xl overflow-hidden group">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-16 md:py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-card rounded-2xl border p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Book Sofa Cleaning Service Now
              </h2>
              <p className="text-muted-foreground mb-8">
                Fill in your details and we will contact you shortly
              </p>

              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); handleWhatsAppBooking(); }}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label htmlFor="mobile" className="block text-sm font-medium text-foreground mb-2">
                    Mobile Number *
                  </label>
                  <input
                    id="mobile"
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="Your phone number"
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-foreground mb-2">
                    Location
                  </label>
                  <input
                    id="location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Your area in Qatar"
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label htmlFor="seats" className="block text-sm font-medium text-foreground mb-2">
                    Number of Seats
                  </label>
                  <input
                    id="seats"
                    type="text"
                    value={seats}
                    onChange={(e) => setSeats(e.target.value)}
                    placeholder="e.g., 5 seats, 3-seater sofa"
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-foreground mb-2">
                    Preferred Date
                  </label>
                  <input
                    id="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button type="submit" className="flex-1 h-12 text-base font-semibold gap-2">
                    <MessageCircle className="h-5 w-5" />
                    Get Quote via WhatsApp
                  </Button>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    type="button"
                    variant="outline" 
                    className="flex-1 h-12 text-base font-semibold gap-2 bg-[#25D366] border-[#25D366] text-white hover:bg-[#20BD5A] hover:border-[#20BD5A]"
                    onClick={handleQuickWhatsApp}
                  >
                    <MessageCircle className="h-5 w-5" />
                    WhatsApp Booking
                  </Button>
                  <Button 
                    type="button"
                    variant="outline" 
                    className="flex-1 h-12 text-base font-semibold gap-2"
                    asChild
                  >
                    <a href="tel:5023 2247">
                      <Phone className="h-5 w-5" />
                      Call Now
                    </a>
                  </Button>
                </div>
              </form>
            </div>

            {/* Info Side */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">Why Book With Us?</h3>
                <div className="space-y-4">
                  {[
                    'Professional steam & shampoo cleaning',
                    '80% machine drying for quick use',
                    'Doorstep service across Qatar',
                    'Trained and verified staff',
                    'Affordable transparent pricing',
                    'Same day service available'
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <span className="text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-muted rounded-xl p-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Quick Contact</h3>
                <div className="space-y-4">
                  <a 
                    href="tel:5023 2247"
                    className="flex items-center gap-3 text-foreground hover:text-primary transition-colors"
                  >
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">Call Us</div>
                      <div className="text-sm text-muted-foreground">5023 2247</div>
                    </div>
                  </a>
                  <button 
                    onClick={handleQuickWhatsApp}
                    className="flex items-center gap-3 text-foreground hover:text-primary transition-colors w-full text-left"
                  >
                    <div className="h-10 w-10 rounded-lg bg-[#25D366]/10 flex items-center justify-center">
                      <MessageCircle className="h-5 w-5 text-[#25D366]" />
                    </div>
                    <div>
                      <div className="font-semibold">WhatsApp</div>
                      <div className="text-sm text-muted-foreground">Quick response</div>
                    </div>
                  </button>
                  <div className="flex items-center gap-3 text-foreground">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">Service Area</div>
                      <div className="text-sm text-muted-foreground">All areas in Qatar</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Final Positioning */}
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
                <p className="text-foreground leading-relaxed">
                  We provide professional sofa cleaning services in Qatar with steam &amp; shampoo technology 
                  ensuring deep cleaning, hygiene, and freshness at your doorstep.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Bottom Bar - Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t p-3 md:hidden safe-area-bottom">
        <div className="flex gap-2">
          <Button asChild className="flex-1 h-12 gap-2">
            <a href="tel:5023 2247">
              <Phone className="h-5 w-5" />
              Call
            </a>
          </Button>
          <Button 
            className="flex-1 h-12 gap-2 bg-[#25D366] hover:bg-[#20BD5A]"
            onClick={handleQuickWhatsApp}
          >
            <MessageCircle className="h-5 w-5" />
            WhatsApp
          </Button>
          <Button variant="outline" asChild className="flex-1 h-12 gap-2">
            <a href="#booking">
              <ArrowRight className="h-5 w-5" />
              Book
            </a>
          </Button>
        </div>
      </div>

      {/* Footer Spacing for Mobile */}
      <div className="h-20 md:hidden" />
    </div>
  )
}
