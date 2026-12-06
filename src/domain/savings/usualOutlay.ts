import type { Category } from '../categories/Category';
import type { StatementOperation } from '../statement/StatementOperation';
import { earlierMonthsWithData } from '../summary/earlierMonthsWithData';
import { spentInMonths } from '../summary/spentInMonths';
import type { MonthlyOutlay } from './MonthlyOutlay';
import { spentOnNeeds } from './spentOnNeeds';

export function usualOutlay(
  operations: readonly StatementOperation[],
  categories: readonly Category[],
  month: string,
): MonthlyOutlay | null {
  const months = earlierMonthsWithData(operations, month);
  if (months.length === 0) return null;
  const all = spentInMonths(operations, categories, months) / months.length;
  return { all, needs: spentOnNeeds(operations, categories, months) / months.length };
}
