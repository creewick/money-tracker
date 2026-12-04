import type { DateSpan } from '../analytics/DateSpan';
import { addDays } from '../dates/addDays';
import { daysBetween } from '../dates/daysBetween';
import { PLAN_RULES } from './PLAN_RULES';

const WEEK = PLAN_RULES.daysInWeek;

export function weeklyDates(start: string, span: DateSpan): string[] {
  const skip = Math.max(0, Math.ceil(daysBetween(start, span.from) / WEEK));
  const first = addDays(start, skip * WEEK);
  const count = Math.floor(daysBetween(first, span.to) / WEEK) + 1;
  return Array.from({ length: Math.max(0, count) }, (_, index) => addDays(first, index * WEEK));
}
