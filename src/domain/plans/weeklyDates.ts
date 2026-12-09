import type { DateSpan } from '../analytics/DateSpan';
import { addDays } from '../dates/addDays';
import { daysBetween } from '../dates/daysBetween';
import { PLAN_RULES } from './PLAN_RULES';

export function weeklyDates(
  start: string,
  span: DateSpan,
  every: number = PLAN_RULES.daysInWeek,
): string[] {
  const skip = Math.max(0, Math.ceil(daysBetween(start, span.from) / every));
  const first = addDays(start, skip * every);
  const count = Math.floor(daysBetween(first, span.to) / every) + 1;
  return Array.from({ length: Math.max(0, count) }, (_, index) => addDays(first, index * every));
}
