import { describe, expect, it } from 'vitest';
import { directionForKey, isBackKey, pickNext, type Rect } from './spatial';

// A 3 x 2 grid of 100 x 100 tiles with 20 px gaps, plus a header button at top right.
const tile = (col: number, row: number): Rect => ({
  x: col * 120,
  y: 100 + row * 120,
  width: 100,
  height: 100,
});
const header: Rect = { x: 260, y: 0, width: 80, height: 40 };
const items = [tile(0, 0), tile(1, 0), tile(2, 0), tile(0, 1), tile(1, 1), tile(2, 1), header];

describe('pickNext', () => {
  it('moves along a row', () => {
    expect(pickNext(tile(0, 0), items, 'right')).toBe(1);
    expect(pickNext(tile(1, 0), items, 'left')).toBe(0);
  });

  it('moves down a column rather than diagonally', () => {
    expect(pickNext(tile(1, 0), items, 'down')).toBe(4);
  });

  it('reaches the header from the top row', () => {
    expect(pickNext(tile(2, 0), items, 'up')).toBe(6);
  });

  it('returns -1 at an edge', () => {
    expect(pickNext(tile(2, 1), items, 'right')).toBe(-1);
    expect(pickNext(tile(0, 1), items, 'down')).toBe(-1);
  });

  it('moves down into a shorter row even when nothing is directly below', () => {
    const wide = [0, 1, 2, 3].map((c) => tile(c, 0)).concat([tile(2, 1), tile(3, 1)]);
    expect(pickNext(tile(0, 0), wide, 'down')).toBe(4);
  });

  it('ignores the element it starts from', () => {
    expect(pickNext(tile(0, 0), [tile(0, 0)], 'right')).toBe(-1);
  });
});

describe('keys', () => {
  it('maps arrow keys and TV back keys', () => {
    expect(directionForKey('ArrowLeft')).toBe('left');
    expect(directionForKey('a')).toBeUndefined();
    expect(isBackKey('', 10009)).toBe(true);
    expect(isBackKey('', 461)).toBe(true);
    expect(isBackKey('Escape', 27)).toBe(true);
    expect(isBackKey('Enter', 13)).toBe(false);
  });
});
