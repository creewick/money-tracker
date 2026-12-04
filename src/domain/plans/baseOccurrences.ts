import type { DateSpan } from '../analytics/DateSpan';
import { dateParts } from '../dates/dateParts';
import { monthOf } from '../dates/monthOf';
import { dayInMonth } from '../forecast/dayInMonth';
import { monthsBetween } from '../ledger/monthsBetween';
import { monthStep } from './monthStep';
import type { Plan } from './Plan';
import { PLAN_RULES } from './PLAN_RULES';
import { weeklyDates } from './weeklyDates';

type Schedule = Pick<Plan, 'repeat' | 'date'>;

export function baseOccurrences(plan: Schedule, span: DateSpan): string[] {
  if (span.to < span.from || span.to < plan.date) return [];
  if (plan.repeat === 'once') return plan.date >= span.from ? [plan.date] : [];
  const dates = plan.repeat === 'week' ? weeklyDates(plan.date, span) : monthly(plan, span);
  return dates.filter((date) => date >= span.from && date <= span.to && date >= plan.date);
}

function monthly(plan: Schedule, span: DateSpan): string[] {
  const from = span.from > plan.date ? span.from : plan.date;
  const months = monthsBetween(`${monthOf(from)}-01`, span.to);
  const step = plan.repeat === 'year' ? PLAN_RULES.monthsInYear : 1;
  const { day } = dateParts(plan.date);
  return months.filter((m) => monthStep(plan.date, m) % step === 0).map((m) => dayInMonth(m, day));
}
