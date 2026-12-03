import type { RowCells } from './RowCells';
import { KASPI_CARD_PATTERNS } from './KASPI_CARD_PATTERNS';
import type { TableColumns } from './TableColumns';
import type { TextItem } from '../../TextItem';
import type { TextLine } from '../../TextLine';

const AMOUNT_SLACK = 30;

export function splitRow(line: TextLine, columns: TableColumns): RowCells {
  const date = rowDate(line.items[0]);
  const cells = date === null ? line.items : line.items.slice(1);
  const middle = joinText(cells.filter((item) => isMiddle(item, columns)));
  const details = joinText(cells.filter((item) => item.x >= columns.details));
  return { date, middle, details, inTable: startsInTable(line, columns) };
}

function rowDate(first: TextItem | undefined): string | null {
  return KASPI_CARD_PATTERNS.rowDate.exec(first?.text.trim() ?? '')?.[1] ?? null;
}

function startsInTable(line: TextLine, columns: TableColumns): boolean {
  return (line.items[0]?.x ?? 0) >= columns.amount - AMOUNT_SLACK;
}

function isMiddle(item: TextItem, columns: TableColumns): boolean {
  return item.x < columns.details && item.x >= columns.amount - AMOUNT_SLACK;
}

function joinText(items: readonly TextItem[]): string {
  return items.map((item) => item.text.trim()).join(' ');
}
