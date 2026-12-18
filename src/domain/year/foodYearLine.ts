import { formatAmount } from '../format/formatAmount';
import { NBSP } from '../format/NBSP';
import type { FoodFigures } from '../food/FoodFigures';

const NO_FOOD_YET = 'Трат на еду нет';
const PERCENT = 100;

export function foodYearLine(food: FoodFigures, months: number): string {
  if (food.share === null || months === 0) return NO_FOOD_YET;
  const perMonth = formatAmount(food.total / months);
  return `${perMonth}${NBSP}₸/мес., вне дома ${String(Math.round(food.share * PERCENT))}%`;
}
