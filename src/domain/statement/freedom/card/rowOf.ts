import type { TextItem } from '../../TextItem';
import type { Column } from './Column';
import type { FreedomRow } from './FreedomRow';
import type { TableCell } from './TableCell';

export function rowOf(anchor: TextItem, cells: readonly TableCell[]): FreedomRow {
  const text = (column: Column): string => joinCell(cells.filter((c) => c.column === column));
  return {
    date: anchor.text.trim(),
    amount: text('amount'),
    currency: text('currency'),
    operation: text('operation'),
    details: text('details'),
  };
}

function joinCell(cells: readonly TableCell[]): string {
  const items = cells.map((cell) => cell.item).sort(byReadingOrder);
  return items
    .map((item) => item.text.trim())
    .join(' ')
    .replace(/\s+/g, ' ');
}

function byReadingOrder(a: TextItem, b: TextItem): number {
  return a.page - b.page || b.y - a.y || a.x - b.x;
}
