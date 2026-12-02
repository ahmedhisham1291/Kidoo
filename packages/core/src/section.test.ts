import { describe, expect, it } from 'vitest';
import { visibleSections, type Section } from './section';

const base: Omit<Section, 'id' | 'order'> = {
  kind: 'letters',
  title: { ar: 'الحروف', en: 'Letters' },
  color: 'sun',
  visible: true,
};

const make = (id: string, order: number, extra: Partial<Section> = {}): Section => ({
  ...base,
  id,
  order,
  ...extra,
});

describe('visibleSections', () => {
  it('keeps only visible sections, in admin order', () => {
    const sections = [make('c', 3), make('a', 1), make('hidden', 0, { visible: false })];
    expect(visibleSections(sections).map((s) => s.id)).toEqual(['a', 'c']);
  });

  it('breaks order ties by id so the layout is stable', () => {
    expect(visibleSections([make('b', 1), make('a', 1)]).map((s) => s.id)).toEqual(['a', 'b']);
  });

  it('does not mutate the input', () => {
    const sections = [make('b', 2), make('a', 1)];
    visibleSections(sections);
    expect(sections.map((s) => s.id)).toEqual(['b', 'a']);
  });
});
