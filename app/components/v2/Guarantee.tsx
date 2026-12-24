import Link from 'next/link'
import { contactHref } from '../../lib/site'

const terms = [
  ['How it is measured', 'We take the last 30 of the 90 days and look at the share of total store sales that Klaviyo credits to your emails and texts, on its default attribution settings. You can check it in your own account.'],
  ['When the 90 days start', 'On the day we have full access to your Klaviyo account and your store.'],
  ['Who it covers', 'Stores on our monthly Klaviyo plan that already sell at least $30,000 a month and have 5,000 or more email subscribers when we start.'],
  ['What we need from you', 'When we send you a flow or campaign, a yes or a list of changes within 2 business days. Days spent waiting do not count toward the 90.'],
]

export default function Guarantee() {
  return (
    <section className="gu" id="guarantee">
      <style>{`
        .gu { padding: 88px 0; background: var(--gl); scroll-margin-top: 68px; }
        .gu-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); gap: 64px; align-items: start; }
        .gu h2 { text-wrap: balance; }
        .gu-lead { font-size: 18px; line-height: 1.55; color: var(--ink2); margin: 18px 0 28px; max-width: 44ch; }
        .gu dl > div { padding: 17px 0; border-top: 1px solid rgba(19, 122, 82, .22); }
        .gu dl > div:first-child { border-top: 0; padding-top: 4px; }
        .gu dt { font-weight: 600; font-size: 17px; color: var(--ink); }
        .gu dd { margin: 3px 0 0; font-size: 16px; line-height: 1.55; color: var(--ink2); }
        @media (max-width: 900px) { .gu { padding: 64px 0; } .gu-grid { grid-template-columns: 1fr; gap: 36px; } }
      `}</style>
      <div className="wrap gu-grid">
        <div>
          <h2>Over 25% of your store revenue from Klaviyo in 90 days, or we work free from month 4</h2>
          <p className="gu-lead">If we have not passed 25% by day 90, your monthly fee stops. From month 4 we work free until we get you there.</p>
          <Link href={contactHref('account-audit')} className="btn-primary">See where you are now, free</Link>
        </div>
        <dl>
          {terms.map(([t, d]) => (
            <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}
