import { monthlyTrend } from './monthlyTrend';
import { monthTotal } from './monthTotal';
import type { Trend } from './Trend';
import { TRENDS } from './TRENDS';
import type { TrendSources } from './TrendSources';

export function savingsTrends({ incomes, purchases, frame }: TrendSources): Trend[] {
  const saved = (month: string): number =>
    monthTotal(incomes, month) - monthTotal(purchases, month);
  const totals = frame.history.map(saved);
  return monthlyTrend({ id: TRENDS.savings, kind: 'savings', totals }, frame);
}
