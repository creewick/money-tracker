import type { MonthTotals } from '../summary/MonthTotals';

export function hasMonthData({ income, expenses }: MonthTotals): boolean {
  return income !== 0 || expenses !== 0;
}
