import type { Category } from '../categories/Category';
import type { CategoryAmount } from '../summary/CategoryAmount';
import { MIN_ROW_AMOUNT } from './MIN_ROW_AMOUNT';
import type { RowSplit } from './RowSplit';

type Rows = readonly CategoryAmount[];

export function splitByNeed(rows: Rows, categories: readonly Category[]): RowSplit {
  const required = new Set(categories.filter((c) => c.required).map((c) => c.id));
  const shown = rows.filter((row) => row.amount >= MIN_ROW_AMOUNT);
  const needRows = shown.filter((row) => required.has(row.categoryId));
  return { needRows, wantRows: shown.filter((row) => !needRows.includes(row)) };
}
