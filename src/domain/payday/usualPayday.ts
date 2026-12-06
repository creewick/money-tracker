import { addDays } from '../dates/addDays';
import { baseOccurrences } from '../plans/baseOccurrences';
import { PLAN_RULES } from '../plans/PLAN_RULES';
import { shiftToWorkday } from '../plans/shiftToWorkday';
import type { ScheduleItem } from '../plans/ScheduleItem';

export function usualPayday(item: ScheduleItem): string | null {
  if (item.source !== 'plan' || !item.plan.earlierOnDayOff) return null;
  const reach = PLAN_RULES.maxShiftDays;
  const span = { from: addDays(item.date, -reach), to: addDays(item.date, reach) };
  const moved = (date: string): boolean =>
    date !== item.date && shiftToWorkday(item.plan, date) === item.date;
  return baseOccurrences(item.plan, span).find(moved) ?? null;
}
