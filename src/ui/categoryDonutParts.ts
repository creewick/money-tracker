import type { DonutPart } from '../charts/DonutPart';
import type { Category } from '../domain/categories/Category';
import type { CategoryAmount } from '../domain/summary/CategoryAmount';
import { categoryLookup } from './categoryLookup';
import { paletteCss } from './paletteCss';

export function categoryDonutParts(
  rows: readonly CategoryAmount[],
  categories: readonly Category[],
): DonutPart[] {
  const find = categoryLookup(categories);
  return rows.map((row) => ({ value: row.amount, color: paletteCss(find(row.categoryId).color) }));
}
