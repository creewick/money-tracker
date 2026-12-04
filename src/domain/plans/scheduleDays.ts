import type { ScheduleItem } from './ScheduleItem';

export type DayFlow = 'income' | 'expense';

export function scheduleDays(items: readonly ScheduleItem[]): Map<string, DayFlow> {
  const days = new Map<string, DayFlow>();
  for (const item of items) {
    const income = days.get(item.date) === 'income' || item.amount > 0;
    days.set(item.date, income ? 'income' : 'expense');
  }
  return days;
}
