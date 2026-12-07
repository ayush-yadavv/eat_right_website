'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { WaitlistForm } from '@/components/waitlist-form';
import { AnnuraAuraCard } from '@/components/annura-aura-card';
import { GooglePlayBadge } from '@/components/google-play-badge';
import { SiteHeader } from '@/components/site-header';
import { SpotlightShader } from '@/components/spotlight-shader';
import {
  siteConfig,
  brandHighlights,
  faqs,
  features,
  footerLinks,
  workflowSteps,
  googleApiNotice,
} from '@/data/site';
import { openConsentBanner } from '@/lib/consent';
import { Link000 } from '@/components/skiper40';
import { Sparkles, Check, Smartphone, Bell, ArrowUpRight } from 'lucide-react';

import { motion, useScroll, useTransform, type Variants } from 'framer-motion';
import ReactLenis from 'lenis/react';
import { Skiper16 } from '@/components/skiper16';

const FLUID_EASE = [0.32, 0.72, 0, 1] as const;

function ScrubText({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLQuoteElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 85%', 'start 40%'],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.65, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [16, 0]);

  return (
    <motion.blockquote
      ref={ref}
      style={{ opacity, y }}
      className="font-sans text-3xl sm:text-4xl md:text-[2.75rem] lg:text-5xl font-medium tracking-tight text-center max-w-4xl mx-auto leading-[1.22] text-balance"
    >
      {children}
    </motion.blockquote>
  );
}

export default function Home() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const heroVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.0, ease: FLUID_EASE },
    },
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  return (
    <ReactLenis root>
      <main className="overflow-x-clip w-full max-w-full bg-background text-text-main selection:bg-primary/20">
        {/* Fixed Tactile Editorial Grain Overlay */}
        <div className="editorial-grain" aria-hidden="true" />

        {/* Navigation: Fluid Island Glass Pill */}
        <SiteHeader isHome />

        {/* Hero (Editorial Split + Brand Spotlight Shader) */}
        <section className="relative overflow-hidden min-h-[100dvh] flex items-center">
          <SpotlightShader />
          <div className="relative z-10 w-full pt-28 pb-16 md:pt-32 md:pb-20 px-4 sm:px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-14 max-w-7xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial={false}
            animate="visible"
            className="flex-1 z-10 w-full lg:w-1/2"
          >
            <motion.div
              variants={heroVariants}
              className="inline-flex items-center gap-2.5 px-3 py-1 mb-6 rounded-full bg-primary/10 text-primary text-[10px] font-medium tracking-[0.2em] uppercase"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Pre-Registration Live on Google Play
            </motion.div>

            <motion.h1
              variants={heroVariants}
              className="font-heading text-5xl sm:text-6xl lg:text-[4.25rem] xl:text-[4.5rem] leading-[1.03] tracking-normal font-normal mb-6 max-w-2xl text-balance"
            >
              Timeless wisdom for the modern plate.
            </motion.h1>

            <motion.p
              variants={heroVariants}
              className="text-base md:text-lg text-text-muted max-w-xl leading-relaxed mb-8 text-pretty"
            >
              More than a tracker, {siteConfig.name} is a mindful companion for your holistic health. We bridge ancient wisdom with gentle intelligence to help you align what you eat with how you feel.
            </motion.p>

            <motion.div variants={heroVariants} className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
              <GooglePlayBadge variant="pre-register" className="-ml-3.5" />

              <Link
                href="#get-app"
                className="group inline-flex items-center gap-2.5 rounded-full border border-border/70 bg-transparent hover:bg-surface-hi/60 text-text-muted hover:text-text-main h-12 pl-4 pr-1.5 text-sm font-medium transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
              >
                <span>Open Testing &amp; Details</span>
                <span className="w-8 h-8 rounded-full bg-foreground/[0.04] dark:bg-white/[0.08] flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                  <ArrowUpRight className="size-3.5 text-current" strokeWidth={1.35} />
                </span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Double-Bezel Hardware Frame for App Screen */}
          <motion.div
            initial={false}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: FLUID_EASE }}
            className="relative w-full max-w-[21rem] sm:max-w-[23rem] lg:w-[34%] lg:translate-y-2"
          >
            <div className="rounded-[2.5rem] bg-foreground/[0.03] dark:bg-white/[0.04] p-2 ring-1 ring-border/45">
              <div className="relative aspect-[1446/1985] w-full rounded-[calc(2.5rem-0.5rem)] overflow-hidden border border-border/85 bg-surface shadow-[inset_0_1px_1px_rgba(255,255,255,0.65)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]">
                <Image
                  src="/images/app/home-screen.webp"
                  alt="Annura AI mindful meal tracking app interface displaying daily health score and meal log"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, (max-width: 1200px) 34vw, 420px"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[115%] bg-primary/10 blur-[110px] -z-10 rounded-full"
            />
          </motion.div>
          </div>
        </section>

        {/* Value & Capability Highlights (Infinite Marquee) */}
        <section
          aria-label="Capabilities"
          className="relative py-14 border-y border-border/70 bg-surface-hi/15 overflow-hidden flex flex-col items-center"
        >
          <div className="w-full relative flex overflow-hidden">
            <div className="animate-annura-marquee flex gap-5 items-center whitespace-nowrap pl-6 min-w-max">
              {[...Array(4)].map((_, index) => (
                <React.Fragment key={index}>
                  {brandHighlights.map((item, i) => (
                    <div
                      key={`${index}-${i}`}
                      className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-surface/95 ring-1 ring-border/70"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="font-sans font-medium text-text-main text-sm">{item.label}</span>
                      <span className="text-[10px] uppercase font-medium tracking-[0.18em] text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
                        {item.tag}
                      </span>
                    </div>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* Mindful Philosophy & Rituals (Scrubbing Text Reveals) */}
        <section
          id="philosophy"
          aria-label="Mindful Philosophy"
          className="py-28 md:py-40 px-4 sm:px-6 max-w-5xl mx-auto flex flex-col items-center gap-24 md:gap-36"
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-medium uppercase tracking-[0.2em]">
            Mindful Philosophy
          </div>
          <h2 className="sr-only">Mindful Nutrition Philosophy &amp; Rituals</h2>
          {workflowSteps.map((step, idx) => (
            <ScrubText key={idx}>
              {step.prefix}{' '}
              <span className={idx === 0 ? 'text-primary' : idx === 1 ? 'text-warning-text' : 'text-slate'}>
                {step.highlight}
              </span>
            </ScrubText>
          ))}
        </section>

        {/* Core App Features (Skiper16 Stacked Sticky Cards) */}
        <section id="features" aria-label="Core App Features" className="border-t border-border/60">
          <Skiper16 />
        </section>

        {/* Brand Pillars & Guiding Principles (Asymmetrical Bento Grid) */}
        <section
          id="pillars"
          aria-label="Brand Pillars"
          className="py-28 md:py-40 px-4 sm:px-6 lg:px-12 bg-surface-hi/30 border-y border-border/60"
        >
          <div className="max-w-7xl mx-auto">
            <div className="mb-16 max-w-3xl">
              <div className="inline-flex items-center px-3 py-1 mb-5 rounded-full bg-primary/10 text-primary text-[10px] font-medium uppercase tracking-[0.2em]">
                Guiding Pillars
              </div>
              <h2 className="font-heading text-4xl md:text-5xl leading-[1.08] font-normal tracking-normal text-balance">
                Designed for a life of balance, not a life of tracking.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[minmax(24rem,auto)] gap-6">
              {/* Pillar 1: Span 7 */}
              <div className="pillar-reveal col-span-1 md:col-span-7">
                <AnnuraAuraCard
                  doubleBezel
                  shellClassName="h-full"
                  className="h-full min-h-[24rem] group p-8 sm:p-10 flex flex-col justify-between overflow-hidden relative"
                >
                  <div className="relative z-10 max-w-sm">
                    <h3 className="text-xl font-sans font-medium tracking-tight mb-3">{features[0].title}</h3>
                    <p className="text-text-muted text-sm sm:text-base leading-relaxed text-pretty">
                      {features[0].description}
                    </p>
                  </div>
                  <div className="relative md:absolute md:right-0 md:bottom-0 mt-8 md:mt-0 w-full md:w-[58%] h-56 md:h-[78%] md:translate-x-10 md:translate-y-10 rounded-2xl md:rounded-tl-2xl overflow-hidden border border-border/80 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.03] md:group-hover:-translate-y-2 md:group-hover:-translate-x-2">
                    <Image
                      src={features[0].image || '/images/app/featured-graphic.webp'}
                      alt={features[0].imageAlt || 'App interface'}
                      fill
                      sizes="(max-width: 768px) 90vw, (max-width: 1200px) 55vw, 680px"
                      className="object-cover object-left-top"
                    />
                  </div>
                </AnnuraAuraCard>
              </div>

              {/* Pillar 2: Span 5 */}
              <div className="pillar-reveal col-span-1 md:col-span-5">
                <AnnuraAuraCard
                  doubleBezel
                  shellClassName="h-full"
                  className="h-full min-h-[24rem] group border-primary/20 bg-primary/[0.08] p-8 sm:p-10 flex flex-col justify-between overflow-hidden relative"
                >
                  <span className="inline-flex w-max items-center px-3 py-1 rounded-full bg-primary/15 text-primary text-[10px] font-medium uppercase tracking-[0.2em]">
                    Open Food Facts
                  </span>
                  <div className="relative z-10 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-1">
                    <h3 className="text-xl font-sans font-medium tracking-tight mb-3 text-text-main">
                      {features[1].title}
                    </h3>
                    <p className="text-primary dark:text-primary-soft text-sm sm:text-base leading-relaxed text-pretty">
                      {features[1].description}
                    </p>
                  </div>
                </AnnuraAuraCard>
              </div>

              {/* Pillar 3: Span 5 */}
              <div className="pillar-reveal col-span-1 md:col-span-5">
                <AnnuraAuraCard
                  doubleBezel
                  shellClassName="h-full"
                  className="h-full min-h-[24rem] group p-0 overflow-hidden relative"
                >
                  <Image
                    src={features[2].image || '/images/app/sync-guidance.webp'}
                    alt={features[2].imageAlt || 'AI Guidance'}
                    fill
                    sizes="(max-width: 768px) 90vw, (max-width: 1200px) 40vw, 480px"
                    className="object-cover grayscale opacity-80 transition-transform duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                  />
                  <div className="relative z-10 h-full bg-gradient-to-t from-background via-background/75 to-transparent p-8 sm:p-10 flex flex-col justify-end">
                    <h3 className="text-xl font-sans font-medium tracking-tight mb-2.5">{features[2].title}</h3>
                    <p className="text-text-muted text-sm sm:text-base leading-relaxed text-pretty">
                      {features[2].description}
                    </p>
                  </div>
                </AnnuraAuraCard>
              </div>

              {/* Pillar 4: Span 7 */}
              <div className="pillar-reveal col-span-1 md:col-span-7">
                <AnnuraAuraCard
                  doubleBezel
                  shellClassName="h-full"
                  className="h-full min-h-[24rem] group p-8 sm:p-10 flex flex-col md:flex-row items-center gap-8 overflow-hidden relative"
                >
                  <div className="flex-1 relative z-10">
                    <h3 className="text-xl font-sans font-medium tracking-tight mb-3">{features[3].title}</h3>
                    <p className="text-text-muted text-sm sm:text-base leading-relaxed text-pretty">
                      {features[3].description.replace('EatRight', siteConfig.name)}
                    </p>
                  </div>
                  <div className="w-full md:w-[46%] aspect-square relative rounded-2xl overflow-hidden border border-border/80 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.03]">
                    <Image
                      src={features[3].image || '/images/app/privacy-sanctuary.webp'}
                      alt={features[3].imageAlt || 'Privacy'}
                      fill
                      sizes="(max-width: 768px) 90vw, (max-width: 1200px) 40vw, 460px"
                      className="object-cover opacity-90"
                    />
                  </div>
                </AnnuraAuraCard>
              </div>
            </div>
          </div>
        </section>

        {/* Side-by-Side FAQ Section */}
        <section id="faq" className="py-28 md:py-40 bg-surface-muted border-b border-border/60">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center px-3 py-1 mb-5 rounded-full bg-primary/10 text-primary text-[10px] font-medium uppercase tracking-[0.2em]">
                Questions &amp; Answers
              </div>
              <h2 className="font-heading text-4xl md:text-5xl leading-[1.12] font-normal tracking-normal mb-5">
                Frequently asked questions
              </h2>
              <p className="text-text-muted text-base text-balance leading-relaxed">
                Everything you need to know about the pre-registration &amp; open testing phase and how{' '}
                {siteConfig.name} handles your data.
              </p>
            </div>
            <div className="lg:col-span-7 flex flex-col">
              {faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                const panelId = `faq-panel-${index}`;
                return (
                  <div
                    key={index}
                    className="border-b border-border/60 first:pt-0 last:border-0"
                  >
                    <h3 className="m-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        className={`w-full ${
                          index === 0 ? 'pt-0 pb-6' : 'py-6'
                        } flex items-center justify-between gap-6 text-left group cursor-pointer`}
                      >
                        <span className="text-base font-sans font-medium tracking-normal text-text-main group-hover:text-primary transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]">
                          {faq.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className="relative size-7 rounded-full ring-1 ring-border/70 flex items-center justify-center shrink-0 text-text-muted group-hover:text-primary group-hover:ring-primary/40 transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                        >
                          <span className="absolute h-[1.25px] w-3 bg-current rounded-full" />
                          <span
                            className={`absolute h-3 w-[1.25px] bg-current rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                              isOpen ? 'rotate-90 scale-y-0' : 'rotate-0 scale-y-100'
                            }`}
                          />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      className={`grid transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                        isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-text-muted text-sm sm:text-base leading-relaxed text-pretty">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Action / Pre-Registration & Open Testing */}
        <section id="get-app" className="py-28 md:py-40 px-4 sm:px-6 relative overflow-hidden flex flex-col items-center">
          {/* Support anchor for previous invite links */}
          <span id="invite" className="absolute -top-24 pointer-events-none" aria-hidden="true" />
          <div className="absolute inset-0 bg-surface-hi/30 -z-10" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-[150%] bg-[radial-gradient(ellipse_at_center,hsl(var(--sage)/0.12),transparent_70%)] -z-10 pointer-events-none" />

          <div className="max-w-6xl w-full mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-primary/10 text-primary text-[10px] font-medium tracking-[0.2em] uppercase">
              <Sparkles className="w-3.5 h-3.5" strokeWidth={1.25} />
              <span>Now Live on Google Play</span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-normal tracking-normal mb-5 leading-[1.08] text-balance text-center">
              Pre-Register on Google Play.
            </h2>
            <p className="text-base md:text-lg text-text-muted mb-16 text-balance max-w-2xl text-center leading-relaxed">
              Pre-register to have {siteConfig.name} install automatically at launch—or opt in to Open Testing if you want early access to the Android build today.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full max-w-5xl">
              {/* Card 1: Google Play Direct Access (Double-Bezel) */}
              <div className="lg:col-span-7">
                <AnnuraAuraCard
                  doubleBezel
                  shellClassName="h-full"
                  className="h-full p-8 sm:p-10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-7 gap-3 flex-wrap">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-medium uppercase tracking-[0.18em]">
                        <Smartphone className="w-3.5 h-3.5" strokeWidth={1.25} />
                        <span>Android Pre-Registration</span>
                      </div>
                      <span className="text-[11px] font-medium text-text-muted uppercase tracking-[0.16em]">
                        7-Day Free Trial
                      </span>
                    </div>

                    <h3 className="font-sans text-xl font-medium tracking-tight mb-3 text-text-main">
                      Pre-Register on Google Play
                    </h3>
                    <p className="text-text-muted text-base leading-relaxed mb-7">
                      Pre-register to have {siteConfig.name} automatically install upon official release. Want to try it early? Open testing is also available on Google Play.
                    </p>

                    <ul className="space-y-3.5 mb-8 text-sm text-text-main">
                      <li className="flex items-center gap-3">
                        <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" strokeWidth={1.5} />
                        </span>
                        <span>Instant AI Vision meal &amp; macro breakdown</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" strokeWidth={1.5} />
                        </span>
                        <span>Barcode food purity &amp; harmful additive alerts</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" strokeWidth={1.5} />
                        </span>
                        <span>Intermittent fasting timers &amp; mindful daily health score</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" strokeWidth={1.5} />
                        </span>
                        <span>Ad-free with zero data selling: 7 days free, then a paid plan</span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-3 pt-6 border-t border-border/60">
                    <GooglePlayBadge variant="pre-register" className="-ml-3.5 sm:ml-0" />
                    {siteConfig.links.openTestingOptIn && (
                      <a
                        href={siteConfig.links.openTestingOptIn}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-surface-hi/60 hover:bg-surface-hi pl-4 pr-1.5 py-1.5 text-xs font-medium text-text-main transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] sm:ml-auto active:scale-[0.98]"
                      >
                        <span>Web Testing Opt-In</span>
                        <span className="w-6 h-6 rounded-full bg-foreground/[0.06] dark:bg-white/10 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                          <ArrowUpRight className="w-3 h-3" strokeWidth={1.35} />
                        </span>
                      </a>
                    )}
                  </div>
                </AnnuraAuraCard>
              </div>

              {/* Card 2: iOS Waitlist & Release Alerts (Double-Bezel) */}
              <div className="lg:col-span-5">
                <AnnuraAuraCard
                  doubleBezel
                  shellClassName="h-full"
                  className="h-full p-8 sm:p-10 flex flex-col justify-between"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 mb-7 rounded-full bg-surface-hi border border-border/60 text-text-main/80 text-[10px] font-medium uppercase tracking-[0.18em]">
                      <Bell className="w-3.5 h-3.5 text-primary" strokeWidth={1.25} />
                      <span>Stay In The Loop</span>
                    </div>

                    <h3 className="font-sans text-xl font-medium tracking-tight mb-3 text-text-main">
                      iOS &amp; Launch Alerts
                    </h3>
                    <p className="text-text-muted text-sm leading-relaxed mb-6">
                      Waiting for an iOS version, or want major announcements and feature updates sent straight to your
                      inbox?
                    </p>

                    <WaitlistForm />
                  </div>
                </AnnuraAuraCard>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-16 border-t border-border px-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col items-center md:items-start gap-2">
              <Link href="/" className="font-sans font-medium tracking-tight text-lg">
                {siteConfig.name.substring(0, 3)}
                <span className="text-primary">{siteConfig.name.substring(3)}</span>
              </Link>
              <p className="text-sm font-medium text-text-muted">{siteConfig.tagLine}</p>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm font-medium text-text-muted">
              {footerLinks.map((link) => (
                <Link000
                  key={link.label}
                  href={link.href}
                  className="hover:text-primary transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                >
                  {link.label}
                </Link000>
              ))}
              <button
                type="button"
                onClick={openConsentBanner}
                className="hover:text-primary transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
              >
                Cookie settings
              </button>
            </div>
            <p className="text-sm text-text-muted">© {new Date().getFullYear()} {siteConfig.name}</p>
          </div>
          <p className="max-w-7xl mx-auto mt-8 pt-6 border-t border-border/50 text-xs text-text-muted leading-relaxed text-center md:text-left">
            {googleApiNotice}
          </p>
        </footer>
      </main>
    </ReactLenis>
  );
}
