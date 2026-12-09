import { isInterestRecord } from '../../domain/search/isInterestRecord';
import { CategoryGroup } from './CategoryGroup';
import type { RecordProps } from './RecordProps';

export function OperationCategorySection({ record }: RecordProps): React.JSX.Element | null {
  return isInterestRecord(record) ? null : <CategoryGroup record={record} />;
}
