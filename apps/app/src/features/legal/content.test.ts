import { describe, expect, it } from 'vitest';
import { LEGAL, LEGAL_CONTACT } from './content';

describe('legal pages', () => {
  it('have the same sections in Arabic and English, none empty', () => {
    for (const page of Object.values(LEGAL)) {
      expect(page.ar.sections.length).toBe(page.en.sections.length);
      for (const lang of ['ar', 'en'] as const) {
        expect(page[lang].title.trim()).not.toBe('');
        for (const s of page[lang].sections) {
          expect(s.heading.trim()).not.toBe('');
          expect(s.body.length).toBeGreaterThan(0);
        }
        const text = JSON.stringify(page[lang]);
        expect(text).toContain(LEGAL_CONTACT);
      }
    }
  });

  it('keeps headings unique (they are list keys)', () => {
    for (const page of Object.values(LEGAL)) {
      for (const lang of ['ar', 'en'] as const) {
        const headings = page[lang].sections.map((s) => s.heading);
        expect(new Set(headings).size).toBe(headings.length);
      }
    }
  });
});
