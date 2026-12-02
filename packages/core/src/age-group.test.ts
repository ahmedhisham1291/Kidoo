import { describe, expect, it } from 'vitest';
import { ageGroupForAge, isAgeGroup } from './age-group';

describe('ageGroupForAge', () => {
  it.each([
    [3, '3-5'],
    [5, '3-5'],
    [6, '6-7'],
    [7, '6-7'],
    [8, '8-9'],
    [9, '8-9'],
  ] as const)('maps age %i to %s', (age, group) => {
    expect(ageGroupForAge(age)).toBe(group);
  });

  it.each([2, 10, 4.5, Number.NaN, -1])('rejects %s', (age) => {
    expect(() => ageGroupForAge(age)).toThrow(RangeError);
  });
});

describe('isAgeGroup', () => {
  it('accepts known groups only', () => {
    expect(isAgeGroup('6-7')).toBe(true);
    expect(isAgeGroup('10-12')).toBe(false);
    expect(isAgeGroup(6)).toBe(false);
  });
});
