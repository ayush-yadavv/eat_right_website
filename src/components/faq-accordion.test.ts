import { describe, expect, it } from 'vitest';
import { normalizeFaqItem } from './faq-accordion';

describe('normalizeFaqItem', () => {
  it('returns { question, answer } items unchanged', () => {
    const item = { question: 'What is Annura?', answer: 'A nutrition app.' };
    expect(normalizeFaqItem(item)).toEqual(item);
  });

  it('normalizes { q, a } items to { question, answer }', () => {
    expect(normalizeFaqItem({ q: 'Is there a trial?', a: 'Yes, 14 days.' })).toEqual({
      question: 'Is there a trial?',
      answer: 'Yes, 14 days.',
    });
  });
});
