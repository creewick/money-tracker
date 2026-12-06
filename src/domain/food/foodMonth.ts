import type { Category } from '../categories/Category';
import type { StatementOperation } from '../statement/StatementOperation';
import { eatingOutShare } from './eatingOutShare';
import type { FoodFigures } from './FoodFigures';
import { foodTotal } from './foodTotal';
import { sumFood } from './sumFood';
import { usualEatingOutShare } from './usualEatingOutShare';

type Input = {
  operations: readonly StatementOperation[];
  categories: readonly Category[];
  month: string;
};

export function foodMonth({ operations, categories, month }: Input): FoodFigures {
  const sums = sumFood(operations, categories, month);
  const usual = usualEatingOutShare(operations, categories, month);
  return { ...sums, total: foodTotal(sums), share: eatingOutShare(sums), usual };
}
