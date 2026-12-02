import { describe, expect, it } from 'vitest';
import { SECTION_COLORS, SECTION_KINDS } from '@fanoos/core';
import { colorOptions, kindOptions } from './options';

describe('Studio options stay in sync with the apps', () => {
  it('offers exactly the section kinds the apps understand', () => {
    expect(kindOptions.map((o) => o.value)).toEqual([...SECTION_KINDS]);
  });

  it('offers exactly the palette colours', () => {
    expect(colorOptions.map((o) => o.value)).toEqual([...SECTION_COLORS]);
  });

  it('gives every option a readable label', () => {
    for (const o of [...kindOptions, ...colorOptions]) {
      expect(o.title.length).toBeGreaterThan(2);
    }
  });
});
