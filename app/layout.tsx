import type { Metadata, Viewport } from 'next'
import { Inter, Poppins, Cairo } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/lib/i18n/language-context'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-poppins',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-cairo',
});

export const metadata: Metadata = {
  title: 'Douras | Professional Cleaning Services in Qatar',
  description: 'Transform your space with Douras. Expert cleaning for homes, offices, and commercial spaces in Qatar. 10+ years experience, 500+ happy clients. Call 5023 2247 for free consultation.',
  keywords: 'cleaning services qatar, house cleaning doha, office cleaning qatar, marble polishing, carpet cleaning, manpower supply qatar',
  openGraph: {
    title: 'Douras | Professional Cleaning Services in Qatar',
    description: 'Expert cleaning for homes, offices, and commercial spaces. Response in 30 minutes.',
    type: 'website',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
}

export const viewport: Viewport = {
  themeColor: '#5cb615',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background scroll-smooth">
      <body className={`${inter.variable} ${poppins.variable} ${cairo.variable} font-sans antialiased`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
