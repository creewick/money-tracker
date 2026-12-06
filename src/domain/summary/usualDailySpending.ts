import type { Category } from '../categories/Category';
import type { StatementOperation } from '../statement/StatementOperation';
import { daysInMonths } from './daysInMonths';
import { earlierMonthsWithData } from './earlierMonthsWithData';
import { spentInMonths } from './spentInMonths';

export function usualDailySpending(
  operations: readonly StatementOperation[],
  categories: readonly Category[],
  month: string,
): number | null {
  const months = earlierMonthsWithData(operations, month);
  const days = daysInMonths(months);
  if (days === 0) return null;
  return spentInMonths(operations, categories, months) / days;
}
