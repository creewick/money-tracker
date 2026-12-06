import type { MonthData } from './MonthData';
import type { MonthSpan } from './MonthSpan';
import { pageMonths } from './pageMonths';

export function pageData(
  byMonth: ReadonlyMap<string, MonthData>,
  from: string,
  span: MonthSpan,
): MonthData[] {
  return pageMonths(from, span).flatMap((month) => byMonth.get(month) ?? []);
}
