'use client'

import { Link000 } from '@/components/skiper40'
import { FormEvent, useState } from 'react'
import { Send, Check } from 'lucide-react'
import { AnnuraButton } from '@/components/annura-button'
import { AnnuraTextField } from '@/components/annura-text-field'
import { siteConfig } from '@/data/site'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

export function WaitlistForm() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const email = String(formData.get('email') ?? '').trim()
    const name = String(formData.get('name') ?? '').trim()
    const address = String(formData.get('address') ?? '').trim()

    setStatus('submitting')
    setMessage('')

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, address }),
      })
      const body = (await response.json()) as { error?: string; message?: string }

      if (!response.ok) {
        throw new Error(body.error ?? 'We could not process your request. Please try again.')
      }

      form.reset()
      setStatus('success')
      setMessage(body.message ?? 'Thank you! We will keep you posted on new releases and any iOS news.')
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof Error ? error.message : 'We could not process your request. Please try again.')
    }
  }

  return (
    <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
      <div className="waitlist-form__fields">
        <div className="field">
          <label htmlFor="waitlist-name">Name</label>
          <AnnuraTextField id="waitlist-name" name="name" type="text" autoComplete="name" placeholder="Your name (optional)" />
        </div>
        <div className="field">
          <label htmlFor="waitlist-email">Email Address</label>
          <AnnuraTextField id="waitlist-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        </div>
        
        {/* Honeypot field: bots will fill this, humans won't see it */}
        <div className="field" style={{ position: 'absolute', left: '-9999px', opacity: 0 }} aria-hidden="true">
          <label htmlFor="waitlist-address">Address</label>
          <input id="waitlist-address" name="address" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>
      <AnnuraButton
        type="submit"
        isLoading={status === 'submitting'}
        className="w-full mt-4 h-12 pl-5 pr-1.5 justify-between text-sm"
      >
        <span>
          {status === 'submitting'
            ? 'Sending update request...'
            : status === 'success'
              ? 'You are on the list'
              : 'Get Launch Updates'}
        </span>
        <span className="relative w-9 h-9 rounded-full bg-primary-foreground/15 flex items-center justify-center overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105">
          <Send
            strokeWidth={1.35}
            className={`size-3.5 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              status === 'submitting'
                ? 'translate-x-5 -translate-y-5 opacity-0'
                : status === 'success'
                  ? 'scale-0 opacity-0'
                  : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
            }`}
          />
          <Check
            strokeWidth={1.5}
            className={`absolute size-4 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              status === 'success' ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
            }`}
          />
        </span>
      </AnnuraButton>
      <p className="form-note">
        By joining, you agree to receive {siteConfig.name} updates. Read our{' '}
        <Link000 href="/legal/privacy-policy" className="text-primary font-medium">privacy policy</Link000>.
      </p>
      {status !== 'idle' && (
        <p className={`form-status form-status--${status}`} role={status === 'error' ? 'alert' : 'status'} aria-live="polite">
          {message}
        </p>
      )}
    </form>
  )
}
