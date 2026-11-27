import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Info, ShieldCheck, HeartPulse, Sparkles } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { Link000 } from '@/components/skiper40';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Annura AI turns a food diary into a statistical one: log a meal, say how you felt, and it tests each ingredient against your own baseline to find the ones that keep lining up with bad days.',
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
  openGraph: {
    title: `About ${siteConfig.name}`,
    description:
      'A calorie tracker that keeps going after the number. How Annura tests ingredients against your own baseline, and where the data comes from.',
    url: `${siteConfig.url}/about`,
    type: 'website',
    images: [{ url: siteConfig.ogImage }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `About ${siteConfig.name}`,
    description:
      'A calorie tracker that keeps going after the number. How Annura tests ingredients against your own baseline, and where the data comes from.',
    images: [siteConfig.ogImage],
  },
};

const steps = [
  {
    step: '01',
    heading: 'Log the meal',
    body: 'Snap a photo or scan a barcode. The app estimates calories and macros, and records the ingredients it thinks are in the dish.',
  },
  {
    step: '02',
    heading: 'Say how you felt',
    body: 'An hour or two later it asks. A few taps: energized, bloated, heavy, sluggish, acidic, nauseous. You can name a suspected ingredient, or leave that blank.',
  },
  {
    step: '03',
    heading: 'It tests each ingredient',
    body: 'For every ingredient, it compares your discomfort rate in meals containing it against your discomfort rate in meals without it. That difference is the signal.',
  },
  {
    step: '04',
    heading: 'You see the ones that hold up',
    body: 'Ingredients are sorted into significant, exploratory, or tolerated, based on how many meals support the finding and how wide the confidence interval is.',
  },
];

const confidence = [
  {
    label: 'Significant',
    body: 'At least 3 uncomfortable meals with the ingredient and 2 comfortable ones, plus either a confidence interval that clears your baseline or a very high observed discomfort rate. Worth acting on.',
  },
  {
    label: 'Exploratory',
    body: 'A pattern is forming but the sample is still thin. The app says so instead of overstating it.',
  },
  {
    label: 'Tolerated',
    body: 'You have eaten it several times with no consistent discomfort. Useful to know, and it stops the app nagging you about it.',
  },
];

export default function AboutPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'About', item: `${siteConfig.url}/about` },
    ],
  };

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${siteConfig.url}/about#page`,
    url: `${siteConfig.url}/about`,
    name: `About ${siteConfig.name}`,
    isPartOf: { '@id': `${siteConfig.url}/#website` },
    about: { '@id': `${siteConfig.url}/#app` },
    mainEntity: { '@id': `${siteConfig.url}/#founder` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <main className="min-h-screen bg-background text-text-main py-12 px-4 sm:px-6 lg:px-8">
        <header className="max-w-4xl mx-auto flex items-center justify-between mb-12 border-b border-border pb-6">
          <Link
            href="/"
            className="font-heading font-bold text-xl tracking-tight"
            aria-label={`${siteConfig.name} Home`}
          >
            {siteConfig.name.substring(0, 3)}
            <span className="text-primary">{siteConfig.name.substring(3)}</span>
          </Link>
          <Link000
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" />
            Back to home
          </Link000>
        </header>

        <div className="max-w-4xl mx-auto space-y-8">
          <section className="space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
              <HeartPulse className="w-3.5 h-3.5" />
              <span>What Annura is</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-main">
              A food diary that tests itself
            </h1>
            <p className="text-lg text-text-muted leading-relaxed text-pretty max-w-3xl">
              Most trackers stop at the calorie total. {siteConfig.name} keeps going: it records how
              you felt after each meal, then runs the statistics on your own history to find the
              ingredients that keep turning up on your bad days — and the ones that never do.
            </p>
          </section>

          <section className="bg-surface border border-border rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="font-heading text-xl font-semibold text-text-main mb-2">
              The loop, in four steps
            </h2>
            <p className="text-sm text-text-muted mb-6">
              This is the whole product. Everything else in the app supports it.
            </p>
            <ol className="space-y-5">
              {steps.map((item) => (
                <li key={item.step} className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="font-heading font-bold text-sm text-primary bg-primary/10 rounded-lg w-9 h-9 flex items-center justify-center shrink-0"
                  >
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-semibold text-text-main text-sm sm:text-base">
                      {item.heading}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed mt-1">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="bg-surface border border-border rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="flex items-start gap-4 mb-5">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-heading text-xl font-semibold text-text-main">
                  What makes the finding honest
                </h2>
                <p className="text-sm text-text-muted mt-1">
                  A hunch dressed as a result is worse than no result.
                </p>
              </div>
            </div>
            <div className="space-y-4 text-text-main text-sm sm:text-base leading-relaxed">
              <p>
                The app does not tell you a food is a trigger because you ate it once and felt ill.
                For every ingredient it compares two of your own numbers: how often meals containing
                that ingredient ended in discomfort, against how often meals without it did. The
                difference between those two is the only thing that counts as evidence.
              </p>
              <p>
                It also reports a confidence interval, so a pattern built on three meals is not
                presented with the same certainty as one built on fifteen. Findings land in three
                bands:
              </p>
            </div>
            <ul className="space-y-4 mt-5">
              {confidence.map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0"
                  />
                  <span className="text-sm sm:text-base leading-relaxed">
                    <strong className="text-text-main">{item.label}.</strong>{' '}
                    <span className="text-text-muted">{item.body}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-text-muted leading-relaxed mt-5">
              There is one exception to the patience: three consecutive days of nausea or acid
              reflux, or a flagged severe symptom, surfaces a prompt to see a clinician. That is a
              safety path, not a diagnosis.
            </p>
          </section>

          <section className="bg-surface border border-border rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="flex items-start gap-4 mb-5">
              <div className="p-3 rounded-xl bg-info/10 text-info">
                <Info className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-heading text-xl font-semibold text-text-main">
                  Where the food data comes from
                </h2>
                <p className="text-sm text-text-muted mt-1">
                  Published databases, not proprietary scores.
                </p>
              </div>
            </div>
            <div className="space-y-4 text-text-main text-sm sm:text-base leading-relaxed">
              <p>
                Barcode nutrition, plus the processing and additive information behind the purity
                view, come from <strong>Open Food Facts</strong>, a public open database. Where a
                product carries a Nutri-Score grade or a NOVA processing group, the app shows the
                value that database publishes. It does not recompute them and it has no house opinion
                about whether a given additive is bad for you.
              </p>
              <p>
                That has a real limitation: Open Food Facts is community-maintained, so coverage
                varies by country and some entries are incomplete or wrong. If a barcode does not
                resolve, that is usually why.
              </p>
            </div>
          </section>

          <section className="bg-surface border border-border rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="flex items-start gap-4 mb-5">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-heading text-xl font-semibold text-text-main">
                  What it deliberately does not do
                </h2>
                <p className="text-sm text-text-muted mt-1">
                  Scope is a feature. These are the edges.
                </p>
              </div>
            </div>
            <ul className="space-y-4 text-text-main text-sm sm:text-base leading-relaxed">
              <li className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full bg-warning-text shrink-0" />
                <span>
                  <strong>It does not diagnose anything.</strong>{' '}
                  <span className="text-text-muted">
                    No allergy, intolerance, IBS, or condition detection. It shows you a statistical
                    association in your own log and stops there. Correlation from self-reported
                    check-ins is a hint, not a diagnosis.
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full bg-warning-text shrink-0" />
                <span>
                  <strong>It does not promise accurate calories.</strong>{' '}
                  <span className="text-text-muted">
                    Photo nutrition is an estimate. Portion size, cooking oil, and hidden ingredients
                    are guesses. It is built for trends across weeks, not for a precise number on one
                    plate.
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full bg-warning-text shrink-0" />
                <span>
                  <strong>It is not a substitute for a clinician.</strong>{' '}
                  <span className="text-text-muted">
                    It is built by a software engineer, not a dietitian or a doctor. For anything
                    that needs a professional, see one — the full disclaimer is in the Terms.
                  </span>
                </span>
              </li>
            </ul>
          </section>

          <section className="bg-surface border border-border rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="font-heading text-xl font-semibold text-text-main mb-3">
              Why it is paid instead of ad-supported
            </h2>
            <div className="space-y-4 text-text-main text-sm sm:text-base leading-relaxed">
              <p>
                {siteConfig.name} is funded entirely by subscriptions and takes no money from food
                brands. That is not a marketing line — it is the reason the results can be trusted.
                An app paid by advertisers has a reason to be gentle about processed food.
              </p>
              <p>
                There is a 7-day free trial, then a paid subscription, priced on Google Play in your
                local currency. There is no permanent free tier. If you stop paying, your account
                becomes read-only: history stays visible and a full export stays free.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:opacity-80 transition-opacity"
              >
                See how pricing works
                <ArrowRight className="w-4 h-4 rtl:-scale-x-100" />
              </Link>
              <Link
                href="/legal/terms-of-use"
                className="inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-primary transition-colors"
              >
                Read the medical disclaimer
              </Link>
            </div>
          </section>

          <section className="bg-surface border border-border rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="font-heading text-xl font-semibold text-text-main mb-3">Contact</h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              Questions, corrections, or a food entry that looks wrong:{' '}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-primary hover:opacity-80 transition-opacity font-medium"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </section>

          <footer className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
            <p>
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/pricing" className="hover:text-primary transition-colors">
                Pricing
              </Link>
              <Link href="/legal/privacy-policy" className="hover:text-primary transition-colors">
                Privacy
              </Link>
              <Link href="/legal/terms-of-use" className="hover:text-primary transition-colors">
                Terms of Use
              </Link>
            </div>
          </footer>
        </div>
      </main>
    </>
  );
}
