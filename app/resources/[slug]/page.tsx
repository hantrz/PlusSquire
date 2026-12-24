import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Navbar from '../../components/Navbar'
import { Footer } from '../../components/Sections'
import AuditOffer from '../../components/v2/AuditOffer'
import ResourceForm from '../../components/v2/ResourceForm'
import { RESOURCES, getResourceBySlug } from '../../lib/resources'
import { SITE_NAME } from '../../lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return RESOURCES.map((r) => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const r = getResourceBySlug(slug)
  if (!r) return { title: 'Resource Not Found' }
  const url = `/resources/${r.slug}`
  return {
    title: r.metaTitle,
    description: r.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE_NAME,
      title: `${r.metaTitle} | ${SITE_NAME}`,
      description: r.metaDescription,
      images: [{ url: r.cover.src, width: 1400, height: 1000, alt: r.cover.alt }],
    },
  }
}

export default async function ResourcePage({ params }: Props) {
  const { slug } = await params
  const r = getResourceBySlug(slug)
  if (!r) notFound()
  const others = RESOURCES.filter((x) => x.slug !== r.slug)

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '68px' }}>
        <style>{`
          .rd-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr); gap: 64px; align-items: start; }
          .rd-back { display: inline-block; font-size: 15px; color: var(--ink3); margin-bottom: 18px; text-underline-offset: 4px; }
          .rd-hero h1 { font-size: clamp(32px, 3.6vw, 48px); margin-bottom: 16px; }
          .rd-intro { font-size: 17px; line-height: 1.6; color: var(--ink2); max-width: 54ch; margin-bottom: 26px; }
          .rd-hero figure img { width: 100%; height: auto; display: block; border-radius: 8px; }
          .rd-hero figcaption { font-size: 14px; color: var(--ink3); margin-top: 10px; }
          .rd-sec { padding: 80px 0; }
          .rd-sec + .rd-sec { padding-top: 0; }
          .rd-sec h2 { font-size: clamp(28px, 3vw, 38px); margin-bottom: 28px; }
          .rd-inside { display: grid; grid-template-columns: 1fr 1fr; gap: 0 64px; }
          .rd-inside div { border-top: 1px solid var(--border); padding: 20px 0 26px; }
          .rd-inside dt { font-size: 18px; font-weight: 600; color: var(--ink); margin-bottom: 4px; }
          .rd-inside dd { margin: 0; font-size: 16px; line-height: 1.55; color: var(--ink3); max-width: 50ch; }
          .rd-prev { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 28px; list-style: none; }
          .rd-prev li { display: grid; grid-template-rows: subgrid; grid-row: span 3; margin-bottom: 40px; }
          .rd-prev h3 { font-size: 18px; margin-bottom: 2px; }
          .rd-prev p { font-size: 15px; color: var(--ink3); margin-bottom: 12px; }
          .rd-shot { display: block; height: 460px; overflow: hidden; border: 1px solid var(--border); border-radius: 8px; background: var(--soft); }
          .rd-shot img { width: 100%; height: auto; display: block; }
          .rd-shot:hover { border-color: var(--g); }
          .rd-hint { font-size: 15px; color: var(--ink3); }
          .rd-steps { list-style: none; counter-reset: n; max-width: 760px; }
          .rd-steps li { counter-increment: n; position: relative; padding: 16px 0 16px 40px; border-top: 1px solid var(--border); font-size: 17px; line-height: 1.55; }
          .rd-steps li::before { content: counter(n); position: absolute; left: 0; font-weight: 600; color: var(--g); }
          .rd-more { font-size: 17px; margin-top: 32px; }
          .rd-more a { color: var(--g); text-underline-offset: 4px; }
          @media (max-width: 900px) {
            .rd-grid { grid-template-columns: 1fr; gap: 40px; }
            .rd-sec { padding: 60px 0; }
            .rd-inside { grid-template-columns: 1fr; }
            .rd-prev { grid-template-columns: 1fr 1fr; gap: 0 16px; }
            .rd-shot { height: 320px; }
          }
          @media (max-width: 480px) { .rd-shot { height: 260px; } }
        `}</style>
        <section className="rd-hero">
          <div className="wrap rd-grid">
            <div>
              <Link href="/resources" className="rd-back">All free resources</Link>
              <h1>{r.title}</h1>
              <p className="rd-intro">{r.intro}</p>
              <ResourceForm name={r.name} file={r.file} button={r.button} format={r.format} />
            </div>
            <figure>
              <Image src={r.cover.src} alt={r.cover.alt} width={1400} height={1000} sizes="(max-width: 900px) 100vw, 640px" preload />
              <figcaption>{r.format}{r.previews ? '. Shown with example products and photos.' : '.'}</figcaption>
            </figure>
          </div>
        </section>

        <section className="rd-sec">
          <div className="wrap">
            <h2>{r.insideTitle}</h2>
            <dl className="rd-inside">
              {r.inside.map(([t, d]) => (
                <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        {r.previews && (
          <section className="rd-sec">
            <div className="wrap">
              <h2>{r.previewTitle}</h2>
              <ul className="rd-prev">
                {r.previews.map((p) => (
                  <li key={p.src}>
                    <h3>{p.title}</h3>
                    <p>{p.note}</p>
                    <a href={p.src} target="_blank" rel="noopener" className="rd-shot" aria-label={`Open the full picture of the email: ${p.title}`}>
                      <Image src={p.src} alt={`${p.title} email for an example pottery store`} width={p.width} height={p.height} sizes="(max-width: 900px) 50vw, 400px" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="rd-hint">Press a picture to see the whole email.</p>
            </div>
          </section>
        )}

        <section className="rd-sec">
          <div className="wrap">
            <h2>How to use it</h2>
            <ol className="rd-steps">
              {r.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
            <p className="rd-more">
              Also free: <Link href={`/resources/${others[0].slug}`}>{others[0].name}</Link> and <Link href={`/resources/${others[1].slug}`}>{others[1].name}</Link>.
            </p>
          </div>
        </section>
        <AuditOffer />
      </main>
      <Footer />
    </>
  )
}
