'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'

type Language = 'en' | 'ar'

const originalTextNodes = new WeakMap<Text, string>()

const arabicTranslations: Record<string, string> = {
  'Doha, Qatar — Doorstep Service': 'الدوحة، قطر — خدمة حتى باب المنزل',
  'Call Us': 'اتصل بنا',
  'Home': 'الرئيسية',
  'Services': 'الخدمات',
  'Pricing': 'الأسعار',
  'FAQ': 'الأسئلة الشائعة',
  'Contact': 'اتصل بنا',
  'All Services': 'جميع الخدمات',
  'Make Appointment': 'احجز موعداً',
  'Call: 5023 2247': 'اتصل: 5023 2247',
  'Our Services': 'خدماتنا',
  'WhatsApp Us': 'تواصل عبر واتساب',
  'Spend less time worrying about cleaning and more time enjoying a spotless, healthy, and beautifully refreshed environment across Qatar.': 'اقضِ وقتاً أقل في القلق بشأن التنظيف ووقتاً أطول للاستمتاع ببيئة نظيفة وصحية ومنتعشة في جميع أنحاء قطر.',
  '• SUPPORT 24H • SUPPORT 24H': '• دعم على مدار الساعة • دعم على مدار الساعة',
  'or': 'أو',
  'Custom': 'مخصص',
  'Min. ': 'الحد الأدنى: ',
  ' hours': ' ساعات',
  'Min.': 'الحد الأدنى:',
  'hours': 'ساعات',
  'Delivering consistent, high-quality cleaning that keeps every space fresh and comfortable.': 'نقدم تنظيفاً متسقاً وعالي الجودة يحافظ على كل مساحة منعشة ومريحة.',
  'Trusted across Qatar for reliable, detail-focused cleaning with outstanding results every time.': 'موثوقون في جميع أنحاء قطر لتنظيف دقيق وموثوق بنتائج متميزة في كل مرة.',
  'Bringing years of expertise to provide professional, efficient, and high-standard cleaning services.': 'نقدم سنوات من الخبرة لتوفير خدمات تنظيف احترافية وفعالة وعالية المستوى.',
  '/hr per worker': '/ساعة لكل عامل',
  'Trained Staff': 'طاقم مدرَّب',
  'Professional and verified cleaning experts': 'خبراء تنظيف محترفون وموثوقون',
  'Flexible Hours': 'مواعيد مرنة',
  'Book any time that suits your schedule': 'احجز في أي وقت يناسب جدولك',
  'Quality Guarantee': 'ضمان الجودة',
  "Not satisfied? We'll make it right": 'لست راضياً؟ سنصلح الأمر.',
  'Trusted by 500+ Homes in Qatar': 'موثوق من أكثر من 500 منزل في قطر',
  'Professional Care For Every Space': 'عناية احترافية لكل مساحة',
  'Smart Booking Calculator': 'حاسبة الحجز الذكية',
  'Get Your Instant Quote': 'احصل على عرض السعر فوراً',
  'Calculate your cleaning cost in seconds. Book in 3 simple clicks.': 'احسب تكلفة التنظيف خلال ثوانٍ. احجز بثلاث نقرات بسيطة.',
  'Number of Workers': 'عدد العمال',
  'Worker Preference': 'تفضيل العامل',
  'Male': 'رجل',
  'Female': 'امرأة',
  'Duration (Hours)': 'المدة (بالساعات)',
  'Service Type': 'نوع الخدمة',
  'Without Material': 'بدون مواد',
  'You provide supplies': 'أنت توفر المستلزمات',
  'With Material': 'مع المواد',
  'We bring everything': 'نحن نحضر كل شيء',
  'Estimated Total': 'الإجمالي التقديري',
  'Get Instant Price': 'احصل على السعر فوراً',
  'Book Now': 'احجز الآن',
  'Book via WhatsApp': 'احجز عبر واتساب',
  'Booking Summary': 'ملخص الحجز',
  'Back to calculator': 'العودة إلى الحاسبة',
  'Your Name': 'اسمك',
  'Enter your name': 'أدخل اسمك',
  'Mobile Number': 'رقم الهاتف',
  'Location': 'الموقع',
  '(Optional)': '(اختياري)',
  'Your area or address': 'منطقتك أو عنوانك',
  'Preferred Date': 'التاريخ المفضل',
  'Saving...': 'جارٍ الحفظ...',
  'or call us directly': 'أو اتصل بنا مباشرةً',
  'Verified Staff': 'طاقم موثوق',
  'Instant Confirm': 'تأكيد فوري',
  '100% Satisfaction': 'رضا 100٪',
  'Our Process': 'آلية عملنا',
  'Simple Steps To A Cleaner Space': 'خطوات بسيطة نحو مساحة أنظف',
  'Who We Are': 'من نحن',
  'Discover More': 'اكتشف المزيد',
  'Read More': 'اقرأ المزيد',
  'Quick Links': 'روابط سريعة',
  'Contact Us': 'اتصل بنا',
  'Privacy Policy': 'سياسة الخصوصية',
  'Terms of Service': 'شروط الخدمة',
  'All rights reserved.': 'جميع الحقوق محفوظة.',
  'Doorstep Service in Qatar': 'خدمة حتى باب المنزل في قطر',
  'Professional Sofa Cleaning at Your Doorstep': 'تنظيف احترافي للكنب حتى باب منزلك',
  'Steam & Shampoo Deep Cleaning - Dust Removal - 80% Machine Drying': 'تنظيف عميق بالبخار والشامبو - إزالة الغبار - تجفيف آلي بنسبة 80٪',
  'Starting from': 'يبدأ من',
  '/seat': '/مقعد',
  '80% Machine Drying': 'تجفيف آلي بنسبة 80٪',
  'Same Day Service': 'خدمة في نفس اليوم',
  '4.9 Rating': 'تقييم 4.9',
  'Quick Response': 'استجابة سريعة',
  'Professional Equipment': 'معدات احترافية',
  'Expert Sofa Cleaning Services': 'خدمات تنظيف كنب متخصصة',
  'We provide professional sofa cleaning services in Qatar using advanced steam and shampoo techniques.': 'نقدم خدمات تنظيف كنب احترافية في قطر باستخدام تقنيات البخار والشامبو المتقدمة.',
  'Our service removes deep dust, stains, bacteria, and odors while ensuring hygienic and fresh sofas.': 'تزيل خدمتنا الغبار العميق والبقع والبكتيريا والروائح مع الحفاظ على كنب صحي ومنعش.',
  'How We Work': 'كيف نعمل',
  'Our 4-step professional cleaning process ensures thorough cleaning and fast drying': 'تضمن عملية التنظيف الاحترافية المكونة من 4 خطوات تنظيفاً شاملاً وتجفيفاً سريعاً',
  'Steam Cleaning': 'التنظيف بالبخار',
  'Shampoo Washing': 'الغسيل بالشامبو',
  'Dust Extraction': 'استخراج الغبار',
  'Machine Drying (80%)': 'التجفيف الآلي (80٪)',
  'Professional fabric-safe shampoo removes stains and refreshes sofa material.': 'يزيل الشامبو الاحترافي الآمن للأقمشة البقع وينعش خامة الكنب.',
  'Deep vacuum extraction removes hidden dust particles and allergens.': 'يزيل الشفط العميق جزيئات الغبار المخفية ومسببات الحساسية.',
  'High-temperature steam cleaning removes deep dirt, bacteria, and germs from sofa fabric.': 'يزيل التنظيف بالبخار عالي الحرارة الأوساخ العميقة والبكتيريا والجراثيم من أقمشة الكنب.',
  'High-speed drying machines ensure sofas are almost dry and ready to use quickly.': 'تضمن آلات التجفيف عالية السرعة أن يصبح الكنب جافاً تقريباً وجاهزاً للاستخدام بسرعة.',
  'What Our Customers Say': 'ماذا يقول عملاؤنا',
  "Don't just take our word for it. Here's what our satisfied customers have to say.": 'لا تكتفِ بكلامنا. إليك ما يقوله عملاؤنا الراضون.',
  '4.9 rating on Google': 'تقييم 4.9 على Google',
  'Customer Satisfaction Rate': 'معدل رضا العملاء',
  'Average Customer Rating': 'متوسط تقييم العملاء',
  'Years of Work Experience': 'سنوات من الخبرة',
  'Book': 'احجز',
  'Call': 'اتصل',
  'Menu': 'القائمة',
  'Toggle menu': 'تبديل القائمة',
}

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  isArabic: boolean
  t: (text: string) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')

  useEffect(() => {
    const cookieLanguage = document.cookie.match(/(?:^|; )douras-language=(en|ar)/)?.[1] as Language | undefined
    const saved = window.localStorage.getItem('douras-language') as Language | null
    const initial = cookieLanguage ?? saved
    if (initial === 'en' || initial === 'ar') setLanguage(initial)
  }, [])

  useEffect(() => {
    window.localStorage.setItem('douras-language', language)
    document.cookie = `douras-language=${language}; Path=/; Max-Age=31536000; SameSite=Lax`
    window.sessionStorage.setItem('douras-language', language)
    const root = document.documentElement
    root.lang = language
    root.dir = language === 'ar' ? 'rtl' : 'ltr'

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    const textNodes: Text[] = []
    let node: Node | null
    while ((node = walker.nextNode())) textNodes.push(node as Text)

    textNodes.forEach((textNode) => {
      const parent = textNode.parentElement
      if (!parent || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(parent.tagName)) return
      if (!originalTextNodes.has(textNode)) originalTextNodes.set(textNode, textNode.nodeValue ?? '')
      const original = originalTextNodes.get(textNode) ?? ''
      const trimmed = original.trim()
      if (!trimmed) return
      const translated = arabicTranslations[trimmed]
      if (translated) {
        const start = original.indexOf(trimmed)
        const end = start + trimmed.length
        textNode.nodeValue = language === 'ar'
          ? `${original.slice(0, start)}${translated}${original.slice(end)}`
          : original
      }
    })

    document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLButtonElement>('[placeholder], [aria-label]').forEach((element) => {
      if (element.dataset.originalPlaceholder === undefined && 'placeholder' in element) {
        element.dataset.originalPlaceholder = element.placeholder
      }
      if (element.dataset.originalAriaLabel === undefined && element.getAttribute('aria-label')) {
        element.dataset.originalAriaLabel = element.getAttribute('aria-label') ?? ''
      }
      const originalPlaceholder = element.dataset.originalPlaceholder
      if (originalPlaceholder && 'placeholder' in element) {
        element.placeholder = language === 'ar' ? arabicTranslations[originalPlaceholder] ?? originalPlaceholder : originalPlaceholder
      }
      const originalAriaLabel = element.dataset.originalAriaLabel
      if (originalAriaLabel) {
        element.setAttribute('aria-label', language === 'ar' ? arabicTranslations[originalAriaLabel] ?? originalAriaLabel : originalAriaLabel)
      }
    })
  }, [language])

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      isArabic: language === 'ar',
      t: (text: string) => language === 'ar' ? arabicTranslations[text] ?? text : text,
    }),
    [language],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }

  return context
}
