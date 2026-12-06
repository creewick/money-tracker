import type { FoodSums } from './FoodSums';

const NOTHING: FoodSums = { groceries: 0, delivery: 0, restaurants: 0 };

export function sumFoodSums(parts: readonly FoodSums[]): FoodSums {
  return parts.reduce(
    (sum, part) => ({
      groceries: sum.groceries + part.groceries,
      delivery: sum.delivery + part.delivery,
      restaurants: sum.restaurants + part.restaurants,
    }),
    NOTHING,
  );
}
