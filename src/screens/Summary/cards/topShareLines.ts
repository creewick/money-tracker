import type { Category } from '../../../domain/categories/Category';
import type { CategoryAmount } from '../../../domain/summary/CategoryAmount';
import { categoryLookup } from '../../../ui/categoryLookup';
import { paletteCss } from '../../../ui/paletteCss';
import type { ShareLine } from '../../../ui/ShareLines/ShareLine';

const PERCENT = 100;

type Source = { rows: readonly CategoryAmount[]; categories: readonly Category[]; limit: number };

export function topShareLines({ rows, categories, limit }: Source): ShareLine[] {
  const total = rows.reduce((sum, row) => sum + row.amount, 0) || 1;
  const find = categoryLookup(categories);
  return rows.slice(0, limit).map((row) => toLine(row, find(row.categoryId), total));
}

function toLine(row: CategoryAmount, category: Category, total: number): ShareLine {
  const percent = Math.round((row.amount / total) * PERCENT);
  return {
    key: row.categoryId,
    percent,
    label: category.name.toLowerCase(),
    color: paletteCss(category.color),
  };
}
