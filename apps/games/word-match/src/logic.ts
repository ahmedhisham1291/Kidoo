import { pickRound, stepFor } from '@fanoos/game-kit';
import { WORDS, type Word } from './words';

export const ROUNDS = 5;

/** Pictures per round: starts with 2 and grows to 4 as the child plays. */
export const PICTURE_STEPS = [2, 3, 3, 4, 4] as const;

export function pictureCount(round: number): number {
  return stepFor(round, PICTURE_STEPS);
}

export function makeRound(
  round: number,
  random: () => number,
  avoid?: Word,
): { target: Word; options: Word[] } {
  return pickRound(WORDS, pictureCount(round), random, avoid);
}
