import type { Stars } from './stars';

/** Best stars per lesson, kept on the device only (no child data leaves it). */
export type Progress = Readonly<Record<string, Stars>>;

/** Keeps the better of the old and new result, so replaying never loses stars. */
export function recordStars(progress: Progress, lessonId: string, stars: Stars): Progress {
  const previous = progress[lessonId] ?? 0;
  return stars > previous ? { ...progress, [lessonId]: stars } : progress;
}

export function totalStars(progress: Progress): number {
  return Object.values(progress).reduce<number>((sum, s) => sum + s, 0);
}

/** Restores saved progress, dropping anything malformed. */
export function parseProgress(raw: unknown): Progress {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: Record<string, Stars> = {};
  for (const [id, value] of Object.entries(raw)) {
    if (/^[a-z0-9][a-z0-9-]{0,62}$/.test(id) && (value === 1 || value === 2 || value === 3)) {
      out[id] = value;
    }
  }
  return out;
}
