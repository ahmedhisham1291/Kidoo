import { stepFor } from '@fanoos/game-kit';

export const ARABIC_LETTERS = [...'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'];
export const ENGLISH_LETTERS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
export const ROUNDS = 5;

/** Letters to choose from in each round: starts with 3 and grows to 6 as the child plays. */
export const OPTION_STEPS = [3, 3, 4, 4, 6] as const;

export function optionCount(round: number): number {
  return stepFor(round, OPTION_STEPS);
}

export interface Round {
  readonly target: string;
  readonly options: readonly string[];
}

/** Picks a target and distinct distractors; `random` returns [0, 1) (injected for tests). */
export function makeRound(
  letters: readonly string[],
  count: number,
  random: () => number,
  avoid?: string,
): Round {
  if (count < 2 || count > letters.length) throw new RangeError(`bad option count ${count}`);
  const pool = letters.filter((l) => l !== avoid);
  const pick = (from: string[]) => from.splice(Math.floor(random() * from.length), 1)[0] as string;
  const remaining = [...pool];
  const target = pick(remaining);
  const options = [target];
  const others = letters.filter((l) => l !== target);
  while (options.length < count) options.push(pick(others));
  // Fisher–Yates so the answer is not always first.
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [options[i], options[j]] = [options[j] as string, options[i] as string];
  }
  return { target, options };
}

/** Deterministic random numbers for tests and repeatable rounds. */
export function seededRandom(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4_294_967_296;
  };
}
