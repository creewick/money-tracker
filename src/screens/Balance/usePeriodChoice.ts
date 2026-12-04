import { useState } from 'react';
import type { DateSpan } from '../../domain/analytics/DateSpan';
import { currentPeriod } from '../Operations/currentPeriod';
import type { BalanceChartState } from './BalanceChartState';

type Choice = Pick<BalanceChartState, 'period' | 'selected' | 'setPeriod' | 'setSelected'>;

export function usePeriodChoice(periods: readonly DateSpan[], last: string): Choice {
  const [chosen, choose] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const setPeriod = (from: string | null): void => {
    choose(from);
    setSelected(null);
  };
  return { period: currentPeriod(periods, chosen, last), selected, setPeriod, setSelected };
}
