// Free resources at /resources. Each one has its own page with a sign-up form.

export type ResourcePreview = { src: string; width: number; height: number; title: string; note: string }

export type Resource = {
  slug: string
  menuLabel: string
  /** Name of the file in the form, in our inbox and in the Klaviyo event. */
  name: string
  title: string
  short: string
  intro: string
  format: string
  button: string
  file: string
  cover: { src: string; alt: string }
  insideTitle: string
  inside: [string, string][]
  previewTitle?: string
  previews?: ResourcePreview[]
  steps: string[]
  metaTitle: string
  metaDescription: string
}

const IMG = '/images/resources'

export const RESOURCES: Resource[] = [
  {
    slug: 'klaviyo-email-templates',
    menuLabel: 'Klaviyo email templates',
    name: 'Klaviyo email templates',
    title: 'Six email templates you can import straight into Klaviyo',
    short: 'HTML files, not Figma designs. Import one, change the words and photos, and it is ready to test.',
    intro: 'These are finished HTML emails, not design files you still have to code. Upload one in Klaviyo, change the parts marked EDIT, and send yourself a test.',
    format: 'ZIP with 6 HTML files and a short guide',
    button: 'Send me the templates',
    file: '/downloads/free/plussquire-klaviyo-email-templates.zip',
    cover: { src: `${IMG}/cover-templates.jpg`, alt: 'Welcome, product launch and post-purchase email templates side by side' },
    insideTitle: 'Why they save you time',
    inside: [
      ['Products fill in by themselves', 'The cart and browse emails pull the photo, name and price from Shopify through Klaviyo.'],
      ['Made for phones and dark mode', 'Text and buttons stay easy to read on a small screen, in both light and dark.'],
      ['Small files', 'Each email is under 10 KB, so Gmail will not cut off the end.'],
      ['Easy to make yours', 'Replace three colors, and search for EDIT to find every line that needs your words.'],
    ],
    previewTitle: 'The six emails',
    previews: [
      { src: `${IMG}/email-1-welcome.jpg`, width: 800, height: 1620, title: 'Welcome', note: 'Someone joins your list' },
      { src: `${IMG}/email-2-abandoned-cart.jpg`, width: 800, height: 1041, title: 'Abandoned cart', note: 'Checkout started, no order' },
      { src: `${IMG}/email-3-browse-abandonment.jpg`, width: 800, height: 1733, title: 'Browse abandonment', note: 'Looked at a product and left' },
      { src: `${IMG}/email-4-post-purchase.jpg`, width: 800, height: 1754, title: 'Post-purchase', note: 'Right after an order' },
      { src: `${IMG}/email-5-win-back.jpg`, width: 800, height: 1203, title: 'Win-back', note: 'No order for a while' },
      { src: `${IMG}/email-6-product-launch.jpg`, width: 800, height: 1898, title: 'Product launch', note: 'A campaign for something new' },
    ],
    steps: [
      'In Klaviyo, open Content, then Templates, and choose Import email template.',
      'Upload the file and change every line marked EDIT.',
      'Send yourself a test, then add the template to your flow.',
    ],
    metaTitle: 'Free Klaviyo Email Templates (HTML)',
    metaDescription: 'Six free HTML email templates for Klaviyo: welcome, abandoned cart, browse abandonment, post-purchase, win-back and product launch. Import and edit.',
  },
  {
    slug: 'klaviyo-audit-checklist',
    menuLabel: 'Klaviyo audit checklist',
    name: 'Klaviyo audit checklist',
    title: 'Check your own Klaviyo account in about an hour',
    short: '36 checks with a score out of 100. It shows where your account leaks sales and what to fix first.',
    intro: 'A 36 point checklist that tells you where to look, what a good answer is, and how many points it is worth. At the end you have a score out of 100 and an order for the fixes.',
    format: 'PDF, 7 pages, easy to print',
    button: 'Send me the checklist',
    file: '/downloads/free/plussquire-klaviyo-audit-checklist.pdf',
    cover: { src: `${IMG}/cover-checklist.jpg`, alt: 'First page and flows page of the Klaviyo audit checklist' },
    insideTitle: 'What you check',
    inside: [
      ['Deliverability, 20 points', 'Do your emails reach the inbox? Domain, DMARC, complaints and bounces.'],
      ['Flows, 30 points', 'Are the welcome, cart, browse and win-back emails live, and do the codes still work?'],
      ['Segments and campaigns, 20 points', 'Do you email the people who still open, or the full list every time?'],
      ['Forms and templates, 30 points', 'Does the pop-up work on a phone, and can people read your emails in dark mode?'],
    ],
    steps: [
      'Open Klaviyo, your phone and a Gmail inbox.',
      'Go down the list and tick only what you have really looked at.',
      'Add up the points, then start with the fixes on the last page.',
    ],
    metaTitle: 'Free Klaviyo Audit Checklist (36 Points)',
    metaDescription: 'Audit your own Klaviyo account with a free 36 point checklist. Deliverability, flows, segments, forms and templates, with a score out of 100.',
  },
  {
    slug: 'abandoned-cart-kit',
    menuLabel: 'Abandoned cart kit',
    name: 'Abandoned cart flow kit',
    title: 'A complete abandoned cart flow, ready to set up',
    short: 'Three emails with the timing, the settings, the words and the HTML files.',
    intro: 'Three emails that bring shoppers back, with the trigger, filters and delays already worked out. You get the text, the subject lines and the HTML files for Klaviyo and Shopify.',
    format: 'ZIP with a 6 page guide and 3 HTML emails',
    button: 'Send me the kit',
    file: '/downloads/free/plussquire-abandoned-cart-kit.zip',
    cover: { src: `${IMG}/cover-cartkit.jpg`, alt: 'Three abandoned cart emails, sent after 1 hour, 1 day later and 2 days later' },
    insideTitle: 'What is in the kit',
    inside: [
      ['The flow settings', 'Trigger, filters and wait times, in the order you enter them in Klaviyo.'],
      ['Three emails, written for you', 'A reminder, an answer to the biggest doubt, and one offer at the end.'],
      ['A discount that does not train people', 'Only shoppers who have never ordered get the code.'],
      ['A test list', 'Seven checks to do before you switch the flow on, and three numbers to look at after 30 days.'],
    ],
    previewTitle: 'The three emails',
    previews: [
      { src: `${IMG}/email-2-abandoned-cart.jpg`, width: 800, height: 1041, title: 'Email 1, after 1 hour', note: 'A plain reminder' },
      { src: `${IMG}/cart-2.jpg`, width: 800, height: 1154, title: 'Email 2, 1 day later', note: 'Answers the doubt' },
      { src: `${IMG}/cart-3.jpg`, width: 800, height: 1215, title: 'Email 3, 2 days later', note: '10% off, first orders only' },
    ],
    steps: [
      'Create the flow in Klaviyo with the settings on page 2 of the guide.',
      'Import the three HTML files and change every line marked EDIT.',
      'Go through the test list, then switch the flow on.',
    ],
    metaTitle: 'Free Abandoned Cart Flow Kit for Klaviyo and Shopify',
    metaDescription: 'A free abandoned cart flow for Klaviyo and Shopify: three emails with timing, filters, copy, subject lines and HTML files ready to import.',
  },
]

export const getResourceBySlug = (slug: string) => RESOURCES.find((r) => r.slug === slug)
