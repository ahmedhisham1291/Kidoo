/** Deterministic random numbers in [0, 1) for tests and repeatable rounds (xorshift32). */
export function seededRandom(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4_294_967_296;
  };
}

/** Fisher–Yates shuffle into a new array. */
export function shuffled<T>(items: readonly T[], random: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
}

/**
 * One round: a target plus distinct distractors, in random order. `avoid` keeps the same target
 * from coming up twice in a row.
 */
export function pickRound<T>(
  pool: readonly T[],
  count: number,
  random: () => number,
  avoid?: T,
): { target: T; options: T[] } {
  if (count < 2 || count > pool.length) throw new RangeError(`bad option count ${count}`);
  const candidates = pool.filter((x) => x !== avoid);
  const target = candidates[Math.floor(random() * candidates.length)] as T;
  const others = shuffled(
    pool.filter((x) => x !== target),
    random,
  ).slice(0, count - 1);
  return { target, options: shuffled([target, ...others], random) };
}

/**
 * Difficulty for a round: games start easy and step up as the child plays (the last step
 * repeats). Every child gets the same gentle ramp, whatever their age.
 */
export function stepFor<T>(round: number, steps: readonly [T, ...T[]]): T {
  return steps[Math.min(Math.max(0, round), steps.length - 1)] as T;
}
