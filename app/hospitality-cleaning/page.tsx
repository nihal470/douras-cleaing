import type { Metadata } from 'next'
import { ServicePageTemplate, type ServicePageConfig } from '@/components/service-page-template'

export const metadata: Metadata = {
  title: 'Hospitality Cleaning Services in Qatar | Douras',
  description:
    'Professional hospitality cleaning services in Qatar for hotels, restaurants, cafes, and serviced apartments. Reliable contract and on-demand cleaning.',
}

const config: ServicePageConfig = {
  badge: 'Commercial Service in Qatar',
  title: 'Professional Hospitality Cleaning Services in Qatar',
  subtitle: 'Hotels – Restaurants – Cafes – Serviced Apartments',
  heroImage: '/images/hospitality-cleaning-hero.png',
  priceHighlight: 'Custom Contracts Available',
  descriptionHeading: 'Expert Hospitality Cleaning',
  description:
    'We provide professional hospitality cleaning services in Qatar for hotels, restaurants, cafes, and serviced apartments. Our trained teams deliver consistent, high-standard cleaning that keeps your guests comfortable and your venue spotless.',
  methods: [
    { title: 'Guest Room Cleaning', description: 'Detailed room turnover, bedding, and bathroom sanitizing.' },
    { title: 'Kitchen & Dining', description: 'Deep cleaning of kitchens, dining areas, and food-safe surfaces.' },
    { title: 'Common Areas', description: 'Lobbies, corridors, and public spaces kept pristine at all times.' },
    { title: 'Full Sanitization', description: 'Professional sanitization meeting hospitality hygiene standards.' },
  ],
  serviceTypes: [
    { title: 'Hotels & Resorts', description: 'Housekeeping and deep cleaning for hotels and resorts.' },
    { title: 'Restaurants & Cafes', description: 'Kitchen, dining, and back-of-house cleaning.' },
    { title: 'Serviced Apartments', description: 'Turnover and maintenance cleaning for serviced units.' },
  ],
  pricingGroups: [
    {
      title: 'Hourly Staff',
      subtitle: 'Per cleaner, per hour',
      items: [
        { label: '1 Cleaner (per hour)', price: '35' },
        { label: 'Team of 3 (per hour)', price: '95' },
        { label: 'Full Day (8 hours)', price: '240' },
      ],
    },
    {
      title: 'Contract Cleaning',
      subtitle: 'Ongoing monthly service',
      featured: true,
      items: [
        { label: 'Cafe / Small Venue', price: 'Custom' },
        { label: 'Restaurant', price: 'Custom' },
        { label: 'Hotel / Resort', price: 'Custom' },
      ],
    },
  ],
  minCharge: '150',
  gallery: [
    { src: '/images/hospitality-cleaning-hero.png', alt: 'Hospitality cleaning service' },
    { src: '/images/residential-cleaning-hero.png', alt: 'Interior cleaning' },
    { src: '/images/carpet-cleaning-hero.png', alt: 'Floor cleaning' },
    { src: '/images/sofa-cleaning-hero.jpg', alt: 'Furniture cleaning' },
  ],
  benefits: [
    'Trained hospitality cleaning teams',
    'Flexible contract and on-demand service',
    'Meets hygiene and safety standards',
    'Available across Qatar',
    'Consistent, reliable results',
    'Dedicated account support',
  ],
  bookingFields: { seatsLabel: 'Venue Type / Size', seatsPlaceholder: 'e.g., 40-room hotel, restaurant' },
  whatsappMessage: 'Hi, I need hospitality cleaning service.',
  positioning:
    'We provide professional hospitality cleaning services in Qatar ensuring spotless, hygienic venues and a great experience for your guests.',
}

export default function HospitalityCleaningPage() {
  return <ServicePageTemplate config={config} />
}
