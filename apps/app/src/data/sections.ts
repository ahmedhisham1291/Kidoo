import type { Section } from '@fanoos/core';
import { parseSections } from '@fanoos/schemas';

/**
 * Starter content bundled in the app, used until the admin panel's content has loaded once
 * (first launch offline, or before the Sanity project is configured). Same validation as CMS data.
 */
const samplePayload: unknown = [
  {
    id: 'letters-ar',
    kind: 'letters',
    title: { ar: 'الحروف العربية', en: 'Arabic letters' },
    color: 'sun',
    order: 1,
    visible: true,
  },
  {
    id: 'letters-en',
    kind: 'letters',
    title: { ar: 'الحروف الإنجليزية', en: 'English letters' },
    color: 'sky',
    order: 2,
    visible: true,
  },
  {
    id: 'words',
    kind: 'words',
    title: { ar: 'الكلمات', en: 'Words' },
    color: 'mint',
    order: 3,
    visible: true,
  },
  {
    id: 'manners',
    kind: 'manners',
    title: { ar: 'الأخلاق الحميدة', en: 'Good manners' },
    color: 'rose',
    order: 4,
    visible: true,
  },
  {
    id: 'games',
    kind: 'games',
    title: { ar: 'الألعاب', en: 'Games' },
    color: 'lavender',
    order: 5,
    visible: true,
  },
  {
    id: 'videos',
    kind: 'videos',
    title: { ar: 'الفيديوهات والأغاني', en: 'Videos & songs' },
    color: 'peach',
    order: 6,
    visible: true,
  },
];

export const bundledSections: readonly Section[] = parseSections(samplePayload).sections;
