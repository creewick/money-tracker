import type { Category } from '../categories/Category';
import { spentByCategory } from '../categories/spentByCategory';
import { monthOf } from '../dates/monthOf';
import { roundMoney } from '../money/roundMoney';
import type { StatementOperation } from '../statement/StatementOperation';
import { mapFoodIds } from './mapFoodIds';
import type { FoodSums } from './FoodSums';

type Operations = readonly StatementOperation[];

export function sumFood(
  operations: Operations,
  categories: readonly Category[],
  month: string,
): FoodSums {
  const inMonth = operations.filter((o) => monthOf(o.date) === month);
  const spent = spentByCategory(inMonth, categories);
  const of = (id: string): number => roundMoney(spent.get(id) ?? 0);
  return mapFoodIds(of);
}
