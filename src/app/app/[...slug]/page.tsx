import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { PageHeader } from '@/components/page-header'
import { GooglePlayBadge } from '@/components/google-play-badge'
import { Link001 } from '@/components/skiper40'
import { siteConfig } from '@/data/site'

export const metadata: Metadata = {
  title: 'App link',
  description: 'This route is reserved for app-specific links.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function AppFallbackPage() {
  return (
    <main className="min-h-[100dvh] bg-background text-text-main flex flex-col items-center justify-center px-4 sm:px-6 pt-28 pb-16">
      <SiteHeader />
      <div className="w-full max-w-xl mx-auto text-center space-y-8">
        <PageHeader
          align="center"
          title={`This link opens in the ${siteConfig.name} app.`}
          description={`${siteConfig.name} is currently live in Pre-Registration and Open Testing on Google Play.`}
        />
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <GooglePlayBadge variant="get-it-on" />
          <Link001 href="/" className="text-primary font-medium text-sm">
            Return to home
          </Link001>
        </div>
      </div>
    </main>
  )
}
