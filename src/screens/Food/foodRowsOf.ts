import type { Category } from '../../domain/categories/Category';
import { categoryLookup } from '../../ui/categoryLookup';
import type { FoodListData } from './FoodListData';
import type { FoodRowData } from './FoodRowData';

export function foodRowsOf(
  { lines }: FoodListData,
  categories: readonly Category[],
): FoodRowData[] {
  const lookup = categoryLookup(categories);
  return lines.map((line) => ({ line, category: lookup(line.categoryId) }));
}
