import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, CreditCard, Trash2, FileText, ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { PageHeader } from '@/components/page-header';
import { FaqSection } from '@/components/faq-section';
import { AnnuraButton } from '@/components/annura-button';
import { faqs, siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: 'Help & Support',
  description: `Get help with ${siteConfig.name}: answers to common questions, subscription & trial billing support, account deletion, and direct contact.`,
  alternates: {
    canonical: `${siteConfig.url}/help`,
  },
  openGraph: {
    title: `Help & Support | ${siteConfig.name}`,
    description: `Answers to common questions, billing and trial details, and direct support for ${siteConfig.name}.`,
    url: `${siteConfig.url}/help`,
    type: 'website',
    images: [{ url: siteConfig.ogImage }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Help & Support | ${siteConfig.name}`,
    description: `Answers to common questions, billing and trial details, and direct support for ${siteConfig.name}.`,
    images: [siteConfig.ogImage],
  },
};

export default function HelpPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'Help & Support', item: `${siteConfig.url}/help` },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <main className="min-h-[100dvh] bg-background text-text-main pt-28 pb-20 md:pt-36 md:pb-28 px-4 sm:px-6 lg:px-8">
        <SiteHeader />

        <div className="max-w-4xl mx-auto space-y-10">
          <PageHeader
            title="Help & Support"
            description={`Find answers to common questions about ${siteConfig.name}, manage your subscription or data, or reach out directly.`}
          />

          {/* Quick Support Paths */}
          <section aria-label="Support options" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary font-medium text-sm">
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>Direct Support</span>
                </div>
                <h2 className="font-heading text-xl font-normal text-text-main">
                  Email the team
                </h2>
                <p className="text-sm text-text-muted leading-relaxed">
                  Questions about your account, bug reports, refund requests, or Google Play testing? Write to{' '}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-primary underline underline-offset-4 hover:opacity-80"
                  >
                    {siteConfig.contact.email}
                  </a>
                  .
                </p>
              </div>
              <div>
                <AnnuraButton asChild variant="secondary" className="rounded-full h-9 px-4 text-xs">
                  <a href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(`${siteConfig.name} Support`)}`}>
                    <span>Send an email</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </a>
                </AnnuraButton>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary font-medium text-sm">
                  <CreditCard className="w-4 h-4 shrink-0" />
                  <span>Billing &amp; Trials</span>
                </div>
                <h2 className="font-heading text-xl font-normal text-text-main">
                  Plans, trials &amp; cancellation
                </h2>
                <p className="text-sm text-text-muted leading-relaxed">
                  Subscriptions are billed and managed through Google Play. Review what is included in the 7-day trial, Core, and Pro plans.
                </p>
              </div>
              <div>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4"
                >
                  <span>View plans &amp; billing details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary font-medium text-sm">
                  <Trash2 className="w-4 h-4 shrink-0" />
                  <span>Data Sovereignty</span>
                </div>
                <h2 className="font-heading text-xl font-normal text-text-main">
                  Delete your account
                </h2>
                <p className="text-sm text-text-muted leading-relaxed">
                  Remove your account and personal meal history in-app or submit a deletion request on the web.
                </p>
              </div>
              <div>
                <Link
                  href="/delete-account"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4"
                >
                  <span>Account deletion instructions</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary font-medium text-sm">
                  <FileText className="w-4 h-4 shrink-0" />
                  <span>Policies</span>
                </div>
                <h2 className="font-heading text-xl font-normal text-text-main">
                  Privacy &amp; Terms
                </h2>
                <p className="text-sm text-text-muted leading-relaxed">
                  Read how {siteConfig.name} handles meal photos, Google Health Connect data, and subscription terms.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                <Link href="/legal/privacy-policy" className="text-primary hover:underline underline-offset-4">
                  Privacy Policy
                </Link>
                <Link href="/legal/terms-of-use" className="text-primary hover:underline underline-offset-4">
                  Terms of Use
                </Link>
              </div>
            </div>
          </section>

          {/* Frequently Asked Questions */}
          <FaqSection items={faqs} idPrefix="help-faq" />

          <SiteFooter compact />
        </div>
      </main>
    </>
  );
}
