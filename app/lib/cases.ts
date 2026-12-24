// One list for the home page and the case studies page.
export type CaseItem = {
  tag: string
  title: string
  body: string
  short: string
  metrics: { val: string; lbl: string }[]
  img: string
  alt: string
  href: string
}

export const CASES: CaseItem[] = [
  {
    tag: 'Skincare, Klaviyo and Shopify',
    title: 'From $142K to $1.86M a month for a DTC skincare brand',
    body: 'Built a full Klaviyo email and SMS retention engine and rebuilt the Shopify store experience in 90 days, turning automated flows from 12% of revenue into a $574K+ monthly retention channel.',
    short: 'We set up email and SMS flows and rebuilt the store for phones over 90 days. Email and SMS then brought in $574K in 30 days.',
    metrics: [{ val: '$1.86M', lbl: 'Peak monthly revenue' }, { val: '$574K', lbl: 'Email and SMS, 30 days' }, { val: '+215%', lbl: 'Retention revenue' }],
    img: '/images/real/case-studies/skincare.jpg',
    alt: 'Glass bottles of botanical oil on a table',
    href: '/case-studies/dtc-skincare-growth-case-study',
  },
  {
    tag: 'Luxury spirits, Klaviyo and Shopify',
    title: '$438K more a month from repeat buyers for a luxury brand',
    body: 'Replaced blanket promo blasts with an 8-stage Klaviyo retention system and re-engineered an enterprise Shopify store, scaling store revenue from $2.18M to $5.12M a month while protecting margins.',
    short: 'We replaced discount blasts with an eight stage Klaviyo program. Store revenue went from $2.18M to $5.12M a month.',
    metrics: [{ val: '+$438K', lbl: 'Monthly retention lift' }, { val: '$5.12M', lbl: 'Monthly store revenue' }, { val: '+18.5%', lbl: 'Average order value' }],
    img: '/images/real/case-studies/luxury-spirits.jpg',
    alt: 'Glass of whisky with ice in window light',
    href: '/case-studies/luxury-spirits-growth-case-study',
  },
  {
    tag: 'Apparel, email and SMS',
    title: '$84,320 in 7 days for a DTC apparel brand',
    body: 'Ran a synchronized 7-day email and SMS flash campaign with automatic buyer suppression and Shopify cart tier unlocks, driving a 34.2% storewide sales lift without burning the list.',
    short: 'A one week email and text campaign that stopped messaging people as soon as they bought.',
    metrics: [{ val: '$84.3K', lbl: 'Revenue in 7 days' }, { val: '+34.2%', lbl: 'Weekly store sales' }, { val: '0.01%', lbl: 'Complaint rate' }],
    img: '/images/real/case-studies/apparel-flash.jpg',
    alt: 'Rail of checked and striped shirts in a shop',
    href: '/case-studies/7-day-flash-growth-case-study',
  },
  {
    tag: 'Fashion, Klaviyo flows',
    title: '42% more email revenue for a DTC fashion brand',
    body: 'Rebuilt their entire Klaviyo automation stack: welcome series, abandoned cart, and post-purchase flows from the ground up with a data-led approach that turned automations into their #1 revenue channel.',
    short: 'Welcome, cart and post-purchase flows rebuilt from the ground up.',
    metrics: [{ val: '+42%', lbl: 'Email revenue' }, { val: '3.8×', lbl: 'Flow ROI' }, { val: '58%', lbl: 'Open rate' }],
    img: '/images/real/case-studies/dtc-fashion.jpg',
    alt: 'Navy and cream striped knitted jumper',
    href: '/case-studies/dtc-fashion-klaviyo-flows-case-study',
  },
  {
    tag: 'SaaS, HubSpot and HTML email',
    title: 'Onboarding redesign reduced churn for a B2B SaaS',
    body: 'Rebuilt a 12-email HTML onboarding sequence focused on activation milestones, cutting early churn and significantly improving 30-day retention.',
    short: 'Twelve onboarding emails rebuilt around the steps that keep new users.',
    metrics: [{ val: '-28%', lbl: 'Churn' }, { val: '+61%', lbl: 'Activation' }],
    img: '/images/real/case-studies/b2b-saas-onboarding.jpg',
    alt: 'Desk with a sample onboarding email on the monitor and the email plan on a laptop',
    href: '/case-studies/b2b-saas-onboarding-case-study',
  },
  {
    tag: 'Retail, seasonal campaigns',
    title: '£92K from 8 holiday emails for a UK retail chain',
    body: 'Designed and deployed 8 seasonal campaigns across Black Friday, Christmas, and New Year with sharp copy, mobile-first design, and an avg 4.2% CTR.',
    short: 'Eight emails from Black Friday to New Year.',
    metrics: [{ val: '£92K', lbl: 'Revenue generated' }, { val: '4.2%', lbl: 'Average click rate' }],
    img: '/images/real/case-studies/uk-retail-holiday.jpg',
    alt: 'Candles on a dinner table with a Christmas tree behind',
    href: '/case-studies/uk-retail-holiday-campaigns-case-study',
  },
]
