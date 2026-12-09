import { isMovedSpending } from './isMovedSpending';
import { isSteadySpending } from './isSteadySpending';
import { makeTrend } from './makeTrend';
import { measureSpending } from './measureSpending';
import type { Trend, TrendKind } from './Trend';
import { TRENDS } from './TRENDS';
import type { TrendHead } from './TrendHead';

type Subject = { id: string; kind: TrendKind; month: string; cutDay: number };
type Sums = readonly ReadonlyMap<string, number>[];

export function spendingTrend({ id, ...rest }: Subject, sums: Sums): Trend | null {
  const stats = measureSpending(sums.map((sum) => sum.get(id) ?? 0));
  const steady = isSteadySpending(id, stats);
  const { values, usual, current } = stats;
  const worth = usual >= TRENDS.minAmount || current >= TRENDS.minAmount;
  if (!worth || !(steady || isMovedSpending(id, stats))) return null;
  const head: TrendHead = { ...rest, categoryId: id };
  return makeTrend(head, { values, current, usual, impact: Math.abs(current - usual) }, steady);
}
