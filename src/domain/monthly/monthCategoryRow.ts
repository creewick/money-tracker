import type { CategoryMonthRow } from './CategoryMonthRow';

type Context = {
  totals: readonly ReadonlyMap<string, number>[];
  focus: number;
  earlier: readonly number[];
};

export function monthCategoryRow(categoryId: string, context: Context): CategoryMonthRow {
  const { totals, focus, earlier } = context;
  const values = totals.map((map) => map.get(categoryId) ?? 0);
  const past = earlier.map((index) => values[index] ?? 0);
  const average = past.length > 0 ? past.reduce((sum, v) => sum + v, 0) / past.length : null;
  return { categoryId, values, now: values[focus] ?? 0, average };
}
