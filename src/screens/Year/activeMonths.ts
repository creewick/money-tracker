import { hasMonthData } from '../../domain/year/hasMonthData';
import type { MonthTotals } from '../../domain/summary/MonthTotals';

export function activeMonths(months: readonly MonthTotals[]): number {
  return months.filter(hasMonthData).length;
}
