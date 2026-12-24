import Link from 'next/link'
import Image from 'next/image'
import { contactHref, SAMPLE_AUDIT_URL } from '../../lib/site'

const steps = [
  ['You give read-only access', 'An analyst seat in Klaviyo. We never need your password.'],
  ['We go through the account', 'Deliverability, flows, segments, forms and templates.'],
  ['You get the report within 5 business days', 'Every finding ranked, with what to fix first.'],
  ['We walk you through it on a call', 'The plan is yours to keep, whether you hire us or not.'],
]

export default function AuditOffer() {
  return (
    <section className="ao">
      <style>{`
        .ao { background: var(--dark); color: #dbe6e0; padding: 88px 0; }
        .ao-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 56px; align-items: center; }
        .ao h2 { color: #fff; }
        .ao img { width: 100%; height: auto; display: block; border-radius: 8px; }
        .ao figcaption { font-size: 13px; color: #a3b5ab; margin-top: 8px; }
        .ao ol { list-style: none; counter-reset: s; margin: 20px 0 28px; }
        .ao li { counter-increment: s; position: relative; padding: 13px 0 13px 38px; border-top: 1px solid rgba(255, 255, 255, .14); font-size: 16px; }
        .ao li::before { content: counter(s); position: absolute; left: 0; top: 13px; font-weight: 600; color: #9fd9bd; }
        .ao li strong { display: block; color: #fff; font-weight: 600; font-size: 17px; }
        .ao .btn-primary { background: #fff; color: var(--ink); }
        .ao-btns { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 24px; }
        .ao-sample { color: #fff; font-size: 16px; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; padding: 8px 0; }
        .ao-sample:hover { color: #9fd9bd; }
        .ao .btn-primary:hover { background: #e7efea; }
        @media (max-width: 900px) { .ao { padding: 64px 0; } .ao-grid { grid-template-columns: 1fr; gap: 32px; } }
      `}</style>
      <div className="wrap ao-grid">
        <figure>
          <Image src="/images/real/services/account-audit/hero-account-audit.jpg" alt="Sample Klaviyo account audit report with findings listed by priority" width={1400} height={764} sizes="(max-width: 900px) 100vw, 640px" />
          <figcaption>This is what your report looks like. Yours is built from your own account.</figcaption>
        </figure>
        <div>
          <h2>What you get in the free audit</h2>
          <ol>
            {steps.map(([t, d]) => (
              <li key={t}><strong>{t}</strong>{d}</li>
            ))}
          </ol>
          <div className="ao-btns">
            <Link href={contactHref('account-audit')} className="btn-primary">Get a free Klaviyo audit</Link>
            <a href={SAMPLE_AUDIT_URL} className="ao-sample" target="_blank" rel="noopener">See a full sample report (PDF)</a>
          </div>
        </div>
      </div>
    </section>
  )
}
