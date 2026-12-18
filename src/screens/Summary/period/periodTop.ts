import type { Category } from '../../../domain/categories/Category';
import type { PeriodFacts } from '../../../domain/overview/PeriodFacts';
import type { CategoryAmount } from '../../../domain/summary/CategoryAmount';
import { categoryLookup } from '../../../ui/categoryLookup';

const PERCENT = 100;

export function periodTop(
  rows: readonly CategoryAmount[],
  categories: readonly Category[],
): PeriodFacts['top'] {
  const [first] = rows;
  if (first === undefined) return null;
  const total = rows.reduce((sum, row) => sum + row.amount, 0);
  const name = categoryLookup(categories)(first.categoryId).name;
  return { name, percent: Math.round((first.amount / total) * PERCENT) };
}
