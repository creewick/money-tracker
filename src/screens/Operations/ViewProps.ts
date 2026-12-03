import type { OperationFilter } from '../../domain/periods/OperationFilter';
import type { ChartState } from './ChartState';
import type { OperationsData } from './OperationsData';
import type { PeriodBars } from './PeriodBars';
import type { RangeSelection } from './RangeSelection';

export type ViewProps = {
  data: OperationsData;
  chart: ChartState;
  bars: PeriodBars;
  filter: OperationFilter;
  setFilter: (filter: OperationFilter) => void;
  range: RangeSelection;
  wide: boolean;
};
