import { foodYear } from '../../domain/year/foodYear';
import type { FoodView } from '../Food/FoodView';
import { activeMonths } from '../Year/activeMonths';
import type { YearData } from '../Year/YearData';
import { yearFiguresOf } from '../Year/yearFiguresOf';

export function yearFoodView(data: YearData): FoodView {
  const { operations, categories, foodSettings: settings } = data;
  const food = foodYear({ operations, categories, settings }, data.year);
  const months = Math.max(1, activeMonths(yearFiguresOf(data).months));
  return { food, perDay: food.total / months };
}
