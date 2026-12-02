import type { AgeGroup } from '@fanoos/core';
import { shuffled } from '@fanoos/game-kit';

/** Letters with simple, mostly single-stroke shapes, easiest first. */
export const ARABIC_LETTERS = [...'ابتدرسصطعلمنوه'];
export const ENGLISH_LETTERS = [...'ILOCUTVJSZAMNWP'];

/** Younger children trace fewer letters per game. */
export function roundsFor(ageGroup: AgeGroup): number {
  return ageGroup === '3-5' ? 3 : 4;
}

export function pickLetters(
  letters: readonly string[],
  count: number,
  random: () => number,
): string[] {
  return shuffled([...new Set(letters)], random).slice(0, count);
}

export interface TraceScore {
  /** Share of the letter's cells the child's line went over. */
  readonly coverage: number;
  /** Share of the child's line that stayed on (or next to) the letter. */
  readonly accuracy: number;
}

/**
 * Compares the letter's shape with the child's drawing on the same small grid (1 = filled).
 * `nearLetter` is the letter grown by a cell or two, so a slightly wobbly line still counts.
 */
export function scoreTrace(
  letter: ArrayLike<number>,
  nearLetter: ArrayLike<number>,
  ink: ArrayLike<number>,
): TraceScore {
  let letterCells = 0;
  let covered = 0;
  let inkCells = 0;
  let onTarget = 0;
  for (let i = 0; i < letter.length; i++) {
    if (letter[i]) {
      letterCells += 1;
      if (ink[i]) covered += 1;
    }
    if (ink[i]) {
      inkCells += 1;
      if (nearLetter[i]) onTarget += 1;
    }
  }
  return {
    coverage: letterCells === 0 ? 0 : covered / letterCells,
    accuracy: inkCells === 0 ? 0 : onTarget / inkCells,
  };
}

/** Generous on purpose: the goal is practice and confidence, not handwriting marks. */
export function passes(score: TraceScore): boolean {
  return score.coverage >= 0.45 && score.accuracy >= 0.6;
}

/** Grows filled cells by `radius` in every direction on a `size`×`size` grid. */
export function dilate(cells: ArrayLike<number>, size: number, radius: number): Uint8Array {
  const out = new Uint8Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (!cells[y * size + x]) continue;
      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < size && ny < size) out[ny * size + nx] = 1;
        }
      }
    }
  }
  return out;
}
