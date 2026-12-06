import type { CategoryAmount } from '../summary/CategoryAmount';

export function sumAmounts(rows: readonly CategoryAmount[]): number {
  return rows.reduce((sum, row) => sum + row.amount, 0);
}
