'use client';

import React, { useState } from 'react';

export interface FaqItem {
  question: string;
  answer: string;
}

export type FaqInputItem = FaqItem | { q: string; a: string };

export function normalizeFaqItem(item: FaqInputItem): FaqItem {
  return 'question' in item ? item : { question: item.q, answer: item.a };
}

interface FaqAccordionProps {
  items: FaqInputItem[];
  defaultOpenIndex?: number | null;
  idPrefix?: string;
}

export function FaqAccordion({
  items,
  defaultOpenIndex = 0,
  idPrefix = 'faq-panel',
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const normalizedItems = items.map(normalizeFaqItem);

  return (
    <div className="flex flex-col">
      {normalizedItems.map((faq, index) => {
        const isOpen = openIndex === index;
        const panelId = `${idPrefix}-${index}`;
        return (
          <div key={faq.question} className="border-b border-border/60 first:pt-0 last:border-0">
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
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
                <p className="text-text-muted text-sm sm:text-base leading-relaxed text-pretty">{faq.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
