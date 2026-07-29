import type { Metadata } from 'next'
import { ServicePageTemplate, type ServicePageConfig } from '@/components/service-page-template'

export const metadata: Metadata = {
  title: 'Residential Cleaning Services in Qatar | Douras',
  description:
    'Professional residential home cleaning services in Qatar. Deep cleaning, regular cleaning, and move-in/move-out cleaning at your doorstep.',
}

const config: ServicePageConfig = {
  badge: 'Doorstep Service in Qatar',
  title: 'Professional Residential Cleaning Services in Qatar',
  subtitle: 'Deep Cleaning – Regular Cleaning – Move-in / Move-out Cleaning',
  heroImage: '/images/residential-cleaning-hero.png',
  priceHighlight: 'Trained Home Cleaners',
  descriptionHeading: 'Expert Residential Cleaning',
  description:
    'We provide professional residential cleaning services in Qatar for apartments, villas, and homes of all sizes. Our trained team handles dusting, mopping, kitchen and bathroom sanitizing, and full deep cleaning to keep your home fresh and hygienic.',
  methods: [
    { title: 'Dusting & Wiping', description: 'Thorough dusting and wiping of all surfaces, furniture, and fixtures.' },
    { title: 'Kitchen & Bathroom', description: 'Deep sanitizing of kitchens and bathrooms to remove grease and germs.' },
    { title: 'Floor Cleaning', description: 'Vacuuming and mopping of all floor types for a spotless finish.' },
    { title: 'Full Sanitization', description: 'Professional sanitization ensuring a healthy, allergen-free home.' },
  ],
  serviceTypes: [
    { title: 'Regular Cleaning', description: 'Scheduled weekly or monthly cleaning to maintain a tidy home.' },
    { title: 'Deep Cleaning', description: 'Detailed top-to-bottom cleaning for a complete refresh.' },
    { title: 'Move In / Move Out', description: 'Complete cleaning for moving into or out of a property.' },
  ],
  pricingGroups: [
    {
      title: 'Hourly Cleaning',
      subtitle: 'Per cleaner, per hour',
      items: [
        { label: '1 Cleaner (per hour)', price: '35' },
        { label: '2 Cleaners (per hour)', price: '65' },
        { label: 'Half Day (4 hours)', price: '130' },
      ],
    },
    {
      title: 'Deep Cleaning',
      subtitle: 'Full home deep clean',
      featured: true,
      items: [
        { label: 'Studio / 1 BHK', price: '250' },
        { label: '2 BHK Apartment', price: '350' },
        { label: '3 BHK Villa', price: '500' },
      ],
    },
    {
      title: 'Move In / Out',
      subtitle: 'Complete property clean',
      items: [
        { label: 'Apartment', price: '400' },
        { label: 'Villa', price: '650' },
      ],
    },
  ],
  minCharge: '100',
  gallery: [
    { src: '/images/residential-cleaning-hero.png', alt: 'Residential cleaning service' },
    { src: '/images/carpet-cleaning-hero.png', alt: 'Floor and carpet cleaning' },
    { src: '/images/mattress-cleaning-hero.png', alt: 'Bedroom cleaning' },
    { src: '/images/hospitality-cleaning-hero.png', alt: 'Interior cleaning result' },
  ],
  benefits: [
    'Trained and verified home cleaners',
    'Eco-friendly cleaning products',
    'Flexible scheduling to suit you',
    'Kitchen and bathroom deep sanitizing',
    'Affordable transparent pricing',
    'Same day service available',
  ],
  bookingFields: { seatsLabel: 'Home Size / Type', seatsPlaceholder: 'e.g., 2 BHK apartment, villa' },
  whatsappMessage: 'Hi, I need residential cleaning service.',
  positioning:
    'We provide professional residential cleaning services in Qatar ensuring a spotless, hygienic, and fresh home at your doorstep.',
}

export default function ResidentialCleaningPage() {
  return <ServicePageTemplate config={config} />
}
