import { describe, expect, it, vi, afterEach } from 'vitest'
import { generateMetadata } from './page'

describe('/app/redeem/[code] metadata', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('sanitizes token characters while preserving base64url case and sets noindex', async () => {
    const meta = await generateMetadata({
      params: Promise.resolve({ code: 'AbC_123-xyz!@#' }),
    })

    expect(meta.robots).toEqual({ index: false, follow: true })
    expect(meta.alternates?.canonical).toContain('/app/redeem/AbC_123-xyz')
    expect(meta.alternates?.canonical).not.toContain('!')
  })
})
