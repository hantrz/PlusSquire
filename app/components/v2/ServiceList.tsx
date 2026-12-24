import Link from 'next/link'
import { SERVICES } from '../../lib/site'

const groups = [
  {
    title: 'Klaviyo',
    line: 'Flows and texts that bring buyers back without you touching them.',
    slugs: ['klaviyo-account-setup', 'flow-setup', 'account-audit', 'sign-up-forms', 'sms-campaigns', 'reporting-improvement'],
  },
  {
    title: 'Email',
    line: 'Emails that look right in every inbox, on any platform.',
    slugs: ['email-design', 'email-development', 'email-campaigns', 'email-automations', 'email-deliverability'],
  },
  {
    title: 'Shopify',
    line: 'A store that loads fast and makes buying easy.',
    slugs: ['shopify-theme-development', 'shopify-migration', 'shopify-speed-optimization', 'shopify-custom-features'],
  },
]

export default function ServiceList() {
  return (
    <section className="sl" id="services">
      <style>{`
        .sl { padding: 88px 0; }
        .sl-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 48px; }
        .sl-col { border-top: 2px solid var(--ink); padding-top: 18px; }
        .sl-col h3 { font-size: 23px; font-weight: 700; }
        .sl-col > p { color: var(--ink3); font-size: 16px; margin: 4px 0 14px; min-height: 3.1em; }
        .sl-col ul { list-style: none; }
        .sl-col a { display: block; padding: 11px 0; border-top: 1px solid var(--border); color: var(--ink); font-weight: 500; font-size: 16.5px; text-decoration: none; }
        .sl-col a:hover { color: var(--g); text-decoration: underline; text-underline-offset: 4px; }
        @media (max-width: 860px) { .sl { padding: 64px 0; } .sl-grid { grid-template-columns: 1fr; gap: 36px; } .sl-col > p { min-height: 0; } }
      `}</style>
      <div className="wrap">
        <div className="sh-row">
          <h2>One team for the inbox and the store</h2>
          <p className="section-sub">Most email agencies don&apos;t touch Shopify, and most Shopify developers don&apos;t touch email. We do both, so nothing gets lost between two vendors.</p>
        </div>
        <div className="sl-grid">
          {groups.map((g) => (
            <div key={g.title} className="sl-col">
              <h3>{g.title}</h3>
              <p>{g.line}</p>
              <ul>
                {g.slugs.map((slug) => {
                  const s = SERVICES.find((x) => x.slug === slug)
                  return s ? <li key={slug}><Link href={`/services/${slug}`}>{s.label}</Link></li> : null
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
