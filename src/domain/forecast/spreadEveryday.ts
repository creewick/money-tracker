import { weekdayIndex } from '../dates/weekdayIndex';
import { FALLBACK_CATEGORIES } from './FALLBACK_CATEGORIES';
import type { ForecastModel } from './ForecastModel';
import { spreadByShares } from './spreadByShares';

type Totals = Map<string, number>;

type Days = readonly string[];

export function spreadEveryday(totals: Totals, model: ForecastModel, days: Days): void {
  const { shares, bigPerDay, incomePerDay, weekdaySpending } = model;
  const { expense, income } = FALLBACK_CATEGORIES;
  const small = days.reduce((sum, d) => sum + (weekdaySpending[weekdayIndex(d)] ?? 0), 0);
  spreadByShares(totals, { shares: shares.small, total: small, fallback: expense });
  const big = { shares: shares.big, total: bigPerDay * days.length, fallback: expense };
  spreadByShares(totals, big);
  const earned = { shares: shares.income, total: incomePerDay * days.length, fallback: income };
  spreadByShares(totals, earned);
}
