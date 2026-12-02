import { describe, expect, it } from 'vitest';
import { lessonsForSection, type Lesson } from './lesson';

const video = (id: string, order: number, extra: Partial<Lesson> = {}): Lesson =>
  ({
    id,
    sectionId: 'letters-ar',
    title: { ar: 'درس', en: 'Lesson' },
    ageGroups: ['3-5'],
    order,
    visible: true,
    format: 'video',
    playbackId: 'abc',
    ...extra,
  }) as Lesson;

describe('lessonsForSection', () => {
  it('keeps visible lessons of the section and age group, in order', () => {
    const lessons = [
      video('b', 2),
      video('a', 1),
      video('hidden', 0, { visible: false }),
      video('other', 0, { sectionId: 'words' }),
      video('older', 0, { ageGroups: ['8-9'] }),
    ];
    expect(lessonsForSection(lessons, 'letters-ar', '3-5').map((l) => l.id)).toEqual(['a', 'b']);
  });

  it('breaks order ties by id', () => {
    expect(
      lessonsForSection([video('y', 1), video('x', 1)], 'letters-ar', '3-5').map((l) => l.id),
    ).toEqual(['x', 'y']);
  });
});
