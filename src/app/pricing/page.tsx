import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight,
  Camera,
  Check,
  ChefHat,
  Info,
  Leaf,
  MessageCircle,
  Minus,
  ScanBarcode,
  Sparkles,
  X,
} from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { AnnuraAuraCard } from '@/components/annura-aura-card';
import { AnnuraButton } from '@/components/annura-button';
import { TrialStepper } from '@/components/trial-stepper';
import { FaqAccordion } from '@/components/faq-accordion';
import { GooglePlayBadge } from '@/components/google-play-badge';
import { siteConfig } from '@/data/site';
import {
  SUBSCRIPTION_PLANS,
  SUBSCRIPTION_PLANS_LIST,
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

function getHighlightIcon(text: string, included: boolean) {
  if (!included) return <Minus className="size-3.5 text-warning-text" strokeWidth={1.5} />;
  const lower = text.toLowerCase();
  if (lower.includes('photo scan')) return <Camera className="size-3.5 text-primary" strokeWidth={1.35} />;
  if (lower.includes('pantry')) return <ChefHat className="size-3.5 text-primary" strokeWidth={1.35} />;
  if (lower.includes('chat')) return <MessageCircle className="size-3.5 text-primary" strokeWidth={1.35} />;
  if (lower.includes('barcode')) return <ScanBarcode className="size-3.5 text-primary" strokeWidth={1.35} />;
  return <Check className="size-3.5 text-primary" strokeWidth={1.5} />;
}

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

        <div className="max-w-4xl mx-auto space-y-12">
          <section className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-medium uppercase tracking-[0.2em]">
              <Info className="w-3.5 h-3.5" strokeWidth={1.35} />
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

          {/* Pricing With Header & Icons (Data-Driven from subscriptions.ts) */}
          <section aria-label="Subscription Plans" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SUBSCRIPTION_PLANS_LIST.map((plan) => {
              const isPro = plan.id === 'pro';
              return (
                <AnnuraAuraCard
                  key={plan.id}
                  doubleBezel
                  glowType={isPro ? 'sage' : 'none'}
                  shellClassName="h-full"
                  className="h-full p-0 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Plan Header */}
                    <div
                      className={`p-6 sm:p-7 border-b border-border/60 ${
                        isPro ? 'bg-primary/[0.06]' : 'bg-surface-hi/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className="inline-flex items-center gap-2">
                          <span
                            className={`size-9 rounded-full flex items-center justify-center ring-1 ${
                              isPro
                                ? 'bg-primary/12 text-primary ring-primary/25'
                                : 'bg-surface text-text-main ring-border/70'
                            }`}
                          >
                            {isPro ? (
                              <Sparkles className="size-4" strokeWidth={1.35} />
                            ) : (
                              <Leaf className="size-4" strokeWidth={1.35} />
                            )}
                          </span>
                          <span
                            className={`px-3 py-1 rounded-full text-[10px] font-medium uppercase tracking-[0.18em] ${
                              isPro ? 'bg-primary/12 text-primary' : 'bg-surface-hi text-text-main/80'
                            }`}
                          >
                            {plan.badge}
                          </span>
                        </div>
                        <span className="text-[11px] font-medium text-text-muted">
                          {plan.quotas.hasTrial ? `${TRIAL_POLICY.days}-day free trial` : 'No trial'}
                        </span>
                      </div>

                      <h2 className="font-heading text-3xl font-normal tracking-normal text-text-main mb-2">
                        {plan.name}
                      </h2>
                      <p className="text-sm text-text-muted leading-relaxed text-pretty">{plan.summary}</p>
                    </div>

                    {/* Icon-Backed Features */}
                    <ul className="p-6 sm:p-7 space-y-3.5 text-sm">
                      {plan.highlights.map((item) => (
                        <li key={item.text} className="flex items-start gap-3">
                          <span
                            className={`size-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              item.included ? 'bg-primary/10' : 'bg-surface-hi'
                            }`}
                          >
                            {getHighlightIcon(item.text, item.included)}
                          </span>
                          <span className={item.included ? 'text-text-main' : 'text-text-muted'}>{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Plan Footer & Action */}
                  <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-border/50 space-y-4">
                    <AnnuraButton
                      asChild
                      variant={isPro ? 'default' : 'secondary'}
                      className="w-full h-12 pl-5 pr-1.5 justify-between text-sm"
                    >
                      <a
                        href={siteConfig.links.playStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between w-full"
                      >
                        <span>{isPro ? `Start ${TRIAL_POLICY.days}-Day Free Trial` : 'Pre-Register on Google Play'}</span>
                        <span
                          className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105 ${
                            isPro ? 'bg-primary-foreground/15' : 'bg-foreground/[0.05] dark:bg-white/10'
                          }`}
                        >
                          <ArrowUpRight className="size-4 shrink-0" strokeWidth={1.35} />
                        </span>
                      </a>
                    </AnnuraButton>
                    <p className="text-xs text-text-muted text-center">{plan.footnote}</p>
                  </div>
                </AnnuraAuraCard>
              );
            })}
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
