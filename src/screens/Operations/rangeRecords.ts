import type { DateSpan } from '../../domain/analytics/DateSpan';
import type { OperationFilter } from '../../domain/periods/OperationFilter';
import { spanContains } from '../../domain/periods/spanContains';
import { filterFits } from './filterFits';
import type { OperationsData } from './OperationsData';
import type { RangeSelection } from './RangeSelection';

export function rangeRecords(
  data: OperationsData,
  range: DateSpan,
  filter: OperationFilter,
): RangeSelection {
  const inRange = data.records.filter((r) => spanContains(range, r.operation.date));
  const records = inRange.filter(filterFits(filter, data.kindOf));
  return { records, unsorted: inRange.filter(filterFits('unsorted', data.kindOf)).length };
}
