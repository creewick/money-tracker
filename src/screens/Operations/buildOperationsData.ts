import type { Category } from '../../domain/categories/Category';
import { dailySpending } from '../../domain/periods/dailySpending';
import type { OperationRecord } from '../../domain/search/OperationRecord';
import { categoryLookup } from '../../ui/categoryLookup';
import type { OperationsData } from './OperationsData';

type Records = readonly OperationRecord[];
type Input = { records: Records; categories: readonly Category[]; today: string };

export function buildOperationsData({ records, categories, today }: Input): OperationsData | null {
  const oldest = records.at(-1)?.operation.date;
  const newest = records[0]?.operation.date;
  if (oldest === undefined || newest === undefined) return null;
  const kindOf = kindLookup(categories);
  const range = { first: oldest, last: newest > today ? newest : today, today };
  return { records, kindOf, spentByDay: dailySpending(records, kindOf), ...range };
}

function kindLookup(categories: readonly Category[]): OperationsData['kindOf'] {
  const lookup = categoryLookup(categories);
  return (id) => lookup(id).kind;
}
