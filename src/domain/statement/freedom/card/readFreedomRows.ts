import type { TextLine } from '../../TextLine';
import { assembleRows } from './assembleRows';
import { findFreedomTable } from './findFreedomTable';
import type { FreedomRow } from './FreedomRow';
import { tableCells } from './tableCells';

export function readFreedomRows(lines: readonly TextLine[]): readonly FreedomRow[] {
  const table = findFreedomTable(lines);
  if (table === null) return [];
  return assembleRows(tableCells(table.items, table.columns));
}
