import { roundMoney } from '../money/roundMoney';
import type { CategoryForecastList } from './CategoryForecastList';
import type { CategoryForecastRow } from './CategoryForecastRow';
import { FORECAST } from './FORECAST';
import type { ForecastListInput } from './ForecastListInput';

type Sums = ReadonlyMap<string, number>;

export function buildCategoryForecastList(input: ForecastListInput): CategoryForecastList {
  const { kind, fact, rest, kinds } = input;
  const ids = [...new Set([...fact.keys(), ...rest.keys()])].filter((id) => kinds.get(id) === kind);
  const rows = ids.map((id) => forecastRow(id, fact, rest)).filter(isWorthShowing);
  const known = sumOf(ids, fact);
  const total = roundMoney(known + sumOf(ids, rest));
  return { kind, rows: rows.sort((a, b) => b.total - a.total), fact: roundMoney(known), total };
}

function sumOf(ids: readonly string[], sums: Sums): number {
  return ids.reduce((sum, id) => sum + (sums.get(id) ?? 0), 0);
}

function forecastRow(categoryId: string, fact: Sums, rest: Sums): CategoryForecastRow {
  const known = roundMoney(Math.max(0, fact.get(categoryId) ?? 0));
  return { categoryId, fact: known, total: roundMoney(known + (rest.get(categoryId) ?? 0)) };
}

function isWorthShowing(row: CategoryForecastRow): boolean {
  return row.fact >= 1 || row.total - row.fact >= FORECAST.minRowRest;
}
