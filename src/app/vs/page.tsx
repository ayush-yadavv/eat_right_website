import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { PageHeader } from '@/components/page-header';
import { programmaticPages } from '@/data/comparisons';
import { siteConfig } from '@/data/site';

const title = 'Compare Annura AI';
const description =
  'Honest side-by-side comparisons and roundups of Annura AI against MyFitnessPal, Cal AI, and other calorie and nutrition trackers.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteConfig.url}/vs` },
  openGraph: {
    title,
    description,
    url: `${siteConfig.url}/vs`,
    type: 'website',
    images: [{ url: siteConfig.ogImage }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [siteConfig.ogImage],
  },
};

export default function ComparisonsHubPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'Compare', item: `${siteConfig.url}/vs` },
    ],
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: title,
    itemListElement: programmaticPages.map((page, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: page.title,
      url: `${siteConfig.url}/${page.slug}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />

      <main className="min-h-[100dvh] bg-background text-text-main pt-28 pb-20 md:pt-36 md:pb-28 px-4 sm:px-6 lg:px-8">
        <SiteHeader />

        <div className="max-w-4xl mx-auto space-y-10">
          <PageHeader
            title={title}
            description="Straightforward comparisons between Annura AI and other nutrition trackers, including where competitors are still the better fit."
          />

          <section className="grid sm:grid-cols-2 gap-5">
            {programmaticPages.map((page) => (
              <Link
                key={page.slug}
                href={`/${page.slug}`}
                className="group flex flex-col justify-between bg-surface border border-border rounded-2xl p-6 hover:border-primary/50 transition-colors"
              >
                <div>
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-primary mb-2">
                    {page.category === 'vs' ? 'Head-to-head' : page.category === 'alternatives' ? 'Alternatives' : 'Roundup'}
                  </span>
                  <h2 className="font-heading text-2xl font-normal text-text-main group-hover:text-primary transition-colors mb-2">
                    {page.shortLabel}
                  </h2>
                  <p className="text-sm text-text-muted leading-relaxed">{page.summary}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Read comparison <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </section>

          <section className="bg-surface border border-border rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="font-heading text-xl font-normal mb-1">Questions about plans or how it works?</h2>
              <p className="text-sm text-text-muted">
                See the 7-day trial terms or browse common answers before installing.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/pricing" className="text-sm font-medium text-primary hover:underline underline-offset-4">
                Pricing &amp; trial
              </Link>
              <Link href="/help" className="text-sm font-medium text-primary hover:underline underline-offset-4">
                Help &amp; FAQ
              </Link>
            </div>
          </section>

          <SiteFooter compact />
        </div>
      </main>
    </>
  );
}
