import { FOOD_CATEGORY_IDS } from '../../domain/food/FOOD_CATEGORY_IDS';
import type { FoodCell } from './FoodCell';
import type { FoodView } from './FoodView';

export function foodCells({ food, perDay }: FoodView): FoodCell[] {
  const { groceries, delivery, restaurants } = FOOD_CATEGORY_IDS;
  return [
    { label: 'В день', color: 'var(--label-2)', value: perDay, categoryId: null },
    { label: 'Продукты', color: 'var(--green)', value: food.groceries, categoryId: groceries },
    { label: 'Доставка', color: 'var(--orange)', value: food.delivery, categoryId: delivery },
    { label: 'Рестораны', color: 'var(--red)', value: food.restaurants, categoryId: restaurants },
  ];
}
