/**
 * A small adult check before settings, links or purchases (what Apple's Kids category calls a
 * "parental gate"). Multiplying two numbers from 6 to 12 is easy for adults and hard for
 * children aged 3–9 to guess, especially with only one try per question.
 */
export interface GateChallenge {
  readonly a: number;
  readonly b: number;
  readonly answer: number;
  /** Three choices in random order; exactly one equals `answer`. */
  readonly options: readonly number[];
}

const MIN = 6;
const MAX = 12;

function pick(random: () => number, min: number, max: number): number {
  return min + Math.floor(random() * (max - min + 1));
}

export function makeGateChallenge(random: () => number = Math.random): GateChallenge {
  const a = pick(random, MIN, MAX);
  const b = pick(random, MIN, MAX);
  const answer = a * b;
  // Near misses (one row up or down the times table) so the right answer doesn't stand out.
  const options = [answer, answer + a, answer - b];
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [options[i], options[j]] = [options[j] as number, options[i] as number];
  }
  return { a, b, answer, options };
}

export function passesGate(challenge: GateChallenge, choice: number): boolean {
  return choice === challenge.answer;
}
