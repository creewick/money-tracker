import type { Category } from '../categories/Category';
import { operationKind } from '../categories/operationKind';
import { yearOf } from '../dates/yearOf';
import type { OperationRecord } from '../search/OperationRecord';
import type { PeriodSearchChip } from '../search/PeriodSearchChip';
import { recordId } from '../search/recordId';
import type { YearFlow } from './YearFlow';

type Input = {
  records: readonly OperationRecord[];
  categories: readonly Category[];
  year: string;
  kinds: readonly YearFlow[];
};

export function yearSearchChip({ records, categories, year, kinds }: Input): PeriodSearchChip {
  const counted = records.filter((r) => isCounted(r, { categories, year, kinds }));
  const [from, to] = [`${year}-01-01`, `${year}-12-31`];
  return { kind: 'period', id: year, label: year, from, to, records: counted.map(recordId) };
}

type Rule = Pick<Input, 'categories' | 'year' | 'kinds'>;

function isCounted({ operation }: OperationRecord, { categories, year, kinds }: Rule): boolean {
  const kind = operationKind(operation, categories);
  return yearOf(operation.date) === year && kinds.some((flow) => flow === kind);
}
