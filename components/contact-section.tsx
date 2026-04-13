'use client'

import { Phone, MessageCircle, Clock, MapPin, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ContactSection() {
  return (
    <section id="contact" className="relative bg-card py-16 md:py-24 overflow-hidden">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.05]"
        style={{ backgroundImage: 'url(/images/contact-bg.jpg)' }}
        aria-hidden="true"
      />
      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-card/80 via-card/90 to-card" aria-hidden="true" />
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Large gradient circle */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/6 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2" />
        {/* Dot pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
            backgroundSize: '24px 24px',
          }}
        />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Book Your Service Now
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Fill out the form and we&apos;ll contact you within 30 minutes. Or reach us directly via phone or WhatsApp.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Contact Form */}
          <div className="rounded-xl border bg-background p-6 sm:p-8">
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-foreground mb-2">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-lg border border-input bg-card px-4 py-3.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              
              <div>
                <label htmlFor="contact-phone" className="block text-sm font-medium text-foreground mb-2">
                  Phone Number *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  required
                  className="w-full rounded-lg border border-input bg-card px-4 py-3.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              
              <div>
                <label htmlFor="contact-location" className="block text-sm font-medium text-foreground mb-2">
                  Location
                </label>
                <input
                  id="contact-location"
                  type="text"
                  placeholder="Your area in Qatar"
                  className="w-full rounded-lg border border-input bg-card px-4 py-3.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              
              <div>
                <label htmlFor="contact-service" className="block text-sm font-medium text-foreground mb-2">
                  Service Type *
                </label>
                <select
                  id="contact-service"
                  className="w-full rounded-lg border border-input bg-card px-4 py-3.5 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>Select a service</option>
                  <option value="house">House Cleaning</option>
                  <option value="office">Office Cleaning</option>
                  <option value="sofa">Sofa Cleaning</option>
                  <option value="carpet">Carpet Cleaning</option>
                  <option value="marble">Marble Polishing</option>
                  <option value="manpower">Manpower Supply</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-2">
                  Additional Details (Optional)
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  placeholder="Tell us more about your requirements..."
                  className="w-full rounded-lg border border-input bg-card px-4 py-3.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Button type="submit" className="flex-1 h-12 text-base font-semibold">
                  Submit Request
                </Button>
                <Button 
                  type="button"
                  variant="outline" 
                  className="flex-1 h-12 text-base font-semibold"
                  asChild
                >
                  <a 
                    href="https://wa.me/97477389302?text=Hi%20Douras,%20I%27d%20like%20to%20book%20a%20cleaning%20service."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Book via WhatsApp
                  </a>
                </Button>
              </div>
              
              <p className="text-center text-xs text-muted-foreground pt-2">
                By submitting, you agree to be contacted via phone or WhatsApp.
              </p>
            </form>
          </div>

          {/* Contact Info + Map */}
          <div className="space-y-6">
            {/* Contact Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <a 
                href="tel:77389302"
                className="flex items-center gap-4 rounded-xl border bg-background p-5 transition-all hover:border-primary hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Call Us</div>
                  <div className="font-semibold text-foreground">77389302</div>
                </div>
              </a>
              
              <a 
                href="https://wa.me/97477389302"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border bg-background p-5 transition-all hover:border-primary hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <MessageCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">WhatsApp</div>
                  <div className="font-semibold text-foreground">+974 7738 9302</div>
                </div>
              </a>
            </div>

            {/* Working Hours */}
            <div className="rounded-xl border bg-background p-6">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-foreground">Working Hours</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Sunday - Thursday</span>
                  <span className="font-medium text-foreground">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Friday</span>
                  <span className="font-medium text-foreground">2:00 PM - 6:00 PM</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Saturday</span>
                  <span className="font-medium text-foreground">9:00 AM - 6:00 PM</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t">
                <div className="flex items-center gap-2 text-sm text-primary font-medium">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  24/7 Emergency Support Available
                </div>
              </div>
            </div>

            {/* Office Location */}
            <div className="rounded-xl border bg-background p-6">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-foreground">Our Location</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Doha, Qatar<br />
                Serving all areas including The Pearl, West Bay, Al Dafna, Lusail, and more.
              </p>
              {/* Google Map Embed */}
              <div className="aspect-video rounded-lg overflow-hidden border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d230922.17639983967!2d51.35220965!3d25.28544655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e45c534ffdce87f%3A0x44d9319f78cfd4b1!2sDoha%2C%20Qatar!5e0!3m2!1sen!2s!4v1699000000000!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Douras Location - Doha, Qatar"
                />
              </div>
            </div>

            {/* Email */}
            <a 
              href="mailto:info@douras.qa"
              className="flex items-center gap-4 rounded-xl border bg-background p-5 transition-all hover:border-primary hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Email Us</div>
                <div className="font-semibold text-foreground">info@douras.qa</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
