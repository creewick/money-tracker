import { useDeferredValue, useMemo } from 'react';
import type { OperationFilter } from '../../domain/periods/OperationFilter';
import { rangeRecords } from './rangeRecords';
import type { RangeSelection } from './RangeSelection';
import type { ViewProps } from './ViewProps';

type Source = Pick<ViewProps, 'data' | 'chart' | 'bars'>;

export function useRangeRecords(
  { data, chart, bars }: Source,
  filter: OperationFilter,
): RangeSelection {
  const bucket = chart.selected === null ? undefined : bars.buckets[chart.selected];
  const range = useDeferredValue(bucket ?? chart.period);
  return useMemo(() => rangeRecords(data, range, filter), [data, range, filter]);
}
