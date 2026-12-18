import { useMemo } from 'react';
import type { TrendsData } from '../../domain/trends/TrendsData';
import { trendsOfLedger } from './trendsOfLedger';
import { useTrendsSource } from './useTrendsSource';

export function useTrendsData(): TrendsData | null {
  const source = useTrendsSource();
  const { accounts, data, categories, merchants, forecast, month } = source;
  return useMemo(
    () => trendsOfLedger({ accounts, data, categories, merchants, forecast, month }),
    [accounts, data, categories, merchants, forecast, month],
  );
}
