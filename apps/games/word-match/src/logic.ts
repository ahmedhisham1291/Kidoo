import type { AgeGroup } from '@fanoos/core';
import { choicesFor, pickRound } from '@fanoos/game-kit';
import { WORDS, type Word } from './words';

export const ROUNDS = 5;

/** Pictures shown per round: 2 for 3–5, 3 for 6–7, 4 for 8–9. */
export function pictureCount(ageGroup: AgeGroup): number {
  return choicesFor(ageGroup, [2, 3, 4]);
}

export function makeRound(
  ageGroup: AgeGroup,
  random: () => number,
  avoid?: Word,
): { target: Word; options: Word[] } {
  return pickRound(WORDS, pictureCount(ageGroup), random, avoid);
}
