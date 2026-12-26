import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { StickyBottomBar } from '@/components/sticky-bottom-bar'

export const metadata: Metadata = {
  title: 'DURAS Privacy Policy | DURAS TRADING AND CONTRACTING',
  description: 'Privacy Policy for the DURAS mobile app by DURAS TRADING AND CONTRACTING, on Android and iOS.',
}

const dataCollected = [
  ['Account details', 'Name, email address and phone number', 'Entered by you when you register or edit your profile', 'Create and manage your account, and contact you about your bookings'],
  ['Login details', 'Password, and one-time codes (OTP)', 'Password entered by you. We send you the codes to verify your email or reset your password', 'Verify your identity and keep your account secure'],
  ['Location and service addresses', 'GPS location and the addresses you save', 'From your device, with your permission, or entered by you', 'Find and save your service address, and send our team to the right place'],
  ['Photos and videos', 'Profile photo, and photos or videos of a booked job', 'Added in the App, with permission to use the camera or photo library where needed', 'Show your profile, and understand and record the work for a booking'],
  ['Booking details', 'Service, date, address and status of your bookings', 'Entered by you in the App, or created as we handle your booking', 'Provide the service and keep a record of it'],
  ['Notification token', 'A device push token and Firebase installation ID', 'Generated on your device by Firebase Cloud Messaging', 'Send you push notifications, such as booking updates'],
  ['Technical data', 'Device type, operating system version, app version and IP address', 'Sent automatically when the App connects to our servers or to Firebase', 'Keep the App working and secure'],
]

const policySections = [
  {
    title: '1. About this policy',
    content: (
      <>
        <p>This Privacy Policy explains how DURAS TRADING AND CONTRACTING (&ldquo;Duras&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, uses, shares and protects personal data when you use the DURAS mobile application on Android and iOS (the &ldquo;App&rdquo;). Customers use the App to create an account, and to book and manage cleaning and related services from Duras.</p>
        <p>Duras is based at Office No. 166, Building 299, Street 340, Zone 56, Qatar (Commercial Registration No. 48103). We are responsible for the personal data described here and handle it under Qatar&apos;s Personal Data Privacy Protection Law (Law No. 13 of 2016).</p>
      </>
    ),
  },
  {
    title: '2. Data we collect and why',
    content: (
      <>
        <div className="my-5 overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead className="bg-muted text-foreground">
              <tr>
                {['Data', 'Examples', 'How we collect it', 'Why we use it'].map((heading) => (
                  <th key={heading} scope="col" className="border-b border-border px-4 py-3 font-semibold">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dataCollected.map(([data, examples, collection, use]) => (
                <tr key={data} className="align-top even:bg-muted/40">
                  {[data, examples, collection, use].map((value, index) => (
                    <td key={index} className="border-b border-border px-4 py-3 leading-relaxed text-muted-foreground last:border-b-0">{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>We do not sell personal data, show third-party ads in the App, or track you across other companies&apos; apps and websites.</p>
        <p>You can turn off any permission you have given the App in your device settings. The features that need it may then stop working.</p>
      </>
    ),
  },
  {
    title: '3. When we use your data',
    content: <p>We use personal data to provide the App, to meet our legal obligations, to keep the App secure, and where you have given consent. If we want to use your data for a new purpose, we will tell you first and ask for consent where the law requires it.</p>,
  },
  {
    title: '4. Who we share data with',
    content: (
      <>
        <p>We share personal data only with:</p>
        <ul>
          <li><strong>Our service teams</strong>, who see the booking details, contact details, address and job photos they need to carry out your booking</li>
          <li><strong>Google Firebase</strong>, which delivers push notifications. It receives your notification token, Firebase installation ID and basic device data. See the <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">Firebase privacy information</a></li>
          <li><strong>Location services on your device</strong>, provided by Google or Apple, which turn GPS coordinates into an address. If you choose to open an address in a maps app, that address or location is passed to the maps app, and its own privacy policy applies</li>
          <li><strong>Hosting and technical providers</strong> that store data and run the App for us</li>
          <li><strong>Authorities</strong>, when a law, court order or competent government body requires it</li>
        </ul>
        <p>We require any third party that receives your data from us to give it the same or equal protection as this policy.</p>
      </>
    ),
  },
  {
    title: '5. Where data is stored',
    content: <p>Your data is stored on secure servers run by us or our hosting provider, which may be inside or outside Qatar. Google may process notification data in any country where it has data centres. When data is processed outside Qatar, we follow the requirements of Qatari law for that transfer.</p>,
  },
  {
    title: '6. How long we keep data',
    content: <p>We keep your data while your account is active. After you ask us to delete your account, we delete your data within 30 days. We keep only the records that the law requires, such as invoices or tax records, for the period the law sets, and then delete them.</p>,
  },
  {
    title: '7. Security',
    content: <p>We protect personal data with encrypted connections (HTTPS/TLS), protected passwords and access limited to authorised staff. No system is completely secure. If a data breach affects you, we will notify you and the authorities as the law requires.</p>,
  },
  {
    title: '8. Your rights',
    content: (
      <>
        <p>You can ask us to:</p>
        <ul>
          <li>Give you access to your personal data, or a copy of it</li>
          <li>Correct data that is wrong or incomplete</li>
          <li>Delete your data</li>
          <li>Stop using data where you withdraw your consent or object to how we use it</li>
        </ul>
        <p>To make a request, email <a href="mailto:Douras.co@gmail.com">Douras.co@gmail.com</a>. We may need to verify your identity first. We will reply within 30 days. If you are not satisfied with our answer, you can complain to the authority responsible for personal data privacy in Qatar.</p>
      </>
    ),
  },
  {
    title: '9. Deleting your account and data',
    content: (
      <>
        <p>You can ask us to delete your account and its data at any time:</p>
        <ul>
          <li><strong>In the App:</strong> go to your profile page, tap &ldquo;Request Account Deletion &amp; Data Purge&rdquo; and confirm</li>
          <li><strong>By email:</strong> write to <a href="mailto:Douras.co@gmail.com">Douras.co@gmail.com</a> with the subject &ldquo;Delete my account&rdquo;, and include the email address or phone number linked to your account. You do not need to have the App installed</li>
        </ul>
        <p>Within 30 days, we delete your account and the data linked to it, including your profile, saved addresses, photos and videos, except the records described in Section 6, and confirm to you when it is done.</p>
      </>
    ),
  },
  {
    title: '10. Children',
    content: <p>The App is not intended for children under 18, and we do not knowingly collect their data. If you believe a child has given us personal data, contact us and we will delete it.</p>,
  },
  {
    title: '11. Changes to this policy',
    content: <p>We may update this policy. We will post the new version on this page and change the effective date. We will tell you about significant changes in the App or by email.</p>,
  },
  {
    title: '12. Contact us',
    content: (
      <ul>
        <li><strong>Company:</strong> DURAS TRADING AND CONTRACTING</li>
        <li><strong>Email:</strong> <a href="mailto:Douras.co@gmail.com">Douras.co@gmail.com</a></li>
        <li><strong>Phone:</strong> <a href="tel:+97466843654">+974 6684 3654</a></li>
        <li><strong>Website:</strong> <a href="https://www.douras.co" target="_blank" rel="noopener noreferrer">www.douras.co</a></li>
        <li><strong>Address:</strong> Office No. 166, Building 299, Street 340, Zone 56, Qatar</li>
      </ul>
    ),
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen px-4 pb-20 pt-24 md:px-6 md:pb-16 md:pt-32">
        <article className="mx-auto max-w-4xl">
          <header className="mb-10 border-b border-border pb-8 md:mb-12">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">DURAS TRADING AND CONTRACTING · DURAS app</p>
            <h1 className="text-balance text-4xl font-bold text-foreground md:text-5xl">Privacy Policy</h1>
            <p className="mt-4 text-muted-foreground">Effective date: 24 December 2026</p>
          </header>
          <div className="space-y-8 md:space-y-10">
            {policySections.map(({ title, content }) => (
              <section key={title} aria-labelledby={title}>
                <h2 id={title} className="mb-3 border-b border-border pb-2 text-xl font-semibold text-foreground md:text-2xl">{title}</h2>
                <div className="space-y-4 text-base leading-relaxed text-muted-foreground [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2 [&_strong]:font-semibold [&_strong]:text-foreground">
                  {content}
                </div>
              </section>
            ))}
          </div>
          <footer className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">
            © DURAS TRADING AND CONTRACTING. All rights reserved.
          </footer>
        </article>
      </main>
      <Footer />
      <StickyBottomBar />
    </>
  )
}
