import type { SectionColor } from '@tamra/core';

/** Tamra design tokens: the single source for colours, type, spacing and shape on every platform. */
export const colors = {
  ground: '#F3F8FF',
  surface: '#FFFFFF',
  ink: '#1E2A4A',
  inkSoft: '#4A5675',
  primary: '#2F5BEA',
  primaryPressed: '#1D3FB0',
  onPrimary: '#FFFFFF',
  star: '#FFC21A',
  shadow: '#D7E3F5',
} as const;

/** Tamra the date: the mascot, logo, app icon and splash use only these. */
export const brand = {
  date: '#B5652A',
  dateDeep: '#8A4719',
  face: '#F4C48C',
  shine: '#FFF1DC',
  leaf: '#5FCB72',
  leafDeep: '#3E9E50',
  glow: '#FFE27A',
  cheek: '#FFB8CB',
  eyeShine: '#FFFFFF',
} as const;

/** Section palette. Every tile uses ink text on a light fill (contrast ≥ 7:1). */
export const sectionPalette: Record<SectionColor, { fill: string; deep: string }> = {
  sun: { fill: '#FFD84D', deep: '#E8B800' },
  sky: { fill: '#8FD8FF', deep: '#4FB8EE' },
  mint: { fill: '#A6EBB0', deep: '#5FCB72' },
  rose: { fill: '#FFB8CB', deep: '#F27FA0' },
  lavender: { fill: '#CDBBFF', deep: '#9E85F2' },
  peach: { fill: '#FFD7C2', deep: '#F5A47A' },
};

/** Baloo 2 (Latin) and Baloo Bhaijaan 2 (Arabic) are one type family, so both languages look alike. */
export const fontFamilies = {
  en: {
    display: 'Baloo2_800ExtraBold',
    heading: 'Baloo2_600SemiBold',
    body: 'Nunito_700Bold',
    bodyStrong: 'Nunito_800ExtraBold',
  },
  ar: {
    display: 'BalooBhaijaan2_800ExtraBold',
    heading: 'BalooBhaijaan2_600SemiBold',
    body: 'BalooBhaijaan2_600SemiBold',
    bodyStrong: 'BalooBhaijaan2_700Bold',
  },
} as const;

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

export const radius = { md: 16, lg: 24, xl: 32, pill: 999 } as const;

/** Remote-control focus ring, drawn around whatever the TV remote or keyboard has selected. */
export const focus = { color: '#2F5BEA', width: 4 } as const;

/**
 * UI scale. TVs are watched from across the room ("10-foot UI"), so everything grows; very wide
 * browser windows (Samsung/LG TV web apps, big monitors) grow a little too.
 */
export function uiScaleForWidth(width: number, isTV: boolean): number {
  if (isTV) return 1.5;
  if (width >= 1600) return 1.35;
  return 1;
}

/** Small children need bigger targets than the 44 pt adult minimum. */
export const touch = { min: 64 } as const;

const sizes = {
  hero: { family: 'display', size: 32 },
  title: { family: 'display', size: 24 },
  tile: { family: 'display', size: 20 },
  body: { family: 'body', size: 16 },
  label: { family: 'bodyStrong', size: 14 },
} as const;

export type TypeRole = keyof typeof sizes;
export interface TextStyleToken {
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
}

/** Text styles for a language. Arabic gets taller lines so diacritics and descenders never clip. */
export function typeFor(language: 'ar' | 'en', scale = 1): Record<TypeRole, TextStyleToken> {
  const families = fontFamilies[language];
  const leading = language === 'ar' ? 1.5 : 1.2;
  const entries = Object.entries(sizes).map(([role, { family, size }]) => [
    role,
    {
      fontFamily: families[family],
      fontSize: Math.round(size * scale),
      lineHeight: Math.round(size * scale * leading),
    },
  ]);
  return Object.fromEntries(entries) as Record<TypeRole, TextStyleToken>;
}
