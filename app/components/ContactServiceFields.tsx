'use client'

import { useEffect, useState } from 'react'
import { CONTACT_CATEGORIES, contactCategoryFor, serviceBySlug } from '../lib/site'

const HINTS: Record<string, string> = {
  'account-audit': 'Your store URL, your rough monthly Klaviyo revenue, and anything you want us to look at first...',
  'shopify-migration': 'Your current platform, store URL, roughly how many products and orders, and the apps you rely on...',
  'shopify-speed-optimization': 'Your store URL and the pages that feel slowest...',
  'shopify-custom-features': 'Describe the feature you want to build and where it should appear in your store...',
  'flow-setup': 'Your store URL and which Klaviyo flows you have running today, if any...',
  'email-automations': 'Which email platform you use and which automations you have running today...',
  'email-deliverability': 'Your domain/store URL, which email platform you use (Klaviyo, HubSpot, etc.), and any open rate or spam issues you are seeing...',
}
const DEFAULT_HINT = 'Tell us about your project, current setup, and goals...'

const WHITE_LABEL = 'White-Label / Agency Overflow Partnership'

export default function ContactServiceFields() {
  const [category, setCategory] = useState('')
  const [slug, setSlug] = useState('')
  // The exact service whose page or plan the visitor clicked from, sent along with the category.
  const [interest, setInterest] = useState('')

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('service') || ''
    if (fromUrl === 'whitelabel' || fromUrl === WHITE_LABEL) {
      setInterest(WHITE_LABEL)
      return
    }
    const match = serviceBySlug(fromUrl)
    if (match) {
      setCategory(contactCategoryFor(match.slug).label)
      setSlug(match.slug)
      setInterest(match.label)
    }
  }, [])

  return (
    <>
      <input type="hidden" name="interest" value={interest} />
      <div className="fg">
        <label>Service Needed</label>
        <select
          name="service"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value)
            setSlug('')
          }}
        >
          <option value="">Select a service...</option>
          {CONTACT_CATEGORIES.map((c) => (
            <option key={c.key} value={c.label}>{c.label}</option>
          ))}
        </select>
      </div>
      <div className="fg">
        <label>Message</label>
        <textarea name="message" placeholder={HINTS[slug] || DEFAULT_HINT} />
      </div>
    </>
  )
}
