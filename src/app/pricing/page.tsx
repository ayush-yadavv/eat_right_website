import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, Minus, Info, X } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { PlanComparisonPreview } from '@/components/plan-comparison-preview';
import { TrialStepper } from '@/components/trial-stepper';
import { FaqAccordion } from '@/components/faq-accordion';
import { GooglePlayBadge } from '@/components/google-play-badge';
import { siteConfig } from '@/data/site';
import {
  SUBSCRIPTION_PLANS,
  TRIAL_POLICY,
  FEATURE_COMPARISON_ROWS,
  PRICING_FAQS,
  type ComparisonCell,
} from '@/data/subscriptions';

const slug = 'pricing';

export const metadata: Metadata = {
  title: 'Plans & Pricing',
  description: `How Annura AI is priced: a ${TRIAL_POLICY.days}-day free trial with full ${SUBSCRIPTION_PLANS.pro.name} access, then a paid subscription. Two plans, ${SUBSCRIPTION_PLANS.pro.name} and ${SUBSCRIPTION_PLANS.core.name}, priced on Google Play in your local currency. No ads, no data selling, no permanent free tier.`,
  alternates: { canonical: `${siteConfig.url}/${slug}` },
  openGraph: {
    title: `Plans & Pricing | ${siteConfig.name}`,
    description: `A ${TRIAL_POLICY.days}-day free trial with full ${SUBSCRIPTION_PLANS.pro.name} access, then a paid subscription. Two plans, priced on Google Play in your local currency.`,
    url: `${siteConfig.url}/${slug}`,
    type: 'website',
  },
};

function CellMark({ cell }: { cell: ComparisonCell }) {
  if (cell.v === 'text') return <span className="text-sm text-text-main">{cell.t}</span>;
  if (cell.v === 'yes')
    return (
      <span className="inline-flex items-center justify-center" aria-label="Included">
        <Check className="w-5 h-5 text-primary" strokeWidth={3} />
      </span>
    );
  if (cell.v === 'partial')
    return (
      <span className="inline-flex items-center gap-1 text-xs text-warning-text">
        <Minus className="w-4 h-4 shrink-0" strokeWidth={3} />
        {cell.t}
      </span>
    );
  return (
    <span className="inline-flex items-center justify-center" aria-label="Not included">
      <X className="w-5 h-5 text-error" strokeWidth={2.5} />
    </span>
  );
}

export default function PricingPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: siteConfig.name, item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'Plans & Pricing', item: `${siteConfig.url}/${slug}` },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PRICING_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <main className="min-h-[100dvh] bg-background text-text-main pt-28 pb-20 md:pt-36 md:pb-28 px-4 sm:px-6 lg:px-8">
        <SiteHeader />

        <div className="max-w-4xl mx-auto space-y-10">
          <section className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
              <Info className="w-3.5 h-3.5" />
              <span>Plans &amp; Pricing</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-normal tracking-normal text-balance">
              Two plans. No ads, no data selling, no free tier.
            </h1>
            <p className="text-base md:text-lg text-text-muted leading-relaxed text-pretty max-w-3xl">
              Every new account starts with {TRIAL_POLICY.days} days of full {SUBSCRIPTION_PLANS.pro.name} access, free.
              After that it is a paid subscription, because servers and AI inference cost money and the alternative is
              advertising. This page tells you exactly what each plan includes and where the limits are, before you
              install anything.
            </p>
          </section>

          {/* Direction-Aware Plan Explorer */}
          <section aria-label="Plan Explorer">
            <PlanComparisonPreview />
          </section>

          {/* Full matrix */}
          <section className="bg-surface border border-border rounded-xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <caption className="sr-only">
                  Feature comparison across {SUBSCRIPTION_PLANS.pro.name} and {SUBSCRIPTION_PLANS.core.name}
                </caption>
                <thead>
                  <tr className="border-b border-border bg-background/60">
                    <th scope="col" className="text-left p-4 font-sans font-semibold">
                      What you get
                    </th>
                    <th scope="col" className="p-4 font-sans font-semibold text-primary text-center w-36">
                      {SUBSCRIPTION_PLANS.pro.name}
                    </th>
                    <th scope="col" className="p-4 font-sans font-semibold text-text-main text-center w-36">
                      {SUBSCRIPTION_PLANS.core.name}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {FEATURE_COMPARISON_ROWS.map((r) => (
                    <tr key={r.label} className="border-b border-border/50 last:border-0">
                      <th scope="row" className="text-left p-4 font-normal text-text-main align-top">
                        {r.label}
                        {r.note && <span className="block text-xs text-text-muted mt-1">{r.note}</span>}
                      </th>
                      <td className="p-4 text-center align-middle">
                        <CellMark cell={r.pro} />
                      </td>
                      <td className="p-4 text-center align-middle">
                        <CellMark cell={r.core} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* How the trial works */}
          <section aria-label="How the trial works">
            <TrialStepper />
          </section>

          {/* FAQ */}
          <section className="space-y-6">
            <h2 className="font-heading text-2xl sm:text-3xl font-normal">Questions</h2>
            <FaqAccordion items={PRICING_FAQS} idPrefix="pricing-faq" />
          </section>

          <section className="bg-surface border border-border rounded-2xl p-6 md:p-8 text-center">
            <h2 className="font-heading text-2xl font-normal mb-2">Start the trial</h2>
            <p className="text-sm text-text-muted mb-5">
              {TRIAL_POLICY.days} days of full {SUBSCRIPTION_PLANS.pro.name} access, free. The exact price for your
              region is shown on Google Play before you subscribe.
            </p>
            <GooglePlayBadge variant="get-it-on" />
          </section>

          <footer className="border-t border-border pt-6 text-xs text-text-muted flex flex-wrap justify-between gap-4">
            <div className="flex flex-wrap gap-5">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/about" className="hover:text-primary transition-colors">
                About
              </Link>
              <Link href="/vs/cal-ai" className="hover:text-primary transition-colors">
                Annura vs Cal AI
              </Link>
              <Link href="/vs/myfitnesspal" className="hover:text-primary transition-colors">
                Annura vs MyFitnessPal
              </Link>
              <Link href="/legal/privacy-policy" className="hover:text-primary transition-colors">
                Privacy
              </Link>
              <Link href="/legal/terms-of-use" className="hover:text-primary transition-colors">
                Terms
              </Link>
            </div>
            <p>© {new Date().getFullYear()} {siteConfig.name}</p>
          </footer>
        </div>
      </main>
    </>
  );
}
