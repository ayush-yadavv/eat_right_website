import type { Metadata } from 'next'
import { siteConfig } from '@/data/site'
import { RedeemClient, type PromoPreviewData } from './redeem-client'

interface PageProps {
  params: Promise<{ code: string }>
}

function sanitizeToken(raw: string): string {
  return raw.replace(/[^A-Za-z0-9_-]/g, '')
}

async function fetchPromoPreview(token: string): Promise<PromoPreviewData | null> {
  const apiBase = (
    process.env.API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    ''
  ).replace(/\/+$/, '')

  if (!apiBase || !token) return null

  try {
    const res = await fetch(
      `${apiBase}/api/v1/monetization/redeem/${encodeURIComponent(token)}`,
      {
        cache: 'no-store',
        signal: AbortSignal.timeout(2500),
      }
    )
    if (!res.ok) return null
    return (await res.json()) as PromoPreviewData
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { code } = await params
  const cleanCode = sanitizeToken(code)

  return {
    title: 'Redeem Your Mindful Pro Gift · Annura AI',
    description:
      'Open this link in the Annura AI app to activate your complimentary Mindful Pro access.',
    robots: {
      index: false,
      follow: true,
    },
    alternates: {
      canonical: `${siteConfig.url}/app/redeem/${cleanCode}`,
    },
    openGraph: {
      title: 'You have been gifted Mindful Pro on Annura AI',
      description:
        'Open this link in the Annura AI app to activate your complimentary Mindful Pro access.',
      url: `${siteConfig.url}/app/redeem/${cleanCode}`,
      images: [{ url: siteConfig.ogImage }],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'You have been gifted Mindful Pro on Annura AI',
      description: 'Open this link in the Annura AI app to activate Mindful Pro.',
      images: [siteConfig.ogImage],
    },
  }
}

export default async function RedeemPage({ params }: PageProps) {
  const { code } = await params
  const cleanCode = sanitizeToken(code)
  const preview = await fetchPromoPreview(cleanCode)

  const playStoreUrl = siteConfig.links.playStore
  const shareUrl = `${siteConfig.url}/app/redeem/${cleanCode}`
  const appIntentUrl = `intent://redeem/${cleanCode}#Intent;scheme=annura;package=com.annura.ai;S.browser_fallback_url=${encodeURIComponent(
    playStoreUrl
  )};end`

  return (
    <RedeemClient
      token={cleanCode}
      playStoreUrl={playStoreUrl}
      shareUrl={shareUrl}
      appIntentUrl={appIntentUrl}
      preview={preview}
    />
  )
}
