import { mean } from './mean';
import { relativeChange } from './relativeChange';
import type { SpendingStats } from './SpendingStats';

export function measureSpending(values: readonly number[]): SpendingStats {
  const past = values.slice(0, -1);
  const current = values.at(-1) ?? 0;
  const usual = mean(past);
  return { values, past, current, usual, change: relativeChange(current, usual) };
}
