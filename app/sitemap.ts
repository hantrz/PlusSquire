import type { MetadataRoute } from 'next'
import { SERVICES, SITE_URL } from './lib/site'
import { INSIGHTS } from './lib/insights'
import { RESOURCES } from './lib/resources'

const staticRoutes = [
  '',
  '/about',
  '/services',
  '/portfolio',
  '/insights',
  '/resources',
  '/pricing',
  '/image-credits',
  '/faq',
  '/case-studies',
  '/case-studies/dtc-skincare-growth-case-study',
  '/case-studies/luxury-spirits-growth-case-study',
  '/case-studies/7-day-flash-growth-case-study',
  '/case-studies/dtc-fashion-klaviyo-flows-case-study',
  '/case-studies/b2b-saas-onboarding-case-study',
  '/case-studies/uk-retail-holiday-campaigns-case-study',
  '/privacy',
  '/terms',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    ...staticRoutes.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : 0.7,
    })),
    ...SERVICES.map((s) => ({
      url: `${SITE_URL}/services/${s.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...RESOURCES.map((r) => ({
      url: `${SITE_URL}/resources/${r.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
    ...INSIGHTS.map((ins) => ({
      url: `${SITE_URL}/insights/${ins.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
  ]
}
