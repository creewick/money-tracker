import { hasHistory } from './hasHistory';
import { monthSums } from './monthSums';
import { pickSpendingTrends } from './pickSpendingTrends';
import type { Purchase } from './Purchase';
import { purchasesUpTo } from './purchasesUpTo';
import { spendingTrend } from './spendingTrend';
import type { Trend } from './Trend';
import { SPENDING_SKIPPED, TRENDS } from './TRENDS';
import type { TrendsFrame } from './TrendsFrame';

export function spendingTrends(purchases: readonly Purchase[], frame: TrendsFrame): Trend[] {
  if (!hasHistory(frame, TRENDS.minDays)) return [];
  const upTo = (m: string) => monthSums(purchasesUpTo(purchases, m, frame.cutDay));
  const sums = [...frame.history, frame.month].map(upTo);
  const ids = new Set(sums.flatMap((sum) => [...sum.keys()]));
  const wanted = [...ids].filter((id) => !SPENDING_SKIPPED.has(id));
  const { month, cutDay } = frame;
  const found = wanted.map((id) => spendingTrend({ id, kind: 'spending', month, cutDay }, sums));
  return pickSpendingTrends(found.filter((trend) => trend !== null));
}
