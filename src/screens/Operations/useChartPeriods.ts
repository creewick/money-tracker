import { useMemo, useState } from 'react';
import type { DateSpan } from '../../domain/analytics/DateSpan';
import type { ChartMode } from '../../domain/periods/ChartMode';
import { chartPeriods } from '../../domain/periods/chartPeriods';
import { currentPeriod } from './currentPeriod';
import type { OperationsData } from './OperationsData';

type Periods = {
  periods: readonly DateSpan[];
  period: DateSpan;
  setPeriod: (from: string | null) => void;
};
type Select = (index: number | null) => void;

export function useChartPeriods(data: OperationsData, mode: ChartMode, select: Select): Periods {
  const { first, last, today } = data;
  const periods = useMemo(() => chartPeriods(mode, first, last), [mode, first, last]);
  const [chosen, setChosen] = useState<string | null>(null);
  const setPeriod = (from: string | null): void => {
    setChosen(from);
    select(null);
  };
  return { periods, period: currentPeriod(periods, chosen, today), setPeriod };
}
