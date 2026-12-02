import { describe, expect, it } from 'vitest';
import { parseProgress, recordStars, totalStars } from './progress';

describe('progress', () => {
  it('keeps the best result per lesson', () => {
    let p = recordStars({}, 'alif', 2);
    p = recordStars(p, 'alif', 1);
    expect(p).toEqual({ alif: 2 });
    p = recordStars(p, 'alif', 3);
    expect(p).toEqual({ alif: 3 });
  });

  it('does not create entries for zero stars', () => {
    expect(recordStars({}, 'ba', 0)).toEqual({});
  });

  it('adds up stars across lessons', () => {
    expect(totalStars({ alif: 3, ba: 1 })).toBe(4);
    expect(totalStars({})).toBe(0);
  });

  it('restores only well-formed saved data', () => {
    expect(parseProgress({ alif: 3, 'Bad Id': 2, ba: 9, ta: '2' })).toEqual({ alif: 3 });
    expect(parseProgress(null)).toEqual({});
    expect(parseProgress([1, 2])).toEqual({});
  });
});
