import { describe, expect, it } from 'vitest';
import { seededRandom } from '@fanoos/game-kit';
import { ROUNDS, makeRounds } from './logic';
import { SCENARIOS } from './scenarios';

describe('scenarios', () => {
  it('are complete in both languages', () => {
    expect(new Set(SCENARIOS.map((s) => s.id)).size).toBe(SCENARIOS.length);
    for (const s of SCENARIOS) {
      for (const text of [s.question, s.kind, s.unkind, s.why]) {
        expect(text.ar.trim()).not.toBe('');
        expect(text.en.trim()).not.toBe('');
      }
    }
  });
});

describe('makeRounds', () => {
  it('uses different situations in one game', () => {
    const rounds = makeRounds(seededRandom(1));
    expect(rounds).toHaveLength(ROUNDS);
    expect(new Set(rounds.map((r) => r.scenario.id)).size).toBe(ROUNDS);
  });

  it('puts the kind answer first and second over many games', () => {
    const firsts = new Set<boolean>();
    for (let seed = 1; seed < 20; seed++)
      makeRounds(seededRandom(seed)).forEach((r) => firsts.add(r.kindFirst));
    expect(firsts).toEqual(new Set([true, false]));
  });
});
