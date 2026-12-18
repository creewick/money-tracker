import type { Category } from '../../domain/categories/Category';
import type { MerchantTotal } from '../../domain/year/MerchantTotal';
import { paletteCss } from '../../ui/paletteCss';
import type { ShareLine } from '../../ui/ShareLines/ShareLine';
import { merchantColor } from './merchantColor';

const LINES = 3;
const PERCENT = 100;

export function merchantShareLines(
  rows: readonly MerchantTotal[],
  categories: readonly Category[],
): ShareLine[] {
  const total = rows.reduce((sum, row) => sum + row.amount, 0) || 1;
  return rows.slice(0, LINES).map((row) => toLine(row, total, categories));
}

function toLine(row: MerchantTotal, total: number, categories: readonly Category[]): ShareLine {
  const percent = Math.round((row.amount / total) * PERCENT);
  const color = paletteCss(merchantColor(row.categoryId, categories));
  return { key: row.key, percent, label: row.name.toLowerCase(), color };
}
