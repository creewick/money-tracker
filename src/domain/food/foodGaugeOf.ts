import { EVEN_SHARE } from './EVEN_SHARE';
import type { FoodFigures } from './FoodFigures';
import type { FoodGaugeData } from './FoodGaugeData';

const WHOLE_OUT = 1;

export function foodGaugeOf(food: FoodFigures): FoodGaugeData {
  return { share: food.share ?? EVEN_SHARE, delivery: WHOLE_OUT, usual: food.usual };
}
