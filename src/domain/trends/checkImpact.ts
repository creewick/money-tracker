import type { HabitView } from './HabitView';

export function checkImpact(id: string, view: HabitView, gap: number): number {
  const purchases = view.whole.flatMap((amounts) => amounts.get(id) ?? []);
  return Math.abs(gap) * (purchases.length / view.whole.length);
}
