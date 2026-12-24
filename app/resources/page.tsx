import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import Navbar from '../components/Navbar'
import { Footer } from '../components/Sections'
import AuditOffer from '../components/v2/AuditOffer'
import { RESOURCES } from '../lib/resources'

export const metadata: Metadata = {
  title: 'Free Klaviyo Resources',
  description: 'Free Klaviyo email templates in HTML, a 36 point audit checklist and a complete abandoned cart flow kit for Shopify stores.',
  alternates: { canonical: '/resources' },
}

export default function ResourcesPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '68px' }}>
        <style>{`
          .res-hero h1 { font-size: clamp(36px, 4.5vw, 56px); max-width: 16ch; margin-bottom: 16px; }
          .res-list { padding: 24px 0 88px; }
          .res-item { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: 56px; align-items: center; padding: 56px 0; border-bottom: 1px solid var(--border); }
          .res-item:last-child { border-bottom: 0; padding-bottom: 0; }
          .res-item img { width: 100%; height: auto; display: block; border-radius: 8px; }
          .res-item h2 { font-size: clamp(26px, 2.6vw, 34px); margin-bottom: 12px; }
          .res-item h2 a { color: inherit; text-decoration: none; }
          .res-item p { font-size: 17px; line-height: 1.6; color: var(--ink2); max-width: 46ch; }
          .res-item .res-format { font-size: 15px; color: var(--ink3); margin: 10px 0 24px; }
          @media (max-width: 860px) {
            .res-list { padding: 0 0 64px; }
            .res-item { grid-template-columns: 1fr; gap: 24px; padding: 40px 0; }
          }
        `}</style>
        <section className="res-hero">
          <div className="wrap">
            <h1>Free tools for your Klaviyo account</h1>
            <p className="section-sub">Email templates, a checklist and a ready cart flow. Tell us where to send them, and use them in your own store.</p>
          </div>
        </section>
        <section className="res-list">
          <div className="wrap">
            {RESOURCES.map((r, i) => (
              <article className="res-item" key={r.slug}>
                <Link href={`/resources/${r.slug}`} tabIndex={-1} aria-hidden="true">
                  <Image src={r.cover.src} alt="" width={1400} height={1000} sizes="(max-width: 860px) 100vw, 620px" preload={i === 0} />
                </Link>
                <div>
                  <h2><Link href={`/resources/${r.slug}`}>{r.name}</Link></h2>
                  <p>{r.short}</p>
                  <p className="res-format">{r.format}</p>
                  <Link href={`/resources/${r.slug}`} className="btn-primary" aria-label={`Get the ${r.name}`}>Get it free</Link>
                </div>
              </article>
            ))}
          </div>
        </section>
        <AuditOffer />
      </main>
      <Footer />
    </>
  )
}
