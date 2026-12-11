import { earlierMonthsWithData } from '../summary/earlierMonthsWithData';
import { eatingOutShare } from './eatingOutShare';
import type { FoodSource } from './FoodSource';
import { sumFood } from './sumFood';
import { sumFoodSums } from './sumFoodSums';

export function usualEatingOutShare(source: FoodSource, month: string): number | null {
  const months = earlierMonthsWithData(source.operations, month);
  return eatingOutShare(sumFoodSums(months.map((earlier) => sumFood(source, earlier))));
}
