import { hasMonthData } from '../../domain/year/hasMonthData';
import type { MonthTotals } from '../../domain/summary/MonthTotals';

type Pick = (month: MonthTotals) => number;

export function averageMonthly(months: readonly MonthTotals[], pick: Pick): number {
  const active = months.filter(hasMonthData);
  const total = active.reduce((sum, month) => sum + pick(month), 0);
  return active.length === 0 ? 0 : total / active.length;
}
