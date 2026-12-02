import type { GameRef } from '@tamra/core';
import type { Language } from '@tamra/i18n';

export interface GamePlayerProps {
  readonly game: GameRef;
  readonly language: Language;
  readonly label: string;
  readonly onComplete: (correct: number, total: number) => void;
  readonly onExit: () => void;
}
