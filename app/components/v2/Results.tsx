import Link from 'next/link'
import Image from 'next/image'
import { CASES } from '../../lib/cases'

export default function Results() {
  const [lead, ...rest] = CASES.slice(0, 3)
  return (
    <section className="res" id="cases">
      <style>{`
        .res { padding: 88px 0; }
        .res-lead { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 44px; align-items: center; text-decoration: none; color: inherit; }
        .res-lead img, .res-card img { width: 100%; height: auto; display: block; border-radius: 8px; }
        .res-tag { font-size: 15px; color: var(--ink3); }
        .res-lead h3 { font-size: clamp(24px, 2.4vw, 32px); font-weight: 700; margin: 6px 0 12px; letter-spacing: -.02em; }
        .res-lead p, .res-card p { font-size: 16.5px; color: var(--ink3); line-height: 1.55; }
        .res-nums { display: flex; flex-wrap: wrap; gap: 12px 32px; margin: 20px 0; }
        .res-nums strong { display: block; font-size: 24px; font-weight: 700; color: var(--ink); letter-spacing: -.02em; line-height: 1.2; }
        .res-nums span { font-size: 14px; color: var(--ink3); }
        .res-read { font-weight: 600; color: var(--g); }
        .res-lead:hover .res-read, .res-card:hover .res-read { text-decoration: underline; text-underline-offset: 4px; }
        .res-row { display: grid; grid-template-columns: 1fr 1fr; gap: 44px; margin-top: 56px; }
        .res-card { text-decoration: none; color: inherit; display: block; }
        .res-card h3 { font-size: 21px; margin: 4px 0 8px; }
        .res-card .res-tag { margin-top: 18px; display: block; }
        .res-card .res-nums { margin: 14px 0; }
        .res-card .res-nums strong { font-size: 20px; }
        .res-foot { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px 32px; margin-top: 40px; font-size: 15px; color: var(--ink3); align-items: baseline; }
        .res-foot .link-more { margin: 0; }
        @media (max-width: 860px) { .res-lead, .res-row { grid-template-columns: 1fr; gap: 24px; } .res-row { gap: 44px; } .res { padding: 64px 0; } }
      `}</style>
      <div className="wrap">
        <div className="sh-row">
          <h2>What changed for the brands we worked with</h2>
        </div>

        <Link href={lead.href} className="res-lead">
          <Image src={lead.img} alt={lead.alt} width={1400} height={764} sizes="(max-width: 860px) 100vw, 680px" />
          <div>
            <span className="res-tag">{lead.tag}</span>
            <h3>{lead.title}</h3>
            <p>{lead.short}</p>
            <Nums items={lead.metrics} />
            <span className="res-read">Read how we did it</span>
          </div>
        </Link>

        <div className="res-row">
          {rest.map((c) => (
            <Link key={c.href} href={c.href} className="res-card">
              <Image src={c.img} alt={c.alt} width={1400} height={764} sizes="(max-width: 860px) 100vw, 600px" />
              <span className="res-tag">{c.tag}</span>
              <h3>{c.title}</h3>
              <p>{c.short}</p>
              <Nums items={c.metrics} />
              <span className="res-read">Read how we did it</span>
            </Link>
          ))}
        </div>

        <div className="res-foot">
          <Link href="/case-studies" className="link-more">See all 6 case studies</Link>
          <span>Client names are kept private. Photos are for illustration.</span>
        </div>
      </div>
    </section>
  )
}

function Nums({ items }: { items: { val: string; lbl: string }[] }) {
  return (
    <div className="res-nums">
      {items.map((m) => (
        <div key={m.lbl}>
          <strong>{m.val}</strong>
          <span>{m.lbl}</span>
        </div>
      ))}
    </div>
  )
}
