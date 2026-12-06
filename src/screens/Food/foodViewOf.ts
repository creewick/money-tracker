import { dateParts } from '../../domain/dates/dateParts';
import { foodMonth } from '../../domain/food/foodMonth';
import { foodPerDay } from '../../domain/food/foodPerDay';
import type { IncomeExpenseData } from '../IncomeExpense/IncomeExpenseData';
import { monthClock } from '../IncomeExpense/monthClock';
import type { FoodView } from './FoodView';

export function foodViewOf({ input, operations }: IncomeExpenseData, month: string): FoodView {
  const food = foodMonth({ operations, categories: input.categories, month });
  const days = dateParts(monthClock(month, input.today).asOf).day;
  return { food, perDay: foodPerDay(food.total, days) };
}
