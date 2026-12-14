import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { getRelatedComparisonLinks, programmaticPages } from '@/data/comparisons'
import { footerLinks, siteConfig } from '@/data/site'
import sitemap from '@/app/sitemap'

const APP_DIR = path.resolve(process.cwd(), 'src/app')

describe('programmatic SEO registry & quality gates', () => {
  it('uses clean, unique, lowercase hyphenated slugs under 100 chars', () => {
    const seen = new Set<string>()
    for (const page of programmaticPages) {
      expect(page.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*$/)
      expect(page.slug.length).toBeLessThan(100)
      expect(seen.has(page.slug)).toBe(false)
      seen.add(page.slug)
    }
  })

  it('has a backing Next.js page.tsx file for every registered programmatic slug', () => {
    for (const page of programmaticPages) {
      const pageFile = path.join(APP_DIR, page.slug, 'page.tsx')
      expect(fs.existsSync(pageFile)).toBe(true)
    }
  })

  it('includes /vs hub and all programmatic pages in sitemap.xml', () => {
    const urls = sitemap().map((entry) => entry.url)
    expect(urls).toContain(`${siteConfig.url}/vs`)
    for (const page of programmaticPages) {
      expect(urls).toContain(`${siteConfig.url}/${page.slug}`)
    }
  })

  it('wires /vs into footerLinks so no programmatic page is orphaned', () => {
    expect(footerLinks.some((link) => link.href === '/vs')).toBe(true)
  })

  it('excludes the current slug from related comparison links', () => {
    for (const page of programmaticPages) {
      const related = getRelatedComparisonLinks(page.slug)
      expect(related.some((r) => r.slug === page.slug)).toBe(false)
      expect(related.length).toBe(programmaticPages.length - 1)
    }
  })

  it('verifies every programmatic page sets canonical metadata and substantive copy', () => {
    for (const page of programmaticPages) {
      const content = fs.readFileSync(path.join(APP_DIR, page.slug, 'page.tsx'), 'utf8')
      expect(content).toMatch(/build(Compare|Roundup)Metadata/)
      expect(content.length).toBeGreaterThan(1500)
    }
  })
})
