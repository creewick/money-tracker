import { daysBetween } from '../dates/daysBetween';
import { amountGap } from './amountGap';
import { dayInMonth } from './dayInMonth';
import { FORECAST } from './FORECAST';
import type { ForecastOperation } from './ForecastOperation';
import type { RecurringSeed } from './RecurringSeed';
import { smallestBy } from './smallestBy';

type Operations = readonly ForecastOperation[];
type Match = readonly [month: string, operation: ForecastOperation];

export function seriesMatches(
  seed: RecurringSeed,
  ops: Operations,
  months: readonly string[],
): Map<string, ForecastOperation> {
  return new Map(months.flatMap((month) => monthMatch(seed, ops, month)));
}

function monthMatch(seed: RecurringSeed, ops: Operations, month: string): Match[] {
  const expected = dayInMonth(month, seed.day);
  const gap = (o: ForecastOperation): number => amountGap(seed.amount, o.amount);
  const near = (o: ForecastOperation): boolean =>
    Math.abs(daysBetween(expected, o.date)) <= FORECAST.seriesDays;
  const fitting = ops.filter((o) => near(o) && gap(o) <= FORECAST.seriesTolerance);
  const best = smallestBy(fitting, gap);
  return best === null ? [] : [[month, best]];
}
