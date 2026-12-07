import { dateParts } from '../dates/dateParts';
import { daysBetween } from '../dates/daysBetween';
import { lastDayOfMonth } from '../dates/lastDayOfMonth';
import { monthOf } from '../dates/monthOf';
import { lastStatementDate } from '../summary/lastStatementDate';
import type { CalendarFacts } from './CalendarFacts';
import type { OverviewInput } from './OverviewInput';
import { OVERVIEW_RULES } from './OVERVIEW_RULES';

export function findCalendarFacts({ ledger, today }: OverviewInput): CalendarFacts {
  const month = monthOf(today);
  const last = lastStatementDate(ledger) ?? today;
  const fresh = daysBetween(last, today) <= OVERVIEW_RULES.freshDays;
  const seenDays = monthOf(last) === month ? dateParts(last).day : 0;
  const daysInMonth = dateParts(lastDayOfMonth(month)).day;
  return { month, day: dateParts(today).day, daysInMonth, last, fresh, seenDays };
}
