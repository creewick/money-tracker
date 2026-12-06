import { useMemo } from 'react';
import { buildMonthMap } from '../../domain/monthly/buildMonthMap';
import { localToday } from '../../state/localToday';
import { useBalanceForecast } from '../../state/useBalanceForecast';
import type { MonthsData } from './MonthsData';

export function useMonthsData(): MonthsData | null {
  const forecast = useBalanceForecast();
  const today = localToday();
  return useMemo(
    () => (forecast === null ? null : { ...buildMonthMap(forecast, today), today }),
    [forecast, today],
  );
}
