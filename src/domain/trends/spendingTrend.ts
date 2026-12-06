import { isMovedSpending } from './isMovedSpending';
import { isSteadySpending } from './isSteadySpending';
import { makeTrend } from './makeTrend';
import { measureSpending } from './measureSpending';
import type { Trend } from './Trend';
import { TRENDS } from './TRENDS';
import type { TrendHead } from './TrendHead';

type Sums = readonly ReadonlyMap<string, number>[];

export function spendingTrend(id: string, sums: Sums, month: string): Trend | null {
  const stats = measureSpending(sums.map((sum) => sum.get(id) ?? 0));
  const steady = isSteadySpending(id, stats);
  const { usual, current } = stats;
  const worth = usual >= TRENDS.minAmount || current >= TRENDS.minAmount;
  if (!worth || !(steady || isMovedSpending(id, stats))) return null;
  const head: TrendHead = { kind: 'spending', categoryId: id, month };
  return makeTrend(head, stats, steady);
}
