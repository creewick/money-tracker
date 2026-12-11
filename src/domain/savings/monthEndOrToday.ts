import { lastDayOfMonth } from '../dates/lastDayOfMonth';

export function monthEndOrToday(month: string, today: string): string {
  const end = lastDayOfMonth(month);
  return end < today ? end : today;
}
