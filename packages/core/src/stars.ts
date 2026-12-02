export type Stars = 0 | 1 | 2 | 3;

/**
 * Stars earned for one attempt at a lesson activity.
 * All correct = 3, at least two thirds = 2, at least one third = 1, otherwise 0.
 */
export function starsForAttempt(correct: number, total: number): Stars {
  if (!Number.isInteger(total) || total <= 0) {
    throw new RangeError(`total must be a positive whole number, got ${total}`);
  }
  if (!Number.isInteger(correct) || correct < 0 || correct > total) {
    throw new RangeError(`correct must be a whole number from 0 to ${total}, got ${correct}`);
  }
  if (correct === total) return 3;
  if (correct * 3 >= total * 2) return 2;
  if (correct * 3 >= total) return 1;
  return 0;
}
