import type { CategoryAmount } from '../summary/CategoryAmount';
import type { CategoryChange } from './CategoryChange';
import { categoryShifts } from './categoryShifts';

export function categoryShift(
  current: readonly CategoryAmount[],
  previous: readonly CategoryAmount[],
): CategoryChange | null {
  return categoryShifts(current, previous)[0] ?? null;
}
