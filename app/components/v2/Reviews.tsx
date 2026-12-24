import { UPWORK_URL } from '../../lib/site'

const reviews = [
  {
    quote: "Our Klaviyo flows went from generating 10% of revenue to over 35% in 3 months. Zahidul knew exactly what to build and why. Highly recommend for any eCommerce brand serious about email.",
    name: 'Sarah T.', role: 'CEO, DTC fashion brand', work: 'Klaviyo flows',
  },
  {
    quote: "Set up our entire Klaviyo account from scratch. Every flow, segment, and integration was done perfectly. Our abandoned cart recovery alone paid back the entire project cost in the first week.",
    name: 'Priya M.', role: 'Founder, eCommerce store', work: 'Klaviyo account setup',
  },
  {
    quote: "Exceptional HTML email developer. Provided Figma to HTML email development with templates that worked perfectly in Outlook, which is notoriously difficult. Fast, professional, and gets it right the first time.",
    name: 'Marcus L.', role: 'Marketing Director, SaaS', work: 'Email development',
  },
  {
    quote: "Handled both our Shopify migration and Klaviyo setup end-to-end, one team, zero handoffs, and it just worked from day one. Exactly the kind of full-stack partner we were looking for.",
    name: 'Daniel W.', role: 'Operations Lead, home and living brand', work: 'Migration and Klaviyo',
  },
  {
    quote: "Rebuilt our entire Shopify store from scratch, pixel-perfect and blazing fast. Conversion rate jumped noticeably within the first month, and the handoff was completely smooth.",
    name: 'Alex K.', role: 'Founder, skincare brand', work: 'Shopify development',
  },
  {
    quote: "Our store loads in under 2 seconds now. Cart abandonment dropped and mobile conversions are up significantly since the Shopify rebuild.",
    name: 'Nadia S.', role: 'Founder, beauty brand', work: 'Shopify speed',
  },
]

export default function Reviews() {
  return (
    <section className="rv">
      <style>{`
        .rv { padding: 88px 0; }
        .rv-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 16px 40px; margin-bottom: 36px; }
        .rv-top h2 { margin: 0; max-width: 18ch; }
        .rv-score { font-size: 16px; color: var(--ink3); text-decoration: none; }
        .rv-score strong { color: var(--ink); font-weight: 600; }
        .rv-score:hover { text-decoration: underline; text-underline-offset: 4px; }
        .rv-grid { columns: 3; column-gap: 40px; }
        .rv-item { break-inside: avoid; border-top: 1px solid var(--border); padding: 20px 0 32px; }
        .rv-item blockquote { font-size: 17px; line-height: 1.55; color: var(--ink); }
        .rv-item figcaption { margin-top: 14px; font-size: 15px; color: var(--ink3); }
        .rv-item figcaption strong { color: var(--ink); font-weight: 600; }
        @media (max-width: 980px) { .rv-grid { columns: 2; } }
        @media (max-width: 640px) { .rv { padding: 64px 0; } .rv-grid { columns: 1; } .rv-item { padding-bottom: 24px; } }
      `}</style>
      <div className="wrap">
        <div className="rv-top">
          <h2>What clients say after the work is done</h2>
          <a href={UPWORK_URL} target="_blank" rel="noopener noreferrer" className="rv-score">
            <strong>5.0 from 752 reviews</strong>, check them on Upwork
          </a>
        </div>
        <div className="rv-grid">
          {reviews.map((r) => (
            <figure key={r.name} className="rv-item">
              <blockquote>{r.quote}</blockquote>
              <figcaption><strong>{r.name}</strong>, {r.role}<br />{r.work}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
