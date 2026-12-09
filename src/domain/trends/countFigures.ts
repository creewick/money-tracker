import { countImpact } from './countImpact';
import type { HabitView } from './HabitView';
import { mean } from './mean';
import type { TrendFigures } from './TrendFigures';

export function countFigures(id: string, view: HabitView): TrendFigures {
  const counts = view.cut.map((amounts) => (amounts.get(id) ?? []).length);
  const current = (view.now.get(id) ?? []).length;
  const usual = mean(counts);
  const impact = countImpact(id, view, usual - current);
  return { values: [...counts, current], current, usual, impact };
}
