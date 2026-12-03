import type { OperationFilter } from '../../domain/periods/OperationFilter';
import type { OperationRecord } from '../../domain/search/OperationRecord';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { PagedOperationList } from './PagedOperationList';

const EMPTY_TEXT: Record<OperationFilter, string> = {
  all: 'Операций нет',
  income: 'Доходов нет',
  expense: 'Расходов нет',
  unsorted: 'Всё разобрано',
};

type Props = { records: readonly OperationRecord[]; filter: OperationFilter; today: string };

export function FilteredOperations({ records, filter, today }: Props): React.JSX.Element {
  if (records.length === 0) return <Placeholder text={EMPTY_TEXT[filter]} />;
  return (
    <PagedOperationList
      key={`${filter}:${String(records.length)}:${records[0]?.operation.key ?? ''}`}
      records={records}
      today={today}
    />
  );
}
