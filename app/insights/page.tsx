import Navbar from '../components/Navbar'
import { Insights, Footer } from '../components/Sections'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Insights & eCommerce Playbooks',
  description:
    'In-depth playbooks and technical guides on Klaviyo flows, email deliverability, custom HTML email development, and Shopify engineering.',
  alternates: { canonical: '/insights' },
}

export default function InsightsPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '68px' }}>
        <style>{`
          .ins-hero {
            padding: 64px 0 56px;
            background: var(--tint);
          }
        `}</style>
        <section className="ins-hero">
          <div className="wrap">
            <div className="sh-row" style={{ marginBottom: 0 }} data-reveal="up">
              <h1 style={{ fontSize: 'clamp(36px,4.5vw,56px)' }}>Ideas and playbooks <em style={{ color: 'var(--g)', fontStyle: 'normal' }}>for smarter growth.</em></h1>
              <p className="section-sub">Practical guides on Klaviyo, email marketing and Shopify, written from what actually moves revenue for eCommerce brands.</p>
            </div>
          </div>
        </section>
        <Insights hideHeader />
      </main>
      <Footer />
    </>
  )
}
