export type Lang = 'en' | 'ar'

type Dict = Record<string, string>

const en: Dict = {
  // Common
  'common.whatsapp': 'WhatsApp Us',
  'common.whatsappBooking': 'WhatsApp Booking',
  'common.callNow': 'Call Now',
  'common.getQuote': 'Get Quote',
  'common.bookNow': 'Book Now',
  'common.makeAppointment': 'Make Appointment',
  'common.callUs': 'Call Us',
  'common.ourServices': 'Our Services',
  'common.allServices': 'All Services',
  'common.qar': 'QAR',
  'common.perateAll': 'all areas',

  // Top bar
  'topbar.location': 'Doha, Qatar — Doorstep Service',

  // Navigation
  'nav.home': 'Home',
  'nav.services': 'Services',
  'nav.pricing': 'Pricing',
  'nav.faq': 'FAQ',
  'nav.contact': 'Contact',

  // Service names (used in nav, footer, cards)
  'service.sofa': 'Sofa Cleaning',
  'service.carSeat': 'Car Seat Cleaning',
  'service.chair': 'Chair Cleaning',
  'service.residential': 'Residential Cleaning',
  'service.carpet': 'Carpet Cleaning',
  'service.mattress': 'Mattress Cleaning',
  'service.hospitality': 'Hospitality Cleaning',
  'service.house': 'House Cleaning',
  'service.office': 'Office Cleaning',
  'service.marble': 'Marble Polishing',
  'service.manpower': 'Manpower Supply',

  // Language toggle
  'lang.english': 'EN',
  'lang.arabic': 'العربية',
  'lang.switchToArabic': 'Switch to Arabic',
  'lang.switchToEnglish': 'Switch to English',

  // Hero
  'hero.badge': 'Trusted by 500+ Homes in Qatar',
  'hero.title': 'Professional Care For Every Space',
  'hero.subtitle':
    'Spend less time worrying about cleaning and more time enjoying a spotless, healthy, and beautifully refreshed environment across Qatar.',
  'hero.support24': 'SUPPORT 24H',

  // Footer
  'footer.about':
    'Professional cleaning and manpower services in Qatar. Trusted by 500+ homes and businesses.',
  'footer.servicesTitle': 'Services',
  'footer.quickLinks': 'Quick Links',
  'footer.contactTitle': 'Contact Us',
  'footer.location': 'Doha, Qatar',
  'footer.servingAll': 'Serving all areas',
  'footer.rights': 'All rights reserved.',
  'footer.privacy': 'Privacy Policy',
  'footer.terms': 'Terms of Service',

  // Booking Calculator
  'calc.eyebrow': 'Smart Booking Calculator',
  'calc.title': 'Get Your Instant Quote',
  'calc.subtitle': 'Calculate your cleaning cost in seconds. Book in 3 simple clicks.',
  'calc.workers': 'Number of Workers',
  'calc.or': 'or',
  'calc.custom': 'Custom',
  'calc.workerPref': 'Worker Preference',
  'calc.male': 'Male',
  'calc.female': 'Female',
  'calc.duration': 'Duration (Hours)',
  'calc.minHours': 'Min. {min} hours',
  'calc.oneWorker': ' (1 worker)',
  'calc.serviceType': 'Service Type',
  'calc.withoutMaterial': 'Without Material',
  'calc.withoutMaterialDesc': 'You provide supplies',
  'calc.withMaterial': 'With Material',
  'calc.withMaterialDesc': 'We bring everything',
  'calc.perHour': '/hr per worker',
  'calc.estimatedTotal': 'Estimated Total',
  'calc.breakdownWorkers': 'workers',
  'calc.breakdownWorker': 'worker',
  'calc.breakdownHours': 'hours',
  'calc.getInstantPrice': 'Get Instant Price',
  'calc.bookNow': 'Book Now',
  'calc.backToCalculator': 'Back to calculator',
  'calc.bookingSummary': 'Booking Summary',
  'calc.summaryWorkers': 'Worker',
  'calc.summaryWorkersPlural': 'Workers',
  'calc.withMat': 'With Material',
  'calc.withoutMat': 'Without Material',
  'calc.total': 'Total',
  'calc.yourName': 'Your Name',
  'calc.enterName': 'Enter your name',
  'calc.mobileNumber': 'Mobile Number',
  'calc.locationLabel': 'Location',
  'calc.optional': '(Optional)',
  'calc.locationPlaceholder': 'Your area or address',
  'calc.preferredDate': 'Preferred Date',
  'calc.saving': 'Saving...',
  'calc.bookViaWhatsApp': 'Book via WhatsApp',
  'calc.orCallDirectly': 'or call us directly',
  'calc.callNumber': 'Call 5023 2247',
  'calc.verifiedStaff': 'Verified Staff',
  'calc.instantConfirm': 'Instant Confirm',
  'calc.satisfaction': '100% Satisfaction',
  'calc.trainedStaff': 'Trained Staff',
  'calc.trainedStaffDesc': 'Professional and verified cleaning experts',
  'calc.flexibleHours': 'Flexible Hours',
  'calc.flexibleHoursDesc': 'Book any time that suits your schedule',
  'calc.qualityGuarantee': 'Quality Guarantee',
  'calc.qualityGuaranteeDesc': "Not satisfied? We'll make it right",

  // Stats
  'stats.1.value': '98%',
  'stats.1.label': 'Customer Satisfaction Rate',
  'stats.1.desc':
    'Delivering consistent, high-quality cleaning that keeps every space fresh and comfortable.',
  'stats.2.value': '4.9/5',
  'stats.2.label': 'Average Customer Rating',
  'stats.2.desc':
    'Trusted across Qatar for reliable, detail-focused cleaning with outstanding results every time.',
  'stats.3.value': '10+',
  'stats.3.label': 'Years of Work Experience',
  'stats.3.desc':
    'Bringing years of expertise to provide professional, efficient, and high-standard cleaning services.',

  // Services section
  'services.eyebrow': 'Our Services',
  'services.title': 'Comprehensive Cleaning Solutions',
  'services.subtitle':
    'We provide consistent, high-quality cleaning services designed to keep your home and office fresh, healthy, and beautifully maintained every single day.',
  'services.readMore': 'Read More',
  'services.tab.house': 'House Cleaning',
  'services.house.title': 'House Cleaning',
  'services.house.desc':
    'We help maintain a clean, fresh, and comfortable home with consistent, high-quality cleaning tailored to your space.',
  'services.house.f1': 'Deep clean all areas',
  'services.house.f2': 'Dust, vacuum & mop',
  'services.house.f3': 'Safe eco products',
  'services.house.f4': 'Satisfaction guaranteed',
  'services.tab.office': 'Office Cleaning',
  'services.office.title': 'Office Cleaning',
  'services.office.desc':
    'Professional office and commercial space cleaning that keeps your workplace productive, hygienic, and presentable.',
  'services.office.f1': 'Daily maintenance',
  'services.office.f2': 'Floor polishing',
  'services.office.f3': 'Sanitization',
  'services.office.f4': 'Flexible scheduling',
  'services.tab.upholstery': 'Sofa & Carpet',
  'services.upholstery.title': 'Sofa & Carpet Cleaning',
  'services.upholstery.desc':
    'Steam and shampoo washing for sofas, chairs, car seats and carpets — leaving them fresh, sanitized and quick to dry.',
  'services.upholstery.f1': 'Steam cleaning',
  'services.upholstery.f2': 'Stain removal',
  'services.upholstery.f3': 'Deodorizing',
  'services.upholstery.f4': 'Quick dry finish',
  'services.tab.marble': 'Marble & Floors',
  'services.marble.title': 'Marble Polishing',
  'services.marble.desc':
    'Restore the shine of your marble and stone floors with professional grinding, polishing and sealing services.',
  'services.marble.f1': 'Grinding & honing',
  'services.marble.f2': 'High-gloss polishing',
  'services.marble.f3': 'Sealing & protection',
  'services.marble.f4': 'Crack repair',

  // Why Us section
  'why.eyebrow': 'Who We Are',
  'why.title': 'Crafting Spotless, Healthier Living Spaces',
  'why.subtitle':
    'Douras delivers reliable, high-quality cleaning services that keep your home and office fresh, hygienic, and perfectly maintained every single day across Qatar.',
  'why.point1': 'Professional & Verified Team',
  'why.point2': 'Reliable Service Quality',
  'why.point3': 'Safe & Hygienic Products',
  'why.point4': '24/7 Support Available',
  'why.award': 'Certified & Award Winning Service',
  'why.discover': 'Discover More',
  'why.callUs': 'Call Us: 5023 2247',

  // Process section
  'process.eyebrow': 'Our Process',
  'process.title': 'Simple Steps To A Cleaner Space',
  'process.subtitle':
    'We deliver reliable, high-quality cleaning services that keep your home fresh, hygienic, and perfectly maintained every day.',
  'process.step1.title': 'Book Your Cleaning Service',
  'process.step1.desc':
    'Easily schedule your cleaning service at a time that fits your routine — quick, simple, and hassle-free.',
  'process.step2.title': 'Our Team Cleans Your Space',
  'process.step2.desc':
    'Our trained and verified professionals arrive on time and clean your space with meticulous attention to detail.',
  'process.step3.title': 'Enjoy Your Fresh Home',
  'process.step3.desc':
    'Sit back and unwind while we keep your home fresh, clean, and perfectly cared for every single day.',
}

const ar: Dict = {
  // Common
  'common.whatsapp': 'تواصل عبر واتساب',
  'common.whatsappBooking': 'الحجز عبر واتساب',
  'common.callNow': 'اتصل الآن',
  'common.getQuote': 'احصل على عرض سعر',
  'common.bookNow': 'احجز الآن',
  'common.makeAppointment': 'احجز موعداً',
  'common.callUs': 'اتصل بنا',
  'common.ourServices': 'خدماتنا',
  'common.allServices': 'جميع الخدمات',
  'common.qar': 'ر.ق',
  'common.perateAll': 'جميع المناطق',

  // Top bar
  'topbar.location': 'الدوحة، قطر — خدمة حتى باب منزلك',

  // Navigation
  'nav.home': 'الرئيسية',
  'nav.services': 'الخدمات',
  'nav.pricing': 'الأسعار',
  'nav.faq': 'الأسئلة الشائعة',
  'nav.contact': 'اتصل بنا',

  // Service names
  'service.sofa': 'تنظيف الكنب',
  'service.carSeat': 'تنظيف مقاعد السيارة',
  'service.chair': 'تنظيف الكراسي',
  'service.residential': 'تنظيف المنازل',
  'service.carpet': 'تنظيف السجاد',
  'service.mattress': 'تنظيف المراتب',
  'service.hospitality': 'تنظيف المنشآت الفندقية',
  'service.house': 'تنظيف المنازل',
  'service.office': 'تنظيف المكاتب',
  'service.marble': 'جلي وتلميع الرخام',
  'service.manpower': 'توفير العمالة',

  // Language toggle
  'lang.english': 'EN',
  'lang.arabic': 'العربية',
  'lang.switchToArabic': 'التبديل إلى العربية',
  'lang.switchToEnglish': 'التبديل إلى الإنجليزية',

  // Hero
  'hero.badge': 'موثوق من أكثر من 500 منزل في قطر',
  'hero.title': 'عناية احترافية لكل مساحة',
  'hero.subtitle':
    'اقضِ وقتاً أقل في القلق بشأن التنظيف ووقتاً أطول في الاستمتاع ببيئة نظيفة وصحية ومنعشة في جميع أنحاء قطر.',
  'hero.support24': 'دعم ٢٤ ساعة',

  // Footer
  'footer.about':
    'خدمات تنظيف وتوفير عمالة احترافية في قطر. موثوقة من أكثر من 500 منزل ومنشأة.',
  'footer.servicesTitle': 'الخدمات',
  'footer.quickLinks': 'روابط سريعة',
  'footer.contactTitle': 'اتصل بنا',
  'footer.location': 'الدوحة، قطر',
  'footer.servingAll': 'نخدم جميع المناطق',
  'footer.rights': 'جميع الحقوق محفوظة.',
  'footer.privacy': 'سياسة الخصوصية',
  'footer.terms': 'شروط الخدمة',

  // Booking Calculator
  'calc.eyebrow': 'حاسبة الحجز الذكية',
  'calc.title': 'احصل على عرض السعر فوراً',
  'calc.subtitle': 'احسب تكلفة التنظيف خلال ثوانٍ. احجز بثلاث نقرات بسيطة.',
  'calc.workers': 'عدد العمال',
  'calc.or': 'أو',
  'calc.custom': 'مخصص',
  'calc.workerPref': 'تفضيل العامل',
  'calc.male': 'رجل',
  'calc.female': 'امرأة',
  'calc.duration': 'المدة (بالساعات)',
  'calc.minHours': 'الحد الأدنى {min} ساعات',
  'calc.oneWorker': ' (عامل واحد)',
  'calc.serviceType': 'نوع الخدمة',
  'calc.withoutMaterial': 'بدون مواد',
  'calc.withoutMaterialDesc': 'أنت توفر المستلزمات',
  'calc.withMaterial': 'مع المواد',
  'calc.withMaterialDesc': 'نحن نحضر كل شيء',
  'calc.perHour': '/ساعة لكل عامل',
  'calc.estimatedTotal': 'الإجمالي التقديري',
  'calc.breakdownWorkers': 'عمال',
  'calc.breakdownWorker': 'عامل',
  'calc.breakdownHours': 'ساعات',
  'calc.getInstantPrice': 'احصل على السعر فوراً',
  'calc.bookNow': 'احجز الآن',
  'calc.backToCalculator': 'العودة إلى الحاسبة',
  'calc.bookingSummary': 'ملخص الحجز',
  'calc.summaryWorkers': 'عامل',
  'calc.summaryWorkersPlural': 'عمال',
  'calc.withMat': 'مع المواد',
  'calc.withoutMat': 'بدون مواد',
  'calc.total': 'الإجمالي',
  'calc.yourName': 'اسمك',
  'calc.enterName': 'أدخل اسمك',
  'calc.mobileNumber': 'رقم الهاتف',
  'calc.locationLabel': 'الموقع',
  'calc.optional': '(اختياري)',
  'calc.locationPlaceholder': 'منطقتك أو عنوانك',
  'calc.preferredDate': 'التاريخ المفضل',
  'calc.saving': 'جارٍ الحفظ...',
  'calc.bookViaWhatsApp': 'احجز عبر واتساب',
  'calc.orCallDirectly': 'أو اتصل بنا مباشرةً',
  'calc.callNumber': 'اتصل على 5023 2247',
  'calc.verifiedStaff': 'طاقم موثوق',
  'calc.instantConfirm': 'تأكيد فوري',
  'calc.satisfaction': 'رضا 100٪',
  'calc.trainedStaff': 'طاقم مدرَّب',
  'calc.trainedStaffDesc': 'خبراء تنظيف محترفون وموثوقون',
  'calc.flexibleHours': 'مواعيد مرنة',
  'calc.flexibleHoursDesc': 'احجز في أي وقت يناسب جدولك',
  'calc.qualityGuarantee': 'ضمان الجودة',
  'calc.qualityGuaranteeDesc': 'لست راضياً؟ سنصلح الأمر.',

  // Stats
  'stats.1.value': '٩٨٪',
  'stats.1.label': 'معدل رضا العملاء',
  'stats.1.desc': 'نقدّم تنظيفاً متسقاً وعالي الجودة يبقي كل مساحة منعشة ومريحة.',
  'stats.2.value': '٤٫٩/٥',
  'stats.2.label': 'متوسط تقييم العملاء',
  'stats.2.desc':
    'موثوقون في جميع أنحاء قطر لتقديم تنظيف موثوق ودقيق بنتائج متميزة في كل مرة.',
  'stats.3.value': '+١٠',
  'stats.3.label': 'سنوات من الخبرة',
  'stats.3.desc': 'نوظّف سنوات من الخبرة لتقديم خدمات تنظيف احترافية وفعّالة وعالية المستوى.',

  // Services section
  'services.eyebrow': 'خدماتنا',
  'services.title': 'حلول تنظيف شاملة',
  'services.subtitle':
    'نقدّم خدمات تنظيف متسقة وعالية الجودة مصممة للحفاظ على منزلك ومكتبك منعشاً وصحياً ومُعتنى به بشكل رائع كل يوم.',
  'services.readMore': 'اقرأ المزيد',
  'services.tab.house': 'تنظيف المنازل',
  'services.house.title': 'تنظيف المنازل',
  'services.house.desc':
    'نساعدك في الحفاظ على منزل نظيف ومنعش ومريح من خلال تنظيف متسق وعالي الجودة مصمم خصيصاً لمساحتك.',
  'services.house.f1': 'تنظيف عميق لجميع المناطق',
  'services.house.f2': 'إزالة الغبار والكنس والمسح',
  'services.house.f3': 'منتجات صديقة للبيئة وآمنة',
  'services.house.f4': 'رضا مضمون',
  'services.tab.office': 'تنظيف المكاتب',
  'services.office.title': 'تنظيف المكاتب',
  'services.office.desc':
    'تنظيف احترافي للمكاتب والمساحات التجارية يحافظ على بيئة عمل منتجة وصحية ولائقة.',
  'services.office.f1': 'صيانة يومية',
  'services.office.f2': 'تلميع الأرضيات',
  'services.office.f3': 'تعقيم',
  'services.office.f4': 'جدولة مرنة',
  'services.tab.upholstery': 'الكنب والسجاد',
  'services.upholstery.title': 'تنظيف الكنب والسجاد',
  'services.upholstery.desc':
    'غسيل بالبخار والشامبو للكنب والكراسي ومقاعد السيارات والسجاد — لتصبح منعشة ومعقمة وسريعة الجفاف.',
  'services.upholstery.f1': 'تنظيف بالبخار',
  'services.upholstery.f2': 'إزالة البقع',
  'services.upholstery.f3': 'إزالة الروائح',
  'services.upholstery.f4': 'جفاف سريع',
  'services.tab.marble': 'الرخام والأرضيات',
  'services.marble.title': 'جلي وتلميع الرخام',
  'services.marble.desc':
    'استعد بريق أرضيات الرخام والحجر لديك من خلال خدمات الجلي والتلميع والحماية الاحترافية.',
  'services.marble.f1': 'جلي وصنفرة',
  'services.marble.f2': 'تلميع لامع',
  'services.marble.f3': 'حماية وعزل',
  'services.marble.f4': 'إصلاح الشقوق',

  // Why Us section
  'why.eyebrow': 'من نحن',
  'why.title': 'نصنع مساحات معيشة نظيفة وأكثر صحة',
  'why.subtitle':
    'تقدّم دوراس خدمات تنظيف موثوقة وعالية الجودة تحافظ على منزلك ومكتبك منعشاً وصحياً ومُعتنى به تماماً كل يوم في جميع أنحاء قطر.',
  'why.point1': 'فريق محترف وموثوق',
  'why.point2': 'جودة خدمة موثوقة',
  'why.point3': 'منتجات آمنة وصحية',
  'why.point4': 'دعم متاح على مدار الساعة',
  'why.award': 'خدمة معتمدة وحائزة على جوائز',
  'why.discover': 'اكتشف المزيد',
  'why.callUs': 'اتصل بنا: 5023 2247',

  // Process section
  'process.eyebrow': 'آلية عملنا',
  'process.title': 'خطوات بسيطة نحو مساحة أنظف',
  'process.subtitle':
    'نقدّم خدمات تنظيف موثوقة وعالية الجودة تحافظ على منزلك منعشاً وصحياً ومُعتنى به تماماً كل يوم.',
  'process.step1.title': 'احجز خدمة التنظيف',
  'process.step1.desc':
    'جدوِل خدمة التنظيف بسهولة في الوقت الذي يناسب روتينك — سريع وبسيط وبلا عناء.',
  'process.step2.title': 'فريقنا ينظّف مساحتك',
  'process.step2.desc':
    'يصل المحترفون المدرَّبون والموثوقون في الوقت المحدد وينظّفون مساحتك بعناية فائقة بالتفاصيل.',
  'process.step3.title': 'استمتع بمنزلك المنعش',
  'process.step3.desc':
    'استرخِ ودعنا نحافظ على منزلك منعشاً ونظيفاً ومُعتنى به تماماً كل يوم.',
}

export const translations: Record<Lang, Dict> = { en, ar }
