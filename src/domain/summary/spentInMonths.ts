import type { Category } from '../categories/Category';
import type { StatementOperation } from '../statement/StatementOperation';
import { sumMonthTotals } from './sumMonthTotals';

export function spentInMonths(
  operations: readonly StatementOperation[],
  categories: readonly Category[],
  months: readonly string[],
): number {
  return months.reduce((sum, m) => sum + sumMonthTotals(operations, categories, m).expenses, 0);
}
