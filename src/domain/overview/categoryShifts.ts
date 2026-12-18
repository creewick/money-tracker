import type { CategoryAmount } from '../summary/CategoryAmount';
import type { CategoryChange } from './CategoryChange';

const PERCENT = 100;
const NOTICEABLE_PERCENT = 25;

export function categoryShifts(
  current: readonly CategoryAmount[],
  previous: readonly CategoryAmount[],
): CategoryChange[] {
  const before = new Map(previous.map((row) => [row.categoryId, row.amount]));
  const shifts = current.flatMap((row) => shiftOf(row, before.get(row.categoryId) ?? 0));
  const noticeable = shifts.filter(({ percent }) => Math.abs(percent) >= NOTICEABLE_PERCENT);
  return noticeable.sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));
}

function shiftOf({ categoryId, amount }: CategoryAmount, was: number): CategoryChange[] {
  if (was <= 0) return [];
  const delta = amount - was;
  return [{ categoryId, delta, percent: Math.round((delta / was) * PERCENT) }];
}
