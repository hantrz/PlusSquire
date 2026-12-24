const steps = [
  { t: 'Audit', d: 'We check flows, deliverability, segments, store speed and buying steps, then rank what to fix first.', w: 'Report within 5 business days' },
  { t: 'Design', d: 'Emails and store sections designed in Figma around your brand. You approve them before we build.', w: 'You approve every design' },
  { t: 'Build and test', d: 'Hand-written email and Shopify code, tested in 50+ inbox and device combinations, Outlook and dark mode included.', w: 'Single flows and templates in 24 to 72 hours' },
  { t: 'Launch and improve', d: 'We go live without downtime, watch what sells, and keep testing flows, forms and pages.', w: 'Klaviyo setups in 7 to 10 days, full stores in 3 to 6 weeks' },
]

export default function HowItRuns() {
  return (
    <section className="hr">
      <style>{`
        .hr { padding: 88px 0; background: var(--soft); }
        .hr-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px; list-style: none; }
        .hr-grid li { border-top: 2px solid var(--g); padding-top: 16px; display: flex; flex-direction: column; }
        .hr-grid h3 { font-size: 20px; font-weight: 600; margin-bottom: 8px; }
        .hr-grid p { font-size: 16px; color: var(--ink3); line-height: 1.55; }
        .hr-grid span { font-size: 15px; font-weight: 600; color: var(--ink); margin-top: 12px; }
        @media (max-width: 980px) { .hr-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 600px) { .hr { padding: 64px 0; } .hr-grid { grid-template-columns: 1fr; gap: 26px; } }
      `}</style>
      <div className="wrap">
        <div className="sh-row"><h2>How a project runs, and how long it takes</h2></div>
        <ol className="hr-grid">
          {steps.map((s) => (
            <li key={s.t}><h3>{s.t}</h3><p>{s.d}</p><span>{s.w}</span></li>
          ))}
        </ol>
      </div>
    </section>
  )
}
