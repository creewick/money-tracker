import type { TextItem } from '../../TextItem';
import type { PlacedCell } from './PlacedCell';

const HALF_LINE = 7;

export function isOverflow(
  cell: PlacedCell,
  placed: readonly PlacedCell[],
  last: TextItem,
): boolean {
  const depth = last.y - cell.item.y;
  if (depth <= HALF_LINE) return false;
  return depth > heightAbove(cell, placed, last) + HALF_LINE;
}

function heightAbove(cell: PlacedCell, placed: readonly PlacedCell[], last: TextItem): number {
  const sameCell = placed.filter((other) => other.row === cell.row && other.column === cell.column);
  return Math.max(last.y, ...sameCell.map((other) => other.item.y)) - last.y;
}
