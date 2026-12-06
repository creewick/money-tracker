import type { TextItem } from '../../TextItem';
import type { PlacedCell } from './PlacedCell';
import { rowIndexOf } from './rowIndexOf';
import type { TableCell } from './TableCell';

export function placeCells(
  cells: readonly TableCell[],
  anchors: readonly TextItem[],
): PlacedCell[] {
  const anchorYs = anchors.map((anchor) => anchor.y);
  return cells.map((cell) => {
    const columnYs = yOfColumn(cells, cell);
    return { ...cell, row: rowIndexOf({ y: cell.item.y, anchors: anchorYs, columnYs }) };
  });
}

function yOfColumn(cells: readonly TableCell[], cell: TableCell): number[] {
  return cells.filter((other) => other.column === cell.column).map((other) => other.item.y);
}
