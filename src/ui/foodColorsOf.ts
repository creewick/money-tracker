import { FOOD_PALETTE } from '../domain/food/FOOD_PALETTE';
import type { FoodColors } from './FoodColors';
import { paletteCss } from './paletteCss';

export function foodColorsOf(): FoodColors {
  const out = paletteCss(FOOD_PALETTE.out);
  return { groceries: paletteCss(FOOD_PALETTE.home), delivery: out, restaurants: out };
}
