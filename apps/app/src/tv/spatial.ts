export type Direction = 'up' | 'down' | 'left' | 'right';

export interface Rect {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

const center = (r: Rect) => ({ x: r.x + r.width / 2, y: r.y + r.height / 2 });

/**
 * Index of the element a remote/arrow key should move to from `from`, or -1 if none lies that way.
 * Candidates must be ahead in the pressed direction and inside a cone around it; the nearest wins, and sideways drift costs
 * double so focus moves along rows and columns the way people expect.
 */
export function pickNext(from: Rect, candidates: readonly Rect[], direction: Direction): number {
  const inCone = nearest(from, candidates, direction, true);
  if (inCone >= 0 || direction === 'left' || direction === 'right') return inCone;
  // Up/down into a shorter row: still move to the closest item in that row.
  return nearest(from, candidates, direction, false);
}

function nearest(
  from: Rect,
  candidates: readonly Rect[],
  direction: Direction,
  coneOnly: boolean,
): number {
  const a = center(from);
  let best = -1;
  let bestScore = Number.POSITIVE_INFINITY;
  candidates.forEach((rect, i) => {
    const b = center(rect);
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const ahead =
      direction === 'right' ? dx : direction === 'left' ? -dx : direction === 'down' ? dy : -dy;
    const side = direction === 'left' || direction === 'right' ? Math.abs(dy) : Math.abs(dx);
    // Must be ahead, and (first pass) within a cone around the pressed direction.
    if (ahead <= 1 || (coneOnly && side > ahead * 2)) return;
    const score = ahead + side * 2;
    if (score < bestScore) {
      bestScore = score;
      best = i;
    }
  });
  return best;
}

const KEY_DIRECTIONS: Readonly<Record<string, Direction>> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
};

export function directionForKey(key: string): Direction | undefined {
  return KEY_DIRECTIONS[key];
}

/** TV remote "back" keys: Samsung Tizen (10009), LG webOS (461), plus Escape and Backspace. */
export function isBackKey(key: string, keyCode: number): boolean {
  return key === 'Escape' || key === 'Backspace' || keyCode === 10009 || keyCode === 461;
}
