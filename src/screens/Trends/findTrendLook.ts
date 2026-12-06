import type { Category } from '../../domain/categories/Category';
import { findPaletteColor } from '../../domain/palette/findPaletteColor';
import { TRENDS } from '../../domain/trends/TRENDS';
import { categoryLookup } from '../../ui/categoryLookup';
import { paletteCss } from '../../ui/paletteCss';
import type { TrendLook } from './TrendLook';

const TOTAL: Category = {
  id: TRENDS.total,
  name: 'Все расходы',
  kind: 'expense',
  color: 'blue',
  icon: 'wallet',
  required: false,
  builtin: true,
};

export function findTrendLook(categoryId: string, categories: readonly Category[]): TrendLook {
  const category = categoryId === TRENDS.total ? TOTAL : categoryLookup(categories)(categoryId);
  const { hue, chroma } = findPaletteColor(category.color);
  const { name, icon } = category;
  return { name, icon, hue, chroma, color: paletteCss(category.color) };
}
