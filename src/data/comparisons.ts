export type ProgrammaticCategory = 'vs' | 'alternatives' | 'best';

export interface ProgrammaticPageEntry {
  /** URL path without leading or trailing slash, e.g. "vs/myfitnesspal". */
  slug: string;
  category: ProgrammaticCategory;
  title: string;
  shortLabel: string;
  summary: string;
  priority: number;
  lastVerified: string;
}

export const programmaticPages: ProgrammaticPageEntry[] = [
  {
    slug: 'vs/myfitnesspal',
    category: 'vs',
    title: 'Annura AI vs MyFitnessPal (2027)',
    shortLabel: 'Annura AI vs MyFitnessPal',
    summary: 'Photo logging and symptom correlation vs manual database entry and ad-supported tracking.',
    priority: 0.9,
    lastVerified: '2026-12-14',
  },
  {
    slug: 'vs/cal-ai',
    category: 'vs',
    title: 'Annura AI vs Cal AI (2027)',
    shortLabel: 'Annura AI vs Cal AI',
    summary: 'Fast photo calorie estimates vs closing the loop from meal to symptom to trigger ingredient.',
    priority: 0.8,
    lastVerified: '2026-12-14',
  },
  {
    slug: 'alternatives/calorie-trackers',
    category: 'alternatives',
    title: 'Calorie Tracker Alternatives in 2027: Six Apps Compared',
    shortLabel: 'Calorie tracker alternatives',
    summary: 'Six nutrition and calorie trackers compared on logging speed, ads, fasting, and symptom tracking.',
    priority: 0.8,
    lastVerified: '2026-12-14',
  },
  {
    slug: 'best/photo-calorie-trackers',
    category: 'best',
    title: 'Best Photo Calorie Trackers in 2027, Tested and Ranked',
    shortLabel: 'Best photo calorie trackers',
    summary: 'Five photo-first calorie trackers ranked by logging speed, ingredient correction, and follow-through.',
    priority: 0.8,
    lastVerified: '2026-12-14',
  },
];

/**
 * Looks up metadata for a programmatic page by slug.
 */
export function getProgrammaticPageMeta(slug: string): ProgrammaticPageEntry | undefined {
  return programmaticPages.find((entry) => entry.slug === slug);
}

/**
 * Formats an ISO date string (YYYY-MM-DD) as "Month YYYY" in UTC for display.
 */
export function formatVerifiedMonthYear(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/**
 * Returns sibling programmatic pages for cross-linking, excluding the current page.
 */
export function getRelatedComparisonLinks(currentSlug: string): ProgrammaticPageEntry[] {
  return programmaticPages.filter((entry) => entry.slug !== currentSlug);
}
