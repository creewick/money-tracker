import type { MonthData } from './MonthData';

export function lastMonthWithData(page: readonly MonthData[]): number {
  return page.map((data) => data.has).lastIndexOf(true);
}
