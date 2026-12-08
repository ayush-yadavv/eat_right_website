export type ComparisonCell = {
  v: 'yes' | 'no' | 'partial' | 'text';
  t?: string;
};

export interface SubscriptionPlan {
  id: 'pro' | 'core';
  name: string;
  badge: string;
  summary: string;
  highlights: { text: string; included: boolean }[];
  footnote: string;
  quotas: {
    photoScansPerDay: number;
    chatMessagesPerDay: number;
    pantryRecipes: boolean;
    hasTrial: boolean;
  };
}

export interface FeatureComparisonRow {
  label: string;
  note?: string;
  pro: ComparisonCell;
  core: ComparisonCell;
}

export interface PricingFaqItem {
  question: string;
  answer: string;
}

/**
 * Single source of truth for Annura AI subscription plans, trial limits,
 * and feature comparisons.
 *
 * Quotas mirror `eat_right_backend/app/core/entitlement_config.py` and
 * `app/dependencies.py` TierQuotas.
 */
export const TRIAL_POLICY = {
  days: 7,
  dailyPhotoScans: 4,
  totalPhotoScansCap: 20,
  reminderDays: [4, 6],
} as const;

export interface TrialStep {
  step: string;
  timeframe: string;
  title: string;
  detail: string;
}

export const TRIAL_STEPS: TrialStep[] = [
  {
    step: '01',
    timeframe: 'Day 1',
    title: `Full ${'Mindful Pro'} access`,
    detail: `Starts the moment you set up Google Play auto-pay upfront ($0 charged on Day 1): up to ${TRIAL_POLICY.dailyPhotoScans} AI photo scans per day (${TRIAL_POLICY.totalPhotoScansCap} total across the trial), plus unlimited barcode scans, manual logging, fasting timers, meal plans, and 50 AI chat messages a day.`,
  },
  {
    step: '02',
    timeframe: `Days 2–${TRIAL_POLICY.days - 2}`,
    title: 'Test it in your real routine',
    detail: `No mid-week paywalls or feature teasers. The ${TRIAL_POLICY.totalPhotoScansCap}-scan cap exists solely as an honest AI inference cost guard while you decide if Annura fits your daily rhythm.`,
  },
  {
    step: '03',
    timeframe: `Days ${TRIAL_POLICY.reminderDays.join(' & ')}`,
    title: 'Reminders before any charge',
    detail: `We send you an email and push notification on Day ${TRIAL_POLICY.reminderDays[0]} and Day ${TRIAL_POLICY.reminderDays[1]} before the trial ends so you never face an unexpected charge. You can cancel anytime from Google Play before renewal.`,
  },
  {
    step: '04',
    timeframe: `Day ${TRIAL_POLICY.days}+`,
    title: 'Choose a plan or stay read-only',
    detail:
      'Continue with Mindful Pro or Mindful Core at the exact local price shown on Google Play, or stay read-only. Your history stays visible and you can export a PDF report + JSON archive within 48 hours.',
  },
];

export const SUBSCRIPTION_PLANS: Record<'pro' | 'core', SubscriptionPlan> = {
  pro: {
    id: 'pro',
    name: 'Mindful Pro',
    badge: 'Start here',
    summary:
      'The full experience: 10 photo scans a day, which comfortably covers three meals plus snacks with room to re-scan a plate you corrected.',
    highlights: [
      { text: '10 AI photo scans per day', included: true },
      { text: 'Pantry recipe generation from what you already have', included: true },
      { text: '50 AI companion chat messages per day', included: true },
      { text: `Barcode scanning, fasting timers & ${TRIAL_POLICY.days}-day free trial`, included: true },
    ],
    footnote: 'Requires upfront Google Play auto-pay setup. Priced in your local currency.',
    quotas: {
      photoScansPerDay: 10,
      chatMessagesPerDay: 50,
      pantryRecipes: true,
      hasTrial: true,
    },
  },
  core: {
    id: 'core',
    name: 'Mindful Core',
    badge: 'Lighter plan',
    summary:
      'For people who mostly want the fasting timer, the additive scanner, and a manual food diary, with one photo scan a day as a bonus.',
    highlights: [
      { text: '1 AI photo scan per day', included: true },
      { text: 'Barcode scanning, manual logging & fasting timers', included: true },
      { text: 'Same 50 AI companion chat messages per day as Mindful Pro', included: true },
      { text: 'No pantry recipe generation', included: false },
    ],
    footnote: 'Requires upfront Google Play auto-pay setup. Priced in your local currency. No trial on this plan.',
    quotas: {
      photoScansPerDay: 1,
      chatMessagesPerDay: 50,
      pantryRecipes: false,
      hasTrial: false,
    },
  },
};

export const SUBSCRIPTION_PLANS_LIST: SubscriptionPlan[] = [
  SUBSCRIPTION_PLANS.pro,
  SUBSCRIPTION_PLANS.core,
];

export const FEATURE_COMPARISON_ROWS: FeatureComparisonRow[] = [
  {
    label: 'AI photo meal scanning',
    note: 'The scan allowance resets daily at local midnight.',
    pro: { v: 'text', t: `${SUBSCRIPTION_PLANS.pro.quotas.photoScansPerDay} per day` },
    core: { v: 'text', t: `${SUBSCRIPTION_PLANS.core.quotas.photoScansPerDay} per day` },
  },
  {
    label: 'AI companion chat',
    note: 'Fair-use ceiling on every active plan, to keep inference costs survivable.',
    pro: { v: 'text', t: `${SUBSCRIPTION_PLANS.pro.quotas.chatMessagesPerDay} messages / day` },
    core: { v: 'text', t: `${SUBSCRIPTION_PLANS.core.quotas.chatMessagesPerDay} messages / day` },
  },
  {
    label: 'Barcode scanning & additive flags',
    note: 'Does not consume your photo-scan allowance. Rate-limited to prevent abuse, not to sell an upgrade.',
    pro: { v: 'yes' },
    core: { v: 'yes' },
  },
  {
    label: 'Manual meal, water & macro logging',
    pro: { v: 'yes' },
    core: { v: 'yes' },
  },
  {
    label: 'Intermittent fasting timers',
    note: 'Capped at 18:6 by design. Longer fasts are refused, not upsold.',
    pro: { v: 'yes' },
    core: { v: 'yes' },
  },
  {
    label: 'Post-meal check-ins & trigger correlation',
    pro: { v: 'yes' },
    core: { v: 'yes' },
  },
  {
    label: 'Weekly meal plans & recipes',
    pro: { v: 'yes' },
    core: { v: 'yes' },
  },
  {
    label: 'Pantry recipe generation from what you already have',
    note: `The only feature gated to ${SUBSCRIPTION_PLANS.pro.name} specifically.`,
    pro: { v: 'yes' },
    core: { v: 'no' },
  },
  {
    label: 'Health Connect sync & daily health score',
    pro: { v: 'yes' },
    core: { v: 'yes' },
  },
  {
    label: 'Full history, trends & data export',
    note: 'Request from Settings. Delivered by email within 48 hours as a PDF report plus a machine-readable JSON archive.',
    pro: { v: 'yes' },
    core: { v: 'yes' },
  },
  {
    label: 'Ads',
    pro: { v: 'text', t: 'None, ever' },
    core: { v: 'text', t: 'None, ever' },
  },
];

export const PRICING_FAQS: PricingFaqItem[] = [
  {
    question: 'How much does it cost?',
    answer:
      'The exact amount is shown on Google Play before you subscribe, in your local currency. We deliberately do not print a price on this website: pricing is set per region in Play Console, and a number here would go stale the moment a regional price changed. You will always see the real figure at the point of purchase, and nowhere else.',
  },
  {
    question: 'What does the free trial actually include?',
    answer: `Every new account gets ${TRIAL_POLICY.days} days of full ${SUBSCRIPTION_PLANS.pro.name} access at no cost ($0 charged on Day 1), up to ${TRIAL_POLICY.dailyPhotoScans} photo scans per day, with a hard ceiling of ${TRIAL_POLICY.totalPhotoScansCap} photo scans across the whole trial. Starting the trial requires an upfront Google Play auto-pay setup, and we send you email and push reminders on Day ${TRIAL_POLICY.reminderDays[0]} and Day ${TRIAL_POLICY.reminderDays[1]} before renewal. Barcode scanning, manual logging, fasting timers, meal plans, and chat all work normally during the trial.`,
  },
  {
    question: 'Why is there a lifetime cap on trial scans?',
    answer: `Because every scan costs us real money to run. ${TRIAL_POLICY.totalPhotoScansCap} scans is enough to log your meals properly for the days the trial covers. It is an honest AI inference cost guard; if you want up to ${SUBSCRIPTION_PLANS.pro.quotas.photoScansPerDay} scans a day, ${SUBSCRIPTION_PLANS.pro.name} is built for that.`,
  },
  {
    question: 'What happens when the trial ends and I do not subscribe?',
    answer:
      'Your account becomes read-only. Your history, photos, and trends stay visible for as long as you keep the account, and you can still request a complete copy of everything. Exports are emailed to your registered address within 48 hours, as a PDF report plus a JSON archive. What stops is new logging, scanning, and chat. We do not delete your data and we do not hold it hostage; we just stop doing the expensive part for free.',
  },
  {
    question: 'Can I cancel?',
    answer:
      'Yes, at any time, from Google Play subscriptions on your device. Cancelling stops the next charge. If you cancel mid-period you keep access until the period you already paid for ends, then the account moves to read-only.',
  },
  {
    question: 'Is there a permanent free tier?',
    answer:
      'No, and we would rather say so here than let you find out at a paywall. Annura is ad-free and funded entirely by subscriptions. A permanent free tier would mean either ads or selling data, and we are not willing to do either.',
  },
  {
    question: 'Do you offer refunds?',
    answer:
      'Refunds are handled by Google Play under their standard policy. If something went wrong that Play will not cover, contact us directly and we will look at it honestly.',
  },
];
