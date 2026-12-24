import Navbar from '../components/Navbar'
import { Portfolio, Footer } from '../components/Sections'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Portfolio: Klaviyo Flows, HTML Emails & Custom Shopify Builds',
  description:
    'Explore PlusSquire’s portfolio of Klaviyo lifecycle flows, sign-up form designs, custom-coded HTML email templates, and high-converting Shopify OS 2.0 storefronts.',
  alternates: { canonical: '/portfolio' },
}

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '68px' }}>
        <style>{`
          .port-hero {
            padding: 64px 0 56px;
            background: var(--tint);
          }
        `}</style>
        <section className="port-hero">
          <div className="wrap">
            <div className="sh-row" style={{ marginBottom: 0 }} data-reveal="up">
              <h1 style={{ fontSize: 'clamp(36px,4.5vw,56px)' }}>Work we&apos;re <em style={{ color: 'var(--g)', fontStyle: 'normal' }}>proud to show.</em></h1>
              <p className="section-sub">A look at the Klaviyo programs, emails and Shopify builds we&apos;ve shipped for real brands.</p>
            </div>
          </div>
        </section>
        <Portfolio hideHeader />
      </main>
      <Footer />
    </>
  )
}
