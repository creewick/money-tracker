import type { CategoryAmount } from '../../../domain/summary/CategoryAmount';

const PERCENT = 100;

export function sharePercent(row: CategoryAmount, rows: readonly CategoryAmount[]): number {
  const total = rows.reduce((sum, item) => sum + item.amount, 0);
  return total === 0 ? 0 : Math.round((row.amount / total) * PERCENT);
}
