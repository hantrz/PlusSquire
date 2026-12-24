'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, Minus } from 'lucide-react'
import Navbar from '../components/Navbar'
import { Footer } from '../components/Sections'

type PlanFeature = {
  text: string
  included: boolean
}

type PlanItem = {
  tag: string
  name: string
  price: string
  unit?: string
  periodTop: string
  periodBottom: string
  desc: string
  theme: 'teal' | 'emerald' | 'amber'
  featured: boolean
  ctaLabel?: string
  features: PlanFeature[]
}

const klaviyoPlans: PlanItem[] = [
  {
    tag: 'WELCOME FLOW',
    name: 'STARTER',
    price: '$199',
    unit: '1 flow',
    periodTop: 'Welcome flow only,',
    periodBottom: 'one-time setup',
    desc: 'Your welcome flow, 3 to 5 emails, written, designed and launched in Klaviyo. No other flows are included.',
    theme: 'teal',
    featured: false,
    features: [
      { text: 'Welcome flow strategy and setup (one flow, 3 to 5 emails)', included: true },
      { text: 'Custom on-brand email design & copy', included: true },
      { text: '50+ inbox, Outlook & Dark Mode QA tested', included: true },
      { text: 'Dynamic discount code & trigger integration', included: true },
      { text: 'Abandoned Cart, Browse & Win-Back flows', included: false },
      { text: 'High-converting Sign-Up / Pop-Up form', included: false },
      { text: 'Monthly campaign management & A/B testing', included: false },
    ],
  },
  {
    tag: 'CORE FLOWS',
    name: 'GROWTH',
    price: '$699',
    unit: '5 flows',
    periodTop: 'All core flows,',
    periodBottom: 'one-time setup',
    desc: 'The five core flows, built and launched once. Your own team sends the campaigns.',
    theme: 'emerald',
    featured: false,
    features: [
      { text: 'Five flows: Welcome, Abandoned Cart, Abandoned Checkout, Browse and Win-back', included: true },
      { text: 'Custom on-brand email design & HTML setup', included: true },
      { text: 'High-converting Sign-Up / Pop-Up form', included: true },
      { text: 'Deliverability DNS (SPF, DKIM, DMARC) setup', included: true },
      { text: '30-day post-launch performance optimization', included: true },
      { text: 'Monthly campaign management & A/B testing', included: false },
    ],
  },
]

// Full management: the same work whichever way the client pays.
const fullManagement = [
  'Complete Klaviyo flow buildout and expansion',
  'Weekly revenue campaigns and SMS coordination',
  'Continuous flow A/B testing and optimization',
  'Ongoing pop-up form and list growth testing',
  'Deliverability and Postmaster monitoring',
  'Custom HTML and modular template updates',
  'Monthly report and strategy call',
]

const emailDesignPlans: PlanItem[] = [
  {
    tag: 'SINGLE TEMPLATE',
    name: 'STARTER',
    price: '$99',
    periodTop: '1 email',
    periodBottom: 'design + code',
    desc: '1 custom email design, hand-coded HTML development, and full inbox QA testing.',
    theme: 'teal',
    featured: false,
    features: [
      { text: '1 custom Email Design + HTML Development', included: true },
      { text: '50+ inbox, Outlook & Dark Mode QA tested', included: true },
      { text: 'Figma / PSD to bulletproof HTML or custom design', included: true },
      { text: 'Klaviyo, Mailchimp, HubSpot & Marketo ready', included: true },
      { text: '2 revision rounds (24–48h fast delivery)', included: true },
      { text: 'Multi-template bundle discount', included: false },
      { text: 'Full modular master design system library', included: false },
    ],
  },
  {
    tag: 'BEST VALUE · 5 PACK',
    name: 'GROWTH',
    price: '$299',
    periodTop: '5 emails',
    periodBottom: 'design + code',
    desc: '5 custom-designed & hand-coded HTML email templates tested across every inbox.',
    theme: 'emerald',
    featured: true,
    features: [
      { text: '5 custom Email Designs + HTML Development', included: true },
      { text: '50+ inbox, Outlook & Dark Mode QA tested', included: true },
      { text: 'Figma / PSD to bulletproof HTML or custom design', included: true },
      { text: 'Klaviyo, Mailchimp, HubSpot & Marketo ready', included: true },
      { text: 'Reusable modular blocks for future campaigns', included: true },
      { text: 'Save $196 compared to single template rate', included: true },
      { text: 'Full modular master design system library', included: false },
    ],
  },
  {
    tag: 'VOLUME / SYSTEM',
    name: 'CUSTOM',
    price: 'Custom',
    periodTop: 'tailored',
    periodBottom: 'package',
    desc: 'Custom template volume, modular Figma-to-ESP design systems, or monthly campaign packs.',
    theme: 'amber',
    featured: false,
    ctaLabel: 'Contact for Quote →',
    features: [
      { text: '10, 20, or 50+ custom Email Designs & HTML', included: true },
      { text: 'Complete modular Master Template Design System', included: true },
      { text: '50+ inbox, Outlook VML & Dark Mode QA tested', included: true },
      { text: 'Dynamic Liquid / AMPscript personalization code', included: true },
      { text: 'Annotated Figma component library handoff', included: true },
      { text: 'Same-day / 24h priority turnaround SLA', included: true },
      { text: 'Dedicated senior email designer & HTML developer', included: true },
    ],
  },
]

const shopifyPlans: PlanItem[] = [
  {
    tag: 'ONE-TIME BUILD',
    name: 'STARTER',
    price: '$799',
    periodTop: 'one-time',
    periodBottom: 'project',
    desc: 'Fast, conversion-focused Shopify theme setup & customization.',
    theme: 'teal',
    featured: false,
    features: [
      { text: 'Custom OS 2.0 theme setup & styling', included: true },
      { text: 'Up to 10 product & collection templates', included: true },
      { text: 'Mobile-first responsive layout & QA', included: true },
      { text: 'Essential app integrations & speed setup', included: true },
      { text: 'Full platform migration & 301 redirects', included: false },
      { text: 'Bespoke Liquid features & bundle builders', included: false },
      { text: 'Ongoing monthly dev hours & priority support', included: false },
    ],
  },
  {
    tag: 'MOST POPULAR',
    name: 'GROWTH',
    price: '$2,499',
    periodTop: 'one-time',
    periodBottom: 'project',
    desc: 'Complete custom Shopify build or zero-downtime store migration.',
    theme: 'emerald',
    featured: true,
    features: [
      { text: 'Custom OS 2.0 theme setup & styling', included: true },
      { text: 'Unlimited custom page & product templates', included: true },
      { text: 'Mobile-first responsive layout & QA', included: true },
      { text: 'Core Web Vitals & speed optimization', included: true },
      { text: 'Full platform migration & 301 redirects', included: true },
      { text: 'Bespoke Liquid features & slide-out cart', included: true },
      { text: 'Ongoing monthly dev hours & priority support', included: false },
    ],
  },
  {
    tag: 'RETAINER',
    name: 'PARTNER',
    price: '$999',
    periodTop: 'per',
    periodBottom: 'month',
    desc: 'Dedicated senior Shopify engineer on retainer for continuous growth.',
    theme: 'amber',
    featured: false,
    features: [
      { text: 'Ongoing theme updates & new sections', included: true },
      { text: 'Unlimited custom page & product templates', included: true },
      { text: 'Mobile-first responsive layout & QA', included: true },
      { text: 'Monthly Core Web Vitals speed monitoring', included: true },
      { text: 'App bloat cleanup & custom Liquid builds', included: true },
      { text: 'Priority bug fixes & emergency support', included: true },
      { text: 'Monthly CRO & technical strategy call', included: true },
    ],
  },
]

const whiteLabelPlans: PlanItem[] = [
  {
    tag: 'ON-DEMAND OVERFLOW',
    name: 'PER-PROJECT',
    price: 'Custom',
    periodTop: 'partner',
    periodBottom: 'rates',
    desc: 'Ideal for agencies needing fast, reliable Figma-to-HTML or single flow builds on demand.',
    theme: 'teal',
    featured: false,
    ctaLabel: 'Contact for Rates →',
    features: [
      { text: '100% white-label & strict NDA protection', included: true },
      { text: 'Figma-to-HTML email coding & 50+ client QA', included: true },
      { text: 'Single Klaviyo flow or Shopify section sprints', included: true },
      { text: '24–48 hour rapid agency turnaround', included: true },
      { text: 'Dedicated Slack channel with your PMs', included: false },
      { text: 'Multi-client monthly volume discounts', included: false },
      { text: 'Dedicated senior engineer reserved weekly', included: false },
    ],
  },
  {
    tag: 'MOST POPULAR FOR AGENCIES',
    name: 'AGENCY PARTNER',
    price: 'Custom',
    periodTop: 'monthly',
    periodBottom: 'retainer',
    desc: 'Plug our senior Klaviyo & HTML email engineers directly into your agency workflow.',
    theme: 'emerald',
    featured: true,
    ctaLabel: 'Contact Us →',
    features: [
      { text: '100% white-label & strict NDA protection', included: true },
      { text: 'Unlimited Figma-to-Klaviyo HTML template queue', included: true },
      { text: 'Full Klaviyo flow setups & audits for your clients', included: true },
      { text: '24–48 hour rapid agency turnaround', included: true },
      { text: 'Direct integration into your Slack & Asana/ClickUp', included: true },
      { text: 'Wholesale agency margin-friendly pricing', included: true },
      { text: 'Dedicated full-time Email + Shopify pod', included: false },
    ],
  },
  {
    tag: 'FULL CAPACITY',
    name: 'DEDICATED POD',
    price: 'Custom',
    periodTop: 'full-stack',
    periodBottom: 'capacity',
    desc: 'Full-stack Klaviyo + Shopify Liquid engineering pod reserved exclusively for your agency.',
    theme: 'amber',
    featured: false,
    ctaLabel: 'Book Partner Call →',
    features: [
      { text: '100% white-label & strict NDA protection', included: true },
      { text: 'Unlimited Email Design, HTML & Klaviyo builds', included: true },
      { text: 'Custom Shopify OS 2.0 themes & Liquid features', included: true },
      { text: 'Same-day priority agency SLA', included: true },
      { text: 'Direct integration into your Slack & Asana/ClickUp', included: true },
      { text: 'Wholesale agency margin-friendly pricing', included: true },
      { text: 'Dedicated senior Klaviyo + Shopify pod', included: true },
    ],
  },
]

const groups = [
  {
    key: 'klaviyo',
    label: 'Klaviyo Growth',
    sub: 'Automated revenue flows, list segmentation, deliverability, and full-service Klaviyo management.',
    plans: klaviyoPlans,
  },
  {
    key: 'email-design',
    label: 'Email Design',
    sub: 'Pixel-perfect email design, hand-coded HTML development, and 50+ inbox & Dark Mode QA testing.',
    plans: emailDesignPlans,
  },
  {
    key: 'shopify',
    label: 'Shopify Development',
    sub: 'Theme builds, migrations, speed optimization, and ongoing engineering support.',
    plans: shopifyPlans,
  },
  {
    key: 'whitelabel',
    label: 'White-Label',
    sub: 'Silent, NDA-protected overflow fulfillment for US, UK, Canadian & Australian agencies. Contact us for custom partner rates.',
    plans: whiteLabelPlans,
  },
]

// Every button opens the contact form with the matching service already picked.
const HREFS: Record<string, string> = {
  klaviyo: '/?service=flow-setup#contact',
  'email-design': '/?service=email-design#contact',
  shopify: '/?service=shopify-theme-development#contact',
  whitelabel: '/?service=whitelabel#contact',
}

export default function PricingPage() {
  const [active, setActive] = useState('klaviyo')
  const activeGroup = groups.find((g) => g.key === active) ?? groups[0]

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '68px' }}>
        <style>{`
          .pr { padding: 56px 0 88px; }
          .pr-head { max-width: 62ch; margin-bottom: 32px; }
          .pr-head p { font-size: 18px; color: var(--ink3); margin-top: 14px; }
          .pr-tabs { display: flex; flex-wrap: wrap; gap: 4px 28px; border-bottom: 1px solid var(--border); margin-bottom: 20px; }
          .pr-tab { background: none; border: 0; padding: 12px 0; font: inherit; font-size: 17px; font-weight: 500; color: var(--ink3); cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -1px; }
          .pr-tab:hover { color: var(--ink); }
          .pr-tab.active { color: var(--ink); font-weight: 600; border-color: var(--g); }
          .pr-sub { color: var(--ink3); margin-bottom: 28px; max-width: 70ch; }
          .pr-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border: 1px solid var(--border); border-radius: 10px; overflow: hidden; }
          .pr-plan { padding: 32px 30px; display: flex; flex-direction: column; }
          .pr-plan + .pr-plan { border-left: 1px solid var(--border); }
          .pr-plan.featured { background: var(--soft); }
          .pr-name { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
          .pr-name h2 { font-size: 21px; margin: 0; text-transform: capitalize; letter-spacing: -.01em; }
          .pr-name span { font-size: 14px; font-weight: 600; color: var(--g); }
          .pr-price { font-size: 44px; font-weight: 700; letter-spacing: -.035em; color: var(--ink); line-height: 1.1; margin-top: 14px; }
          .pr-price.is-text { font-size: 30px; padding: 8px 0 6px; }
          .pr-period { font-size: 15.5px; color: var(--ink3); }
          .pr-desc { font-size: 16px; margin: 14px 0 20px; min-height: 4.6em; }
          .pr-plan ul { list-style: none; margin-bottom: 28px; flex: 1; }
          .pr-plan li { display: grid; grid-template-columns: 22px 1fr; font-size: 15.5px; line-height: 1.45; padding: 8px 0; border-top: 1px solid var(--border); }
          .pr-plan li.excluded { color: var(--ink4); }
          .pr-plan li svg { margin-top: 3px; }
          .pr-plan .btn-ghost, .pr-plan .btn-primary { width: 100%; }
          .pr-note { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px 40px; align-items: center; border-top: 1px solid var(--border); padding: 28px 0; }
          .pr-note h2 { font-size: 22px; margin: 0 0 6px; }
          .pr-note p { color: var(--ink3); max-width: 74ch; }
          .pr-unit { font-size: 20px; font-weight: 600; letter-spacing: -.01em; color: var(--ink2); }
          .pr-full { margin: 36px 0 64px; scroll-margin-top: 92px; }
          .pr-full > h2, .pr-once > h2 { font-size: clamp(26px, 2.6vw, 34px); margin: 0 0 10px; }
          .pr-full > p, .pr-once > p { color: var(--ink3); max-width: 70ch; margin-bottom: 24px; }
          .pr-ways { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); border: 1px solid var(--border); border-radius: 10px; overflow: hidden; }
          .pr-way { padding: 32px 34px; display: flex; flex-direction: column; }
          .pr-way + .pr-way { border-left: 1px solid var(--border); }
          .pr-way.main { background: var(--gl); }
          .pr-way h3 { font-size: 21px; margin: 0; letter-spacing: -.01em; color: var(--ink); }
          .pr-way dl { margin: 22px 0 26px; flex: 1; }
          .pr-way dl > div { display: grid; grid-template-columns: 132px minmax(0, 1fr); gap: 16px; padding: 12px 0; border-top: 1px solid var(--gm); font-size: 16px; line-height: 1.45; }
          .pr-way + .pr-way dl > div { border-color: var(--border); }
          .pr-way dt { color: var(--ink3); }
          .pr-way dd { margin: 0; color: var(--ink); }
          .pr-way dd a { color: var(--g); font-weight: 600; text-decoration: underline; text-underline-offset: 4px; white-space: nowrap; }
          .pr-way .btn-primary, .pr-way .btn-ghost { align-self: flex-start; }
          .pr-incl { display: grid; grid-template-columns: 180px minmax(0, 1fr); gap: 12px 32px; padding: 26px 0 0; }
          .pr-incl h3 { font-size: 17px; margin: 0; color: var(--ink); }
          .pr-incl ul { list-style: none; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 32px; }
          .pr-incl li { display: grid; grid-template-columns: 22px 1fr; font-size: 15.5px; line-height: 1.45; }
          .pr-incl li svg { margin-top: 3px; }
          .pr-grid.two { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .pr-grid.two .pr-plan { padding: 32px 34px; }
          .pr-move { grid-column: 1 / -1; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px 40px; align-items: center; padding: 26px 34px; background: var(--gl); border-top: 1px solid var(--border); }
          .pr-move h3 { font-size: 20px; margin: 0 0 6px; letter-spacing: -.01em; color: var(--ink); }
          .pr-move p { font-size: 16px; max-width: 72ch; }
          .pr-name { min-height: 34px; }
          .pr-notes { margin-top: 64px; border-bottom: 1px solid var(--border); }
          @media (max-width: 900px) {
            .pr-grid { grid-template-columns: 1fr; }
            .pr-plan + .pr-plan { border-left: 0; border-top: 1px solid var(--border); }
            .pr-desc { min-height: 0; }
            .pr-note { grid-template-columns: 1fr; }
            .pr-ways { grid-template-columns: 1fr; }
            .pr-way { padding: 28px 24px; }
            .pr-way + .pr-way { border-left: 0; border-top: 1px solid var(--border); }
            .pr-way dl > div { grid-template-columns: 1fr; gap: 2px; }
            .pr-way .btn-primary, .pr-way .btn-ghost { align-self: stretch; }
            .pr-incl, .pr-incl ul, .pr-grid.two, .pr-move { grid-template-columns: 1fr; }
            .pr-grid.two .pr-plan, .pr-move { padding: 28px 24px; }
            .pr-way .pr-unit { display: block; line-height: 1.4; }
            .pr-note > a { justify-self: start; }
          }
        `}</style>

        <section className="pr">
          <div className="wrap">
            <div className="pr-head">
              <h1>Clear prices, no lock-in</h1>
              <p>Fixed prices for one-time projects, and monthly plans you can pause or cancel any time.</p>
            </div>

            <div className="pr-tabs" role="tablist" aria-label="Service type">
              {groups.map((g) => (
                <button key={g.key} type="button" role="tab" aria-selected={active === g.key} className={`pr-tab${active === g.key ? ' active' : ''}`} onClick={() => setActive(g.key)}>
                  {g.label}
                </button>
              ))}
            </div>
            {active !== 'klaviyo' && <p className="pr-sub">{activeGroup.sub}</p>}

            {active === 'klaviyo' && (
              <>
                <div className="pr-full" id="ways-to-pay">
                  <h2>Full Klaviyo management, two ways to pay</h2>
                  <p>We build the flows, send the campaigns and texts, and report to you every month. The work is the same either way. Only the payment is different.</p>
                  <div className="pr-ways">
                    <div className="pr-way main">
                      <div className="pr-name"><h3>Monthly</h3><span>Recommended</span></div>
                      <div className="pr-price">$1,199 <span className="pr-unit">/ month</span></div>
                      <dl>
                        <div><dt>When you pay</dt><dd>Upfront, at the start of each month</dd></div>
                        <div><dt>Our guarantee</dt><dd>Over 25% of store revenue from Klaviyo in 90 days, or we work free from month 4. <Link href="/#guarantee">How it works</Link></dd></div>
                        <div><dt>Good fit when</dt><dd>You want one fixed cost and keep every extra sale</dd></div>
                      </dl>
                      <Link href={HREFS.klaviyo} className="btn-primary">Start monthly</Link>
                    </div>
                    <div className="pr-way">
                      <div className="pr-name"><h3>Commission</h3></div>
                      <div className="pr-price">10 to 15% <span className="pr-unit">of email sales</span></div>
                      <dl>
                        <div><dt>When you pay</dt><dd>Nothing upfront. You pay at the end of each month</dd></div>
                        <div><dt>If sales are low</dt><dd>If the emails do not sell, there is nothing to pay</dd></div>
                        <div><dt>Good fit when</dt><dd>Your store sells every day, but little of that comes from email. We check your account first and agree the exact rate in writing</dd></div>
                      </dl>
                      <Link href={HREFS.klaviyo} className="btn-ghost">Ask about commission</Link>
                    </div>
                  </div>
                  <div className="pr-incl">
                    <h3>Included either way</h3>
                    <ul>
                      {fullManagement.map((t) => (
                        <li key={t}><Check size={15} strokeWidth={2.6} color="var(--g)" aria-hidden="true" /><span>{t}</span></li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="pr-once">
                  <h2>One-time setup</h2>
                  <p>For stores that want flows built once and will run Klaviyo themselves. No monthly work is included.</p>
                </div>
              </>
            )}

            <div className={`pr-grid${activeGroup.plans.length === 2 ? ' two' : ''}`}>
              {activeGroup.plans.map((plan) => (
                <div key={`${active}-${plan.name}`} className={`pr-plan${plan.featured ? ' featured' : ''}`}>
                  <div className="pr-name">
                    <h2>{plan.name.toLowerCase()}</h2>
                    {plan.featured && <span>Most popular</span>}
                  </div>
                  <div className={`pr-price${/\d/.test(plan.price) ? '' : ' is-text'}`}>{plan.price}{plan.unit && <span className="pr-unit"> / {plan.unit}</span>}</div>
                  <div className="pr-period">{plan.periodTop} {plan.periodBottom}</div>
                  <p className="pr-desc">{plan.desc}</p>
                  <ul>
                    {plan.features.map((f) => (
                      <li key={f.text} className={f.included ? 'included' : 'excluded'}>
                        {f.included ? <Check size={15} strokeWidth={2.6} color="var(--g)" aria-label="Included" /> : <Minus size={15} strokeWidth={2.2} aria-label="Not included" />}
                        <span>{f.text}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={HREFS[active] ?? '/#contact'} className={plan.featured ? 'btn-primary' : 'btn-ghost'}>
                    {(plan.ctaLabel || 'Get started').replace(' →', '')}
                  </Link>
                </div>
              ))}
              {active === 'klaviyo' && (
                <div className="pr-move">
                  <div>
                    <h3>Want us to run it for you too?</h3>
                    <p>Full management already includes all of these flows, plus weekly campaigns, texts and testing. Start with Growth, move to monthly within 30 days, and <strong>your $699 comes off the first month.</strong></p>
                  </div>
                  <Link href="#ways-to-pay" className="btn-ghost">See full management</Link>
                </div>
              )}
            </div>

            <div className="pr-notes">
              {active === 'whitelabel' && (
                <div className="pr-note">
                  <div>
                    <h2>Different volume every month?</h2>
                    <p>Send us your monthly email, Klaviyo or Shopify workload and we will send our agency rate card within 24 hours.</p>
                  </div>
                  <Link href="/?service=whitelabel#contact" className="btn-ghost">Ask for agency rates</Link>
                </div>
              )}
              <div className="pr-note">
                <div>
                  <h2>Not sure which one you need?</h2>
                  <p>Take the free audit first. You get a ranked list of what to fix, and you will know which plan fits.</p>
                </div>
                <Link href="/?service=account-audit#contact" className="btn-primary">Get a free audit</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
