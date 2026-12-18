import type { Category } from '../../domain/categories/Category';
import type { PaletteColorId } from '../../domain/palette/PaletteColorId';
import { categoryLookup } from '../../ui/categoryLookup';

export function merchantColor(categoryId: string, categories: readonly Category[]): PaletteColorId {
  return categoryLookup(categories)(categoryId).color;
}
