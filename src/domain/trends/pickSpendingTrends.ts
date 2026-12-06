import type { Trend } from './Trend';
import { trendImpact } from './trendImpact';
import { TRENDS } from './TRENDS';

export function pickSpendingTrends(found: readonly Trend[]): Trend[] {
  const moved = found.filter((t) => !t.steady).sort((a, b) => trendImpact(b) - trendImpact(a));
  const steady = found.filter((t) => t.steady).sort((a, b) => b.usual - a.usual);
  return [...moved.slice(0, TRENDS.maxMoved), ...steady.slice(0, TRENDS.maxSteady)];
}
