import type { OperationRecord } from '../../domain/search/OperationRecord';
import { PagedOperations } from './PagedOperations';

type Props = { records: readonly OperationRecord[] };

export function FoundOperations({ records }: Props): React.JSX.Element | null {
  if (records.length === 0) return null;
  return <PagedOperations records={records} />;
}
