import { addDays } from '../dates/addDays';
import type { DateSpan } from '../analytics/DateSpan';
import type { ChartMode } from './ChartMode';
import { periodEnd } from './periodEnd';
import { periodStart } from './periodStart';

export function chartPeriods(mode: ChartMode, first: string, last: string): DateSpan[] {
  const periods: DateSpan[] = [];
  for (let from = periodStart(first, mode); from <= last;) {
    const to = periodEnd(from, mode);
    periods.push({ from, to });
    from = addDays(to, 1);
  }
  return periods;
}
