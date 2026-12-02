import { describe, expect, it } from 'vitest';
import { SECTION_COLORS } from '@fanoos/core';
import { colors, sectionPalette, typeFor, uiScaleForWidth } from './tokens';

/** WCAG relative luminance contrast ratio between two #RRGGBB colours. */
function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    }) as [number, number, number];
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

describe('design tokens', () => {
  it('has a palette entry for every admin-selectable section colour', () => {
    expect(Object.keys(sectionPalette).sort()).toEqual([...SECTION_COLORS].sort());
  });

  it.each(SECTION_COLORS)('ink text on %s tiles meets WCAG AAA (7:1)', (name) => {
    expect(contrast(colors.ink, sectionPalette[name].fill)).toBeGreaterThanOrEqual(7);
  });

  it('white on primary buttons meets WCAG AA (4.5:1)', () => {
    expect(contrast(colors.onPrimary, colors.primary)).toBeGreaterThanOrEqual(4.5);
  });

  it('uses the Arabic font family and taller lines for Arabic', () => {
    const ar = typeFor('ar').body;
    const en = typeFor('en').body;
    expect(ar.fontFamily).toMatch(/^BalooBhaijaan2_/);
    expect(en.fontFamily).toMatch(/^Nunito_/);
    expect(ar.lineHeight).toBeGreaterThan(en.lineHeight);
  });

  it('scales the UI up for TVs and very wide screens only', () => {
    expect(uiScaleForWidth(390, false)).toBe(1);
    expect(uiScaleForWidth(1280, false)).toBe(1);
    expect(uiScaleForWidth(1920, false)).toBe(1.35);
    expect(uiScaleForWidth(960, true)).toBe(1.5);
  });

  it('scales type sizes with the UI scale', () => {
    expect(typeFor('en', 1.5).title.fontSize).toBe(36);
    expect(typeFor('en').title.fontSize).toBe(24);
  });
});
