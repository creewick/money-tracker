import { useMemo } from 'react';
import type { BalanceForecast } from '../domain/balance/BalanceForecast';
import { forecastOf } from './forecastOf';
import { useForecastSource } from './useForecastSource';

export function useBalanceForecast(): BalanceForecast | null {
  const { ledger, records, categories, plans, hidden } = useForecastSource();
  return useMemo(
    () => forecastOf({ ledger, records, categories, plans, hidden }),
    [ledger, records, categories, plans, hidden],
  );
}
