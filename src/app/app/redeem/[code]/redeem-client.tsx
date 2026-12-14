'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { Sparkles, ExternalLink, QrCode, AlertCircle } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { PageHeader } from '@/components/page-header'
import { AnnuraAuraCard } from '@/components/annura-aura-card'
import { AnnuraButton } from '@/components/annura-button'
import { GooglePlayBadge } from '@/components/google-play-badge'
import { Link001 } from '@/components/skiper40'

export interface PromoPreviewData {
  valid: boolean
  status: 'active' | 'redeemed' | 'expired' | 'revoked' | 'not_found' | string
  plan_tier?: string | null
  tier_display_name?: string | null
  duration_days?: number | null
}

interface RedeemClientProps {
  token: string
  playStoreUrl: string
  shareUrl: string
  appIntentUrl: string
  preview: PromoPreviewData | null
}

const STATUS_MESSAGES: Record<string, { title: string; subtitle: string }> = {
  redeemed: {
    title: 'This Gift Link Has Already Been Redeemed',
    subtitle: 'Each Mindful gift link can only be claimed once by its assigned recipient.',
  },
  expired: {
    title: 'This Gift Link Has Expired',
    subtitle: 'Gift links expire after their validity window. Ask the sender for a fresh link.',
  },
  revoked: {
    title: 'This Gift Link Is No Longer Active',
    subtitle: 'This promotional link has been revoked by the Annura AI team.',
  },
  not_found: {
    title: 'Invalid Gift Link',
    subtitle: 'We could not find a Mindful gift matching this link.',
  },
}

export function RedeemClient({
  token,
  playStoreUrl,
  shareUrl,
  appIntentUrl,
  preview,
}: RedeemClientProps) {
  const isAndroid = useSyncExternalStore(
    () => () => {},
    () => {
      const ua = navigator.userAgent
      const isBot = /bot|google|crawler|spider|robot|crawling|headless/i.test(ua)
      return !isBot && /android/i.test(ua)
    },
    () => false
  )

  const isKnownInvalid = preview !== null && !preview.valid
  const tierName = preview?.tier_display_name || 'Mindful Pro'
  const durationLabel =
    preview?.duration_days && preview.duration_days > 0
      ? `${preview.duration_days} Days of ${tierName}`
      : tierName

  useEffect(() => {
    if (isAndroid && !isKnownInvalid && appIntentUrl) {
      const timer = setTimeout(() => {
        window.location.href = appIntentUrl
      }, 200)
      return () => clearTimeout(timer)
    }
  }, [isAndroid, isKnownInvalid, appIntentUrl])

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
    shareUrl
  )}&bgcolor=FFFFFF&color=2C3333&format=svg`

  const invalidCopy = isKnownInvalid
    ? STATUS_MESSAGES[preview.status] || STATUS_MESSAGES.not_found
    : null

  return (
    <main className="min-h-[100dvh] bg-background text-text-main flex flex-col items-center justify-center px-4 sm:px-6 pt-28 pb-16">
      <SiteHeader />

      <div className="w-full max-w-xl mx-auto text-center">
        <PageHeader
          align="center"
          icon={
            <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
              {isKnownInvalid ? (
                <AlertCircle className="h-6 w-6" strokeWidth={1.35} />
              ) : (
                <Sparkles className="h-6 w-6" strokeWidth={1.35} />
              )}
            </div>
          }
          title={invalidCopy ? invalidCopy.title : `You've Been Gifted ${durationLabel}`}
          description={
            invalidCopy
              ? invalidCopy.subtitle
              : 'Open this link in the Annura AI app and sign in with your invited account to activate your complimentary access.'
          }
        />

        {!isKnownInvalid && (
          <AnnuraAuraCard doubleBezel shellClassName="my-8 text-center" className="p-6 sm:p-8">
            <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-text-muted">
              Personal Invite Link
            </p>
            <p className="mt-2 text-lg sm:text-xl font-semibold text-text-main">
              {durationLabel}
            </p>
            <p className="mt-1 text-xs text-text-muted">
              Bound to your invited Annura AI account · No payment method required
            </p>

            {/* QR Code for desktop-to-phone handoff */}
            <div className="mt-6 flex flex-col items-center border-t border-border/60 pt-6">
              <div className="rounded-2xl border border-border/80 bg-white p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={qrImageUrl}
                  alt={`QR code for Mindful gift ${token}`}
                  width={160}
                  height={160}
                  className="h-40 w-40"
                />
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-text-muted">
                <QrCode className="h-3.5 w-3.5" strokeWidth={1.35} />
                Scan with your Android phone camera to open in Annura AI
              </p>
            </div>
          </AnnuraAuraCard>
        )}

        {/* CTA Actions */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          {!isKnownInvalid && isAndroid && (
            <AnnuraButton asChild className="w-full sm:w-auto h-12 px-6 text-sm">
              <a href={appIntentUrl} className="inline-flex items-center justify-center gap-2">
                <span>Open in Annura AI</span>
                <ExternalLink className="h-4 w-4" strokeWidth={1.35} />
              </a>
            </AnnuraButton>
          )}

          <GooglePlayBadge variant="get-it-on" href={playStoreUrl} />

          <Link001 href="/" className="text-primary font-medium text-sm">
            Learn more about Annura
          </Link001>
        </div>

        <p className="mt-4 text-xs text-text-muted">
          Available on Google Play · iOS app coming soon
        </p>
      </div>
    </main>
  )
}
