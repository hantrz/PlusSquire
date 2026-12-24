const rows = [
  ['Who works on your account', 'The same team every week, led by the founder', 'A new contact every few months'],
  ['What gets built', 'Flows, copy, design, code and store in one place', 'Separate specialists who rarely talk'],
  ['What gets reported', 'Revenue, and what we change next because of it', 'Opens, clicks and impressions'],
  ['How it starts', 'We bring ideas, and say so when one is bad', 'Waiting for your brief'],
  ['Contract', 'Fixed price projects, or monthly that you can stop any time', 'Long lock-ins'],
]

export default function Compare() {
  return (
    <section className="cmp">
      <style>{`
        .cmp { padding: 88px 0; }
        .cmp table { width: 100%; border-collapse: collapse; font-size: 16.5px; line-height: 1.45; }
        .cmp th, .cmp td { text-align: left; vertical-align: top; padding: 17px 20px 17px 0; border-bottom: 1px solid var(--border); }
        .cmp thead th { font-size: 16px; font-weight: 600; border-bottom: 2px solid var(--ink); padding-bottom: 12px; }
        .cmp tbody th { font-weight: 500; color: var(--ink3); width: 24%; }
        .cmp td:nth-child(2) { color: var(--ink); font-weight: 600; width: 40%; }
        .cmp td:nth-child(3) { color: var(--ink3); }
        .cmp-fit { margin-top: 32px; font-size: 16.5px; color: var(--ink3); max-width: 78ch; }
        .cmp-fit strong { color: var(--ink); font-weight: 600; }
        @media (max-width: 720px) {
          .cmp { padding: 64px 0; }
          .cmp thead { display: none; }
          .cmp table, .cmp tbody, .cmp tr, .cmp th, .cmp td { display: block; width: auto !important; }
          .cmp tr { border-top: 1px solid var(--border); padding: 16px 0; }
          .cmp th, .cmp td { border: 0; padding: 0 0 4px; }
          .cmp tbody th { font-size: 15px; }
          .cmp td:nth-child(3)::before { content: 'Elsewhere: '; }
        }
      `}</style>
      <div className="wrap">
        <div className="sh-row"><h2>What is different about working with us</h2></div>
        <table>
          <thead><tr><th scope="col"><span className="sr-only">Topic</span></th><th scope="col">PlusSquire</th><th scope="col">Many agencies</th></tr></thead>
          <tbody>
            {rows.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}
          </tbody>
        </table>
        <p className="cmp-fit">
          <strong>We are not for everyone.</strong> If you need the cheapest option, or results overnight, we will tell you on the first call. We only take on brands we believe we can grow.
        </p>
      </div>
    </section>
  )
}
