import { dateParts } from '../dates/dateParts';
import { lastDayOfMonth } from '../dates/lastDayOfMonth';

export function daysInMonths(months: readonly string[]): number {
  return months.reduce((sum, month) => sum + dateParts(lastDayOfMonth(month)).day, 0);
}
