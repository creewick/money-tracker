import type { StatementPeriod } from '../statement/StatementPeriod';

export function isWithin(date: string, period: StatementPeriod): boolean {
  return date >= period.from && date <= period.to;
}
