/**
 * Daily screen-time limit set by a parent. Usage is counted on the device per local calendar
 * day and starts again at midnight. A parent can grant extra minutes for today only.
 */

/** Choices offered to parents, in minutes. 0 means no limit. */
export const DAILY_LIMITS = [0, 15, 30, 45, 60, 90] as const;
export type DailyLimit = (typeof DAILY_LIMITS)[number];

/** Extra time a parent grants from the time-up screen. */
export const EXTRA_MINUTES = 15;

export interface Usage {
  /** Local date, YYYY-MM-DD. */
  readonly day: string;
  readonly seconds: number;
  readonly extraMinutes: number;
}

export function isDailyLimit(value: unknown): value is DailyLimit {
  return typeof value === 'number' && (DAILY_LIMITS as readonly number[]).includes(value);
}

/** The device's local calendar day; a new day resets usage. */
export function dayKey(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${m}-${d}`;
}

function forDay(usage: Usage, day: string): Usage {
  return usage.day === day ? usage : { day, seconds: 0, extraMinutes: 0 };
}

export function addUsage(usage: Usage, day: string, seconds: number): Usage {
  const today = forDay(usage, day);
  const add = Number.isFinite(seconds) && seconds > 0 ? Math.round(seconds) : 0;
  return { ...today, seconds: today.seconds + add };
}

export function grantExtra(usage: Usage, day: string): Usage {
  const today = forDay(usage, day);
  return { ...today, extraMinutes: today.extraMinutes + EXTRA_MINUTES };
}

/** Seconds left today, or null when there is no limit. */
export function secondsLeft(usage: Usage, day: string, limit: DailyLimit): number | null {
  if (limit === 0) return null;
  const today = forDay(usage, day);
  return Math.max(0, (limit + today.extraMinutes) * 60 - today.seconds);
}

export function isTimeUp(usage: Usage, day: string, limit: DailyLimit): boolean {
  return secondsLeft(usage, day, limit) === 0;
}

const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** Restores saved usage, falling back to an empty day when anything looks wrong. */
export function parseUsage(raw: unknown, day: string): Usage {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const r = raw as Record<string, unknown>;
    if (
      typeof r.day === 'string' &&
      DAY.test(r.day) &&
      typeof r.seconds === 'number' &&
      Number.isInteger(r.seconds) &&
      r.seconds >= 0 &&
      typeof r.extraMinutes === 'number' &&
      Number.isInteger(r.extraMinutes) &&
      r.extraMinutes >= 0
    ) {
      return forDay({ day: r.day, seconds: r.seconds, extraMinutes: r.extraMinutes }, day);
    }
  }
  return { day, seconds: 0, extraMinutes: 0 };
}
