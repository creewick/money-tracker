import type { TextItem } from '../../TextItem';
import type { Column } from './Column';
import type { ColumnStarts } from './ColumnStarts';
import { columnAt } from './columnAt';
import { FREEDOM_CARD_PATTERNS } from './FREEDOM_CARD_PATTERNS';
import type { TableCell } from './TableCell';

const CELL_FORMATS: Partial<Record<Column, RegExp>> = {
  date: FREEDOM_CARD_PATTERNS.rowDate,
  amount: FREEDOM_CARD_PATTERNS.amount,
  currency: FREEDOM_CARD_PATTERNS.currency,
};

export function tableCells(items: readonly TextItem[], starts: ColumnStarts): TableCell[] {
  return items
    .map((item) => ({ column: columnAt(item.x, starts), item }))
    .filter(({ column, item }) => CELL_FORMATS[column]?.test(item.text.trim()) ?? true);
}
