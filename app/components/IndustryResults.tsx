'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

type IndustryTab = {
  key: string
  line1: string
  headline: string
  description: string
  metrics: [
    { val: string; label: string },
    { val: string; label: string },
    { val: string; label: string },
  ]
  image: string
  imageAlt: string
}

const industries: IndustryTab[] = [
  {
    key: 'skincare-beauty',
    line1: 'Skincare & Beauty',
    headline: 'From One-Time Buyers to Daily Rituals: 38.4% of Total Store Revenue from Klaviyo',
    description:
      'By pairing a skin-type quiz pop-up with automated replenishment reminders and custom-coded HTML campaigns, we turned first-time sample buyers into loyal repeat subscribers.',
    metrics: [
      { val: '+61%', label: 'Increase in Open Rate' },
      { val: '+118%', label: 'Increase in Click-Through Rate' },
      { val: '+54%', label: 'Increase in Attributed Email Revenue' },
    ],
    image: '/images/real/services/industry-results/beauty-skincare-industry.jpg',
    imageAlt: "Makeup brushes on a wooden table with a skincare refill email on a phone",
  },
  {
    key: 'food-beverage',
    line1: 'Food & Beverage',
    headline: 'High-Velocity Repeat Orders: Scaling Subscription & Bundle Revenue',
    description:
      'A complete Klaviyo lifecycle overhaul, combining flavor-based segmentation, post-purchase cross-sell flows, and VIP SMS drops, transformed this consumable brand’s retention metrics.',
    metrics: [
      { val: '+49%', label: 'Increase in Open Rate' },
      { val: '+94%', label: 'Increase in Flow Click Rate' },
      { val: '+68%', label: 'Increase in Attributed Email Revenue' },
    ],
    image: '/images/real/services/industry-results/food-beverage-industry.jpg',
    imageAlt: "Latte on a cafe table with a coffee subscription reminder on a phone",
  },
  {
    key: 'fashion-apparel',
    line1: 'Fashion & Apparel',
    headline: 'Lookbook Editorial Meets High-Converting Flows: 2.4X Cart Recovery Lift',
    description:
      'We rebuilt their multi-step abandoned cart and browse abandonment sequences with dynamic size/stock blocks and mobile-first HTML templates that render flawlessly in dark mode.',
    metrics: [
      { val: '+57%', label: 'Increase in Open Rate' },
      { val: '+82%', label: 'Increase in Click-Through Rate' },
      { val: '+142%', label: 'Increase in Attributed Email Revenue' },
    ],
    image: '/images/real/services/industry-results/fashion-apparel-industry.jpg',
    imageAlt: "Clothes on a rail with an early access email on a phone",
  },
  {
    key: 'health-wellness',
    line1: 'Health & Wellness',
    headline: 'Inbox Recovery & Lifecycle Education: From 14% to 41% Email Revenue Share',
    description:
      'After repairing their sender reputation with full DMARC authentication and a 30-day warm-up, we launched educational onboarding and 30/60/90-day win-back sequences that compounded LTV.',
    metrics: [
      { val: '+64%', label: 'Increase in Open Rate' },
      { val: '+91%', label: 'Increase in Click-Through Rate' },
      { val: '+210%', label: 'Increase in Attributed Email Revenue' },
    ],
    image: '/images/real/services/industry-results/health-wellness-industry.jpg',
    imageAlt: "Aloe plant with a week one check-in email on a phone",
  },
]

export default function IndustryResults() {
  const [activeKey, setActiveKey] = useState<string>(industries[0].key)
  const activeTab = industries.find((t) => t.key === activeKey) ?? industries[0]

  return (
    <section className="ind-res-sec">
      <style>{`
        .ind-res-sec {
          position: relative;
          background: var(--dark);
          padding: 110px 0 0;
          overflow: hidden;
          color: #ffffff;
        }
        .ind-res-head {
          text-align: left;
          margin-bottom: 36px;
        }
        .ind-res-head h2 {
          font-size: clamp(28px, 3.4vw, 42px);
          font-weight: 800;
          line-height: 1.22;
          color: #ffffff;
          margin: 0 0 10px;
          letter-spacing: -0.015em;
        }
        .ind-res-head p {
          font-size: 18px;
          color: #cbd5e1;
          line-height: 1.6;
          margin: 0;
        }

        /* ── Horizontal 4-Tab Bar ── */
        .ind-tabs-bar {
          display: flex;
          align-items: stretch;
          position: relative;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          overflow-x: auto;
          scrollbar-width: none;
        }
        .ind-tabs-bar::-webkit-scrollbar {
          display: none;
        }
        .ind-tab-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 15px;
          min-width: 230px;
          padding: 20px 38px 22px 24px;
          background: transparent;
          border: none;
          cursor: pointer;
          text-align: left;
          font-family: inherit;
          font-size: 13px;
          font-weight: 500;
          line-height: 1.45;
          color: #94a3b8;
          transition: color 0.22s ease;
          flex-shrink: 0;
        }
        .ind-tab-btn:hover {
          color: #ffffff;
        }
        .ind-tab-btn.active {
          color: #ffffff;
          font-weight: 700;
        }
        .ind-tab-btn::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 4px;
          border-radius: 10px;
          background: #1ea672;
          transition: width 0.3s ease;
        }
        .ind-tab-btn.active::after {
          width: 100%;
        }
        .ind-tab-ico {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        /* ── 2-Column Content Split (50% Left Copy/Stats, 50% Right Visual) ── */
        .ind-panel {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 48px;
          align-items: end;
          position: relative;
        }
        .ind-panel-left {
          padding: 56px 10px 120px 0;
          position: relative;
          z-index: 3;
        }
        .ind-panel-left h3 {
          font-size: clamp(20px, 2vw, 24px);
          font-weight: 700;
          line-height: 1.38;
          color: #ffffff;
          margin: 0 0 16px;
        }
        .ind-panel-desc {
          font-size: 16.5px;
          line-height: 1.75;
          color: #cbd5e1;
          margin: 0 0 34px;
          max-width: 540px;
        }

        .ind-metric-val {
          font-size: clamp(32px, 3.4vw, 44px);
          font-weight: 800;
          line-height: 1.15;
          color: #ffffff;
          letter-spacing: -0.02em;
          margin-bottom: 6px;
        }
        .ind-metric-lbl {
          font-size: 16px;
          font-weight: 400;
          line-height: 1.5;
          color: #e2e8f0;
        }

        /* Right Column Showcase Image */
        .ind-panel-right {
          position: relative;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding-top: 40px;
        }
        .ind-img-frame {
          position: relative;
          width: 108%;
          max-width: 680px;
          border-radius: 10px 18px 0 0;
          overflow: hidden;
          box-shadow: none;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-bottom: none;
          background: #162032;
        }
        .ind-img-frame img {
          width: 100%;
          height: auto;
          display: block;
        }

        @media (max-width: 980px) {
          .ind-res-sec {
            padding: 76px 0 0;
          }
          .ind-panel {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .ind-panel-left {
            padding: 36px 0 28px;
          }
          .ind-panel-right {
            padding-top: 0;
          }
          .ind-img-frame {
            width: 100%;
          }
        }

        @media (max-width: 560px) {
          .ind-tab-btn {
            min-width: 185px;
            padding: 16px 20px;
          }
          .ind-metric-lbl {
            font-size: 13.5px;
          }
        }
      `}</style>

      <div className="wrap">
        <div className="ind-res-head" data-reveal="up">
          <h2>Results by industry</h2>
          <p>Pick the one closest to your store.</p>
        </div>

        <div className="ind-tabs-bar" role="tablist" aria-label="Results by Industry">
          {industries.map((tab) => {
            const isActive = tab.key === activeTab.key
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`ind-tab-btn${isActive ? ' active' : ''}`}
                onClick={() => setActiveKey(tab.key)}
              >
                {tab.line1}
              </button>
            )
          })}
        </div>

        <div className="ind-panel" key={activeTab.key}>
          <div className="ind-panel-left">
            <h3>{activeTab.headline}</h3>
            <p className="ind-panel-desc">{activeTab.description}</p>

            <div className="ind-metrics">
              {activeTab.metrics.map((m) => (
                <div key={m.label}>
                  <div className="ind-metric-val">{m.val}</div>
                  <div className="ind-metric-lbl">{m.label}</div>
                </div>
              ))}
            </div>

            <Link href="/case-studies" className="link-more">
              See the case studies
            </Link>
          </div>

          <div className="ind-panel-right">
            <div className="ind-img-frame">
              <Image
                src={activeTab.image}
                alt={activeTab.imageAlt}
                width={1400}
                height={764}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
