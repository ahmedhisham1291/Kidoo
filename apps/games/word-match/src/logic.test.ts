import { describe, expect, it } from 'vitest';
import { seededRandom } from '@fanoos/game-kit';
import { makeRound, pictureCount } from './logic';
import { WORDS } from './words';

describe('words', () => {
  it('has unique ids and both languages for every word', () => {
    expect(new Set(WORDS.map((w) => w.id)).size).toBe(WORDS.length);
    for (const w of WORDS) {
      expect(w.word.ar.length).toBeGreaterThan(0);
      expect(w.word.en.length).toBeGreaterThan(0);
      expect(w.picture).not.toMatch(/<script|on\w+=|href|xlink/i);
    }
  });
});

describe('makeRound', () => {
  it('adds pictures as the game goes on, always including the answer', () => {
    expect([0, 1, 2, 3, 4].map(pictureCount)).toEqual([2, 3, 3, 4, 4]);
    const random = seededRandom(5);
    for (let round = 0; round < 5; round++) {
      const r = makeRound(round, random);
      expect(r.options).toHaveLength(pictureCount(round));
      expect(r.options).toContain(r.target);
    }
  });
});
