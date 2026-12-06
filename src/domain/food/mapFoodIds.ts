import { FOOD_CATEGORY_IDS } from './FOOD_CATEGORY_IDS';
import type { FoodSums } from './FoodSums';

export function mapFoodIds(pick: (id: string) => number): FoodSums {
  const { groceries, delivery, restaurants } = FOOD_CATEGORY_IDS;
  return { groceries: pick(groceries), delivery: pick(delivery), restaurants: pick(restaurants) };
}
