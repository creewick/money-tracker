import type { Category } from '../../../domain/categories/Category';
import { findPaletteColor } from '../../../domain/palette/findPaletteColor';
import type { CategoryAmount } from '../../../domain/summary/CategoryAmount';
import { categoryLookup } from '../../../ui/categoryLookup';
import { CARD_HUES } from './CARD_HUES';

export function categoriesHue(
  rows: readonly CategoryAmount[],
  categories: readonly Category[],
): { hue: number; chroma: number } {
  const top = rows[0];
  if (top === undefined) return { hue: CARD_HUES.operations, chroma: 1 };
  const color = findPaletteColor(categoryLookup(categories)(top.categoryId).color);
  return { hue: color.hue, chroma: color.chroma };
}
