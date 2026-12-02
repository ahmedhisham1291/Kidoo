import type { AgeGroup } from './age-group';

/** What a section contains. Admins can create several sections of one kind (e.g. Arabic and English letters). */
export const SECTION_KINDS = ['letters', 'words', 'manners', 'games', 'videos'] as const;
export type SectionKind = (typeof SECTION_KINDS)[number];

/** Admins pick a colour from this palette, never a raw hex, so every screen stays on-brand and readable. */
export const SECTION_COLORS = ['sun', 'sky', 'mint', 'rose', 'lavender', 'peach'] as const;
export type SectionColor = (typeof SECTION_COLORS)[number];

/** Stable keys for CMS content (sections, games): lowercase letters, digits and dashes. */
export const CONTENT_KEY_PATTERN = /^[a-z0-9][a-z0-9-]{0,62}$/;

export interface LocalizedText {
  readonly ar: string;
  readonly en: string;
}

/** One tile on a child's home screen, arranged by admins in the CMS. */
export interface Section {
  readonly id: string;
  readonly kind: SectionKind;
  readonly title: LocalizedText;
  readonly color: SectionColor;
  readonly ageGroups: readonly AgeGroup[];
  readonly order: number;
  readonly visible: boolean;
}

/** Sections a child of this age group should see, in the admin's order (ties broken by id). */
export function sectionsForChild(sections: readonly Section[], ageGroup: AgeGroup): Section[] {
  return sections
    .filter((s) => s.visible && s.ageGroups.includes(ageGroup))
    .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
}
