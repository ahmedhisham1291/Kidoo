export const AGE_GROUPS = ['3-5', '6-7', '8-9'] as const;

export type AgeGroup = (typeof AGE_GROUPS)[number];

export const MIN_AGE = 3;
export const MAX_AGE = 9;

/** Maps a child's age in whole years to the content age group. */
export function ageGroupForAge(age: number): AgeGroup {
  if (!Number.isInteger(age) || age < MIN_AGE || age > MAX_AGE) {
    throw new RangeError(`Age must be a whole number from ${MIN_AGE} to ${MAX_AGE}, got ${age}`);
  }
  if (age <= 5) return '3-5';
  if (age <= 7) return '6-7';
  return '8-9';
}

export function isAgeGroup(value: unknown): value is AgeGroup {
  return typeof value === 'string' && (AGE_GROUPS as readonly string[]).includes(value);
}
