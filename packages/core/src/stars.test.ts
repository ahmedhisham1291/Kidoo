import { describe, expect, it } from 'vitest';
import { starsForAttempt } from './stars';

describe('starsForAttempt', () => {
  it.each([
    [3, 3, 3],
    [2, 3, 2],
    [1, 3, 1],
    [0, 3, 0],
    [7, 10, 2],
    [4, 10, 1],
    [3, 10, 0],
  ] as const)('%i of %i correct gives %i stars', (correct, total, stars) => {
    expect(starsForAttempt(correct, total)).toBe(stars);
  });

  it.each([
    [1, 0],
    [-1, 3],
    [4, 3],
    [1.5, 3],
  ])('rejects correct=%s total=%s', (correct, total) => {
    expect(() => starsForAttempt(correct, total)).toThrow(RangeError);
  });
});
