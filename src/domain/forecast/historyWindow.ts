import type { DateSpan } from '../analytics/DateSpan';
import { addDays } from '../dates/addDays';

export function historyWindow(first: string, last: string, days: number): DateSpan {
  const start = addDays(last, -days);
  return { from: first > start ? first : start, to: last };
}
