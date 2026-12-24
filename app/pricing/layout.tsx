import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing: Transparent Klaviyo, Email Marketing & Shopify Packages',
  description:
    'Simple, transparent pricing for Klaviyo flow setups, monthly Klaviyo management, custom HTML email templates, Shopify theme development, and store migrations.',
  alternates: { canonical: '/pricing' },
}

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children
}
