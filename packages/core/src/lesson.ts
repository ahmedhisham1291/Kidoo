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
  readonly order: number;
  readonly visible: boolean;
}

/** One lesson inside a section: a video (uploaded once, streamed everywhere) or a game. */
export type Lesson =
  | (LessonBase & { readonly format: 'video'; readonly playbackId: string })
  | (LessonBase & { readonly format: 'game'; readonly game: GameRef });

/** Visible lessons of one section, in the admin's order. Every child sees every lesson. */
export function lessonsForSection(lessons: readonly Lesson[], sectionId: string): Lesson[] {
  return lessons
    .filter((l) => l.visible && l.sectionId === sectionId)
    .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
}
