import type { TextLine } from '../../TextLine';
import type { UnkeyedOperation } from '../../UnkeyedOperation';
import { assembleRows } from './assembleRows';
import { findFreedomTable } from './findFreedomTable';
import { tableCells } from './tableCells';
import { toFreedomOperation } from './toFreedomOperation';

export function readFreedomOperations(lines: readonly TextLine[]): UnkeyedOperation[] {
  const table = findFreedomTable(lines);
  if (table === null) return [];
  const rows = assembleRows(tableCells(table.items, table.columns));
  return rows.flatMap(toFreedomOperation).reverse();
}
