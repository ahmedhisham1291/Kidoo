import { describe, expect, it } from 'vitest';
import {
  addUsage,
  dayKey,
  grantExtra,
  isDailyLimit,
  isTimeUp,
  parseUsage,
  secondsLeft,
  type Usage,
} from './screen-time';

const D1 = '2026-12-02';
const D2 = '2026-12-03';
const empty: Usage = { day: D1, seconds: 0, extraMinutes: 0 };

describe('dayKey', () => {
  it('uses the local calendar date, zero-padded', () => {
    expect(dayKey(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });
});

describe('limits', () => {
  it('no limit never runs out', () => {
    expect(secondsLeft(addUsage(empty, D1, 99999), D1, 0)).toBeNull();
    expect(isTimeUp(addUsage(empty, D1, 99999), D1, 0)).toBe(false);
  });

  it('counts down and stops at zero', () => {
    const used = addUsage(empty, D1, 14 * 60);
    expect(secondsLeft(used, D1, 15)).toBe(60);
    expect(isTimeUp(used, D1, 15)).toBe(false);
    const over = addUsage(used, D1, 120);
    expect(secondsLeft(over, D1, 15)).toBe(0);
    expect(isTimeUp(over, D1, 15)).toBe(true);
  });

  it('extra minutes from a parent apply today only', () => {
    const over = addUsage(empty, D1, 15 * 60);
    const more = grantExtra(over, D1);
    expect(secondsLeft(more, D1, 15)).toBe(15 * 60);
    expect(secondsLeft(more, D2, 15)).toBe(15 * 60);
    expect(grantExtra(more, D2).extraMinutes).toBe(15);
  });

  it('a new day starts from zero', () => {
    const over = addUsage(empty, D1, 3600);
    expect(isTimeUp(over, D2, 15)).toBe(false);
    expect(addUsage(over, D2, 10)).toEqual({ day: D2, seconds: 10, extraMinutes: 0 });
  });

  it('ignores negative or invalid amounts', () => {
    expect(addUsage(empty, D1, -50).seconds).toBe(0);
    expect(addUsage(empty, D1, Number.NaN).seconds).toBe(0);
  });

  it('knows the allowed limits', () => {
    expect(isDailyLimit(30)).toBe(true);
    expect(isDailyLimit(20)).toBe(false);
    expect(isDailyLimit('30')).toBe(false);
  });
});

describe('parseUsage', () => {
  it('restores today and resets older days', () => {
    expect(parseUsage({ day: D1, seconds: 60, extraMinutes: 15 }, D1)).toEqual({
      day: D1,
      seconds: 60,
      extraMinutes: 15,
    });
    expect(parseUsage({ day: D1, seconds: 60, extraMinutes: 0 }, D2)).toEqual({
      day: D2,
      seconds: 0,
      extraMinutes: 0,
    });
  });

  it('drops malformed data', () => {
    for (const bad of [
      null,
      [],
      'x',
      { day: 'today', seconds: 1, extraMinutes: 0 },
      { day: D1, seconds: -1, extraMinutes: 0 },
    ]) {
      expect(parseUsage(bad, D1)).toEqual(empty);
    }
  });
});
