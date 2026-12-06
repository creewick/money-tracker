import type { MonthData } from './MonthData';

export function earlierMonthIndexes(page: readonly MonthData[], focus: number): number[] {
  return page.flatMap((data, index) => (index < focus && data.has && data.past ? [index] : []));
}
