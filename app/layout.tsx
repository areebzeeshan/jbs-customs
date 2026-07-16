import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Oswald } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
  display: 'swap',
})

const SITE_URL = 'https://jbscustoms.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'JBS Customs | Auto Repair & Custom Builds in Chaparral, NM',
    template: '%s | JBS Customs',
  },
  description:
    'Family-owned auto repair & custom shop in Chaparral, NM with 50+ years of experience. Expert automotive repair, maintenance, restoration, performance upgrades and custom builds.',
  keywords: [
    'Auto Repair Chaparral NM',
    'Custom Auto Shop Chaparral',
    'Automotive Repair Near Me',
    'Vehicle Restoration',
    'Performance Upgrades',
    'Brake Repair',
    'Engine Diagnostics',
    'Family-Owned Auto Repair',
    'Automotive Maintenance',
    'Custom Car Shop New Mexico',
  ],
  authors: [{ name: 'JBS Customs' }],
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'JBS Customs',
    title: 'JBS Customs | Auto Repair & Custom Builds in Chaparral, NM',
    description:
      'Family-owned auto repair & custom shop with over 50 years of trusted automotive excellence in Chaparral, New Mexico.',
    images: [
      {
        url: '/images/hero-workshop.png',
        width: 1200,
        height: 630,
        alt: 'JBS Customs automotive workshop',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JBS Customs | Auto Repair & Custom Builds in Chaparral, NM',
    description:
      'Family-owned auto repair & custom shop with over 50 years of trusted automotive excellence.',
    images: ['/images/hero-workshop.png'],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#111111' },
  ],
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutomotiveBusiness',
  name: 'JBS Customs',
  image: `${SITE_URL}/images/hero-workshop.png`,
  '@id': SITE_URL,
  url: SITE_URL,
  telephone: '+1-915-588-3598',
  email: 'jr@jbscustoms.com',
  priceRange: '$$',
  slogan: 'Over 50 Years of Trusted Automotive Excellence.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '776 Hermosa Dr',
    addressLocality: 'Chaparral',
    addressRegion: 'NM',
    postalCode: '88081',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 32.0409,
    longitude: -106.4113,
  },
  sameAs: ['https://www.facebook.com/Jessebodyshop'],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '14:00',
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${oswald.variable} bg-background`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <SiteHeader />
          <main className="min-h-screen">{children}</main>
          <SiteFooter />
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
