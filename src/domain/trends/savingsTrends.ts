import { ruleMonth } from '../rule/ruleMonth';
import { monthlyTrend } from './monthlyTrend';
import type { Trend } from './Trend';
import { TRENDS } from './TRENDS';
import type { TrendSources } from './TrendSources';

export function savingsTrends({ operations, categories, frame }: TrendSources): Trend[] {
  const saved = (month: string): number =>
    ruleMonth({ operations, categories, month }).amounts.save;
  const totals = frame.history.map(saved);
  return monthlyTrend({ id: TRENDS.savings, kind: 'savings', totals }, frame);
}
