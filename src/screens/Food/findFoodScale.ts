import type { FoodListData } from './FoodListData';
import type { FoodScaleData } from './FoodScaleData';

export function findFoodScale({ lines }: FoodListData, base: number): FoodScaleData {
  return { base, top: Math.max(1, ...lines.map((line) => line.amount)) };
}
