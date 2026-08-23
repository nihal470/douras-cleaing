export type Language = 'en' | 'ar'

// Deeply nested dictionary. Keep keys identical across languages.
export const translations = {
  en: {
    topbar: {
      location: 'Doha, Qatar — Doorstep Service',
      email: 'info@douras.com',
    },
    nav: {
      home: 'Home',
      services: 'Services',
      allServices: 'All Services',
      pricing: 'Pricing',
      faq: 'FAQ',
      contact: 'Contact',
      callUs: 'Call Us',
      makeAppointment: 'Make Appointment',
      call: 'Call',
    },
    services: {
      sofa: 'Sofa Cleaning',
      carSeat: 'Car Seat Cleaning',
      chair: 'Chair Cleaning',
      residential: 'Residential Cleaning',
      carpet: 'Carpet Cleaning',
      mattress: 'Mattress Cleaning',
      hospitality: 'Hospitality Cleaning',
    },
    hero: {
      badge: 'Trusted by 500+ Homes in Qatar',
      title: 'Professional Care For Every Space',
      subtitle:
        'Spend less time worrying about cleaning and more time enjoying a spotless, healthy, and beautifully refreshed environment across Qatar.',
      ourServices: 'Our Services',
      whatsapp: 'WhatsApp Us',
      support: '• SUPPORT 24H • SUPPORT 24H',
    },
    calculator: {
      eyebrow: 'Smart Booking Calculator',
      title: 'Get Your Instant Quote',
      subtitle: 'Calculate your cleaning cost in seconds. Book in 3 simple clicks.',
    },
    footer: {
      about:
        'Professional cleaning and manpower services in Qatar. Trusted by 500+ homes and businesses.',
      servicesTitle: 'Services',
      quickLinksTitle: 'Quick Links',
      contactTitle: 'Contact Us',
      serving: 'Serving all areas',
      location: 'Doha, Qatar',
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      serviceList: [
        'House Cleaning',
        'Office Cleaning',
        'Sofa Cleaning',
        'Carpet Cleaning',
        'Marble Polishing',
        'Manpower Supply',
      ],
    },
    common: {
      bookNow: 'Book Now',
      getQuote: 'Get Quote',
      callNow: 'Call Now',
      whatsappBooking: 'WhatsApp Booking',
      language: 'Language',
    },
  },
  ar: {
    topbar: {
      location: 'الدوحة، قطر — خدمة حتى باب المنزل',
      email: 'info@douras.com',
    },
    nav: {
      home: 'الرئيسية',
      services: 'خدماتنا',
      allServices: 'جميع الخدمات',
      pricing: 'الأسعار',
      faq: 'الأسئلة الشائعة',
      contact: 'تواصل معنا',
      callUs: 'اتصل بنا',
      makeAppointment: 'احجز موعدًا',
      call: 'اتصل',
    },
    services: {
      sofa: 'تنظيف الكنب',
      carSeat: 'تنظيف مقاعد السيارة',
      chair: 'تنظيف الكراسي',
      residential: 'تنظيف المنازل',
      carpet: 'تنظيف السجاد',
      mattress: 'تنظيف المراتب',
      hospitality: 'تنظيف المنشآت الفندقية',
    },
    hero: {
      badge: 'موثوق به من أكثر من 500 منزل في قطر',
      title: 'عناية احترافية لكل مساحة',
      subtitle:
        'اقضِ وقتًا أقل في القلق بشأن التنظيف ووقتًا أطول في الاستمتاع ببيئة نظيفة وصحية ومنعشة في جميع أنحاء قطر.',
      ourServices: 'خدماتنا',
      whatsapp: 'راسلنا عبر واتساب',
      support: '• دعم على مدار الساعة • دعم على مدار الساعة',
    },
    calculator: {
      eyebrow: 'حاسبة الحجز الذكية',
      title: 'احصل على عرض سعر فوري',
      subtitle: 'احسب تكلفة التنظيف في ثوانٍ. احجز بثلاث نقرات بسيطة.',
    },
    footer: {
      about:
        'خدمات تنظيف وتوفير عمالة احترافية في قطر. موثوق بها من أكثر من 500 منزل وشركة.',
      servicesTitle: 'الخدمات',
      quickLinksTitle: 'روابط سريعة',
      contactTitle: 'تواصل معنا',
      serving: 'نخدم جميع المناطق',
      location: 'الدوحة، قطر',
      rights: 'جميع الحقوق محفوظة.',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الخدمة',
      serviceList: [
        'تنظيف المنازل',
        'تنظيف المكاتب',
        'تنظيف الكنب',
        'تنظيف السجاد',
        'تلميع الرخام',
        'توفير العمالة',
      ],
    },
    common: {
      bookNow: 'احجز الآن',
      getQuote: 'اطلب عرض سعر',
      callNow: 'اتصل الآن',
      whatsappBooking: 'الحجز عبر واتساب',
      language: 'اللغة',
    },
  },
} as const

export type TranslationTree = (typeof translations)['en']
