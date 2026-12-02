import { describe, expect, it } from 'vitest';
import { GRID_GAP, columnsForWidth, tileWidth } from './grid';

describe('columnsForWidth', () => {
  it.each([
    [320, 2],
    [599, 2],
    [600, 3],
    [999, 3],
    [1000, 4],
    [1920, 4],
  ])('%ipx wide → %i columns', (width, cols) => {
    expect(columnsForWidth(width)).toBe(cols);
  });
});

describe('tileWidth', () => {
  it('fills the row exactly, gaps included', () => {
    const w = tileWidth(350, 2);
    expect(w * 2 + GRID_GAP).toBeLessThanOrEqual(350);
    expect(w).toBe(167);
  });
});
