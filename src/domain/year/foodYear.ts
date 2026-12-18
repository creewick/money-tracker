import { eatingOutShare } from '../food/eatingOutShare';
import type { FoodFigures } from '../food/FoodFigures';
import { foodLines } from '../food/foodLines';
import type { FoodSource } from '../food/FoodSource';
import type { FoodSums } from '../food/FoodSums';
import { foodTotal } from '../food/foodTotal';
import { spentByCategory } from '../categories/spentByCategory';
import { yearOf } from '../dates/yearOf';

export function foodYear(source: FoodSource, year: string): FoodFigures {
  const sums = yearSums(source, year);
  return { ...sums, total: foodTotal(sums), share: eatingOutShare(sums), usual: null };
}

function yearSums({ operations, categories, settings }: FoodSource, year: string): FoodSums {
  const inYear = operations.filter((o) => yearOf(o.date) === year);
  const spent = spentByCategory(inYear, categories);
  return { home: foodLines(spent, settings.home), out: foodLines(spent, settings.out) };
}
