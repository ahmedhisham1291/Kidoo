export const GRID_GAP = 16;
export const MAX_CONTENT_WIDTH = 1100;

/** Columns for the section grid: 2 on phones, 3 on tablets / small windows, 4 on large screens and TVs. */
export function columnsForWidth(width: number): number {
  if (width < 600) return 2;
  if (width < 1000) return 3;
  return 4;
}

/** Tile width so `columns` tiles and their gaps exactly fill `contentWidth`. */
export function tileWidth(contentWidth: number, columns: number, gap = GRID_GAP): number {
  return Math.floor((contentWidth - gap * (columns - 1)) / columns);
}
