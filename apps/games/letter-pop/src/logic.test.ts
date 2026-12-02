import { describe, expect, it } from 'vitest';
import { ARABIC_LETTERS, ENGLISH_LETTERS, makeRound, optionCount, seededRandom } from './logic';

describe('letters', () => {
  it('has the 28 Arabic and 26 English letters', () => {
    expect(ARABIC_LETTERS).toHaveLength(28);
    expect(new Set(ARABIC_LETTERS).size).toBe(28);
    expect(ENGLISH_LETTERS).toHaveLength(26);
  });
});

describe('optionCount', () => {
  it('starts with 3 letters and grows to 6 over the game', () => {
    expect([0, 1, 2, 3, 4, 7].map(optionCount)).toEqual([3, 3, 4, 4, 6, 6]);
  });
});

describe('makeRound', () => {
  it('includes the target once among distinct options', () => {
    const random = seededRandom(42);
    for (let i = 0; i < 200; i++) {
      const { target, options } = makeRound(ARABIC_LETTERS, 6, random);
      expect(options).toHaveLength(6);
      expect(new Set(options).size).toBe(6);
      expect(options.filter((o) => o === target)).toHaveLength(1);
    }
  });

  it('does not repeat the previous target', () => {
    const random = seededRandom(7);
    for (let i = 0; i < 100; i++) {
      expect(makeRound(ENGLISH_LETTERS, 3, random, 'A').target).not.toBe('A');
    }
  });

  it('puts the answer in different positions', () => {
    const random = seededRandom(3);
    const positions = new Set(
      Array.from({ length: 50 }, () => {
        const r = makeRound(ENGLISH_LETTERS, 4, random);
        return r.options.indexOf(r.target);
      }),
    );
    expect(positions.size).toBe(4);
  });

  it('rejects impossible option counts', () => {
    expect(() => makeRound(ENGLISH_LETTERS, 1, Math.random)).toThrow(RangeError);
  });
});
