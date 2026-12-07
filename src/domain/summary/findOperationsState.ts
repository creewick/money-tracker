import type { SpendingInput } from '../analytics/SpendingInput';
import { categoryOf } from '../categories/categoryOf';
import { daysBetween } from '../dates/daysBetween';
import { monthOf } from '../dates/monthOf';
import { UNSORTED_CATEGORY_IDS } from '../periods/UNSORTED_CATEGORY_IDS';
import type { OperationsState } from './OperationsState';

const STALE_DAYS = 3;

type Input = SpendingInput & { lastStatement: string | null };

export function findOperationsState(input: Input): OperationsState {
  const { lastStatement, today } = input;
  if (lastStatement === null) return { kind: 'empty' };
  if (daysBetween(lastStatement, today) >= STALE_DAYS) return { kind: 'stale', lastStatement };
  const count = unsortedThisMonth(input);
  return count === 0 ? { kind: 'sorted' } : { kind: 'unsorted', count };
}

function unsortedThisMonth({ operations, categories, today }: SpendingInput): number {
  const month = monthOf(today);
  return operations.filter(
    (o) => monthOf(o.date) === month && UNSORTED_CATEGORY_IDS.has(categoryOf(o, categories)),
  ).length;
}
