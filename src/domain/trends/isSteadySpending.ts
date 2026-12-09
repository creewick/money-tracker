import type { SpendingStats } from './SpendingStats';
import { TRENDS } from './TRENDS';

export function isSteadySpending(id: string, { values, past, usual }: SpendingStats): boolean {
  if (id === TRENDS.total || past.length < TRENDS.minHistory) return false;
  const near = (value: number): boolean => Math.abs(value / usual - 1) <= TRENDS.steadyBand;
  return usual >= TRENDS.steadyAmount && values.every(near);
}
