import type { Section } from '@kidoo/core';
import { parseSections } from '@kidoo/schemas';

/**
 * Sample of what the admin panel (Sanity, Phase 1) will publish. It goes through the same
 * validation as real CMS data, so swapping in the live source changes only this file.
 */
const samplePayload: unknown = [
  {
    id: 'letters-ar',
    kind: 'letters',
    title: { ar: 'الحروف العربية', en: 'Arabic letters' },
    color: 'sun',
    ageGroups: ['3-5', '6-7', '8-9'],
    order: 1,
    visible: true,
  },
  {
    id: 'letters-en',
    kind: 'letters',
    title: { ar: 'الحروف الإنجليزية', en: 'English letters' },
    color: 'sky',
    ageGroups: ['3-5', '6-7', '8-9'],
    order: 2,
    visible: true,
  },
  {
    id: 'words',
    kind: 'words',
    title: { ar: 'الكلمات', en: 'Words' },
    color: 'mint',
    ageGroups: ['3-5', '6-7', '8-9'],
    order: 3,
    visible: true,
  },
  {
    id: 'manners',
    kind: 'manners',
    title: { ar: 'الأخلاق الحميدة', en: 'Good manners' },
    color: 'rose',
    ageGroups: ['3-5', '6-7', '8-9'],
    order: 4,
    visible: true,
  },
  {
    id: 'games',
    kind: 'games',
    title: { ar: 'الألعاب', en: 'Games' },
    color: 'lavender',
    ageGroups: ['3-5', '6-7', '8-9'],
    order: 5,
    visible: true,
  },
  {
    id: 'videos',
    kind: 'videos',
    title: { ar: 'الفيديوهات والأغاني', en: 'Videos & songs' },
    color: 'peach',
    ageGroups: ['3-5', '6-7', '8-9'],
    order: 6,
    visible: true,
  },
];

export function loadSections(): Section[] {
  return parseSections(samplePayload).sections;
}
