import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { Schibsted_Grotesk } from 'next/font/google'
import './globals.css'
import './redesign.css'
import StickyCta from './components/v2/StickyCta'
import { ALLOW_INDEXING, SITE_NAME, SITE_URL } from './lib/site'

const sans = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-site',
})

const defaultTitle = 'PlusSquire: Klaviyo Email, SMS and Shopify for eCommerce Brands'
const defaultDescription = 'Klaviyo email and SMS, email design, and Shopify development under one roof, for eCommerce brands that want customers to come back and buy again.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: defaultTitle, template: `%s | ${SITE_NAME}` },
  description: defaultDescription,
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: 'any' },
      { url: '/icon.png?v=2', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: ['/favicon.ico?v=2'],
    apple: [{ url: '/apple-icon.png?v=2', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: SITE_NAME,
    title: defaultTitle,
    description: defaultDescription,
    images: [{ url: '/og-image-klaviyo.png', width: 1200, height: 630, alt: 'PlusSquire: Klaviyo emails, SMS flows and Shopify stores' }],
  },
  twitter: { card: 'summary_large_image', title: defaultTitle, description: defaultDescription, images: ['/og-image-klaviyo.png'] },
  // Kept out of search results until ALLOW_INDEXING is switched on (see lib/site.ts).
  robots: ALLOW_INDEXING ? { index: true, follow: true } : { index: false, follow: false },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        {children}
        <StickyCta />
        <Analytics />
      </body>
    </html>
  )
}
