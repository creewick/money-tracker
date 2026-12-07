import type { TextLine } from '../../TextLine';
import type { UnkeyedOperation } from '../../UnkeyedOperation';
import { readFreedomRows } from './readFreedomRows';
import { toFreedomOperation } from './toFreedomOperation';

export function readFreedomOperations(
  lines: readonly TextLine[],
  dollarRate: number | null,
): UnkeyedOperation[] {
  const rows = readFreedomRows(lines);
  return rows.flatMap((row) => toFreedomOperation(row, dollarRate)).reverse();
}
