import type { FoodSums } from './FoodSums';
import { linesTotal } from './linesTotal';

export function foodTotal({ home, out }: FoodSums): number {
  return linesTotal(home) + linesTotal(out);
}
