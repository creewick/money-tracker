import { foodAngle } from '../../../charts/foodAngle';
import { foodSideOf } from '../../../charts/foodSideOf';
import type { Category } from '../../../domain/categories/Category';
import { FOOD_CATEGORY_IDS } from '../../../domain/food/FOOD_CATEGORY_IDS';
import { findPaletteColor } from '../../../domain/palette/findPaletteColor';
import { categoryLookup } from '../../../ui/categoryLookup';

type Glow = { hue: number; chroma: number; warm: boolean };

export function foodGlow(share: number, categories: readonly Category[]): Glow {
  const out = foodSideOf(foodAngle(share)) === 'delivery';
  const id = out ? FOOD_CATEGORY_IDS.delivery : FOOD_CATEGORY_IDS.groceries;
  const { hue, chroma } = findPaletteColor(categoryLookup(categories)(id).color);
  return { hue, chroma, warm: out };
}
