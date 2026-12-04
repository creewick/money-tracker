import type { ForecastOperation } from './ForecastOperation';
import { shareOf } from './shareOf';
import { sumBy } from './sumBy';
import { typicalMonth } from './typicalMonth';

type Income = { perMonth: number; shares: Map<string, number> };
type Operations = readonly ForecastOperation[];

export function incomeModel(income: Operations, months: readonly string[]): Income {
  const byCategory = sumBy(income, (o) => [o.categoryId, o.amount]);
  return { perMonth: typicalMonth(income, months), shares: shareOf(byCategory) };
}
