const CELL = 42;
const MIN_GAP = 6;

export function columnsIn(width: number): number {
  return Math.max(2, Math.floor((width + MIN_GAP) / (CELL + MIN_GAP)));
}
