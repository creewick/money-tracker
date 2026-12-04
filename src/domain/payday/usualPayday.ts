import { addDays } from '../dates/addDays';
import { baseOccurrences } from '../plans/baseOccurrences';
import { PLAN_RULES } from '../plans/PLAN_RULES';
import { previousWorkday } from '../plans/previousWorkday';
import type { ScheduleItem } from '../plans/ScheduleItem';

export function usualPayday(item: ScheduleItem): string | null {
  if (item.source !== 'plan' || !item.plan.earlierOnDayOff) return null;
  const span = { from: item.date, to: addDays(item.date, PLAN_RULES.maxShiftDays) };
  const moved = (date: string): boolean =>
    date !== item.date && previousWorkday(date) === item.date;
  return baseOccurrences(item.plan, span).find(moved) ?? null;
}
