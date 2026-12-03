import { useState } from 'react';
import type { ChartMode } from '../../domain/periods/ChartMode';
import type { ChartState } from './ChartState';
import type { OperationsData } from './OperationsData';
import { useChartPeriods } from './useChartPeriods';

export function useChartState(data: OperationsData): ChartState {
  const [mode, setModeValue] = useState<ChartMode>('week');
  const [selected, setSelected] = useState<number | null>(null);
  const periods = useChartPeriods(data, mode, setSelected);
  const setMode = (next: ChartMode): void => {
    periods.setPeriod(null);
    setModeValue(next);
  };
  return { mode, selected, setSelected, setMode, ...periods };
}
