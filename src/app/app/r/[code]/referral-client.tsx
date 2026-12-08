'use client'

import { useState, useEffect, useSyncExternalStore } from 'react'
import { Gift, Copy, Check, ExternalLink, QrCode } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { PageHeader } from '@/components/page-header'
import { AnnuraAuraCard } from '@/components/annura-aura-card'
import { AnnuraButton } from '@/components/annura-button'
import { GooglePlayBadge } from '@/components/google-play-badge'
import { Link001 } from '@/components/skiper40'

interface ReferralClientProps {
  code: string
  playStoreUrl: string
  shareUrl: string
  appIntentUrl?: string
}

export function ReferralClient({
  code,
  playStoreUrl,
  shareUrl,
  appIntentUrl,
}: ReferralClientProps) {
  const [copied, setCopied] = useState(false)

  // UA never changes during a page session; the subscribe is intentionally a no-op.
  // useSyncExternalStore is used here solely to suppress SSR/client hydration mismatches
  // (server always returns false, client reads the real UA after hydration).
  const isAndroid = useSyncExternalStore(
    () => () => {},
    () => {
      const ua = navigator.userAgent
      const isBot = /bot|google|crawler|spider|robot|crawling|headless/i.test(ua)
      return !isBot && /android/i.test(ua)
    },
    () => false
  )

  useEffect(() => {
    // On Android mobile: attempt to launch the installed app directly via Android Intent.
    // If installed: OS directly opens com.annura.ai with the referral code.
    // If not installed: Chrome seamlessly falls back to the Play Store with referral attribution.
    // Timer is 200ms (not 600ms) because this effect only fires post-hydration, after the
    // page is already fully painted. No additional delay needed for visual readiness.
    if (isAndroid && appIntentUrl) {
      const timer = setTimeout(() => {
        window.location.href = appIntentUrl
      }, 200)
      return () => clearTimeout(timer)
    }
  }, [isAndroid, appIntentUrl])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback
    }
  }

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
    shareUrl
  )}&bgcolor=FFFFFF&color=2C3333&format=svg`

  return (
    <main className="min-h-[100dvh] bg-background text-text-main flex flex-col items-center justify-center px-4 sm:px-6 pt-28 pb-16">
      <SiteHeader />

      <div className="w-full max-w-xl mx-auto text-center">
        <PageHeader
          align="center"
          icon={
            <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
              <Gift className="h-6 w-6" strokeWidth={1.35} />
            </div>
          }
          title="You've Been Gifted Annura AI"
          description="A friend invited you to track your meals, macros, and intermittent fasting with personalized AI intelligence."
        />

        {/* Code Capsule Card (Double-Bezel) */}
        <AnnuraAuraCard doubleBezel shellClassName="my-8 text-center" className="p-6 sm:p-8">
          <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-text-muted">
            Your Invite Code
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
            <span className="font-sans tabular-nums text-2xl sm:text-3xl font-semibold tracking-widest text-text-main break-all">
              {code}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-surface-hi/70 hover:bg-surface-hi px-3.5 py-1.5 text-xs font-medium text-text-main transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer"
              title="Copy invite code"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-primary" strokeWidth={1.5} />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.35} />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* QR Code */}
          <div className="mt-6 flex flex-col items-center border-t border-border/60 pt-6">
            <div className="rounded-2xl border border-border/80 bg-white p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrImageUrl}
                alt={`QR code for invite ${code}`}
                width={160}
                height={160}
                className="h-40 w-40"
              />
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-text-muted">
              <QrCode className="h-3.5 w-3.5" strokeWidth={1.35} />
              Scan with your phone camera to download
            </p>
          </div>
        </AnnuraAuraCard>

        {/* CTA Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          {isAndroid && appIntentUrl ? (
            <>
              <AnnuraButton asChild className="w-full sm:w-auto h-12 px-6 text-sm">
                <a href={appIntentUrl} className="inline-flex items-center justify-center gap-2">
                  <span>Open in Annura AI</span>
                  <ExternalLink className="h-4 w-4" strokeWidth={1.35} />
                </a>
              </AnnuraButton>

              <GooglePlayBadge variant="get-it-on" href={playStoreUrl} />
            </>
          ) : (
            <GooglePlayBadge variant="get-it-on" href={playStoreUrl} />
          )}

          <Link001 href="/" className="text-primary font-medium text-sm">
            Learn more about Annura
          </Link001>
        </div>
      </div>
    </main>
  )
}
