import { describe, expect, it } from 'vitest';
import { parseSections } from './section';

const valid = {
  id: 'letters-ar',
  kind: 'letters',
  title: { ar: 'الحروف العربية', en: 'Arabic letters' },
  color: 'sun',
  ageGroups: ['3-5'],
  order: 1,
  visible: true,
};

describe('parseSections', () => {
  it('accepts valid sections', () => {
    expect(parseSections([valid])).toEqual({ sections: [valid], rejected: 0 });
  });

  it('skips invalid entries instead of failing the whole list', () => {
    const result = parseSections([
      valid,
      { ...valid, id: 'Bad Id' },
      { ...valid, id: 'x', color: '#ff0000' },
      { ...valid, id: 'y', ageGroups: [] },
      { ...valid, id: 'z', title: { ar: '', en: 'Empty' } },
      null,
    ]);
    expect(result.sections.map((s) => s.id)).toEqual(['letters-ar']);
    expect(result.rejected).toBe(5);
  });

  it('keeps the first of duplicate ids', () => {
    const result = parseSections([valid, { ...valid, order: 9 }]);
    expect(result.sections).toHaveLength(1);
    expect(result.sections[0]?.order).toBe(1);
    expect(result.rejected).toBe(1);
  });

  it('rejects a non-array payload', () => {
    expect(parseSections({ sections: [] })).toEqual({ sections: [], rejected: 1 });
  });

  it('strips unknown fields', () => {
    const result = parseSections([{ ...valid, script: '<x>' }]);
    expect(result.sections[0]).not.toHaveProperty('script');
  });
});
