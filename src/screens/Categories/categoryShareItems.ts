import type { Category } from '../../domain/categories/Category';
import type { CategoryAmount } from '../../domain/summary/CategoryAmount';
import { categoryLookup } from '../../ui/categoryLookup';
import type { CategoryShareItem } from './CategoryShareItem';

type Scale = { find: (id: string) => Category; total: number; max: number };

type Rows = readonly CategoryAmount[];

export function categoryShareItems(
  rows: Rows,
  categories: readonly Category[],
): CategoryShareItem[] {
  const total = rows.reduce((sum, row) => sum + row.amount, 0) || 1;
  const max = Math.max(1, ...rows.map((row) => row.amount));
  const scale = { find: categoryLookup(categories), total, max };
  return rows.map((row) => toItem(row, scale));
}

function toItem(row: CategoryAmount, { find, total, max }: Scale): CategoryShareItem {
  return { row, category: find(row.categoryId), share: row.amount / total, fill: row.amount / max };
}
