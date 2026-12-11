import type { DateSpan } from '../analytics/DateSpan';
import { lastDayOfMonth } from '../dates/lastDayOfMonth';
import { pageMonths } from '../monthly/pageMonths';
import type { MonthSpan } from '../monthly/MonthSpan';

export function savingsPagePeriod(from: string, span: MonthSpan): DateSpan {
  const months = pageMonths(from, span);
  return { from: `${from}-01`, to: lastDayOfMonth(months.at(-1) ?? from) };
}
