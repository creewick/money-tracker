import type { Category } from '../../../domain/categories/Category';
import type { CategoryChange } from '../../../domain/overview/CategoryChange';
import type { PeriodShift } from '../../../domain/overview/PeriodShift';
import { categoryLookup } from '../../../ui/categoryLookup';

export function periodShiftOf(
  shift: CategoryChange | null,
  categories: readonly Category[],
): PeriodShift | null {
  if (shift === null) return null;
  return { name: categoryLookup(categories)(shift.categoryId).name, percent: shift.percent };
}
