import { describe, expect, it } from 'vitest';
import { seededRandom } from '@fanoos/game-kit';
import { ARABIC_LETTERS, dilate, passes, pickLetters, roundsFor, scoreTrace } from './logic';

const SIZE = 8;
function grid(cells: [number, number][]): Uint8Array {
  const g = new Uint8Array(SIZE * SIZE);
  for (const [x, y] of cells) g[y * SIZE + x] = 1;
  return g;
}
// A vertical bar, like "ا" or "I".
const bar = grid([2, 3, 4, 5, 6].map((y) => [4, y] as [number, number]));
const near = dilate(bar, SIZE, 1);

describe('scoreTrace', () => {
  it('passes a line drawn along the letter', () => {
    const s = scoreTrace(bar, near, bar);
    expect(s).toEqual({ coverage: 1, accuracy: 1 });
    expect(passes(s)).toBe(true);
  });

  it('accepts a slightly wobbly line', () => {
    const wobbly = grid([
      [4, 2],
      [5, 3],
      [4, 4],
      [3, 5],
      [4, 6],
    ]);
    expect(passes(scoreTrace(bar, near, wobbly))).toBe(true);
  });

  it('rejects scribbling over the whole box', () => {
    const all = new Uint8Array(SIZE * SIZE).fill(1);
    expect(passes(scoreTrace(bar, near, all))).toBe(false);
  });

  it('rejects a tiny dot or nothing', () => {
    expect(passes(scoreTrace(bar, near, grid([[4, 4]])))).toBe(false);
    expect(passes(scoreTrace(bar, near, new Uint8Array(SIZE * SIZE)))).toBe(false);
  });
});

describe('dilate', () => {
  it('grows a cell into a square', () => {
    const one = grid([[3, 3]]);
    expect(dilate(one, SIZE, 1).reduce((a, b) => a + b, 0)).toBe(9);
    expect(dilate(grid([[0, 0]]), SIZE, 1).reduce((a, b) => a + b, 0)).toBe(4);
  });
});

describe('letters', () => {
  it('picks distinct letters, fewer for the youngest', () => {
    expect(roundsFor('3-5')).toBe(3);
    expect(roundsFor('8-9')).toBe(4);
    const picked = pickLetters(ARABIC_LETTERS, 4, seededRandom(2));
    expect(new Set(picked).size).toBe(4);
  });
});
