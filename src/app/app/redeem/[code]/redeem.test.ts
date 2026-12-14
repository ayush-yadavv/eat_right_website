import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi, afterEach } from 'vitest'
import { generateMetadata } from './page'
import { RedeemClient } from './redeem-client'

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

  it('renders local QRCodeSVG for valid preview and hides QR for invalid statuses', () => {
    const validHtml = renderToStaticMarkup(
      React.createElement(RedeemClient, {
        code: 'tok_valid_123',
        appIntentUrl: 'intent://redeem/tok_valid_123#Intent;scheme=annura;package=com.annura.ai;end',
        shareUrl: 'https://annura.life/app/redeem/tok_valid_123',
        preview: {
          valid: true,
          status: 'active',
          plan_tier: 'pro',
          tier_display_name: 'Mindful Pro',
          duration_days: 30,
        },
      }),
    )

    expect(validHtml).toContain('<svg')
    expect(validHtml).toContain('shape-rendering="crispEdges"')
    expect(validHtml).toContain('Scan with your Android phone camera to open in Annura AI')
    expect(validHtml).toContain('30 Days of Mindful Pro')

    const redeemedHtml = renderToStaticMarkup(
      React.createElement(RedeemClient, {
        code: 'tok_used_123',
        appIntentUrl: 'intent://redeem/tok_used_123#Intent;scheme=annura;package=com.annura.ai;end',
        shareUrl: 'https://annura.life/app/redeem/tok_used_123',
        preview: {
          valid: false,
          status: 'redeemed',
          plan_tier: 'pro',
          tier_display_name: 'Mindful Pro',
          duration_days: 30,
        },
      }),
    )

    expect(redeemedHtml).not.toContain('shape-rendering="crispEdges"')
    expect(redeemedHtml).not.toContain('Scan with your Android phone camera to open in Annura AI')
    expect(redeemedHtml).toContain('This Gift Link Has Already Been Redeemed')
  })
})
