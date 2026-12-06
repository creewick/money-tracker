import type { DateSpan } from '../analytics/DateSpan';
import { addDays } from '../dates/addDays';
import { baseOccurrences } from './baseOccurrences';
import type { Plan } from './Plan';
import { PLAN_RULES } from './PLAN_RULES';
import { shiftToWorkday } from './shiftToWorkday';

type Schedule = Pick<Plan, 'repeat' | 'date' | 'earlierOnDayOff' | 'laterOnDayOff'>;

export function planOccurrences(plan: Schedule, span: DateSpan): string[] {
  if (!plan.earlierOnDayOff) return baseOccurrences(plan, span);
  const scan = PLAN_RULES.shiftScanDays;
  const wide = { from: addDays(span.from, -scan), to: addDays(span.to, scan) };
  const shifted = baseOccurrences(plan, wide).map((date) => shiftToWorkday(plan, date));
  return [...new Set(shifted)].filter((date) => date >= span.from && date <= span.to);
}
