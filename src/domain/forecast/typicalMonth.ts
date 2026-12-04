import { monthOf } from '../dates/monthOf';
import type { ForecastOperation } from './ForecastOperation';
import { median } from './median';
import { sumBy } from './sumBy';

type Operations = readonly ForecastOperation[];

export function typicalMonth(operations: Operations, months: readonly string[]): number {
  if (months.length === 0) return 0;
  const byMonth = sumBy(operations, (o) => [monthOf(o.date), Math.abs(o.amount)]);
  return median(months.map((month) => byMonth.get(month) ?? 0));
}
