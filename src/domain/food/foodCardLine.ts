import { formatAmount } from '../format/formatAmount';
import { NBSP } from '../format/NBSP';
import type { FoodFigures } from './FoodFigures';
import { foodPerDay } from './foodPerDay';

const NO_FOOD_YET = 'Трат на еду пока нет';
const PERCENT = 100;

export function foodCardLine(food: FoodFigures, days: number): string {
  if (food.share === null) return NO_FOOD_YET;
  const perDay = formatAmount(foodPerDay(food.total, days));
  return `${perDay}${NBSP}₸ в${NBSP}день, еда вне дома ${String(Math.round(food.share * PERCENT))}%`;
}
