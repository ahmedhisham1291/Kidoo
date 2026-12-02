import { describe, expect, it } from 'vitest';
import { BUDGETS, overBudget } from './check-budgets.mjs';

describe('speed budgets', () => {
  it('passes within limits and names every limit that is exceeded', () => {
    const ok = { firstPage: 100, videoPlayer: 100, games: [{ id: 'a', size: 100 }] };
    expect(overBudget(ok)).toEqual([]);
    const heavy = {
      firstPage: BUDGETS.firstPage + 1,
      videoPlayer: BUDGETS.videoPlayer + 1,
      games: [{ id: 'big', size: BUDGETS.game + 1 }],
    };
    expect(overBudget(heavy)).toHaveLength(3);
  });
});
