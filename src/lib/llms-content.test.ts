import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Guards the public LLM-facing documents against R-01 regressions.
 *
 * `public/llms-full.txt` is a hand-maintained mirror of the Terms and Privacy
 * Policy. It previously drifted: the Terms were rewritten for the paid model
 * while this file still promised the app was "free of charge". Because the
 * file exists specifically to feed AI answer engines, a stale promise here is
 * quoted back to prospective buyers verbatim.
 *
 * These are content assertions, not formatting assertions; they check the
 * claims we are not allowed to make, not the layout.
 */

const publicDir = path.join(process.cwd(), 'public')

const read = (name: string) => fs.readFileSync(path.join(publicDir, name), 'utf8')

const llmDocs = ['llms.txt', 'llms-full.txt'] as const

const legalDocs = [
  path.join('documents', 'privacy-policy.md'),
  path.join('documents', 'terms-of-use.md'),
] as const

/** Claims that contradict the paid model. R-01, R-15. */
const BANNED_PRICING_CLAIMS = [
  'free of charge',
  'free forever',
  '100% free',
  'always free',
  'permanently free',
  'completely free',
  'always remain accessible',
  'no cost forever',
]

/** Placeholder contact details that must never reach a public document. */
const BANNED_PLACEHOLDERS = [
  '123 Health Way',
  '94105',
  '+1 (234) 567-890',
  '+1-234-567-890',
  '234) 567-890',
]

/**
 * Capabilities the app does not have. The site advertised "Apple Health" sync
 * while the Android build was the only build, with no HealthKit capability in the
 * Xcode project, no NSHealth* usage descriptions, no iOS app. Apple Health is
 * an Apple brand, so naming it without a working integration is a copy-truth
 * and trademark problem, not a wording preference.
 *
 * If iOS ships with HealthKit, delete this list deliberately rather than
 * loosening it.
 */
const BANNED_CAPABILITY_CLAIMS = ['Apple Health', 'HealthKit', 'Apple Watch']

/**
 * Support addresses that cannot receive mail. `annura.ai` has no DNS record,
 * so `support@annura.ai` bounced; it was named as the refund and cancellation
 * channel in the Terms. Any address published here must be one a user can
 * actually reach.
 */
const BANNED_EMAILS = ['support@annura.ai', '@annura.ai', 'yadav.ayushx1@gmail.com']

const PUBLIC_DOCS = [
  'llms.txt',
  'llms-full.txt',
  path.join('documents', 'privacy-policy.md'),
  path.join('documents', 'terms-of-use.md'),
] as const

describe.each(llmDocs)('%s', (name) => {
  const body = read(name)
  const lowered = body.toLowerCase()

  it('makes no free-forever pricing claim', () => {
    const found = BANNED_PRICING_CLAIMS.filter((claim) => lowered.includes(claim))
    expect(found, `banned pricing claims present: ${found.join(', ')}`).toEqual([])
  })

  it('carries no placeholder contact details', () => {
    const found = BANNED_PLACEHOLDERS.filter((value) => body.includes(value))
    expect(found, `placeholder details present: ${found.join(', ')}`).toEqual([])
  })
})

describe.each(legalDocs)('%s', (name) => {
  const body = read(name)

  it('carries no placeholder contact details', () => {
    const found = BANNED_PLACEHOLDERS.filter((value) => body.includes(value))
    expect(found, `placeholder details present: ${found.join(', ')}`).toEqual([])
  })
})

describe.each(PUBLIC_DOCS)('%s', (name) => {
  const body = read(name)

  it('claims no health-platform support the app does not have', () => {
    const found = BANNED_CAPABILITY_CLAIMS.filter((value) => body.includes(value))
    expect(found, `unsupported capability claimed: ${found.join(', ')}`).toEqual([])
  })

  it('publishes no unreachable support address', () => {
    const found = BANNED_EMAILS.filter((value) => body.includes(value))
    expect(found, `unreachable address present: ${found.join(', ')}`).toEqual([])
  })
})

describe('site contact configuration', () => {
  it('uses a single reachable support address', async () => {
    const { siteConfig } = await import('@/data/site')
    expect(siteConfig.contact.email).toBe('play.ay11@gmail.com')
    // There must be exactly one contact field. A second address that is
    // "supposed to" match the first is a field that will drift.
    expect(Object.keys(siteConfig.contact)).toEqual(['email'])
  })
})

describe('site copy', () => {
  it('claims no health-platform support the app does not have', async () => {
    // The claim lived in site.ts and a delete-account page, not in the markdown
    // documents, so the file-based guard above cannot see it.
    const { brandHighlights, faqs, appFeatures } = await import('@/data/site')
    const corpus = [
      ...brandHighlights.flatMap((h) => [h.label, h.tag]),
      ...faqs.flatMap((f) => [f.question, f.answer]),
      ...appFeatures.flatMap((f) => [f.title, f.description, f.tag]),
    ].join(' ')

    const found = BANNED_CAPABILITY_CLAIMS.filter((value) => corpus.includes(value))
    expect(found, `unsupported capability claimed in site copy: ${found.join(', ')}`).toEqual([])
  })

  it('does not promise an iOS release date', async () => {
    // iOS is planned but undated. "Coming soon", "launching this year" and
    // similar phrasings are commitments the roadmap cannot back.
    const { faqs } = await import('@/data/site')
    const iosAnswer = faqs.find((f) => /ios/i.test(f.question))?.answer ?? ''
    expect(iosAnswer).toMatch(/no release date/i)
    expect(iosAnswer).not.toMatch(/coming soon|launching soon|this year|Q[1-4]\s*20\d\d/i)
  })
})

describe('/about page', () => {
  const source = fs.readFileSync(
    path.join(process.cwd(), 'src', 'app', 'about', 'page.tsx'),
    'utf8'
  )

  it('states that the builder has no nutrition credentials', () => {
    // A fabricated or implied nutrition credential on a YMYL health page is
    // worse than having none. The page keeps one honest line about it.
    expect(source).toMatch(/not a dietitian or a doctor/i)
  })

  it('names the real food-data source', () => {
    // The app passes through Open Food Facts Nutri-Score and NOVA values.
    // It does not implement EFSA or WHO scoring rules, so those must not appear.
    expect(source).toMatch(/Open Food Facts/)
    expect(source).not.toMatch(/EFSA|WHO\b/)
  })

  it('describes the statistical method rather than a vibe', () => {
    // The backend compares per-ingredient discomfort against a without-the-
    // ingredient baseline and reports a confidence interval. If the copy stops
    // mentioning both, it has drifted back to a marketing claim.
    expect(source).toMatch(/baseline/i)
    expect(source).toMatch(/confidence interval/i)
  })

  it('disclaims diagnostic use', () => {
    expect(source).toMatch(/does not diagnose/i)
    expect(source).toMatch(/not a diagnosis/i)
  })
})

describe('sitemap and footer wiring', () => {
  it('includes /about in the footer links', async () => {
    const { footerLinks } = await import('@/data/site')
    expect(footerLinks.some((l) => l.href === '/about')).toBe(true)
  })

  it('includes /about in the sitemap', () => {
    const source = fs.readFileSync(path.join(process.cwd(), 'src', 'app', 'sitemap.ts'), 'utf8')
    expect(source).toMatch(/\/about/)
  })
})

describe('llms-full.txt pricing section', () => {
  const body = read('llms-full.txt')

  it('describes a trial followed by a paid subscription', () => {
    expect(body).toMatch(/free trial/i)
    expect(body).toMatch(/paid subscription/i)
  })

  it('states there is no permanent free tier', () => {
    expect(body).toMatch(/no permanent free tier/i)
  })

  it('describes the read-only state and the 48 hour export window', () => {
    expect(body).toMatch(/read-only/i)
    expect(body).toMatch(/48 hours/i)
  })

  it('does not publish a subscription price', () => {
    // Prices are set per region in Play Console. A number here would go stale
    // and would contradict the website's deliberate no-price rule.
    // Legal figures ($50.00 USD liability cap, $250,000 JAMS threshold) are
    // legitimate; what must not appear is an amount tied to a billing period.
    expect(body).not.toMatch(/\$\s?\d[\d,.]*\s*(USD)?\s*(per|\/|a|each)\s*(month|week|year|annum)/i)
    expect(body).not.toMatch(/(month|week|year)ly?\s*(price|fee|cost)\s*(of|is)?\s*\$/i)
    expect(body).not.toMatch(/\$\s?\d+\.\d{2}\s*(USD)?\s*(per|\/)\s*(month|week|year)/i)
  })
})

describe('terms of use', () => {
  const body = read(path.join('documents', 'terms-of-use.md'))

  it('describes subscriptions as paid, with a trial', () => {
    expect(body).toMatch(/seven \(7\) calendar days/i)
    expect(body).toMatch(/Subscription/i)
  })

  it('provides a reachable arbitration notice channel', () => {
    // §15.2 must name a channel that actually exists.
    expect(body).toMatch(/play\.ay11@gmail\.com/)
  })
})

describe('Google APIs co-branding compliance', () => {
  it('uses accurate Google Health Connect naming and plain-text Google API disclosures', async () => {
    const { siteConfig, googleApiNotice, faqs } = await import('@/data/site')
    expect(siteConfig.description).toContain('Google Health Connect')
    expect(siteConfig.description).not.toMatch(/Google Health(?! Connect)/)

    expect(googleApiNotice).toMatch(/not affiliated with or endorsed by Google/i)
    expect(googleApiNotice).toContain('Gemini API')
    expect(googleApiNotice).toContain('trademarks of Google LLC')

    const apiFaq = faqs.find((f) => /Google APIs/i.test(f.question))?.answer ?? ''
    expect(apiFaq).toMatch(/not affiliated with or endorsed by Google/i)
    expect(apiFaq).toContain('Gemini API')
  })

  it('does not render standalone Google Play prism icon components in website pages', () => {
    expect(fs.existsSync(path.join(process.cwd(), 'src', 'components', 'google-play-icon.tsx'))).toBe(false)
  })

  it('ships the official unaltered Google Play badge assets', () => {
    expect(
      fs.existsSync(path.join(publicDir, 'images', 'badges', 'pre-register-on-google-play.png'))
    ).toBe(true)
    expect(
      fs.existsSync(path.join(publicDir, 'images', 'badges', 'get-it-on-google-play.svg'))
    ).toBe(true)
  })

  it('redirects /help to the homepage FAQ for Customer Center support links', () => {
    const nextConfigSource = fs.readFileSync(path.join(process.cwd(), 'next.config.ts'), 'utf8')
    expect(nextConfigSource).toMatch(/source:\s*['"]\/help['"]/)
    expect(nextConfigSource).toMatch(/destination:\s*['"]\/#faq['"]/)
  })
})
