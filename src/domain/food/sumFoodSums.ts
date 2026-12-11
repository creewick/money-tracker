import type { FoodSums } from './FoodSums';
import { mergeFoodLines } from './mergeFoodLines';

export function sumFoodSums(parts: readonly FoodSums[]): FoodSums {
  return {
    home: mergeFoodLines(parts.map((part) => part.home)),
    out: mergeFoodLines(parts.map((part) => part.out)),
  };
}
