import { monthlyTrend } from './monthlyTrend';
import { monthTotal } from './monthTotal';
import type { Trend } from './Trend';
import { TRENDS } from './TRENDS';
import type { TrendSources } from './TrendSources';

export function incomeTrends({ incomes, frame }: TrendSources): Trend[] {
  const totals = frame.history.map((month) => monthTotal(incomes, month));
  return monthlyTrend({ id: TRENDS.income, kind: 'income', totals }, frame);
}
