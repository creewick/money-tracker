import type { DateSpan } from '../analytics/DateSpan';
import { lastDayOfMonth } from '../dates/lastDayOfMonth';
import { monthsBetween } from '../ledger/monthsBetween';

export function fullMonths({ from, to }: DateSpan): string[] {
  return monthsBetween(from, to).filter((m) => `${m}-01` >= from && lastDayOfMonth(m) <= to);
}
