import type { Category } from '../categories/Category';
import type { StatementOperation } from '../statement/StatementOperation';
import { earlierMonthsWithData } from '../summary/earlierMonthsWithData';
import { eatingOutShare } from './eatingOutShare';
import { sumFood } from './sumFood';
import { sumFoodSums } from './sumFoodSums';

export function usualEatingOutShare(
  operations: readonly StatementOperation[],
  categories: readonly Category[],
  month: string,
): number | null {
  const months = earlierMonthsWithData(operations, month);
  const sums = months.map((earlier) => sumFood(operations, categories, earlier));
  return eatingOutShare(sumFoodSums(sums));
}
