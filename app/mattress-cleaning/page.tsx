import type { Metadata } from 'next'
import { ServicePageTemplate, type ServicePageConfig } from '@/components/service-page-template'

export const metadata: Metadata = {
  title: 'Mattress Cleaning Services in Qatar | Douras',
  description:
    'Professional mattress cleaning services in Qatar. Steam & shampoo deep cleaning, dust mite removal, stain removal, and sanitization at your doorstep.',
}

const config: ServicePageConfig = {
  badge: 'Doorstep Service in Qatar',
  title: 'Professional Mattress Cleaning Services in Qatar',
  subtitle: 'Steam & Shampoo Deep Cleaning – Dust Mite Removal – Sanitization',
  heroImage: '/images/mattress-cleaning-hero.png',
  priceHighlight: 'Starting from QR 50',
  descriptionHeading: 'Expert Mattress Cleaning',
  description:
    'We provide professional mattress cleaning services in Qatar using advanced steam and shampoo technology. Our service removes dust mites, stains, sweat, bacteria, and odor, ensuring a clean, hygienic, and healthy sleep environment.',
  methods: [
    { title: 'Steam Cleaning', description: 'High-temperature steam sanitizes the mattress and kills dust mites and bacteria.' },
    { title: 'Shampoo Washing', description: 'Safe shampoo treatment removes stains, sweat marks, and odor.' },
    { title: 'Dust Extraction', description: 'Deep vacuum extraction removes hidden dust and allergens.' },
    { title: 'Machine Drying', description: 'High-speed drying leaves your mattress fresh and ready to use.' },
  ],
  serviceTypes: [
    { title: 'Single & Double', description: 'Deep cleaning for single and double mattresses.' },
    { title: 'Queen & King', description: 'Complete cleaning for large queen and king mattresses.' },
    { title: 'Stain & Odor Removal', description: 'Special treatment for tough stains and odor issues.' },
  ],
  pricingGroups: [
    {
      title: 'Mattress Pricing',
      subtitle: 'By mattress size',
      featured: true,
      items: [
        { label: 'Single Mattress', price: '50' },
        { label: 'Double Mattress', price: '80' },
        { label: 'Queen Mattress', price: '100' },
        { label: 'King Mattress', price: '130' },
      ],
    },
  ],
  minCharge: '100',
  gallery: [
    { src: '/images/mattress-cleaning-hero.png', alt: 'Mattress cleaning service' },
    { src: '/images/residential-cleaning-hero.png', alt: 'Bedroom cleaning' },
    { src: '/images/sofa-steam-cleaning.jpg', alt: 'Steam cleaning process' },
    { src: '/images/sofa-before-after.jpg', alt: 'Before and after cleaning' },
  ],
  benefits: [
    'Kills dust mites and bacteria',
    'Removes stains, sweat, and odor',
    'Doorstep service across Qatar',
    'Trained and verified staff',
    'Machine drying for quick use',
    'Same day service available',
  ],
  bookingFields: { seatsLabel: 'Mattress Size / Quantity', seatsPlaceholder: 'e.g., 2 king mattresses' },
  whatsappMessage: 'Hi, I need mattress cleaning service.',
  positioning:
    'We provide professional mattress cleaning services in Qatar with steam & shampoo technology ensuring deep cleaning, dust mite removal, and a hygienic sleep at your doorstep.',
}

export default function MattressCleaningPage() {
  return <ServicePageTemplate config={config} />
}
