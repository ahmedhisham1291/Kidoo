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
  it('shows more pictures to older children, always including the answer', () => {
    expect([pictureCount('3-5'), pictureCount('6-7'), pictureCount('8-9')]).toEqual([2, 3, 4]);
    const random = seededRandom(5);
    for (const age of ['3-5', '6-7', '8-9'] as const) {
      const r = makeRound(age, random);
      expect(r.options).toHaveLength(pictureCount(age));
      expect(r.options).toContain(r.target);
    }
  });
});
