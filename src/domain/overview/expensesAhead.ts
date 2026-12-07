import { addDays } from '../dates/addDays';
import type { ScheduleItem } from '../plans/ScheduleItem';
import type { Facts } from './Facts';

export function expensesAhead({ upcoming, today }: Facts, days: number): ScheduleItem[] {
  const until = addDays(today, days);
  return upcoming.filter((item) => item.amount < 0 && item.date >= today && item.date <= until);
}
