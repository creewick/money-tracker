import type { HabitView } from './HabitView';
import { makeTrend } from './makeTrend';
import { mean } from './mean';
import type { Trend } from './Trend';
import { TRENDS } from './TRENDS';
import type { TrendHead } from './TrendHead';

export function countTrend(id: string, view: HabitView): Trend | null {
  const counts = view.cut.map((amounts) => (amounts.get(id) ?? []).length);
  const current = (view.now.get(id) ?? []).length;
  const usual = mean(counts);
  if (usual < TRENDS.minRepeats || !isRepeatShift(current, usual)) return null;
  const head: TrendHead = { kind: 'count', categoryId: id, month: view.month };
  return makeTrend(head, { values: [...counts, current], current, usual });
}

function isRepeatShift(current: number, usual: number): boolean {
  const ratio = current >= usual ? current / usual : usual / current;
  return Math.abs(current - usual) >= TRENDS.minRepeatGap && ratio >= TRENDS.repeatRatio;
}
