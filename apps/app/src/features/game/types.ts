import type { AgeGroup, GameRef } from '@fanoos/core';
import type { Language } from '@fanoos/i18n';

export interface GamePlayerProps {
  readonly game: GameRef;
  readonly language: Language;
  readonly ageGroup: AgeGroup;
  readonly label: string;
  readonly onComplete: (correct: number, total: number) => void;
  readonly onExit: () => void;
}
