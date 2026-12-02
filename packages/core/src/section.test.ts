import { describe, expect, it } from 'vitest';
import { sectionsForChild, type Section } from './section';

const base: Omit<Section, 'id' | 'order'> = {
  kind: 'letters',
  title: { ar: 'الحروف', en: 'Letters' },
  color: 'sun',
  ageGroups: ['3-5', '6-7'],
  visible: true,
};

const make = (id: string, order: number, extra: Partial<Section> = {}): Section => ({
  ...base,
  id,
  order,
  ...extra,
});

describe('sectionsForChild', () => {
  it('keeps only visible sections for the age group, in admin order', () => {
    const sections = [
      make('c', 3),
      make('a', 1),
      make('hidden', 0, { visible: false }),
      make('older', 2, { ageGroups: ['8-9'] }),
    ];
    expect(sectionsForChild(sections, '3-5').map((s) => s.id)).toEqual(['a', 'c']);
  });

  it('breaks order ties by id so the layout is stable', () => {
    expect(sectionsForChild([make('b', 1), make('a', 1)], '6-7').map((s) => s.id)).toEqual([
      'a',
      'b',
    ]);
  });

  it('does not mutate the input', () => {
    const sections = [make('b', 2), make('a', 1)];
    sectionsForChild(sections, '3-5');
    expect(sections.map((s) => s.id)).toEqual(['b', 'a']);
  });
});
