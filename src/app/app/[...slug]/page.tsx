import type { Metadata } from 'next'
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
    <main className="utility-page">
      <div className="shell utility-page__shell">
        <p className="section-kicker">App route</p>
        <h1>This link opens in the {siteConfig.name} app.</h1>
        <p className="section-intro">
          {siteConfig.name} is currently live in Pre-Registration and Open Testing on Google Play.
        </p>
        <div className="utility-page__actions flex flex-col sm:flex-row items-center gap-4">
          <GooglePlayBadge variant="get-it-on" />
          <Link001 href="/" className="text-primary font-medium">
            Return to home
          </Link001>
        </div>
      </div>
    </main>
  )
}
