import { lastDayOfMonth } from '../dates/lastDayOfMonth';

export function dayInMonth(month: string, day: number): string {
  const date = `${month}-${String(day).padStart(2, '0')}`;
  const last = lastDayOfMonth(month);
  return date > last ? last : date;
}
