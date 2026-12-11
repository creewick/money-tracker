import type { FoodFigures } from '../../../domain/food/FoodFigures';
import type { FoodLine } from '../../../domain/food/FoodLine';

export function foodBreakdownLines({ home, out }: FoodFigures): FoodLine[] {
  return [...home, ...out].sort((a, b) => b.amount - a.amount);
}
