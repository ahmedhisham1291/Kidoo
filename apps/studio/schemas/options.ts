import {
  AGE_GROUPS,
  SECTION_COLORS,
  SECTION_KINDS,
  type AgeGroup,
  type SectionColor,
  type SectionKind,
} from '@fanoos/core';

/** Admin-facing labels. Values come from @fanoos/core, so the Studio and the apps never disagree. */
const kindLabels: Record<SectionKind, string> = {
  letters: 'Letters',
  words: 'Words',
  manners: 'Good manners',
  games: 'Games',
  videos: 'Videos & songs',
};

const colorLabels: Record<SectionColor, string> = {
  sun: 'Sun (yellow)',
  sky: 'Sky (blue)',
  mint: 'Mint (green)',
  rose: 'Rose (pink)',
  lavender: 'Lavender (purple)',
  peach: 'Peach (orange)',
};

const ageLabels: Record<AgeGroup, string> = {
  '3-5': 'Ages 3–5',
  '6-7': 'Ages 6–7',
  '8-9': 'Ages 8–9',
};

export const kindOptions = SECTION_KINDS.map((value) => ({ value, title: kindLabels[value] }));
export const colorOptions = SECTION_COLORS.map((value) => ({ value, title: colorLabels[value] }));
export const ageGroupOptions = AGE_GROUPS.map((value) => ({ value, title: ageLabels[value] }));
