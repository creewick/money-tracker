import { hasMonthData } from '../../domain/year/hasMonthData';
import type { MonthTotals } from '../../domain/summary/MonthTotals';

export function monthValues(
  months: readonly MonthTotals[],
  pick: (month: MonthTotals) => number,
): (number | null)[] {
  return months.map((month) => (hasMonthData(month) ? Math.max(0, pick(month)) : null));
}
