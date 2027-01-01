import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Resend } from 'resend'
import { getResendClient } from '@/lib/resend'
import { POST } from './route'

vi.mock('@/lib/resend', () => ({ getResendClient: vi.fn() }))
vi.mock('@/lib/turnstile', async (importOriginal) => ({
  ...await importOriginal<typeof import('@/lib/turnstile')>(),
  get turnstileSiteKey() { return process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY },
}))

const send = vi.fn()

function submit(email: string, turnstileToken?: string) {
  return POST(new Request('https://annura.life/api/waitlist', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, address: '', turnstileToken }),
  }))
}

describe('waitlist signup', () => {
  beforeEach(() => {
    vi.stubEnv('RESEND_FROM_EMAIL', 'updates@annura.life')
    vi.stubEnv('WAITLIST_RECIPIENT_EMAIL', 'waitlist@annura.life')
    vi.stubEnv('NEXT_PUBLIC_TURNSTILE_SITE_KEY', '')
    vi.stubEnv('TURNSTILE_SECRET_KEY', '')
    const resend = new Resend('re_test')
    send.mockResolvedValue({ error: null })
    vi.spyOn(resend.emails, 'send').mockImplementation(send)
    vi.mocked(getResendClient).mockReturnValue(resend)
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    vi.clearAllMocks()
  })

  it.each(['test@example.com', '  Test@Example.COM  ', 'signup@forms.example.org', 'signup@sample.invalid'])('silently drops %j before sending email', async (email) => {
    const response = await submit(email)

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ message: 'Thank you! You are subscribed to release updates.' })
    expect(send).not.toHaveBeenCalled()
  })

  it('still sends the notification and welcome email for another address', async () => {
    const response = await submit('test@annura.life')

    expect(response.status).toBe(200)
    expect(send).toHaveBeenCalledTimes(2)
    expect(send).toHaveBeenCalledWith(expect.objectContaining({ to: 'waitlist@annura.life' }))
    expect(send).toHaveBeenCalledWith(expect.objectContaining({ to: 'test@annura.life' }))
  })

  describe('with Turnstile configured', () => {
    const verify = vi.fn()
    const validChallenge = { success: true, action: 'waitlist_signup', hostname: 'annura.life' }

    beforeEach(() => {
      vi.stubEnv('NEXT_PUBLIC_TURNSTILE_SITE_KEY', 'test-site-key')
      vi.stubEnv('TURNSTILE_SECRET_KEY', 'test-secret-key')
      vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://annura.life')
      vi.stubGlobal('fetch', verify)
    })

    it('requires a token before sending email', async () => {
      expect((await submit('test@annura.life')).status).toBe(400)
      expect(verify).not.toHaveBeenCalled()
      expect(send).not.toHaveBeenCalled()
    })

    it.each([
      { success: false, 'error-codes': ['timeout-or-duplicate'] },
      { ...validChallenge, action: 'another_form' },
      { ...validChallenge, hostname: 'stage.annura.life' },
    ])('blocks a verification response of %j', async (result) => {
      verify.mockResolvedValueOnce(Response.json(result))

      expect((await submit('test@annura.life', 'challenge-token')).status).toBe(400)
      expect(send).not.toHaveBeenCalled()
    })

    it('sends both emails after server-side verification succeeds', async () => {
      verify.mockResolvedValueOnce(Response.json(validChallenge))

      expect((await submit('test@annura.life', 'challenge-token')).status).toBe(200)
      expect(verify).toHaveBeenCalledWith('https://challenges.cloudflare.com/turnstile/v0/siteverify', expect.objectContaining({
        method: 'POST',
        body: new URLSearchParams({ secret: 'test-secret-key', response: 'challenge-token' }),
      }))
      expect(send).toHaveBeenCalledTimes(2)
    })

    it('blocks sending when verification is unavailable', async () => {
      verify.mockRejectedValueOnce(new Error('Network unavailable'))

      expect((await submit('test@annura.life', 'challenge-token')).status).toBe(503)
      expect(send).not.toHaveBeenCalled()
    })

    it('blocks sending when the site key is configured without the secret', async () => {
      vi.stubEnv('TURNSTILE_SECRET_KEY', '')

      expect((await submit('test@annura.life', 'challenge-token')).status).toBe(503)
      expect(send).not.toHaveBeenCalled()
    })
  })
})
