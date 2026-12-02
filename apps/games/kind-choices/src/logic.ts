import { shuffled } from '@fanoos/game-kit';
import { SCENARIOS, type Scenario } from './scenarios';

export const ROUNDS = 5;

export interface Round {
  readonly scenario: Scenario;
  /** Whether the kind answer is shown first; random so position never gives it away. */
  readonly kindFirst: boolean;
}

/** Five different situations per game, each with the two answers in random order. */
export function makeRounds(random: () => number, count = ROUNDS): Round[] {
  return shuffled(SCENARIOS, random)
    .slice(0, count)
    .map((scenario) => ({ scenario, kindFirst: random() < 0.5 }));
}
