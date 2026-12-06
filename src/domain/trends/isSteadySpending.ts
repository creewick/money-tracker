import type { SpendingStats } from './SpendingStats';
import { TRENDS } from './TRENDS';

const NEVER_STEADY: ReadonlySet<string> = new Set([TRENDS.total, 'home', 'subscriptions']);

export function isSteadySpending(id: string, { values, past, usual }: SpendingStats): boolean {
  if (NEVER_STEADY.has(id) || past.length < TRENDS.minHistory) return false;
  const near = (value: number): boolean => Math.abs(value / usual - 1) <= TRENDS.steadyBand;
  return usual >= TRENDS.steadyAmount && values.every(near);
}
