import { UNSORTED_CATEGORY_IDS } from '../periods/UNSORTED_CATEGORY_IDS';
import { hasHistory } from './hasHistory';
import { monthSums } from './monthSums';
import { pickSpendingTrends } from './pickSpendingTrends';
import { purchasesUpTo } from './purchasesUpTo';
import { spendingTrend } from './spendingTrend';
import type { Trend } from './Trend';
import { TRENDS } from './TRENDS';
import type { TrendsFrame } from './TrendsFrame';
import type { TrendSources } from './TrendSources';

type Spending = Pick<TrendSources, 'purchases' | 'expenses'>;

export function spendingTrends(spending: Spending, frame: TrendsFrame): Trend[] {
  if (!hasHistory(frame, TRENDS.minDays)) return [];
  const sums = [...frame.history, frame.month].map((m) => sumsUpTo(spending, m, frame.cutDay));
  const ids = new Set(sums.flatMap((sum) => [...sum.keys()]));
  const wanted = [...ids].filter((id) => !UNSORTED_CATEGORY_IDS.has(id));
  const { month, cutDay } = frame;
  const found = wanted.map((id) => spendingTrend({ id, kind: 'spending', month, cutDay }, sums));
  return pickSpendingTrends(found.filter((trend) => trend !== null));
}

function sumsUpTo(
  { purchases, expenses }: Spending,
  month: string,
  day: number,
): Map<string, number> {
  const total = purchasesUpTo(expenses, month, day).reduce((sum, p) => sum + p.amount, 0);
  return monthSums(purchasesUpTo(purchases, month, day)).set(TRENDS.total, total);
}
