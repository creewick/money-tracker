import { bestSeries } from './bestSeries';
import { FORECAST } from './FORECAST';
import type { ForecastOperation } from './ForecastOperation';
import type { HistoryMonths } from './HistoryMonths';
import type { RecurringSeries } from './RecurringSeries';

type Operations = readonly ForecastOperation[];

export function findSeries(ops: Operations, months: HistoryMonths, depth = 0): RecurringSeries[] {
  const best = depth < FORECAST.maxSeries ? bestSeries(ops, months) : null;
  if (best === null) return [];
  const taken = new Set(best.operations);
  const rest = ops.filter((o) => !taken.has(o));
  return [best, ...findSeries(rest, months, depth + 1)];
}
