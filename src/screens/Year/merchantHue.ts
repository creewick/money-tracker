import type { Category } from '../../domain/categories/Category';
import { findPaletteColor } from '../../domain/palette/findPaletteColor';
import type { MerchantTotal } from '../../domain/year/MerchantTotal';
import { merchantColor } from './merchantColor';

const DEFAULT_LOOK = { hue: 250, chroma: 1 };

export function merchantHue(
  rows: readonly MerchantTotal[],
  categories: readonly Category[],
): { hue: number; chroma: number } {
  const top = rows[0];
  if (top === undefined) return DEFAULT_LOOK;
  const color = findPaletteColor(merchantColor(top.categoryId, categories));
  return { hue: color.hue, chroma: color.chroma };
}
