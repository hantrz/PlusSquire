import { NextResponse } from 'next/server'

const INBOX = 'hello@plussquire.com'

type Delivery = { ok: true } | { ok: false; reason: string }

// Both providers can answer with HTTP 200 and still not deliver, so the `success` value in the body decides.
async function readDelivery(res: Response): Promise<Delivery> {
  const data = await res.json().catch(() => null)
  if (res.ok && String(data?.success) === 'true') return { ok: true }
  return { ok: false, reason: `HTTP ${res.status}: ${data?.message || 'no message'}` }
}

async function viaWeb3Forms(accessKey: string, fields: Record<string, string>, subject: string, email: string) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: accessKey, subject, email, ...fields }),
  })
  return readDelivery(res)
}

// FormSubmit delivers only after the inbox owner clicks the activation link it emails on the first submission.
async function viaFormSubmit(fields: Record<string, string>, subject: string, email: string) {
  const res = await fetch(`https://formsubmit.co/ajax/${INBOX}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Origin: 'https://www.plussquire.com',
      Referer: 'https://www.plussquire.com/',
    },
    body: JSON.stringify({ _subject: subject, _template: 'table', _replyto: email, ...fields }),
  })
  return readDelivery(res)
}

export async function POST(request: Request) {
  let body
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request payload.' }, { status: 400 })
  }

  const { firstName, lastName, email, website, service, interest, message } = body ?? {}
  if (!firstName || !email) {
    return NextResponse.json({ ok: false, error: 'Name and email are required.' }, { status: 400 })
  }

  const fullName = `${firstName} ${lastName || ''}`.trim()
  const subject = `New Project Inquiry from ${fullName} (${website || 'PlusSquire Website'})`
  const fields: Record<string, string> = {
    Name: fullName,
    Email: email,
    'Company / Store URL': website || 'Not provided',
    'Service Needed': service || 'Shopify & Klaviyo Inquiry',
    ...(interest ? { 'Came From': interest } : {}),
    'Project Details': message || 'No additional details provided.',
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY
  const providers: [string, () => Promise<Delivery>][] = [
    ...(accessKey
      ? ([['web3forms', () => viaWeb3Forms(accessKey, fields, subject, email)]] as [string, () => Promise<Delivery>][])
      : []),
    ['formsubmit', () => viaFormSubmit(fields, subject, email)],
  ]

  for (const [name, send] of providers) {
    const result = await send().catch((err): Delivery => ({ ok: false, reason: String(err) }))
    if (result.ok) return NextResponse.json({ ok: true, mode: name })
    console.error(`[contact] ${name} did not deliver: ${result.reason}`)
  }

  return NextResponse.json({ ok: false, error: 'Your message could not be delivered.' }, { status: 502 })
}
