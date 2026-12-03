import { matchesChips } from './matchesChips';
import { matchesText } from './matchesText';
import type { OperationRecord } from './OperationRecord';
import type { SearchQuery } from './SearchQuery';

export function searchRecords(
  records: readonly OperationRecord[],
  query: SearchQuery,
  categoryName: (id: string) => string,
): OperationRecord[] {
  return records.filter(
    (r) => matchesChips(r, query.chips) && matchesText(r, query.text, categoryName(r.categoryId)),
  );
}
