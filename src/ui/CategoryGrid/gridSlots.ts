import { EXPAND_SLOT } from './EXPAND_SLOT';
import { firstRow } from './firstRow';

export function gridSlots(ids: readonly string[], selected: string, columns: number): string[] {
  const row = firstRow(ids, selected, columns);
  return row.length < ids.length ? [...row, EXPAND_SLOT] : row;
}
