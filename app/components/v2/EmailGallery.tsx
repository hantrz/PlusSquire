import Image from 'next/image'

const emails = [
  { file: 'welcome-fern-and-clay', w: 600, h: 1497, label: 'Welcome', brand: 'Fern & Clay' },
  { file: 'launch-aldine', w: 600, h: 1331, label: 'Product launch', brand: 'Aldine' },
  { file: 'holiday-gift-cask-and-amber', w: 600, h: 1342, label: 'Holiday gift', brand: 'Cask & Amber' },
  { file: 'restock-northwool', w: 600, h: 1405, label: 'Back in stock', brand: 'Northwool' },
  { file: 'reorder-rosalie-botanics', w: 600, h: 1028, label: 'Reorder reminder', brand: 'Rosalie Botanics' },
  { file: 'cart-fern-and-clay', w: 600, h: 1099, label: 'Abandoned cart', brand: 'Fern & Clay' },
  { file: 'vip-early-access-northwool', w: 600, h: 1352, label: 'VIP early access', brand: 'Northwool' },
  { file: 'care-guide-aldine', w: 600, h: 1090, label: 'Care guide', brand: 'Aldine' },
  { file: 'best-sellers-fern-and-clay', w: 600, h: 1461, label: 'Best sellers', brand: 'Fern & Clay' },
  { file: 'win-back-aldine', w: 600, h: 1199, label: 'Win-back', brand: 'Aldine' },
]

export default function EmailGallery({ title, sub }: { title: string; sub: string }) {
  return (
    <section className="eg">
      <style>{`
        .eg { padding: 88px 0; background: var(--soft); }
        .eg .sh-row { margin-bottom: 28px; }
        .eg-track {
          display: flex; gap: 24px; overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: thin; scrollbar-color: #a9b7af transparent;
          padding: 4px max(var(--px), calc((100vw - var(--max)) / 2 + var(--px))) 20px;
        }
        .eg-track figure { flex: 0 0 250px; scroll-snap-align: center; }
        .eg-frame { height: 460px; overflow-y: auto; background: #fff; border: 1px solid var(--border); border-radius: 6px; scrollbar-width: none; }
        .eg-frame::-webkit-scrollbar { display: none; }
        .eg-frame img { width: 100%; height: auto; display: block; }
        .eg-track figcaption { font-size: 15px; color: var(--ink3); padding-top: 10px; }
        .eg-track figcaption strong { display: block; color: var(--ink); font-weight: 600; }
        @media (max-width: 768px) { .eg { padding: 64px 0; } .eg-track figure { flex-basis: 232px; } .eg-track { gap: 16px; } }
      `}</style>
      <div className="wrap">
        <div className="sh-row">
          <h2>{title}</h2>
          <p className="section-sub">{sub}</p>
        </div>
      </div>
      <div className="eg-track" tabIndex={0} role="region" aria-label="Sample email designs, scroll sideways">
        {emails.map((e) => (
          <figure key={e.file}>
            <div className="eg-frame">
              <Image src={`/images/real/email-gallery/${e.file}.jpg`} alt={`${e.label} email design for the demo brand ${e.brand}`} width={e.w} height={e.h} sizes="250px" />
            </div>
            <figcaption><strong>{e.label}</strong>{e.brand}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
