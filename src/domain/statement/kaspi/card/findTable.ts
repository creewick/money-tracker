import { KASPI_CARD_PATTERNS } from './KASPI_CARD_PATTERNS';
import type { TableColumns } from './TableColumns';
import type { TextLine } from '../../TextLine';

const AMOUNT_OFFSET = 40;
const OPERATION_OFFSET = 20;
const DETAILS_OFFSET = 6;

type Table = { columns: TableColumns; rows: readonly TextLine[] };

export function findTable(lines: readonly TextLine[]): Table | null {
  const headerIndex = lines.findIndex(isHeader);
  const header = lines[headerIndex];
  if (header === undefined) return null;
  return { columns: columnsOf(header), rows: rowsAfter(lines, headerIndex) };
}

function isHeader(line: TextLine): boolean {
  return xOf(line, 'Дата') !== null && xOf(line, 'Детали') !== null;
}

function xOf(line: TextLine, word: string): number | null {
  return line.items.find((item) => item.text.trim() === word)?.x ?? null;
}

function columnsOf(header: TextLine): TableColumns {
  return {
    amount: (xOf(header, 'Дата') ?? 0) + AMOUNT_OFFSET,
    operation: (xOf(header, 'Операция') ?? 0) - OPERATION_OFFSET,
    details: (xOf(header, 'Детали') ?? 0) - DETAILS_OFFSET,
  };
}

function rowsAfter(lines: readonly TextLine[], headerIndex: number): readonly TextLine[] {
  const rest = lines.slice(headerIndex + 1);
  const end = rest.findIndex((line) => KASPI_CARD_PATTERNS.tableEnd.test(line.text));
  return end === -1 ? rest : rest.slice(0, end);
}
