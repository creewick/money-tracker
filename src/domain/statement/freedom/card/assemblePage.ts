import type { TextItem } from '../../TextItem';
import { isOverflow } from './isOverflow';
import type { PageRows } from './PageRows';
import type { PlacedCell } from './PlacedCell';
import { placeCells } from './placeCells';
import { rowOf } from './rowOf';
import type { TableCell } from './TableCell';

export function assemblePage(cells: readonly TableCell[], carried: readonly TableCell[]): PageRows {
  const anchors = rowAnchors(cells);
  const last = anchors.at(-1);
  if (last === undefined) return { rows: [], overflow: [...carried, ...cells] };
  const content = cells.filter((cell) => cell.column !== 'date');
  const placed = placeCells(content, anchors);
  const overflow = placed.filter((cell) => isOverflow(cell, placed, last));
  const kept = [...carried.map((cell) => ({ ...cell, row: 0 })), ...without(placed, overflow)];
  return { rows: anchors.map((anchor, index) => rowOf(anchor, inRow(kept, index))), overflow };
}

function rowAnchors(cells: readonly TableCell[]): TextItem[] {
  const dates = cells.filter((cell) => cell.column === 'date').map((cell) => cell.item);
  return dates.sort((a, b) => b.y - a.y);
}

function without(placed: readonly PlacedCell[], removed: readonly PlacedCell[]): PlacedCell[] {
  return placed.filter((cell) => !removed.includes(cell));
}

function inRow(cells: readonly PlacedCell[], index: number): PlacedCell[] {
  return cells.filter((cell) => cell.row === index);
}
