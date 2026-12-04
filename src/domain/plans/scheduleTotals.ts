import type { ScheduleItem } from './ScheduleItem';

export type ScheduleTotals = { income: number; expense: number };

export function scheduleTotals(items: readonly ScheduleItem[]): ScheduleTotals {
  const income = items.reduce((sum, item) => sum + Math.max(0, item.amount), 0);
  const expense = items.reduce((sum, item) => sum + Math.max(0, -item.amount), 0);
  return { income, expense };
}
