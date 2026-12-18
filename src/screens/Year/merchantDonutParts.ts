import type { DonutPart } from '../../charts/DonutPart';
import type { Category } from '../../domain/categories/Category';
import type { MerchantTotal } from '../../domain/year/MerchantTotal';
import { paletteCss } from '../../ui/paletteCss';
import { merchantColor } from './merchantColor';

export function merchantDonutParts(
  rows: readonly MerchantTotal[],
  categories: readonly Category[],
): DonutPart[] {
  return rows.map((row) => ({
    value: row.amount,
    color: paletteCss(merchantColor(row.categoryId, categories)),
  }));
}
