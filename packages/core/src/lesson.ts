import type { AgeGroup } from './age-group';
import type { LocalizedText } from './section';

export const LESSON_FORMATS = ['video', 'game'] as const;
export type LessonFormat = (typeof LESSON_FORMATS)[number];

/** An HTML5 game registered once in the admin panel and played on every device. */
export interface GameRef {
  readonly id: string;
  readonly bundleUrl: string;
  readonly version: string;
  /** Subresource-integrity hash of the bundle; the app refuses a bundle that does not match. */
  readonly integrity: string;
}

interface LessonBase {
  readonly id: string;
  readonly sectionId: string;
  readonly title: LocalizedText;
  readonly ageGroups: readonly AgeGroup[];
  readonly order: number;
  readonly visible: boolean;
}

/** One lesson inside a section: a video (uploaded once, streamed everywhere) or a game. */
export type Lesson =
  | (LessonBase & { readonly format: 'video'; readonly playbackId: string })
  | (LessonBase & { readonly format: 'game'; readonly game: GameRef });

/** Lessons of one section that a child of this age group should see, in the admin's order. */
export function lessonsForSection(
  lessons: readonly Lesson[],
  sectionId: string,
  ageGroup: AgeGroup,
): Lesson[] {
  return lessons
    .filter((l) => l.visible && l.sectionId === sectionId && l.ageGroups.includes(ageGroup))
    .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
}
