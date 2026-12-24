'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { BOOKING_URL } from '../../lib/site'

/** Phone-only bar with the two main actions. It steps aside while the contact form or footer is on screen. */
export default function StickyCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => {
      const vh = window.innerHeight
      const covers = Array.from(document.querySelectorAll('#contact, footer')).some((el) => {
        const r = el.getBoundingClientRect()
        return r.top < vh && r.bottom > 0
      })
      setVisible(window.scrollY > 500 && !covers)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className={`sticky-cta${visible ? ' is-on' : ''}`} inert={!visible}>
      <style>{`
        .sticky-cta { display: none; }
        @media (max-width: 768px) {
          .sticky-cta {
            display: grid; grid-template-columns: 1.4fr 1fr; gap: 8px;
            position: fixed; left: 0; right: 0; bottom: 0; z-index: 900;
            padding: 10px 16px calc(10px + env(safe-area-inset-bottom));
            background: #fff; border-top: 1px solid var(--border);
            transform: translateY(110%); transition: transform .2s ease;
          }
          .sticky-cta.is-on { transform: none; }
          .sticky-cta a {
            display: flex; align-items: center; justify-content: center; min-height: 46px;
            border-radius: 6px; font-size: 15.5px; font-weight: 600; text-decoration: none;
          }
          .sticky-cta a:first-of-type { background: var(--g); color: #fff; }
          .sticky-cta a:last-of-type { border: 1px solid #b9c4be; color: var(--ink); }
        }
        @media (prefers-reduced-motion: reduce) { .sticky-cta { transition: none; } }
      `}</style>
      <Link href="/?service=account-audit#contact">Get a free audit</Link>
      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book a call</a>
    </div>
  )
}
