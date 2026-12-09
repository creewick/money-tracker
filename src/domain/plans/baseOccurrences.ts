import type { DateSpan } from '../analytics/DateSpan';
import { dateParts } from '../dates/dateParts';
import { monthOf } from '../dates/monthOf';
import { dayInMonth } from '../forecast/dayInMonth';
import { monthsBetween } from '../ledger/monthsBetween';
import { monthStep } from './monthStep';
import type { Plan } from './Plan';
import { REPEAT_CADENCE } from './REPEAT_CADENCE';
import { weeklyDates } from './weeklyDates';

type Schedule = Pick<Plan, 'repeat' | 'date'>;

export function baseOccurrences(plan: Schedule, span: DateSpan): string[] {
  if (span.to < span.from || span.to < plan.date) return [];
  if (plan.repeat === 'once') return plan.date >= span.from ? [plan.date] : [];
  const dates = repeatedDates(plan, span);
  return dates.filter((date) => date >= span.from && date <= span.to && date >= plan.date);
}

function repeatedDates(plan: Schedule, span: DateSpan): string[] {
  const cadence = REPEAT_CADENCE[plan.repeat];
  if (cadence.unit === 'once') return [];
  return cadence.unit === 'days'
    ? weeklyDates(plan.date, span, cadence.every)
    : monthly(plan, span, cadence.every);
}

function monthly(plan: Schedule, span: DateSpan, step: number): string[] {
  const from = span.from > plan.date ? span.from : plan.date;
  const months = monthsBetween(`${monthOf(from)}-01`, span.to);
  const { day } = dateParts(plan.date);
  return months.filter((m) => monthStep(plan.date, m) % step === 0).map((m) => dayInMonth(m, day));
}
