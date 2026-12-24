import Link from 'next/link'
import Image from 'next/image'
import Navbar from '../components/Navbar'
import { Footer } from '../components/Sections'
import { CASES } from '../lib/cases'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Case Studies: Proven Klaviyo & Shopify Revenue Growth',
  description:
    'See how PlusSquire helps eCommerce brands scale revenue through Klaviyo flow architecture, SMS marketing, email deliverability recovery, and custom Shopify engineering.',
  alternates: { canonical: '/case-studies' },
}

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '68px' }}>
        <style>{`
          .cs { padding: 56px 0 96px; }
          .cs-head { max-width: 62ch; margin-bottom: 48px; }
          .cs-head p { font-size: 18px; color: var(--ink3); margin-top: 14px; }
          .cs-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 44px; align-items: center; padding: 36px 0; border-top: 1px solid var(--border); text-decoration: none; color: inherit; }
          .cs-row img { width: 100%; height: auto; display: block; border-radius: 8px; }
          .cs-tag { font-size: 15px; color: var(--ink3); }
          .cs-row h2 { font-size: clamp(22px, 2.2vw, 29px); margin: 6px 0 10px; }
          .cs-row p { font-size: 16.5px; color: var(--ink3); }
          .cs-nums { display: flex; flex-wrap: wrap; gap: 12px 32px; margin: 18px 0; }
          .cs-nums strong { display: block; font-size: 23px; font-weight: 700; color: var(--ink); letter-spacing: -.02em; line-height: 1.2; }
          .cs-nums span { font-size: 14px; color: var(--ink3); }
          .cs-read { font-weight: 600; color: var(--g); }
          .cs-row:hover .cs-read { text-decoration: underline; text-underline-offset: 4px; }
          .cs-note { border-top: 1px solid var(--border); padding-top: 20px; font-size: 15px; color: var(--ink3); }
          @media (max-width: 820px) { .cs-row { grid-template-columns: 1fr; gap: 20px; padding: 28px 0; } }
        `}</style>
        <section className="cs">
          <div className="wrap">
            <div className="cs-head">
              <h1>What we changed, and what it earned</h1>
              <p>Six projects across Klaviyo, email and Shopify. Each one shows the problem, what we built, and the numbers after.</p>
            </div>
            {CASES.map((c) => (
              <Link key={c.href} href={c.href} className="cs-row">
                <Image src={c.img} alt={c.alt} width={1400} height={764} sizes="(max-width: 820px) 100vw, 580px" />
                <div>
                  <span className="cs-tag">{c.tag}</span>
                  <h2>{c.title}</h2>
                  <p>{c.body}</p>
                  <div className="cs-nums">
                    {c.metrics.map((m) => (
                      <div key={m.lbl}><strong>{m.val}</strong><span>{m.lbl}</span></div>
                    ))}
                  </div>
                  <span className="cs-read">Read the case study</span>
                </div>
              </Link>
            ))}
            <p className="cs-note">Client names are kept private. Photos are for illustration.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
