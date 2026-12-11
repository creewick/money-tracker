import type { FoodSums } from './FoodSums';
import { foodTotal } from './foodTotal';
import { linesTotal } from './linesTotal';
import { MIN_FOOD_SPENT } from './MIN_FOOD_SPENT';

export function eatingOutShare(sums: FoodSums): number | null {
  const total = foodTotal(sums);
  if (total < MIN_FOOD_SPENT) return null;
  return linesTotal(sums.out) / total;
}
