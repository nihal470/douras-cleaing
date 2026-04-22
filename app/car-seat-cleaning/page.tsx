'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { 
  Phone, 
  MessageCircle, 
  Car, 
  Droplets, 
  Wind, 
  Sparkles,
  Zap,
  ParkingSquare,
  MapPin,
  CheckCircle,
  ArrowRight,
  Calendar,
  User,
  ChevronLeft
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { StickyBottomBar } from '@/components/sticky-bottom-bar'

const carTypes = [
  { id: 'small', name: 'Small Car (5 Seater)', price: 150 },
  { id: 'suv', name: 'SUV / Saloon (Premium 5 Seater)', price: 200 },
  { id: 'large', name: 'Large SUV (Land Cruiser / Patrol)', price: 250 },
]

const cleaningMethods = [
  {
    icon: Sparkles,
    title: 'Steam Cleaning',
    description: 'High-temperature steam helps sanitize car seats and remove deep dust, bacteria, and allergens.',
  },
  {
    icon: Droplets,
    title: 'Shampoo Washing',
    description: 'Automotive-safe shampoo removes stains, dirt, and odor effectively.',
  },
  {
    icon: Wind,
    title: 'Dust Extraction',
    description: 'Deep vacuum extraction removes hidden dust particles from seat layers.',
  },
  {
    icon: Zap,
    title: 'Machine Drying (80%)',
    description: 'High-speed drying machines ensure car seats are 80% dry after cleaning, making them ready for quick use.',
    highlight: true,
  },
]

const requirements = [
  {
    icon: Zap,
    title: 'Electricity Required',
    description: 'Power connection is needed for machine operation (steam & drying equipment)',
  },
  {
    icon: Droplets,
    title: 'Water Supply Required',
    description: 'Clean water access is required for washing process',
  },
  {
    icon: ParkingSquare,
    title: 'Parking Space Required',
    description: 'Proper parking space must be available for service execution',
  },
]

const galleryImages = [
  { src: '/images/car-seat-before-after.jpg', alt: 'Before and after car seat cleaning' },
  { src: '/images/car-steam-cleaning.jpg', alt: 'Steam cleaning inside vehicle' },
  { src: '/images/car-seat-drying.jpg', alt: 'Machine drying process' },
  { src: '/images/car-seat-hero.jpg', alt: 'Professional car interior cleaning' },
]

export default function CarSeatCleaningPage() {
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [location, setLocation] = useState('')
  const [carType, setCarType] = useState('')
  const [preferredDate, setPreferredDate] = useState('')

  const selectedCar = carTypes.find(c => c.id === carType)

  const handleWhatsAppBooking = () => {
    const carLabel = selectedCar?.name || 'Not selected'
    const price = selectedCar?.price || 'TBD'
    const message = `Hi, I need car seat cleaning service.

*Booking Details:*
- Name: ${name || 'Not provided'}
- Mobile: ${mobile || 'Not provided'}
- Location: ${location || 'Not provided'}
- Car Type: ${carLabel}
- Price: QR ${price}
- Preferred Date: ${preferredDate || 'Flexible'}

Please confirm availability. Thank you!`

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://api.whatsapp.com/send?phone=97450232247&text=${encodedMessage}`, '_blank')
  }

  const handleGetQuote = () => {
    const message = `Hi, I need car seat cleaning service. Please send details and availability.`
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://api.whatsapp.com/send?phone=97450232247&text=${encodedMessage}`, '_blank')
  }

  return (
    <>
      <Header />
      <main className="pb-20 md:pb-0">
        {/* Hero Section */}
        <section className="relative bg-foreground text-background pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden">
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: 'url(/images/car-seat-hero.jpg)' }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/95 to-foreground/80" aria-hidden="true" />
          
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Back Link */}
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 text-background/70 hover:text-background mb-8 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              Back to Home
            </Link>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Car className="h-4 w-4" />
                  Professional Car Care
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance">
                  Professional Car Seat Cleaning Services in Qatar
                </h1>
                
                <p className="text-xl md:text-2xl text-background/80 mb-8">
                  Steam &amp; Shampoo Deep Cleaning - Stain Removal - 80% Machine Drying
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    size="lg" 
                    className="h-14 px-8 text-lg font-semibold"
                    onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    <Calendar className="mr-2 h-5 w-5" />
                    Book Now
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="h-14 px-8 text-lg font-semibold bg-transparent border-background text-background hover:bg-background hover:text-foreground"
                    onClick={handleGetQuote}
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    WhatsApp Us
                  </Button>
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap gap-6 mt-10 pt-10 border-t border-background/20">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span className="text-sm">Doorstep Service</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span className="text-sm">80% Machine Drying</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span className="text-sm">All Car Types</span>
                  </div>
                </div>
              </div>

              {/* Right - Pricing Preview */}
              <div className="bg-card text-card-foreground rounded-2xl p-6 md:p-8 shadow-2xl">
                <h3 className="text-xl font-bold mb-6">Quick Pricing</h3>
                <div className="space-y-4">
                  {carTypes.map((car) => (
                    <div 
                      key={car.id}
                      className="flex items-center justify-between p-4 rounded-xl bg-muted/50 border"
                    >
                      <div className="flex items-center gap-3">
                        <Car className="h-5 w-5 text-primary" />
                        <span className="font-medium">{car.name}</span>
                      </div>
                      <span className="text-xl font-bold text-primary">QR {car.price}</span>
                    </div>
                  ))}
                </div>
                <Button 
                  className="w-full mt-6 h-12"
                  onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Book Your Service
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Service Description */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Premium Car Interior Cleaning</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We provide professional car seat cleaning services in Qatar using advanced steam and shampoo technology. 
                Our service removes dust, stains, odor, and bacteria, ensuring a clean and hygienic car interior.
              </p>
            </div>
          </div>
        </section>

        {/* Cleaning Methods */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How We Work</h2>
              <p className="text-lg text-muted-foreground">Our 4-step professional cleaning process</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {cleaningMethods.map((method, index) => (
                <div 
                  key={method.title}
                  className={`relative p-6 rounded-2xl border ${
                    method.highlight 
                      ? 'bg-primary text-primary-foreground border-primary' 
                      : 'bg-card border-border'
                  }`}
                >
                  <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <method.icon className={`h-10 w-10 mb-4 ${method.highlight ? 'text-primary-foreground' : 'text-primary'}`} />
                  <h3 className="text-lg font-bold mb-2">{method.title}</h3>
                  <p className={`text-sm ${method.highlight ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                    {method.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Service Types &amp; Pricing</h2>
              <p className="text-lg text-muted-foreground">Transparent pricing for all car sizes</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {carTypes.map((car, index) => (
                <div 
                  key={car.id}
                  className={`relative p-8 rounded-2xl border text-center ${
                    index === 1 ? 'bg-primary text-primary-foreground border-primary scale-105 shadow-xl' : 'bg-card border-border'
                  }`}
                >
                  {index === 1 && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </div>
                  )}
                  <Car className={`h-12 w-12 mx-auto mb-4 ${index === 1 ? 'text-primary-foreground' : 'text-primary'}`} />
                  <h3 className="text-lg font-bold mb-2">{car.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">QR {car.price}</span>
                  </div>
                  <ul className={`text-sm space-y-2 mb-6 ${index === 1 ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                    <li className="flex items-center justify-center gap-2">
                      <CheckCircle className="h-4 w-4" />
                      Steam Cleaning
                    </li>
                    <li className="flex items-center justify-center gap-2">
                      <CheckCircle className="h-4 w-4" />
                      Shampoo Wash
                    </li>
                    <li className="flex items-center justify-center gap-2">
                      <CheckCircle className="h-4 w-4" />
                      80% Machine Drying
                    </li>
                  </ul>
                  <Button 
                    className={`w-full ${index === 1 ? 'bg-background text-foreground hover:bg-background/90' : ''}`}
                    variant={index === 1 ? 'secondary' : 'default'}
                    onClick={handleGetQuote}
                  >
                    Book Now
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Requirements Section */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Service Requirements</h2>
              <p className="text-lg text-muted-foreground">Please ensure the following for your car seat cleaning service</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {requirements.map((req) => (
                <div key={req.title} className="bg-card p-6 rounded-2xl border text-center">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <req.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{req.title}</h3>
                  <p className="text-sm text-muted-foreground">{req.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <div className="inline-flex items-center gap-3 bg-primary/10 text-primary px-6 py-3 rounded-full">
                <MapPin className="h-5 w-5" />
                <span className="font-medium">Doorstep Service - Home / Office / Parking Area in Qatar</span>
              </div>
            </div>
          </div>
        </section>

        {/* Image Gallery */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Work</h2>
              <p className="text-lg text-muted-foreground">See the transformation</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {galleryImages.map((img, index) => (
                <div key={index} className="relative aspect-square rounded-xl overflow-hidden group">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <p className="text-background text-sm font-medium">{img.alt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Booking Section */}
        <section id="booking" className="py-16 md:py-24 bg-foreground text-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left - Form */}
              <div className="bg-card text-card-foreground rounded-2xl p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Book Car Seat Cleaning Service Now</h2>
                
                <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); handleWhatsAppBooking(); }}>
                  <div>
                    <label htmlFor="booking-name" className="block text-sm font-medium mb-2">
                      Your Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <input
                        id="booking-name"
                        type="text"
                        placeholder="Enter your name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border border-input bg-background pl-10 pr-4 py-3.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-mobile" className="block text-sm font-medium mb-2">
                      Mobile Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <input
                        id="booking-mobile"
                        type="tel"
                        placeholder="Enter your mobile number"
                        required
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className="w-full rounded-lg border border-input bg-background pl-10 pr-4 py-3.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-location" className="block text-sm font-medium mb-2">
                      Location
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <input
                        id="booking-location"
                        type="text"
                        placeholder="Your area in Qatar"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full rounded-lg border border-input bg-background pl-10 pr-4 py-3.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-cartype" className="block text-sm font-medium mb-2">
                      Car Type *
                    </label>
                    <div className="relative">
                      <Car className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <select
                        id="booking-cartype"
                        required
                        value={carType}
                        onChange={(e) => setCarType(e.target.value)}
                        className="w-full rounded-lg border border-input bg-background pl-10 pr-4 py-3.5 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none"
                      >
                        <option value="" disabled>Select car type</option>
                        {carTypes.map((car) => (
                          <option key={car.id} value={car.id}>
                            {car.name} - QR {car.price}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-date" className="block text-sm font-medium mb-2">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <input
                        id="booking-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full rounded-lg border border-input bg-background pl-10 pr-4 py-3.5 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>

                  {selectedCar && (
                    <div className="bg-primary/10 rounded-xl p-4 flex items-center justify-between">
                      <span className="font-medium">Estimated Price:</span>
                      <span className="text-2xl font-bold text-primary">QR {selectedCar.price}</span>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button type="submit" className="flex-1 h-12 text-base font-semibold bg-[#25D366] hover:bg-[#20BD5A]">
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

              {/* Right - Info */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4">Why Choose Douras?</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium">Professional Equipment</p>
                        <p className="text-background/70 text-sm">Advanced steam and drying machines for best results</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium">Trained Technicians</p>
                        <p className="text-background/70 text-sm">Experienced staff with automotive care expertise</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium">Doorstep Service</p>
                        <p className="text-background/70 text-sm">We come to your home, office, or any location in Qatar</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium">80% Machine Drying</p>
                        <p className="text-background/70 text-sm">Your car is ready for use quickly after cleaning</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-background/10 rounded-2xl p-6">
                  <h4 className="font-bold mb-3">Quick Contact</h4>
                  <div className="space-y-3">
                    <a href="tel:+97450232247" className="flex items-center gap-3 hover:text-primary transition-colors">
                      <Phone className="h-5 w-5" />
                      +974 5023 2247
                    </a>
                    <a 
                      href="https://api.whatsapp.com/send?phone=97450232247&text=Hi,%20I%20need%20car%20seat%20cleaning%20service."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 hover:text-primary transition-colors"
                    >
                      <MessageCircle className="h-5 w-5" />
                      WhatsApp Us
                    </a>
                  </div>
                </div>

                {/* Final Positioning Line */}
                <div className="bg-primary rounded-2xl p-6 text-primary-foreground">
                  <p className="text-lg font-medium leading-relaxed">
                    We provide professional car seat cleaning services in Qatar with steam &amp; shampoo technology 
                    ensuring deep cleaning, stain removal, hygiene, and 80% machine drying for fast usability.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <StickyBottomBar />
    </>
  )
}
