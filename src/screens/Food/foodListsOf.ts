import { FOOD_PALETTE } from '../../domain/food/FOOD_PALETTE';
import { FOOD_SIDE_TITLES } from '../../domain/food/FOOD_SIDE_TITLES';
import { paletteCss } from '../../ui/paletteCss';
import type { FoodListData } from './FoodListData';
import type { FoodView } from './FoodView';

export function foodListsOf({ food }: FoodView): FoodListData[] {
  const home = { key: 'home', title: FOOD_SIDE_TITLES.home, lines: food.home };
  const out = { key: 'out', title: FOOD_SIDE_TITLES.out, lines: food.out };
  return [
    { ...home, tint: paletteCss(FOOD_PALETTE.home) },
    { ...out, tint: paletteCss(FOOD_PALETTE.out) },
  ];
}
