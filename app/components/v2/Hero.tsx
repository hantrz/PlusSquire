import Link from 'next/link'
import Image from 'next/image'
import { BOOKING_URL, UPWORK_URL, contactHref } from '../../lib/site'

// Zahidul's intro video. Set this to the finished file (for example '/videos/zahidul-intro.mp4') and the video
// takes the place of the desk photo. The poster is a frame of the video, saved as /images/real/zahidul-video.jpg.
const INTRO_VIDEO = ''

const facts = [
  { num: '14 years', lbl: 'in email and eCommerce' },
  { num: '800+', lbl: 'Klaviyo and Shopify projects delivered' },
  { num: '7,000+', lbl: 'HTML emails coded' },
  { num: '100%', lbl: 'Job Success on Upwork, Top Rated Plus' },
]

export default function Hero() {
  return (
    <section className="h2-hero">
      <style>{`
        .h2-hero { padding-top: 68px; background: var(--soft); }
        .h2-main {
          display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 48px; align-items: center;
          max-width: var(--max); margin: 0 auto; padding: 56px var(--px) 48px;
        }
        .h2-main h1 { font-size: clamp(42px, 4.35vw, 56px); }
        .h2-main p.h2-sub { font-size: 19px; line-height: 1.55; color: var(--ink3); margin: 20px 0 28px; max-width: 46ch; }
        .h2-btns { display: flex; flex-wrap: wrap; gap: 12px; }
        .h2-trust { display: flex; align-items: center; gap: 12px; margin-top: 28px; text-decoration: none; color: var(--ink2); font-size: 15px; line-height: 1.4; width: fit-content; }
        .h2-trust img { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; object-position: center 12%; background: #fff; }
        .h2-trust strong { font-weight: 600; color: var(--ink); display: block; }
        .h2-trust:hover span { text-decoration: underline; text-underline-offset: 3px; }
        .h2-photo img { width: 100%; height: auto; display: block; border-radius: 8px; }
        .h2-video { width: 100%; aspect-ratio: 16 / 9; display: block; border-radius: 10px; background: #dfe8e2; object-fit: cover; }
        .h2-photo figcaption { font-size: 13px; color: var(--ink4); margin-top: 8px; }
        .h2-facts { max-width: var(--max); margin: 0 auto; padding: 0 var(--px) 48px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px; }
        .h2-facts div { border-top: 1px solid #c9d3cd; padding-top: 14px; }
        .h2-facts strong { display: block; font-size: 26px; font-weight: 700; letter-spacing: -.02em; color: var(--ink); line-height: 1.2; }
        .h2-facts span { font-size: 15px; color: var(--ink3); }
        @media (max-width: 980px) {
          .h2-main { grid-template-columns: 1fr; gap: 32px; padding-top: 36px; }
          .h2-facts { grid-template-columns: 1fr 1fr; gap: 20px; }
        }
        @media (max-width: 560px) {
          .h2-main h1 { font-size: clamp(32px, 9.2vw, 42px); }
          .h2-main p.h2-sub { font-size: 17.5px; }
          .h2-btns > * { width: 100%; }
        }
      `}</style>

      <div className="h2-main">
        <div>
          <h1>Most of your customers buy once. Klaviyo should be bringing them back.</h1>
          <p className="h2-sub">
            We plan, design and run your Klaviyo emails and texts, and fix the Shopify store behind them when it holds sales back. One team for both.
          </p>
          <div className="h2-btns">
            <Link href={contactHref('account-audit')} className="btn-primary">Get a free Klaviyo audit</Link>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">Book a 30 minute call</a>
          </div>
          <a href={UPWORK_URL} target="_blank" rel="noopener noreferrer" className="h2-trust">
            <Image src="/images/real/zahidul.jpg" alt="Zahidul Islam, founder of PlusSquire" width={96} height={136} />
            <span>
              <strong>You work with Zahidul Islam, the founder</strong>
              5.0 from 752 reviews on Upwork
            </span>
          </a>
        </div>
        {INTRO_VIDEO ? (
          <video className="h2-video" src={INTRO_VIDEO} poster="/images/real/zahidul-video.jpg" controls playsInline preload="none" aria-label="Zahidul Islam introduces PlusSquire" />
        ) : (
          <figure className="h2-photo">
            <Image
              src="/images/real/home/hero-klaviyo.jpg"
              alt="Desk with a welcome email flow on the monitor, the store on the laptop and the matching launch email on a phone"
              width={1400}
              height={1000}
              sizes="(max-width: 980px) 100vw, 640px"
              preload
            />
            <figcaption>Concept work by our team: welcome series, store and launch email, designed as one set.</figcaption>
          </figure>
        )}
      </div>

      <div className="h2-facts">
        {facts.map((f) => (
          <div key={f.lbl}>
            <strong>{f.num}</strong>
            <span>{f.lbl}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
