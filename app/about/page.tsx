import Navbar from '../components/Navbar'
import { About, StatsBar, Footer } from '../components/Sections'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us: Led by Zahidul Islam (14 Yrs Klaviyo & Shopify Expert)',
  description:
    'Meet Zahidul Islam and the PlusSquire team: 14 years of Klaviyo email marketing, custom HTML email development, and Shopify engineering with 800+ projects delivered and 100% Job Success on Upwork.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '68px' }}>
        <style>{`
          .abt-hero {
            padding: 64px 0 56px;
            background: var(--tint);
          }
        `}</style>
        <section className="abt-hero">
          <div className="wrap">
            <div className="sh-row" style={{ marginBottom: 0 }} data-reveal="up">
              <h1 style={{ fontSize: 'clamp(36px,4.5vw,56px)' }}>The story <em style={{ color: 'var(--g)', fontStyle: 'normal' }}>behind PlusSquire.</em></h1>
              <p className="section-sub">The experience, the numbers, and the person behind every project.</p>
            </div>
          </div>
        </section>
        <About />
        <StatsBar />
      </main>
      <Footer />
    </>
  )
}
