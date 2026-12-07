'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnnuraAuraCard } from '@/components/annura-aura-card';
import { TRIAL_POLICY, TRIAL_STEPS } from '@/data/subscriptions';

const FLUID_EASE = [0.32, 0.72, 0, 1] as const;

const panelVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 24 : -24,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.45, ease: FLUID_EASE },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -24 : 24,
    opacity: 0,
    transition: { duration: 0.25, ease: FLUID_EASE },
  }),
};

export function TrialStepper() {
  const [activeStep, setActiveStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [userInteracted, setUserInteracted] = useState(false);

  useEffect(() => {
    if (userInteracted) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveStep((prev) => (prev + 1) % TRIAL_STEPS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [userInteracted]);

  const goToStep = (nextIndex: number) => {
    setUserInteracted(true);
    if (nextIndex === activeStep) return;
    setDirection(nextIndex > activeStep ? 1 : -1);
    setActiveStep(nextIndex);
  };

  const current = TRIAL_STEPS[activeStep];
  const progressRatio = activeStep / (TRIAL_STEPS.length - 1);

  return (
    <AnnuraAuraCard doubleBezel className="p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center px-3 py-1 mb-3 rounded-full bg-primary/10 text-primary text-[10px] font-medium uppercase tracking-[0.2em]">
            How the {TRIAL_POLICY.days}-day trial works
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-normal tracking-normal text-text-main">
            Three clear steps, zero surprises.
          </h2>
        </div>
        <span className="text-xs text-text-muted tabular-nums">
          Step {current.step} / 0{TRIAL_STEPS.length}
        </span>
      </div>

      {/* Animated Progress Connector + Step Nodes */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="hidden sm:block absolute top-7 left-[16.67%] right-[16.67%] h-px bg-border/70 overflow-hidden"
        >
          <motion.div
            animate={{ scaleX: progressRatio }}
            transition={{ duration: 0.55, ease: FLUID_EASE }}
            style={{ originX: 0 }}
            className="h-full w-full bg-primary"
          />
        </div>

        <div
          role="tablist"
          aria-label="Trial timeline steps"
          className="relative grid grid-cols-1 sm:grid-cols-3 gap-2.5"
        >
          {TRIAL_STEPS.map((item, idx) => {
            const isActive = idx === activeStep;
            const isCompleted = idx < activeStep;
            return (
              <button
                key={item.step}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`trial-step-panel-${item.step}`}
                onClick={() => goToStep(idx)}
                className="group relative text-left rounded-2xl p-4 transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer border border-border/60 bg-background/60 hover:bg-surface-hi/40"
              >
                {isActive && (
                  <motion.span
                    layoutId="trial-step-active-bg"
                    transition={{ duration: 0.45, ease: FLUID_EASE }}
                    className="absolute inset-0 rounded-2xl bg-surface-hi/85 ring-1 ring-primary/40"
                  />
                )}

                <div className="relative z-10 flex items-center justify-between gap-2 mb-2.5">
                  <motion.span
                    animate={{ scale: isActive ? 1.06 : 1 }}
                    transition={{ duration: 0.35, ease: FLUID_EASE }}
                    className={`inline-flex items-center justify-center size-6 rounded-full text-[11px] font-medium tabular-nums transition-colors duration-300 ${
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : isCompleted
                          ? 'bg-primary/15 text-primary'
                          : 'bg-surface-hi text-text-muted'
                    }`}
                  >
                    {isCompleted ? <Check className="size-3" strokeWidth={1.75} /> : item.step}
                  </motion.span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-text-muted">
                    {item.timeframe}
                  </span>
                </div>
                <p className="relative z-10 font-sans text-sm font-medium text-text-main leading-snug">
                  {item.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Directional Sliding Step Detail */}
      <div className="rounded-2xl border border-border/70 bg-background/50 p-5 sm:p-6 overflow-hidden">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={current.step}
            role="tabpanel"
            id={`trial-step-panel-${current.step}`}
            custom={direction}
            variants={panelVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="space-y-2"
          >
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
              {current.timeframe} · {current.title}
            </p>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed text-pretty">{current.detail}</p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-5 pt-4 border-t border-border/50 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {TRIAL_STEPS.map((item, idx) => (
              <span
                key={item.step}
                className={`h-1 rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  idx === activeStep ? 'w-6 bg-primary' : 'w-1.5 bg-border'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToStep((activeStep - 1 + TRIAL_STEPS.length) % TRIAL_STEPS.length)}
              aria-label="Previous trial step"
              className="size-8 rounded-full border border-border/70 bg-surface hover:bg-surface-hi text-text-main inline-flex items-center justify-center transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer"
            >
              <ChevronLeft className="size-3.5" strokeWidth={1.35} />
            </button>
            <button
              type="button"
              onClick={() => goToStep((activeStep + 1) % TRIAL_STEPS.length)}
              aria-label="Next trial step"
              className="size-8 rounded-full border border-border/70 bg-surface hover:bg-surface-hi text-text-main inline-flex items-center justify-center transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer"
            >
              <ChevronRight className="size-3.5" strokeWidth={1.35} />
            </button>
          </div>
        </div>
      </div>
    </AnnuraAuraCard>
  );
}
