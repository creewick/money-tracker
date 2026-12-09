import type { HabitView } from './HabitView';
import { mean } from './mean';

export function countImpact(id: string, view: HabitView, gap: number): number {
  const ticket = mean(view.whole.flatMap((amounts) => amounts.get(id) ?? []));
  return Math.abs(gap) * ticket;
}
