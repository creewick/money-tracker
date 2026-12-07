import { FOOD_CATEGORY_IDS } from '../../domain/food/FOOD_CATEGORY_IDS';
import type { FoodFigures } from '../../domain/food/FoodFigures';
import type { FoodColors } from '../../ui/FoodColors';
import type { FoodCell } from './FoodCell';
import type { FoodView } from './FoodView';

const PARTS = [
  ['groceries', 'Продукты'],
  ['delivery', 'Доставка'],
  ['restaurants', 'Рестораны'],
] as const;

export function foodCells({ food, perDay }: FoodView, colors: FoodColors): FoodCell[] {
  const perDayCell = { label: 'В день', color: 'var(--label-2)', value: perDay, categoryId: null };
  return [perDayCell, ...PARTS.map(([key, label]) => partCell({ food, colors }, key, label))];
}

type Source = { food: FoodFigures; colors: FoodColors };

function partCell({ food, colors }: Source, key: keyof FoodColors, label: string): FoodCell {
  return { label, color: colors[key], value: food[key], categoryId: FOOD_CATEGORY_IDS[key] };
}
