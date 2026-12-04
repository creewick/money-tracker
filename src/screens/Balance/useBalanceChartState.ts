import { useMemo, useState } from 'react';
import type { BalanceTimeline } from '../../domain/balance/BalanceTimeline';
import type { ChartMode } from '../../domain/periods/ChartMode';
import { chartPeriods } from '../../domain/periods/chartPeriods';
import type { BalanceChartState } from './BalanceChartState';
import { usePeriodChoice } from './usePeriodChoice';

export function useBalanceChartState({ first, end, last }: BalanceTimeline): BalanceChartState {
  const [mode, setModeValue] = useState<ChartMode>('month');
  const periods = useMemo(() => chartPeriods(mode, first, end), [mode, first, end]);
  const { period, selected, setPeriod, setSelected } = usePeriodChoice(periods, last);
  const setMode = (next: ChartMode): void => {
    setPeriod(null);
    setModeValue(next);
  };
  return { mode, periods, period, selected, setMode, setPeriod, setSelected };
}
