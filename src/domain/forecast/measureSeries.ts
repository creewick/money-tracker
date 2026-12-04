import { daysBetween } from '../dates/daysBetween';
import { roundMoney } from '../money/roundMoney';
import { amountGap } from './amountGap';
import { dayInMonth } from './dayInMonth';
import { FORECAST } from './FORECAST';
import type { ForecastOperation } from './ForecastOperation';
import { median } from './median';
import type { RecurringOccurrence } from './RecurringOccurrence';
import type { RecurringSeed } from './RecurringSeed';

type Matches = ReadonlyMap<string, ForecastOperation>;

export function measureSeries(seed: RecurringSeed, matches: Matches): RecurringOccurrence | null {
  const amounts = [...matches.values()].map((o) => o.amount);
  const amount = roundMoney(median(amounts));
  if (Math.abs(amount) < FORECAST.minRecurringAmount) return null;
  const varies = amounts.some((a) => amountGap(amount, a) > FORECAST.variesTolerance);
  return { day: typicalDay(seed, matches), amount, varies, paid: new Set(matches.keys()) };
}

function typicalDay(seed: RecurringSeed, matches: Matches): number {
  const shifts = [...matches].map(([month, o]) => daysBetween(dayInMonth(month, seed.day), o.date));
  return Math.min(FORECAST.maxMonthDay, Math.max(1, seed.day + Math.round(median(shifts))));
}
