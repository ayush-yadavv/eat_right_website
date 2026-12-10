import React from 'react';
import { FaqAccordion, type FaqInputItem } from '@/components/faq-accordion';
import { cn } from '@/lib/utils';

interface FaqSectionProps {
  items?: FaqInputItem[];
  title?: string;
  description?: React.ReactNode;
  variant?: 'stacked' | 'split';
  id?: string;
  idPrefix?: string;
  defaultOpenIndex?: number | null;
  className?: string;
}

/**
 * Shared FAQ section wrapper rendering consistent heading typography and
 * accordion behavior across the homepage and subpages.
 */
export function FaqSection({
  items,
  title = 'Frequently asked questions',
  description,
  variant = 'stacked',
  id,
  idPrefix = 'faq-panel',
  defaultOpenIndex = 0,
  className,
}: FaqSectionProps) {
  if (!items || items.length === 0) return null;

  if (variant === 'split') {
    return (
      <section
        id={id}
        className={cn(
          'py-28 md:py-40 bg-surface-muted border-b border-border/60',
          className
        )}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="lg:col-span-5">
            <h2 className="font-heading text-4xl md:text-5xl leading-[1.12] font-normal tracking-normal mb-5">
              {title}
            </h2>
            {description && (
              <p className="text-text-muted text-base text-balance leading-relaxed">
                {description}
              </p>
            )}
          </div>
          <div className="lg:col-span-7">
            <FaqAccordion
              items={items}
              defaultOpenIndex={defaultOpenIndex}
              idPrefix={idPrefix}
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className={cn('space-y-6', className)}>
      <div className="space-y-2">
        <h2 className="font-heading text-2xl sm:text-3xl font-normal tracking-normal text-text-main">
          {title}
        </h2>
        {description && (
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            {description}
          </p>
        )}
      </div>
      <FaqAccordion
        items={items}
        defaultOpenIndex={defaultOpenIndex}
        idPrefix={idPrefix}
      />
    </section>
  );
}
