import type { DateSpan } from '../../domain/analytics/DateSpan';
import type { ChartMode } from '../../domain/periods/ChartMode';

export type ChartState = {
  mode: ChartMode;
  periods: readonly DateSpan[];
  period: DateSpan;
  selected: number | null;
  setMode: (mode: ChartMode) => void;
  setPeriod: (from: string | null) => void;
  setSelected: (index: number | null) => void;
};
