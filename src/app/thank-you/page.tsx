import type { Metadata } from 'next'
import { GooglePlayBadge } from '@/components/google-play-badge'
import { Link001 } from '@/components/skiper40'

export const metadata: Metadata = {
  title: 'Thank you',
  description: 'Your message has been received.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function ThankYouPage() {
  return (
    <main className="utility-page">
      <div className="shell utility-page__shell">
        <p className="section-kicker">Request received</p>
        <h1>Thanks. We will be in touch.</h1>
        <p className="section-intro">
          Your information has been received. If you signed up for updates, we will keep you posted on our latest open testing releases and official launch.
        </p>
        <div className="utility-page__actions flex flex-col sm:flex-row items-center gap-4">
          <GooglePlayBadge variant="pre-register" />
          <Link001 href="/" className="text-primary font-medium">
            Back to home
          </Link001>
        </div>
      </div>
    </main>
  )
}
