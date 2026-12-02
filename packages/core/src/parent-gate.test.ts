import { describe, expect, it } from 'vitest';
import { makeGateChallenge, passesGate } from './parent-gate';

function seeded(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('makeGateChallenge', () => {
  it('asks a 6–12 times-table question with three distinct choices, one correct', () => {
    for (let seed = 1; seed < 300; seed++) {
      const c = makeGateChallenge(seeded(seed));
      expect(c.a).toBeGreaterThanOrEqual(6);
      expect(c.a).toBeLessThanOrEqual(12);
      expect(c.b).toBeGreaterThanOrEqual(6);
      expect(c.b).toBeLessThanOrEqual(12);
      expect(c.answer).toBe(c.a * c.b);
      expect(new Set(c.options).size).toBe(3);
      expect(c.options.filter((o) => o === c.answer)).toHaveLength(1);
      expect(c.options.every((o) => o > 0)).toBe(true);
    }
  });

  it('does not always put the answer in the same place', () => {
    const places = new Set<number>();
    for (let seed = 1; seed < 50; seed++) {
      const c = makeGateChallenge(seeded(seed));
      places.add(c.options.indexOf(c.answer));
    }
    expect(places.size).toBe(3);
  });
});

describe('passesGate', () => {
  it('accepts only the product', () => {
    const c = makeGateChallenge(seeded(7));
    expect(passesGate(c, c.answer)).toBe(true);
    for (const o of c.options.filter((o) => o !== c.answer)) expect(passesGate(c, o)).toBe(false);
  });
});
