import type { StatementPeriod } from '../statement/StatementPeriod';
import { isWithin } from './isWithin';

type Dated = { date: string };

export function replaceWithin<T extends Dated>(
  current: readonly T[],
  fresh: readonly T[],
  period: StatementPeriod,
): T[] {
  const kept = current.filter((item) => !isWithin(item.date, period));
  return [...kept, ...fresh].sort((a, b) => a.date.localeCompare(b.date));
}
