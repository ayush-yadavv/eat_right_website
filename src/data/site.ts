import { SUBSCRIPTION_PLANS, TRIAL_POLICY } from '@/data/subscriptions';

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const environment = process.env.APP_ENV?.trim().toLowerCase();
const defaultSiteUrl = environment === 'stage' || environment === 'staging'
  ? 'https://stage.annura.life'
  : 'https://annura.life';
const siteUrl = (configuredSiteUrl || defaultSiteUrl).replace(/\/+$/, '');

export const siteConfig = {
  name: 'Annura AI',
  tagLine: 'Every bite, understood.',
  description: 'Annura AI is a mindful nutrition companion and calorie tracker. Snap meal photos for instant AI macros, sync fasting routines, and connect Google Health Connect.',
  logo: '/images/logo/annura-icon.svg',
  url: siteUrl,
  ogImage: `${siteUrl}/og-image.webp`,
  contact: {
    // One address for everything: refunds, arbitration notice, privacy, and
    // support all route here. A second `supportEmail` field existed briefly and
    // was always identical to this one, so it was removed rather than kept as a
    // field that could silently drift out of sync.
    email: 'play.ay11@gmail.com',
  },
  links: {
    playStore: 'https://play.google.com/store/apps/details?id=com.annura.ai',
    openTestingOptIn: 'https://play.google.com/apps/testing/com.annura.ai',
  },
}

export type SiteConfig = typeof siteConfig

export const brandHighlights = [
  { label: "AI Vision Meal Recognition", tag: "Instant Macros" },
  { label: "Food Purity & Additive Alerts", tag: "Open Food Facts" },
  { label: "Intermittent Fasting Timers", tag: "Circadian Rhythm" },
  { label: "Empathetic AI Nutritionist", tag: "24/7 Coaching" },
  { label: "Mindful Daily Health Score", tag: "Holistic Habits" },
  { label: "100% Ad-Free Private Vault", tag: "Zero Data Selling" },
  { label: "Google Health Connect", tag: "Wearable Sync" },
]

export const faqs = [
  {
    question: "How do I pre-register or join Open Testing?",
    answer: "Annura AI has entered Google Play Pre-Registration and Open Testing! You can pre-register or opt in directly via the Google Play Store to install and experience the app early on your Android device."
  },
  {
    question: "Is the app available on iOS?",
    answer: "Not yet. Annura AI is Android-only today, available through Google Play Pre-Registration and Open Testing. An iOS version is planned but has no release date yet; add your email below and we will tell you when there is one."
  },
  {
    question: "Is my health data private?",
    answer: "Absolutely. We believe your health data is yours. We never sell your information to third parties, and your data is stored securely using industry best practices."
  },
  {
    question: "How much does Annura AI cost?",
    answer: `Annura AI is a paid app with a ${TRIAL_POLICY.days}-day free trial. Every new account gets full ${SUBSCRIPTION_PLANS.pro.name} access free for ${TRIAL_POLICY.days} days; after that it renews as a paid subscription unless you cancel. There's also a lighter ${SUBSCRIPTION_PLANS.core.name} plan, and both are priced on Google Play, where you'll see the exact amount in your local currency before you subscribe. We're ad-free and funded entirely by subscriptions, which is why there's no permanent free tier. If you choose not to subscribe, your account becomes read-only: your history stays visible, and you can still request a full copy of your data. Exports are emailed to your registered address within 48 hours, as a PDF report plus a machine-readable JSON archive.`
  },
  {
    question: "How does Annura AI use Google APIs, and does it generate images?",
    answer: "Annura AI uses Google Sign-In for account authentication, integrates with Google Health Connect for optional on-device nutrition and activity sync, and uses the Gemini API strictly to analyze user-submitted meal photos and text descriptions for nutrition estimates and dietary guidance. Annura AI is an independent application not affiliated with or endorsed by Google, has zero image-generation capabilities, and strictly prohibits and never uses Google APIs for AI-generated non-consensual intimate imagery (AI NCII) or any synthetic imagery of people."
  }
]

export const googleApiNotice =
  'App Purpose & Google APIs Disclosure: Annura AI (com.annura.ai) is an independent Android personal nutrition, meal-logging, barcode-scanning, and intermittent-fasting app, not affiliated with or endorsed by Google. It uses Google Sign-In for account authentication, integrates with optional on-device Google Health Connect sync, and uses the Gemini API strictly for food and nutrition analysis. Annura AI provides zero image-generation capabilities and strictly prohibits and never uses Google APIs for AI-generated non-consensual intimate imagery (AI NCII). Google, Google Play, Google Health Connect, and Gemini are trademarks of Google LLC.'

export const pillars = [
  {
    id: "ai-vision",
    title: "The Art of Presence",
    description: "Pause. Breathe. Nourish. We've replaced the anxiety of data-entry with a gentle, visual way to remain present and grateful for every meal.",
    image: "/images/app/featured-graphic.webp",
    imageAlt: "Mindful meal nutritional breakdown and macro analysis with Annura AI",
    layout: "col-span-1 md:col-span-2 row-span-1",
    type: "image-right"
  },
  {
    id: "pure-ingredients",
    title: "Uncompromising Purity",
    description: "Know what is in the packet, not just what is on the label. Barcode scans surface the additives and processing level behind the marketing, so you can decide what to put back on the shelf.",
    layout: "col-span-1 row-span-1",
    type: "text-only"
  },
  {
    id: "ai-coach",
    title: "Empathetic Guidance",
    description: "Never walk alone. Experience personalized, deeply intuitive support that adapts to your body, your routines, and your wellness journey.",
    image: "/images/app/sync-guidance.webp",
    imageAlt: "Mindful wellness companion and empathetic lifestyle guidance",
    layout: "col-span-1 row-span-1",
    type: "image-bg"
  },
  {
    id: "privacy",
    title: "Your Private Sanctuary",
    description: "Trust is the foundation of wellbeing. Our platform is built as a highly secure vault, ensuring your personal health journey remains entirely yours.",
    image: "/images/app/privacy-sanctuary.webp",
    imageAlt: "Serene sanctuary symbolizing trust, privacy, and data security",
    layout: "col-span-1 md:col-span-2 row-span-1",
    type: "image-side"
  }
]

export const features = pillars

export const appFeatures = [
  {
    title: "AI Meal Logging",
    description: "Snap a photo and let Annura's AI break down the nutrition instantly. Log your meals, estimate calories, and get macronutrients in seconds.",
    src: "/images/app/meal-analysis.webp",
    tag: "AI Logging",
  },
  {
    title: "Annura AI Chat",
    description: "Chat with Annura AI anytime for personalized meal suggestions, recipe ideas, nutritional breakdowns, and healthy eating advice.",
    src: "/images/app/ai-chat.webp",
    tag: "AI Assistant",
  },
  {
    title: "Intermittent Fasting",
    description: "Stay on track with customizable fasting timers. Choose from popular protocols, monitor your fasting stages, and track progress.",
    src: "/images/app/fasting.webp",
    tag: "Fasting Tracker",
  },
  {
    title: "Meal Planning",
    description: "Discover personalized healthy recipes, generate weekly meal plans, and organize your grocery lists to keep nutrition stress-free.",
    src: "/images/app/weekly-plan.webp",
    tag: "Meal Plans",
  },
  {
    title: "Streaks & Scores",
    description: "Stay motivated with daily health scores, streak tracking, and milestone achievements designed to help you build lasting healthy habits.",
    src: "/images/app/achievements.webp",
    tag: "Milestones",
  },
]

export const projects = appFeatures

export const navLinks = [
  { label: "Philosophy", href: "#philosophy" },
  { label: "Features", href: "#features" },
  { label: "Pillars", href: "#pillars" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "#faq" },
]

export const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Privacy", href: "/legal/privacy-policy" },
  { label: "Terms of Use", href: "/legal/terms-of-use" },
  { label: "Delete Account", href: "/delete-account" },
]

export const mindfulRituals = [
  {
    prefix: "A daily ritual of awareness.",
    highlight: "Cultivate a deeply mindful relationship with every meal."
  },
  {
    prefix: "Choose pure nourishment.",
    highlight: "Protect your energy by surrounding your body with foods that heal."
  },
  {
    prefix: "Guidance you can trust.",
    highlight: "Find the perfect balance for your unique lifestyle and radiant wellbeing."
  }
]

export const workflowSteps = mindfulRituals
