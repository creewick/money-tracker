import { dateParts } from '../dates/dateParts';
import type { ForecastOperation } from './ForecastOperation';
import type { HistoryMonths } from './HistoryMonths';
import { isSteadySeries } from './isSteadySeries';
import { measureSeries } from './measureSeries';
import type { RecurringSeries } from './RecurringSeries';
import { seriesMatches } from './seriesMatches';

type Operations = readonly ForecastOperation[];
const SEED_MONTHS = 2;
type Found = RecurringSeries | null;
const MONTH_WEIGHT = 1e12;

export function bestSeries(ops: Operations, months: HistoryMonths): RecurringSeries | null {
  const seedFrom = `${months.full.at(-SEED_MONTHS) ?? months.full[0] ?? ''}-01`;
  const found = ops.filter((o) => o.date >= seedFrom).map((seed) => seriesFrom(seed, ops, months));
  const better = (a: RecurringSeries | null, b: RecurringSeries | null): RecurringSeries | null =>
    b !== null && (a === null || score(b) > score(a)) ? b : a;
  return found.reduce(better, null);
}

function seriesFrom(seed: ForecastOperation, ops: Operations, months: HistoryMonths): Found {
  const first = { day: dateParts(seed.date).day, amount: seed.amount };
  const matches = seriesMatches(first, ops, months.all);
  const occurrence = measureSeries(first, matches);
  if (occurrence === null || !isSteadySeries(occurrence.paid, months.full)) return null;
  return { occurrence, operations: [...matches.values()] };
}

function score({ occurrence }: RecurringSeries): number {
  return occurrence.paid.size * MONTH_WEIGHT + Math.abs(occurrence.amount);
}
