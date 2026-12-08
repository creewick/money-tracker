import type { SpendingInput } from '../analytics/SpendingInput';
import { categoryOf } from '../categories/categoryOf';
import { daysBetween } from '../dates/daysBetween';
import { weekDates } from '../dates/weekDates';
import { UNSORTED_CATEGORY_IDS } from '../periods/UNSORTED_CATEGORY_IDS';
import type { OperationsState } from './OperationsState';

const STALE_DAYS = 3;

type Input = SpendingInput & { lastStatement: string | null };

export function findOperationsState(input: Input): OperationsState {
  const { lastStatement, today } = input;
  if (lastStatement === null) return { kind: 'empty' };
  if (daysBetween(lastStatement, today) >= STALE_DAYS) return { kind: 'stale', lastStatement };
  const count = unsortedThisWeek(input);
  return count === 0 ? { kind: 'sorted' } : { kind: 'unsorted', count };
}

function unsortedThisWeek({ operations, categories, today }: SpendingInput): number {
  const week = new Set(weekDates(today));
  return operations.filter(
    (o) => week.has(o.date) && UNSORTED_CATEGORY_IDS.has(categoryOf(o, categories)),
  ).length;
}
