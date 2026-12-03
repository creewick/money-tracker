import { useState } from 'react';
import type { OperationFilter } from '../../domain/periods/OperationFilter';
import { TWO_COLUMNS_QUERY } from '../../ui/TWO_COLUMNS_QUERY';
import { useMediaQuery } from '../../ui/useMediaQuery';
import type { OperationsData } from './OperationsData';
import { useChartState } from './useChartState';
import { usePeriodBars } from './usePeriodBars';
import { useRangeRecords } from './useRangeRecords';
import type { ViewProps } from './ViewProps';

export function useOperationsView(data: OperationsData): ViewProps {
  const chart = useChartState(data);
  const bars = usePeriodBars(chart.period, chart.mode, data.spentByDay);
  const [filter, setFilter] = useState<OperationFilter>('all');
  const range = useRangeRecords({ data, chart, bars }, filter);
  return { data, chart, bars, filter, setFilter, range, wide: useMediaQuery(TWO_COLUMNS_QUERY) };
}
