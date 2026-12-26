import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { StickyBottomBar } from '@/components/sticky-bottom-bar'

export const metadata: Metadata = {
  title: 'DURAS Privacy Policy | DURAS TRADING AND CONTRACTING',
  description: 'Privacy Policy for the DURAS mobile app by DURAS TRADING AND CONTRACTING, on Android and iOS.',
}

const dataRows = [
  ['Account details', 'Name, email address and phone number', 'Entered by you when you register or edit your profile', 'Create and manage your account, and contact you about your bookings'],
  ['Login details', 'Password, and one-time codes (OTP)', 'Password entered by you. We send you the codes to verify your email or reset your password', 'Verify your identity and keep your account secure'],
  ['Location and service addresses', 'GPS location and the addresses you save', 'From your device, with your permission, or entered by you', 'Find and save your service address, and send our team to the right place'],
  ['Photos and videos', 'Profile photo, and photos or videos of a booked job', 'Added in the App, with permission to use the camera or photo library where needed', 'Show your profile, and understand and record the work for a booking'],
  ['Booking details', 'Service, date, address and status of your bookings', 'Entered by you in the App, or created as we handle your booking', 'Provide the service and keep a record of it'],
  ['Notification token', 'A device push token and Firebase installation ID', 'Generated on your device by Firebase Cloud Messaging', 'Send you push notifications, such as booking updates'],
  ['Technical data', 'Device type, operating system version, app version and IP address', 'Sent automatically when the App connects to our servers or to Firebase', 'Keep the App working and secure'],
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-4 pb-20 pt-24 sm:px-6 lg:px-8">
        <article className="mx-auto max-w-4xl rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm sm:p-10 lg:p-12">
          <header className="mb-10 border-b border-border pb-6">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">DURAS TRADING AND CONTRACTING</p>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Privacy Policy</h1>
            <p className="mt-3 text-sm text-muted-foreground">DURAS TRADING AND CONTRACTING · DURAS app · Effective date: 24 December 2026</p>
          </header>

          <section className="space-y-4">
            <h2 className="border-b border-border pb-2 text-2xl font-semibold">1. About this policy</h2>
            <p>This Privacy Policy explains how DURAS TRADING AND CONTRACTING (“Duras”, “we”, “us”) collects, uses, shares and protects personal data when you use the DURAS mobile application on Android and iOS (the “App”). Customers use the App to create an account, and to book and manage cleaning and related services from Duras.</p>
            <p>Duras is based at Office No. 166, Building 299, Street 340, Zone 56, Qatar (Commercial Registration No. 48103). We are responsible for the personal data described here and handle it under Qatar’s Personal Data Privacy Protection Law (Law No. 13 of 2016).</p>
          </section>

          <section className="mt-10 space-y-4">
            <h2 className="border-b border-border pb-2 text-2xl font-semibold">2. Data we collect and why</h2>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead className="bg-muted"><tr>{['Data', 'Examples', 'How we collect it', 'Why we use it'].map((heading) => <th key={heading} className="border-b border-border px-4 py-3 font-semibold">{heading}</th>)}</tr></thead>
                <tbody>{dataRows.map((row) => <tr key={row[0]} className="even:bg-muted/40">{row.map((cell) => <td key={cell} className="border-b border-border px-4 py-3 align-top leading-relaxed">{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>
            <p>We do not sell personal data, show third-party ads in the App, or track you across other companies’ apps and websites.</p>
            <p>You can turn off any permission you have given the App in your device settings. The features that need it may then stop working.</p>
          </section>

          <section className="mt-10 space-y-4"><h2 className="border-b border-border pb-2 text-2xl font-semibold">3. When we use your data</h2><p>We use personal data to provide the App, to meet our legal obligations, to keep the App secure, and where you have given consent. If we want to use your data for a new purpose, we will tell you first and ask for consent where the law requires it.</p></section>

          <section className="mt-10 space-y-4"><h2 className="border-b border-border pb-2 text-2xl font-semibold">4. Who we share data with</h2><p>We share personal data only with:</p><ul className="list-disc space-y-3 ps-6"><li><strong>Our service teams</strong>, who see the booking details, contact details, address and job photos they need to carry out your booking</li><li><strong>Google Firebase</strong>, which delivers push notifications. It receives your notification token, Firebase installation ID and basic device data. See the <a className="text-primary underline underline-offset-4" href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">Firebase privacy information</a></li><li><strong>Location services on your device</strong>, provided by Google or Apple, which turn GPS coordinates into an address. If you choose to open an address in a maps app, that address or location is passed to the maps app, and its own privacy policy applies</li><li><strong>Hosting and technical providers</strong> that store data and run the App for us</li><li><strong>Authorities</strong>, when a law, court order or competent government body requires it</li></ul><p>We require any third party that receives your data from us to give it the same or equal protection as this policy.</p></section>

          <section className="mt-10 space-y-4"><h2 className="border-b border-border pb-2 text-2xl font-semibold">5. Where data is stored</h2><p>Your data is stored on secure servers run by us or our hosting provider, which may be inside or outside Qatar. Google may process notification data in any country where it has data centres. When data is processed outside Qatar, we follow the requirements of Qatari law for that transfer.</p></section>

          <section className="mt-10 space-y-4"><h2 className="border-b border-border pb-2 text-2xl font-semibold">6. How long we keep data</h2><p>We keep your data while your account is active. After you ask us to delete your account, we delete your data within 30 days. We keep only the records that the law requires, such as invoices or tax records, for the period the law sets, and then delete them.</p></section>

          <section className="mt-10 space-y-4"><h2 className="border-b border-border pb-2 text-2xl font-semibold">7. Security</h2><p>We protect personal data with encrypted connections (HTTPS/TLS), protected passwords and access limited to authorised staff. No system is completely secure. If a data breach affects you, we will notify you and the authorities as the law requires.</p></section>

          <section className="mt-10 space-y-4"><h2 className="border-b border-border pb-2 text-2xl font-semibold">8. Your rights</h2><p>You can ask us to:</p><ul className="list-disc space-y-2 ps-6"><li>Give you access to your personal data, or a copy of it</li><li>Correct data that is wrong or incomplete</li><li>Delete your data</li><li>Stop using data where you withdraw your consent or object to how we use it</li></ul><p>To make a request, email <a className="text-primary underline underline-offset-4" href="mailto:Douras.co@gmail.com">Douras.co@gmail.com</a>. We may need to verify your identity first. We will reply within 30 days. If you are not satisfied with our answer, you can complain to the authority responsible for personal data privacy in Qatar.</p></section>

          <section id="delete-account" className="mt-10 scroll-mt-24 space-y-4"><h2 className="border-b border-border pb-2 text-2xl font-semibold">9. Deleting your account and data</h2><p>You can ask us to delete your account and its data at any time:</p><ul className="list-disc space-y-3 ps-6"><li><strong>In the App:</strong> go to your profile page, tap “Request Account Deletion &amp; Data Purge” and confirm</li><li><strong>By email:</strong> write to <a className="text-primary underline underline-offset-4" href="mailto:Douras.co@gmail.com">Douras.co@gmail.com</a> with the subject “Delete my account”, and include the email address or phone number linked to your account. You do not need to have the App installed</li></ul><p>Within 30 days, we delete your account and the data linked to it, including your profile, saved addresses, photos and videos, except the records described in Section 6, and confirm to you when it is done.</p></section>

          <section className="mt-10 space-y-4"><h2 className="border-b border-border pb-2 text-2xl font-semibold">10. Children</h2><p>The App is not intended for children under 18, and we do not knowingly collect their data. If you believe a child has given us personal data, contact us and we will delete it.</p></section>

          <section className="mt-10 space-y-4"><h2 className="border-b border-border pb-2 text-2xl font-semibold">11. Changes to this policy</h2><p>We may update this policy. We will post the new version on this page and change the effective date. We will tell you about significant changes in the App or by email.</p></section>

          <section className="mt-10 space-y-4"><h2 className="border-b border-border pb-2 text-2xl font-semibold">12. Contact us</h2><ul className="list-disc space-y-3 ps-6"><li><strong>Company:</strong> DURAS TRADING AND CONTRACTING</li><li><strong>Email:</strong> <a className="text-primary underline underline-offset-4" href="mailto:Douras.co@gmail.com">Douras.co@gmail.com</a></li><li><strong>Phone:</strong> <a className="text-primary underline underline-offset-4" href="tel:+97466843654">+974 6684 3654</a></li><li><strong>Website:</strong> <a className="text-primary underline underline-offset-4" href="https://www.douras.co">www.douras.co</a></li><li><strong>Address:</strong> Office No. 166, Building 299, Street 340, Zone 56, Qatar</li></ul></section>

          <p className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">© DURAS TRADING AND CONTRACTING. All rights reserved.</p>
        </article>
      </main>
      <Footer />
      <StickyBottomBar />
    </>
  )
}
