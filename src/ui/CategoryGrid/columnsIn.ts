const CELL = 42;
const MIN_GAP = 6;
const MIN_COLUMNS = 2;

export function columnsIn(width: number, scale: number): number {
  const [cell, gap] = [CELL * scale, MIN_GAP * scale];
  return Math.max(MIN_COLUMNS, Math.floor((width + gap) / (cell + gap)));
}
