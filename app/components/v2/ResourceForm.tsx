'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { KLAVIYO_LIST_ID, KLAVIYO_PUBLIC_KEY, SITE_URL, WEB3FORMS_ACCESS_KEY } from '../../lib/site'

type Props = { name: string; file: string; button: string; format: string }
type Lead = { email: string; store: string }

// Nobody opens the page and asks for a file faster than this.
const MIN_FILL_MS = 2000

const klaviyoReady = Boolean(KLAVIYO_PUBLIC_KEY && KLAVIYO_LIST_ID)

// Klaviyo's public client API, made for calls from the browser. It answers 202 with an empty body.
async function klaviyoPost(path: 'subscriptions' | 'events', data: object) {
  const res = await fetch(`https://a.klaviyo.com/client/${path}?company_id=${KLAVIYO_PUBLIC_KEY}`, {
    method: 'POST',
    headers: { 'content-type': 'application/vnd.api+json', revision: '2026-10-15' },
    body: JSON.stringify({ data }),
  })
  if (!res.ok) throw new Error(`Klaviyo ${path}: ${res.status}`)
}

async function sendToKlaviyo({ email, store }: Lead, name: string, file: string) {
  const properties = store ? { 'Store URL': store } : {}
  await klaviyoPost('subscriptions', {
    type: 'subscription',
    attributes: {
      custom_source: `Resource: ${name}`,
      profile: { data: { type: 'profile', attributes: { email, properties } } },
    },
    relationships: { list: { data: { type: 'list', id: KLAVIYO_LIST_ID } } },
  })
  // The flow that emails the download link starts on this event, so one flow serves every resource.
  await klaviyoPost('events', {
    type: 'event',
    attributes: {
      properties: { resource_name: name, download_url: `${SITE_URL}${file}` },
      metric: { data: { type: 'metric', attributes: { name: 'Requested Resource' } } },
      profile: { data: { type: 'profile', attributes: { email } } },
    },
  })
}

async function sendToInbox({ email, store }: Lead, name: string) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `Free resource request: ${name}`,
      from_name: 'PlusSquire Website',
      email,
      'Store URL': store || 'Not provided',
      Resource: name,
      message: `${email} asked for the ${name} and agreed to get email tips.`,
    }),
  })
  const result = await res.json().catch(() => null)
  if (!res.ok || String(result?.success) !== 'true') throw new Error('Web3Forms did not accept the request')
}

export default function ResourceForm({ name, file, button, format }: Props) {
  const [email, setEmail] = useState('')
  const [store, setStore] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'emailed' | 'download' | 'failed'>('idle')
  // Spam checks a visitor never sees: when the form appeared, and whether anyone really clicked, tapped or typed in it.
  const shownAt = useRef(0)
  const usedByHand = useRef(false)
  const doneRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    shownAt.current = Date.now()
  }, [])
  const done = status === 'emailed' || status === 'download'
  useEffect(() => {
    if (done) doneRef.current?.focus()
  }, [done])
  const noteHandUse = (e: React.SyntheticEvent) => {
    if (e.nativeEvent.isTrusted) usedByHand.current = true
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trapFilled = Boolean(new FormData(e.currentTarget).get('confirm_details'))
    const tooFast = Date.now() - shownAt.current < MIN_FILL_MS
    if (trapFilled || tooFast || !usedByHand.current) {
      setStatus('failed')
      return
    }
    setStatus('sending')
    const lead = { email: email.trim(), store: store.trim() }
    if (klaviyoReady) {
      try {
        await sendToKlaviyo(lead, name, file)
        setStatus('emailed')
        return
      } catch {
        // Klaviyo did not take it. Send the lead to our inbox instead and hand over the file here.
      }
    }
    try {
      await sendToInbox(lead, name)
      setStatus('download')
    } catch {
      setStatus('failed')
    }
  }

  const mailto = `mailto:hello@plussquire.com?subject=${encodeURIComponent(`Please send me the ${name}`)}&body=${encodeURIComponent(`Hi,\n\nPlease send me the ${name}.${store ? `\n\nMy store: ${store}` : ''}`)}`

  return (
    <div className="rf">
      <style>{`
        .rf { max-width: 520px; }
        .rf-field { margin-bottom: 16px; }
        .rf-field label { display: block; margin-bottom: 7px; font-size: 15px; font-weight: 600; letter-spacing: 0; text-transform: none; color: var(--ink); }
        .rf-field label span { font-weight: 400; color: var(--ink3); }
        .rf-field input { width: 100%; box-sizing: border-box; background: #fff; color: var(--ink); border: 1px solid #8b9891; border-radius: 6px; padding: 13px 14px; font: inherit; font-size: 16px; -webkit-appearance: none; appearance: none; }
        .rf-field input:focus { outline: 2px solid var(--g); outline-offset: 0; border-color: var(--g); }
        .rf-field input::placeholder { color: var(--ink4); }
        .rf-send { width: 100%; background: var(--g); color: #fff; border: 0; border-radius: 6px; padding: 15px 22px; font: inherit; font-size: 16px; font-weight: 600; cursor: pointer; transition: background .15s; }
        .rf-send:hover { background: var(--gd); }
        .rf-send:disabled { opacity: .75; cursor: default; }
        .rf-error { background: #fef2f2; border: 1px solid #f3b4b4; border-radius: 6px; padding: 16px 18px; margin-top: 16px; }
        .rf-error p { font-size: 15px; line-height: 1.55; color: #8a1f1f; }
        .rf-error a { display: inline-block; margin-top: 6px; font-size: 15px; font-weight: 600; color: #8a1f1f; text-underline-offset: 4px; }
        .rf-note { font-size: 14px; line-height: 1.5; color: var(--ink3); margin-top: 12px; }
        .rf-note a { color: var(--g); }
        .rf-done { border-top: 2px solid var(--g); padding-top: 18px; outline: none; }
        .rf-done h2 { font-size: 26px; margin-bottom: 8px; }
        .rf-done p { font-size: 16px; color: var(--ink2); margin-bottom: 18px; overflow-wrap: anywhere; }
        .rf-done .rf-note { margin: 14px 0 0; font-size: 14px; color: var(--ink3); }
      `}</style>
      {done ? (
        <div className="rf-done" ref={doneRef} tabIndex={-1} role="status">
          {status === 'emailed' ? (
            <>
              <h2>Check your inbox</h2>
              <p>We sent the link to <strong>{email}</strong>. It should arrive within a few minutes.</p>
              <p className="rf-note">
                Nothing there? Look in your spam or promotions folder, or write to <a href="mailto:hello@plussquire.com">hello@plussquire.com</a>.
              </p>
            </>
          ) : (
            <>
              <h2>Thank you, here it is</h2>
              <p>{format}.</p>
              <a href={file} download className="btn-primary">Download now</a>
              <p className="rf-note">
                Stuck on something? Write to <a href="mailto:hello@plussquire.com">hello@plussquire.com</a> and we will help.
              </p>
            </>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit} onPointerDown={noteHandUse} onKeyDown={noteHandUse}>
          <div className="rf-field">
            <label htmlFor="rf-email">Email</label>
            <input id="rf-email" type="email" required autoComplete="email" placeholder="you@yourstore.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="rf-field">
            <label htmlFor="rf-store">Store address <span>(optional)</span></label>
            <input id="rf-store" type="text" inputMode="url" autoComplete="url" placeholder="yourstore.com" value={store} onChange={(e) => setStore(e.target.value)} />
          </div>
          {/* Hidden from people. Bots that fill every field give themselves away. */}
          <input type="text" name="confirm_details" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
          <button type="submit" className="rf-send" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : button}
          </button>
          <p className="rf-note">
            Free. You also get occasional Klaviyo tips from us, and you can unsubscribe any time. <Link href="/privacy">Privacy policy</Link>
          </p>
          {status === 'failed' && (
            <div className="rf-error" role="alert">
              <p>
                <strong>That didn&apos;t go through.</strong> Try once more, or ask us by email and we will send it to you.
              </p>
              <a href={mailto}>Ask by email</a>
            </div>
          )}
        </form>
      )}
    </div>
  )
}
