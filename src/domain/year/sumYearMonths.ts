import type { Category } from '../categories/Category';
import type { StatementOperation } from '../statement/StatementOperation';
import { sumMonthTotals } from '../summary/sumMonthTotals';
import type { MonthTotals } from '../summary/MonthTotals';
import { yearMonths } from './yearMonths';

export function sumYearMonths(
  operations: readonly StatementOperation[],
  categories: readonly Category[],
  year: string,
): MonthTotals[] {
  return yearMonths(year).map((month) => sumMonthTotals(operations, categories, month));
}
