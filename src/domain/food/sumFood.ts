import { spentByCategory } from '../categories/spentByCategory';
import { monthOf } from '../dates/monthOf';
import { foodLines } from './foodLines';
import type { FoodSource } from './FoodSource';
import type { FoodSums } from './FoodSums';

export function sumFood({ operations, categories, settings }: FoodSource, month: string): FoodSums {
  const inMonth = operations.filter((o) => monthOf(o.date) === month);
  const spent = spentByCategory(inMonth, categories);
  return { home: foodLines(spent, settings.home), out: foodLines(spent, settings.out) };
}
