import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { StickyBottomBar } from '@/components/sticky-bottom-bar'

export const metadata: Metadata = {
  title: 'Privacy Policy | Douras Cleaning Services Qatar',
  description: 'Read the DURAS app privacy policy, effective 24 December 2026.',
}

const sections = [
  {
    title: '1. Information we collect',
    paragraphs: [
      'When you use the DURAS app, we may collect information you provide directly, such as your name, phone number, email address, account details, booking information, service address, and messages sent to us.',
      'We may also receive technical and usage information needed to operate and protect the app, such as device and browser details, diagnostic data, and interactions with app features.',
    ],
  },
  {
    title: '2. How we use information',
    paragraphs: [
      'We use information to create and manage accounts, respond to enquiries, arrange and provide cleaning services, communicate about bookings, improve the app, maintain security, and meet our legal obligations.',
      'We may use your contact details for service-related communications. We will respect your choices about any optional promotional messages.',
    ],
  },
  {
    title: '3. Sharing and storage',
    paragraphs: [
      'We do not sell your personal information. We may share it with service providers who help us operate the app, manage bookings, provide customer support, or maintain our systems. They may use the information only to provide services to us and are expected to protect it.',
      'We may also disclose information when required by law, to protect the rights and safety of users or our business, or as part of a business transfer. Information may be processed or stored in locations where we or our providers operate, subject to applicable safeguards.',
    ],
  },
  {
    title: '4. Data retention',
    paragraphs: [
      'We retain personal information for as long as needed to provide the app and services, maintain business and booking records, resolve disputes, and satisfy legal requirements. When information is no longer needed, we take reasonable steps to delete it or securely de-identify it.',
    ],
  },
  {
    title: '5. Security',
    paragraphs: [
      'We use reasonable administrative, technical, and organizational safeguards designed to protect personal information. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.',
    ],
  },
  {
    title: '6. Your rights and choices',
    paragraphs: [
      'Depending on applicable law, you may request access to, correction of, or deletion of your personal information, or ask us to limit or object to certain processing. You can also contact us with questions about how your information is used. We may need to verify your identity before responding.',
    ],
  },
  {
    title: '7. Account deletion',
    paragraphs: [
      'You may request deletion of your account by contacting us at info@douras.com. We will process your request and delete or de-identify information associated with the account unless we must retain some information for legal, security, or legitimate business purposes.',
    ],
  },
  {
    title: '8. Children’s privacy',
    paragraphs: [
      'The app is not intended for children, and we do not knowingly collect personal information from children. If you believe a child has provided us with personal information, contact us so we can review and take appropriate action.',
    ],
  },
  {
    title: '9. Changes to this policy',
    paragraphs: [
      'We may update this policy from time to time. We will post the updated version on this page and revise its effective date. Your continued use of the app after an update means you have had the opportunity to review the revised policy.',
    ],
  },
  {
    title: '10. Contact us',
    paragraphs: [
      'For privacy questions or requests, contact DURAS at info@douras.com or call +974 5023 2247. We are based in Doha, Qatar.',
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen px-4 pb-20 pt-24 md:px-6 md:pb-16 md:pt-32">
        <article className="mx-auto max-w-4xl">
          <header className="mb-10 border-b border-border pb-8 md:mb-12">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">DURAS App</p>
            <h1 className="text-balance text-4xl font-bold text-foreground md:text-5xl">Privacy Policy</h1>
            <p className="mt-4 text-muted-foreground">Effective 24 December 2026</p>
          </header>
          <div className="space-y-8 md:space-y-10">
            {sections.map((section) => (
              <section key={section.title} aria-labelledby={section.title}>
                <h2 id={section.title} className="mb-3 text-xl font-semibold text-foreground md:text-2xl">
                  {section.title}
                </h2>
                <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
      <StickyBottomBar />
    </>
  )
}
