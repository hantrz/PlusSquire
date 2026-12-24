import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions: Klaviyo, Email Marketing & Shopify',
  description:
    'Find clear answers to 80+ questions covering PlusSquire’s onboarding, pricing, Klaviyo flows, email deliverability, HTML email coding, Shopify development, migrations, and speed optimization.',
  alternates: { canonical: '/faq' },
}

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return children
}
