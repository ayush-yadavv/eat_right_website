import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { PageHeader } from '@/components/page-header'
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
    <main className="min-h-[100dvh] bg-background text-text-main flex flex-col items-center justify-center px-4 sm:px-6 pt-28 pb-16">
      <SiteHeader />
      <div className="w-full max-w-xl mx-auto text-center space-y-8">
        <PageHeader
          align="center"
          title="Thanks. We will be in touch."
          description="Your information has been received. If you signed up for updates, we will keep you posted on our latest open testing releases and official launch."
        />
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <GooglePlayBadge variant="pre-register" />
          <Link001 href="/" className="text-primary font-medium text-sm">
            Back to home
          </Link001>
        </div>
      </div>
    </main>
  )
}
