import { median } from '../forecast/median';
import type { HabitView } from './HabitView';
import { TRENDS } from './TRENDS';

export function isEverydayHabit(id: string, { whole }: HabitView): boolean {
  const all = whole.flatMap((amounts) => amounts.get(id) ?? []);
  return all.length / whole.length >= TRENDS.minPerMonth && median(all) <= TRENDS.maxTicket;
}
