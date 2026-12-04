import { addDays } from '../dates/addDays';
import { FORECAST } from './FORECAST';
import type { SpendingWeek } from './SpendingWeek';

const DAYS_IN_WEEK = 7;

export function spendingWeeks(from: string, to: string): SpendingWeek[] {
  const weeks: SpendingWeek[] = [];
  for (let end = to; end >= from; end = addDays(end, -DAYS_IN_WEEK)) {
    const days = weekBack(end).filter((day) => day >= from);
    if (days.length >= FORECAST.minWeekDays) weeks.push({ days, age: weeks.length });
  }
  return weeks;
}

function weekBack(end: string): string[] {
  return Array.from({ length: DAYS_IN_WEEK }, (_, index) => addDays(end, -index));
}
