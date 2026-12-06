import { median } from '../forecast/median';
import type { SpendingStats } from './SpendingStats';
import { TRENDS } from './TRENDS';

export function isMovedSpending(id: string, stats: SpendingStats): boolean {
  const { change, current, usual, past } = stats;
  if (id === TRENDS.total) return Math.abs(change) >= TRENDS.minTotalChange;
  if (usual === 0 || Math.abs(change) < TRENDS.minChange) return false;
  if (Math.abs(current - usual) < TRENDS.minImpact) return false;
  return change > 0 || median(past) >= usual / 2;
}
