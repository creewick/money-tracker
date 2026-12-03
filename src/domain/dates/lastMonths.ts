import { previousMonth } from './previousMonth';

export function lastMonths(month: string, count: number): string[] {
  const months = [month];
  while (months.length < count) months.unshift(previousMonth(months[0] ?? month));
  return months;
}
