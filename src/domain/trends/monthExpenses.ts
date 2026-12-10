import type { Category } from '../categories/Category';
import type { StatementOperation } from '../statement/StatementOperation';
import { sumMonthTotals } from '../summary/sumMonthTotals';

export function monthExpenses(
  operations: readonly StatementOperation[],
  categories: readonly Category[],
  month: string,
): number {
  return sumMonthTotals(operations, categories, month).expenses;
}
