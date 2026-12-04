import { addMonths } from '../dates/addMonths';
import { monthOf } from '../dates/monthOf';
import type { ScheduleInput } from '../plans/ScheduleInput';
import type { ScheduleItem } from '../plans/ScheduleItem';
import { upcomingItems } from '../plans/upcomingItems';
import { isSalaryItem } from './isSalaryItem';
import { PAYDAY_RULES } from './PAYDAY_RULES';

export function nextSalaryItem(input: ScheduleInput): ScheduleItem | null {
  const first = monthOf(input.today);
  const months = Array.from({ length: PAYDAY_RULES.monthsAhead }, (_, step) =>
    addMonths(first, step),
  );
  const items = months.flatMap((month) => upcomingItems(input, month));
  return items.find(isSalaryItem) ?? null;
}
