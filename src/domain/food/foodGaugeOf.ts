import { EVEN_SHARE } from './EVEN_SHARE';
import type { FoodGaugeData } from './FoodGaugeData';
import type { FoodFigures } from './FoodFigures';

export function foodGaugeOf(food: FoodFigures): FoodGaugeData {
  const out = food.delivery + food.restaurants;
  const delivery = out >= 1 ? food.delivery / out : 1;
  return { share: food.share ?? EVEN_SHARE, delivery, usual: food.usual };
}
