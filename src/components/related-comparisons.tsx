import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getRelatedComparisonLinks } from '@/data/comparisons';

interface RelatedComparisonsProps {
  currentSlug: string;
}

/**
 * Cross-links sibling comparison/roundup pages and core conversion pages
 * so programmatic spokes never act as SEO dead ends.
 */
export function RelatedComparisons({ currentSlug }: RelatedComparisonsProps) {
  const related = getRelatedComparisonLinks(currentSlug);

  return (
    <section className="bg-surface border border-border rounded-2xl p-6 md:p-8 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-heading text-2xl font-normal">Related comparisons &amp; guides</h2>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/vs" className="text-primary hover:underline underline-offset-4">
            All comparisons
          </Link>
          <Link href="/pricing" className="text-primary hover:underline underline-offset-4">
            Pricing &amp; trial
          </Link>
          <Link href="/help" className="text-primary hover:underline underline-offset-4">
            Help &amp; FAQ
          </Link>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {related.map((item) => (
          <Link
            key={item.slug}
            href={`/${item.slug}`}
            className="group flex flex-col justify-between rounded-xl border border-border bg-background/60 p-4 hover:border-primary/50 transition-colors"
          >
            <div>
              <h3 className="font-sans text-sm font-semibold text-text-main group-hover:text-primary transition-colors mb-1.5">
                {item.shortLabel}
              </h3>
              <p className="text-xs text-text-muted leading-relaxed">{item.summary}</p>
            </div>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary">
              Read guide <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
