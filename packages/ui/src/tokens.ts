import type { SectionColor } from '@kidoo/core';

/** Kidoo design tokens: the single source for colours, type, spacing and shape on every platform. */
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

/** Section palette. Every tile uses ink text on a light fill (contrast ≥ 7:1). */
export const sectionPalette: Record<SectionColor, { fill: string; deep: string }> = {
  sun: { fill: '#FFD84D', deep: '#E8B800' },
  sky: { fill: '#8FD8FF', deep: '#4FB8EE' },
  mint: { fill: '#A6EBB0', deep: '#5FCB72' },
  rose: { fill: '#FFB8CB', deep: '#F27FA0' },
  lavender: { fill: '#CDBBFF', deep: '#9E85F2' },
  peach: { fill: '#FFD7C2', deep: '#F5A47A' },
};

export const fonts = {
  display: 'Baloo2_800ExtraBold',
  heading: 'Baloo2_600SemiBold',
  body: 'Nunito_700Bold',
  bodyStrong: 'Nunito_800ExtraBold',
} as const;

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

export const radius = { md: 16, lg: 24, xl: 32, pill: 999 } as const;

/** Small children need bigger targets than the 44 pt adult minimum. */
export const touch = { min: 64 } as const;

export const type = {
  hero: { fontFamily: fonts.display, fontSize: 32, lineHeight: 36 },
  title: { fontFamily: fonts.display, fontSize: 24, lineHeight: 28 },
  tile: { fontFamily: fonts.display, fontSize: 20, lineHeight: 24 },
  body: { fontFamily: fonts.body, fontSize: 16, lineHeight: 22 },
  label: { fontFamily: fonts.bodyStrong, fontSize: 14, lineHeight: 18 },
} as const;
