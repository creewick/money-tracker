import type { FoodSums } from './FoodSums';

export function foodTotal({ groceries, delivery, restaurants }: FoodSums): number {
  return groceries + delivery + restaurants;
}
