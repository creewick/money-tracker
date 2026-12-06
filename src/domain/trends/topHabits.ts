import type { Trend } from './Trend';
import { TRENDS } from './TRENDS';

export function topHabits(trends: readonly (Trend | null)[]): Trend[] {
  const found = trends.filter((trend) => trend !== null);
  const bySize = (a: Trend, b: Trend): number => Math.abs(b.change) - Math.abs(a.change);
  return found.sort(bySize).slice(0, TRENDS.maxHabits);
}
