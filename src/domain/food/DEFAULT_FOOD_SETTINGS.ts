import { FOOD_CATEGORY_IDS } from './FOOD_CATEGORY_IDS';
import type { FoodSettings } from './FoodSettings';

export const DEFAULT_FOOD_SETTINGS: FoodSettings = {
  home: [FOOD_CATEGORY_IDS.groceries],
  out: [FOOD_CATEGORY_IDS.delivery, FOOD_CATEGORY_IDS.restaurants],
};
