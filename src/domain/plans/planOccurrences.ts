import type { DateSpan } from '../analytics/DateSpan';
import { addDays } from '../dates/addDays';
import { baseOccurrences } from './baseOccurrences';
import type { Plan } from './Plan';
import { PLAN_RULES } from './PLAN_RULES';
import { previousWorkday } from './previousWorkday';

type Schedule = Pick<Plan, 'repeat' | 'date' | 'earlierOnDayOff'>;

export function planOccurrences(plan: Schedule, span: DateSpan): string[] {
  if (!plan.earlierOnDayOff) return baseOccurrences(plan, span);
  const wide = { from: span.from, to: addDays(span.to, PLAN_RULES.shiftScanDays) };
  const shifted = baseOccurrences(plan, wide).map(previousWorkday);
  return [...new Set(shifted)].filter((date) => date >= span.from && date <= span.to);
}
