import { addDays } from '../dates/addDays';
import { SAVINGS_WEEKS } from './SAVINGS_WEEKS';

export function weeklyDates(today: string): string[] {
  const { back, daysInWeek } = SAVINGS_WEEKS;
  return Array.from({ length: back + 1 }, (_, index) =>
    addDays(today, (index - back) * daysInWeek),
  );
}
