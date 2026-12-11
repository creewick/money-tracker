import { eatingOutShare } from './eatingOutShare';
import type { FoodFigures } from './FoodFigures';
import type { FoodSource } from './FoodSource';
import { foodTotal } from './foodTotal';
import { sumFood } from './sumFood';
import { usualEatingOutShare } from './usualEatingOutShare';

export function foodMonth(source: FoodSource, month: string): FoodFigures {
  const sums = sumFood(source, month);
  const usual = usualEatingOutShare(source, month);
  return { ...sums, total: foodTotal(sums), share: eatingOutShare(sums), usual };
}
