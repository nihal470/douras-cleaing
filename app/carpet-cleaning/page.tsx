import type { Metadata } from 'next'
import { ServicePageTemplate, type ServicePageConfig } from '@/components/service-page-template'

export const metadata: Metadata = {
  title: 'Carpet Cleaning Services in Qatar | Douras',
  description:
    'Professional carpet cleaning services in Qatar using steam & shampoo deep cleaning with stain removal and fast drying. Doorstep service.',
}

const config: ServicePageConfig = {
  badge: 'Doorstep Service in Qatar',
  title: 'Professional Carpet Cleaning Services in Qatar',
  subtitle: 'Steam & Shampoo Deep Cleaning – Stain Removal – Fast Drying',
  heroImage: '/images/carpet-cleaning-hero.png',
  priceHighlight: 'Starting from QR 5/sqm',
  descriptionHeading: 'Expert Carpet Cleaning',
  description:
    'We provide professional carpet cleaning services in Qatar using advanced steam and shampoo technology. Our service removes deep dust, stains, dust mites, and odor, restoring your carpets to a fresh and hygienic condition.',
  methods: [
    { title: 'Steam Cleaning', description: 'High-temperature steam sanitizes carpet fibers and kills bacteria.' },
    { title: 'Shampoo Washing', description: 'Fabric-safe shampoo lifts stains, dirt, and odor from deep within.' },
    { title: 'Dust Extraction', description: 'Deep vacuum extraction removes trapped dust and allergens.' },
    { title: 'Fast Drying', description: 'High-speed drying equipment leaves carpets ready to use quickly.' },
  ],
  serviceTypes: [
    { title: 'Wall-to-Wall Carpets', description: 'Deep cleaning for fixed and wall-to-wall carpets.' },
    { title: 'Area Rugs', description: 'Careful cleaning for delicate and decorative area rugs.' },
    { title: 'Stain Removal', description: 'Special treatment for tough stains, spots, and odor.' },
  ],
  pricingGroups: [
    {
      title: 'Standard Carpet',
      subtitle: 'Per square meter',
      items: [
        { label: 'Per sqm', price: '5' },
        { label: 'Small Room (up to 15 sqm)', price: '75' },
        { label: 'Large Room (up to 30 sqm)', price: '140' },
      ],
    },
    {
      title: 'Area Rugs',
      subtitle: 'Per rug pricing',
      featured: true,
      items: [
        { label: 'Small Rug', price: '40' },
        { label: 'Medium Rug', price: '70' },
        { label: 'Large Rug', price: '110' },
      ],
    },
  ],
  minCharge: '100',
  gallery: [
    { src: '/images/carpet-cleaning-hero.png', alt: 'Carpet cleaning service' },
    { src: '/images/residential-cleaning-hero.png', alt: 'Home carpet cleaning' },
    { src: '/images/sofa-steam-cleaning.jpg', alt: 'Steam cleaning process' },
    { src: '/images/sofa-before-after.jpg', alt: 'Before and after cleaning' },
  ],
  benefits: [
    'Professional steam & shampoo cleaning',
    'Effective stain and odor removal',
    'Doorstep service across Qatar',
    'Trained and verified staff',
    'Fast drying equipment',
    'Same day service available',
  ],
  bookingFields: { seatsLabel: 'Carpet Size / Quantity', seatsPlaceholder: 'e.g., 20 sqm, 2 rugs' },
  whatsappMessage: 'Hi, I need carpet cleaning service.',
  positioning:
    'We provide professional carpet cleaning services in Qatar with steam & shampoo technology ensuring deep cleaning, stain removal, and freshness at your doorstep.',
}

export default function CarpetCleaningPage() {
  return <ServicePageTemplate config={config} />
}
