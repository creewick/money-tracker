import type { CategoryMonthRow } from './CategoryMonthRow';

export function compareRows(a: CategoryMonthRow, b: CategoryMonthRow): number {
  return b.now - a.now || (b.average ?? 0) - (a.average ?? 0);
}
