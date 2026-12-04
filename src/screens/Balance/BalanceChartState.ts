import type { DateSpan } from '../../domain/analytics/DateSpan';
import type { ChartMode } from '../../domain/periods/ChartMode';

export type BalanceChartState = {
  mode: ChartMode;
  periods: readonly DateSpan[];
  period: DateSpan;
  selected: string | null;
  setMode: (mode: ChartMode) => void;
  setPeriod: (from: string | null) => void;
  setSelected: (date: string | null) => void;
};
