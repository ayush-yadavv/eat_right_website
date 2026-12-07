'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Minus, ShieldCheck } from 'lucide-react';
import { AnnuraAuraCard } from '@/components/annura-aura-card';

const FLUID_EASE = [0.32, 0.72, 0, 1] as const;

interface PlanOption {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  summary: string;
  highlights: { text: string; included: boolean }[];
  footnote: string;
}

const PLANS: PlanOption[] = [
  {
    id: 'pro',
    tabLabel: 'Mindful Pro',
    badge: 'Start here',
    title: 'Mindful Pro',
    summary:
      'The full experience: 10 photo scans a day, which comfortably covers three meals plus snacks with room to re-scan a plate you corrected.',
    highlights: [
      { text: '10 AI photo scans per day', included: true },
      { text: 'Pantry recipe generation from what you already have', included: true },
      { text: '50 AI companion chat messages per day', included: true },
      { text: 'Barcode scanning, fasting timers & 7-day free trial', included: true },
    ],
    footnote: 'Priced on Google Play in your local currency.',
  },
  {
    id: 'core',
    tabLabel: 'Mindful Core',
    badge: 'Lighter plan',
    title: 'Mindful Core',
    summary:
      'For people who mostly want the fasting timer, the additive scanner, and a manual food diary, with one photo scan a day as a bonus.',
    highlights: [
      { text: '1 AI photo scan per day', included: true },
      { text: 'Barcode scanning, manual logging & fasting timers', included: true },
      { text: 'Same 50 AI companion chat messages per day as Pro', included: true },
      { text: 'No pantry recipe generation', included: false },
    ],
    footnote: 'Priced on Google Play in your local currency.',
  },
  {
    id: 'alumni',
    tabLabel: 'Alumni (Read-Only)',
    badge: 'If you cancel',
    title: 'Alumni Read-Only Access',
    summary:
      'If you choose not to subscribe after your 7-day trial—or cancel later—your account is never locked out of your own records.',
    highlights: [
      { text: 'Full meal, macro & fasting history stays visible', included: true },
      { text: 'Full data export emailed within 48 hours (PDF + JSON)', included: true },
      { text: 'Zero ads and zero data selling, even without a plan', included: true },
      { text: 'New AI scans, chat & new logs paused until resubscribing', included: false },
    ],
    footnote: 'No forced lock-in. Your personal health data stays yours.',
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 28 : -28,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.45, ease: FLUID_EASE },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -28 : 28,
    opacity: 0,
    transition: { duration: 0.3, ease: FLUID_EASE },
  }),
};

export function PlanComparisonPreview() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const selectTab = (nextIndex: number) => {
    if (nextIndex === selectedIndex) return;
    setDirection(nextIndex > selectedIndex ? 1 : -1);
    setSelectedIndex(nextIndex);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectTab((selectedIndex + 1) % PLANS.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectTab((selectedIndex - 1 + PLANS.length) % PLANS.length);
    }
  };

  const activePlan = PLANS[selectedIndex];

  return (
    <div className="space-y-5">
      {/* Direction-Aware Tonal Tab Track */}
      <div
        role="tablist"
        aria-label="Compare Annura AI plans"
        onKeyDown={handleKeyDown}
        className="inline-flex flex-wrap items-center gap-1 rounded-full bg-surface-hi p-1 ring-1 ring-border/60"
      >
        {PLANS.map((plan, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={plan.id}
              role="tab"
              type="button"
              id={`plan-tab-${plan.id}`}
              aria-selected={isSelected}
              aria-controls={`plan-panel-${plan.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectTab(idx)}
              className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer ${
                isSelected ? 'text-text-main' : 'text-text-muted hover:text-text-main'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="pricing-plan-pill"
                  transition={{ duration: 0.45, ease: FLUID_EASE }}
                  className="absolute inset-0 rounded-full bg-surface ring-1 ring-border/70"
                />
              )}
              <span className="relative z-10">{plan.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Direction-Aware Preview Panel */}
      <AnnuraAuraCard doubleBezel className="p-6 sm:p-8 overflow-hidden">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={activePlan.id}
            role="tabpanel"
            id={`plan-panel-${activePlan.id}`}
            aria-labelledby={`plan-tab-${activePlan.id}`}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="flex flex-col gap-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-hi text-text-main/80 text-[10px] font-medium uppercase tracking-[0.18em]">
                {activePlan.id === 'pro' && <ShieldCheck className="w-3.5 h-3.5 text-primary" strokeWidth={1.35} />}
                <span>{activePlan.badge}</span>
              </div>
              <span className="text-xs text-text-muted tabular-nums">
                0{selectedIndex + 1} / 0{PLANS.length}
              </span>
            </div>

            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-normal tracking-normal text-text-main mb-2">
                {activePlan.title}
              </h2>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-2xl text-pretty">
                {activePlan.summary}
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {activePlan.highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm">
                  {item.included ? (
                    <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" strokeWidth={1.5} />
                    </span>
                  ) : (
                    <span className="w-5 h-5 rounded-full bg-surface-hi text-warning-text flex items-center justify-center shrink-0 mt-0.5">
                      <Minus className="w-3 h-3" strokeWidth={1.5} />
                    </span>
                  )}
                  <span className={item.included ? 'text-text-main' : 'text-text-muted'}>{item.text}</span>
                </li>
              ))}
            </ul>

            <p className="text-xs text-text-muted border-t border-border/60 pt-4">{activePlan.footnote}</p>
          </motion.div>
        </AnimatePresence>
      </AnnuraAuraCard>
    </div>
  );
}
