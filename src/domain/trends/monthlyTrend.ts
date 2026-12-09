import type { Trend, TrendKind } from './Trend';
import { spendingTrend } from './spendingTrend';
import { TRENDS } from './TRENDS';
import type { TrendsFrame } from './TrendsFrame';

type Series = { id: string; kind: TrendKind; totals: readonly number[] };

export function monthlyTrend({ id, kind, totals }: Series, frame: TrendsFrame): Trend[] {
  const month = frame.history.at(-1);
  if (month === undefined || totals.length <= TRENDS.minHistory) return [];
  const sums = totals.map((total) => new Map([[id, total]]));
  const trend = spendingTrend({ id, kind, month, cutDay: TRENDS.wholeMonth }, sums);
  return trend === null ? [] : [trend];
}
