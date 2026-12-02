import { describe, expect, it } from 'vitest';
import { pickRound, seededRandom, shuffled, stepFor } from './random';

describe('seededRandom', () => {
  it('repeats for the same seed and stays in [0, 1)', () => {
    const a = seededRandom(42);
    const b = seededRandom(42);
    for (let i = 0; i < 100; i++) {
      const x = a();
      expect(x).toBe(b());
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThan(1);
    }
  });
});

describe('shuffled', () => {
  it('keeps every item and leaves the input alone', () => {
    const input = [1, 2, 3, 4, 5];
    const out = shuffled(input, seededRandom(3));
    expect([...out].sort()).toEqual(input);
    expect(input).toEqual([1, 2, 3, 4, 5]);
  });
});

describe('pickRound', () => {
  const pool = ['a', 'b', 'c', 'd', 'e', 'f'];

  it('includes the target once among distinct options', () => {
    for (let seed = 1; seed < 200; seed++) {
      const r = pickRound(pool, 4, seededRandom(seed));
      expect(r.options).toHaveLength(4);
      expect(new Set(r.options).size).toBe(4);
      expect(r.options.filter((o) => o === r.target)).toHaveLength(1);
    }
  });

  it('never repeats the previous target', () => {
    const random = seededRandom(9);
    let prev: string | undefined;
    for (let i = 0; i < 200; i++) {
      const r = pickRound(pool, 3, random, prev);
      expect(r.target).not.toBe(prev);
      prev = r.target;
    }
  });

  it('rejects impossible counts', () => {
    expect(() => pickRound(pool, 1, Math.random)).toThrow(RangeError);
    expect(() => pickRound(pool, 7, Math.random)).toThrow(RangeError);
  });
});

describe('stepFor', () => {
  it('steps up each round and then stays at the hardest step', () => {
    const steps = [2, 3, 4] as const;
    expect([0, 1, 2, 3, 9].map((r) => stepFor(r, steps))).toEqual([2, 3, 4, 4, 4]);
    expect(stepFor(-1, steps)).toBe(2);
  });
});
