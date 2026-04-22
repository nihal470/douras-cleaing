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
  Zap,
  CheckCircle,
  MapPin,
  Clock,
  Shield,
  Star,
  ChevronRight,
  ArrowLeft,
  Armchair
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const cleaningMethods = [
  {
    icon: Droplets,
    title: 'Steam Cleaning',
    description: 'High-temperature steam helps sanitize fabric, remove dust, and reduce bacteria and allergens.',
    color: 'bg-blue-500',
  },
  {
    icon: Sparkles,
    title: 'Shampoo Washing',
    description: 'Fabric-safe shampoo removes stains and restores freshness.',
    color: 'bg-purple-500',
  },
  {
    icon: Wind,
    title: 'Dust Extraction',
    description: 'Deep vacuum cleaning removes hidden dust from cushions and fabric layers.',
    color: 'bg-amber-500',
  },
  {
    icon: Zap,
    title: 'Machine Drying (80%)',
    description: 'High-speed drying machines ensure chairs are 80% dry after cleaning, making them ready for fast use.',
    color: 'bg-green-500',
    highlight: true,
  },
]

const pricingOptions = [
  {
    name: 'Loose Cushion',
    description: 'Detachable / Separate Cushion - Can be removed and cleaned separately',
    price: 5,
    icon: '1',
  },
  {
    name: 'Fixed Cushion Chair',
    description: 'Non-Removable Cushion - Fixed to chair frame (cannot be removed)',
    price: 10,
    icon: '2',
  },
  {
    name: 'Basic Chair',
    description: 'Back Support Included - Chair with sitting + back cushion',
    price: 15,
    icon: '3',
    popular: true,
  },
  {
    name: 'Full Chair',
    description: 'Back + Arm Support Included - Complete office/restaurant chair',
    price: 20,
    icon: '4',
  },
]

const galleryImages = [
  { src: '/images/chair-cleaning-hero.jpg', alt: 'Professional chair cleaning service' },
  { src: '/images/chair-before-after.jpg', alt: 'Before and after chair cleaning' },
  { src: '/images/cushion-cleaning.jpg', alt: 'Cushion steam cleaning process' },
  { src: '/images/office-chair-cleaning.jpg', alt: 'Office chair cleaning' },
]

export default function ChairCleaningPage() {
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [location, setLocation] = useState('')
  const [chairType, setChairType] = useState('')
  const [chairCount, setChairCount] = useState('')
  const [preferredDate, setPreferredDate] = useState('')

  const handleWhatsAppBooking = () => {
    const message = `Hi, I need chair cleaning service.

*Booking Details:*
- Name: ${name || 'Not provided'}
- Mobile: ${mobile || 'Not provided'}
- Location: ${location || 'Not provided'}
- Chair Type: ${chairType || 'Not selected'}
- Number of Chairs: ${chairCount || 'Not provided'}
- Preferred Date: ${preferredDate || 'Not provided'}

Please send details and availability.`
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://api.whatsapp.com/send?phone=97450232247&text=${encodedMessage}`, '_blank')
  }

  const handleQuickWhatsApp = () => {
    const message = 'Hi, I need chair cleaning service. Please send details and availability.'
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://api.whatsapp.com/send?phone=97450232247&text=${encodedMessage}`, '_blank')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Back Navigation */}
      <div className="bg-card border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-foreground text-background overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(/images/chair-cleaning-hero.jpg)' }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/95 to-foreground/80" aria-hidden="true" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Armchair className="h-4 w-4" />
                Professional Chair Cleaning
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance">
                Professional Chair Cleaning Services in Qatar
              </h1>
              
              <p className="text-xl md:text-2xl text-background/80 mb-8">
                Steam &amp; Shampoo Deep Cleaning - Stain Removal - 80% Machine Drying
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Button 
                  size="lg" 
                  className="h-14 px-8 text-lg font-semibold"
                  onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Book Now
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="h-14 px-8 text-lg font-semibold border-background/30 text-background hover:bg-background/10"
                  onClick={handleQuickWhatsApp}
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp Us
                </Button>
              </div>

              {/* Quick Pricing Preview */}
              <div className="bg-background/10 backdrop-blur-sm rounded-xl p-4 border border-background/20">
                <p className="text-sm text-background/70 mb-3">Starting from</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">QR 5</span>
                  <span className="text-background/70">per cushion</span>
                </div>
                <p className="text-sm text-background/70 mt-2">Minimum service charge: QR 100</p>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="hidden lg:block">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-background/10 backdrop-blur-sm rounded-xl p-6 border border-background/20">
                  <Shield className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-lg mb-1">Fabric Safe</h3>
                  <p className="text-sm text-background/70">Gentle on all fabric types</p>
                </div>
                <div className="bg-background/10 backdrop-blur-sm rounded-xl p-6 border border-background/20">
                  <Zap className="h-8 w-8 text-green-400 mb-3" />
                  <h3 className="font-semibold text-lg mb-1">80% Dry</h3>
                  <p className="text-sm text-background/70">Machine drying included</p>
                </div>
                <div className="bg-background/10 backdrop-blur-sm rounded-xl p-6 border border-background/20">
                  <MapPin className="h-8 w-8 text-amber-400 mb-3" />
                  <h3 className="font-semibold text-lg mb-1">Doorstep Service</h3>
                  <p className="text-sm text-background/70">We come to you</p>
                </div>
                <div className="bg-background/10 backdrop-blur-sm rounded-xl p-6 border border-background/20">
                  <Star className="h-8 w-8 text-yellow-400 mb-3" />
                  <h3 className="font-semibold text-lg mb-1">5-Star Rated</h3>
                  <p className="text-sm text-background/70">Trusted by businesses</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Description */}
      <section className="py-16 md:py-20 bg-card">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Expert Chair Cleaning Services
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We provide professional chair cleaning services in Qatar using advanced steam and shampoo technology. 
            Our service removes dust, stains, odor, and bacteria, ensuring clean and hygienic seating for your 
            home, office, or commercial space.
          </p>
        </div>
      </section>

      {/* Cleaning Methods */}
      <section className="py-16 md:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How We Clean Your Chairs
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our 4-step professional cleaning process ensures deep cleaning and fast drying
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cleaningMethods.map((method, index) => (
              <div 
                key={method.title}
                className={`relative rounded-2xl p-6 transition-all ${
                  method.highlight 
                    ? 'bg-green-50 border-2 border-green-500 shadow-lg' 
                    : 'bg-card border border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`h-12 w-12 rounded-xl ${method.color} flex items-center justify-center`}>
                    <method.icon className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground">Step {index + 1}</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{method.title}</h3>
                <p className="text-muted-foreground text-sm">{method.description}</p>
                {method.highlight && (
                  <div className="absolute -top-3 right-4 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Key Feature
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Service Types &amp; Pricing
            </h2>
            <p className="text-lg text-muted-foreground">
              Transparent pricing for all chair types
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {pricingOptions.map((option) => (
              <div 
                key={option.name}
                className={`relative rounded-2xl p-6 transition-all ${
                  option.popular 
                    ? 'bg-primary text-primary-foreground shadow-xl scale-105' 
                    : 'bg-card border border-border hover:border-primary/50'
                }`}
              >
                {option.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className={`text-4xl font-bold mb-4 ${option.popular ? 'text-primary-foreground/30' : 'text-primary/20'}`}>
                  {option.icon}
                </div>
                <h3 className={`text-xl font-semibold mb-2 ${option.popular ? 'text-primary-foreground' : 'text-foreground'}`}>
                  {option.name}
                </h3>
                <p className={`text-sm mb-4 ${option.popular ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                  {option.description}
                </p>
                <div className="flex items-baseline gap-1">
                  <span className={`text-3xl font-bold ${option.popular ? 'text-primary-foreground' : 'text-foreground'}`}>
                    QR {option.price}
                  </span>
                  <span className={`text-sm ${option.popular ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                    /piece
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Minimum Charge Notice */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-center max-w-2xl mx-auto">
            <p className="text-amber-800 font-semibold text-lg">
              Minimum Service Charge: QR 100
            </p>
            <p className="text-amber-700 text-sm mt-1">
              Applicable to all chair cleaning orders
            </p>
          </div>
        </div>
      </section>

      {/* Service Requirements */}
      <section className="py-16 md:py-24 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Service Requirements
            </h2>
            <p className="text-lg text-muted-foreground">
              Please ensure the following for smooth service execution
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-background rounded-xl p-6 border border-border text-center">
              <div className="h-16 w-16 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Electricity Required</h3>
              <p className="text-sm text-muted-foreground">
                Power connection is needed for machine operation (steam &amp; drying equipment)
              </p>
            </div>
            <div className="bg-background rounded-xl p-6 border border-border text-center">
              <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <Droplets className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Water Supply Required</h3>
              <p className="text-sm text-muted-foreground">
                Clean water access is required for washing process
              </p>
            </div>
            <div className="bg-background rounded-xl p-6 border border-border text-center">
              <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Adequate Space</h3>
              <p className="text-sm text-muted-foreground">
                Proper working space must be available for service execution
              </p>
            </div>
          </div>

          {/* Service Type Badge */}
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-3 bg-primary/10 text-primary px-6 py-3 rounded-full">
              <MapPin className="h-5 w-5" />
              <span className="font-semibold">Doorstep Service - Home / Office / Commercial Site in Qatar</span>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-16 md:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Work
            </h2>
            <p className="text-lg text-muted-foreground">
              See the quality of our chair cleaning services
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div 
                key={index}
                className="relative aspect-[4/3] rounded-xl overflow-hidden group"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white text-sm font-medium">{image.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-16 md:py-24 bg-primary/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Booking Form */}
            <div className="bg-card rounded-2xl p-8 shadow-lg border">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Book Chair Cleaning Service Now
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

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="chairType" className="block text-sm font-medium text-foreground mb-2">
                      Chair Type *
                    </label>
                    <select
                      id="chairType"
                      required
                      value={chairType}
                      onChange={(e) => setChairType(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="" disabled>Select type</option>
                      <option value="loose">Loose Cushion (QR 5)</option>
                      <option value="fixed">Fixed Cushion (QR 10)</option>
                      <option value="basic">Basic Chair (QR 15)</option>
                      <option value="full">Full Chair (QR 20)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="chairCount" className="block text-sm font-medium text-foreground mb-2">
                      Number of Chairs *
                    </label>
                    <input
                      id="chairCount"
                      type="number"
                      required
                      min="1"
                      value={chairCount}
                      onChange={(e) => setChairCount(e.target.value)}
                      placeholder="e.g. 10"
                      className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="preferredDate" className="block text-sm font-medium text-foreground mb-2">
                    Preferred Date
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button type="submit" className="flex-1 h-12 text-base font-semibold">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    WhatsApp Booking
                  </Button>
                  <Button 
                    type="button"
                    variant="outline" 
                    className="flex-1 h-12 text-base font-semibold"
                    asChild
                  >
                    <a href="tel:+97450232247">
                      <Phone className="mr-2 h-5 w-5" />
                      Call Now
                    </a>
                  </Button>
                </div>
              </form>
            </div>

            {/* Info Side */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Why Choose Our Service?</h3>
                <ul className="space-y-3">
                  {[
                    'Advanced steam & shampoo technology',
                    '80% machine drying - fast turnaround',
                    'Experienced & trained staff',
                    'Doorstep service across Qatar',
                    'Transparent pricing - no hidden costs',
                    'Safe for all fabric types',
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-card rounded-xl p-6 border">
                <h3 className="text-lg font-semibold text-foreground mb-4">Quick Contact</h3>
                <div className="space-y-4">
                  <a 
                    href="tel:+97450232247" 
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Call us</p>
                      <p className="font-semibold text-foreground">+974 5023 2247</p>
                    </div>
                  </a>
                  <button 
                    onClick={handleQuickWhatsApp}
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors w-full text-left"
                  >
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                      <MessageCircle className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">WhatsApp</p>
                      <p className="font-semibold text-foreground">+974 5023 2247</p>
                    </div>
                  </button>
                </div>
              </div>

              <div className="bg-card rounded-xl p-6 border">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">Response Time</h3>
                </div>
                <p className="text-muted-foreground">
                  We respond to all inquiries within <span className="font-semibold text-foreground">30 minutes</span> during business hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg md:text-xl leading-relaxed">
            We provide professional chair cleaning services in Qatar with steam &amp; shampoo technology 
            ensuring deep cleaning, stain removal, hygiene, and 80% machine drying for fast usability.
          </p>
        </div>
      </section>

      {/* Sticky Bottom Bar - Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t shadow-lg p-4 md:hidden z-50">
        <div className="flex gap-3">
          <Button 
            className="flex-1 h-12"
            onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Book Now
          </Button>
          <Button 
            variant="outline" 
            className="flex-1 h-12 border-green-500 text-green-600 hover:bg-green-50"
            onClick={handleQuickWhatsApp}
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            WhatsApp
          </Button>
          <Button 
            variant="outline" 
            className="h-12 px-4"
            asChild
          >
            <a href="tel:+97450232247">
              <Phone className="h-5 w-5" />
            </a>
          </Button>
        </div>
      </div>

      {/* Bottom padding for mobile sticky bar */}
      <div className="h-24 md:hidden" />
    </div>
  )
}
